/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import SidebarControls from "./components/SidebarControls";
import MosaicCanvas from "./components/MosaicCanvas";
import { 
  RenderStyle, 
  ColorMode, 
  GrayscaleMode, 
  DitherType, 
  MosaicSettings, 
  ProcessedCell 
} from "./types";
import { LATEX_ITEMS } from "./latexData";
import { analyzeCharacterDensities, processMosaicGrid } from "./utils/mosaicEngine";

const DEFAULT_SETTINGS: MosaicSettings = {
  columns: 80,
  rows: 60,
  keepAspectRatio: true,
  renderStyle: RenderStyle.Math_Symbol,
  selectedCategories: ["common", "greek", "fences", "symbols", "math", "scripting"],
  colorMode: ColorMode.Original,
  selectedPaletteId: "matrix-digital",
  solidColor: "#00ffcc",
  duotoneLight: "#a8ff78",
  duotoneDark: "#15051a",
  grayscaleMode: GrayscaleMode.Luminosity,
  grayWeights: { r: 21, g: 72, b: 7 },
  ditherType: DitherType.FloydSteinberg,
  ditherIntensity: 0.8,
  canvasBgColor: "#000000",
  contrast: 20,
  brightness: -5,
  fontSizeMultiplier: 1.05,
  fontFamily: "serif",
  densityInvert: false,
};

export default function App() {
  const [settings, setSettings] = useState<MosaicSettings>(DEFAULT_SETTINGS);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [activePresetId, setActivePresetId] = useState<string>("");
  const [cells, setCells] = useState<ProcessedCell[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);

  // Load preset image procedurally
  const handlePresetSelect = (presetId: string) => {
    // Import dynamically or find preset from our loader
    import("./utils/presets").then(({ PRESET_IMAGES }) => {
      const preset = PRESET_IMAGES.find((p) => p.id === presetId);
      if (!preset) return;

      setActivePresetId(presetId);
      setIsCompiling(true);

      const canvas = document.createElement("canvas");
      canvas.width = 1200; // beautiful high resolution template
      canvas.height = 1200;
      preset.generate(canvas);

      const img = new Image();
      img.src = canvas.toDataURL("image/png");
      img.onload = () => {
        setOriginalImage(img);
        
        // Auto-match height aspect ratio on preset load
        if (settings.keepAspectRatio) {
          const aspect = img.naturalWidth / img.naturalHeight;
          const calculatedRows = Math.round(settings.columns / aspect);
          setSettings((prev) => ({
            ...prev,
            rows: Math.max(10, Math.min(700, calculatedRows)),
          }));
        } else {
          setIsCompiling(false);
        }
      };
    });
  };

  // Initial load: trigger Mandelbrot fractal immediately
  useEffect(() => {
    handlePresetSelect("mandelbrot");
  }, []);

  // Settings modification with aspect lock handler
  const handleSettingsChange = (newSettings: MosaicSettings) => {
    if (originalImage && newSettings.keepAspectRatio) {
      const aspect = originalImage.naturalWidth / originalImage.naturalHeight;
      
      // If columns was edited, auto-recalculate rows
      if (newSettings.columns !== settings.columns) {
        const calcRows = Math.round(newSettings.columns / aspect);
        newSettings.rows = Math.max(10, Math.min(700, calcRows));
      }
      // If rows was edited, auto-recalculate columns
      else if (newSettings.rows !== settings.rows) {
        const calcCols = Math.round(newSettings.rows * aspect);
        newSettings.columns = Math.max(10, Math.min(700, calcCols));
      }
      // If aspect lock was just turned ON, synchronize rows
      else if (!settings.keepAspectRatio) {
        const calcRows = Math.round(newSettings.columns / aspect);
        newSettings.rows = Math.max(10, Math.min(700, calcRows));
      }
    }
    setSettings(newSettings);
  };

  // Custom Image Upload Handler
  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (!e.target?.result) return;
      setIsCompiling(true);
      setActivePresetId(""); // Clear active preset tag

      const img = new Image();
      img.src = e.target.result as string;
      img.onload = () => {
        setOriginalImage(img);
        
        let updatedRows = settings.rows;
        if (settings.keepAspectRatio) {
          const aspect = img.naturalWidth / img.naturalHeight;
          updatedRows = Math.max(10, Math.min(700, Math.round(settings.columns / aspect)));
        }
        setSettings((prev) => ({
          ...prev,
          rows: updatedRows,
        }));
      };
    };
    reader.readAsDataURL(file);
  };

  // Core Processing Loop: Triggered on setting modifications or image uploads
  useEffect(() => {
    if (!originalImage) return;
    
    setIsCompiling(true);
    
    // Process on a timeout to allow the loading spinner to paint and UI thread to remain smooth
    const processTimeout = setTimeout(() => {
      try {
        // Filter LaTeX characters based on user subsets
        const activeItems = LATEX_ITEMS.filter((item) => 
          settings.selectedCategories.includes(item.category)
        );

        // Fallback safety if nothing is checked
        const itemsToProcess = activeItems.length > 0 
          ? activeItems 
          : LATEX_ITEMS.filter((item) => item.category === "greek");

        // Scan actual character ink densities dynamically
        const analyzed = analyzeCharacterDensities(
          itemsToProcess,
          settings.renderStyle,
          settings.fontFamily
        );

        // Sort items by visual density (least ink/brightest to heaviest ink/darkest)
        analyzed.sort((a, b) => a.density - b.density);
        const sortedItems = analyzed.map((a) => a.item);

        // Generate the mosaic cells
        const processedGrid = processMosaicGrid(
          originalImage,
          settings,
          sortedItems
        );

        setCells(processedGrid);
      } catch (error) {
        console.error("Critical error building mosaic art:", error);
      } finally {
        setIsCompiling(false);
      }
    }, 60);

    return () => clearTimeout(processTimeout);
  }, [originalImage, settings]);

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 overflow-hidden select-none font-sans" id="app-root">
      {/* Header */}
      <Header />

      {/* Main workspace layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* Controls Sidebar */}
        <SidebarControls
          settings={settings}
          onChange={handleSettingsChange}
          onPresetSelect={handlePresetSelect}
          onImageUpload={handleImageUpload}
          isLoading={isCompiling}
          activePresetId={activePresetId}
        />

        {/* Viewport Canvas workspace */}
        <div className="flex-1 flex flex-col overflow-hidden relative h-full">
          {isCompiling && cells.length === 0 ? (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-40 flex flex-col items-center justify-center space-y-4 font-mono text-xs">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <div className="absolute border-4 border-t-sky-500 border-r-transparent border-b-sky-500 border-l-transparent rounded-full w-12 h-12 animate-spin" />
                <div className="absolute border-4 border-t-indigo-500/20 border-r-transparent border-b-indigo-500/20 border-l-transparent rounded-full w-16 h-16 animate-spin duration-1000" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sky-400 font-bold tracking-widest uppercase">Analyzing Pixels</p>
                <p className="text-slate-500 text-[10px]">Sorting LaTeX Glyphs by Visual Density...</p>
              </div>
            </div>
          ) : null}

          {/* Interactive Canvas */}
          <MosaicCanvas
            cells={cells}
            columns={settings.columns}
            rows={settings.rows}
            canvasBgColor={settings.canvasBgColor}
            fontSizeMultiplier={settings.fontSizeMultiplier}
            fontFamily={settings.fontFamily}
            renderStyle={settings.renderStyle}
            originalImage={originalImage}
          />
        </div>
      </div>
    </div>
  );
}
