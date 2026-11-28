// Web Worker for Edge Detection.
//
// Offloads heavy convolution math from the main thread. Emits the same three
// buffers the renderer expects — `edges` (thick magnitude for the soft glow),
// `ridge` (1px thinned contour for inked tracing), `dirs` (orientation bin for
// glyph choice) — but derives them from a subject-focused pipeline instead of a
// bare Sobel pass:
//
//   1. Gaussian pre-smooth      → kills per-pixel sensor noise before gradients.
//   2. Colour structure tensor  → gradient over R,G,B (Di Zenzo), so chroma
//                                  edges with flat luma survive.
//   3. Tensor integration blur  → smear Jxx/Jyy/Jxy over a window so a pixel's
//                                  coherence reflects its NEIGHBOURHOOD, the
//                                  basis for telling contours from texture.
//   4. Coherence weighting      → contours = one dominant local orientation
//                                  (high coherence); texture/noise = mixed
//                                  orientations (low coherence) → suppressed.
//   5. Coarse-scale gate        → a half-res pass agrees on large silhouettes
//                                  and washes out fine texture entirely.
//   6. Adaptive floor + NMS     → per-image threshold, then thin to 1px ridges.
//   7. Morphological close      → fill speckle gaps in the THICK glow band only
//                                  (ridge stays thin, so ink strokes read clean).
//
// All steps are separable / single-pass and operate on typed arrays — Canvas2D
// ImageData in, plain ArrayBuffers out. No DOM, no WebGL, no external libs.

const EPS = 1e-6;

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0 + EPS));
  return t * t * (3 - 2 * t);
}

// Separable Gaussian (5-tap [1 4 6 4 1]/16, σ≈1) with clamped edges. Running it
// N times widens the effective σ (≈√N). Writes into `dst`, scratch in `tmp`.
function blur5(src: Float32Array, dst: Float32Array, tmp: Float32Array, w: number, h: number, passes = 1): void {
  let from = src;
  for (let p = 0; p < passes; p++) {
    // Horizontal.
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const x0 = x > 1 ? x - 2 : 0, x1 = x > 0 ? x - 1 : 0;
        const x3 = x < w - 1 ? x + 1 : w - 1, x4 = x < w - 2 ? x + 2 : w - 1;
        tmp[row + x] =
          (from[row + x0] + 4 * from[row + x1] + 6 * from[row + x] + 4 * from[row + x3] + from[row + x4]) / 16;
      }
    }
    // Vertical.
    for (let y = 0; y < h; y++) {
      const y0 = (y > 1 ? y - 2 : 0) * w, y1 = (y > 0 ? y - 1 : 0) * w;
      const yc = y * w;
      const y3 = (y < h - 1 ? y + 1 : h - 1) * w, y4 = (y < h - 2 ? y + 2 : h - 1) * w;
      for (let x = 0; x < w; x++) {
        dst[yc + x] = (tmp[y0 + x] + 4 * tmp[y1 + x] + 6 * tmp[yc + x] + 4 * tmp[y3 + x] + tmp[y4 + x]) / 16;
      }
    }
    from = dst; // chain further passes off the result
  }
}

interface TensorResult {
  mag: Float32Array;   // sqrt of largest tensor eigenvalue (gradient strength)
  coh: Float32Array;   // 0..1 anisotropy: how single-directional the local edge is
  phi: Float32Array;   // dominant gradient orientation in [0,π)
}

// Colour structure tensor at one resolution. `chans` is [R,G,B] as Float32 0..255,
// already split out. Returns smoothed magnitude / coherence / orientation fields.
function structureTensor(chans: Float32Array[], w: number, h: number): TensorResult {
  const n = w * h;
  const tmpA = new Float32Array(n);
  const tmpB = new Float32Array(n);
  const sm: Float32Array[] = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];

  // (1) Pre-smooth each channel — gradients of noise are huge; blur first.
  for (let c = 0; c < 3; c++) blur5(chans[c], sm[c], tmpB, w, h, 1);

  // (2) Accumulate the per-pixel colour structure tensor J = Σ_c ∇c ∇cᵀ.
  const Jxx = new Float32Array(n), Jyy = new Float32Array(n), Jxy = new Float32Array(n);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      let gx = 0, gy = 0;
      // sum tensor across channels (not summing gradients — that cancels opposing
      // chroma edges; summing outer products keeps every channel's contribution).
      let jxx = 0, jyy = 0, jxy = 0;
      for (let c = 0; c < 3; c++) {
        const g = sm[c];
        gx =
          -g[i - w - 1] + g[i - w + 1] +
          -2 * g[i - 1] + 2 * g[i + 1] +
          -g[i + w - 1] + g[i + w + 1];
        gy =
          -g[i - w - 1] - 2 * g[i - w] - g[i - w + 1] +
          g[i + w - 1] + 2 * g[i + w] + g[i + w + 1];
        jxx += gx * gx; jyy += gy * gy; jxy += gx * gy;
      }
      Jxx[i] = jxx; Jyy[i] = jyy; Jxy[i] = jxy;
    }
  }

  // (3) Integration scale: blur the tensor fields (two passes, σ≈1.4). This is
  // what turns coherence into a texture discriminator — a single pixel's tensor
  // is always rank-1; only over a window does a contour stay aligned while
  // texture/noise averages toward isotropy.
  blur5(Jxx, Jxx, tmpA, w, h, 2);
  blur5(Jyy, Jyy, tmpA, w, h, 2);
  blur5(Jxy, Jxy, tmpA, w, h, 2);

  // (4) Eigen-decompose the 2×2 symmetric tensor per pixel.
  //   λ1,2 = trace/2 ± D,  D = √(((Jxx-Jyy)/2)² + Jxy²)
  //   mag  = √λ1            (dominant gradient strength)
  //   coh  = (λ1-λ2)/(λ1+λ2) = 2D/trace   (0=isotropic texture, 1=clean edge)
  //   φ    = ½·atan2(2Jxy, Jxx-Jyy)        (orientation of max change)
  const mag = new Float32Array(n), coh = new Float32Array(n), phi = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Jxx[i], b = Jyy[i], c = Jxy[i];
    const trace = a + b;
    const D = Math.sqrt(((a - b) * 0.5) * ((a - b) * 0.5) + c * c);
    const l1 = trace * 0.5 + D;
    mag[i] = Math.sqrt(l1 > 0 ? l1 : 0);
    coh[i] = trace > EPS ? (2 * D) / trace : 0;
    let p = 0.5 * Math.atan2(2 * c, a - b);
    if (p < 0) p += Math.PI; // normalise orientation to [0,π)
    phi[i] = p;
  }
  return { mag, coh, phi };
}

// Box-average downsample by 2 (cheap anti-aliasing for the coarse scale).
function downsample2(src: Float32Array, w: number, h: number, dw: number, dh: number): Float32Array {
  const out = new Float32Array(dw * dh);
  for (let y = 0; y < dh; y++) {
    const sy = y * 2, sy1 = Math.min(sy + 1, h - 1);
    for (let x = 0; x < dw; x++) {
      const sx = x * 2, sx1 = Math.min(sx + 1, w - 1);
      out[y * dw + x] =
        (src[sy * w + sx] + src[sy * w + sx1] + src[sy1 * w + sx] + src[sy1 * w + sx1]) * 0.25;
    }
  }
  return out;
}

self.addEventListener('message', (e: MessageEvent) => {
  const { imageData, w, h } = e.data;
  const src = new Uint8ClampedArray(imageData);
  const n = w * h;

  // Split RGB into planar Float32 channels for the colour tensor.
  const R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const idx = i * 4;
    R[i] = src[idx]; G[i] = src[idx + 1]; B[i] = src[idx + 2];
  }

  // (2-4) Full-resolution colour structure tensor.
  const full = structureTensor([R, G, B], w, h);

  // (5) Coarse scale: same analysis at half-res. Downsampling box-averages fine
  // texture into oblivion, so coarse coherence is a confidence map for genuine
  // large-scale silhouettes. Nearest-upsample its coherence back to full res.
  const dw = Math.max(1, w >> 1), dh = Math.max(1, h >> 1);
  const cR = downsample2(R, w, h, dw, dh);
  const cG = downsample2(G, w, h, dw, dh);
  const cB = downsample2(B, w, h, dw, dh);
  const coarse = structureTensor([cR, cG, cB], dw, dh);
  const cohCoarseUp = new Float32Array(n);
  for (let y = 0; y < h; y++) {
    const cy = Math.min(y >> 1, dh - 1) * dw;
    for (let x = 0; x < w; x++) {
      cohCoarseUp[y * w + x] = coarse.coh[cy + Math.min(x >> 1, dw - 1)];
    }
  }

  const edges = new Float32Array(n); // thick magnitude (soft glow)
  const ridge = new Float32Array(n); // thinned magnitude (inked contour)
  const dirs = new Uint8Array(n);    // edge orientation bin (glyph choice)
  const gbin = new Uint8Array(n);    // gradient direction bin (NMS neighbours)

  // (4 cont.) Texture-suppressed magnitude + adaptive-floor statistics.
  // texWeight gates magnitude by BOTH scales agreeing it is a coherent edge:
  // fine coherence (smoothstep 0.2→0.6) gives shape, coarse coherence confirms
  // the structure is large enough to be subject rather than surface detail.
  const magS = new Float32Array(n);
  let magSum = 0, magSumSq = 0, magCount = 0;
  for (let i = 0; i < n; i++) {
    const fineW = smoothstep(0.2, 0.6, full.coh[i]);
    const coarseW = 0.5 + 0.5 * cohCoarseUp[i];
    const m = full.mag[i] * fineW * coarseW;
    magS[i] = m;
    if (m > 0) { magSum += m; magSumSq += m * m; magCount++; }

    // Direction bins from the tensor orientation φ (gradient direction).
    // dirs = edge direction (φ+π/2); gbin = gradient direction (φ) for NMS.
    const p = full.phi[i];
    const a = (p + Math.PI / 2) % Math.PI;
    dirs[i] = Math.floor(((a + Math.PI / 8) % Math.PI) / (Math.PI / 4)) % 4;
    gbin[i] = Math.floor(((p + Math.PI / 8) % Math.PI) / (Math.PI / 4)) % 4;
  }

  // (6) Adaptive noise floor. Surviving texture clusters near the mean; real
  // contours sit far above it. mean + k·std adapts per image instead of a fixed
  // cutoff that breaks on busy or low-contrast frames.
  const mean = magCount ? magSum / magCount : 0;
  const variance = magCount ? Math.max(0, magSumSq / magCount - mean * mean) : 0;
  const std = Math.sqrt(variance);
  const noiseFloor = mean + 1.1 * std;

  // (6 cont.) Non-maximum suppression along the gradient normal → 1px ridge.
  // Peak geometry tested on magS; stored value is floor-subtracted so sub-floor
  // texture peaks collapse to zero.
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const m = magS[i];
      if (m <= noiseFloor) continue;
      let n1: number, n2: number;
      switch (gbin[i]) {
        case 1:  n1 = magS[i - w + 1]; n2 = magS[i + w - 1]; break; // NE-SW
        case 2:  n1 = magS[i - w];     n2 = magS[i + w];     break; // N-S
        case 3:  n1 = magS[i - w - 1]; n2 = magS[i + w + 1]; break; // NW-SE
        default: n1 = magS[i - 1];     n2 = magS[i + 1];            // E-W
      }
      if (m >= n1 && m >= n2) ridge[i] = m - noiseFloor;
    }
  }

  // (6 cont.) Soft-threshold the thick band by the same floor.
  for (let i = 0; i < n; i++) edges[i] = magS[i] > noiseFloor ? magS[i] - noiseFloor : 0;

  // (7) Morphological close (dilate→erode, 3×3) on the THICK glow band only.
  // Bridges 1px speckle gaps so the glow reads continuous along a contour;
  // the ridge map is deliberately left thin so inked strokes stay crisp.
  const dil = new Float32Array(n);
  for (let y = 0; y < h; y++) {
    const y0 = (y > 0 ? y - 1 : 0) * w, yc = y * w, y1 = (y < h - 1 ? y + 1 : h - 1) * w;
    for (let x = 0; x < w; x++) {
      const x0 = x > 0 ? x - 1 : 0, x1 = x < w - 1 ? x + 1 : w - 1;
      let mx = edges[yc + x];
      mx = Math.max(mx, edges[y0 + x0], edges[y0 + x], edges[y0 + x1]);
      mx = Math.max(mx, edges[yc + x0], edges[yc + x1]);
      mx = Math.max(mx, edges[y1 + x0], edges[y1 + x], edges[y1 + x1]);
      dil[yc + x] = mx;
    }
  }
  for (let y = 0; y < h; y++) {
    const y0 = (y > 0 ? y - 1 : 0) * w, yc = y * w, y1 = (y < h - 1 ? y + 1 : h - 1) * w;
    for (let x = 0; x < w; x++) {
      const x0 = x > 0 ? x - 1 : 0, x1 = x < w - 1 ? x + 1 : w - 1;
      let mn = dil[yc + x];
      mn = Math.min(mn, dil[y0 + x0], dil[y0 + x], dil[y0 + x1]);
      mn = Math.min(mn, dil[yc + x0], dil[yc + x1]);
      mn = Math.min(mn, dil[y1 + x0], dil[y1 + x], dil[y1 + x1]);
      edges[yc + x] = mn;
    }
  }

  // Normalise both maps to 0..1 on the surviving edges (texture already zeroed).
  let maxEdge = 0;
  for (let i = 0; i < n; i++) if (edges[i] > maxEdge) maxEdge = edges[i];
  if (maxEdge > 0) {
    const inv = 1 / maxEdge;
    for (let i = 0; i < n; i++) { edges[i] *= inv; ridge[i] *= inv; }
  }

  // Transfer buffers back (no main-thread copy of large arrays).
  self.postMessage(
    { edges: edges.buffer, ridge: ridge.buffer, dirs: dirs.buffer },
    { transfer: [edges.buffer, ridge.buffer, dirs.buffer] }
  );
});