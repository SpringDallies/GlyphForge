(function () {
  var running = false;
  function cleanUI() {
    if (running) return;
    running = true;
    try {
      if (document.title && /ascii\s*magic/i.test(document.title)) {
        document.title = document.title.replace(/ASCII\s*Magic/gi, 'GlyphForge');
      }
      var logo = document.querySelector('.spatial-navbar__logo');
      if (logo && logo.alt !== 'GlyphForge') {
        logo.alt = 'GlyphForge';
      }
      var h1 = document.querySelector('.spatial-navbar h1');
      if (h1 && h1.textContent !== 'GlyphForge') {
        h1.textContent = 'GlyphForge';
      }
      document.querySelectorAll('button, a').forEach(function (el) {
        var t = (el.textContent || '').trim();
        var a = el.getAttribute('aria-label') || '';
        if (
          t === 'Go Pro' ||
          t === 'Sign in' ||
          a === 'Sign in' ||
          t === 'Help' ||
          a === 'Help' ||
          t === 'Send feedback' ||
          t === 'Report a Bug' ||
          t === 'Suggest a Feature'
        ) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } finally {
      running = false;
    }
  }
  window.addEventListener('load', function () {
    cleanUI();
    new MutationObserver(cleanUI).observe(document.documentElement, { childList: true, subtree: true });
  });

  // Block external link clicks (prevent navigation away from GlyphForge)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var isExternal = /^https?:\/\//i.test(href) && !href.startsWith(location.origin);
    if (isExternal || href.includes('ascii-magic.com')) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
})();
