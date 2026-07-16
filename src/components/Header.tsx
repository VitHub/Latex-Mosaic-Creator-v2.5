/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Binary, 
  HelpCircle, 
  BookOpen, 
  Sigma, 
  Terminal, 
  Award,
  X 
} from "lucide-react";

export default function Header() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-md relative shrink-0" id="header">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/10 border border-sky-400/20">
          <Sigma className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-extrabold tracking-tight text-white font-sans">
              LaTeX <span className="text-sky-400 font-light font-mono">\text{"Mosaic"}</span>
            </h1>
            <span className="bg-sky-500/10 text-sky-400 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-sky-500/20">
              v2.5
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Unusual image-to-typesetting mathematical artwork generator
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowHelp(!showHelp)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
            showHelp 
              ? "bg-sky-500/10 border-sky-500/30 text-sky-400 font-bold" 
              : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850 hover:text-white"
          }`}
          id="btn-help-guide"
        >
          <HelpCircle className="w-4 h-4" />
          <span>HELP & FORMULAS</span>
        </button>
      </div>

      {/* Slide down help/documentation panel */}
      {showHelp && (
        <div className="absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 p-6 z-50 shadow-2xl animate-slide-down">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-sky-400 font-bold font-mono">
                <BookOpen className="w-5 h-5" />
                <h2>Mathematical Mosaic Theory & Guide</h2>
              </div>
              <button
                onClick={() => setShowHelp(false)}
                className="p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1 */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs font-mono">
                  <Award className="w-4 h-4" />
                  <h3>1. OPTICAL CHARACTER DENSITY</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Characters are not randomly assigned! The creator draws selected LaTeX glyphs (like <code className="text-sky-400 font-mono">\sum</code> or <code className="text-sky-400 font-mono">\alpha</code>) offscreen and dynamically counts their colored pixels to calculate an empirical density score. Light areas of your source image are mapped to high-density letters, while shadows get thin accents.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs font-mono">
                  <Terminal className="w-4 h-4" />
                  <h3>2. ARTISTIC DITHERING CONTROL</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  For vintage academic journal printing, select <strong>Atkinson</strong> or <strong>Floyd-Steinberg</strong> error diffusion. This spreads value discrepancies to neighboring cells, creating beautiful continuous textures instead of solid quantized bands. Try <strong>Bayer Ordered</strong> dither for clean geometric crosshatches!
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-xs font-mono">
                  <Binary className="w-4 h-4" />
                  <h3>3. LATEX DOCUMENT COMPILATION</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Copy the compilable LaTeX code, and paste it directly into an editor like <strong>Overleaf</strong>. It bundles a complete document wrapping a giant math matrix of aligning equations: <br />
                  <code className="bg-black/60 text-amber-500 p-1 rounded block text-[10px] mt-1 overflow-x-auto whitespace-nowrap">
                    {"\\begin{matrix} \\alpha & \\beta \\\\ \\gamma & \\delta \\end{matrix}"}
                  </code>
                </p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-3.5 rounded-lg border border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>💡 Tip: Adjust contrast up and brightness down on dark canvas backgrounds to make formulas stand out!</span>
              <button
                onClick={() => setShowHelp(false)}
                className="text-sky-400 hover:underline"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
