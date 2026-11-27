import { EngineState, TextGridCapture } from './types';
import { isTextExportableMode, renderAsciiMode } from './renderers/asciiRenderer';
import { renderDitherMode } from './renderers/ditherRenderer';
import { paintBackdrop } from './renderers/helpers';
import { renderPixelAndGeoMode } from './renderers/pixelRenderer';
import { applyPostProcessing } from './renderers/postfx';
import { renderWebGLMode } from './renderers/webglRenderer';

export function renderFrame(
  s: EngineState,
  outputCanvas: HTMLCanvasElement,
  timeMs = 0,
  captureText = false,
): TextGridCapture | null {
  const src = s.source;
  if (!src) return null;

  const w = Math.max(1, s.sourceW || outputCanvas.width || 716);
  const h = Math.max(1, s.sourceH || outputCanvas.height || 1024);
  if (outputCanvas.width !== w || outputCanvas.height !== h) {
    outputCanvas.width = w;
    outputCanvas.height = h;
  }

  const ctx = outputCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  // 1. Backdrop
  paintBackdrop(ctx, src, w, h, s);

  // 2. Style pass
  let textGrid: TextGridCapture | null = null;
  if (isTextExportableMode(s.renderMode)) {
    textGrid = renderAsciiMode(ctx, src, w, h, s, timeMs, captureText);
  } else if (s.renderMode === 'dither') {
    renderDitherMode(ctx, src, w, h, s, timeMs);
  } else if (!renderPixelAndGeoMode(ctx, src, w, h, s)) {
    if (!renderWebGLMode(ctx, src, w, h, s, timeMs)) {
      ctx.drawImage(src, 0, 0, w, h);
    }
  }

  // 3. Directional Light overlay
  if (s.lightEnabled && s.lightIntensity > 0) {
    const rad = (s.lightAngle * Math.PI) / 180;
    const lx = w * (0.5 + Math.cos(rad) * 0.45);
    const ly = h * (0.5 + Math.sin(rad) * 0.45);
    const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, Math.max(w, h) * 0.75);
    grad.addColorStop(0, s.lightColor || '#ffffff');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = Math.min(1, s.lightIntensity / 100);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 4. Mask
  if (s.maskEnabled && s.maskShape !== 'none') {
    ctx.save();
    ctx.globalCompositeOperation = s.maskInvert ? 'destination-out' : 'destination-in';
    const grad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.5,
      Math.min(w, h) * 0.25 * (1 - s.maskFeather / 120),
      w * 0.5,
      h * 0.5,
      Math.min(w, h) * 0.5,
    );
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 5. Post-processing stack
  applyPostProcessing(ctx, w, h, s, timeMs);

  // 6. Text Overlay
  if (s.textEnabled && s.textContent) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, s.textOpacity / 100));
    ctx.fillStyle = s.textColor || '#ffffff';
    ctx.font = `700 ${s.textSize}px ${s.textFont || 'monospace'}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.textContent, (s.textX / 100) * w, (s.textY / 100) * h);
    ctx.restore();
  }

  return textGrid;
}
