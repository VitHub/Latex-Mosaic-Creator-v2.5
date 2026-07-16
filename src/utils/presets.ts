/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PresetImage {
  id: string;
  name: string;
  description: string;
  generate: (canvas: HTMLCanvasElement) => void;
}

export const PRESET_IMAGES: PresetImage[] = [
  {
    id: "mandelbrot",
    name: "Mandelbrot Fractal",
    description: "The classic chaotic equation plotted in cosmic colors",
    generate: (canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;
      
      const imgData = ctx.createImageData(width, height);
      const data = imgData.data;

      const maxIt = 120;
      for (let py = 0; py < height; py++) {
        for (let px = 0; px < width; px++) {
          // Map to complex plane [-2.0, 0.5] x [-1.25, 1.25]
          const x0 = -2.0 + (px / width) * 2.5;
          const y0 = -1.25 + (py / height) * 2.5;

          let x = 0.0;
          let y = 0.0;
          let iteration = 0;

          while (x*x + y*y <= 4 && iteration < maxIt) {
            const xtemp = x*x - y*y + x0;
            y = 2*x*y + y0;
            x = xtemp;
            iteration++;
          }

          const pixelIdx = (py * width + px) * 4;
          if (iteration === maxIt) {
            data[pixelIdx] = 0;     // R
            data[pixelIdx + 1] = 0; // G
            data[pixelIdx + 2] = 0; // B
          } else {
            // Color map based on iterations
            const hue = iteration / maxIt;
            const r = Math.round(Math.sin(hue * Math.PI) * 255);
            const g = Math.round(Math.sin(hue * Math.PI + Math.PI / 3) * 255);
            const b = Math.round(Math.cos(hue * Math.PI) * 255);

            data[pixelIdx] = Math.max(0, Math.min(255, r));
            data[pixelIdx + 1] = Math.max(0, Math.min(255, g));
            data[pixelIdx + 2] = Math.max(0, Math.min(255, b));
          }
          data[pixelIdx + 3] = 255; // A
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }
  },
  {
    id: "spirograph",
    name: "Spirograph Mandala",
    description: "A harmonograph overlay of cycloids and sine wave orbits",
    generate: (canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;

      // Dark background
      ctx.fillStyle = "#0c051a";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width, height) * 0.42;

      // Draw beautiful mathematical spirographs
      ctx.lineWidth = 1.5;
      
      const numRings = 4;
      for (let r = 0; r < numRings; r++) {
        const rRatio = (r + 1) / numRings;
        const currentR = R * rRatio;
        const k = 6.4 - r * 0.8; // variable loops

        ctx.beginPath();
        for (let theta = 0; theta < Math.PI * 16; theta += 0.02) {
          const x = cx + currentR * ((k - 1) * Math.cos(theta) + Math.cos((k - 1) * theta)) / k;
          const y = cy + currentR * ((k - 1) * Math.sin(theta) - Math.sin((k - 1) * theta)) / k;
          
          if (theta === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        
        // Ring gradient styling
        const grad = ctx.createLinearGradient(0, 0, width, height);
        if (r % 3 === 0) {
          grad.addColorStop(0, "#ff007f");
          grad.addColorStop(1, "#3f00ff");
        } else if (r % 3 === 1) {
          grad.addColorStop(0, "#00f6ff");
          grad.addColorStop(1, "#ffd200");
        } else {
          grad.addColorStop(0, "#a8ff78");
          grad.addColorStop(1, "#78ffd6");
        }
        ctx.strokeStyle = grad;
        ctx.stroke();
      }

      // Draw supporting polar coordinate rings and grid elements
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 6; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (R / 6) * i, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
        ctx.stroke();
      }
    }
  },
  {
    id: "wavefunction",
    name: "Schrödinger Probability",
    description: "Simulated interference patterns of a quantum wavefunction",
    generate: (canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;

      const imgData = ctx.createImageData(width, height);
      const data = imgData.data;

      const cx1 = width * 0.35;
      const cy1 = height * 0.45;
      const cx2 = width * 0.65;
      const cy2 = height * 0.55;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          // Compute distances
          const d1 = Math.sqrt((x - cx1)**2 + (y - cy1)**2);
          const d2 = Math.sqrt((x - cx2)**2 + (y - cy2)**2);

          // Wave equation components
          const k = 0.12; // wave number
          const psi1 = Math.sin(k * d1) / (1 + d1 * 0.005);
          const psi2 = Math.sin(k * d2) / (1 + d2 * 0.005);

          // Superposition
          const psi = psi1 + psi2;
          const probability = psi * psi; // intensity of wave

          // Map probability to an amazing quantum color spectrum (dark blue to magenta to gold)
          const normProb = Math.min(1.0, probability / 3.0);
          const idx = (y * width + x) * 4;

          const r = Math.round(normProb * 240 + (1 - normProb) * 10);
          const g = Math.round(Math.sin(normProb * Math.PI) * 120 + normProb * 40);
          const b = Math.round((1 - normProb) * 80 + normProb * 255);

          data[idx] = Math.max(0, Math.min(255, r));
          data[idx + 1] = Math.max(0, Math.min(255, g));
          data[idx + 2] = Math.max(0, Math.min(255, b));
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(imgData, 0, 0);

      // Add elegant technical annotations like graph limits
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "10px monospace";
      ctx.fillText("ψ(x, y) = A(e^(ikr₁) + e^(ikr₂))", 15, 25);
      ctx.fillText("|ψ|² Probability Density Plot", 15, 40);
      ctx.fillText("Region: x ∈ [-π, π], y ∈ [-π, π]", 15, height - 20);
    }
  },
  {
    id: "academic_portrait",
    name: "Golden Geometry Face",
    description: "An artistic layout of geometric face forms conforming to the golden ratio",
    generate: (canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const width = canvas.width;
      const height = canvas.height;

      // Golden ratio layout
      ctx.fillStyle = "#18181b";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const size = Math.min(width, height) * 0.7;

      // Draw golden spirals and logarithmic triangles representing a face
      ctx.lineWidth = 1;

      // Golden spiral
      let a = 1.5;
      let b = 0.30634; // Golden ratio constant log spiral
      ctx.beginPath();
      ctx.strokeStyle = "rgba(212, 175, 55, 0.65)"; // gold
      for (let theta = 0; theta < Math.PI * 12; theta += 0.01) {
        const r = a * Math.exp(b * theta);
        const x = cx + r * Math.cos(theta) - size * 0.1;
        const y = cy + r * Math.sin(theta) + size * 0.15;
        
        if (r > size * 0.8) break;
        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Human face profile elements drawn as styled vector geometry
      ctx.strokeStyle = "rgba(99, 102, 241, 0.5)"; // indigo
      ctx.fillStyle = "rgba(99, 102, 241, 0.05)";
      ctx.beginPath();
      ctx.moveTo(cx - size * 0.3, cy - size * 0.4); // forehead
      ctx.bezierCurveTo(cx - size * 0.05, cy - size * 0.35, cx - size * 0.05, cy - size * 0.1, cx - size * 0.15, cy - size * 0.05); // brow
      ctx.lineTo(cx + size * 0.15, cy + size * 0.0); // nose tip
      ctx.lineTo(cx - size * 0.1, cy + size * 0.12); // under nose
      ctx.lineTo(cx + size * 0.05, cy + size * 0.18); // lips
      ctx.lineTo(cx - size * 0.15, cy + size * 0.28); // chin
      ctx.bezierCurveTo(cx - size * 0.4, cy + size * 0.35, cx - size * 0.5, cy + size * 0.1, cx - size * 0.4, cy - size * 0.2); // jaw
      ctx.closePath();
      ctx.stroke();
      ctx.fill();

      // Golden ratio circle grids
      ctx.strokeStyle = "rgba(236, 72, 153, 0.35)"; // pink
      ctx.beginPath();
      ctx.arc(cx - size * 0.15, cy - size * 0.08, size * 0.35, 0, Math.PI * 2); // main brain circle
      ctx.stroke();

      ctx.strokeStyle = "rgba(16, 185, 129, 0.4)"; // green
      ctx.beginPath();
      ctx.arc(cx - size * 0.08, cy + size * 0.15, size * 0.216, 0, Math.PI * 2); // jaw circle
      ctx.stroke();

      // Tech details
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.font = "9px monospace";
      ctx.fillText("GOLDEN SECTIO Φ = 1.618033", cx - size * 0.4, cy + size * 0.42);
      ctx.fillText("Logarithmic Golden Spiral", cx - size * 0.4, cy + size * 0.45);
    }
  }
];
