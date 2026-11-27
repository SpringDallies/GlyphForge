import { DITHER_PALETTES } from '../catalog';
import { EngineState } from '../types';
import { adjustRgb, clampByte, sampleSourceImageData } from './helpers';

const BAYER2 = [0, 2, 3, 1];
const BAYER4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];

function bayerThreshold(x: number, y: number, size: number): number {
  if (size === 2) return (BAYER2[(y & 1) * 2 + (x & 1)] + 0.5) / 4;
  if (size === 4) return (BAYER4[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
  // Recursive Bayer 8 / 16
  let v = 0;
  let mask = size >> 1;
  let xc = x;
  let yc = y;
  for (let bit = 1; bit < size; bit <<= 1) {
    const qx = xc & 1;
    const qy = yc & 1;
    v = (v << 2) | BAYER2[qy * 2 + qx];
    xc >>= 1;
    yc >>= 1;
    void mask;
  }
  return (v + 0.5) / (size * size);
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function nearestPaletteColor(
  r: number,
  g: number,
  b: number,
  palette: [number, number, number][],
): [number, number, number] {
  let best = palette[0];
  let bestDist = Infinity;
  for (let i = 0; i < palette.length; i++) {
    const p = palette[i];
    const dr = r - p[0];
    const dg = g - p[1];
    const db = b - p[2];
    const d = dr * dr + dg * dg + db * db;
    if (d < bestDist) {
      bestDist = d;
      best = p;
    }
  }
  return best;
}

const DIFFUSION_KERNELS: Record<string, { dx: number; dy: number; w: number }[]> = {
  floyd: [
    { dx: 1, dy: 0, w: 7 / 16 },
    { dx: -1, dy: 1, w: 3 / 16 },
    { dx: 0, dy: 1, w: 5 / 16 },
    { dx: 1, dy: 1, w: 1 / 16 },
  ],
  atkinson: [
    { dx: 1, dy: 0, w: 1 / 8 },
    { dx: 2, dy: 0, w: 1 / 8 },
    { dx: -1, dy: 1, w: 1 / 8 },
    { dx: 0, dy: 1, w: 1 / 8 },
    { dx: 1, dy: 1, w: 1 / 8 },
    { dx: 0, dy: 2, w: 1 / 8 },
  ],
  stucki: [
    { dx: 1, dy: 0, w: 8 / 42 },
    { dx: 2, dy: 0, w: 4 / 42 },
    { dx: -2, dy: 1, w: 2 / 42 },
    { dx: -1, dy: 1, w: 4 / 42 },
    { dx: 0, dy: 1, w: 8 / 42 },
    { dx: 1, dy: 1, w: 4 / 42 },
    { dx: 2, dy: 1, w: 2 / 42 },
    { dx: -2, dy: 2, w: 1 / 42 },
    { dx: -1, dy: 2, w: 2 / 42 },
    { dx: 0, dy: 2, w: 4 / 42 },
    { dx: 1, dy: 2, w: 2 / 42 },
    { dx: 2, dy: 2, w: 1 / 42 },
  ],
  sierraLite: [
    { dx: 1, dy: 0, w: 2 / 4 },
    { dx: -1, dy: 1, w: 1 / 4 },
    { dx: 0, dy: 1, w: 1 / 4 },
  ],
};

let ditherOff: HTMLCanvasElement | null = null;
let ditherCtx: CanvasRenderingContext2D | null = null;

export function renderDitherMode(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
  s: EngineState,
  timeMs: number,
): void {
  const scale = Math.max(1, Math.min(12, Math.round(s.ditherScale)));
  const gw = Math.max(1, Math.floor(w / scale));
  const gh = Math.max(1, Math.floor(h / scale));
  const img = sampleSourceImageData(source, gw, gh);
  if (!img) return;

  const palDef = DITHER_PALETTES.find((p) => p.id === s.ditherPalette);
  const palette: [number, number, number][] =
    palDef && palDef.colors.length > 0 ? palDef.colors.map(hexToRgb) : [];

  const contrastMult = s.ditherContrast / 100;
  const buf = new Float32Array(gw * gh * 3);
  for (let i = 0; i < gw * gh; i++) {
    const [r0, g0, b0] = adjustRgb(img.data[i * 4], img.data[i * 4 + 1], img.data[i * 4 + 2], s);
    let r = (r0 - 128) * contrastMult + 128;
    let g = (g0 - 128) * contrastMult + 128;
    let b = (b0 - 128) * contrastMult + 128;
    if (s.ditherChromaMode === 'luminance') {
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      r = g = b = lum;
    }
    buf[i * 3] = clampByte(r);
    buf[i * 3 + 1] = clampByte(g);
    buf[i * 3 + 2] = clampByte(b);
  }

  const out = new ImageData(gw, gh);
  const kernel = DIFFUSION_KERNELS[s.ditherAlgo];
  const phase = s.ditherAnimate || s.animated ? Math.floor(timeMs * 0.02) : 0;

  if (kernel) {
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        const idx = (y * gw + x) * 3;
        const r = clampByte(buf[idx]);
        const g = clampByte(buf[idx + 1]);
        const b = clampByte(buf[idx + 2]);

        let nr: number, ng: number, nb: number;
        if (palette.length > 0) {
          [nr, ng, nb] = nearestPaletteColor(r, g, b, palette);
        } else {
          nr = r > 127 ? 255 : 0;
          ng = g > 127 ? 255 : 0;
          nb = b > 127 ? 255 : 0;
        }

        out.data[(y * gw + x) * 4] = nr;
        out.data[(y * gw + x) * 4 + 1] = ng;
        out.data[(y * gw + x) * 4 + 2] = nb;
        out.data[(y * gw + x) * 4 + 3] = 255;

        const er = r - nr;
        const eg = g - ng;
        const eb = b - nb;
        for (const k of kernel) {
          const nx = x + k.dx;
          const ny = y + k.dy;
          if (nx >= 0 && nx < gw && ny >= 0 && ny < gh) {
            const ni = (ny * gw + nx) * 3;
            buf[ni] += er * k.w;
            buf[ni + 1] += eg * k.w;
            buf[ni + 2] += eb * k.w;
          }
        }
      }
    }
  } else {
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        const idx = (y * gw + x) * 3;
        let t = 0.5;
        const px = x + phase;
        const py = y + phase;
        switch (s.ditherAlgo) {
          case 'bayer2':
            t = bayerThreshold(px, py, 2);
            break;
          case 'bayer4':
            t = bayerThreshold(px, py, 4);
            break;
          case 'bayer8':
            t = bayerThreshold(px, py, 8);
            break;
          case 'bayer16':
            t = bayerThreshold(px, py, 16);
            break;
          case 'halftone': {
            const dx = ((px % 6) - 2.5) / 3;
            const dy = ((py % 6) - 2.5) / 3;
            t = Math.min(1, Math.sqrt(dx * dx + dy * dy));
            break;
          }
          case 'radial': {
            const dx = x / gw - 0.5;
            const dy = y / gh - 0.5;
            t = (Math.sin(Math.sqrt(dx * dx + dy * dy) * 80 - phase * 0.2) + 1) * 0.5;
            break;
          }
          case 'linesH':
            t = (py % 4) / 4;
            break;
          case 'linesV':
            t = (px % 4) / 4;
            break;
          case 'linesD':
            t = ((px + py) % 5) / 5;
            break;
          case 'whiteNoise':
          case 'blueNoise': {
            const hval = Math.sin((px * 12.9898 + py * 78.233) * 1.0) * 43758.5453;
            t = hval - Math.floor(hval);
            break;
          }
        }
        const bias = (t - 0.5) * 190;
        const r = clampByte(buf[idx] + bias);
        const g = clampByte(buf[idx + 1] + bias);
        const b = clampByte(buf[idx + 2] + bias);

        let nr: number, ng: number, nb: number;
        if (palette.length > 0) {
          [nr, ng, nb] = nearestPaletteColor(r, g, b, palette);
        } else {
          nr = r > 127 ? 255 : 0;
          ng = g > 127 ? 255 : 0;
          nb = b > 127 ? 255 : 0;
        }
        out.data[(y * gw + x) * 4] = nr;
        out.data[(y * gw + x) * 4 + 1] = ng;
        out.data[(y * gw + x) * 4 + 2] = nb;
        out.data[(y * gw + x) * 4 + 3] = 255;
      }
    }
  }

  if (!ditherOff) {
    ditherOff = document.createElement('canvas');
    ditherCtx = ditherOff.getContext('2d');
  }
  if (!ditherCtx) return;
  ditherOff.width = gw;
  ditherOff.height = gh;
  ditherCtx.putImageData(out, 0, 0);

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(ditherOff, 0, 0, w, h);
  ctx.restore();
}
