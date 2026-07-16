/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  RenderStyle, 
  ColorMode, 
  GrayscaleMode, 
  DitherType, 
  LaTeXItem, 
  MosaicSettings, 
  ProcessedCell 
} from "../types";
import { COLOR_PALETTES } from "../latexData";

// Adjusts contrast and brightness for a pixel
export function adjustColor(
  r: number,
  g: number,
  b: number,
  contrast: number,
  brightness: number
) {
  // contrast ranges from -100 to 100
  // brightness ranges from -100 to 100
  const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
  
  const newR = factor * (r - 128) + 128 + brightness;
  const newG = factor * (g - 128) + 128 + brightness;
  const newB = factor * (b - 128) + 128 + brightness;

  return {
    r: Math.max(0, Math.min(255, newR)),
    g: Math.max(0, Math.min(255, newG)),
    b: Math.max(0, Math.min(255, newB))
  };
}

// Calculates grayscale value based on custom weights or standard equations
export function getGrayscaleValue(
  r: number,
  g: number,
  b: number,
  mode: GrayscaleMode,
  weights?: { r: number; g: number; b: number }
): number {
  switch (mode) {
    case GrayscaleMode.Average:
      return (r + g + b) / 3;
    case GrayscaleMode.Desaturate:
      return (Math.max(r, g, b) + Math.min(r, g, b)) / 2;
    case GrayscaleMode.CustomWeights: {
      if (!weights) return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const total = (weights.r + weights.g + weights.b) || 1;
      return (r * weights.r + g * weights.g + b * weights.b) / total;
    }
    case GrayscaleMode.Luminosity:
    default:
      return 0.2126 * r + 0.7152 * g + 0.0722 * b; // Standard ITU-R BT.709
  }
}

// Linearly interpolates two hex colors based on factor [0..1]
export function interpolateColors(color1: string, color2: string, factor: number): string {
  const c1 = color1.trim();
  const c2 = color2.trim();

  // Handle shorthand hex values like #fff
  const getFullHex = (hex: string) => {
    let clean = hex.startsWith("#") ? hex.substring(1) : hex;
    if (clean.length === 3) {
      clean = clean.split("").map(char => char + char).join("");
    }
    return clean;
  };

  const h1 = getFullHex(c1);
  const h2 = getFullHex(c2);

  const r1 = parseInt(h1.substring(0, 2), 16) || 0;
  const g1 = parseInt(h1.substring(2, 4), 16) || 0;
  const b1 = parseInt(h1.substring(4, 6), 16) || 0;

  const r2 = parseInt(h2.substring(0, 2), 16) || 0;
  const g2 = parseInt(h2.substring(2, 4), 16) || 0;
  const b2 = parseInt(h2.substring(4, 6), 16) || 0;

  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);

  return `rgb(${r}, ${g}, ${b})`;
}

export interface DenseCharacter {
  item: LaTeXItem;
  density: number;
}

// Scan the visual densities of LaTeX items on a canvas dynamically.
// This calculates the precise black pixels count of each drawn item, 
// so that mapping is 100% accurate across varying browsers and screen resolutions.
export function analyzeCharacterDensities(
  items: LaTeXItem[],
  renderStyle: RenderStyle,
  fontFamily: string
): DenseCharacter[] {
  const size = 32;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return items.map(item => ({ item, density: 0.5 }));
  }

  // Choose font family style string
  const fontStyle = fontFamily === "monospace" 
    ? "Courier New, monospace" 
    : fontFamily === "serif" 
    ? "Georgia, Times New Roman, serif" 
    : "Arial, Helvetica, sans-serif";

  return items.map(item => {
    ctx.clearRect(0, 0, size, size);
    
    // Draw white background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    
    // Draw text in black
    ctx.fillStyle = "#000000";
    ctx.font = `15px ${fontStyle}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const textToDraw = renderStyle === RenderStyle.LaTeX_Code ? item.code : item.symbol;
    
    ctx.fillText(textToDraw, size / 2, size / 2);

    // Read pixel weights
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;
    let weight = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      
      if (brightness < 250) {
        // Accumulate inverse brightness (darker is heavier ink density)
        weight += (255 - brightness) / 255;
      }
    }

    return {
      item,
      density: weight,
    };
  });
}

// Processes the input image into a complete grid of mosaic cells with applied filters
export function processMosaicGrid(
  img: HTMLImageElement,
  settings: MosaicSettings,
  sortedCharacters: LaTeXItem[]
): ProcessedCell[] {
  const {
    columns,
    rows,
    colorMode,
    selectedPaletteId,
    solidColor,
    duotoneLight,
    duotoneDark,
    grayscaleMode,
    grayWeights,
    ditherType,
    ditherIntensity,
    contrast,
    brightness,
    densityInvert
  } = settings;

  const N = sortedCharacters.length;
  if (N === 0) return [];

  // Downsample source image using canvas scaling
  const canvas = document.createElement("canvas");
  canvas.width = columns;
  canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];

  ctx.drawImage(img, 0, 0, columns, rows);
  const imgData = ctx.getImageData(0, 0, columns, rows);
  const data = imgData.data;

  // Step 1: Initialize the grid with original, adjusted, and grayscale colors
  const grid: {
    x: number;
    y: number;
    r: number;
    g: number;
    b: number;
    adjR: number;
    adjG: number;
    adjB: number;
    gray: number;
    ditheredGray: number;
  }[][] = [];

  for (let y = 0; y < rows; y++) {
    grid[y] = [];
    for (let x = 0; x < columns; x++) {
      const idx = (y * columns + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Contrast/brightness adjustment
      const adj = adjustColor(r, g, b, contrast, brightness);
      
      // Grayscale calculation
      const gray = getGrayscaleValue(adj.r, adj.g, adj.b, grayscaleMode, grayWeights);

      grid[y][x] = {
        x,
        y,
        r,
        g,
        b,
        adjR: adj.r,
        adjG: adj.g,
        adjB: adj.b,
        gray,
        ditheredGray: gray,
      };
    }
  }

  // Step 2: Apply 2D Dithering on the grid values
  if (ditherType === DitherType.FloydSteinberg || ditherType === DitherType.Atkinson) {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const cell = grid[y][x];
        const originalVal = cell.ditheredGray;
        
        const currentVal = Math.max(0, Math.min(255, originalVal));
        const step = 255 / (N - 1 || 1);
        const charIdx = Math.round(currentVal / step);
        const quantizedVal = charIdx * step;
        
        cell.ditheredGray = quantizedVal;
        
        const error = (originalVal - quantizedVal) * ditherIntensity;

        if (ditherType === DitherType.FloydSteinberg) {
          if (x + 1 < columns) {
            grid[y][x + 1].ditheredGray += error * (7 / 16);
          }
          if (y + 1 < rows) {
            if (x - 1 >= 0) {
              grid[y + 1][x - 1].ditheredGray += error * (3 / 16);
            }
            grid[y + 1][x].ditheredGray += error * (5 / 16);
            if (x + 1 < columns) {
              grid[y + 1][x + 1].ditheredGray += error * (1 / 16);
            }
          }
        } else if (ditherType === DitherType.Atkinson) {
          if (x + 1 < columns) grid[y][x + 1].ditheredGray += error * (1 / 8);
          if (x + 2 < columns) grid[y][x + 2].ditheredGray += error * (1 / 8);
          if (y + 1 < rows) {
            if (x - 1 >= 0) grid[y + 1][x - 1].ditheredGray += error * (1 / 8);
            grid[y + 1][x].ditheredGray += error * (1 / 8);
            if (x + 1 < columns) grid[y + 1][x + 1].ditheredGray += error * (1 / 8);
          }
          if (y + 2 < rows) {
            grid[y + 2][x].ditheredGray += error * (1 / 8);
          }
        }
      }
    }
  } else if (ditherType === DitherType.OrderedBayer4x4) {
    const BAYER_4X4 = [
      [ 0,  8,  2, 10],
      [12,  4, 14,  6],
      [ 3, 11,  1,  9],
      [15,  7, 13,  5]
    ].map(row => row.map(v => (v + 0.5) / 16));

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const cell = grid[y][x];
        const threshold = BAYER_4X4[y % 4][x % 4];
        
        const val = cell.gray;
        const step = 255 / (N - 1 || 1);
        const rawIndex = val / step;
        const floorIndex = Math.floor(rawIndex);
        const fract = rawIndex - floorIndex;
        
        const finalThreshold = 0.5 + (threshold - 0.5) * ditherIntensity;
        const charIdx = fract > finalThreshold ? floorIndex + 1 : floorIndex;
        
        cell.ditheredGray = Math.max(0, Math.min(N - 1, charIdx)) * step;
      }
    }
  } else if (ditherType === DitherType.OrderedBayer8x8) {
    const BAYER_8X8 = [
      [ 0, 48, 12, 60,  3, 51, 15, 63],
      [32, 16, 44, 28, 35, 19, 47, 31],
      [ 8, 56,  4, 52, 11, 59,  7, 55],
      [40, 24, 36, 20, 43, 27, 39, 23],
      [ 2, 50, 14, 62,  1, 49, 13, 61],
      [34, 18, 46, 30, 33, 17, 45, 29],
      [10, 58,  6, 54,  9, 57,  5, 53],
      [42, 26, 38, 22, 41, 25, 37, 21]
    ].map(row => row.map(v => (v + 0.5) / 64));

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const cell = grid[y][x];
        const threshold = BAYER_8X8[y % 8][x % 8];
        
        const val = cell.gray;
        const step = 255 / (N - 1 || 1);
        const rawIndex = val / step;
        const floorIndex = Math.floor(rawIndex);
        const fract = rawIndex - floorIndex;
        
        const finalThreshold = 0.5 + (threshold - 0.5) * ditherIntensity;
        const charIdx = fract > finalThreshold ? floorIndex + 1 : floorIndex;
        
        cell.ditheredGray = Math.max(0, Math.min(N - 1, charIdx)) * step;
      }
    }
  } else if (ditherType === DitherType.RandomNoise) {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const cell = grid[y][x];
        const noise = (Math.random() - 0.5) * 255 * ditherIntensity;
        cell.ditheredGray = Math.max(0, Math.min(255, cell.gray + noise));
      }
    }
  }

  // Step 3: Map grid cells to character and colors
  const processedCells: ProcessedCell[] = [];
  const palette = COLOR_PALETTES.find(p => p.id === selectedPaletteId) || COLOR_PALETTES[0];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const cell = grid[y][x];
      
      // Determine mapped character index based on dithered gray
      let normVal = Math.max(0, Math.min(255, cell.ditheredGray)) / 255;
      
      if (densityInvert) {
        normVal = 1 - normVal;
      }

      const charIdx = Math.max(0, Math.min(N - 1, Math.round(normVal * (N - 1))));
      const selectedLaTeX = sortedCharacters[charIdx];

      const mappedChar = settings.renderStyle === RenderStyle.LaTeX_Code 
        ? selectedLaTeX.code 
        : selectedLaTeX.symbol;

      // Determine text color
      let mappedColor = "rgb(255, 255, 255)";
      const ditheredNorm = Math.max(0, Math.min(255, cell.ditheredGray)) / 255;
      
      switch (colorMode) {
        case ColorMode.Original:
          mappedColor = `rgb(${Math.round(cell.adjR)}, ${Math.round(cell.adjG)}, ${Math.round(cell.adjB)})`;
          break;
        case ColorMode.Grayscale: {
          const gVal = Math.round(cell.ditheredGray);
          mappedColor = `rgb(${gVal}, ${gVal}, ${gVal})`;
          break;
        }
        case ColorMode.SolidColor:
          mappedColor = solidColor;
          break;
        case ColorMode.Duotone:
          mappedColor = interpolateColors(duotoneDark, duotoneLight, ditheredNorm);
          break;
        case ColorMode.CustomPalette: {
          const textColors = palette.textColors;
          const M = textColors.length;
          const scaled = ditheredNorm * (M - 1);
          const base = Math.floor(scaled);
          const next = Math.min(base + 1, M - 1);
          const factor = scaled - base;
          mappedColor = interpolateColors(textColors[base], textColors[next], factor);
          break;
        }
      }

      processedCells.push({
        x: cell.x,
        y: cell.y,
        originalR: cell.r,
        originalG: cell.g,
        originalB: cell.b,
        adjustedR: cell.adjR,
        adjustedG: cell.adjG,
        adjustedB: cell.adjB,
        grayscale: cell.gray,
        ditheredGrayscale: cell.ditheredGray,
        mappedChar,
        mappedColor,
      });
    }
  }

  return processedCells;
}
