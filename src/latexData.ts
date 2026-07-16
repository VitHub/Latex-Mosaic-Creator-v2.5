/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LaTeXItem } from "./types";

export interface LaTeXCategory {
  id: string;
  name: string;
  description: string;
  defaultEnabled: boolean;
}

export const LATEX_CATEGORIES: LaTeXCategory[] = [
  { id: "common", name: "Common Constructs", description: "Fractions, square roots, integrals, and limits", defaultEnabled: true },
  { id: "greek", name: "Greek Letters", description: "Standard lowercase and uppercase Greek alphabet", defaultEnabled: true },
  { id: "calligraphy", name: "Calligraphic Letters", description: "Elegant cursive mathematical glyphs", defaultEnabled: false },
  { id: "sets-logic", name: "Sets & Logic", description: "Quantifiers, set operators, logic relations", defaultEnabled: false },
  { id: "decorations", name: "Decorations", description: "Hats, bars, tildes, vectors, and underlines", defaultEnabled: false },
  { id: "arrows", name: "Arrows", description: "Directional mapping vectors and implications", defaultEnabled: false },
  { id: "fences", name: "Fences", description: "Brackets, braces, angles, floors, and ceilings", defaultEnabled: true },
  { id: "fontface", name: "Font Face", description: "Bold, Roman, Monospace, Double-struck (R, C, N)", defaultEnabled: false },
  { id: "fontsize", name: "Font Size Modifiers", description: "LaTeX size variations (tiny to Huge)", defaultEnabled: false },
  { id: "symbols", name: "General Symbols", description: "Infinity, partial differentials, planck constant, etc.", defaultEnabled: true },
  { id: "accents", name: "Accents", description: "Diacritics for letters in math mode", defaultEnabled: false },
  { id: "math", name: "Math Operators", description: "Basic arithmetic, multiplication, division", defaultEnabled: true },
  { id: "scripting", name: "Super & Subscript", description: "Superscripts and subscripts equations", defaultEnabled: true },
  { id: "bigops", name: "Big Operators", description: "Summations, products, double integrals", defaultEnabled: false },
  { id: "relations", name: "Binary Relations", description: "Inequalities, approximations, equivalences", defaultEnabled: false },
  { id: "binops", name: "Binary Operators", description: "Plus-minus, tensor products, direct sums", defaultEnabled: false },
];

export const LATEX_ITEMS: LaTeXItem[] = [
  // Common constructs
  { code: "\\frac{a}{b}", symbol: "½", category: "common" },
  { code: "\\sqrt{x}", symbol: "√", category: "common" },
  { code: "\\int_a^b", symbol: "∫", category: "common" },
  { code: "\\lim_{x\\to\\infty}", symbol: "lim", category: "common" },
  { code: "\\partial_x", symbol: "∂", category: "common" },
  { code: "\\nabla^2", symbol: "∇²", category: "common" },
  { code: "\\log_2 x", symbol: "log₂", category: "common" },
  { code: "\\sqrt[n]{y}", symbol: "ⁿ√", category: "common" },
  { code: "f(x)", symbol: "f(x)", category: "common" },

  // Calligraphic letters
  { code: "\\mathcal{A}", symbol: "𝒜", category: "calligraphy" },
  { code: "\\mathcal{B}", symbol: "ℬ", category: "calligraphy" },
  { code: "\\mathcal{C}", symbol: "𝒞", category: "calligraphy" },
  { code: "\\mathcal{D}", symbol: "𝒟", category: "calligraphy" },
  { code: "\\mathcal{E}", symbol: "ℰ", category: "calligraphy" },
  { code: "\\mathcal{F}", symbol: "ℱ", category: "calligraphy" },
  { code: "\\mathcal{G}", symbol: "𝒢", category: "calligraphy" },
  { code: "\\mathcal{H}", symbol: "ℋ", category: "calligraphy" },
  { code: "\\mathcal{I}", symbol: "ℐ", category: "calligraphy" },
  { code: "\\mathcal{J}", symbol: "𝒥", category: "calligraphy" },
  { code: "\\mathcal{K}", symbol: "𝒦", category: "calligraphy" },
  { code: "\\mathcal{L}", symbol: "ℒ", category: "calligraphy" },
  { code: "\\mathcal{M}", symbol: "ℳ", category: "calligraphy" },
  { code: "\\mathcal{N}", symbol: "𝒩", category: "calligraphy" },
  { code: "\\mathcal{O}", symbol: "𝒪", category: "calligraphy" },
  { code: "\\mathcal{P}", symbol: "𝒫", category: "calligraphy" },
  { code: "\\mathcal{Q}", symbol: "𝒬", category: "calligraphy" },
  { code: "\\mathcal{R}", symbol: "ℛ", category: "calligraphy" },
  { code: "\\mathcal{S}", symbol: "𝒮", category: "calligraphy" },
  { code: "\\mathcal{T}", symbol: "𝒯", category: "calligraphy" },
  { code: "\\mathcal{U}", symbol: "𝒰", category: "calligraphy" },
  { code: "\\mathcal{V}", symbol: "𝒱", category: "calligraphy" },
  { code: "\\mathcal{W}", symbol: "𝒲", category: "calligraphy" },
  { code: "\\mathcal{X}", symbol: "𝒳", category: "calligraphy" },
  { code: "\\mathcal{Y}", symbol: "𝒴", category: "calligraphy" },
  { code: "\\mathcal{Z}", symbol: "𝒵", category: "calligraphy" },

  // Greek letters
  { code: "\\alpha", symbol: "α", category: "greek" },
  { code: "\\beta", symbol: "β", category: "greek" },
  { code: "\\gamma", symbol: "γ", category: "greek" },
  { code: "\\delta", symbol: "δ", category: "greek" },
  { code: "\\epsilon", symbol: "ε", category: "greek" },
  { code: "\\zeta", symbol: "ζ", category: "greek" },
  { code: "\\eta", symbol: "η", category: "greek" },
  { code: "\\theta", symbol: "θ", category: "greek" },
  { code: "\\iota", symbol: "ι", category: "greek" },
  { code: "\\kappa", symbol: "κ", category: "greek" },
  { code: "\\lambda", symbol: "λ", category: "greek" },
  { code: "\\mu", symbol: "μ", category: "greek" },
  { code: "\\nu", symbol: "ν", category: "greek" },
  { code: "\\xi", symbol: "ξ", category: "greek" },
  { code: "\\pi", symbol: "π", category: "greek" },
  { code: "\\rho", symbol: "ρ", category: "greek" },
  { code: "\\sigma", symbol: "σ", category: "greek" },
  { code: "\\tau", symbol: "τ", category: "greek" },
  { code: "\\upsilon", symbol: "υ", category: "greek" },
  { code: "\\phi", symbol: "φ", category: "greek" },
  { code: "\\chi", symbol: "χ", category: "greek" },
  { code: "\\psi", symbol: "ψ", category: "greek" },
  { code: "\\omega", symbol: "ω", category: "greek" },
  { code: "\\Gamma", symbol: "Γ", category: "greek" },
  { code: "\\Delta", symbol: "Δ", category: "greek" },
  { code: "\\Theta", symbol: "Θ", category: "greek" },
  { code: "\\Lambda", symbol: "Λ", category: "greek" },
  { code: "\\Xi", symbol: "Ξ", category: "greek" },
  { code: "\\Pi", symbol: "𝚷", category: "greek" },
  { code: "\\Sigma", symbol: "𝚺", category: "greek" },
  { code: "\\Phi", symbol: "Φ", category: "greek" },
  { code: "\\Psi", symbol: "Ψ", category: "greek" },
  { code: "\\Omega", symbol: "Ω", category: "greek" },

  // Sets and logic
  { code: "\\forall", symbol: "∀", category: "sets-logic" },
  { code: "\\exists", symbol: "∃", category: "sets-logic" },
  { code: "\\in", symbol: "∈", category: "sets-logic" },
  { code: "\\notin", symbol: "∉", category: "sets-logic" },
  { code: "\\subset", symbol: "⊂", category: "sets-logic" },
  { code: "\\supset", symbol: "⊃", category: "sets-logic" },
  { code: "\\subseteq", symbol: "⊆", category: "sets-logic" },
  { code: "\\supseteq", symbol: "⊇", category: "sets-logic" },
  { code: "\\cup", symbol: "cup", category: "sets-logic" },
  { code: "\\cap", symbol: "cap", category: "sets-logic" },
  { code: "\\emptyset", symbol: "∅", category: "sets-logic" },
  { code: "\\setminus", symbol: "∖", category: "sets-logic" },
  { code: "\\neg", symbol: "¬", category: "sets-logic" },
  { code: "\\wedge", symbol: "∧", category: "sets-logic" },
  { code: "\\vee", symbol: "∨", category: "sets-logic" },
  { code: "\\implies", symbol: "⇒", category: "sets-logic" },
  { code: "\\iff", symbol: "⇔", category: "sets-logic" },
  { code: "\\ni", symbol: "∋", category: "sets-logic" },

  // Decorations
  { code: "\\hat{a}", symbol: "â", category: "decorations" },
  { code: "\\tilde{b}", symbol: "b̃", category: "decorations" },
  { code: "\\bar{c}", symbol: "c̄", category: "decorations" },
  { code: "\\vec{v}", symbol: "v⃗", category: "decorations" },
  { code: "\\dot{x}", symbol: "ẋ", category: "decorations" },
  { code: "\\ddot{y}", symbol: "ÿ", category: "decorations" },
  { code: "\\overline{M}", symbol: "M̅", category: "decorations" },
  { code: "\\underline{W}", symbol: "W̲", category: "decorations" },

  // Arrows
  { code: "\\leftarrow", symbol: "←", category: "arrows" },
  { code: "\\rightarrow", symbol: "→", category: "arrows" },
  { code: "\\leftrightarrow", symbol: "↔", category: "arrows" },
  { code: "\\uparrow", symbol: "↑", category: "arrows" },
  { code: "\\downarrow", symbol: "↓", category: "arrows" },
  { code: "\\Leftarrow", symbol: "⇐", category: "arrows" },
  { code: "\\Rightarrow", symbol: "⇒", category: "arrows" },
  { code: "\\Leftrightarrow", symbol: "⇔", category: "arrows" },
  { code: "\\nearrow", symbol: "↗", category: "arrows" },
  { code: "\\searrow", symbol: "↘", category: "arrows" },
  { code: "\\swarrow", symbol: "↙", category: "arrows" },
  { code: "\\nwarrow", symbol: "↖", category: "arrows" },
  { code: "\\mapsto", symbol: "↦", category: "arrows" },
  { code: "\\rightharpoonup", symbol: "⇀", category: "arrows" },

  // Fences
  { code: "[ ]", symbol: "[]", category: "fences" },
  { code: "\\{ \\}", symbol: "{}", category: "fences" },
  { code: "( )", symbol: "()", category: "fences" },
  { code: "\\langle \\rangle", symbol: "⟨⟩", category: "fences" },
  { code: "| |", symbol: "||", category: "fences" },
  { code: "\\| \\|", symbol: "‖‖", category: "fences" },
  { code: "\\lfloor \\rfloor", symbol: "⌊⌋", category: "fences" },
  { code: "\\lceil \\rceil", symbol: "⌈⌉", category: "fences" },

  // Font Face
  { code: "\\mathbf{A}", symbol: "𝐀", category: "fontface" },
  { code: "\\mathrm{B}", symbol: "B", category: "fontface" },
  { code: "\\mathit{C}", symbol: "𝘊", category: "fontface" },
  { code: "\\mathtt{D}", symbol: "𝙳", category: "fontface" },
  { code: "\\mathsf{E}", symbol: "𝖤", category: "fontface" },
  { code: "\\mathbb{R}", symbol: "ℝ", category: "fontface" },
  { code: "\\mathbb{C}", symbol: "ℂ", category: "fontface" },
  { code: "\\mathbb{N}", symbol: "ℕ", category: "fontface" },
  { code: "\\mathbb{Z}", symbol: "ℤ", category: "fontface" },
  { code: "\\mathfrak{G}", symbol: "𝔊", category: "fontface" },

  // Font size modifiers (custom representations that we draw differently or label)
  { code: "\\tiny", symbol: "a", category: "fontsize" },
  { code: "\\scriptsize", symbol: "b", category: "fontsize" },
  { code: "\\footnotesize", symbol: "c", category: "fontsize" },
  { code: "\\small", symbol: "d", category: "fontsize" },
  { code: "\\normalsize", symbol: "e", category: "fontsize" },
  { code: "\\large", symbol: "f", category: "fontsize" },
  { code: "\\Large", symbol: "g", category: "fontsize" },
  { code: "\\LARGE", symbol: "h", category: "fontsize" },
  { code: "\\huge", symbol: "i", category: "fontsize" },
  { code: "\\Huge", symbol: "j", category: "fontsize" },

  // General Symbols
  { code: "\\infty", symbol: "∞", category: "symbols" },
  { code: "\\partial", symbol: "∂", category: "symbols" },
  { code: "\\nabla", symbol: "∇", category: "symbols" },
  { code: "\\hbar", symbol: "ℵ", category: "symbols" },
  { code: "\\ell", symbol: "ℓ", category: "symbols" },
  { code: "\\wp", symbol: "℘", category: "symbols" },
  { code: "\\Re", symbol: "ℛ", category: "symbols" },
  { code: "\\Im", symbol: "ℐ", category: "symbols" },
  { code: "\\mho", symbol: "℧", category: "symbols" },
  { code: "\\bullet", symbol: "•", category: "symbols" },

  // Accents
  { code: "\\acute{e}", symbol: "é", category: "accents" },
  { code: "\\grave{a}", symbol: "à", category: "accents" },
  { code: "\\ddot{o}", symbol: "ö", category: "accents" },
  { code: "\\check{x}", symbol: "x̌", category: "accents" },
  { code: "\\breve{y}", symbol: "y̆", category: "accents" },
  { code: "\\tilde{n}", symbol: "ñ", category: "accents" },

  // Math symbols
  { code: "+", symbol: "+", category: "math" },
  { code: "-", symbol: "−", category: "math" },
  { code: "=", symbol: "=", category: "math" },
  { code: "\\times", symbol: "×", category: "math" },
  { code: "\\div", symbol: "÷", category: "math" },
  { code: "\\cdot", symbol: "·", category: "math" },
  { code: "\\star", symbol: "★", category: "math" },
  { code: "\\circ", symbol: "◦", category: "math" },

  // superscript and subscript
  { code: "x^2", symbol: "x²", category: "scripting" },
  { code: "y_n", symbol: "yₙ", category: "scripting" },
  { code: "a_{ij}", symbol: "aᵢⱼ", category: "scripting" },
  { code: "b^k_n", symbol: "bᵏₙ", category: "scripting" },
  { code: "f'(x)", symbol: "f'(x)", category: "scripting" },
  { code: "x^n_k", symbol: "xⁿₖ", category: "scripting" },

  // Big Operators
  { code: "\\sum", symbol: "∑", category: "bigops" },
  { code: "\\prod", symbol: "∏", category: "bigops" },
  { code: "\\coprod", symbol: "∐", category: "bigops" },
  { code: "\\bigcap", symbol: "⋂", category: "bigops" },
  { code: "\\bigcup", symbol: "⋃", category: "bigops" },
  { code: "\\iint", symbol: "∬", category: "bigops" },
  { code: "\\iiint", symbol: "∭", category: "bigops" },
  { code: "\\oint", symbol: "∮", category: "bigops" },

  // Binary relations
  { code: "\\leq", symbol: "≤", category: "relations" },
  { code: "\\geq", symbol: "≥", category: "relations" },
  { code: "\\equiv", symbol: "≡", category: "relations" },
  { code: "\\approx", symbol: "≈", category: "relations" },
  { code: "\\sim", symbol: "∼", category: "relations" },
  { code: "\\neq", symbol: "≠", category: "relations" },
  { code: "\\propto", symbol: "∝", category: "relations" },
  { code: "\\perp", symbol: "⊥", category: "relations" },
  { code: "\\cong", symbol: "≅", category: "relations" },

  // Binary Operators
  { code: "\\pm", symbol: "±", category: "binops" },
  { code: "\\mp", symbol: "∓", category: "binops" },
  { code: "\\oplus", symbol: "⊕", category: "binops" },
  { code: "\\otimes", symbol: "⊗", category: "binops" },
  { code: "\\odot", symbol: "⊙", category: "binops" },
  { code: "\\ominus", symbol: "⊖", category: "binops" },
  { code: "\\oslash", symbol: "⊘", category: "binops" },
  { code: "\\uplus", symbol: "⊎", category: "binops" },
  { code: "\\sqcap", symbol: "⊓", category: "binops" },
  { code: "\\sqcup", symbol: "⊔", category: "binops" },
];

export const COLOR_PALETTES: ColorPalette[] = [
  {
    id: "amber-terminal",
    name: "Amber Terminal",
    background: "#080400",
    textColors: ["#331800", "#994c00", "#ff8000", "#ffaa33", "#ffe5cc"],
    description: "Vintage CRT phosphor amber theme"
  },
  {
    id: "matrix-digital",
    name: "Matrix Code",
    background: "#020a02",
    textColors: ["#002200", "#006600", "#00cc00", "#33ff33", "#d9ffd9"],
    description: "Classic neon green falling code vibe"
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neon",
    background: "#0e051a",
    textColors: ["#1a0033", "#ff0055", "#00ffcc", "#ffcc00", "#ffffff"],
    description: "High-octane synthwave magenta and cyan"
  },
  {
    id: "chalkboard",
    name: "Classic Chalkboard",
    background: "#1c2e24",
    textColors: ["#2d4a3a", "#e8e5d7", "#f3edd3", "#a8dadc", "#f1faee"],
    description: "Dusty chalk aesthetic on green slate blackboard"
  },
  {
    id: "blueprint",
    name: "Classic Blueprint",
    background: "#0b3c5d",
    textColors: ["#1d5f8a", "#328cc1", "#d9b310", "#98dbc6", "#ffffff"],
    description: "Technical grid outline drawing in architecture blue"
  },
  {
    id: "sunset-equations",
    name: "Sunset Equations",
    background: "#15051a",
    textColors: ["#310d20", "#901a1e", "#f35b04", "#f18701", "#f7b801"],
    description: "Warm gradient representing physical heat models"
  },
  {
    id: "royal-math",
    name: "Royal Scholastic",
    background: "#0b0c10",
    textColors: ["#1f2833", "#c5a059", "#45a29e", "#66fcf1", "#ffffff"],
    description: "Prestigious academic publishing theme in gold and teal"
  },
  {
    id: "monochrome-dark",
    name: "Academic Slate",
    background: "#121212",
    textColors: ["#2a2a2a", "#555555", "#888888", "#cccccc", "#ffffff"],
    description: "Pure grayscale elements on a deep slate base"
  },
  {
    id: "monochrome-light",
    name: "Journal Print",
    background: "#fbfaf7",
    textColors: ["#e0ddd5", "#9e9a8f", "#6b675d", "#33322e", "#0f0f0e"],
    description: "Classic physical journal article print (Light theme)"
  }
];
