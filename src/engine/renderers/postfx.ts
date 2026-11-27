import { EngineState } from '../types';

let pfxScratch: HTMLCanvasElement | null = null;
let pfxScratchCtx: CanvasRenderingContext2D | null = null;

function ensureScratch(w: number, h: number): CanvasRenderingContext2D | null {
  if (!pfxScratch) {
    pfxScratch = document.createElement('canvas');
    pfxScratchCtx = pfxScratch.getContext('2d', { willReadFrequently: true });
  }
  if (pfxScratch.width !== w || pfxScratch.height !== h) {
    pfxScratch.width = w;
    pfxScratch.height = h;
  }
  return pfxScratchCtx;
}

export function applyPostProcessing(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  s: EngineState,
  timeMs: number,
): void {
  const { pfx } = s;
  if (!pfx) return;

  // 1. Pixelate
  if (pfx.pixelate?.enabled) {
    const size = Math.max(2, Number(pfx.pixelate.size ?? 4));
    const sw = Math.max(1, Math.floor(w / size));
    const sh = Math.max(1, Math.floor(h / size));
    const sc = ensureScratch(sw, sh);
    if (sc && pfxScratch) {
      sc.drawImage(ctx.canvas, 0, 0, sw, sh);
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(pfxScratch, 0, 0, sw, sh, 0, 0, w, h);
      ctx.restore();
    }
  }

  // 2. Blur & Lens (advBlur)
  if (pfx.advBlur?.enabled) {
    const amt = Math.max(0, Number(pfx.advBlur.amount ?? 35)) * 0.25;
    if (amt > 0) {
      const sc = ensureScratch(w, h);
      if (sc && pfxScratch) {
        sc.clearRect(0, 0, w, h);
        sc.filter = `blur(${amt}px)`;
        sc.drawImage(ctx.canvas, 0, 0);
        sc.filter = 'none';
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(pfxScratch, 0, 0);
      }
    }
  }

  // 3. Bloom / Character Bloom
  if (pfx.bloom?.enabled || pfx.charBloom?.enabled) {
    const intensity =
      (pfx.bloom?.enabled ? Number(pfx.bloom.intensity ?? 40) : 0) +
      (pfx.charBloom?.enabled ? Number(pfx.charBloom.intensity ?? 60) : 0);
    const blurPx = pfx.bloom?.enabled ? Math.max(4, Number(pfx.bloom.blur ?? 50) * 0.3) : 12;
    const sc = ensureScratch(w, h);
    if (sc && pfxScratch && intensity > 0) {
      sc.clearRect(0, 0, w, h);
      sc.filter = `blur(${blurPx}px) brightness(1.3)`;
      sc.drawImage(ctx.canvas, 0, 0);
      sc.filter = 'none';
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = Math.min(1, intensity / 120);
      ctx.drawImage(pfxScratch, 0, 0);
      ctx.restore();
    }
  }

  // 4. RGB Split / Chromatic / Char Chroma
  if (pfx.rgbSplit?.enabled || pfx.chromatic?.enabled || pfx.charChroma?.enabled) {
    const off = Math.round(
      Number(pfx.rgbSplit?.enabled ? pfx.rgbSplit.offset ?? 2 : 0) +
        Number(pfx.chromatic?.enabled ? pfx.chromatic.offset ?? 3 : 0) +
        Number(pfx.charChroma?.enabled ? pfx.charChroma.offset ?? 3 : 0),
    );
    if (off > 0) {
      const sc = ensureScratch(w, h);
      if (sc && pfxScratch) {
        sc.clearRect(0, 0, w, h);
        sc.drawImage(ctx.canvas, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.35;
        ctx.drawImage(pfxScratch, off, 0);
        ctx.drawImage(pfxScratch, -off, 0);
        ctx.restore();
      }
    }
  }

  // 5. Glitch slices
  if (pfx.glitch?.enabled) {
    const intensity = Number(pfx.glitch.intensity ?? 20) / 100;
    const maxSlice = Math.max(2, Number(pfx.glitch.sliceMax ?? 20));
    const count = Math.max(2, Math.round(intensity * 18));
    const seed = Math.floor(timeMs * 0.015);
    for (let i = 0; i < count; i++) {
      const r1 = Math.abs(Math.sin((i + 1) * 91.7 + seed * 13.3));
      const r2 = Math.sin((i + 1) * 47.1 + seed * 7.9);
      const y = Math.floor(r1 * h);
      const sh = Math.max(2, Math.floor(r1 * maxSlice));
      const dx = Math.round(r2 * 40 * intensity);
      if (y + sh < h) {
        const slice = ctx.getImageData(0, y, w, sh);
        ctx.putImageData(slice, dx, y);
      }
    }
  }

  // 6. Scan Lines
  if (pfx.scanLines?.enabled) {
    const intensity = Number(pfx.scanLines.intensity ?? 35) / 100;
    const spacing = Math.max(1, Number(pfx.scanLines.spacing ?? 3));
    const thickness = Math.max(1, Number(pfx.scanLines.thickness ?? 1));
    ctx.save();
    ctx.fillStyle = String(pfx.scanLines.color ?? '#000000');
    ctx.globalAlpha = intensity * 0.75;
    for (let y = 0; y < h; y += spacing + thickness) {
      ctx.fillRect(0, y, w, thickness);
    }
    ctx.restore();
  }

  // 7. Film Grain / Noise
  if (pfx.filmGrain?.enabled || pfx.noise?.enabled) {
    const amt =
      (pfx.filmGrain?.enabled ? Number(pfx.filmGrain.intensity ?? 30) : 0) +
      (pfx.noise?.enabled ? Number(pfx.noise.amount ?? 40) : 0);
    if (amt > 0) {
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;
      const strength = amt * 0.8;
      for (let i = 0; i < d.length; i += 4) {
        const n = (Math.random() - 0.5) * strength;
        d[i] = Math.max(0, Math.min(255, d[i] + n));
        d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
        d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
      }
      ctx.putImageData(img, 0, 0);
    }
  }

  // 8. Vignette
  if (pfx.vignette?.enabled) {
    const amount = Number(pfx.vignette.intensity ?? 40) / 100;
    const size = Number(pfx.vignette.size ?? 65) / 100;
    const rOuter = Math.max(w, h) * 0.75;
    const rInner = rOuter * size * 0.7;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, rInner, w * 0.5, h * 0.5, rOuter);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, String(pfx.vignette.color ?? '#000000'));
    ctx.save();
    ctx.globalAlpha = amount;
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 9. Color Overlay
  if (pfx.coloroverlay?.enabled) {
    const opacity = Math.max(0, Math.min(1, Number(pfx.coloroverlay.overlayOpacity ?? 50) / 100));
    const blend = String(pfx.coloroverlay.overlayBlend ?? 'Normal');
    const color = String(pfx.coloroverlay.overlayColor ?? '#ffffff');
    if (opacity > 0) {
      ctx.save();
      ctx.globalAlpha = opacity;
      if (blend !== 'Normal') ctx.globalCompositeOperation = blend.toLowerCase().replace(' ', '-') as any;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }
}
