/*
 * Additive hotfix: 80% of Inspire clicks come out with NO named-colour tint.
 *
 * By design (lib/restyleLooks.ts) every Inspire click stamps one of the 4
 * named filters (Warm / Cool / Vintage / Cyber) on top of the base look, at
 * its default opacity. Per user request, we want ~80% of Inspire results
 * to keep their natural colours instead of a stamped tint.
 *
 * Approach: intercept Inspire clicks in the capture phase, dice-roll once
 * at click time, then watch window.state for the tint to appear. Keep
 * clearing it whenever it re-appears for 2.5s (Inspire is async: the tint
 * can be stamped BEFORE image load and again as part of the render callback,
 * so a one-shot clear isn't enough; we need to squash any re-stamps too).
 * Restyle uses the same filter pool but is a separate button, left alone.
 * Boot picks a random Inspire too so we run the same clear on first paint.
 */

(function () {
  'use strict';

  const NO_TINT_PROBABILITY = 0.80;

  const INSPIRE_TINTS = new Set([
    '#ff8a3c', // Warm
    '#3ca6ff', // Cool
    '#d8b46a', // Vintage
    '#00e5ff', // Cyber
  ]);

  const WATCH_MS = 2500;
  const POLL_MS = 25;

  let watchUntil = 0;
  let clearWhenTinted = false;
  let watching = false;

  function isInspireTint(hex) {
    if (!hex || typeof hex !== 'string') return false;
    return INSPIRE_TINTS.has(hex.toLowerCase());
  }

  function clearOverlay() {
    const s = window.state;
    if (!s) return;
    s.overlayOpacity = 0;
    s.overlayColor = '#ffffff';
    s.overlayBlend = 'multiply';
    s.grayscale = 0;
    if (typeof window.__TEST_queueRender === 'function') {
      window.__TEST_queueRender();
    }
  }

  function watch() {
    if (!watching) return;
    if (Date.now() > watchUntil) { watching = false; return; }
    const s = window.state;
    if (s && clearWhenTinted && isInspireTint(s.overlayColor) && (s.overlayOpacity || 0) > 0) {
      clearOverlay();
    }
    setTimeout(watch, POLL_MS);
  }

  function arm() {
    clearWhenTinted = Math.random() < NO_TINT_PROBABILITY;
    watchUntil = Date.now() + WATCH_MS;
    if (!watching) { watching = true; setTimeout(watch, POLL_MS); }
  }

  function isInspireButton(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'btn-inspire-float') return true;
    const raw = (el.textContent || '').trim();
    if (!raw || raw.length > 40) return false;
    const t = raw.toLowerCase();
    if (t === 'inspire' || t === 'inspire me') return true;
    return false;
  }

  function onClick(e) {
    let el = e.target;
    for (let depth = 0; el && depth < 5; depth++) {
      if (isInspireButton(el)) { arm(); return; }
      el = el.parentElement;
    }
  }

  // First-paint boot uses Inspire too. Roll the die once on load so ~80%
  // of first paints also come out untinted.
  function bootRoll() {
    if (!window.state) { setTimeout(bootRoll, 200); return; }
    arm();
  }

  document.addEventListener('click', onClick, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootRoll);
  } else {
    bootRoll();
  }
})();
