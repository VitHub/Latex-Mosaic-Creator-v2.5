/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from "react";
import { 
  Upload, 
  Image as ImageIcon, 
  Settings, 
  SlidersHorizontal, 
  Palette, 
  Binary, 
  Type, 
  HelpCircle,
  Sparkles,
  RefreshCw,
  Sliders,
  Check,
  Eye,
  EyeOff
} from "lucide-react";
import { 
  RenderStyle, 
  ColorMode, 
  GrayscaleMode, 
  DitherType, 
  MosaicSettings 
} from "../types";
import { LATEX_CATEGORIES, COLOR_PALETTES } from "../latexData";
import { PRESET_IMAGES } from "../utils/presets";

interface SidebarControlsProps {
  settings: MosaicSettings;
  onChange: (newSettings: MosaicSettings) => void;
  onPresetSelect: (presetId: string) => void;
  onImageUpload: (file: File) => void;
  isLoading: boolean;
  activePresetId: string;
}

export default function SidebarControls({
  settings,
  onChange,
  onPresetSelect,
  onImageUpload,
  isLoading,
  activePresetId,
}: SidebarControlsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [activeTab, setActiveTab] = useState<"image" | "grid" | "color" | "latex">("image");

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const updateSetting = <K extends keyof MosaicSettings>(key: K, value: MosaicSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  // Toggle latex category
  const toggleCategory = (id: string) => {
    const categories = [...settings.selectedCategories];
    if (categories.includes(id)) {
      // Keep at least one category checked
      if (categories.length > 1) {
        updateSetting("selectedCategories", categories.filter(c => c !== id));
      }
    } else {
      updateSetting("selectedCategories", [...categories, id]);
    }
  };

  const selectAllCategories = () => {
    updateSetting("selectedCategories", LATEX_CATEGORIES.map(c => c.id));
  };

  const selectNoneCategories = () => {
    // Leave just the first category
    updateSetting("selectedCategories", [LATEX_CATEGORIES[0].id]);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-r border-slate-800 shadow-2xl overflow-hidden w-full lg:w-96 shrink-0" id="sidebar-controls">
      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950 text-xs text-slate-400 font-mono">
        <button
          onClick={() => setActiveTab("image")}
          className={`flex-1 py-3 text-center border-b-2 hover:bg-slate-900/50 transition ${
            activeTab === "image" ? "border-sky-500 text-sky-400 font-bold bg-slate-900" : "border-transparent"
          }`}
          id="tab-image"
        >
          <ImageIcon className="w-4 h-4 mx-auto mb-1" />
          IMAGE
        </button>
        <button
          onClick={() => setActiveTab("grid")}
          className={`flex-1 py-3 text-center border-b-2 hover:bg-slate-900/50 transition ${
            activeTab === "grid" ? "border-sky-500 text-sky-400 font-bold bg-slate-900" : "border-transparent"
          }`}
          id="tab-grid"
        >
          <SlidersHorizontal className="w-4 h-4 mx-auto mb-1" />
          DIMENSIONS
        </button>
        <button
          onClick={() => setActiveTab("color")}
          className={`flex-1 py-3 text-center border-b-2 hover:bg-slate-900/50 transition ${
            activeTab === "color" ? "border-sky-500 text-sky-400 font-bold bg-slate-900" : "border-transparent"
          }`}
          id="tab-color"
        >
          <Palette className="w-4 h-4 mx-auto mb-1" />
          COLOR MAP
        </button>
        <button
          onClick={() => setActiveTab("latex")}
          className={`flex-1 py-3 text-center border-b-2 hover:bg-slate-900/50 transition ${
            activeTab === "latex" ? "border-sky-500 text-sky-400 font-bold bg-slate-900" : "border-transparent"
          }`}
          id="tab-latex"
        >
          <Binary className="w-4 h-4 mx-auto mb-1" />
          LATEX
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {/* TAB 1: Image & Presets */}
        {activeTab === "image" && (
          <div className="space-y-6 animate-fade-in">
            {/* Presets */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                <h3>Mathematical Source Presets</h3>
              </div>
              <p className="text-xs text-slate-400">
                Instantly render high-contrast vector maths or fractals:
              </p>
              <div className="grid grid-cols-1 gap-2.5">
                {PRESET_IMAGES.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => onPresetSelect(preset.id)}
                    className={`p-3 rounded-lg text-left border transition relative overflow-hidden ${
                      activePresetId === preset.id
                        ? "bg-slate-800/80 border-sky-500 shadow-md shadow-sky-500/10"
                        : "bg-slate-950/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/30"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-sm text-slate-200">{preset.name}</span>
                      {activePresetId === preset.id && (
                        <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full font-mono border border-sky-500/30">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">{preset.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom File Upload */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm">
                <Upload className="w-4 h-4" />
                <h3>Or Upload Custom Image</h3>
              </div>
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center space-y-3 ${
                  dragActive
                    ? "border-sky-500 bg-sky-950/20"
                    : "border-slate-800 bg-slate-950/30 hover:border-slate-700 hover:bg-slate-800/20"
                }`}
                id="file-dropzone"
              >
                <div className="p-3 bg-slate-900 rounded-full border border-slate-800">
                  <Upload className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-300">
                    Click to browse or drag & drop image
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">
                    Supports JPG, PNG, WEBP, GIF
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="image-file-input"
                />
              </div>
            </div>

            {/* Image Adjustments */}
            <div className="space-y-4 border-t border-slate-800 pt-5">
              <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
                <Sliders className="w-4 h-4 text-sky-400" />
                <h3>Image Tuning (Pre-processing)</h3>
              </div>
              
              {/* Contrast */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>Contrast</span>
                  <span className="text-sky-400">{settings.contrast > 0 ? `+${settings.contrast}` : settings.contrast}%</span>
                </div>
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={settings.contrast}
                  onChange={(e) => updateSetting("contrast", parseInt(e.target.value))}
                  className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  id="slider-contrast"
                />
              </div>

              {/* Brightness */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>Brightness</span>
                  <span className="text-sky-400">{settings.brightness > 0 ? `+${settings.brightness}` : settings.brightness}%</span>
                </div>
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={settings.brightness}
                  onChange={(e) => updateSetting("brightness", parseInt(e.target.value))}
                  className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  id="slider-brightness"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Grid and Dimensions */}
        {activeTab === "grid" && (
          <div className="space-y-6 animate-fade-in">
            {/* Grid Density */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sky-400 font-semibold text-sm flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Mosaic Resolution
                </h3>
                <label className="flex items-center gap-1.5 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.keepAspectRatio}
                    onChange={(e) => updateSetting("keepAspectRatio", e.target.checked)}
                    className="rounded text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900 border-slate-700 bg-slate-950"
                    id="checkbox-aspect"
                  />
                  Lock Aspect
                </label>
              </div>

              {/* Columns Slider */}
              <div className="space-y-1.5 bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                <div className="flex justify-between text-xs text-slate-300 font-mono mb-1">
                  <span>Grid Width (Cells)</span>
                  <span className="text-sky-400 font-bold">{settings.columns}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="700"
                  value={settings.columns}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    updateSetting("columns", val);
                  }}
                  className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  id="slider-columns"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>10 cells (Fast)</span>
                  <span>700 cells (Max density)</span>
                </div>
              </div>

              {/* Rows Slider */}
              <div className="space-y-1.5 bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                <div className="flex justify-between text-xs text-slate-300 font-mono mb-1">
                  <span>Grid Height (Cells)</span>
                  <span className="text-sky-400 font-bold">{settings.rows}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="700"
                  disabled={settings.keepAspectRatio}
                  value={settings.rows}
                  onChange={(e) => updateSetting("rows", parseInt(e.target.value))}
                  className={`w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer ${
                    settings.keepAspectRatio ? "opacity-30 cursor-not-allowed" : ""
                  }`}
                  id="slider-rows"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>10 cells</span>
                  <span>{settings.keepAspectRatio ? "Locked to Aspect" : "700 cells"}</span>
                </div>
              </div>
            </div>

            {/* Typography Sizing & Styles */}
            <div className="space-y-4 border-t border-slate-800 pt-5">
              <h3 className="text-slate-300 font-semibold text-sm flex items-center gap-2">
                <Type className="w-4 h-4 text-sky-400" />
                Font and Alignment
              </h3>

              {/* Font Family Selection */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono">Font Family</label>
                <select
                  value={settings.fontFamily}
                  onChange={(e) => updateSetting("fontFamily", e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-md p-2 text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                  id="select-font-family"
                >
                  <option value="serif">Times New Roman / Serif (Academic)</option>
                  <option value="sans-serif">Arial / Sans-Serif (Modern)</option>
                  <option value="monospace">Courier / Monospace (Code terminal)</option>
                </select>
              </div>

              {/* Font Size Multiplier */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>Font Scale Modifier</span>
                  <span className="text-sky-400">{Math.round(settings.fontSizeMultiplier * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="200"
                  step="5"
                  value={settings.fontSizeMultiplier * 100}
                  onChange={(e) => updateSetting("fontSizeMultiplier", parseInt(e.target.value) / 100)}
                  className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  id="slider-font-scale"
                />
              </div>

              {/* Density invert */}
              <div className="flex items-center justify-between bg-slate-950/20 p-2.5 rounded-lg border border-slate-800/60">
                <div>
                  <p className="text-xs font-semibold text-slate-300">Invert Density Mapping</p>
                  <p className="text-[10px] text-slate-500">Map dark areas to heavy/bold LaTeX glyphs</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateSetting("densityInvert", !settings.densityInvert)}
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${
                    settings.densityInvert ? "bg-sky-500" : "bg-slate-800"
                  }`}
                  id="toggle-density-invert"
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      settings.densityInvert ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Colors & Dithering */}
        {activeTab === "color" && (
          <div className="space-y-6 animate-fade-in">
            {/* Rendering Canvas Options */}
            <div className="space-y-3.5">
              <h3 className="text-sky-400 font-semibold text-sm flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Canvas Base & Colors
              </h3>

              {/* Render Style: Code vs. Symbol */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono">Character Render Style</label>
                <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-lg border border-slate-850">
                  <button
                    onClick={() => updateSetting("renderStyle", RenderStyle.LaTeX_Code)}
                    className={`py-1.5 text-xs rounded-md transition ${
                      settings.renderStyle === RenderStyle.LaTeX_Code
                        ? "bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    LaTeX Code (\alpha)
                  </button>
                  <button
                    onClick={() => updateSetting("renderStyle", RenderStyle.Math_Symbol)}
                    className={`py-1.5 text-xs rounded-md transition ${
                      settings.renderStyle === RenderStyle.Math_Symbol
                        ? "bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    Math Symbol (α)
                  </button>
                </div>
              </div>

              {/* Background Color */}
              <div className="flex items-center justify-between gap-3 bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                <div>
                  <span className="text-xs font-semibold text-slate-300 block">Canvas Background</span>
                  <span className="text-[10px] text-slate-500">Affects layout brightness</span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => updateSetting("canvasBgColor", "#0e051a")}
                    className={`w-6 h-6 rounded-full border bg-[#0e051a] ${
                      settings.canvasBgColor === "#0e051a" ? "border-sky-400 ring-1 ring-sky-400" : "border-slate-700"
                    }`}
                    title="Deep Charcoal / Purple"
                  />
                  <button
                    onClick={() => updateSetting("canvasBgColor", "#000000")}
                    className={`w-6 h-6 rounded-full border bg-black ${
                      settings.canvasBgColor === "#000000" ? "border-sky-400 ring-1 ring-sky-400" : "border-slate-700"
                    }`}
                    title="True Black"
                  />
                  <button
                    onClick={() => updateSetting("canvasBgColor", "#ffffff")}
                    className={`w-6 h-6 rounded-full border bg-white ${
                      settings.canvasBgColor === "#ffffff" ? "border-sky-400 ring-1 ring-sky-400" : "border-slate-700"
                    }`}
                    title="Pure White"
                  />
                  <button
                    onClick={() => updateSetting("canvasBgColor", "#fbfaf7")}
                    className={`w-6 h-6 rounded-full border bg-[#fbfaf7] ${
                      settings.canvasBgColor === "#fbfaf7" ? "border-sky-400 ring-1 ring-sky-400" : "border-slate-700"
                    }`}
                    title="Cream Journal"
                  />
                </div>
              </div>
            </div>

            {/* Color Mapping Mode */}
            <div className="space-y-4 border-t border-slate-800 pt-5">
              <h3 className="text-slate-300 font-semibold text-sm">Color Mapping Mode</h3>
              <select
                value={settings.colorMode}
                onChange={(e) => updateSetting("colorMode", e.target.value as ColorMode)}
                className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-md p-2 text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                id="select-color-mode"
              >
                <option value={ColorMode.Original}>Original Image Colors</option>
                <option value={ColorMode.Grayscale}>Original Grayscale Value</option>
                <option value={ColorMode.CustomPalette}>Scientific Theme Palette</option>
                <option value={ColorMode.Duotone}>Custom Duotone Gradient</option>
                <option value={ColorMode.SolidColor}>Single Solid Color</option>
              </select>

              {/* Color Mode Options */}
              {settings.colorMode === ColorMode.SolidColor && (
                <div className="space-y-1.5 p-3 bg-slate-950/30 rounded-lg border border-slate-850">
                  <label className="text-[11px] text-slate-400 font-mono block">Choose Solid Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings.solidColor}
                      onChange={(e) => updateSetting("solidColor", e.target.value)}
                      className="w-8 h-8 rounded border-0 cursor-pointer bg-transparent"
                    />
                    <input
                      type="text"
                      value={settings.solidColor}
                      onChange={(e) => updateSetting("solidColor", e.target.value)}
                      className="flex-1 bg-slate-950 text-slate-300 text-xs px-2.5 py-1.5 rounded border border-slate-800 font-mono uppercase"
                    />
                  </div>
                </div>
              )}

              {settings.colorMode === ColorMode.Duotone && (
                <div className="space-y-3 p-3 bg-slate-950/30 rounded-lg border border-slate-850">
                  <label className="text-[11px] text-slate-400 font-mono block">Configure Duotone</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 block">Dark Tones</span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={settings.duotoneDark}
                          onChange={(e) => updateSetting("duotoneDark", e.target.value)}
                          className="w-6 h-6 rounded border-0 cursor-pointer bg-transparent"
                        />
                        <span className="text-[10px] font-mono text-slate-400 uppercase">{settings.duotoneDark}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-500 block">Light Tones</span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={settings.duotoneLight}
                          onChange={(e) => updateSetting("duotoneLight", e.target.value)}
                          className="w-6 h-6 rounded border-0 cursor-pointer bg-transparent"
                        />
                        <span className="text-[10px] font-mono text-slate-400 uppercase">{settings.duotoneLight}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settings.colorMode === ColorMode.CustomPalette && (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {COLOR_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => updateSetting("selectedPaletteId", p.id)}
                      className={`w-full p-2 rounded-md text-left border text-xs flex justify-between items-center transition ${
                        settings.selectedPaletteId === p.id
                          ? "bg-slate-800/60 border-sky-500"
                          : "bg-slate-950/20 border-slate-850 hover:bg-slate-800/20"
                      }`}
                    >
                      <div className="space-y-1 truncate pr-2">
                        <span className="font-semibold text-slate-200 block truncate">{p.name}</span>
                        <span className="text-[10px] text-slate-500 block truncate leading-none">{p.description}</span>
                      </div>
                      <div className="flex shrink-0 gap-0.5 bg-slate-950/80 p-1 rounded border border-slate-800">
                        {p.textColors.map((col, idx) => (
                          <div
                            key={idx}
                            style={{ backgroundColor: col }}
                            className="w-3 h-3.5 rounded-sm"
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Grayscale Mode Options */}
            <div className="space-y-4 border-t border-slate-800 pt-5">
              <h3 className="text-slate-300 font-semibold text-sm">Grayscale Weightings</h3>
              <select
                value={settings.grayscaleMode}
                onChange={(e) => updateSetting("grayscaleMode", e.target.value as GrayscaleMode)}
                className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-md p-2 text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                id="select-grayscale-mode"
              >
                <option value={GrayscaleMode.Luminosity}>Luminosity (Standard Perception)</option>
                <option value={GrayscaleMode.Average}>Simple Average</option>
                <option value={GrayscaleMode.Desaturate}>Desaturation (Extreme Midtones)</option>
                <option value={GrayscaleMode.CustomWeights}>Custom Artistic RGB Sliders</option>
              </select>

              {settings.grayscaleMode === GrayscaleMode.CustomWeights && (
                <div className="space-y-3 p-3 bg-slate-950/30 rounded-lg border border-slate-850">
                  <span className="text-[11px] text-slate-400 font-mono block mb-1">Fine-Tune Color Contributions</span>
                  
                  {/* Red Weight */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Red Component</span>
                      <span className="text-red-400">{Math.round((settings.grayWeights.r / (settings.grayWeights.r + settings.grayWeights.g + settings.grayWeights.b)) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.grayWeights.r}
                      onChange={(e) => {
                        const r = parseInt(e.target.value);
                        onChange({ ...settings, grayWeights: { ...settings.grayWeights, r } });
                      }}
                      className="w-full accent-red-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Green Weight */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Green Component</span>
                      <span className="text-green-400">{Math.round((settings.grayWeights.g / (settings.grayWeights.r + settings.grayWeights.g + settings.grayWeights.b)) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.grayWeights.g}
                      onChange={(e) => {
                        const g = parseInt(e.target.value);
                        onChange({ ...settings, grayWeights: { ...settings.grayWeights, g } });
                      }}
                      className="w-full accent-green-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Blue Weight */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Blue Component</span>
                      <span className="text-blue-400">{Math.round((settings.grayWeights.b / (settings.grayWeights.r + settings.grayWeights.g + settings.grayWeights.b)) * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.grayWeights.b}
                      onChange={(e) => {
                        const b = parseInt(e.target.value);
                        onChange({ ...settings, grayWeights: { ...settings.grayWeights, b } });
                      }}
                      className="w-full accent-blue-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Dithering settings */}
            <div className="space-y-4 border-t border-slate-800 pt-5">
              <h3 className="text-slate-300 font-semibold text-sm">Grayscale Dithering Filter</h3>
              
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-mono">Dithering Engine</label>
                <select
                  value={settings.ditherType}
                  onChange={(e) => updateSetting("ditherType", e.target.value as DitherType)}
                  className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-md p-2 text-xs focus:ring-1 focus:ring-sky-500 focus:outline-none"
                  id="select-dither-type"
                >
                  <option value={DitherType.None}>No Dithering (Standard Map)</option>
                  <option value={DitherType.FloydSteinberg}>Floyd-Steinberg (Smooth Diffusion)</option>
                  <option value={DitherType.Atkinson}>Atkinson (High Contrast Retro)</option>
                  <option value={DitherType.OrderedBayer4x4}>Ordered Bayer 4x4 (Halftone grid)</option>
                  <option value={DitherType.OrderedBayer8x8}>Ordered Bayer 8x8 (Fine crosshatch)</option>
                  <option value={DitherType.RandomNoise}>White Noise Granularity</option>
                </select>
              </div>

              {settings.ditherType !== DitherType.None && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Dither Intensity</span>
                    <span className="text-sky-400">{Math.round(settings.ditherIntensity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.ditherIntensity * 100}
                    onChange={(e) => updateSetting("ditherIntensity", parseInt(e.target.value) / 100)}
                    className="w-full accent-sky-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    id="slider-dither-intensity"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: LaTeX Character Checklist */}
        {activeTab === "latex" && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center">
              <h3 className="text-sky-400 font-semibold text-sm flex items-center gap-2">
                <Binary className="w-4 h-4" />
                LaTeX Glyph Subsets
              </h3>
              <div className="flex gap-2 text-[10px] font-mono">
                <button
                  onClick={selectAllCategories}
                  className="text-sky-400 hover:underline"
                >
                  All
                </button>
                <span className="text-slate-600">|</span>
                <button
                  onClick={selectNoneCategories}
                  className="text-slate-400 hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-normal">
              Toggle specific mathematical domains. More checked categories yield higher-entropy textures and diverse mathematical syntax in the mosaic:
            </p>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {LATEX_CATEGORIES.map((cat) => {
                const isChecked = settings.selectedCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className={`w-full p-2.5 rounded-lg border text-left transition flex items-start gap-3 ${
                      isChecked
                        ? "bg-slate-800/40 border-sky-500/80 shadow-sm"
                        : "bg-slate-950/20 border-slate-850 hover:bg-slate-800/10 hover:border-slate-800"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border mt-0.5 shrink-0 flex items-center justify-center transition-all ${
                        isChecked
                          ? "bg-sky-500 border-sky-500 text-slate-950"
                          : "border-slate-700 bg-slate-950"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                    </div>
                    <div className="space-y-0.5 truncate">
                      <span className="text-xs font-semibold text-slate-200 block leading-tight">
                        {cat.name}
                      </span>
                      <span className="text-[10px] text-slate-500 block whitespace-normal leading-normal">
                        {cat.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
        <span>Active Categories: {settings.selectedCategories.length}</span>
        {isLoading ? (
          <span className="text-sky-400 flex items-center gap-1.5 animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            Compiling...
          </span>
        ) : (
          <span className="text-emerald-500 flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> Ready
          </span>
        )}
      </div>
    </div>
  );
}
