/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from "react";
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Download, 
  Copy, 
  Grid3X3, 
  Code, 
  Info,
  Check,
  AlertTriangle
} from "lucide-react";
import { ProcessedCell, RenderStyle } from "../types";

interface MosaicCanvasProps {
  cells: ProcessedCell[];
  columns: number;
  rows: number;
  canvasBgColor: string;
  fontSizeMultiplier: number;
  fontFamily: string;
  renderStyle: RenderStyle;
  originalImage: HTMLImageElement | null;
}

export default function MosaicCanvas({
  cells,
  columns,
  rows,
  canvasBgColor,
  fontSizeMultiplier,
  fontFamily,
  renderStyle,
  originalImage,
}: MosaicCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Pan and Zoom State
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // UI state
  const [copiedType, setCopiedType] = useState<"latex" | "unicode" | null>(null);
  const [showStats, setShowStats] = useState(true);

  // Dynamically calculate grid cell spacing to keep Canvas in safe memory bounds
  let cellSpacing = 16;
  if (columns < 50) cellSpacing = 24;
  else if (columns < 120) cellSpacing = 18;
  else if (columns < 250) cellSpacing = 12;
  else if (columns < 450) cellSpacing = 8;
  else cellSpacing = 5;

  const canvasWidth = columns * cellSpacing;
  const canvasHeight = rows * cellSpacing;

  // Render cells onto the canvas buffer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear and fill background
    ctx.fillStyle = canvasBgColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Font Style configuration
    const fontStyle = fontFamily === "monospace" 
      ? "Courier New, monospace" 
      : fontFamily === "serif" 
      ? "Georgia, Times New Roman, serif" 
      : "Arial, Helvetica, sans-serif";

    ctx.font = `${cellSpacing * fontSizeMultiplier}px ${fontStyle}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Draw each LaTeX glyph in the grid
    cells.forEach((cell) => {
      ctx.fillStyle = cell.mappedColor;
      const drawX = cell.x * cellSpacing + cellSpacing / 2;
      const drawY = cell.y * cellSpacing + cellSpacing / 2;
      ctx.fillText(cell.mappedChar, drawX, drawY);
    });
  }, [cells, canvasWidth, canvasHeight, canvasBgColor, fontSizeMultiplier, fontFamily, cellSpacing]);

  // Center / Fit the canvas inside the viewport
  const handleFitViewport = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const margin = 32;
    const vWidth = rect.width - margin * 2;
    const vHeight = rect.height - margin * 2;

    const scaleX = vWidth / canvasWidth;
    const scaleY = vHeight / canvasHeight;
    const bestScale = Math.min(scaleX, scaleY, 2.5); // limit max default scale

    setZoom(bestScale);
    
    // Calculate centered offsets
    const x = (rect.width - canvasWidth * bestScale) / 2;
    const y = (rect.height - canvasHeight * bestScale) / 2;
    setOffset({ x, y });
  };

  // Run on initialization and layout size changes
  useEffect(() => {
    // Delay slightly to allow sidebar transition and layout to settle
    const timer = setTimeout(handleFitViewport, 100);
    return () => clearTimeout(timer);
  }, [columns, rows]);

  // Handle Zoom operations
  const adjustZoom = (factor: number) => {
    setZoom((prev) => {
      const nextZoom = Math.max(0.1, Math.min(10, prev * factor));
      
      // Keep center anchored
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        setOffset((prevOffset) => ({
          x: cx - (cx - prevOffset.x) * (nextZoom / prev),
          y: cy - (cy - prevOffset.y) * (nextZoom / prev),
        }));
      }
      return nextZoom;
    });
  };

  // Handle dragging (panning)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only left click
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Mouse wheel zooming
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.1 : 0.9;
    
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    setZoom((prev) => {
      const nextZoom = Math.max(0.1, Math.min(10, prev * factor));
      setOffset((prevOffset) => ({
        x: mouseX - (mouseX - prevOffset.x) * (nextZoom / prev),
        y: mouseY - (mouseY - prevOffset.y) * (nextZoom / prev),
      }));
      return nextZoom;
    });
  };

  // Export Canvas as high-quality PNG image file
  const handleExportPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `latex-mosaic-${columns}x${rows}.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Copy Plain Text representation (Unicode art)
  const handleCopyUnicode = () => {
    let art = "";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        const cell = cells[y * columns + x];
        art += cell ? cell.mappedChar : " ";
      }
      art += "\n";
    }

    navigator.clipboard.writeText(art).then(() => {
      setCopiedType("unicode");
      setTimeout(() => setCopiedType(null), 2000);
    });
  };

  // Copy compilable LaTeX document code block
  const handleCopyLaTeX = () => {
    // Generate LaTeX Matrix string
    let matrixStr = "% ==========================================\n";
    matrixStr += `% LaTeX Mosaic Art Grid (${columns}x${rows})\n`;
    matrixStr += `% Generated by LaTeX Mosaic Creator\n`;
    matrixStr += "% ==========================================\n\n";
    matrixStr += "\\documentclass{article}\n";
    matrixStr += "\\usepackage{amsmath}\n";
    matrixStr += "\\usepackage{amssymb}\n";
    matrixStr += "\\usepackage{geometry}\n";
    matrixStr += "\\geometry{margin=1in}\n";
    matrixStr += "\\begin{document}\n\n";
    matrixStr += "{\\tiny\n"; // standard small sizing for complex layouts
    matrixStr += "\\[\n";
    matrixStr += "\\begin{matrix}\n";

    for (let y = 0; y < rows; y++) {
      const rowCells = [];
      for (let x = 0; x < columns; x++) {
        const cell = cells[y * columns + x];
        if (!cell) {
          rowCells.push("");
          continue;
        }

        // Standard LaTeX math commands usually start with a backslash.
        // If it does not, and it is a special character or unicode symbol, we make sure it works.
        let val = cell.mappedChar;
        
        // Escape special latex characters if they are naked arithmetic symbols (e.g., % & _ # )
        if (renderStyle === RenderStyle.Math_Symbol) {
          // If copied in symbol mode, some mathematical symbols are unicode, 
          // let's wrap them, or just copy the character itself
          rowCells.push(val);
        } else {
          // It's LaTeX code. It's already in code form.
          rowCells.push(val);
        }
      }
      matrixStr += "  " + rowCells.join(" & ") + " \\\\\n";
    }

    matrixStr += "\\end{matrix}\n";
    matrixStr += "\\]\n";
    matrixStr += "}\n\n";
    matrixStr += "\\end{document}\n";

    navigator.clipboard.writeText(matrixStr).then(() => {
      setCopiedType("latex");
      setTimeout(() => setCopiedType(null), 2000);
    });
  };

  // LaTeX compiler warning threshold
  const isTooLargeForLaTeX = columns > 100 || rows > 100;

  return (
    <div className="flex-1 flex flex-col bg-slate-950 relative overflow-hidden h-full" id="mosaic-canvas-viewport">
      
      {/* Top Action Ribbon */}
      <div className="bg-slate-900/60 backdrop-blur border-b border-slate-800 p-3.5 flex flex-wrap gap-3 items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-slate-950 rounded border border-slate-800">
            <Grid3X3 className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h2 className="text-xs font-semibold text-slate-100 font-mono">
              MATHEMATICAL VECTOR VIEW
            </h2>
            <p className="text-[10px] text-slate-500 font-mono">
              {columns}x{rows} cells | Scale {Math.round(zoom * 100)}%
            </p>
          </div>
        </div>

        {/* Exporters */}
        <div className="flex items-center gap-2">
          {/* Copy Unicode */}
          <button
            onClick={handleCopyUnicode}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg font-mono border border-slate-700 transition"
            title="Copy as plain-text unicode characters"
            id="btn-copy-unicode"
          >
            {copiedType === "unicode" ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy ASCII</span>
              </>
            )}
          </button>

          {/* Copy LaTeX Block */}
          <button
            onClick={handleCopyLaTeX}
            className={`flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg font-mono border transition ${
              isTooLargeForLaTeX ? "border-amber-500/30" : "border-slate-700"
            }`}
            title="Copy compile-ready LaTeX document code"
            id="btn-copy-latex"
          >
            {copiedType === "latex" ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Code className="w-3.5 h-3.5 text-sky-400" />
                <span>Copy LaTeX document</span>
              </>
            )}
          </button>

          {/* Export PNG */}
          <button
            onClick={handleExportPNG}
            className="flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs px-3.5 py-2 rounded-lg font-mono shadow-lg shadow-sky-500/10 transition"
            id="btn-export-png"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PNG</span>
          </button>
        </div>
      </div>

      {/* Warnings & Help banner */}
      {isTooLargeForLaTeX && (
        <div className="bg-amber-950/20 border-b border-amber-500/10 px-4 py-2 flex items-center gap-2 z-10 text-[11px] text-amber-400 font-mono">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>
            Grid size ({columns}x{rows}) exceeds standard LaTeX processing thresholds. Direct compiler compilation of the copyable document may be slow or hit macro size limits. plain-text ASCII works perfectly!
          </span>
        </div>
      )}

      {/* Floating Canvas Controls */}
      <div className="absolute bottom-5 right-5 z-10 flex flex-col bg-slate-900/90 backdrop-blur border border-slate-800 p-1.5 rounded-xl gap-1 shadow-2xl">
        <button
          onClick={() => adjustZoom(1.2)}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          title="Zoom In"
          id="btn-zoom-in"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => adjustZoom(0.8)}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          title="Zoom Out"
          id="btn-zoom-out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleFitViewport}
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          title="Reset and Fit Viewport"
          id="btn-fit-view"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => setShowStats(!showStats)}
          className={`p-2 rounded-lg transition ${
            showStats ? "text-sky-400 bg-sky-500/10" : "text-slate-400 hover:text-white hover:bg-slate-800"
          }`}
          title="Toggle Image Preview Stats"
          id="btn-toggle-stats"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      {/* Floating Live Side-by-Side Reference Preview */}
      {showStats && originalImage && (
        <div className="absolute bottom-5 left-5 z-10 bg-slate-900/90 backdrop-blur border border-slate-800 p-3 rounded-xl max-w-xs shadow-2xl flex flex-col gap-2">
          <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
            <span className="text-[10px] font-bold text-slate-400 font-mono">SOURCE REFERENCE</span>
            <button 
              onClick={() => setShowStats(false)} 
              className="text-[10px] text-slate-500 hover:text-slate-300 font-mono"
            >
              Close
            </button>
          </div>
          <div className="h-24 bg-black/40 rounded border border-slate-800/80 overflow-hidden flex items-center justify-center relative">
            <img 
              src={originalImage.src} 
              alt="Reference Source" 
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="space-y-1 text-[10px] text-slate-400 font-mono leading-relaxed">
            <div className="flex justify-between"><span className="text-slate-500">Source Dimensions:</span> <span>{originalImage.naturalWidth} x {originalImage.naturalHeight}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Grid Density:</span> <span>{columns * rows} equations</span></div>
            <div className="flex justify-between"><span className="text-slate-500">LaTeX Category:</span> <span>{renderStyle === RenderStyle.LaTeX_Code ? "Literals" : "Glyphs"}</span></div>
          </div>
        </div>
      )}

      {/* Main Viewport Workspace */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className={`flex-1 relative overflow-hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        id="canvas-gesture-container"
      >
        {/* Dynamic Transforming Canvas Wrapper */}
        <div
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            transformOrigin: "0 0",
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
          }}
          className="absolute transition-transform duration-75 ease-out shadow-2xl"
          id="canvas-transformer"
        >
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
            className="block"
            id="mosaic-canvas"
          />
        </div>
      </div>
    </div>
  );
}
