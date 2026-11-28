/*
 * Additive theme-toggle enhancement: capture the click coordinates on the
 * theme-toggle button so the circular reveal originates from where the user
 * clicked, not from the screen center.
 *
 * The scaffold's toggle already calls document.startViewTransition() but
 * never sets any origin CSS variables, so the browser falls back to its
 * default center crossfade. Companion CSS (light-mode-fixes.css) reads
 * --reveal-x / --reveal-y and animates ::view-transition-new(root) as an
 * expanding circle.
 *
 * Runs in the click capture phase so the CSS vars are set BEFORE React's
 * onClick fires startViewTransition.
 */

(function () {
  'use strict';

  const TOGGLE_ID = 'menu-theme-toggle';

  function findToggle(target) {
    let el = target;
    for (let d = 0; el && d < 6; d++) {
      if (el.nodeType === 1 && el.id === TOGGLE_ID) return el;
      el = el.parentElement;
    }
    return null;
  }

  document.addEventListener('click', function (e) {
    const btn = findToggle(e.target);
    if (!btn) return;
    // Prefer the actual pointer coordinates; if the click was keyboard-
    // fired (clientX/Y == 0), fall back to the button's center.
    let x = e.clientX, y = e.clientY;
    if (!x && !y) {
      const r = btn.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    const root = document.documentElement;
    root.style.setProperty('--reveal-x', x + 'px');
    root.style.setProperty('--reveal-y', y + 'px');
  }, true);
})();
