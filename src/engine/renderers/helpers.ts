import { EngineState } from '../types';

let sampleCanvas: HTMLCanvasElement | null = null;
let sampleCtx: CanvasRenderingContext2D | null = null;

export function sampleSourceImageData(
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
): ImageData | null {
  if (!source || w <= 0 || h <= 0) return null;
  if (!sampleCanvas) {
    sampleCanvas = document.createElement('canvas');
    sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });
  }
  if (!sampleCtx) return null;
  if (sampleCanvas.width !== w || sampleCanvas.height !== h) {
    sampleCanvas.width = w;
    sampleCanvas.height = h;
  }
  sampleCtx.clearRect(0, 0, w, h);
  sampleCtx.drawImage(source, 0, 0, w, h);
  return sampleCtx.getImageData(0, 0, w, h);
}

export function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

export function adjustRgb(
  r: number,
  g: number,
  b: number,
  s: EngineState,
): [number, number, number] {
  if (s.invertImage) {
    r = 255 - r;
    g = 255 - g;
    b = 255 - b;
  }

  // Brightness (-100..100) & Contrast (-100..200)
  const bOff = s.brightness * 2.55;
  const cFactor = (100 + s.contrast) / 100;
  r = (r - 128) * cFactor + 128 + bOff;
  g = (g - 128) * cFactor + 128 + bOff;
  b = (b - 128) * cFactor + 128 + bOff;

  // Saturation (0..200) & Grayscale (0..100)
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const sat = (s.saturation / 100) * (1 - s.grayscale / 100);
  r = lum + (r - lum) * sat;
  g = lum + (g - lum) * sat;
  b = lum + (b - lum) * sat;

  // Levels
  if (s.levelsEnabled) {
    const inRange = Math.max(1, s.levelsInWhite - s.levelsInBlack);
    const outRange = s.levelsOutWhite - s.levelsOutBlack;
    const invGamma = 1 / Math.max(0.1, s.levelsGamma);
    const mapL = (v: number) => {
      const n = Math.max(0, Math.min(1, (v - s.levelsInBlack) / inRange));
      return s.levelsOutBlack + Math.pow(n, invGamma) * outRange;
    };
    r = mapL(r);
    g = mapL(g);
    b = mapL(b);
  }

  return [clampByte(r), clampByte(g), clampByte(b)];
}

export function canvasBlendMode(blendMode: string): GlobalCompositeOperation {
  const map: Record<string, GlobalCompositeOperation> = {
    Normal: 'source-over',
    Multiply: 'multiply',
    Screen: 'screen',
    Overlay: 'overlay',
    'Soft Light': 'soft-light',
    'Hard Light': 'hard-light',
    'Color Dodge': 'color-dodge',
    'Color Burn': 'color-burn',
    Darken: 'darken',
    Lighten: 'lighten',
    Difference: 'difference',
    Exclusion: 'exclusion',
    Luminosity: 'luminosity',
    Color: 'color',
  };
  return map[blendMode] ?? 'source-over';
}

export function paintBackdrop(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement,
  w: number,
  h: number,
  s: EngineState,
): void {
  ctx.save();
  ctx.clearRect(0, 0, w, h);
  if (s.bgMode === 'none') {
    ctx.restore();
    return;
  }
  ctx.globalAlpha = Math.max(0, Math.min(1, s.bgOpacity / 100));
  if (s.bgMode === 'solid') {
    ctx.fillStyle = s.bgSolidColor || '#000000';
    ctx.fillRect(0, 0, w, h);
  } else {
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, w, h);
    if (s.bgBlur > 0) {
      ctx.filter = `blur(${s.bgBlur}px)`;
    }
    ctx.drawImage(source, 0, 0, w, h);
    ctx.filter = 'none';
  }
  ctx.restore();
}
