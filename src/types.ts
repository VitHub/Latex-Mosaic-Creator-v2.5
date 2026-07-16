/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum RenderStyle {
  LaTeX_Code = "latex-code",
  Math_Symbol = "math-symbol",
}

export enum ColorMode {
  Original = "original",
  Grayscale = "grayscale",
  CustomPalette = "custom-palette",
  SolidColor = "solid-color",
  Duotone = "duotone",
}

export enum GrayscaleMode {
  Luminosity = "luminosity", // ITU-R BT.709
  Average = "average",
  Desaturate = "desaturate",
  CustomWeights = "custom-weights",
}

export enum DitherType {
  None = "none",
  FloydSteinberg = "floyd-steinberg",
  Atkinson = "atkinson",
  OrderedBayer4x4 = "ordered-bayer-4x4",
  OrderedBayer8x8 = "ordered-bayer-8x8",
  RandomNoise = "random-noise",
}

export interface ColorPalette {
  id: string;
  name: string;
  background: string;
  textColors: string[]; // Gradient steps or palette set
  description: string;
}

export interface LaTeXItem {
  code: string;       // Literal LaTeX string, e.g., "\alpha" or "\sqrt{x}"
  symbol: string;     // Unicode equivalent, e.g., "α" or "√x"
  category: string;   // E.g., "greek", "sets-logic", "arrows"
}

export interface MosaicSettings {
  columns: number;
  rows: number;
  keepAspectRatio: boolean;
  renderStyle: RenderStyle;
  selectedCategories: string[];
  colorMode: ColorMode;
  selectedPaletteId: string;
  solidColor: string;
  duotoneLight: string;
  duotoneDark: string;
  grayscaleMode: GrayscaleMode;
  grayWeights: { r: number; g: number; b: number };
  ditherType: DitherType;
  ditherIntensity: number; // 0 to 1
  canvasBgColor: string; // "#000000" or "#ffffff" etc.
  contrast: number; // -100 to 100
  brightness: number; // -100 to 100
  fontSizeMultiplier: number; // 0.5 to 2.0
  fontFamily: string; // Serif, Sans-Serif, Monospace
  densityInvert: boolean; // Swap dark/light mapping
}
