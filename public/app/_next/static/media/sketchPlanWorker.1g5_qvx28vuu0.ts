// Web Worker for the Sketch mode's pen plan (engine/sketchDraw.ts).
//
// buildSketchPlan is a few hundred ms of pure typed-array work at 1280², run
// again whenever the image or a Sketch slider changes while animating. Done on
// the main thread that was a visible freeze; here it is not. The plan comes
// back without its inputs (b1 / b2 / lum), which the caller still holds.

import { buildSketchPlan } from "./sketchDraw";

self.onmessage = (e: MessageEvent) => {
  const { id, b1, b2, lum, w, h, tau, phi, eps, shading, dir } = e.data;
  const plan = buildSketchPlan(b1, b2, lum, w, h, tau, phi, eps, shading, dir);
  const out = { ...plan, b1: null, b2: null, lum: null };
  const bufs = new Set<ArrayBuffer>();
  for (const v of Object.values(out)) {
    if (ArrayBuffer.isView(v)) bufs.add(v.buffer as ArrayBuffer);
  }
  (self as unknown as Worker).postMessage({ id, plan: out }, [...bufs]);
};
