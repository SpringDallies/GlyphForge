import { EngineState } from '../types';
import { adjustRgb, canvasBlendMode, sampleSourceImageData } from './helpers';

export function renderPixelAndGeoMode(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
  s: EngineState,
): boolean {
  const mode = s.renderMode;
  const handled = new Set([
    'pixel',
    'mosaic',
    'lego',
    '3d',
    'hexmosaic',
    'ledmatrix',
    'cross',
    'diamond',
    'lines',
    'diagonal',
  ]);
  if (!handled.has(mode)) return false;

  const cell = Math.max(4, Math.round(s.fontSize));
  const cols = Math.max(1, Math.floor(w / cell));
  const rows = Math.max(1, Math.floor(h / cell));
  const img = sampleSourceImageData(source, cols, rows);
  if (!img) return true;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, s.charOpacity / 100));
  ctx.globalCompositeOperation = canvasBlendMode(s.blendMode);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const idx = (row * cols + col) * 4;
      const a = img.data[idx + 3];
      if (a < 10) continue;

      const [r, g, b] = adjustRgb(img.data[idx], img.data[idx + 1], img.data[idx + 2], s);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const x = col * cell;
      const y = row * cell;
      const cx = x + cell * 0.5;
      const cy = y + cell * 0.5;

      ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
      ctx.strokeStyle = ctx.fillStyle;

      if (mode === 'pixel') {
        ctx.fillRect(x, y, cell, cell);
      } else if (mode === 'mosaic') {
        const pad = Math.max(1, cell * 0.1);
        ctx.fillRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2);
      } else if (mode === 'lego') {
        ctx.fillRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
        ctx.fillStyle = `rgba(255,255,255,0.25)`;
        ctx.beginPath();
        ctx.arc(cx, cy, cell * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(0,0,0,0.35)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (mode === '3d') {
        const depth = Math.max(2, lum * cell * 0.65);
        ctx.fillRect(x + 1, y + 1 - depth * 0.3, cell - 2, cell - 2);
        ctx.fillStyle = `rgba(0,0,0,0.35)`;
        ctx.fillRect(x + 1, y + cell - 1 - depth * 0.3, cell - 2, depth * 0.3);
      } else if (mode === 'hexmosaic') {
        const ox = row % 2 === 1 ? cell * 0.5 : 0;
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k + Math.PI / 6;
          const px = cx + ox + Math.cos(ang) * cell * 0.52;
          const py = cy + Math.sin(ang) * cell * 0.52;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      } else if (mode === 'ledmatrix') {
        ctx.beginPath();
        ctx.arc(cx, cy, cell * 0.38 * (0.35 + 0.65 * lum), 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'cross') {
        const arm = cell * 0.4 * Math.max(0.15, lum);
        ctx.lineWidth = Math.max(1, cell * 0.15);
        ctx.beginPath();
        ctx.moveTo(cx - arm, cy);
        ctx.lineTo(cx + arm, cy);
        ctx.moveTo(cx, cy - arm);
        ctx.lineTo(cx, cy + arm);
        ctx.stroke();
      } else if (mode === 'diamond') {
        const rad = cell * 0.45 * Math.max(0.15, lum);
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad);
        ctx.lineTo(cx + rad, cy);
        ctx.lineTo(cx, cy + rad);
        ctx.lineTo(cx - rad, cy);
        ctx.closePath();
        ctx.fill();
      } else if (mode === 'lines') {
        ctx.lineWidth = Math.max(1, cell * 0.75 * lum);
        ctx.beginPath();
        ctx.moveTo(x, cy);
        ctx.lineTo(x + cell, cy);
        ctx.stroke();
      } else if (mode === 'diagonal') {
        ctx.lineWidth = Math.max(1, cell * 0.55 * lum);
        ctx.beginPath();
        ctx.moveTo(x, y + cell);
        ctx.lineTo(x + cell, y);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
  return true;
}
