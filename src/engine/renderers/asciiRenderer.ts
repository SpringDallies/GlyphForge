import { getActiveChars } from '../store';
import { EngineState, TextGridCapture } from '../types';
import { adjustRgb, canvasBlendMode, sampleSourceImageData } from './helpers';

export function isTextExportableMode(mode: string): boolean {
  return (
    mode === 'characters' ||
    mode === 'mixed' ||
    mode === 'braille' ||
    mode === 'block-chars' ||
    mode === 'asciiStudio' ||
    mode === 'dots' ||
    mode === 'keycap'
  );
}

export function renderAsciiMode(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
  s: EngineState,
  timeMs: number,
  captureText: boolean,
): TextGridCapture | null {
  const cellH = Math.max(4, Math.round(s.fontSize));
  const cellW = s.renderMode === 'keycap' ? cellH : Math.max(3, Math.round(cellH * 0.62));
  const cols = Math.max(1, Math.floor(w / cellW));
  const rows = Math.max(1, Math.floor(h / cellH));

  const img = sampleSourceImageData(source, cols, rows);
  if (!img) return null;

  let ramp = getActiveChars(s);
  if (s.renderMode === 'block-chars') ramp = '█▓▒░ ';
  else if (s.renderMode === 'braille') ramp = '⣿⣷⣶⣦⣤⣄⣀⡀ ';
  else if (s.renderMode === 'dots') ramp = '●◉◎○· ';
  else if (s.renderMode === 'mixed') ramp = '@#%WM80Xx+=~-:,. ';

  const chOut = captureText ? new Array<string>(cols * rows).fill(' ') : [];
  const rgbaOut = captureText ? new Uint8ClampedArray(cols * rows * 4) : new Uint8ClampedArray(0);
  let drawn = 0;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, s.charOpacity / 100));
  ctx.globalCompositeOperation = canvasBlendMode(s.blendMode);
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.font = `${s.renderMode === 'keycap' ? '600 ' : ''}${cellH}px ui-monospace, SFMono-Regular, Menlo, monospace`;

  const cov = s.coverage / 100;
  const darkCut = s.darkThreshold / 255;
  const animPhase = s.animated ? timeMs * 0.002 * s.animSpeed : 0;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const idx = (row * cols + col) * 4;
      const a = img.data[idx + 3];
      if (a < 10) continue;

      const [r, g, b] = adjustRgb(img.data[idx], img.data[idx + 1], img.data[idx + 2], s);
      let lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      if (s.invert) lum = 1 - lum;

      if (lum < darkCut * 0.4 && s.shadowCut >= 0) continue;
      if (cov < 1 && ((col * 1301 + row * 9377) % 100) / 100 > cov) continue;

      let charIdx = Math.floor((1 - lum) * (ramp.length - 1));
      if (s.randomChars || s.animated) {
        const jitter = Math.floor(Math.abs(Math.sin(col * 12.9898 + row * 78.233 + animPhase)) * 3);
        charIdx = (charIdx + jitter) % ramp.length;
      }
      charIdx = Math.max(0, Math.min(ramp.length - 1, charIdx));
      const ch = ramp[charIdx] || ' ';

      const cx = col * cellW + cellW * 0.5;
      const cy = row * cellH + cellH * 0.5;

      if (s.renderMode === 'keycap') {
        ctx.fillStyle = `rgba(${Math.round(r * 0.2)},${Math.round(g * 0.2)},${Math.round(b * 0.2)},0.9)`;
        ctx.fillRect(col * cellW + 1, row * cellH + 1, cellW - 2, cellH - 2);
        ctx.strokeStyle = `rgba(${r},${g},${b},0.45)`;
        ctx.lineWidth = 1;
        ctx.strokeRect(col * cellW + 1, row * cellH + 1, cellW - 2, cellH - 2);
      }

      if (ch !== ' ') {
        ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        ctx.fillText(ch, cx, cy);
        drawn++;
      }

      if (captureText) {
        const outIdx = row * cols + col;
        chOut[outIdx] = ch;
        rgbaOut[outIdx * 4] = r;
        rgbaOut[outIdx * 4 + 1] = g;
        rgbaOut[outIdx * 4 + 2] = b;
        rgbaOut[outIdx * 4 + 3] = a;
      }
    }
  }

  if (s.dotGridOverlay) {
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        ctx.fillRect(col * cellW, row * cellH, 1, 1);
      }
    }
  }

  ctx.restore();
  return captureText ? { cols, rows, drawn, ch: chOut, rgba: rgbaOut } : null;
}
