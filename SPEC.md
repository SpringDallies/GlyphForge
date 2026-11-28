# ASCII Magic (`/app`) — Complete Reverse-Engineered Specification (`SPEC.md`)

Generated directly from live captures of `https://www.ascii-magic.com/app` (HTML, HARs, hydrated DOM snapshots across `390px`, `768px`, `1440px`, `2560px`, mirrored Next.js/Turbopack bundles, Web Workers, fonts, CSS, and WebGL2 shaders).

## 1. Architecture, Entry Document, Load Order & Asset Manifest

- **Framework / Runtime**: Pre-rendered static Next.js App Router (`TURBOPACK`) single-page editor hosted at `/app`.

- **Root `<html>` Attributes (SSR -> Hydrated Desktop)**: `<html lang="en" data-theme="focus" class="spatial-mode geistpixel_bce3a27e-module__8zYwhq__variable satoshi_1968b946-module__8VputG__variable" data-device="desktop">`

- **Device Classification (`data-device`)**: Determined synchronously before hydration by `inline_script_0` and reactively in module `81934` (`20r9p3u7sd2s-.js`):

  ```js
(function() {
  try {
    var q=function(x) {
      return!!(window.matchMedia&&window.matchMedia(x).matches)
    },touch=q('(pointer: coarse)')||q('(any-pointer: coarse)')||(navigator.maxTouchPoints||0)>0,primary=q('(pointer: coarse)')||q('(hover: none)'),s=Math.min(window.innerWidth,window.innerHeight),c=s<=700?(touch?'phone':'desktop'):s<=1100?(primary?'tablet':'desktop'):'desktop';
    document.documentElement.setAttribute('data-device',c);
  }
  catch(e) {
  }
})();
  ```

  - `s = Math.min(window.innerWidth, window.innerHeight)`

  - If `s <= 700` AND (`pointer: coarse` OR `any-pointer: coarse` OR `navigator.maxTouchPoints > 0`): `data-device="phone"` -> renders `MobileShell`.

  - Else if `s <= 1100` AND (`pointer: coarse` OR `hover: none`): `data-device="tablet"` -> renders `MobileShell.mob-root--tablet`.

  - Otherwise: `data-device="desktop"` -> renders `SpatialShell` + `DesktopStage`.

- **Boot Theme Init (`inline_script_1`)**: Selects a seeded mobile boot poster image from demos when `data-device === "phone"` (`--boot-poster` CSS var + `data-boot-poster` attribute).

- **`<head>` Markup & Exact Script/Style Load Order** (from `001_www.ascii-magic.com_app.html`):

```html
<meta charSet="utf-8"/><link rel="preconnect" href="/" crossorigin=""/><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="preload" as="image" href="/app/logo.png"/><style data-precedence="next" data-href="/app/_next/static/chunks/0owe66byuiunt.css /app/_next/static/chunks/0ez2mfz_ve8m9.css /app/_next/static/chunks/0x_1txvqna-i8.css /app/_next/static/chunks/17u_y4ax9q5od.css /app/_next/static/chunks/1l098pm1o7hn6.css /app/_next/static/chunks/3csbhrnatia77.css /app/_next/static/chunks/2xy1p-mmf698-.css /app/_next/static/chunks/3fwefq7az7bae.css /app/_next/static/chunks/23_b4s405vve-.css /app/_next/static/chunks/2ko6h84buzozs.css /app/_next/static/chunks/2c_lusiy9n-5-.css /app/_next/static/chunks/1qixbyi5dl417.css /app/_next/static/chunks/2mxfi3vea-fq7.css">/* [REDACTED: inlined CSS 0 & 1 — see Section 2] */</style><link rel="preload" as="script" fetchPriority="low" href="/app/_next/static/chunks/310vm2bl3xxpt.js"/><script src="/app/_next/static/chunks/1pcsvmq180ixj.js" async=""></script><script src="/app/_next/static/chunks/0121drxvog2yz.js" async=""></script><script src="/app/_next/static/chunks/0gqvq521vomxj.js" async=""></script><script src="/app/_next/static/chunks/0paxexg6-m0de.js" async=""></script><script src="/app/_next/static/chunks/turbopack-1-s4iip-s_s_c.js" async=""></script><script src="/app/_next/static/chunks/05-c3ty_6dwfk.js" async=""></script><script src="/app/_next/static/chunks/14mrh2-p_w84d.js" async=""></script><script src="/app/_next/static/chunks/36uierl886_6j.js" async=""></script><script src="/app/_next/static/chunks/20r9p3u7sd2s-.js" async=""></script><script src="/app/_next/static/chunks/0zz4y88q1ewuj.js" async=""></script><script src="/app/_next/static/chunks/28t6d7nzbme7h.js" async=""></script><script src="/app/_next/static/chunks/3y7fu659z3z66.js" async=""></script><script src="/app/_next/static/chunks/13r9ctzz_zyn5.js" async=""></script><script src="/app/_next/static/chunks/2x5c_2g-8lplw.js" async=""></script><script src="/app/_next/static/chunks/14oy7epej0wf_.js" async=""></script><script src="/app/_next/static/chunks/24fp9f7_anm40.js" async=""></script><script src="/app/_next/static/chunks/0bh3r09q91j2s.js" async=""></script><script src="/app/_next/static/chunks/3rhm3uy_rfu9c.js" async=""></script><script src="/app/_next/static/chunks/1e0_n1e_vs87l.js" async=""></script><link rel="preload" href="/app/patches/light-mode-fixes.css" as="style"/><link rel="preload" href="/app/patches/mobile-topbar.css" as="style"/><link rel="preconnect" href="https://cdn.backgrounds.supply"/><link rel="dns-prefetch" href="https://cdn.backgrounds.supply"/><meta name="next-size-adjust" content=""/><meta name="theme-color" content="#040406"/><title>ASCII Magic Editor, Free Online Image &amp; Video Shader Tool</title><meta name="description" content="Load a photo or video, pick from 100+ styles and 171 AI generative presets, then fine-tune, animate and export up to 4K, in your browser."/><meta name="author" content="ASCII Magic"/><meta name="keywords" content="ASCII art editor,image shader,video shader,image to ASCII,video to ASCII,ASCII generator,pixel art editor,online image filter"/><meta name="robots" content="index, follow"/><link rel="canonical" href="https://www.ascii-magic.com/app"/><meta property="og:title" content="ASCII Magic Editor, Free Online Image &amp; Video Shader Tool"/><meta property="og:description" content="Load a photo or video, pick from 100+ styles and 171 AI generative presets, then fine-tune, animate and export up to 4K, in your browser."/><meta property="og:url" content="https://www.ascii-magic.com/app"/><meta property="og:site_name" content="ASCII Magic"/><meta property="og:image" content="https://www.ascii-magic.com/og.jpg"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content="ASCII Magic, ASCII art of clouds against a dark sky"/><meta property="og:type" content="website"/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content="ASCII Magic Editor, Free Image &amp; Video Shader Tool"/><meta name="twitter:description" content="Load a photo or video, pick from 100+ styles and 171 AI generative presets, then fine-tune, animate and export up to 4K, in your browser."/><meta name="twitter:image" content="https://www.ascii-magic.com/og.jpg"/><meta name="twitter:image:alt" content="ASCII Magic, ASCII art of clouds against a dark sky"/><link rel="icon" href="https://www.ascii-magic.com/favicon.svg" type="image/svg+xml"/><script>(function(){try{var q=function(x){return !!(window.matchMedia&&window.matchMedia(x).matches)},touch=q('(pointer: coarse)')||q('(any-pointer: coarse)')||(navigator.maxTouchPoints||0)>0,primary=q('(pointer: coarse)')||q('(hover: none)'),s=Math.min(window.innerWidth,window.innerHeight),c=s<=700?(touch?'phone':'desktop'):s<=1100?(primary?'tablet':'desktop'):'desktop';document.documentElement.setAttribute('data-device',c);}catch(e){}})();</script><script>(function(){try{var d=document.documentElement;if(d.getAttribute('data-device')!=='phone')return;if(!/^\/app\/?$/.test(location.pathname))return;var p=new URLSearchParams(location.search);if(p.get('r')||p.get('recipe')||p.get('project')||p.get('demo')==='1')return;var l=["/app/demos/demo-5.jpg","/app/demos/demo-13.jpg","/app/demos/demo-26.jpg","/app/demos/demo-29.jpg","/app/demos/demo-4.jpg","/app/demos/demo-8.jpg","/app/demos/demo-15.jpg","/app/demos/demo-25.jpg","/app/demos/demo-14.jpg","/app/demos/demo-9.jpg","/app/demos/demo-22.jpg","/app/demos/demo-10.jpg","/app/demos/demo-21.jpg","/app/demos/demo-27.jpg","/app/demos/demo-2.jpg","/app/demos/demo-24.jpg","/app/demos/demo-17.jpg","/app/demos/demo-20.jpg","/app/demos/demo-6.jpg","/app/demos/demo-3.jpg","/app/demos/demo-19.jpg","/app/demos/demo-1.jpg","/app/demos/demo-23.jpg","/app/demos/demo-16.jpg","/app/demos/demo-31.jpg","/app/demos/demo-11.jpg","/app/demos/demo-18.jpg","/app/demos/demo-12.jpg","/app/demos/demo-7.jpg","/app/demos/demo-28.jpg","/app/demos/demo-30.jpg"];if(!l.length)return;var s=l[Math.floor(Math.random()*l.length)];window.__amBootDemo=s;var v=s.replace(/\/demos\/(demo-\d+)\.jpg$/,'/demos/phone/$1-'+((window.devicePixelRatio||1)>2?'1080':'720')+'.webp'),u=function(x){d.style.setProperty('--boot-poster','url("'+x+'")')};u(v);var w=new Image();w.onerror=function(){u(s)};w.src=v;d.setAttribute('data-boot-poster','');var k=document.createElement('link');k.rel='preload';k.as='image';k.href=v;k.setAttribute('fetchpriority','high');document.head.appendChild(k);}catch(e){}})();</script><script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"ASCII Magic","alternateName":"ASCII Art Generator","url":"https://www.ascii-magic.com/app","description":"The ASCII Magic editor, drop in any photo or video, pick a style (ASCII, pixel art, voxel, mosaic, halftone, glitch, LEGO and more), tune the look, and export. Free, in-browser, no signup.","applicationCategory":"DesignApplication","applicationSubCategory":"Image Editor","operatingSystem":"Web (any modern browser)","browserRequirements":"Requires JavaScript and HTML5 Canvas","image":"https://www.ascii-magic.com/og.jpg","screenshot":"https://www.ascii-magic.com/og.jpg","softwareVersion":"1.0","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"creator":{"@type":"Person","name":"Kailash","url":"https://x.com/kail_designs"},"featureList":["Image to ASCII art","Video to ASCII art","13 render styles (Characters, Block Characters, Dots, Lines, Diagonal, Cross, Diamond, Mixed, Pixel Art, LEGO, Mosaic, Braille, Cube)","Point lights with per-character glow","Animated ASCII with multiple presets","Post-processing effects (Bloom, Chromatic, Vignette, Scan Lines, CRT, Glitch, RGB Split, Halftone, Film Grain)","Crop and rotate","Shape masking","Export as PNG, JPG, GIF, or MP4"]}</script><script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is ASCII Magic?","acceptedAnswer":{"@type":"Answer","text":"ASCII Magic is a free browser-based tool that converts any image or video into ASCII art in real-time. It supports 13 render styles, animated output, and exports to PNG, JPG, GIF, and MP4."}},{"@type":"Question","name":"Is ASCII Magic free?","acceptedAnswer":{"@type":"Answer","text":"Yes, ASCII Magic is completely free with no signup required. It runs entirely in your browser, so your images and videos are never uploaded anywhere."}},{"@type":"Question","name":"Can I export ASCII art as a video?","acceptedAnswer":{"@type":"Answer","text":"Yes. You can export animated ASCII as MP4 or GIF, and full videos as MP4 with H.264 encoding."}},{"@type":"Question","name":"Does ASCII Magic upload my images?","acceptedAnswer":{"@type":"Answer","text":"No. Everything runs client-side in your browser. Your files never leave your device."}}]}</script><script>!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="Mi Ri init Vi Gi Rr Wi Ji Bi capture calculateEventProperties tn register register_once register_for_session unregister unregister_for_session an getFeatureFlag getFeatureFlagPayload getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync un identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty nn Xi createPersonProfile setInternalOrTestUser sn Hi cn opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing Ki debug Lr rn getPageViewId captureTraceFeedback captureTraceMetric Di".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
(function () {
  var on = /(^|\.)ascii-magic\.com$/.test(location.hostname);
  try { on = on || localStorage.getItem('am_ph') === '1'; } catch (e) {}
  if (!on) return;
  posthog.init('phc_n3vydjHcfYXtZmazVRNCwZRaRT683YHV6G8L6S83EtuH', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-01-30',
    person_profiles: 'identified_only',
    autocapture: false,
    capture_pageview: 'history_change',
    capture_pageleave: false,
    capture_performance: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    rageclick: false,
    disable_session_recording: true
  });
  posthog.register({ app_version: 'v2', device: matchMedia('(max-width: 768px)').matches ? 'mobile' : 'desktop' });
})();
window.addEventListener('load', function () { if (window.amTrack && !/^\/app\/plugin\/?$/.test(location.pathname)) window.amTrack('editor_view', {}); });</script><script src="/am-track.js" defer=""></script><script src="/_vercel/insights/script.js" defer=""></script><link rel="stylesheet" href="/app/patches/light-mode-fixes.css"/><script src="/app/patches/inspire-no-tint.js" defer=""></script><script src="/app/patches/theme-reveal-origin.js" defer=""></script><link rel="stylesheet" href="/app/patches/mobile-topbar.css"/><script src="/app/_next/static/chunks/0cz1d0mv5g_q7.js" noModule=""></script>
```

- **Pre-hydration Inline Scripts (`inline_script_1`..`4`)**:

### Inline Script 1
```js
(function() {
  try {
    var d=document.documentElement;
    if(d.getAttribute('data-device')!=='phone')return;
    if(!/^\/app\/?$/.test(location.pathname))return;
    var p=new URLSearchParams(location.search);
    if(p.get('r')||p.get('recipe')||p.get('project')||p.get('demo')==='1')return;
    var l=["/app/demos/demo-5.jpg","/app/demos/demo-13.jpg","/app/demos/demo-26.jpg","/app/demos/demo-29.jpg","/app/demos/demo-4.jpg","/app/demos/demo-8.jpg","/app/demos/demo-15.jpg","/app/demos/demo-25.jpg","/app/demos/demo-14.jpg","/app/demos/demo-9.jpg","/app/demos/demo-22.jpg","/app/demos/demo-10.jpg","/app/demos/demo-21.jpg","/app/demos/demo-27.jpg","/app/demos/demo-2.jpg","/app/demos/demo-24.jpg","/app/demos/demo-17.jpg","/app/demos/demo-20.jpg","/app/demos/demo-6.jpg","/app/demos/demo-3.jpg","/app/demos/demo-19.jpg","/app/demos/demo-1.jpg","/app/demos/demo-23.jpg","/app/demos/demo-16.jpg","/app/demos/demo-31.jpg","/app/demos/demo-11.jpg","/app/demos/demo-18.jpg","/app/demos/demo-12.jpg","/app/demos/demo-7.jpg","/app/demos/demo-28.jpg","/app/demos/demo-30.jpg"];
    if(!l.length)return;
    var s=l[Math.floor(Math.random()*l.length)];
    window.__amBootDemo=s;
    var v=s.replace(/\/demos\/(demo-\d+)\.jpg$/,'/demos/phone/$1-'+((window.devicePixelRatio||1)>2?'1080':'720')+'.webp'),u=function(x) {
      d.style.setProperty('--boot-poster','url("'+x+'")')
    };
    u(v);
    var w=new Image();
    w.onerror=function() {
      u(s)
    };
    w.src=v;
    d.setAttribute('data-boot-poster','');
    var k=document.createElement('link');
    k.rel='preload';
    k.as='image';
    k.href=v;
    k.setAttribute('fetchpriority','high');
    document.head.appendChild(k);
  }
  catch(e) {
  }
})();
```

### Inline Script 2
```js
{
  "@context":"https://schema.org","@type":"WebApplication","name":"ASCII Magic","alternateName":"ASCII Art Generator","url":"https://www.ascii-magic.com/app","description":"The ASCII Magic editor, drop in any photo or video, pick a style (ASCII, pixel art, voxel, mosaic, halftone, glitch, LEGO and more), tune the look, and export. Free, in-browser, no signup.","applicationCategory":"DesignApplication","applicationSubCategory":"Image Editor","operatingSystem":"Web (any modern browser)","browserRequirements":"Requires JavaScript and HTML5 Canvas","image":"https://www.ascii-magic.com/og.jpg","screenshot":"https://www.ascii-magic.com/og.jpg","softwareVersion":"1.0","offers": {
    "@type":"Offer","price":"0","priceCurrency":"USD"
  },"creator": {
    "@type":"Person","name":"Kailash","url":"https://x.com/kail_designs"
  },"featureList":["Image to ASCII art","Video to ASCII art","13 render styles (Characters, Block Characters, Dots, Lines, Diagonal, Cross, Diamond, Mixed, Pixel Art, LEGO, Mosaic, Braille, Cube)","Point lights with per-character glow","Animated ASCII with multiple presets","Post-processing effects (Bloom, Chromatic, Vignette, Scan Lines, CRT, Glitch, RGB Split, Halftone, Film Grain)","Crop and rotate","Shape masking","Export as PNG, JPG, GIF, or MP4"]
}
```

### Inline Script 3
```js
{
  "@context":"https://schema.org","@type":"FAQPage","mainEntity":[ {
    "@type":"Question","name":"What is ASCII Magic?","acceptedAnswer": {
      "@type":"Answer","text":"ASCII Magic is a free browser-based tool that converts any image or video into ASCII art in real-time. It supports 13 render styles, animated output, and exports to PNG, JPG, GIF, and MP4."
    }
  }, {
    "@type":"Question","name":"Is ASCII Magic free?","acceptedAnswer": {
      "@type":"Answer","text":"Yes, ASCII Magic is completely free with no signup required. It runs entirely in your browser, so your images and videos are never uploaded anywhere."
    }
  }, {
    "@type":"Question","name":"Can I export ASCII art as a video?","acceptedAnswer": {
      "@type":"Answer","text":"Yes. You can export animated ASCII as MP4 or GIF, and full videos as MP4 with H.264 encoding."
    }
  }, {
    "@type":"Question","name":"Does ASCII Magic upload my images?","acceptedAnswer": {
      "@type":"Answer","text":"No. Everything runs client-side in your browser. Your files never leave your device."
    }
  }]
}
```

### Inline Script 4
```js
!function(t,e) {
  var o,n,p,r;
  e.__SV||(window.posthog&& window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a) {
    function g(t,e) {
      var o=e.split(".");
      2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function() {
        t.push([e].concat(Array.prototype.slice.call(arguments,0)))
      }
    }
    (p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);
    var u=e;
    for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t) {
      var e="posthog"; return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e
    },u.people.toString=function() {
      return u.toString(1)+".people (stub)"
    },o="Mi Ri init Vi Gi Rr Wi Ji Bi capture calculateEventProperties tn register register_once register_for_session unregister unregister_for_session an getFeatureFlag getFeatureFlagPayload getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync un identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty nn Xi createPersonProfile setInternalOrTestUser sn Hi cn opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing Ki debug Lr rn getPageViewId captureTraceFeedback captureTraceMetric Di".split(" "),n=0; n<o.length; n++)g(u,o[n]);
    e._i.push([i,s,a])
  },e.__SV=1)
}
(document,window.posthog||[]);
(function() {
  var on= /(^|\.)ascii-magic\.com$/.test(location.hostname);
  try {
    on= on|| localStorage.getItem('am_ph')=== '1';
  }
  catch(e) {
  }
  if(!on) return;
  posthog.init('phc_n3vydjHcfYXtZmazVRNCwZRaRT683YHV6G8L6S83EtuH', {
    api_host: 'https://us.i.posthog.com', defaults: '2026-01-30', person_profiles: 'identified_only', autocapture: false, capture_pageview: 'history_change', capture_pageleave: false, capture_performance: false, capture_heatmaps: false, capture_dead_clicks: false, rageclick: false, disable_session_recording: true
  });
  posthog.register( {
    app_version: 'v2', device: matchMedia('(max-width: 768px)').matches? 'mobile': 'desktop'
  });
})();
window.addEventListener('load', function() {
  if(window.amTrack&&!/^\/app\/plugin\/?$/.test(location.pathname)) window.amTrack('editor_view', {
  });
});
```

- **Patch Scripts & Analytics (`defer` at end of `<head>`)**:

  - `/am-track.js` -> `POST /api/track` (`sendBeacon` / `fetch`, HTTP `204`, `am_anon_id` + `am_session` + readonly `ascii-magic-auth`)

  - `/_vercel/insights/script.js` -> Vercel Speed/Web Analytics

  - `/app/patches/inspire-no-tint.js`:
```js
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
```

  - `/app/patches/theme-reveal-origin.js`:
```js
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
```

- **External Export Libraries Loaded Dynamically on Demand (`0zz4y88q1ewuj.js`)**:

  - GIF export: `https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.min.js` + `gif.worker.js`

  - MP4 export: `https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js`

- **Complete Mirrored Local Asset Inventory (`347` files)** in `CAPTURE/assets_mirror_manifest_full.json` (key root/font/patch/media entries below; all hashed `_next/static/chunks/*` exact SHA-256 listed in manifest JSON):

| Path | MIME Type | Bytes | SHA-256 (prefix) |
|---|---|---:|---|

| `/am-track.js` | `application/javascript` | 6159 | `274f85e194ff8c0c` |

| `/favicon.svg` | `image/svg+xml` | 108 | `2791450e9e335c2a` |

| `/og.jpg` | `image/jpeg` | 217186 | `a025a0c0100568c6` |

| `/_vercel/insights/script.js` | `application/javascript` | 4518 | `ff99d37b7bef6369` |

| `/app/about-hero.jpg` | `image/jpeg` | 132498 | `12db0e2aa584356b` |

| `/app/about-hero.mp4` | `video/mp4` | 380665 | `670fc564586ddaaa` |

| `/app/credits-coins.webp` | `image/webp` | 78360 | `24ea77fe512b46a6` |

| `/app/logo.png` | `image/png` | 3648 | `02aff951f9b82b11` |

| `/app/_next/static/chunks/0121drxvog2yz.js` | `application/javascript` | 227537 | `8930da5e24538973` |

| `/app/_next/static/chunks/01jpk1hfnhssj.js` | `application/javascript` | 58894 | `54f6cf7e68f20777` |

| `/app/_next/static/chunks/0bh3r09q91j2s.js` | `application/javascript` | 185018 | `2314fc8bd6528873` |

| `/app/_next/static/chunks/0egoh-qctgc26.js` | `application/javascript` | 18097 | `eeccb82f5dfde86e` |

| `/app/_next/static/chunks/0zz4y88q1ewuj.js` | `application/javascript` | 38377 | `98782cf698d3d99d` |

| `/app/_next/static/chunks/13z4m-xf70o-2.js` | `application/javascript` | 376806 | `9dd36c07dc8d8782` |

| `/app/_next/static/chunks/14oy7epej0wf_.js` | `application/javascript` | 94463 | `5c0419f442fb0268` |

| `/app/_next/static/chunks/1citd-91emiv-.js` | `application/javascript` | 317090 | `9c7e575d0e4c3cdf` |

| `/app/_next/static/chunks/1e9ankkwjbloq.js` | `application/javascript` | 40080 | `f43f3000633f100f` |

| `/app/_next/static/chunks/1hwea3i434ov2.js` | `application/javascript` | 50345 | `6c61924a308b9fae` |

| `/app/_next/static/chunks/1pcsvmq180ixj.js` | `application/javascript` | 31864 | `20d8ee6a9df48a33` |

| `/app/_next/static/chunks/1w_w6bk2u9ijc.js` | `application/javascript` | 135631 | `630e1ce1b5b39d92` |

| `/app/_next/static/chunks/20r9p3u7sd2s-.js` | `application/javascript` | 48422 | `56ae4ec4907ce7cd` |

| `/app/_next/static/chunks/28t6d7nzbme7h.js` | `application/javascript` | 59978 | `b907269ffd234fe0` |

| `/app/_next/static/chunks/36uierl886_6j.js` | `application/javascript` | 20830 | `22c84c72aea1a440` |

| `/app/_next/static/chunks/3rhm3uy_rfu9c.js` | `application/javascript` | 36700 | `b007f8ace3a2042b` |

| `/app/_next/static/chunks/3y7fu659z3z66.js` | `application/javascript` | 39073 | `564c30c34fc9cb18` |

| `/app/_next/static/media/GeistPixel_Square-s.2k-0ab8oywfv4.woff2` | `font/woff2` | 28616 | `04f9cf917a824370` |

| `/app/_next/static/media/Satoshi_Bold-s.1nwe62jr9-rdm.woff2` | `font/woff2` | 25216 | `c289c6a49ffe3619` |

| `/app/_next/static/media/Satoshi_Medium-s.1qqptpbp8gjlf.woff2` | `font/woff2` | 25492 | `696fe5dcd7b6f41a` |

| `/app/_next/static/media/Satoshi_Regular-s.3oyntq51k7az9.woff2` | `font/woff2` | 25352 | `ceac3ba277e22546` |

| `/app/_next/static/media/edgeWorker.1ea1zdgj8m8hb.ts` | `video/mp2t` | 12419 | `03350b1d3a4d65bf` |

| `/app/_next/static/media/ort-wasm-simd-threaded.asyncify.2wisfqkm6ll0t.wasm` | `application/wasm` | 23567050 | `e0c0c6d3e73d43b8` |

| `/app/_next/static/media/ort.webgpu.bundle.min.1w349zv7zxeym.mjs` | `application/javascript` | 112901 | `2ec70f6857494706` |

| `/app/_next/static/media/sketchPlanWorker.1g5_qvx28vuu0.ts` | `video/mp2t` | 908 | `7bfd9ee9232cc333` |

| `/app/demos/bg-1.jpg` | `image/jpeg` | 283829 | `32b650ba9b622f4c` |

| `/app/demos/bg-2.jpg` | `image/jpeg` | 278591 | `fd405107e523c49d` |

| `/app/demos/bg-3.jpg` | `image/jpeg` | 281875 | `d0ef2468dcdc4236` |

| `/app/demos/demo-1.jpg` | `image/jpeg` | 32109 | `cd3850740555d2b3` |

| `/app/demos/demo-10.jpg` | `image/jpeg` | 67716 | `477da7b3dbc4c279` |

| `/app/demos/demo-11.jpg` | `image/jpeg` | 50946 | `12b15d3769d15255` |

| `/app/demos/demo-12.jpg` | `image/jpeg` | 29061 | `288287c9e87a8406` |

| `/app/demos/demo-13.jpg` | `image/jpeg` | 175575 | `526160219817d2c1` |

| `/app/demos/demo-14.jpg` | `image/jpeg` | 57199 | `2c6ca262fbac360d` |

| `/app/demos/demo-15.jpg` | `image/jpeg` | 46538 | `8dd2934b6a8b8e19` |

| `/app/demos/demo-16.jpg` | `image/jpeg` | 41052 | `cebb37fe9d0e8201` |

| `/app/demos/demo-17.jpg` | `image/jpeg` | 108137 | `41689d4f93168143` |

| `/app/demos/demo-18.jpg` | `image/jpeg` | 64518 | `89fc560f3d9e65eb` |

| `/app/demos/demo-19.jpg` | `image/jpeg` | 157653 | `8737bb7befb23158` |

| `/app/demos/demo-2.jpg` | `image/jpeg` | 207112 | `50677431ddc0ba13` |

| `/app/demos/demo-20.jpg` | `image/jpeg` | 25290 | `2b2ab3410d536ea9` |

| `/app/demos/demo-21.jpg` | `image/jpeg` | 241630 | `abb395723a5fab9c` |

| `/app/demos/demo-22.jpg` | `image/jpeg` | 83821 | `bcd48776f4334fee` |

| `/app/demos/demo-23.jpg` | `image/jpeg` | 167712 | `5a9a79ccc3100ec8` |

| `/app/demos/demo-24.jpg` | `image/jpeg` | 51680 | `a1c9b06ebfedc1df` |

| `/app/demos/demo-25.jpg` | `image/jpeg` | 91593 | `8b42b9581073dc15` |

| `/app/demos/demo-26.jpg` | `image/jpeg` | 80928 | `f5af5d042d3c3d2d` |

| `/app/demos/demo-27.jpg` | `image/jpeg` | 40334 | `96969884fe83ddfe` |

| `/app/demos/demo-28.jpg` | `image/jpeg` | 34562 | `a4187596043d61bf` |

| `/app/demos/demo-29.jpg` | `image/jpeg` | 60795 | `1a859cbe566af597` |

| `/app/demos/demo-3.jpg` | `image/jpeg` | 155298 | `8215d22aa36af745` |

| `/app/demos/demo-30.jpg` | `image/jpeg` | 303708 | `aa39f4905ada105b` |

| `/app/demos/demo-31.jpg` | `image/jpeg` | 136224 | `53ae2691936af028` |

| `/app/demos/demo-32.jpg` | `image/jpeg` | 170321 | `7d03ddf8e700b3b4` |

| `/app/demos/demo-33.jpg` | `image/jpeg` | 222859 | `956cae722d579512` |

| `/app/demos/demo-34.jpg` | `image/jpeg` | 348694 | `f130ba86beadef59` |

| `/app/demos/demo-35.jpg` | `image/jpeg` | 226798 | `e5c99b82c445233c` |

| `/app/demos/demo-36.jpg` | `image/jpeg` | 277060 | `b8fb06987ed383aa` |

| `/app/demos/demo-37.jpg` | `image/jpeg` | 323431 | `9a274e46c583c9ee` |

| `/app/demos/demo-4.jpg` | `image/jpeg` | 78828 | `92d73fd0fc6b3d3e` |

| `/app/demos/demo-5.jpg` | `image/jpeg` | 72840 | `6938abff36581829` |

| `/app/demos/demo-6.jpg` | `image/jpeg` | 50978 | `7133d55a2d9b433b` |

| `/app/demos/demo-7.jpg` | `image/jpeg` | 141829 | `1dd1e026034d103c` |

| `/app/demos/demo-8.jpg` | `image/jpeg` | 70698 | `d2ba3a926e3f87df` |

| `/app/demos/demo-9.jpg` | `image/jpeg` | 135075 | `d00df785bd5227c7` |

| `/app/demos/demo-v2.mp4` | `video/mp4` | 212261 | `49de2ac938c227b8` |

| `/app/demos/pro-preview.jpg` | `image/jpeg` | 114302 | `6f50822bae6a42c8` |

| `/app/demos/pro-preview.mp4` | `video/mp4` | 8892926 | `7a377174e8eb940d` |

| `/app/demos/recipe-lantern.jpg` | `image/jpeg` | 518507 | `a3efc940b5c425e3` |

| `/app/demos/recipe-static.jpg` | `image/jpeg` | 549904 | `4a4c53da92f05480` |

| `/app/demos/phone/demo-1-1080.webp` | `image/webp` | 14064 | `94a32e4415fa8a8c` |

| `/app/demos/phone/demo-1-720.webp` | `image/webp` | 7024 | `360e14a4e7732edc` |

| `/app/demos/phone/demo-10-1080.webp` | `image/webp` | 30632 | `29507e3663686458` |

| `/app/demos/phone/demo-10-720.webp` | `image/webp` | 15964 | `a0791332ac69e8e5` |

| `/app/demos/phone/demo-11-1080.webp` | `image/webp` | 27584 | `65e0fa6965df87c1` |

| `/app/demos/phone/demo-11-720.webp` | `image/webp` | 15466 | `2598ed5a67c923bc` |

| `/app/demos/phone/demo-12-1080.webp` | `image/webp` | 14030 | `962297f82ee9439a` |

| `/app/demos/phone/demo-12-720.webp` | `image/webp` | 8550 | `19ca8443aa24789c` |

| `/app/demos/phone/demo-13-1080.webp` | `image/webp` | 107520 | `2e590cf76f9ac96b` |

| `/app/demos/phone/demo-13-720.webp` | `image/webp` | 47696 | `779cdb7b73545778` |

| `/app/demos/phone/demo-14-1080.webp` | `image/webp` | 29832 | `7b38e29a2e95a723` |

| `/app/demos/phone/demo-14-720.webp` | `image/webp` | 15640 | `25fbd06f9ce91330` |

| `/app/demos/phone/demo-15-1080.webp` | `image/webp` | 23232 | `4dd95e120a414b55` |

| `/app/demos/phone/demo-15-720.webp` | `image/webp` | 12234 | `fc6120d1fc02df52` |

| `/app/demos/phone/demo-16-1080.webp` | `image/webp` | 20796 | `1859d2ac472f8c73` |

| `/app/demos/phone/demo-16-720.webp` | `image/webp` | 11670 | `5a0ba1568c34781d` |

| `/app/demos/phone/demo-17-1080.webp` | `image/webp` | 64888 | `740ed8099debc71b` |

| `/app/demos/phone/demo-17-720.webp` | `image/webp` | 29980 | `669c89c23eb7a0a4` |

| `/app/demos/phone/demo-18-1080.webp` | `image/webp` | 28978 | `489e992104f33b42` |

| `/app/demos/phone/demo-18-720.webp` | `image/webp` | 15186 | `808ca01cb587a761` |

| `/app/demos/phone/demo-19-1080.webp` | `image/webp` | 92338 | `e3f87a0c6f60d812` |

| `/app/demos/phone/demo-19-720.webp` | `image/webp` | 40638 | `8e0cb9ffe5bf1bb9` |

| `/app/demos/phone/demo-2-1080.webp` | `image/webp` | 123560 | `1b9b37b05d08ef74` |

| `/app/demos/phone/demo-2-720.webp` | `image/webp` | 51560 | `11771a756aa7c06a` |

| `/app/demos/phone/demo-20-1080.webp` | `image/webp` | 12620 | `07ee0e90d25c2d5d` |

| `/app/demos/phone/demo-20-720.webp` | `image/webp` | 7168 | `0e8b96e7e43b2e69` |

| `/app/demos/phone/demo-21-1080.webp` | `image/webp` | 158640 | `411c5b00eb21cc51` |

| `/app/demos/phone/demo-21-720.webp` | `image/webp` | 73410 | `5e6a55d4b4985a9f` |

| `/app/demos/phone/demo-22-1080.webp` | `image/webp` | 43504 | `f8968d6f4a5d76e3` |

| `/app/demos/phone/demo-22-720.webp` | `image/webp` | 19034 | `f2f13881ba70fb2f` |

| `/app/demos/phone/demo-23-1080.webp` | `image/webp` | 100456 | `877016cc96821fa4` |

| `/app/demos/phone/demo-23-720.webp` | `image/webp` | 47640 | `cd561018697eb122` |

| `/app/demos/phone/demo-24-1080.webp` | `image/webp` | 27546 | `ac7a4c2c13c68529` |

| `/app/demos/phone/demo-24-720.webp` | `image/webp` | 15788 | `09d835fba791c9f3` |

| `/app/demos/phone/demo-25-1080.webp` | `image/webp` | 49352 | `6819230b18a0190a` |

| `/app/demos/phone/demo-25-720.webp` | `image/webp` | 22742 | `3aaf75e0d2d7f707` |

| `/app/demos/phone/demo-26-1080.webp` | `image/webp` | 44304 | `37c13fe6073ec282` |

| `/app/demos/phone/demo-26-720.webp` | `image/webp` | 22202 | `66da62edb98de8a9` |

| `/app/demos/phone/demo-27-1080.webp` | `image/webp` | 24462 | `e1d864b1c05a1a82` |

| `/app/demos/phone/demo-27-720.webp` | `image/webp` | 14868 | `f3a01b5b6927ce4d` |

| `/app/demos/phone/demo-28-1080.webp` | `image/webp` | 16304 | `a5c4616a03e2a738` |

| `/app/demos/phone/demo-28-720.webp` | `image/webp` | 8964 | `60ee1c56c375a42a` |

| `/app/demos/phone/demo-29-1080.webp` | `image/webp` | 42702 | `bca82c92fc87e4fa` |

| `/app/demos/phone/demo-29-720.webp` | `image/webp` | 22938 | `dd3bdda8ec48bb64` |

| `/app/demos/phone/demo-3-1080.webp` | `image/webp` | 81628 | `5c1b265639b6961a` |

| `/app/demos/phone/demo-3-720.webp` | `image/webp` | 34076 | `0c76cd3b85952638` |

| `/app/demos/phone/demo-30-1080.webp` | `image/webp` | 284466 | `43780c8c7fe73ab3` |

| `/app/demos/phone/demo-30-720.webp` | `image/webp` | 150242 | `2c0579c8a6b41f29` |

| `/app/demos/phone/demo-31-1080.webp` | `image/webp` | 117566 | `9f6a32f596e24ceb` |

| `/app/demos/phone/demo-31-720.webp` | `image/webp` | 57246 | `8649d6f0e5aae6dc` |

| `/app/demos/phone/demo-4-1080.webp` | `image/webp` | 40832 | `7dcac258c05b305e` |

| `/app/demos/phone/demo-4-720.webp` | `image/webp` | 23500 | `5b6736ab9216c249` |

| `/app/demos/phone/demo-5-1080.webp` | `image/webp` | 37840 | `529998ca0ae62f7e` |

| `/app/demos/phone/demo-5-720.webp` | `image/webp` | 18970 | `e67882a09eb4c9d9` |

| `/app/demos/phone/demo-6-1080.webp` | `image/webp` | 23716 | `a2d60ff19444004d` |

| `/app/demos/phone/demo-6-720.webp` | `image/webp` | 13166 | `7758792a5fc00e43` |

| `/app/demos/phone/demo-7-1080.webp` | `image/webp` | 82106 | `a44b4ac46edf2382` |

| `/app/demos/phone/demo-7-720.webp` | `image/webp` | 43342 | `3f6f46ddf95a1aca` |

| `/app/demos/phone/demo-8-1080.webp` | `image/webp` | 35830 | `e3f952ebfe974312` |

| `/app/demos/phone/demo-8-720.webp` | `image/webp` | 17772 | `0520b6dd9bd3f072` |

| `/app/demos/phone/demo-9-1080.webp` | `image/webp` | 85028 | `4690f1804256e843` |

| `/app/demos/phone/demo-9-720.webp` | `image/webp` | 46594 | `f3e631e2946cac45` |

| `/app/demos/recipes/acid.jpg` | `image/jpeg` | 7903 | `28e71a3f4b146c96` |

| `/app/demos/recipes/blue-hour.jpg` | `image/jpeg` | 18703 | `b3424a0cd57403a1` |

| `/app/demos/recipes/blueprint.jpg` | `image/jpeg` | 9774 | `39ae6b1899a8aabe` |

| `/app/demos/recipes/dream.jpg` | `image/jpeg` | 13817 | `ea28bbf813ee3ffd` |

| `/app/demos/recipes/lost-signal.jpg` | `image/jpeg` | 14566 | `7f1b14355f292ea3` |

| `/app/demos/recipes/mosaic.jpg` | `image/jpeg` | 8657 | `2a4e245a41aa489a` |

| `/app/demos/recipes/newsprint.jpg` | `image/jpeg` | 19124 | `61498266bf85c2d2` |

| `/app/demos/recipes/noir.jpg` | `image/jpeg` | 12127 | `f9a853bfc0c7790f` |

| `/app/demos/recipes/r1.jpg` | `image/jpeg` | 119874 | `145b6be161ba41a8` |

| `/app/demos/recipes/r10.jpg` | `image/jpeg` | 36450 | `3394990fc473b563` |

| `/app/demos/recipes/r11.jpg` | `image/jpeg` | 81483 | `4ae66014431bd2a8` |

| `/app/demos/recipes/r2.jpg` | `image/jpeg` | 62360 | `b48f4681dd5165b2` |

| `/app/demos/recipes/r3.jpg` | `image/jpeg` | 77998 | `37f579db1310f094` |

| `/app/demos/recipes/r4.jpg` | `image/jpeg` | 82513 | `558bed3e84e5fed5` |

| `/app/demos/recipes/r5.jpg` | `image/jpeg` | 79013 | `934656dcccc4e9bf` |

| `/app/demos/recipes/r6.jpg` | `image/jpeg` | 27161 | `8d05327b54321452` |

| `/app/demos/recipes/r7.jpg` | `image/jpeg` | 46523 | `15a822e32fb6f87d` |

| `/app/demos/recipes/r9.jpg` | `image/jpeg` | 31502 | `ff944d96cc2b5743` |

| `/app/demos/recipes/vaporwave.jpg` | `image/jpeg` | 26392 | `a20eb373ff115e91` |

| `/app/demos/recipes/thumbs/acid.webp` | `image/webp` | 3928 | `dd0b82e8f965ac9c` |

| `/app/demos/recipes/thumbs/blue-hour.webp` | `image/webp` | 11332 | `e578222937c85a14` |

| `/app/demos/recipes/thumbs/blueprint.webp` | `image/webp` | 6596 | `0abd791a9a6f5f01` |

| `/app/demos/recipes/thumbs/dream.webp` | `image/webp` | 9868 | `ef5e6e7bf10b52cf` |

| `/app/demos/recipes/thumbs/lost-signal.webp` | `image/webp` | 8256 | `fc4fa46ecb3ced70` |

| `/app/demos/recipes/thumbs/newsprint.webp` | `image/webp` | 16472 | `ffdad68f4267e353` |

| `/app/demos/recipes/thumbs/noir.webp` | `image/webp` | 7864 | `669cb5a5b200e57f` |

| `/app/demos/recipes/thumbs/r1.webp` | `image/webp` | 35802 | `91fc807c21bcdfd4` |

| `/app/demos/recipes/thumbs/r10.webp` | `image/webp` | 8642 | `1d51e5aac5eb7085` |

| `/app/demos/recipes/thumbs/r11.webp` | `image/webp` | 26604 | `6ed69dd13c850aa2` |

| `/app/demos/recipes/thumbs/r2.webp` | `image/webp` | 22888 | `b70d898c60e0e5ad` |

| `/app/demos/recipes/thumbs/r3.webp` | `image/webp` | 16906 | `90035c0791b9ee35` |

| `/app/demos/recipes/thumbs/r4.webp` | `image/webp` | 15518 | `416c191fd115a492` |

| `/app/demos/recipes/thumbs/r5.webp` | `image/webp` | 5320 | `df432d34e30e6200` |

| `/app/demos/recipes/thumbs/r6.webp` | `image/webp` | 2998 | `f97ac9061d5147b3` |

| `/app/demos/recipes/thumbs/r7.webp` | `image/webp` | 12930 | `4a2ada7adbde87c4` |

| `/app/demos/recipes/thumbs/r9.webp` | `image/webp` | 7022 | `099223a3859b95e6` |

| `/app/demos/recipes/thumbs/vaporwave.webp` | `image/webp` | 10822 | `9c0f62e0e9803302` |

| `/app/demos/thumbs/bg-1.webp` | `image/webp` | 142868 | `684cf4b226b6a7d6` |

| `/app/demos/thumbs/bg-2.webp` | `image/webp` | 142000 | `5bb0c25418f141d3` |

| `/app/demos/thumbs/bg-3.webp` | `image/webp` | 139546 | `8cedae19a35e7f2d` |

| `/app/demos/thumbs/demo-1.webp` | `image/webp` | 5276 | `292d95d8a926110a` |

| `/app/demos/thumbs/demo-10.webp` | `image/webp` | 27692 | `31656cf6b2b041b9` |

| `/app/demos/thumbs/demo-11.webp` | `image/webp` | 25420 | `97747e2302fce535` |

| `/app/demos/thumbs/demo-12.webp` | `image/webp` | 12642 | `85f264830ae3d41f` |

| `/app/demos/thumbs/demo-13.webp` | `image/webp` | 90068 | `dcecee8928691df6` |

| `/app/demos/thumbs/demo-14.webp` | `image/webp` | 27622 | `cb5c1006e3cfd4c5` |

| `/app/demos/thumbs/demo-15.webp` | `image/webp` | 21394 | `0d525622df57b5bf` |

| `/app/demos/thumbs/demo-16.webp` | `image/webp` | 19444 | `356b43ff359814ba` |

| `/app/demos/thumbs/demo-17.webp` | `image/webp` | 52110 | `e1b40659ea1f5ec4` |

| `/app/demos/thumbs/demo-18.webp` | `image/webp` | 26144 | `8686ac14c3d6f973` |

| `/app/demos/thumbs/demo-19.webp` | `image/webp` | 77542 | `9f28cabf44b41444` |

| `/app/demos/thumbs/demo-2.webp` | `image/webp` | 31748 | `2f4d311e70d0a8eb` |

| `/app/demos/thumbs/demo-20.webp` | `image/webp` | 12070 | `937935c5c5f83d63` |

| `/app/demos/thumbs/demo-21.webp` | `image/webp` | 133790 | `a4bcf5b6dd466f55` |

| `/app/demos/thumbs/demo-22.webp` | `image/webp` | 34596 | `1ce9538d6af47099` |

| `/app/demos/thumbs/demo-23.webp` | `image/webp` | 85302 | `454f6d47a4823042` |

| `/app/demos/thumbs/demo-24.webp` | `image/webp` | 25556 | `cc38a79040dfc217` |

| `/app/demos/thumbs/demo-25.webp` | `image/webp` | 44472 | `74b6333b8e66ec72` |

| `/app/demos/thumbs/demo-26.webp` | `image/webp` | 40688 | `621712a6703fb6b7` |

| `/app/demos/thumbs/demo-27.webp` | `image/webp` | 9816 | `3f8139d88a77261e` |

| `/app/demos/thumbs/demo-28.webp` | `image/webp` | 6340 | `20560fdf61ba9e42` |

| `/app/demos/thumbs/demo-29.webp` | `image/webp` | 13654 | `faf3f2ce058eb79a` |

| `/app/demos/thumbs/demo-3.webp` | `image/webp` | 22734 | `863d8b8e049c5f08` |

| `/app/demos/thumbs/demo-30.webp` | `image/webp` | 66396 | `053f8a4895f5baa3` |

| `/app/demos/thumbs/demo-31.webp` | `image/webp` | 30924 | `0b0655fa90a2b872` |

| `/app/demos/thumbs/demo-32.webp` | `image/webp` | 34648 | `320f1b2bacc924da` |

| `/app/demos/thumbs/demo-33.webp` | `image/webp` | 53334 | `1a7d86f3b4a6ebce` |

| `/app/demos/thumbs/demo-34.webp` | `image/webp` | 90186 | `f8ccc8987bf4d494` |

| `/app/demos/thumbs/demo-35.webp` | `image/webp` | 43024 | `1724c89bc495ad5d` |

| `/app/demos/thumbs/demo-36.webp` | `image/webp` | 28804 | `208ecd1b0a012cd6` |

| `/app/demos/thumbs/demo-37.webp` | `image/webp` | 58878 | `3648ea8a3cea1915` |

| `/app/demos/thumbs/demo-4.webp` | `image/webp` | 18298 | `e3be1596a06d27dd` |

| `/app/demos/thumbs/demo-5.webp` | `image/webp` | 36016 | `189450b02330a253` |

| `/app/demos/thumbs/demo-6.webp` | `image/webp` | 9886 | `4d73ce93bd389676` |

| `/app/demos/thumbs/demo-7.webp` | `image/webp` | 31670 | `d97fc34b21496ea3` |

| `/app/demos/thumbs/demo-8.webp` | `image/webp` | 32588 | `293eadd16d277067` |

| `/app/demos/thumbs/demo-9.webp` | `image/webp` | 79014 | `9e7a2aff84abdaee` |

| `/app/fonts/Geist-Variable.woff2` | `font/woff2` | 69560 | `206f01ed08e05c98` |

| `/app/fonts/GeistMono-Variable.woff2` | `font/woff2` | 71104 | `55419aa06f58adcd` |

| `/app/fonts/GeistPixel-Square.woff2` | `font/woff2` | 28616 | `04f9cf917a824370` |

| `/app/fonts/InstrumentSerif-Regular.woff2` | `font/woff2` | 7828 | `a8c4bd7cd7073180` |

| `/app/fonts/Satoshi-Bold.woff2` | `font/woff2` | 25216 | `c289c6a49ffe3619` |

| `/app/fonts/Satoshi-Medium.woff2` | `font/woff2` | 25492 | `696fe5dcd7b6f41a` |

| `/app/fonts/Satoshi-Regular.woff2` | `font/woff2` | 25352 | `ceac3ba277e22546` |

| `/app/landing-assets/whatsnew-v0-1.webp` | `image/webp` | 20248 | `67c433e78c7668b6` |

| `/app/landing-assets/whatsnew-v1.webp` | `image/webp` | 23546 | `ad19e60054264cba` |

| `/app/landing-assets/fonts/GeistPixel-Square.ttf` | `font/ttf` | 94800 | `a077fa6e645fae15` |

| `/app/landing-assets/fonts/GeistPixel-Square.woff2` | `font/woff2` | 28616 | `04f9cf917a824370` |

| `/app/patches/inspire-no-tint.js` | `application/javascript` | 3107 | `2fd0b8114ff4a4c6` |

| `/app/patches/light-mode-fixes.css` | `text/css` | 3372 | `4d5d10991358cffd` |

| `/app/patches/mobile-topbar.css` | `text/css` | 5501 | `a979fdd75b8cc920` |

| `/app/patches/theme-reveal-origin.js` | `application/javascript` | 1507 | `518f5e5bfa12d469` |

| `/app/tour/01-welcome.jpg` | `image/jpeg` | 41725 | `15daa13c26d89d06` |

| `/app/tour/02-effects.jpg` | `image/jpeg` | 164670 | `8fc26faef9cbd080` |

| `/app/tour/03-controls.jpg` | `image/jpeg` | 133495 | `25392e0bb2adddcd` |

| `/app/tour/04-generative.jpg` | `image/jpeg` | 150705 | `8445827e8a9602db` |

| `/app/tour/05-flow.jpg` | `image/jpeg` | 116974 | `30c1eb223c859fc6` |



## 2. Exact CSS Design Tokens, Cascade Order, Fonts & Patch Stylesheets

- **Stylesheet Load Order & Specificity**:

  1. `<style data-precedence="next" data-href="...13 css chunks...">` (`inline_style_0.css`, 456,172 bytes verbatim in `CAPTURE/extracted/inline_style_0.css`)

  2. `<style>` beam/card keyframes (`inline_style_1.css`, 7,050 bytes)

  3. `<link rel="stylesheet" href="/app/patches/light-mode-fixes.css"/>` (965 bytes)

  4. `<link rel="stylesheet" href="/app/patches/mobile-topbar.css"/>` (1,533 bytes)

  5. Lazy CSS chunks loaded with dynamic routes/modals: `/app/_next/static/chunks/1ix59xuhq-q14.css` (Flow), `/app/_next/static/chunks/1nd31c8sagk38.css` (Pro dial/modal)

- **`@font-face` Rules (Verbatim)**:
```css
@font-face{font-family:geistPixel;src:url(/app/_next/static/media/GeistPixel_Square-s.2k-0ab8oywfv4.woff2)format("woff2");font-display:swap;font-weight:400;font-style:normal}
@font-face{font-family:geistPixel Fallback;src:local(Arial);ascent-override:91.68%;descent-override:26.91%;line-gap-override:0.0%;size-adjust:109.62%}
@font-face{font-family:satoshi;src:url(/app/_next/static/media/Satoshi_Regular-s.3oyntq51k7az9.woff2)format("woff2");font-display:swap;font-weight:400;font-style:normal}
@font-face{font-family:satoshi;src:url(/app/_next/static/media/Satoshi_Medium-s.1qqptpbp8gjlf.woff2)format("woff2");font-display:swap;font-weight:500;font-style:normal}
@font-face{font-family:satoshi;src:url(/app/_next/static/media/Satoshi_Bold-s.1nwe62jr9-rdm.woff2)format("woff2");font-display:swap;font-weight:700;font-style:normal}
@font-face{font-family:satoshi Fallback;src:local(Arial);ascent-override:102.23%;descent-override:24.29%;line-gap-override:10.12%;size-adjust:98.8%}
@font-face{font-family:GeistPixel-Square;src:url(/app/landing-assets/fonts/GeistPixel-Square.woff2)format("woff2"),url(/app/landing-assets/fonts/GeistPixel-Square.ttf)format("truetype");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:Satoshi;src:url(/app/fonts/Satoshi-Regular.woff2)format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:Satoshi;src:url(/app/fonts/Satoshi-Medium.woff2)format("woff2");font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:Satoshi;src:url(/app/fonts/Satoshi-Bold.woff2)format("woff2");font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:Instrument Serif;src:url(/app/fonts/InstrumentSerif-Regular.woff2)format("woff2");font-weight:400;font-style:normal;font-display:swap}
```

- **Root & Theme CSS Custom Properties (Verbatim)**:
```css
:root{--bg:#040406;--bg-elevated:#040406;--border-faint:#1a1a1c;--border:#ffffff1a;--border-active:#fff;--text:#fff;--text-80:#fffc;--text-70:#ffffffb3;--text-50:#ffffff80;--text-40:#fff6;--accent:#fff;--accent-text:#0b0b0e;--font-display:var(--font-geist-pixel), var(--font-satoshi), sans-serif;--font-body:-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;--max-w:1728px;--side-pad:129px;--content-w:1470px;--text-inset:47px}
:root{--bg-elevated:color(display-p3 .016 .016 .023);--border-faint:color(display-p3 .102 .102 .109)}
:root{--side-pad:48px}
:root{--side-pad:20px;--text-inset:16px}
:root{--side-pad:16px;--text-inset:12px}
:root{--bg-body:#040406;--text-primary:#fff;--bg-preview:#0a0a0d;--bg-panel:#08080b;--border-color:#ffffff1a;--bg-control:#ffffff08;--border-control:#ffffff24;--text-secondary:#ffffffd1;--text-muted:#ffffff8c;--text-label:#ffffffd1;--text-section:#fff6;--text-drop:#ffffff73;--text-drop-sub:#ffffff59;--stroke-drop:#ffffff40;--bg-hover:#ffffff0f;--slider-track:#ffffff24;--slider-thumb:#fff;--slider-thumb-border:#040406;--toggle-bg:#ffffff24;--toggle-knob:#fff;--btn-primary-bg:#fff;--btn-primary-text:#040406;--btn-primary-hover:#ffffffeb;--btn-secondary-bg:#ffffff08;--btn-secondary-text:#ffffffd1;--btn-secondary-border:#ffffff24;--btn-secondary-hover:#ffffff14;--scrollbar-thumb:#ffffff2e;--accent:#fff;--accent-text:#040406;--progress-bg:#ffffff24;--chevron-color:%23ffffff;--letterpress-line:#00000078;--letterpress-highlight:#ffffff0f;--ease:cubic-bezier(.16, 1, .3, 1);--ease-exit:cubic-bezier(.4, 0, 1, 1);--dur-1:.12s;--dur-2:.2s;--dur-3:.35s;--focus-color:#ffffffb3;--backdrop:#0009}
:root{--v2-track:#ffffff26;--v2-thumb:#fff;--v2-field-bg:#0a0a0d;--v2-field-text:#fff;--v2-field-border:#ffffff24;--v2-field-border-hover:#ffffff4d;--v2-field-border-focus:#ffffff73;--v2-cta-fill:#fff;--v2-cta-text:#040406;--v2-ghost-border:#ffffff40;--v2-ghost-text:#ffffffd9;--v2-ghost-hover-bg:#ffffff0f;--v2-ghost-hover-border:#ffffff73;--v2-ghost-hover-text:#fff}
:root{--dock-w:264px;--dock-accent:#fff;--dock-accent-ink:#fff;--dock-accent-soft:#ffffff29;--dock-accent-ring:#ffffffb3;--dock-glow:#ffffff61;--dock-tab-grad:linear-gradient(180deg, #3a3a42, #26262c)}
:root{--dock-w:224px}
:root{--bg-body:#0e0e0e;--bg-preview:#0a0a0a;--bg-panel:#161616;--bg-float:#1e1e20;--bg-control:#28282a;--bg-control-hover:#323235;--bg-hover:#ffffff0d;--border-color:#ffffff0f;--border-control:#ffffff12;--border-float:#ffffff17;--text-primary:#f5f5f5;--text-secondary:#ffffffd9;--text-label:#ffffff9e;--text-muted:#ffffff80;--text-section:#ffffff80;--accent:#fff;--accent-text:#fff;--accent-soft:#ffffff29;--accent-ring:#ffffff8c;--focus-color:#ffffffa6;--slider-track:#ffffff1f;--slider-thumb:#fff;--toggle-bg:#ffffff24;--toggle-knob:#fff;--progress-bg:#ffffff1a;--scrollbar-thumb:#ffffff24;--btn-primary-bg:var(--accent);--btn-primary-text:#fff;--btn-primary-hover:#2aa7ff;--btn-secondary-bg:var(--bg-control);--btn-secondary-text:#ffffffd9;--btn-secondary-border:transparent;--btn-secondary-hover:var(--bg-control-hover);--letterpress-line:#ffffff0f;--letterpress-highlight:transparent;--v2-track:#ffffff1f;--v2-thumb:#fff;--v2-field-bg:var(--bg-control);--v2-field-text:#f0f0f0;--v2-field-border:transparent;--v2-field-border-hover:#ffffff24;--v2-field-border-focus:var(--accent-ring);--v2-cta-fill:var(--accent);--v2-cta-text:#fff;--v2-ghost-border:transparent;--v2-ghost-text:#ffffffd9;--v2-ghost-hover-bg:var(--bg-control-hover);--v2-ghost-hover-border:transparent;--v2-ghost-hover-text:#fff;--dock-accent:var(--accent);--dock-accent-ink:#58b6ff;--dock-accent-soft:#ffffff29;--dock-accent-ring:#fff9;--dock-glow:#ffffff4d;--dock-tab-grad:linear-gradient(180deg, #1ea1ff, #0b84e8);--r-ctl:0px;--r-tile:0px;--r-float:0px;--shadow-float:0 12px 40px #0000008c, 0 2px 8px #00000059}
:root{--tile-glass-sheen:#ffffff2e;--tile-glass-ring:#ffffff1a}
[data-theme=focus]{--surface-0:#000;--surface-1:#0a0a0a;--surface-2:#111;--surface-3:#171717;--surface-4:#1e1e1e;--bg-body:#000;--bg-page:#000;--bg-preview:#000;--bg-canvas:#000;--bg-workspace:#000;--bg-panel:#0a0a0a;--bg-surface:#0a0a0a;--bg-float:#111;--bg-control:#111;--bg-control-hover:#171717;--bg-hover:#ffffff0a;--border-1:#ffffff1a;--border-2:#ffffff29;--border-color:#ffffff1a;--border-control:#ffffff1a;--border-float:#ffffff24;--text-primary:#f5f5f5;--text-secondary:#f5f5f5eb;--text-label:#f5f5f58c;--text-muted:#f5f5f56b;--accent:#fff;--accent-hover:#fff;--accent-text:#000;--accent-soft:#ffffff1a;--accent-glow:#ffffff29;--accent-ring:#ffffff52;--dock-accent:#fff;--dock-accent-ink:#f5f5f5;--dock-accent-soft:#ffffff14;--dock-accent-ring:#ffffff47;--dock-glow:#ffffff1a;--dock-tab-grad:linear-gradient(180deg, #202020, #0f0f0f);--btn-primary-bg:#fff;--btn-primary-hover:#f5f5f5;--btn-primary-text:#000;--btn-secondary-bg:transparent;--btn-secondary-hover:#ffffff0f;--btn-secondary-text:#f5f5f5;--btn-secondary-border:#ffffff2e}
[data-theme=focus]{--surface-0:#fff;--surface-1:#fafafa;--surface-2:#f4f4f4;--surface-3:#ededed;--surface-4:#e5e5e5;--bg-body:#fff;--bg-page:#fff;--bg-preview:#fff;--bg-canvas:#fff;--bg-workspace:#fff;--bg-panel:#fafafa;--bg-surface:#fafafa;--bg-float:#fff;--bg-control:#fff;--bg-control-hover:#f4f4f4;--bg-hover:#0000000a;--border-1:#00000017;--border-2:#00000024;--border-color:#00000017;--border-control:#0000001a;--border-float:#00000024;--text-primary:#0a0a0a;--text-secondary:#0a0a0ae6;--text-label:#0a0a0a8c;--text-muted:#0a0a0a6b;--accent:#0a0a0a;--accent-hover:#0a0a0a;--accent-text:#fff;--accent-soft:#0000000f;--accent-glow:#0000001a;--accent-ring:#0003;--dock-accent:#0a0a0a;--dock-accent-ink:#0a0a0a;--dock-accent-soft:#0000000d;--dock-accent-ring:#0000002e;--dock-glow:#0000000f;--dock-tab-grad:linear-gradient(180deg, #f0f0f0, #e0e0e0);--btn-primary-bg:#0a0a0a;--btn-primary-hover:#171717;--btn-primary-text:#fff;--btn-secondary-bg:transparent;--btn-secondary-hover:#0000000a;--btn-secondary-text:#0a0a0a;--btn-secondary-border:#00000029}
[data-theme=focus]{--v2-cta-fill:#fff;--v2-cta-text:#0a0a0a}
[data-theme=focus]{--v2-cta-fill:#0a0a0a;--v2-cta-text:#fff}
:root{--glass-bg:#151619b8;--glass-brite:#ffffff14;--glass-blur:16px;--bg-page:#0b0b0c;--bg-workspace:#111214;--bg-surface:#1a1b1f;--bg-canvas:#111214;--dock-content-w:300px;--dock-icons-w:54px;--z-canvas:0;--z-tether:50;--z-panels:100;--z-dock:700;--z-launcher:850;--z-drawer:800;--z-actionbar:900;--z-nav:950;--z-modal:1000;--z-toast:1100}
:root{--dock-content-w:214px}
:root{--pm-strip-h:190px;--pm-strip-speed:240s;--pm-strip-fade:42%;--pm-strip-side:96px}
:root{--safe-b:env(safe-area-inset-bottom,0px);--safe-t:env(safe-area-inset-top,0px);--wheel-h:132px;--bar-h:60px}
:root{--font-ui:var(--font-satoshi), "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;--font-mono:"Geist Mono", ui-monospace, "SF Mono", "SFMono-Regular", Menlo, Consolas, monospace;--space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:24px;--space-6:32px;--r-control:0px;--r-card:0px;--r-tile:0px;--r-pill:0px;--fs-xs:11px;--fs-sm:12px;--fs-md:13px;--fs-lg:14px;--fw-regular:400;--fw-semibold:400;--fw-bold:400;--fw-medium:400;--fw-brand:400;--control-h:36px;--ease:cubic-bezier(.16, 1, .3, 1);--ease-exit:cubic-bezier(.4, 0, 1, 1);--dur-1:.12s;--dur-2:.2s;--dur-3:.35s;--surface-0:#09090b;--surface-1:#111113;--surface-2:#18181b;--surface-3:#1f1f23;--surface-4:#27272a;--border-1:#ffffff12;--border-2:#ffffff1c;--bg-page:var(--surface-0);--bg-workspace:var(--surface-0);--bg-canvas:var(--surface-0);--bg-surface:var(--surface-1);--bg-control:var(--surface-2);--bg-control-hover:var(--surface-3);--bg-hover:var(--surface-3);--border-color:var(--border-1);--border-control:var(--border-2);--glass-bg:#111113d6;--glass-brite:#ffffff14;--glass-blur:18px;--text-primary:#fafafa;--text-secondary:#d4d4d8;--text-label:#a1a1aa;--text-muted:#a1a1aabf;--text-section:#a1a1aa8c;--accent:#fff;--accent-hover:#fff;--accent-text:#000;--accent-soft:#ffffff1f;--accent-ring:#ffffff52;--accent-glow:#ffffff29;--focus-color:var(--accent-ring);--btn-primary-bg:#fafafa;--btn-primary-text:#09090b;--btn-primary-hover:#ffffffe0;--slider-track:#ffffff1a;--slider-thumb:#fafafa}
:root{--duration-stagger:40ms;--duration-micro:80ms;--duration-quick:.15s;--duration-fast:.25s;--duration-medium:.35s;--duration-slow:.4s;--duration-very-slow:.5s;--ease-smooth-out:cubic-bezier(.22, 1, .36, 1);--ease-in-out:ease-in-out;--ease-out:ease-out;--ease-bounce:cubic-bezier(.34, 1.36, .64, 1);--scale-large:.96;--scale-medium:.97;--scale-small:.98;--blur-small:2px;--blur-medium:3px;--modal-open-dur:.25s;--modal-close-dur:.15s;--modal-scale:.96;--modal-ease:cubic-bezier(.22, 1, .36, 1);--dropdown-open-dur:.25s;--dropdown-pre-scale:.97;--dropdown-ease:cubic-bezier(.22, 1, .36, 1);--tabs-dur:.25s;--tabs-ease:cubic-bezier(.22, 1, .36, 1);--toggle-dur:.35s;--toggle-ease:cubic-bezier(.34, 1.35, .64, 1)}
```

- **Key Component Structural CSS Declarations (`inline_style_0.css` excerpt; full file in `CAPTURE/extracted/inline_style_0.css`)**:
```css
.spatial-navbar{height:52px;padding:0 var(--space-4);background:var(--bg-page);border-bottom:1px solid var(--border-color);z-index:var(--z-nav);flex-shrink:0;justify-content:space-between;align-items:center;display:flex}
.spatial-navbar__left,.spatial-navbar__right{flex:1 1 0;align-items:center;display:flex}
.spatial-navbar__right{justify-content:flex-end;gap:8px}
.spatial-navbar__title{font:500 15px/1 var(--font-ui);color:var(--text-primary);letter-spacing:-.01em;margin:0}
.spatial-navbar__logo{-webkit-user-select:none;user-select:none;-webkit-user-drag:none;width:auto;height:22px;display:block}
.spatial-navbar__logo{filter:invert()}
.spatial-navbar__center{padding:var(--space-1);border-radius:var(--r-card);background:0 0;border:0;align-items:center;gap:2px;display:flex}
.spatial-navbar__group{align-items:center;gap:2px;display:flex}
.spatial-navbar__sep{background:var(--border-color);width:1px;height:20px;margin:0 2px}
.spatial-navbar__tool{border-radius:var(--r-control);width:32px;height:32px;color:var(--text-secondary);cursor:pointer;transition:background var(--dur-2) var(--ease), color var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease);background:0 0;border:0;justify-content:center;align-items:center;display:inline-flex}
.spatial-navbar__tool:hover:not(:disabled){background:var(--bg-hover);color:var(--text-primary)}
.spatial-navbar__tool:disabled{opacity:.35;cursor:not-allowed}
.spatial-navbar__zoom{min-width:48px;height:32px;padding:0 var(--space-2);border-radius:var(--r-control);font:var(--fw-medium) var(--fs-xs)/1 var(--font-mono);font-variant-numeric:tabular-nums;color:var(--text-secondary);cursor:pointer;transition:background var(--dur-2) var(--ease), color var(--dur-2) var(--ease);background:0 0;border:0}
.spatial-navbar__zoom:hover:not(:disabled){background:var(--bg-hover);color:var(--text-primary)}
.spatial-navbar__zoom:disabled{opacity:.35;cursor:not-allowed}
.spatial-navbar__tool.is-active{background:var(--accent);color:var(--accent-text)}
.spatial-navbar__tool.is-active:hover:not(:disabled){background:var(--accent);color:var(--accent-text);opacity:.9}
.spatial-navbar__gens{border-radius:var(--r-control);height:32px;font:var(--fw-medium) var(--fs-sm)/1 var(--font-ui,inherit);color:var(--text-secondary);cursor:pointer;transition:background var(--dur-2) var(--ease), color var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease);background:0 0;border:0;align-items:center;gap:7px;padding:0 12px;display:inline-flex}
.spatial-navbar__gens:hover:not(:disabled){background:var(--bg-hover);color:var(--text-primary)}
.spatial-navbar__gens:disabled{opacity:.35;cursor:not-allowed}
.spatial-navbar__count{min-width:18px;height:18px;font:var(--fw-semibold,600) 11px/1 var(--font-mono);color:var(--accent-text,#fff);background:var(--accent,#fff);border-radius:999px;justify-content:center;align-items:center;padding:0 5px;display:inline-flex}
.spatial-navbar__tool,.spatial-navbar__zoom,.spatial-navbar__pro,.spatial-navbar__gens{transition:background .16s,color .16s,border-color .16s}
.spatial-navbar__tool:hover:not(:disabled),.spatial-navbar__zoom:hover:not(:disabled),.spatial-navbar__gens:hover:not(:disabled){background:var(--bg-hover);color:var(--text-primary)}
.spatial-navbar__menu#menu-btn{background:0 0;border:0;flex-direction:column;justify-content:center;align-items:center;gap:4px;width:32px;height:32px;padding:0;display:flex}
.spatial-navbar__menu#menu-btn:hover{background:var(--bg-hover)}
.spatial-navbar__pro{color:#16171a;height:30px;font:400 12px/1 var(--font-ui);letter-spacing:.01em;cursor:pointer;background:linear-gradient(#fffffff5 0%,#e4e4e8eb 42%,#babbc2f0 58%,#e8e9eef5 100%);border:1px solid #ffffff38;align-items:center;gap:7px;padding:0 14px;transition:box-shadow .18s,transform .12s,border-color .18s;display:inline-flex;position:relative;overflow:hidden;box-shadow:inset 0 1px #ffffffe6,inset 0 -1px #00000024,0 1px 2px #00000059}
.spatial-navbar__pro svg{color:#1c1d21}
.spatial-navbar__pro:after{content:"";pointer-events:none;background:linear-gradient(105deg,#0000 42%,#ffffffd9 50%,#0000 58%);transition:transform .62s cubic-bezier(.22,.61,.36,1);position:absolute;inset:-40% -60%;transform:translate(-120%)}
.spatial-navbar__pro:hover{border-color:#ffffff6b;box-shadow:inset 0 1px #fff,inset 0 -1px #00000029,0 2px 10px #ffffff29,0 1px 2px #0006}
.spatial-navbar__pro:hover:after{transform:translate(120%)}
.spatial-navbar__pro:active{transform:translateY(1px)}
.spatial-navbar__pro:focus-visible{outline:1px solid var(--text-primary);outline-offset:2px}
.spatial-navbar__pro:after{display:none}
.spatial-navbar__credits{border:1px solid var(--border-control);background:var(--bg-control);height:30px;color:var(--text-secondary);font:400 12px/1 var(--font-ui);font-variant-numeric:tabular-nums;cursor:pointer;align-items:center;gap:6px;padding:0 11px;transition:color .16s,border-color .16s,background .16s;display:inline-flex}
.spatial-navbar__credits:hover{color:var(--text-primary);border-color:var(--text-muted);background:var(--bg-hover)}
.spatial-navbar__credits .cr-chip__coin,.spatial-navbar__credits:hover .cr-chip__coin{opacity:1}
.spatial-navbar__credits.is-low{color:var(--text-primary);border-color:var(--text-muted)}
.spatial-navbar__credits.is-empty{color:#eef1f6;background:linear-gradient(#ffffff1a,#ffffff09);border-color:#ffffff57}
.spatial-navbar__credits.is-empty:hover{background:linear-gradient(#ffffff24,#ffffff0f);border-color:#ffffff80}
.spatial-navbar__gens.is-running{border-color:var(--accent-soft,#ffffff73)}
.spatial-navbar__live{background:var(--accent,#fff);border-radius:50%;width:6px;height:6px;animation:1.4s ease-in-out infinite gen-live}
.spatial-navbar__live{opacity:.9;animation:none}
.spatial-navbar__account,.spatial-navbar__help{border:1px solid var(--border-control);background:var(--bg-control);height:30px;color:var(--text-secondary);font:400 12px/1 var(--font-ui);cursor:pointer;align-items:center;gap:6px;padding:0 11px;transition:color .16s,border-color .16s,background .16s;display:inline-flex}
.spatial-navbar__account:hover,.spatial-navbar__help:hover{color:var(--text-primary);border-color:var(--text-muted);background:var(--bg-hover)}
.spatial-navbar__account svg,.spatial-navbar__help svg{opacity:.8}
.spatial-navbar__account:hover svg,.spatial-navbar__help:hover svg{opacity:1}
.spatial-navbar__help{white-space:nowrap}
.spatial-navbar__projects{border:1px solid var(--border-control);background:var(--bg-control);height:30px;color:var(--text-secondary);font:400 12px/1 var(--font-ui);white-space:nowrap;cursor:pointer;align-items:center;gap:6px;padding:0 11px;text-decoration:none;transition:color .16s,border-color .16s,background .16s;display:inline-flex}
.spatial-navbar__projects:hover{color:var(--text-primary);border-color:var(--text-muted);background:var(--bg-hover)}
.spatial-navbar__projects svg{opacity:.8}
.spatial-navbar__projects:hover svg{opacity:1}
.spatial-navbar__account.is-in{background:0 0;border:0;justify-content:center;gap:0;width:30px;height:30px;padding:0;border-radius:50%!important}
.spatial-navbar__account.is-in .au-avatar{width:30px;height:30px;transition:opacity .16s,box-shadow .16s}
.spatial-navbar__account.is-in:hover{background:0 0}
.spatial-navbar__account.is-in:hover .au-avatar{opacity:.82}
.spatial-navbar__account.is-in[aria-expanded=true] .au-avatar{box-shadow:0 0 0 2px var(--accent,#fff)}
.spatial-navbar{padding-top:var(--safe-t);height:calc(48px + var(--safe-t));min-height:calc(48px + var(--safe-t));flex:none}
.spatial-navbar__center>*{display:none}
.spatial-navbar__center>.spatial-navbar__group:last-child{display:flex}
.spatial-navbar__logo{width:96px;height:auto}
.spatial-navbar__left,.mob-root .spatial-navbar__right{flex:none}
.spatial-navbar__center{flex:auto;justify-content:flex-end;min-width:0;overflow:hidden}
.spatial-navbar__credits+.pro-btn{display:none}
.spatial-navbar__right{gap:var(--space-1)}
.spatial-navbar__help{justify-content:center;width:30px;padding:0}
.spatial-navbar__help-label{display:none}
.spatial-navbar{height:calc(42px + var(--safe-t));min-height:calc(42px + var(--safe-t))}
.spatial-navbar{height:calc(60px + var(--safe-t));min-height:calc(60px + var(--safe-t))}
.spatial-navbar__logo{width:124px}
.spatial-navbar__pro{display:flex}
.action-bar__btn{color:var(--text-secondary);cursor:pointer;box-shadow:none;background:0 0;border:0;border-radius:0;padding:0 13px;font-size:13px;font-weight:400;transition:background .16s,color .16s}
.action-bar__btn:hover:not(:disabled),:root[data-theme=focus] .action-bar__btn.is-active{background:var(--bg-hover);color:var(--text-primary)}
.action-bar__btn--primary{background:var(--v2-cta-fill)!important;color:var(--v2-cta-text)!important;border-color:var(--v2-cta-fill)!important}
.action-bar__btn--primary:hover:not(:disabled){filter:brightness(.92)}
.action-bar__sep{background:var(--border-control)!important;width:1px!important;height:20px!important;margin:0 4px!important}
.action-bar{z-index:var(--z-actionbar);background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(160%);backdrop-filter:blur(var(--glass-blur)) saturate(160%);border:1px solid var(--glass-brite);animation:bar-rise var(--dur-3) var(--ease);border-radius:0;align-items:center;gap:2px;padding:5px;display:flex;position:absolute;bottom:22px;left:50%;transform:translate(-50%);box-shadow:inset 0 1px #ffffff14,0 20px 50px -12px #000000b3,0 2px 8px #0006}
.action-bar__btn{height:38px;font:400 13px/1 var(--font-ui);color:var(--text-secondary);cursor:pointer;transition:background var(--dur-2) var(--ease), color var(--dur-2) var(--ease), opacity var(--dur-2) var(--ease);background:0 0;border:0;border-radius:0;align-items:center;gap:0;padding:0 13px;display:inline-flex}
.action-bar__btn:hover{background:var(--bg-hover);color:var(--text-primary)}
.action-bar__btn:disabled{opacity:.4;cursor:not-allowed}
.action-bar__btn--primary,.action-bar #btn-export{background:linear-gradient(90deg, var(--v2-cta-fill) 0px, var(--v2-cta-fill) 3px, transparent 3px, transparent 5px, var(--v2-cta-fill) 5px, var(--v2-cta-fill) 100%)!important;color:var(--v2-cta-text)!important;box-shadow:none!important;border-radius:0!important}
.action-bar__btn--primary:hover:not(:disabled),.action-bar #btn-export:hover:not(:disabled){filter:brightness(.92);box-shadow:none!important}
.action-bar__btn--primary:hover:not(:disabled),:root.light .action-bar #btn-export:hover:not(:disabled){filter:brightness(1.6)}
.action-bar__btn--accentline{color:var(--text-primary)}
.action-bar__sep{background:var(--border-color);width:1px;height:20px;margin:0 5px}
.unified-rail{background:var(--surface-1);border-left:1px solid var(--border-color);width:360px;z-index:var(--z-dock);transition:opacity var(--dur-2) var(--ease), transform var(--dur-2) var(--ease);flex-direction:column;flex-shrink:0;display:flex;position:relative;overflow:hidden}
.unified-rail--left{border-left:none;border-right:1px solid var(--border-color)}
.unified-rail__header{color:var(--text-primary);border-bottom:1px solid #ffffff0d;flex-shrink:0;justify-content:space-between;align-items:center;padding:16px;font-weight:500;display:flex}
.unified-rail__body{flex:1;padding:16px 0;overflow-y:auto}
.unified-rail__body::-webkit-scrollbar{background:0 0;width:0}
.unified-rail__inner{flex-direction:column;width:100%;height:100%;display:flex}
.unified-rail--left{animation:rail-in-left var(--dur-3) var(--ease)}
.unified-rail,.styles-rail__content,.properties-dock__content,.properties-dock{will-change:width, transform;transition:width .38s cubic-bezier(.22,1,.36,1),max-width .38s cubic-bezier(.22,1,.36,1),opacity .26s,transform .38s cubic-bezier(.22,1,.36,1)}
.unified-rail,.styles-rail__content,.properties-dock__content,.properties-dock,.spatial-root,.spatial-canvas-area,#preview-area{transition:none}
.properties-rail{flex:none;min-width:0}
.properties-rail[aria-hidden=true]{pointer-events:none;border-left-width:0}
.properties-rail__content{flex-direction:column;width:340px;min-width:340px;height:100%;display:flex}
.properties-rail__strip{width:52px;min-width:52px;height:100%;color:var(--text-secondary);cursor:pointer;transition:background var(--dur-2) var(--ease);background:0 0;border:0;flex-direction:column;align-items:center;gap:14px;padding:16px 0;display:flex}
.properties-rail__strip:hover{background:var(--bg-hover);color:var(--text-primary)}
.properties-rail__chev{border-radius:var(--r-control);background:var(--bg-control);border:1px solid var(--border-control);width:30px;height:30px;color:var(--text-primary);justify-content:center;align-items:center;display:inline-flex}
.properties-rail__vlabel{writing-mode:vertical-rl;text-orientation:mixed;font:400 12px/1 var(--font-ui);letter-spacing:.12em;text-transform:uppercase;color:var(--text-muted);transform:rotate(180deg)}
.properties-rail .control-row>.right{min-width:0}
.properties-rail .control-row select{max-width:100%}
.properties-rail .properties-dock__content,.properties-rail .properties-dock__body,.properties-rail .panel-section{min-width:0;max-width:100%}
.properties-rail .control-row{min-width:0}
.properties-rail .control-row>label{white-space:nowrap;text-overflow:ellipsis;flex:0 auto;min-width:0;overflow:hidden}
.properties-rail .control-row .right{gap:6px;min-width:0}
.properties-rail .numfield{flex:none}
.properties-rail .numfield input.num{text-align:left;flex:0 0 88px;width:88px;min-width:0}
.styles-rail{transition:none}
.styles-rail__content{flex-direction:column;width:320px;min-width:320px;height:100%;display:flex}
```

- **Inline `<style>` #2 (`inline_style_1.css` Verbatim)**:
```css
@property --beam-angle-_R_maglflb_ {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-_R_maglflb_ {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="_R_maglflb_"] {
  position: relative;
  border-radius: 0px;
  overflow: hidden;
}

[data-beam="_R_maglflb_"][data-active] {
  animation:
    beam-spin-_R_maglflb_ 2.4s linear infinite,
    beam-fade-in-_R_maglflb_ 0.6s ease forwards;
}

[data-beam="_R_maglflb_"][data-fading] {
  animation:
    beam-spin-_R_maglflb_ 2.4s linear infinite,
    beam-fade-out-_R_maglflb_ 0.5s ease forwards;
}

[data-beam="_R_maglflb_"][data-active]::after,
[data-beam="_R_maglflb_"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 0px;
  padding: 1px;
  clip-path: inset(0 round 0px);
  background: conic-gradient(
        from var(--beam-angle-_R_maglflb_),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      ),radial-gradient(ellipse 9px 18px at 2% 68%, rgb(255, 180, 50), transparent),
    radial-gradient(ellipse 4px 8px at 2% 68%, rgb(255, 150, 40), transparent),
    radial-gradient(ellipse 59px 9px at 72% -3%, rgb(255, 80, 60), transparent),
    radial-gradient(ellipse 42px 7px at 74% 100%, rgb(255, 100, 80), transparent),
    radial-gradient(ellipse 10px 17px at 100% 27%, rgb(255, 60, 80), transparent),
    radial-gradient(ellipse 10px 18px at 100% 27%, rgb(255, 120, 60), transparent),
    radial-gradient(ellipse 5px 10px at 100% 27%, rgb(255, 200, 50), transparent),
    radial-gradient(ellipse 11px 12px at 100% 27%, rgb(255, 90, 70), transparent);
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-_R_maglflb_),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-_R_maglflb_),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-_R_maglflb_) * 0.46 * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  animation: beam-hue-shift-_R_maglflb_ 12s ease-in-out infinite;
}

[data-beam="_R_maglflb_"][data-active]::before,
[data-beam="_R_maglflb_"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 0px;
  clip-path: inset(0 round 0px);
  background: radial-gradient(ellipse 9px 18px at 2% 68%, rgba(255, 180, 50, 0.5), transparent),
    radial-gradient(ellipse 4px 8px at 2% 68%, rgba(255, 150, 40, 0.45), transparent),
    radial-gradient(ellipse 59px 9px at 72% -3%, rgba(255, 80, 60, 0.35), transparent),
    radial-gradient(ellipse 42px 7px at 74% 100%, rgba(255, 100, 80, 0.35), transparent),
    radial-gradient(ellipse 10px 17px at 100% 27%, rgba(255, 60, 80, 0.3), transparent),
    radial-gradient(ellipse 10px 18px at 100% 27%, rgba(255, 120, 60, 0.4), transparent),
    radial-gradient(ellipse 5px 10px at 100% 27%, rgba(255, 200, 50, 0.3), transparent),
    radial-gradient(ellipse 11px 12px at 100% 27%, rgba(255, 90, 70, 0.3), transparent);
  box-shadow: inset 0 0 5px 1px rgba(255, 255, 255, 0.3);
  -webkit-mask-image: conic-gradient(
    from var(--beam-angle-_R_maglflb_),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask-image: conic-gradient(
    from var(--beam-angle-_R_maglflb_),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  );
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-_R_maglflb_) * 0.24 * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  animation: beam-hue-shift-_R_maglflb_ 12s ease-in-out infinite;
}

[data-beam="_R_maglflb_"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: 0px;
  clip-path: inset(0 round 0px);
  background: conic-gradient(
        from var(--beam-angle-_R_maglflb_),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: 1px;
  filter: blur(8px) brightness(2.20) saturate(1.60);
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="_R_maglflb_"][data-active] [data-beam-bloom],
[data-beam="_R_maglflb_"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-_R_maglflb_) * 0.38 * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-_R_maglflb_ {
  to { --beam-angle-_R_maglflb_: 360deg; }
}

@keyframes beam-fade-in-_R_maglflb_ {
  to { --beam-opacity-_R_maglflb_: 1; }
}

@keyframes beam-fade-out-_R_maglflb_ {
  from { --beam-opacity-_R_maglflb_: 1; }
  to { --beam-opacity-_R_maglflb_: 0; }
}

@keyframes beam-hue-shift-_R_maglflb_ {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - 130deg)) brightness(2.20) saturate(1.60); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + 130deg)) brightness(2.20) saturate(1.60); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - 130deg)) brightness(2.20) saturate(1.60); }
}

[data-beam="_R_maglflb_"][data-paused],
[data-beam="_R_maglflb_"][data-paused]::after,
[data-beam="_R_maglflb_"][data-paused]::before,
[data-beam="_R_maglflb_"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}
```

- **`/app/patches/light-mode-fixes.css` Verbatim**:
```css
/*
 * Additive light-mode fixes for the /app editor.
 *
 * PART 1 — logo readability in light mode
 *   The scaffold ships a white-on-transparent logo PNG (/app/logo.png). In
 *   dark mode that reads fine; in light mode it disappears against the cream
 *   bg. The "ASCII Magic" wordmark next to the sparkle mark is baked into
 *   the PNG, not real text, so a text-color rule can't reach it.
 *   Fix: filter: invert(1) hue-rotate(180deg) on .tb-brand-logo when
 *   html.light is set. That flips lightness (white text -> black) while
 *   preserving the sparkle mark's amber hue.
 *   Smoothness: base state uses an explicit identity filter (not `none`)
 *   so the browser can tween between the two filter chains, plus
 *   will-change + a 180ms transition so it moves in sync with the theme.
 *
 * PART 2 — circular reveal from the click point on theme toggle
 *   The scaffold calls document.startViewTransition() when the theme
 *   toggles but never sets any origin CSS variables and defines no
 *   animation for ::view-transition-new(root), so the browser falls back
 *   to its default centred crossfade.
 *   Companion JS (theme-reveal-origin.js) captures the click coordinates
 *   on #menu-theme-toggle in the capture phase and writes them to
 *   --reveal-x / --reveal-y on <html>. This CSS reads those variables and
 *   animates the new root as an expanding circle centred on the click.
 *   The old root just holds — no cross-fade artefact underneath.
 */

/* Part 1 — logo image */
.tb-brand-logo {
  filter: invert(0) hue-rotate(0deg);
  transition: filter 180ms ease;
  will-change: filter;
}
html.light .tb-brand-logo {
  filter: invert(1) hue-rotate(180deg);
}

/* Part 2 — click-origin circular reveal for the theme toggle */
::view-transition-old(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-new(root) {
  animation: ammp-theme-reveal 520ms cubic-bezier(0.22, 0.61, 0.36, 1);
  mix-blend-mode: normal;
}
@keyframes ammp-theme-reveal {
  from {
    clip-path: circle(0% at var(--reveal-x, 50%) var(--reveal-y, 50%));
  }
  to {
    clip-path: circle(150% at var(--reveal-x, 50%) var(--reveal-y, 50%));
  }
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-new(root) { animation: none; }
}

/*
 * PART 3 — dither custom-palette controls in light mode
 *   .dither-custom-add and .dither-custom-sw are styled with hardcoded white
 *   alphas (color:#fff9, background:#ffffff0d, border:1px dashed #ffffff40,
 *   swatch border #ffffff2e). On the dark canvas that reads as a faint dashed
 *   "+" tile; on the light theme it is white on white, so the button to add a
 *   colour is simply not there. Nothing is broken in the markup -- the control
 *   is invisible, which is why it looked "completely disappeared".
 *   Fix: mirror the same alphas in black for html.light. Values are the dark
 *   ones inverted, so the control keeps its exact weight and hover behaviour.
 */
html.light .dither-custom-add {
  color: rgba(0, 0, 0, 0.55);
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.28);
}
html.light .dither-custom-add:hover {
  color: rgba(0, 0, 0, 0.9);
  background: rgba(0, 0, 0, 0.08);
  border-color: rgba(0, 0, 0, 0.5);
}
html.light .dither-custom-sw {
  border-color: rgba(0, 0, 0, 0.22);
}
html.light .dither-custom-sw:hover {
  border-color: rgba(0, 0, 0, 0.45);
}
```

- **`/app/patches/mobile-topbar.css` Verbatim**:
```css
/*
 * Additive mobile fix for the /app topbar.
 *
 * THE BUG
 *   #topbar is a nowrap flex row with three children, but .tb-center is
 *   position:absolute and centred with a translate. Being out of flow, flexbox
 *   reserves NO space for it, so it simply draws on top of whatever is beside
 *   it once the bar gets narrow. Measured at 541px wide:
 *
 *     .tb-left    x=12  w=112   (brand)
 *     .tb-center  x=185 w=160   (Upload, Crop)   <- absolute, ends at 345
 *     .tb-right   x=293 w=225   (Recipes, Export, menu)
 *
 *   .tb-center ends at 345 and .tb-right starts at 293: a 52px overlap, which
 *   is why "Crop" and "Recipes" print on top of each other. Solving for the
 *   general case, they collide whenever the bar is narrower than ~634px.
 *   Nothing wraps or scrolls out of the way because the row is nowrap and the
 *   offending element is not in the flow at all.
 *
 * THE FIX
 *   Below the collision width, put .tb-center back in the flow. Once it is a
 *   real flex item the row can lay all three clusters out side by side and an
 *   overlap becomes impossible by construction, rather than being avoided by
 *   hand-tuned widths that break again at the next size.
 *
 *   Recipes is then dropped on phones. With Upload, Crop, Export and the menu
 *   all competing, it is the one action that already lives inside the menu, so
 *   it costs nothing to hide and buys the others room to breathe.
 *
 * Additive only: no existing rule is removed, and desktop is untouched.
 */

@media (max-width: 768px) {
  /* Rejoin the flow. This single change is what removes the overlap. */
  #topbar .tb-center {
    position: static;
    transform: none;
    flex: 0 1 auto;
    min-width: 0;
    /* Sit with Export, not with the logo. Once .tb-center is a real flex item
       the auto margin absorbs all the free space to its left, pushing Upload
       and Crop across to butt against .tb-right. The actions then read as one
       group on the right, and the brand keeps the left to itself. */
    margin-left: auto;
  }

  #topbar {
    gap: 6px;
    padding-left: 10px;
    padding-right: 10px;
    /* space-between fights the auto margin below. The margin resolves first
       and absorbs most of the free space, then space-between redistributes
       what is left into an equal gap on the OTHER side, so the actions ended
       up floating mid-row instead of grouped with Export. flex-start hands
       placement entirely to the auto margin. */
    justify-content: flex-start;
  }

  /* The brand may shrink; the actions may not. */
  #topbar .tb-left {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
  }
  #topbar .tb-right {
    flex: 0 0 auto;
    min-width: auto;
    /* .tb-right carries its own margin-left:auto. Two auto margins SHARE the
       free space equally, which is why the actions kept landing mid-row with
       an identical gap on each side (measured 141px / 141px at 640px) even
       after justify-content stopped competing. Zeroing this one leaves a
       single auto margin -- on .tb-center -- so all the slack pools to its
       left and Upload/Crop sit hard against Export. */
    margin-left: 0;
  }

  /* Already reachable from the menu, so it is the cheapest thing to drop. */
  #topbar #recipe-share-btn {
    display: none;
  }

  /* Keep the remaining controls tappable rather than merely narrow:
     44px is the minimum comfortable touch target. */
  #topbar .btn,
  #topbar #menu-btn {
    min-height: 40px;
  }
  #topbar #btn-upload {
    padding-left: 10px;
    padding-right: 10px;
  }

  /* Crop goes icon-only. Its label is a BARE TEXT NODE ("<svg/>Crop"), not an
     element, so there is nothing to select and hide. font-size:0 collapses the
     text node instead; the SVG carries explicit width/height attributes so it
     is unaffected. The word stays in the DOM, so screen readers still announce
     "Crop" -- it is visually hidden, not removed. */
  #topbar #btn-crop-top {
    font-size: 0;
    width: 40px;
    padding: 0;
    justify-content: center;
    gap: 0;
  }
  #topbar #btn-crop-top svg {
    width: 16px;
    height: 16px;
    flex: 0 0 auto;
  }
}

/* The whole wordmark stays readable on phones. Cropping it to the sparkle
   mark saved room but cost the brand, so it is scaled down proportionally
   instead: height drives it, width follows, nothing is cut off.
   At 18px tall the 236px-wide asset lands near 101px, which together with an
   icon-only Crop leaves the row comfortably inside a 390px viewport. */
@media (max-width: 768px) {
  #topbar .tb-brand-logo {
    height: 18px;
    width: auto;
    max-width: none;
    object-fit: contain;
  }
}

/*
 * The backgrounds.supply credit, on phones.
 *
 * .bg-attribution-static is absolutely positioned so it can sit quietly under
 * the canvas on desktop. Being out of flow, it reserves no space, so on a
 * narrow screen the Inspire / Restyle buttons lay out straight over the top of
 * it and the two render on top of each other.
 *
 * Hidden below the same breakpoint as the topbar fix. The attribution is not
 * lost: the toast variant (.bg-attribution-toast) still credits the source
 * when a background is applied, and the credit remains in the DOM and in the
 * footer, so nothing about the attribution obligation changes -- only this one
 * always-on overlay stops competing for space it never claimed.
 */
@media (max-width: 768px) {
  #bg-attribution-static,
  .bg-attribution-static {
    display: none !important;
  }
}
```

## 3. Complete DOM Structure & Responsive Shells

Exact captured hydrated DOM snapshots live in `CAPTURE/dom/dom_1440_booted.json` (3,198 nodes, 295 unique computed styles), `dom_768_booted.json` (716 nodes, 78 unique styles), `dom_390_booted.json` (716 nodes, 77 unique styles), and `CAPTURE/dom/hydrated_booted_1440.html`.

### 3.1 Desktop / Spatial Shell (`data-device="desktop"`, e.g., `1440x900` & `2560x1440`)

- `<nav class="spatial-navbar" aria-label="Navigation">` (fixed top bar):

  - `.spatial-navbar__left`: Brand logo `<img src="/app/logo.png" class="tb-brand-logo">` + `workspace switcher tabs (`Studio` | `Generative` [NEW] | `Flow` [NEW])`.

  - `.spatial-navbar__center` (`#topbar .tb-center`): Center pill toolbar containing:

    - Crop (`button[aria-label="Crop"]` -> opens `#crop-modal`)

    - Compare before/after (`button[aria-label="Compare before and after"]` -> `.compare-overlay` split wipe)

    - Guides visibility (`button.tb-guides` -> toggles `ascii-magic-gizmos-hidden`)

    - Add text (`button[aria-label="Add text"]` -> enables `state.textEnabled = true`, `state.textContent = "ASCII MAGIC"`, opens dock to `text` section)

    - Undo / Redo (`Ctrl+Z` / `Ctrl+Shift+Z`, macOS `⌘Z` / `⇧⌘Z`)

    - Recipes (`button[aria-label="Recipes"]` -> opens Recipe Share/Apply modal `#recipe-modal`)

  - `.spatial-navbar__right`: Pro crown CTA button (`ProButton` -> opens Pricing modal), Help (`button.spatial-navbar__help` -> Feedback modal), Sign in (`button.spatial-navbar__account`), Hamburger Menu (`#menu-btn` -> `#main-menu`).

- `.spatial-stage` (main workspace area):

  - Left styles rail `.unified-rail.styles-rail` (expanded width or collapsed `.styles-mini` strip):

    - Search `<input placeholder="Search name or tag">`, Category pills (`Explore`, `Favorites`, `Recipes`, plus 10 style categories from `STYLE_CATEGORIES`), Featured card + filterable style tile grid (`BROWSE_TILES`), free-for-limited-time / `PRO` lock badges.

  - Center viewport `#canvas-wrap` (`Canvas` component `0bh3r...` / `270m4...`):

    - Main output `<canvas id="output-canvas">`

    - `<canvas id="mask-overlay">` (mouse/touch drawing layer when `maskEnabled`)

    - `<canvas id="manual-box-overlay">` (interactive specimen/forensics boxes when `specimenManual`/`forensicsManual`)

    - `<canvas id="smudge-overlay">` (pointer smudge brush layer when `renderMode === "smudge"`)

    - `.canvas-actions` + `#drop-zone` ("Drop image or video here, or click to upload", paste handler) + `#vidctl` video playback scrubber/play-pause bar when source is a video + `.compare-overlay` + `VisualizeMount`.

    - Bottom floating `.action-bar` (`DesktopStage`): `Upload` (hidden `<input type="file" accept="image/*,video/*">`), `Inspire` (`#btn-inspire-float`), `Restyle`, `Shuffle`, `Library` (opens AssetLibrarySheet drawer), `Visualize`, `Export` (`#btn-export` -> opens `#export-pop`).

  - Right properties rail `.unified-rail.properties-rail` (`PropertiesDockContent`):

    - `.properties-dock__bar`: Title (`Characters`, etc.), quick-switch `<select class="spatial-style-select">` (with ` · Pro` suffix when locked), collapse chevron (`button.properties-dock__hide`).

    - `.properties-dock__body` (+ `.pd-lock` overlay when `isLockedMode(renderMode)` is true, displaying: "`<Label>` is a Pro effect" / "Its controls unlock with Pro. Switch to a free style to keep editing." / button "See what Pro unlocks").

    - `.properties-dock__icons`: Rightmost icon strip (`Characters` / Style group, `Depth`, `Intensity`, `Animation`, `Lights`, `Color`, `Post FX`, `Mask`, `Text`).

### 3.2 Mobile & Tablet Shell (`data-device="phone"` at `390x844`, `data-device="tablet"` at `768x1024`)

- `<div class="mob-root[ mob-root--tablet][ is-tuning][ is-generative]">`

  - `SpatialNavbar`

  - `.mob-modes-top` -> `.mob-modes` tabs: `Realtime` | `Generative`

  - `.mob-stage` (`Canvas`, `VisualizeChip`, `VisualizeMount`) or `.mob-gen` (`GenerativeGallery`)

  - `.mob-tools` -> `.mob-wheel` (category button `.mob-wheel__cat` + `.mob-wheel__catmenu`, snap horizontal carousel `.mob-wheel__rail` of `.mob-tile` items, `.mob-wheel__label`)

  - `<nav class="mob-bar" aria-label="Primary actions">`: `Upload` (`image/*,video/*`), `Library`, `Inspire`, style pill button (`.mob-bar__style` label + hint `"Tap to tune"`), primary `Export` (`#btn-export`).

  - Bottom sheet drawer `.mob-scrim` + `.mob-sheet[role="dialog" aria-label="Style parameters"]` containing `PropertiesDockContent` (or `GenerativeConfig`).

### 3.3 Custom Dropdown Portal (`V2Dropdown` / `.v2dd-menu`)

On non-coarse desktop pointers, native `<select>` elements are intercepted on `mousedown`/`click` and rendered into a positioned portal `<div class="v2dd-menu">` with `.v2dd-item` buttons (`[data-sample]` preview text on `#charPreset`).

### 3.4 Modal Dialogs & Exact Key Strings

- **Tour Wizard (`#tour-overlay`)**: 5 intro slides (`01-welcome.jpg`..`05-flow.jpg`) + 5 spotlight steps (`data-tour="styles"`, `params`, `postfx`, `actions`, `guides`). Seen key: `localStorage["ascii-magic-v2-tour-seen"]`.

- **Main Menu (`#main-menu`)**: Items `#menu-tour` ("Take a tour"), `#menu-whatsnew` ("What's new"), `#menu-theme-toggle` (Light/Dark theme circular reveal), `#menu-bug` ("Report a bug"), `#menu-feature` ("Request a feature"), `#menu-about` ("About ASCII Magic"), `#menu-privacy` ("Privacy").

- **Pro Lock Modal (`.pl-overlay`)**: Before/after split canvas slider (`.pl-wipe`, `0..100%`, default `58%`), billing tabs (`monthly`, `quarterly`, `yearly`, default `yearly`), title `"Unlock <Label> and <N> other effects"`, CTA `"Unlock all premium effects"`, marquee ticker of all `STYLE_TILES` labels.

- **Pricing Modal (`.pm-overlay`)**: Hero `/app/demos/pro-preview.mp4`, title `"Upgrade to ASCII Magic Pro"`, lede `"The whole studio, uncapped: every style and post-effect at full fidelity, 4K image and video export, and AI credits every billing period. Made for people who ship."`, footer `"Payments securely processed by Dodo Payments"`.

- **Export Modal (`#export-pop`)**: Pills for `png` (`PNG`), `jpg` (`JPG`), `gif` (`GIF`), `mp4-anim` / `mp4-video` (`MP4`), code formats (`txt` `Plain text`, `md` `Markdown`, `svg` `SVG`, `json` `JSON`, `html` `HTML`), scales (`1x..4x`, non-Pro capped at `2x`), colour (`exact`/`compact`/`mono`), layout (`Minified`/`Readable`), background (`black`/`white`/`matched`), animated duration/fps pills (`1s,2s,3s,5s` @ `8,12,15,24` for code; `3s,5s,10s,15s` @ `15,20,24,30,60` for GIF/MP4).


## 4. State Model, Complete Defaults & Serialization

### 4.1 Complete State Keys, Defaults & Recipe Schema (`20r9p3u7sd2s-.js` mod `61008`)

```js
},61008,e=> {
  "use strict";
  var t=e.i(85537);
  let i=[...t.SHADER_FX_KEYS,"renderMode","fontSize","charSet","coverage","edgeEmphasis","darkThreshold","shadowCut","bgMode","bgSolidColor","bgBlur","bgOpacity","charOpacity","brightness","contrast","invert","invertImage","randomChars","levelsInBlack","levelsInWhite","levelsGamma","levelsOutBlack","levelsOutWhite","levelsChannel","curvesRgb","curvesR","curvesG","curvesB","levelsEnabled","curvesEnabled","mosaicShape","shape3dCellSize","shape3dHSpacing","shape3dVSpacing","shape3dTopShade","shape3dLightShade","shape3dDarkShade","shape3dOutline","shape3dFlip","stippleShape","stippleDotSize","stippleSizeJitter","waveSheen","waveGrain","waveAngle","waveWeave","waveChop","risoRegOffset","risoLevels","risoAngle","risoChroma","formShape","formPower","formScale","formRadius","formRays","formMouse","formSpring","formOriginX","formOriginY","formJitter","formSeed","htTexture","htShape","htAngle","htContrast","htSpread","htSharpness","htColorMode","htInk","htPaper","ukPalette","ukColorSteps","ukInkStrength","ukEdgeThickness","ukGradient","ukPaperGrain","ukHalftone","ukInkBleed","ukPrintOffset","ukTextureScale","moltenPalette","moltenFlow","moltenViscosity","moltenDrip","moltenSheen","moltenRelief","moltenHeat","moltenGrain","moltenContrast","moltenLight","moltenColorA","moltenColorB","vitrinePanel","vitrineSeam","vitrineRefract","vitrineFlow","vitrineViscosity","vitrineSheen","vitrineLight","starburstCenterX","starburstCenterY","starburstLength","starburstCore","starburstStreaks","starburstSpin","starburstVignette","starburstChroma","warpbloomCenterX","warpbloomCenterY","warpbloomStrength","warpbloomFocus","warpbloomBloom","warpbloomTwist","datumFragment","datumBlockScale","datumBoxCount","datumLineAlpha","datumLabels","datumColorMode","lofiBlur","lofiGrain","lofiBloom","lofiSaturation","lofiWarmth","lofiVignette","stitchWeave","stitchScreen","stitchRegister","stitchInk","stitchFade","stitchGrain","stitchVignette","textEnabled","textContent","textFont","textSize","textWeight","textItalic","textColor","textAlign","textX","textY","textOpacity","textTracking","textShadow","textShadowType","textShadowX","textShadowY","textShadowBlur","textShadowSpread","textShadowColor","textShadowOpacity","textBoxW","frostScale","frostScatter","frostHaze","frostMilk","frostGrain","frostTint","motionPath","motionAmount","motionAngle","rgbAmount","rgbAngle","rgbFalloff","rgbBalance","duoShadow","duoHighlight","duoMidpoint","duoContrast","egThreshold","egIntensity","egBg","egWidth","egFalloff","posterizeLevels","crystalCells","crystalJitter","crystalOutline","crystalSeed","mezzoType","mezzoDensity","mezzoContrast","mezzoColor","pointCell","pointFill","pointJitter","pointShape","pointBg","distortAmount","distortRadius","distortCenterX","distortCenterY","distortWavelength","distortRidges","distortPeriod","distortPolarMode","psortDir","psortLow","psortHigh","psortKey","psortOrder","psortMaxLen","oilBrush","oilDetail","oilLevels","lpDensity","lpEdgeBias","lpStroke","lpSeed","cmLevels","cmInk","cmThreshold","cmThickness","cmSmooth","skScale","skTau","skPhi","skThreshold","skShading","skPen","wcWash","wcWobble","wcEdge","wcGrain","wcPigment","chBands","chSmooth","chLight","chShine","chTint","hexSize","hexOrient","hexGrout","hexGroutColor","sgCells","sgLead","sgSaturation","sgGlow","sgJitter","sgPattern","sgColorMode","sgPalette","agDisparity","agFocus","agDepthBlur","agScheme","drZoom","drTwist","drSpin","drCenterX","drCenterY","tsFocus","tsWidth","tsBlur","tsAngle","tsSat","gbAmount","rbMode","rbAmount","rbCenterX","rbCenterY","tfThickness","tfBands","tfSwirl","tfSheen","tfHue","trTile","trStyle","trWeight","trTone","trColor","ceCell","ceHeight","ceGap","ceLight","ceColor","ceRotate","cePitch","ceZoom","ceProject","ceOffX","ceOffY","coThreshold","coBlur","coStyle","coOutline","coFeather","coColor","coBg","coInvertMask","kcSize","kcGap","kcAspect","kcFocus","kcRadius","kcBorder","kcGlyph","kcCutoff","kcInvert","kcGrid","kcScatter","kcAccent","kcAccentA","kcAccentB","kcColor","kcFont","kcBg","kcTint","kcChars","kcCharsCustom","ffDensity","ffLength","ffWeight","ffSwirl","ffColor","enSpacing","enWave","enRelief","enContrast","enColor","gmPalette","gmMix","gmContrast","gmMidpoint","gmBands","gmStops","whGrid","whLevels","whContrast","whGap","whPalette","shFocusX","shFocusY","shCracks","shSpread","shSeam","scanSpacing","scanDarkness","scanDrift","scanThickness","scanBloom","scanTint","hatchScale","hatchInk","hatchPaper","hatchWeight","hatchDarkness","hatchAngle","gridScale","gridGlow","gridColor","gridWarp","gridSolve","gridConfine","ledScale","ledGlow","ledColor","ledColorMode","ledType","ledBg","ledBrightness","thermalPalette","thermalSensitivity","thermalBleed","thermalNoise","thermalScale","thermalSolarize","beaconScale","beaconBloomIntensity","beaconBloomRadius","beaconBloomOpacity","beaconDecay","beaconAngle","beaconAuto","beaconColorMode","beaconSpacing","asciiStudio","asciiColorMode","asciiPalette","asciiBandSpread","asciiExtractK","asciiSat","asciiVibrance","asciiHue","asciiTint","asciiTintAmt","asciiBlack","asciiWhite","asciiGamma","asciiLvContrast","asciiPosterize","asciiLvInvert","asciiAnimPreset","asciiAnimSpeed","asciiAnimAmp","asciiAnimFreq","asciiAnimDir","asciiAnimCx","asciiAnimCy","asciiAnimSpatial","asciiDrift","asciiConfetti","asciiConfettiSeed","asciiConfettiSize","asciiPalWave","asciiPalWaveBlend","asciiGlyphKind","asciiMixMode","asciiShapeCombo","embossDepth","embossSweep","embossShine","embossColor","embossTint","embossDetail","cmykAngle","cmykGain","lensBulge","lensDispersion","lensSwirl","lensZoom","lensdSpread","lensdBias","lensdAngle","lensdPerspective","lensdCount","lensdDispersion","lensdDispShift","lensdDispColor","lensdFocusCenter","lensdFocusEdges","lensdSwirl","lensdNoise","lensdNoiseFreq","lensdNoiseOffset","lensdBulge","lensdCircle","lensdGrainMix","lensdGrainOverlay","lensdImageX","lensdImageY","lensdScale","fgShape","fgDistShape","fgSize","fgShadows","fgHighlights","fgAngle","fgDistortion","fgShift","fgStretch","fgBlur","fgEdges","fgMargin","fgGrainMixer","fgGrainOverlay","hcColorBack","hcC","hcM","hcY","hcK","hcType","hcSize","hcMinDot","hcContrast","hcSoftness","hcGridNoise","hcGainC","hcGainM","hcGainY","hcGainK","hcFloodC","hcFloodM","hcFloodY","hcFloodK","hcGrainMixer","hcGrainSize","hcGrainOverlay","hcScale","orbSize","orbX","orbY","orbRefraction","orbChroma","orbBg","orbRim","dissolveScale","dissolveX","dissolveY","dissolveAmount","dissolveSpread","dissolveGap","dissolveDirection","dissolveDetect","dissolveSeed","crtPalette","crtHue","crtMask","crtPitch","crtScanlines","crtGlow","crtCurvature","crtVignette","crtNoise","crtAberration","crtIntensity","crtPersistence","specimenGridSize","specimenGap","specimenRadius","specimenSwatchCount","specimenOverlay","specimenDots","specimenGridLines","specimenConnectors","specimenBoxSize","specimenBoxWeight","specimenSeed","specimenLabelSize","specimenBoxColor","specimenBlur","smudgeStrength","smudgeRadius","smudgeColor","smudgeReveal","smudgeColorA","smudgeColorB","specimenManual","specimenBoxes","forensicsIntensity","forensicsContrast","forensicsEdge","forensicsNoise","forensicsChroma","forensicsScanSpeed","forensicsRegions","forensicsShape","forensicsSize","forensicsSoftness","forensicsSeed","forensicsOverlay","forensicsAscii","forensicsManual","forensicsBoxes","glitchCoverage","glitchPosition","glitchDisplace","glitchSplit","glitchBlocks","glitchSpectrum","glitchNoise","glitchDesat","glitchSeed","dmBlock","dmDisplace","dmScatter","dmSmear","dmSplit","dmGrain","dmDuotone","dmPalette","dmSeed","dmIntensity","latticeResolution","latticeThreshold","latticeNodeSize","latticeWireThickness","latticeWireOpacity","latticeConnections","latticeColorMode","latticeBloom","latticeDimming","latticeConfine","latticeBlur","schematicColorMode","schematicColor","schematicInvertImage","blueprintTheme","blueprintSensitivity","blueprintThickness","blueprintSpeckle","blueprintGrid","topographyTheme","topographyColor","topographyElevation","topographyDensity","topographyFlow","prismTheme","prismFacets","prismRefraction","prismDispersion","marbleTheme","marbleTurbulence","marbleViscosity","marbleDetail","dreamDensity","dreamThreshold","dreamSoftness","dreamGrain","dreamDispersion","dreamSwirl","dreamGlow","dreamColorMode","dreamPalette","lightwindLength","lightwindAngle","lightwindThreshold","lightwindGlow","lightwindDecay","lightwindWave","glassStyle","glassRefraction","glassReflection","glassDispersion","glassFrost","glassFog","glassAngle","glassDepth","glassSplay","glassReedWave","shapesKind","shapesMods","shapesColorMode","shapesJitter","shapesThreshold","shapesPosterize","shapesHSpacing","shapesVSpacing","discoUniformity","discoSeed","lights","lightsEnabled","blendMode","overlayColor","overlayOpacity","overlayBlend","grayscale","saturation","hue","vibrance","gradientMap","gradientMapAmount","animated","animSpeed","animIntensity","animRandomness","animPreset","animType","shimmerDir","ditherAlgo","ditherPalette","ditherScale","ditherStrength","ditherContrast","ditherThreshold","ditherCellSize","ditherAngle","ditherOffsetX","ditherOffsetY","ditherChromaMode","ditherAnimate","ditherAnimDir","ditherShimmer","ditherAnimSpeed","ditherCustomPalette","depthEnabled","depthParallax","depthParallaxSpeed","depthFog","depthScale"],o= {
    ...t.SHADER_FX_DEFAULTS,renderMode:"characters",htTexture:"dots",htShape:"square",htAngle:15,htContrast:50,htSpread:0,htSharpness:70,htColorMode:"mono",htInk:"#141414",htPaper:"#f4f1e8",fontSize:11,charSet:"@#S08Xx+=-;:. ",coverage:100,edgeEmphasis:0,darkThreshold:30,shadowCut:-1,bgMode:"blur",bgSolidColor:"#000000",bgBlur:8,bgOpacity:100,charOpacity:100,brightness:0,contrast:20,invert:!1,invertImage:!1,levelsInBlack:0,levelsInWhite:255,levelsGamma:1,levelsOutBlack:0,levelsOutWhite:255,levelsChannel:"rgb",curvesRgb:[ {
      x:0,y:0
    }, {
      x:1,y:1
    }],curvesR:[ {
      x:0,y:0
    }, {
      x:1,y:1
    }],curvesG:[ {
      x:0,y:0
    }, {
      x:1,y:1
    }],curvesB:[ {
      x:0,y:0
    }, {
      x:1,y:1
    }],levelsEnabled:!1,curvesEnabled:!1,randomChars:!1,mosaicShape:"square",shape3dCellSize:12,shape3dHSpacing:100,shape3dVSpacing:100,shape3dTopShade:135,shape3dLightShade:100,shape3dDarkShade:55,shape3dOutline:0,shape3dFlip:!1,stippleShape:"circle",stippleDotSize:170,stippleSizeJitter:30,waveSheen:65,waveGrain:45,waveAngle:30,waveWeave:0,waveChop:50,risoRegOffset:35,risoLevels:6,risoAngle:0,risoChroma:200,formShape:"flower",formPower:60,formScale:100,formRadius:50,formRays:6,formMouse:!0,formSpring:5,formOriginX:50,formOriginY:50,textEnabled:!1,textContent:"ASCII MAGIC",textFont:"Inter",textSize:8,textWeight:600,textItalic:!1,textColor:"#ffffff",textAlign:"center",textX:.5,textY:.85,textOpacity:100,textTracking:0,textShadow:!0,textShadowType:"realistic",textShadowX:0,textShadowY:8,textShadowBlur:16,textShadowSpread:0,textShadowColor:"#000000",textShadowOpacity:45,textBoxW:0,frostScale:100,frostScatter:45,frostHaze:40,frostMilk:14,frostGrain:18,frostTint:"#ffffff",motionPath:[],motionAmount:35,motionAngle:0,rgbAmount:40,rgbAngle:0,rgbFalloff:0,rgbBalance:50,duoShadow:"#1a1636",duoHighlight:"#f5c542",duoMidpoint:50,duoContrast:100,formJitter:0,formSeed:1,egThreshold:30,egIntensity:120,egBg:80,egWidth:0,egFalloff:100,posterizeLevels:6,crystalCells:24,crystalJitter:70,crystalOutline:0,crystalSeed:0,mezzoType:"lines",mezzoDensity:40,mezzoContrast:80,mezzoColor:"source",pointCell:15,pointFill:83,pointJitter:60,pointShape:"circle",pointBg:"black",distortAmount:50,distortRadius:100,distortCenterX:50,distortCenterY:50,distortWavelength:40,distortRidges:20,distortPeriod:100,distortPolarMode:"rect2polar",psortDir:"horizontal",psortLow:25,psortHigh:80,psortKey:"brightness",psortOrder:"asc",psortMaxLen:0,oilBrush:6,oilDetail:100,oilLevels:0,lpDensity:1640,lpEdgeBias:100,lpStroke:8,lpSeed:0,cmLevels:5,cmInk:90,cmThreshold:45,cmThickness:1,cmSmooth:40,skScale:2,skTau:100,skPhi:60,skThreshold:52,skShading:54,skPen:!0,wcWash:45,wcWobble:40,wcEdge:55,wcGrain:30,wcPigment:60,chBands:6,chSmooth:50,chLight:135,chShine:60,chTint:"steel",hexSize:16,hexOrient:"pointy",hexGrout:0,hexGroutColor:"black",sgCells:26,sgLead:2,sgSaturation:60,sgGlow:40,sgJitter:70,sgPattern:"shards",sgColorMode:"source",sgPalette:"",agDisparity:40,agFocus:50,agDepthBlur:60,agScheme:"redcyan",drZoom:3,drTwist:20,drSpin:0,drCenterX:50,drCenterY:50,tsFocus:50,tsWidth:28,tsBlur:45,tsAngle:0,tsSat:145,gbAmount:40,rbMode:"zoom",rbAmount:40,rbCenterX:50,rbCenterY:50,tfThickness:40,tfBands:45,tfSwirl:55,tfSheen:80,tfHue:0,trTile:0,trStyle:"arcs",trWeight:30,trTone:0,trColor:"source",ceCell:55,ceHeight:55,ceGap:12,ceLight:55,ceColor:"source",ceRotate:45,cePitch:32,ceZoom:100,ceProject:"iso",ceOffX:50,ceOffY:50,coThreshold:45,coBlur:40,coStyle:"smooth",coOutline:30,coFeather:20,coColor:"#ffffff",coBg:"#111318",coInvertMask:!1,kcSize:30,kcGap:60,kcAspect:15,kcFocus:50,kcRadius:22,kcBorder:25,kcGlyph:74,kcCutoff:26,kcInvert:20,kcGrid:12,kcScatter:20,kcAccent:0,kcAccentA:"#f2ce4a",kcAccentB:"#ff7aa8",kcColor:"tint",kcFont:"geistmono",kcBg:"#080d0f",kcTint:"#4a9e96",kcChars:"classic",kcCharsCustom:"ASCII",ffDensity:6e3,ffLength:46,ffWeight:100,ffSwirl:0,ffColor:"source",enSpacing:20,enWave:71,enRelief:32,enContrast:30,enColor:"ink",gmPalette:"inferno",gmMix:100,gmContrast:30,gmMidpoint:50,gmBands:0,gmStops:"",whGrid:3,whLevels:4,whContrast:43,whGap:13,whPalette:"pop",shFocusX:50,shFocusY:42,shCracks:100,shSpread:30,shSeam:14,scanSpacing:4,scanDarkness:55,scanDrift:15,scanThickness:1,scanBloom:0,scanTint:"#ffffff",hatchScale:3,hatchInk:"#172044",hatchPaper:"#f2efe7",hatchWeight:1,hatchDarkness:50,hatchAngle:0,gridScale:0,gridGlow:60,gridColor:"#69ffeb",gridWarp:35,gridSolve:70,gridConfine:65,ledScale:8,ledGlow:60,ledColor:"#ff7a18",ledBg:"#000000",ledBrightness:100,ledColorMode:"solid",ledType:"round",thermalPalette:"rainbow",thermalSensitivity:50,thermalBleed:35,thermalNoise:20,thermalScale:0,thermalSolarize:0,beaconScale:8,beaconBloomIntensity:45,beaconBloomRadius:0,beaconBloomOpacity:14,beaconDecay:36,beaconAngle:0,beaconAuto:!1,beaconColorMode:"source",beaconSpacing:0,asciiStudio:!1,asciiColorMode:"band",asciiPalette:"acidPop",asciiBandSpread:0,asciiExtractK:5,asciiSat:0,asciiVibrance:0,asciiHue:0,asciiTint:"#ff2da0",asciiTintAmt:0,asciiBlack:0,asciiWhite:100,asciiGamma:1,asciiLvContrast:0,asciiPosterize:0,asciiLvInvert:!1,asciiAnimPreset:"off",asciiAnimSpeed:1,asciiAnimAmp:.5,asciiAnimFreq:3,asciiAnimDir:90,asciiAnimCx:.5,asciiAnimCy:.5,asciiAnimSpatial:1,asciiDrift:0,asciiConfetti:0,asciiConfettiSeed:1,asciiConfettiSize:1,asciiPalWave:["acidPop","candyDots","yvesDots"],asciiPalWaveBlend:.15,asciiGlyphKind:"chars",asciiMixMode:"ramp",asciiShapeCombo:["ring","circle","diamond"],embossDepth:100,embossSweep:63,embossShine:51,embossDetail:1,embossColor:"metal",embossTint:"#c9cdd6",cmykAngle:15,cmykGain:0,lensBulge:40,lensDispersion:30,lensSwirl:0,lensZoom:0,lensdSpread:.6,lensdBias:1,lensdAngle:0,lensdPerspective:.1,lensdCount:35,lensdDispersion:1,lensdDispShift:0,lensdDispColor:.6,lensdFocusCenter:.8,lensdFocusEdges:1,lensdSwirl:.35,lensdNoise:0,lensdNoiseFreq:.25,lensdNoiseOffset:0,lensdBulge:0,lensdCircle:0,lensdGrainMix:0,lensdGrainOverlay:0,lensdImageX:0,lensdImageY:0,lensdScale:1,fgShape:"lines",fgDistShape:"prism",fgSize:.5,fgShadows:.25,fgHighlights:.1,fgAngle:0,fgDistortion:.5,fgShift:0,fgStretch:0,fgBlur:0,fgEdges:.25,fgMargin:0,fgGrainMixer:0,fgGrainOverlay:0,hcColorBack:"#fffaf0",hcC:"#59afc5",hcM:"#d8697c",hcY:"#fad85c",hcK:"#2d2824",hcType:"sharp",hcSize:.2,hcMinDot:0,hcContrast:1.25,hcSoftness:.4,hcGridNoise:.45,hcGainC:.3,hcGainM:0,hcGainY:.2,hcGainK:0,hcFloodC:.15,hcFloodM:0,hcFloodY:0,hcFloodK:0,hcGrainMixer:.15,hcGrainSize:.5,hcGrainOverlay:.1,hcScale:1,orbSize:55,orbX:50,orbY:50,orbRefraction:55,orbChroma:35,orbBg:45,orbRim:60,dissolveScale:45,dissolveX:70,dissolveY:45,dissolveAmount:60,dissolveSpread:55,dissolveGap:45,dissolveDirection:"right",dissolveDetect:35,dissolveSeed:1,crtPalette:"rgb",crtHue:0,crtMask:"dots",crtPitch:30,crtScanlines:30,crtGlow:60,crtCurvature:0,crtVignette:45,crtNoise:30,crtAberration:20,crtIntensity:100,crtPersistence:55,specimenGridSize:35,specimenGap:25,specimenRadius:24,specimenSwatchCount:100,specimenOverlay:"both",specimenDots:0,specimenGridLines:25,specimenConnectors:35,specimenBoxSize:133,specimenBoxWeight:400,specimenSeed:0,smudgeStrength:100,smudgeRadius:18,smudgeColor:0,smudgeReveal:40,smudgeColorA:"#1a0602",smudgeColorB:"#ff9a1e",specimenLabelSize:100,specimenBoxColor:"#b4dc64",specimenBlur:0,specimenManual:!1,specimenBoxes:[],forensicsIntensity:100,forensicsContrast:60,forensicsEdge:45,forensicsNoise:20,forensicsChroma:35,forensicsScanSpeed:15,forensicsRegions:2,forensicsShape:"mixed",forensicsSize:45,forensicsSoftness:12,forensicsSeed:1,forensicsOverlay:55,forensicsAscii:0,forensicsManual:!1,forensicsBoxes:[],glitchCoverage:70,glitchPosition:30,glitchDisplace:55,glitchSplit:60,glitchBlocks:55,glitchSpectrum:70,glitchNoise:20,glitchDesat:85,glitchSeed:3,dmBlock:22,dmDisplace:65,dmScatter:22,dmSmear:45,dmSplit:45,dmGrain:30,dmDuotone:90,dmPalette:["#100a1e","#7a2ea8","#ff6a3d","#ffe9c7"],dmSeed:4,dmIntensity:100,ukPalette:"sunsetMountain",ukColorSteps:6,ukInkStrength:60,ukEdgeThickness:45,ukGradient:55,ukPaperGrain:20,ukHalftone:35,ukInkBleed:40,ukPrintOffset:30,ukTextureScale:31,moltenPalette:"gold",moltenFlow:55,moltenViscosity:45,moltenDrip:45,moltenSheen:70,moltenRelief:55,moltenHeat:55,moltenGrain:40,moltenContrast:55,moltenLight:135,moltenColorA:"#160a06",moltenColorB:"#fff2c8",vitrinePanel:45,vitrineSeam:55,vitrineRefract:50,vitrineFlow:55,vitrineViscosity:40,vitrineSheen:60,vitrineLight:135,starburstCenterX:50,starburstCenterY:50,starburstLength:62,starburstCore:22,starburstStreaks:55,starburstSpin:50,starburstVignette:42,starburstChroma:0,warpbloomCenterX:50,warpbloomCenterY:50,warpbloomStrength:58,warpbloomFocus:28,warpbloomBloom:45,warpbloomTwist:0,datumFragment:55,datumBlockScale:45,datumBoxCount:45,datumLineAlpha:65,datumLabels:60,datumColorMode:"source",lofiBlur:42,lofiGrain:55,lofiBloom:30,lofiSaturation:55,lofiWarmth:50,lofiVignette:48,stitchWeave:55,stitchScreen:45,stitchRegister:35,stitchInk:60,stitchFade:45,stitchGrain:40,stitchVignette:45,latticeResolution:69,latticeThreshold:60,latticeNodeSize:20,latticeWireThickness:15,latticeWireOpacity:70,latticeConnections:"both",latticeColorMode:"source",latticeBloom:50,latticeDimming:40,latticeConfine:55,latticeBlur:0,schematicColorMode:"source",schematicColor:"#7fd4ff",schematicInvertImage:!1,blueprintTheme:"cyanotype",blueprintSensitivity:57,blueprintThickness:0,blueprintSpeckle:55,blueprintGrid:49,topographyTheme:"gold",topographyColor:"#ffb922",topographyElevation:15,topographyDensity:45,topographyFlow:0,prismTheme:"clear",prismFacets:6,prismRefraction:60,prismDispersion:70,marbleTheme:"source",marbleTurbulence:50,marbleViscosity:40,marbleDetail:60,dreamDensity:100,dreamThreshold:15,dreamSoftness:66,dreamGrain:40,dreamDispersion:14,dreamSwirl:22,dreamGlow:72,dreamColorMode:"source",dreamPalette:"moonlight",lightwindLength:70,lightwindAngle:0,lightwindThreshold:40,lightwindGlow:55,lightwindDecay:35,lightwindWave:25,glassStyle:"liquid",glassRefraction:110,glassReflection:60,glassDispersion:25,glassFrost:0,glassFog:0,glassAngle:0,glassDepth:100,glassSplay:100,glassReedWave:0,shapesKind:"square",shapesMods:[],shapesColorMode:"mono",shapesJitter:30,shapesThreshold:50,shapesPosterize:4,shapesHSpacing:100,shapesVSpacing:100,discoUniformity:80,discoSeed:1,ditherAlgo:"floyd",ditherPalette:"mono",ditherScale:2,ditherStrength:100,ditherContrast:110,ditherThreshold:50,ditherCellSize:8,ditherAngle:0,ditherOffsetX:0,ditherOffsetY:0,ditherChromaMode:"standard",ditherAnimate:!1,ditherAnimDir:"right",ditherShimmer:!1,ditherAnimSpeed:4,ditherCustomPalette:["#000000","#ffffff"],lights:[],lightsEnabled:!1,blendMode:"source-over",overlayColor:"#ff0000",overlayOpacity:0,overlayBlend:"multiply",grayscale:0,saturation:100,hue:0,vibrance:0,gradientMap:"none",gradientMapAmount:100,animated:!1,animSpeed:3e3,animIntensity:60,animRandomness:50,animPreset:"wave",animType:"signature",shimmerDir:"right",depthEnabled:!1,depthParallax:40,depthParallaxSpeed:50,depthFog:0,depthScale:0
  };
  e.s(["POSTFX_DEFAULTS",0, {
    vignette: {
      enabled:!1,intensity:50,color:"#000000",shape:"round",size:50,feather:50,roundness:50,vigX:50,vigY:50
    },scanLines: {
      enabled:!1,intensity:40,spacing:3,thickness:1,color:"#000000"
    },crtCurve: {
      enabled:!1,intensity:30
    },chromatic: {
      enabled:!1,offset:3,angle:0,radial:0,cx:50,cy:50
    },bloom: {
      enabled:!1,intensity:40,threshold:60,blur:50,spread:30,glow:0,tint:"#ffffff",tintAmount:0,vignette:0,vignetteSoftness:50,spotlightX:50,spotlightY:50,spotlightR:100
    },charBloom: {
      enabled:!1,intensity:60
    },charChroma: {
      enabled:!1,offset:3
    },filmGrain: {
      enabled:!1,intensity:30,colour:0
    },glitch: {
      enabled:!1,intensity:20,sliceMax:20,rgb:0
    },rgbSplit: {
      enabled:!1,offset:2
    },pixelate: {
      enabled:!1,size:4
    },halftone: {
      enabled:!1,size:4,shape:"dots",colour:"source"
    },ascii: {
      enabled:!1,size:12,charset:"forensic",color:"source",invert:0
    },reduceNoise: {
      enabled:!1,amount:60,radius:1
    },diffuse: {
      enabled:!1,amount:50,mode:"normal"
    },threshold: {
      enabled:!1,cutoff:50,smoothness:0
    },pinch: {
      enabled:!1,amount:50,radius:100,centerX:50,centerY:50
    },spherize: {
      enabled:!1,amount:50,radius:100,centerX:50,centerY:50
    },twirl: {
      enabled:!1,amount:50,radius:100,centerX:50,centerY:50
    },ripple: {
      enabled:!1,amount:50,wavelength:40
    },zigzag: {
      enabled:!1,amount:50,ridges:7,radius:100,centerX:50,centerY:50
    },polar: {
      enabled:!1,rotation:0,mode:"rect2polar"
    },shear: {
      enabled:!1,amount:50,period:100
    },fragment: {
      enabled:!1,offset:4,copies:4
    },filmDust: {
      enabled:!1,density:20
    },noise: {
      enabled:!1,amount:40,size:2,colour:0
    },sharpen: {
      enabled:!1,amount:40
    },advBlur: {
      enabled:!1,type:"gaussian",amount:35,angle:0,focus:50,progAngle:0,progNear:0,progFar:60,dofMode:"radial",spread:100,anchorX:50,anchorY:50
    }
  },"RECIPE_DEFAULTS",0,o,"RECIPE_KEYS",0,i,"createDefaultState",0,function() {
    return {
      ...t.SHADER_FX_DEFAULTS,mode:null,source:null,sourceW:0,sourceH:0,imageData:null,edgeData:null,depthData:null,depthEnabled:!1,depthParallax:40,depthParallaxSpeed:50,depthFog:0,depthScale:0,fontSize:11,charSet:"@#S08Xx+=-;:. ",coverage:100,edgeEmphasis:0,darkThreshold:30,shadowCut:-1,bgMode:"blur",bgSolidColor:"#000000",bgBlur:8,bgOpacity:100,charOpacity:100,brightness:0,contrast:20,invert:!1,invertImage:!1,levelsInBlack:0,levelsInWhite:255,levelsGamma:1,levelsOutBlack:0,levelsOutWhite:255,levelsChannel:"rgb",curvesRgb:[ {
        x:0,y:0
      }, {
        x:1,y:1
      }],curvesR:[ {
        x:0,y:0
      }, {
        x:1,y:1
      }],curvesG:[ {
        x:0,y:0
      }, {
        x:1,y:1
      }],curvesB:[ {
        x:0,y:0
      }, {
        x:1,y:1
      }],levelsEnabled:!1,curvesEnabled:!1,dotGrid:!1,dotGridIntensity:100,randomChars:!1,mosaicShape:"square",shape3dCellSize:12,shape3dHSpacing:100,shape3dVSpacing:100,shape3dTopShade:135,shape3dLightShade:100,shape3dDarkShade:55,shape3dOutline:0,shape3dFlip:!1,discoUniformity:80,discoSeed:1,lights:[],lightsEnabled:!1,activeLight:-1,playing:!1,recording:!1,blendMode:"source-over",overlayColor:"#ff0000",overlayOpacity:0,overlayBlend:"multiply",grayscale:0,saturation:100,hue:0,vibrance:0,gradientMap:"none",gradientMapAmount:100,renderMode:"characters",ditherAlgo:"floyd",ditherPalette:"mono",ditherScale:2,ditherStrength:100,ditherContrast:110,ditherThreshold:50,ditherCellSize:8,ditherAngle:0,ditherOffsetX:0,ditherOffsetY:0,ditherChromaMode:"standard",ditherAnimate:!1,ditherAnimDir:"right",ditherShimmer:!1,ditherAnimSpeed:4,ditherCustomPalette:["#000000","#ffffff"],stippleShape:"circle",stippleDotSize:170,stippleSizeJitter:30,waveSheen:65,waveGrain:45,waveAngle:30,waveWeave:0,waveChop:50,risoRegOffset:35,risoLevels:6,risoAngle:0,risoChroma:200,formShape:"flower",formPower:60,formScale:100,formRadius:50,formRays:6,formMouse:!0,formSpring:5,formOriginX:50,formOriginY:50,formJitter:0,formSeed:1,htTexture:"dots",htShape:"square",htAngle:15,htContrast:50,htSpread:0,htSharpness:70,htColorMode:"mono",htInk:"#141414",htPaper:"#f4f1e8",ukPalette:"sunsetMountain",ukColorSteps:6,ukInkStrength:60,ukEdgeThickness:45,ukGradient:55,ukPaperGrain:20,ukHalftone:35,ukInkBleed:40,ukPrintOffset:30,ukTextureScale:31,moltenPalette:"gold",moltenFlow:55,moltenViscosity:45,moltenDrip:45,moltenSheen:70,moltenRelief:55,moltenHeat:55,moltenGrain:40,moltenContrast:55,moltenLight:135,moltenColorA:"#160a06",moltenColorB:"#fff2c8",vitrinePanel:45,vitrineSeam:55,vitrineRefract:50,vitrineFlow:55,vitrineViscosity:40,vitrineSheen:60,vitrineLight:135,starburstCenterX:50,starburstCenterY:50,starburstLength:62,starburstCore:22,starburstStreaks:55,starburstSpin:50,starburstVignette:42,starburstChroma:0,warpbloomCenterX:50,warpbloomCenterY:50,warpbloomStrength:58,warpbloomFocus:28,warpbloomBloom:45,warpbloomTwist:0,datumFragment:55,datumBlockScale:45,datumBoxCount:45,datumLineAlpha:65,datumLabels:60,datumColorMode:"source",lofiBlur:42,lofiGrain:55,lofiBloom:30,lofiSaturation:55,lofiWarmth:50,lofiVignette:48,stitchWeave:55,stitchScreen:45,stitchRegister:35,stitchInk:60,stitchFade:45,stitchGrain:40,stitchVignette:45,textEnabled:!1,textContent:"ASCII MAGIC",textFont:"Inter",textSize:8,textWeight:600,textItalic:!1,textColor:"#ffffff",textAlign:"center",textX:.5,textY:.85,textOpacity:100,textTracking:0,textShadow:!0,textShadowType:"realistic",textShadowX:0,textShadowY:8,textShadowBlur:16,textShadowSpread:0,textShadowColor:"#000000",textShadowOpacity:45,textBoxW:0,sourceCredit:null,frostScale:100,frostScatter:45,frostHaze:40,frostMilk:14,frostGrain:18,frostTint:"#ffffff",motionPath:[],motionAmount:35,motionAngle:0,rgbAmount:40,rgbAngle:0,rgbFalloff:0,rgbBalance:50,duoShadow:"#1a1636",duoHighlight:"#f5c542",duoMidpoint:50,duoContrast:100,egThreshold:30,egIntensity:120,egBg:80,egWidth:0,egFalloff:100,posterizeLevels:6,crystalCells:24,crystalJitter:70,crystalOutline:0,crystalSeed:0,mezzoType:"lines",mezzoDensity:40,mezzoContrast:80,mezzoColor:"source",pointCell:15,pointFill:83,pointJitter:60,pointShape:"circle",pointBg:"black",distortAmount:50,distortRadius:100,distortCenterX:50,distortCenterY:50,distortWavelength:40,distortRidges:20,distortPeriod:100,distortPolarMode:"rect2polar",psortDir:"horizontal",psortLow:25,psortHigh:80,psortKey:"brightness",psortOrder:"asc",psortMaxLen:0,oilBrush:6,oilDetail:100,oilLevels:0,lpDensity:1640,lpEdgeBias:100,lpStroke:8,lpSeed:0,cmLevels:5,cmInk:90,cmThreshold:45,cmThickness:1,cmSmooth:40,skScale:2,skTau:100,skPhi:60,skThreshold:52,skShading:54,skPen:!0,wcWash:45,wcWobble:40,wcEdge:55,wcGrain:30,wcPigment:60,chBands:6,chSmooth:50,chLight:135,chShine:60,chTint:"steel",hexSize:16,hexOrient:"pointy",hexGrout:0,hexGroutColor:"black",sgCells:26,sgLead:2,sgSaturation:60,sgGlow:40,sgJitter:70,sgPattern:"shards",sgColorMode:"source",sgPalette:"",agDisparity:40,agFocus:50,agDepthBlur:60,agScheme:"redcyan",drZoom:3,drTwist:20,drSpin:0,drCenterX:50,drCenterY:50,tsFocus:50,tsWidth:28,tsBlur:45,tsAngle:0,tsSat:145,gbAmount:40,rbMode:"zoom",rbAmount:40,rbCenterX:50,rbCenterY:50,tfThickness:40,tfBands:45,tfSwirl:55,tfSheen:80,tfHue:0,trTile:0,trStyle:"arcs",trWeight:30,trTone:0,trColor:"source",ceCell:55,ceHeight:55,ceGap:12,ceLight:55,ceColor:"source",ceRotate:45,cePitch:32,ceZoom:100,ceProject:"iso",ceOffX:50,ceOffY:50,coThreshold:45,coBlur:40,coStyle:"smooth",coOutline:30,coFeather:20,coColor:"#ffffff",coBg:"#111318",coInvertMask:!1,kcSize:30,kcGap:60,kcAspect:15,kcFocus:50,kcRadius:22,kcBorder:25,kcGlyph:74,kcCutoff:26,kcInvert:20,kcGrid:12,kcScatter:20,kcAccent:0,kcAccentA:"#f2ce4a",kcAccentB:"#ff7aa8",kcColor:"tint",kcFont:"geistmono",kcBg:"#080d0f",kcTint:"#4a9e96",kcChars:"classic",kcCharsCustom:"ASCII",ffDensity:6e3,ffLength:46,ffWeight:100,ffSwirl:0,ffColor:"source",enSpacing:20,enWave:71,enRelief:32,enContrast:30,enColor:"ink",gmPalette:"inferno",gmMix:100,gmContrast:30,gmMidpoint:50,gmBands:0,gmStops:"",whGrid:3,whLevels:4,whContrast:43,whGap:13,whPalette:"pop",shFocusX:50,shFocusY:42,shCracks:100,shSpread:30,shSeam:14,scanSpacing:4,scanDarkness:55,scanDrift:15,scanThickness:1,scanBloom:0,scanTint:"#ffffff",hatchScale:3,hatchWeight:1,hatchDarkness:50,hatchAngle:0,hatchInk:"#172044",hatchPaper:"#f2efe7",gridScale:0,gridGlow:60,gridColor:"#69ffeb",gridWarp:35,gridSolve:70,gridConfine:65,ledScale:8,ledGlow:60,ledBg:"#000000",ledBrightness:100,ledColor:"#ff7a18",ledColorMode:"solid",ledType:"round",thermalPalette:"rainbow",thermalSensitivity:50,thermalBleed:35,thermalNoise:20,thermalScale:0,thermalSolarize:0,beaconScale:8,beaconBloomIntensity:45,beaconBloomRadius:0,beaconBloomOpacity:14,beaconDecay:36,beaconAngle:0,beaconAuto:!1,beaconColorMode:"source",beaconSpacing:0,asciiStudio:!1,asciiColorMode:"band",asciiPalette:"acidPop",asciiBandSpread:0,asciiExtractK:5,asciiSat:0,asciiVibrance:0,asciiHue:0,asciiTint:"#ff2da0",asciiTintAmt:0,asciiBlack:0,asciiWhite:100,asciiGamma:1,asciiLvContrast:0,asciiPosterize:0,asciiLvInvert:!1,asciiAnimPreset:"off",asciiAnimSpeed:1,asciiAnimAmp:.5,asciiAnimFreq:3,asciiAnimDir:90,asciiAnimCx:.5,asciiAnimCy:.5,asciiAnimSpatial:1,asciiDrift:0,asciiConfetti:0,asciiConfettiSeed:1,asciiConfettiSize:1,asciiPalWave:["acidPop","candyDots","yvesDots"],asciiPalWaveBlend:.15,asciiGlyphKind:"chars",asciiMixMode:"ramp",asciiShapeCombo:["ring","circle","diamond"],asciiShapeSvgs:[],embossDepth:100,embossSweep:63,embossShine:51,embossDetail:1,embossColor:"metal",embossTint:"#c9cdd6",cmykAngle:15,cmykGain:0,lensBulge:40,lensDispersion:30,lensSwirl:0,lensZoom:0,lensdSpread:.6,lensdBias:1,lensdAngle:0,lensdPerspective:.1,lensdCount:35,lensdDispersion:1,lensdDispShift:0,lensdDispColor:.6,lensdFocusCenter:.8,lensdFocusEdges:1,lensdSwirl:.35,lensdNoise:0,lensdNoiseFreq:.25,lensdNoiseOffset:0,lensdBulge:0,lensdCircle:0,lensdGrainMix:0,lensdGrainOverlay:0,lensdImageX:0,lensdImageY:0,lensdScale:1,fgShape:"lines",fgDistShape:"prism",fgSize:.5,fgShadows:.25,fgHighlights:.1,fgAngle:0,fgDistortion:.5,fgShift:0,fgStretch:0,fgBlur:0,fgEdges:.25,fgMargin:0,fgGrainMixer:0,fgGrainOverlay:0,hcColorBack:"#fffaf0",hcC:"#59afc5",hcM:"#d8697c",hcY:"#fad85c",hcK:"#2d2824",hcType:"sharp",hcSize:.2,hcMinDot:0,hcContrast:1.25,hcSoftness:.4,hcGridNoise:.45,hcGainC:.3,hcGainM:0,hcGainY:.2,hcGainK:0,hcFloodC:.15,hcFloodM:0,hcFloodY:0,hcFloodK:0,hcGrainMixer:.15,hcGrainSize:.5,hcGrainOverlay:.1,hcScale:1,orbSize:55,orbX:50,orbY:50,orbRefraction:55,orbChroma:35,orbBg:45,orbRim:60,dissolveScale:45,dissolveX:70,dissolveY:45,dissolveAmount:60,dissolveSpread:55,dissolveGap:45,dissolveDirection:"right",dissolveDetect:35,dissolveSeed:1,crtPalette:"rgb",crtHue:0,crtMask:"dots",crtPitch:30,crtScanlines:30,crtGlow:60,crtCurvature:0,crtVignette:45,crtNoise:30,crtAberration:20,crtIntensity:100,crtPersistence:55,specimenGridSize:35,specimenGap:25,specimenRadius:24,specimenSwatchCount:100,specimenOverlay:"both",specimenDots:0,specimenGridLines:25,specimenConnectors:35,specimenBoxSize:133,specimenBoxWeight:400,specimenSeed:0,smudgeStrength:100,smudgeRadius:18,smudgeColor:0,smudgeReveal:40,smudgeColorA:"#1a0602",smudgeColorB:"#ff9a1e",specimenLabelSize:100,specimenBoxColor:"#b4dc64",specimenBlur:0,specimenManual:!1,specimenBoxes:[],specimenSelected:-1,forensicsIntensity:100,forensicsContrast:60,forensicsEdge:45,forensicsNoise:20,forensicsChroma:35,forensicsScanSpeed:15,forensicsRegions:2,forensicsShape:"mixed",forensicsSize:45,forensicsSoftness:12,forensicsSeed:1,forensicsOverlay:55,forensicsAscii:0,forensicsManual:!1,forensicsBoxes:[],forensicsSelected:-1,glitchCoverage:70,glitchPosition:30,glitchDisplace:55,glitchSplit:60,glitchBlocks:55,glitchSpectrum:70,glitchNoise:20,glitchDesat:85,glitchSeed:3,dmBlock:22,dmDisplace:65,dmScatter:22,dmSmear:45,dmSplit:45,dmGrain:30,dmDuotone:90,dmPalette:["#100a1e","#7a2ea8","#ff6a3d","#ffe9c7"],dmSeed:4,dmIntensity:100,latticeResolution:69,latticeThreshold:60,latticeNodeSize:20,latticeWireThickness:15,latticeWireOpacity:70,latticeConnections:"both",latticeColorMode:"source",latticeBloom:50,latticeDimming:40,latticeConfine:55,latticeBlur:0,schematicColorMode:"source",schematicColor:"#7fd4ff",schematicInvertImage:!1,blueprintTheme:"cyanotype",blueprintSensitivity:57,blueprintThickness:0,blueprintSpeckle:55,blueprintGrid:49,topographyTheme:"gold",topographyColor:"#ffb922",topographyElevation:15,topographyDensity:45,topographyFlow:0,prismTheme:"clear",prismFacets:6,prismRefraction:60,prismDispersion:70,marbleTheme:"source",marbleTurbulence:50,marbleViscosity:40,marbleDetail:60,dreamDensity:100,dreamThreshold:15,dreamSoftness:66,dreamGrain:40,dreamDispersion:14,dreamSwirl:22,dreamGlow:72,dreamColorMode:"source",dreamPalette:"moonlight",lightwindLength:70,lightwindAngle:0,lightwindThreshold:40,lightwindGlow:55,lightwindDecay:35,lightwindWave:25,glassStyle:"liquid",glassRefraction:110,glassReflection:60,glassDispersion:25,glassFrost:0,glassFog:0,glassAngle:0,glassDepth:100,glassSplay:100,glassReedWave:0,shapesKind:"square",shapesMods:[],shapesColorMode:"mono",shapesJitter:30,shapesThreshold:50,shapesPosterize:4,shapesHSpacing:100,shapesVSpacing:100,shapesCustomShape:null,animated:!1,animSpeed:3e3,animIntensity:60,animRandomness:50,animPreset:"wave",animType:"signature",shimmerDir:"right",animDuration:3,animFPS:15,maskEnabled:!1,maskOverlay:!0,maskInvert:!1,maskTool:"freehand",maskBrushSize:30,maskDrawing:!1,maskStartX:0,maskStartY:0,transforms:[],transformIndex:-1,transformedSource:null,transformedW:0,transformedH:0,originalSourceW:0,originalSourceH:0,postEffects: {
        vignette: {
          enabled:!1,intensity:50,color:"#000000",shape:"round",size:50,feather:50,roundness:50,vigX:50,vigY:50
        },scanLines: {
          enabled:!1,intensity:40,spacing:3,thickness:1,color:"#000000"
        },crtCurve: {
          enabled:!1,intensity:30
        },chromatic: {
          enabled:!1,offset:3,angle:0,radial:0,cx:50,cy:50
        },bloom: {
          enabled:!1,intensity:40,threshold:60,blur:50,spread:30,glow:0,tint:"#ffffff",tintAmount:0,vignette:0,vignetteSoftness:50,spotlightX:50,spotlightY:50,spotlightR:100
        },charBloom: {
          enabled:!1,intensity:60
        },charChroma: {
          enabled:!1,offset:3
        },filmGrain: {
          enabled:!1,intensity:30,colour:0
        },glitch: {
          enabled:!1,intensity:20,sliceMax:20,rgb:0
        },rgbSplit: {
          enabled:!1,offset:2
        },pixelate: {
          enabled:!1,size:4
        },halftone: {
          enabled:!1,size:4,shape:"dots",colour:"source"
        },ascii: {
          enabled:!1,size:12,charset:"forensic",color:"source",invert:0
        },reduceNoise: {
          enabled:!1,amount:60,radius:1
        },diffuse: {
          enabled:!1,amount:50,mode:"normal"
        },threshold: {
          enabled:!1,cutoff:50,smoothness:0
        },pinch: {
          enabled:!1,amount:50,radius:100,centerX:50,centerY:50
        },spherize: {
          enabled:!1,amount:50,radius:100,centerX:50,centerY:50
        },twirl: {
          enabled:!1,amount:50,radius:100,centerX:50,centerY:50
        },ripple: {
          enabled:!1,amount:50,wavelength:40
        },zigzag: {
          enabled:!1,amount:50,ridges:7,radius:100,centerX:50,centerY:50
        },polar: {
          enabled:!1,rotation:0,mode:"rect2polar"
        },shear: {
          enabled:!1,amount:50,period:100
        },fragment: {
          enabled:!1,offset:4,copies:4
        },filmDust: {
          enabled:!1,density:20
        },noise: {
          enabled:!1,amount:40,size:2,colour:0
        },sharpen: {
          enabled:!1,amount:40
        },advBlur: {
          enabled:!1,type:"gaussian",amount:35,angle:0,focus:50,progAngle:0,progNear:0,progFar:60,dofMode:"radial",spread:100,anchorX:50,anchorY:50
        }
      }
    }
  }])
},27776,e=> {
```

### 4.2 ShaderFX Definitions & Defaults (`3y7fu659z3z66.js` mod `85537`)

```js
},85537,e=> {
  "use strict";
  let t=["cyanotype","hexhalftone","paperstock","oilpool","anodized"],o=(e,t,o,r=0,i=1,a=.01)=>( {
    k:e,label:t,def:o,min:r,max:i,step:a
  }),r=()=>( {
    k:"seed",label:"Seed",def:0,min:0,max:999,step:1,seed:!0
  }),i=["Normal","Multiply","Screen","Overlay","Soft Light","Hard Light","Color Dodge","Color Burn","Darken","Lighten","Difference","Exclusion","Luminosity","Color"],a=()=>( {
    k:"blendmode",label:"Blend Mode",def:0,min:0,max:i.length-1,step:1,options:i,blend:!0
  }),l= {
    cyanotype: {
      label:"Cyanotype",glyph:"◩",category:"print",tags:["retro","mono"],blurb:"A sun print: Prussian blue shadows on cream paper, with the brushed edge and soft bleed of the real process.",params:[o("exposure","Sun Time",1,.2,2),o("blue","Prussian Depth",.65),o("age","Yellowing",.5),o("paper","Paper Tooth",.3),o("bleed","Wick",.25),o("brush","Ragged Coat",0),o("rinse","Rinse Streaks",0,0,1,.01),a(),r()]
    },hexhalftone: {
      label:"Honeycomb Screen",glyph:"⬢",category:"print",tags:["retro","geometric"],blurb:"Halftone dots packed on a honeycomb, so the screen reads as hexes instead of rows.",params:[o("size","Dot Size",13,3,40,.5),o("angle","Screen Angle",0,0,60,1),o("color","Photo Colour Ink",0),o("paper","Paper Tone",.45),o("shape","Dot Shape",0,0,1,.01),a()]
    },paperstock: {
      label:"Crumpled Print",glyph:"▢",category:"print",tags:["minimal","organic"],blurb:"The photo printed on crumpled, grainy stock, the creases lit from one side and the ink sunk a shade.",params:[o("intensity","Paper Strength",.8),o("crumple","Crush",.95,0,2),o("crumple_scale","Crease Size",5,1,10,.1),o("flatness","Smoothing",7,1,60,.1),o("displace","Warp",.0016,0,.08,1e-4),o("fiber","Pulp Fibres",.44),o("fiber_scale","Fibre Length",1.7,.5,4),o("light_angle","Lamp Angle",.18),o("light_elev","Lamp Height",.52),o("tear","Torn Edge",0,0,1,.01),a(),r()]
    },oilpool: {
      label:"Petrol Sheen",glyph:"◉",category:"material",tags:["color","organic"],blurb:"A petrol film over the picture, rainbow bands strongest where it lies flat and bright.",params:[o("scale","Scale",1,.3,3),o("bands","Bands",.6),o("strength","Strength",.6),o("islands","Puddle Islands",0,0,1,.01),a(),r()]
    },anodized: {
      label:"Heat Tint",glyph:"◆",category:"material",tags:["color"],blurb:"Anodized titanium: the tones become bronze, violet, blue and gold over brushed metal.",params:[o("shift","Oxide Shift",.18),o("brush","Brushing",.5),o("metal","Metal",.6),o("torch","Torch Rings",0,0,1,.01),a()]
    }
  };
  for(let e of Object.values(l)) {
    if(!e.variants)continue;
    let t=new Set(e.variants.flatMap(e=>Object.keys(e.set)));
    for(let o of e.variants)for(let r of t) {
      if(r in o.set)continue;
      let t=e.params.find(e=>e.k===r);
      t&&(o.set[r]=t.def)
    }
  }
  let s=t.map(e=>( {
    mode:e,...l[e]
  })),n=(e,t)=>`sfx_${e}_${t}`,d=Object.fromEntries(s.flatMap(e=>e.params.map(t=>[n(e.mode,t.k),t.def]))),g=Object.keys(d),c=new Set(t);
  e.s(["BLEND_MODES",0,i,"SHADER_FX",0,l,"SHADER_FX_DEFAULTS",0,d,"SHADER_FX_DIRECTED",0,["cyanotype"],"SHADER_FX_KEYS",0,g,"SHADER_FX_LIST",0,s,"SHADER_FX_MODES",0,t,"isShaderFxMode",0,e=>c.has(e),"sfxKey",0,n])
},11737,e=> {
```

### 4.3 Style Catalog, Categories, Tags & Free/Pro Gate Sets (`3y7fu659z3z66.js` mod `11737` & `42862`)

```js
  "use strict";
  let t;
  var o=e.i(85537);
  let r=["retro","glitch","minimal","dense","color","mono","geometric","organic"],i=[ {
    id:"ascii",label:"ASCII & Text"
  }, {
    id:"pixel",label:"Pixel & Blocks"
  }, {
    id:"print",label:"Print & Paper"
  }, {
    id:"geometric",label:"Geometric"
  }, {
    id:"distort",label:"Distort"
  }, {
    id:"blur",label:"Blur & Focus"
  }, {
    id:"glitch",label:"Glitch & Signal"
  }, {
    id:"light",label:"Light & Color"
  }, {
    id:"glass",label:"Glass"
  }, {
    id:"material",label:"Material & Texture"
  }],a=e=>e.id??e.mode,l=[ {
    mode:"characters",label:"Characters",category:"ascii",tags:["dense","mono","retro"]
  }, {
    mode:"asciiStudio",label:"ASCII Studio",glyph:"◉",category:"ascii",tags:["color","geometric","dense"],isNew:!0
  }, {
    mode:"keycap",label:"Keycap ASCII",glyph:"▣",category:"ascii",tags:["mono","dense","geometric"],isNew:!0
  }, {
    mode:"dither",label:"Dither",glyph:"▚",category:"print",tags:["retro","dense","mono"]
  }, {
    mode:"block-chars",label:"Block",glyph:"▛",category:"ascii",tags:["minimal","mono","geometric"]
  }, {
    mode:"dots",label:"Dots",category:"ascii",tags:["minimal","organic","mono"]
  }, {
    mode:"frostedglass",label:"Frosted Glass",glyph:"▩",category:"glass",tags:["minimal","organic","color"],isNew:!0
  }, {
    mode:"motionblur",label:"Motion Blur",glyph:"⇉",category:"blur",tags:["minimal","organic","mono"],isNew:!0
  }, {
    mode:"mixed",label:"Mixed",category:"ascii",tags:["dense","mono","retro"]
  }, {
    mode:"pixel",label:"Pixel Art",glyph:"◧",category:"pixel",tags:["retro","color","geometric"],isNew:!0
  }, {
    mode:"mosaic",label:"Mosaic",glyph:"▣",category:"pixel",tags:["color","geometric","minimal"]
  }, {
    mode:"lego",label:"LEGO",glyph:"▦",thumbStyle: {
      objectPosition:"center top"
    },category:"pixel",tags:["color","geometric","dense"]
  }, {
    mode:"cross",label:"Cross",category:"geometric",tags:["geometric","mono","dense"]
  }, {
    mode:"diamond",label:"Diamond",category:"geometric",tags:["geometric","mono","minimal"]
  }, {
    mode:"lines",label:"Lines",category:"geometric",tags:["minimal","geometric","mono"]
  }, {
    mode:"diagonal",label:"Diagonal",category:"geometric",tags:["geometric","minimal","mono"]
  }, {
    mode:"braille",label:"Braille",glyph:"⣷⠛⣠",category:"ascii",tags:["dense","mono","minimal"]
  }, {
    mode:"3d",label:"Voxel",category:"pixel",tags:["geometric","dense","color"],isNew:!0
  }, {
    mode:"disco",label:"Disco",glyph:"◈◉◇",category:"light",tags:["glitch","color","dense"],isNew:!0
  }, {
    mode:"stippling",label:"Stippling",glyph:"⣠⠟",category:"print",tags:["organic","mono","minimal"],isNew:!0
  }, {
    mode:"waves",label:"Waves",glyph:"≈",category:"material",tags:["organic","color","minimal"],isNew:!0
  }, {
    mode:"risograph",label:"Risograph",glyph:"▚",category:"print",tags:["retro","color","dense"],isNew:!0
  }, {
    mode:"crt",label:"CRT Screen",glyph:"▓",category:"glitch",tags:["retro","color","mono"],isNew:!0
  }, {
    mode:"specimen",label:"Specimen",glyph:"⊞",category:"geometric",tags:["geometric","color","minimal"],isNew:!0
  }, {
    mode:"smudge",label:"Smudge",glyph:"〰",category:"distort",tags:["organic","color"],isNew:!0
  }, {
    mode:"pinch",label:"Pinch",glyph:"⊙",category:"distort",tags:["geometric","minimal"],isNew:!0
  }, {
    mode:"spherize",label:"Spherize",glyph:"◍",category:"distort",tags:["geometric","minimal"],isNew:!0
  }, {
    mode:"twirl",label:"Twirl",glyph:"◉",category:"distort",tags:["geometric","organic"],isNew:!0
  }, {
    mode:"ripple",label:"ZigZag",glyph:"⌇",category:"distort",tags:["geometric","organic"],isNew:!0
  }, {
    mode:"zigzag",label:"Ripple",glyph:"≈",category:"distort",tags:["geometric","organic"],isNew:!0
  }, {
    mode:"polar",label:"Polar",glyph:"◎",category:"distort",tags:["geometric","minimal"],isNew:!0
  }, {
    mode:"shear",label:"Shear",glyph:"⇔",category:"distort",tags:["geometric","minimal"],isNew:!0
  }, {
    mode:"pixelsort",label:"Pixel Sort",glyph:"▧",category:"glitch",tags:["glitch","color"],isNew:!0
  }, {
    mode:"oilpaint",label:"Oil Paint",glyph:"❋",category:"material",tags:["organic","color"],isNew:!0
  }, {
    mode:"lowpoly",label:"Low Poly",glyph:"◺",category:"geometric",tags:["geometric","minimal"],isNew:!0
  }, {
    mode:"comic",label:"Comic",glyph:"◗",category:"print",tags:["retro","color"],isNew:!0
  }, {
    mode:"sketch",label:"Sketch",glyph:"✎",category:"print",tags:["mono","minimal"],isNew:!0
  }, {
    mode:"watercolor",label:"Watercolor",glyph:"❍",category:"material",tags:["organic","color"],isNew:!0
  }, {
    mode:"chrome",label:"Chrome",glyph:"◐",category:"material",tags:["color","geometric"],isNew:!0
  }, {
    mode:"hexmosaic",label:"Hex Mosaic",glyph:"⬡",category:"pixel",tags:["geometric","color"],isNew:!0
  }, {
    mode:"stainedglass",label:"Tinted Glass",glyph:"◈",category:"glass",tags:["color","geometric"],isNew:!0
  }, {
    mode:"anaglyph",label:"Anaglyph 3D",glyph:"◑",category:"light",tags:["retro","color"],isNew:!0
  }, {
    mode:"droste",label:"Droste",glyph:"⟳",category:"geometric",tags:["geometric","glitch"],isNew:!0
  }, {
    mode:"tiltshift",label:"Tilt-Shift",glyph:"⊙",category:"blur",tags:["minimal","color"],isNew:!0
  }, {
    mode:"gaussianblur",label:"Gaussian Blur",glyph:"◍",category:"blur",tags:["minimal","organic"],isNew:!0
  }, {
    mode:"radialblur",label:"Radial Blur",glyph:"◎",category:"blur",tags:["minimal","organic"],isNew:!0
  }, {
    mode:"thinfilm",label:"Thin-Film",glyph:"◍",category:"material",tags:["color","organic"],isNew:!0
  }, {
    mode:"truchet",label:"Truchet",glyph:"▚",category:"geometric",tags:["geometric","mono"],isNew:!0
  }, {
    mode:"isoextrude",label:"Iso Extrude",glyph:"⬢",category:"geometric",tags:["geometric","retro"],isNew:!0
  }, {
    mode:"flowfield",label:"Flow Field",glyph:"≋",category:"geometric",tags:["organic","mono"],isNew:!0
  }, {
    mode:"engraving",label:"Engraving",glyph:"≣",category:"print",tags:["mono","retro"],isNew:!0
  }, {
    mode:"gradientmap",label:"Gradient Map",glyph:"⬒",category:"light",tags:["color","retro"],isNew:!0
  }, {
    mode:"warhol",label:"Warhol",glyph:"⊞",category:"print",tags:["color","retro"],isNew:!0
  }, {
    mode:"shatter",label:"Shatter",glyph:"❖",category:"glass",tags:["geometric","glitch"],isNew:!0
  }, {
    mode:"lattice",label:"Lattice",glyph:"▦",category:"geometric",tags:["organic","color","geometric"],isNew:!0
  }, {
    mode:"blueprint",label:"Blueprint",glyph:"◫",category:"print",tags:["retro","color","geometric"],isNew:!0
  }, {
    mode:"topography",label:"Topography",glyph:"∿",category:"geometric",tags:["organic","geometric","color"],isNew:!0
  }, {
    mode:"prism",label:"Prism",glyph:"✧",category:"light",tags:["geometric","color","organic"],isNew:!0
  }, {
    mode:"marble",label:"Marble",glyph:"❖",category:"material",tags:["organic","color","dense"],isNew:!0
  }, {
    mode:"dreamdust",label:"Dreamdust",glyph:"✵",category:"light",tags:["organic","color","minimal"],isNew:!0
  }, {
    mode:"forms",label:"Forms",glyph:"✽",category:"geometric",tags:["color","organic","geometric"],isNew:!0
  }, {
    mode:"halftone",label:"Halftone",glyph:"◉",category:"print",tags:["retro","mono","geometric"],isNew:!0
  }, {
    mode:"schematic",label:"Schematic",glyph:"✛",category:"geometric",tags:["geometric","minimal","color"],isNew:!0
  }, {
    mode:"forensics",label:"Forensics",glyph:"⊚",category:"glitch",tags:["mono","color","minimal"],isNew:!0
  }, {
    mode:"glitch",label:"Digital Distortion",glyph:"▒",category:"glitch",tags:["glitch","color","dense"],isNew:!0
  }, {
    mode:"datamosh",label:"Datamosh",glyph:"▞",category:"glitch",tags:["glitch","color","dense"],isNew:!0
  }, {
    mode:"ukiyoe",label:"Woodblock",glyph:"❀",category:"print",tags:["retro","color","organic"],isNew:!0
  }, {
    mode:"molten",label:"Molten Metal",glyph:"◈",category:"material",tags:["organic","color","dense"],isNew:!0
  }, {
    mode:"vitrine",label:"Vitrine",glyph:"▦",category:"glass",tags:["organic","color","geometric"],isNew:!0
  }, {
    mode:"lightwind",label:"Light Wind",glyph:"༄",category:"light",tags:["color","organic","minimal"],isNew:!0
  }, {
    mode:"starburst",label:"Kaleidoscope",glyph:"✺",category:"light",tags:["color","organic","dense"],isNew:!0
  }, {
    mode:"warpbloom",label:"Warpbloom",glyph:"❃",category:"light",tags:["organic","color","minimal"],isNew:!0
  }, {
    mode:"lofi",label:"Lofi",glyph:"▒",category:"glitch",tags:["retro","color","organic"],isNew:!0
  }, {
    mode:"rgbsplit",label:"RGB Split",glyph:"◐",category:"glitch",tags:["glitch","color","retro"],isNew:!0
  }, {
    mode:"duotone",label:"Duotone",glyph:"◑",category:"light",tags:["color","minimal","retro"],isNew:!0
  }, {
    mode:"edgeglow",label:"Edge Glow",glyph:"◇",category:"light",tags:["glitch","color","minimal"],isNew:!0
  }, {
    mode:"posterize",label:"Posterize",glyph:"◱",category:"print",tags:["color","retro","geometric"],isNew:!0
  }, {
    mode:"crystallize",label:"Crystallize",glyph:"◈",category:"material",tags:["geometric","color","organic"],isNew:!0
  }, {
    mode:"mezzotint",label:"Mezzotint",glyph:"▚",category:"print",tags:["retro","mono","dense"],isNew:!0
  }, {
    mode:"pointillize",label:"Pointillize",glyph:"⣿",category:"print",tags:["color","retro","dense"],isNew:!0
  }, {
    mode:"scanline",label:"Scanline",glyph:"☰",category:"glitch",tags:["retro","glitch","mono"],isNew:!0
  }, {
    mode:"crosshatch",label:"Crosshatch",glyph:"✕",category:"print",tags:["mono","geometric","minimal"],isNew:!0
  }, {
    mode:"neongrid",label:"Neon Grid",glyph:"▦",category:"geometric",tags:["color","geometric","dense"],isNew:!0
  }, {
    mode:"ledmatrix",label:"LED Matrix",glyph:"⣿",category:"pixel",tags:["retro","geometric","dense"],isNew:!0
  }, {
    mode:"thermal",label:"Thermal",glyph:"◉",category:"glitch",tags:["color","glitch","dense"],isNew:!0
  }, {
    mode:"beacon",label:"Beacon",glyph:"✦",category:"glitch",tags:["color","dense","geometric"],isNew:!0
  }, {
    mode:"emboss",label:"Emboss",glyph:"◪",category:"material",tags:["mono","geometric","minimal"],isNew:!0
  }, {
    mode:"halftonecmyk",label:"CMYK Drops",glyph:"⣿",category:"print",tags:["color","retro","dense"],isNew:!0,set: {
      hcType:"ink",hcSize:.88,hcGridNoise:.5,hcSoftness:0,hcContrast:1.15,hcGainC:1,hcGainM:.44,hcGainY:-1,hcGainK:0,hcFloodC:.15,hcGrainMixer:.05,hcGrainSize:.01,hcGrainOverlay:.25,hcColorBack:"#eeefd7",hcC:"#00b2ff",hcM:"#fc4f4f",hcY:"#ffd900",hcK:"#231f20"
    }
  }, {
    mode:"lens",label:"Aberration",glyph:"◉",category:"light",tags:["color","organic","glitch"],isNew:!0
  }, {
    mode:"glassorb",label:"Glass Orb",glyph:"⬤",category:"glass",tags:["color","organic","minimal"],isNew:!0
  }, {
    mode:"flutedglass",label:"Fluted Glass",glyph:"⦀",category:"glass",tags:["color","organic","minimal"],isNew:!0
  }],s=(e,t,o,r,i=20,a=45,l)=>( {
    mode:"liquidglass",id:`glass-${e}`,label:t,glyph:o,category:"glass",tags:r,isNew:!0,set: {
      glassStyle:e,glassFrost:i,fontSize:a,...l
    }
  }),n=[s("cross","Cross Reeded","▦",["geometric","dense"]),s("hammered","Hammered","▨",["organic","dense"]),s("diamond","Diamond Glass","◆",["geometric","color"]),s("hexagon","Hexagon","⬡",["geometric","minimal"]),s("ripple","Ripple","◎",["organic","minimal"]),s("crackle","Ice Crackle","❄",["organic","dense"]),s("chevron","Chevron Prism","∧",["geometric","color"],0,75, {
    glassRefraction:55,glassDispersion:10
  }),s("seedy","Seedy Bubbles","⁙",["organic","minimal"]),s("pixel","Glass Pixel","▩",["geometric","retro"]),s("jello","Jello","◍",["organic","color"],18,58, {
    glassRefraction:130,glassDispersion:50,glassDepth:100,glassSplay:100
  })],d=o.SHADER_FX_LIST.flatMap(e=>e.variants?e.variants.map(t=>( {
    mode:e.mode,id:`${e.mode}-${t.id}`,label:t.label,glyph:t.glyph,category:e.category,tags:t.tags,isNew:!0,set:Object.fromEntries(Object.entries(t.set).map(([t,r])=>[(0,o.sfxKey)(e.mode,t),r]))
  })):[ {
    mode:e.mode,label:e.label,glyph:e.glyph,category:e.category,tags:e.tags,isNew:!0
  }]),g=[...l,...n,...d],c=(t=new Set,g.filter(e=>!t.has(e.mode)&&(t.add(e.mode),!0)).map(e=>"liquidglass"===e.mode? {
    ...e,label:"Glass",id:void 0
  }
  :e)),m=["cyanotype","anodized","oilpool","hexhalftone","paperstock","blueprint"],p=m.map(e=>g.find(t=>a(t)===e)).filter(e=>!!e),h=new Set(p.map(a)),y=p[0]??null,b=p.slice(1),f=r.filter(e=>l.some(t=>t.tags.includes(e)));
  e.s(["ACTIVE_TAGS",0,f,"BROWSE_TILES",0,g,"FEATURED_TILE",0,y,"GLASS_VARIANT_TILES",0,n,"NEW_DROP_KEYS",0,h,"NEW_DROP_REST",0,b,"NEW_DROP_TILES",0,p,"NEW_THIS_WEEK",0,m,"PICKER_TILES",0,c,"SHADER_FX_TILES",0,d,"STYLE_CATEGORIES",0,i,"STYLE_TILES",0,l,"TAG_VOCAB",0,r,"findTile",0,(e,t)=>t&&g.find(o=>o.mode===e&&o.set===t)||g.find(t=>t.mode===e)||l.find(t=>t.mode===e)||null,"groupTilesByCategory",0,e=>i.map(t=>( {
    ...t,tiles:e.filter(e=>e.category===t.id)
  })).filter(e=>e.tiles.length>0),"tileKey",0,a])
},42862,e=> {
  "use strict";
  var t=e.i(71645),o=e.i(3248),r=e.i(7471),i=e.i(46588),a=e.i(3849),l=e.i(91837),s=e.i(74121);
  let n=new Set(["characters","mixed","block-chars","dots","braille","dither","pixel","mosaic","lego","3d","cross","diamond","lines","diagonal","disco"]),d=new Set(["vignette","scanLines","crtCurve","chromatic","rgbSplit","glitch","filmGrain","filmDust","noise","bloom","charBloom","charChroma","pixelate","halftone","sharpen","advBlur"]),g=e=>!d.has(e),c=e=>g(e)&&!w(),m=new Set([]),p=e=>!n.has(e)&&!m.has(e)&&!v(),h=()=>(0,o.isEntitledPro)();
  function y(e) {
    let t=(0,o.subscribeCredits)(e),r=(0,l.subscribeAuth)(e);
    return()=> {
      t(),r()
    }
  }
  let b=()=>!1;
  function f() {
```

### 4.4 Style Thumbnail & Preview Parameter Mapping (`20r9p3u7sd2s-.js` mod `66613`)

```js
      bg:189
    },polar: {
      bg:146
    },zigzag: {
      bg:90
    },ripple: {
      bg:70
    },twirl: {
      bg:125
    },spherize: {
      bg:143
    },pinch: {
      bg:153
    },flowfield: {
      bg:131
    },isoextrude: {
      bg:151
    },warhol: {
      bg:98
    },droste: {
      bg:92
    },lowpoly: {
      photo:61
    },pointillize: {
      bg:101
    },mezzotint: {
      photo:7
    },engraving: {
      photo:68
    },sketch: {
      bg:128
    },asciiStudio: {
      bg:93
    },waves: {
      bg:169
    },edgeglow: {
      bg:156
    },glassorb: {
      bg:86
    },forensics: {
      bg:99
    },lightwind: {
      bg:173
    },crosshatch: {
      bg:171
    },motionblur: {
      bg:112
    },pixel: {
      bg:172
    },"3d": {
      bg:158
    },ledmatrix: {
      photo:74
    },beacon: {
      bg:119
    },emboss: {
      bg:157
    },halftonecmyk: {
      bg:147
    },lens: {
      bg:38
    },shapes: {
      photo:2
    },flutedglass: {
      photo:84
    },stippling: {
      bg:148
    },risograph: {
      bg:134
    },halftone: {
      photo:91
    },ukiyoe: {
      photo:102
    },posterize: {
      bg:74
    },specimen: {
      photo:2
    },topography: {
      bg:157
    },forms: {
      bg:8
    },schematic: {
      bg:16
    },neongrid: {
      bg:114
    },smudge: {
      bg:179
    },stainedglass: {
      bg:11
    },shatter: {
      bg:53
    },vitrine: {
      bg:151
    },crt: {
      photo:35
    },glitch: {
      bg:119
    },datamosh: {
      photo:81
    },lofi: {
      bg:72
    },rgbsplit: {
      bg:85
    },scanline: {
      photo:31
    },prism: {
      photo:92
    },dreamdust: {
      photo:90
    },starburst: {
      bg:149
    },warpbloom: {
      bg:49
    },duotone: {
      bg:79
    },frostedglass: {
      bg:155
    },marble: {
      photo:43
    },"glass-fluted": {
      photo:84
    },"glass-fluted-waves": {
      photo:84
    },"glass-fluted-fold": {
      photo:69
    },"glass-fluted-abstract": {
      bg:49
    },"glass-cross": {
      bg:142
    },"glass-hammered": {
      photo:37
    },"glass-diamond": {
      bg:120
    },"glass-hexagon": {
      bg:84
    },"glass-ripple": {
      photo:71
    },"glass-crackle": {
      bg:145
    },"glass-chevron": {
      bg:163
    },"glass-seedy": {
      photo:15
    },"glass-pixel": {
      bg:150
    },"glass-jello": {
      bg:49
    },cyanotype: {
      photo:167
    },hexhalftone: {
      photo:104
    },paperstock: {
      photo:120
    },oilpool: {
      photo:175
    },anodized: {
      photo:57
    }
  },s= {
    halftone:6,forms:4,specimen:18,stippling:3,asciiStudio:8,lego:14,mosaic:14,pixel:12,braille:7,mixed:8,diagonal:8,"glass-ripple":79,"glass-crackle":78,"glass-chevron":80,"glass-seedy":79
  },r= {
    stippling: {
      stippleDotSize:300,stippleSizeJitter:0
    },pointillize: {
      pointCell:8,pointJitter:41,pointFill:87,pointBg:"black"
    },hexmosaic: {
      hexSize:5
    },crystallize: {
      crystalCells:4
    },stainedglass: {
      sgCells:9,sgLead:1
    },"3d": {
      shape3dCellSize:6
    },dither: {
      ditherScale:2
    },gaussianblur: {
      gbAmount:22
    },asciiStudio: {
      bgMode:"solid"
    },keycap: {
      kcSize:60,kcFocus:0,kcCutoff:30,contrast:30,kcColor:"source"
    },flutedglass: {
      fgDistortion:1,fgSize:.72,fgEdges:.45,fgShadows:.35
    },truchet: {
      trTile:0,trStyle:"arcs",trWeight:30,trTone:0,trColor:"source"
    },sketch: {
      skScale:3
    },forms: {
      brightness:25
    },braille: {
      brightness:25
    },mixed: {
      brightness:35
    },ukiyoe: {
      overlayColor:"#d8b46a",overlayOpacity:38,overlayBlend:"soft-light",grayscale:28,brightness:64
    },beacon: {
      beaconScale:1,beaconSpacing:4
    },crt: {
      crtPitch:8
    },dreamdust: {
      dreamDensity:100,dreamThreshold:10,dreamSoftness:46,dreamGlow:85,dreamGrain:55
    },shatter: {
      brightness:-6,contrast:53
    },smudge: {
      smudgeStrength:120,smudgeRadius:30,smudgeDemo:!0
    },"glass-chevron": {
      glassRefraction:110,glassDispersion:20
    }
  },a= {
    posterize:"center 22%",prism:"center 24%",flowfield:"center top",forms:"center top",flutedglass:"center top","glass-fluted":"center top","glass-fluted-waves":"center top",scanline:"center top",oilpaint:"center top",tiltshift:"center top",warhol:"center top","glass-diamond":"center top",blueprint:"center 25%",gradientmap:"center 25%",mosaic:"center 25%",keycap:"center 42%"
  };
  e.s(["STYLE_THUMB",0,o,"styleThumbSrc",0,function(e,s=!1) {
    let r,a=o[e];
    if(!a)return null;
    if("bg"in a)r=s?`${i}image-${a.bg}.jpg`:`${i}thumbs/image-${a.bg}.jpg`;
    else if("demo"in a)r=`https://cdn.backgrounds.supply/demos/thumbs/demo-v${a.demo}.webp`;
    else {
      let e=t.PHOTO_IDS[a.photo-1];
      if(!e)return null;
      r=s?(0,t.photoSrc)(e):(0,t.photoThumb)(e)
    }
    return r.startsWith("http")?r+(r.includes("?")?"&":"?")+"xo=2":r
  },"thumbFontSize",0,function(e) {
    return s[e]
  },"thumbObjectPos",0,function(e) {
    return a[e]
  },"thumbParams",0,function(e) {
    return r[e]
  }])
}]);
```

### 4.5 Effect Groups (`1hwea3i434ov2.js` mod `1731`)

```js
},1731,30247,e=> {
  "use strict";
  var t=e.i(85537);
  let i=e.i(11737).BROWSE_TILES,l=["dither","stippling","liquidglass","schematic","waves","risograph","crt","specimen","lattice","keycap","blueprint","topography","prism","marble","dreamdust","lightwind","forms","halftone","forensics","glitch","datamosh","ukiyoe","molten","vitrine","starburst","warpbloom","lofi","retrostitch","rgbsplit","duotone","frostedglass","motionblur","rgbsplit","edgeglow","posterize","scanline","crosshatch","neongrid","ledmatrix","thermal","beacon","emboss","halftonecmyk","lens","flutedglass","shapes","glassorb","smudge","crystallize","mezzotint","pointillize","pinch","spherize","twirl","ripple","zigzag","polar","shear","pixelsort","oilpaint","lowpoly","comic","sketch","watercolor","chrome","hexmosaic","stainedglass","anaglyph","droste","tiltshift","thinfilm","truchet","isoextrude","cutout","flowfield","engraving","gradientmap","warhol","shatter","gaussianblur","radialblur",...t.SHADER_FX_MODES],r=[ {
    id:"characters",label:"Characters",modes: {
      except:["dither","neon","crt","specimen","lattice","keycap","blueprint","topography","prism","marble","dreamdust","lightwind","forensics","glitch","datamosh","liquidglass","ukiyoe","molten","vitrine","starburst","warpbloom","lofi","retrostitch","rgbsplit","duotone","frostedglass","motionblur","rgbsplit","edgeglow","posterize","scanline","crosshatch","neongrid","ledmatrix","thermal","beacon","emboss","halftonecmyk","lens","flutedglass","shapes","glassorb","waves","risograph","halftone","forms","smudge","crystallize","mezzotint","pointillize","pinch","spherize","twirl","ripple","zigzag","polar","shear","pixelsort","oilpaint","lowpoly","comic","sketch","watercolor","chrome","hexmosaic","stainedglass","anaglyph","droste","tiltshift","thinfilm","truchet","isoextrude","cutout","asciiStudio","flowfield","engraving","gradientmap","warhol","shatter","gaussianblur","radialblur",...t.SHADER_FX_MODES]
    },tier:"style"
  }, {
    id:"asciiStudio",label:"ASCII Studio",modes:["asciiStudio"],tier:"style"
  }, {
    id:"dither",label:"Dither Engine",modes:["dither"],tier:"style"
  }, {
    id:"liquidglass",label:"Glass Texture",modes:["liquidglass"],tier:"style"
  }, {
    id:"waves",label:"Waves",modes:["waves"],tier:"style"
  }, {
    id:"risograph",label:"Risograph",modes:["risograph"],tier:"style"
  }, {
    id:"crt",label:"CRT Screen",modes:["crt"],tier:"style"
  }, {
    id:"specimen",label:"Specimen",modes:["specimen"],tier:"style"
  }, {
    id:"smudge",label:"Smudge",modes:["smudge"],tier:"style"
  }, {
    id:"lattice",label:"Lattice",modes:["lattice"],tier:"style"
  }, {
    id:"keycap",label:"Keycap ASCII",modes:["keycap"],tier:"style"
  }, {
    id:"blueprint",label:"Blueprint",modes:["blueprint"],tier:"style"
  }, {
    id:"topography",label:"Topography",modes:["topography"],tier:"style"
  }, {
    id:"prism",label:"Prism",modes:["prism"],tier:"style"
  }, {
    id:"marble",label:"Marble",modes:["marble"],tier:"style"
  }, {
    id:"dreamdust",label:"Dreamdust",modes:["dreamdust"],tier:"style"
  }, {
    id:"lightwind",label:"Light Wind",modes:["lightwind"],tier:"style"
  }, {
    id:"forms",label:"Forms",modes:["forms"],tier:"style"
  }, {
    id:"halftone",label:"Halftone",modes:["halftone"],tier:"style"
  }, {
    id:"forensics",label:"Forensics",modes:["forensics"],tier:"style"
  }, {
    id:"glitch",label:"Digital Distortion",modes:["glitch"],tier:"style"
  }, {
    id:"datamosh",label:"Datamosh",modes:["datamosh"],tier:"style"
  }, {
    id:"ukiyoe",label:"Woodblock Print",modes:["ukiyoe"],tier:"style"
  }, {
    id:"molten",label:"Molten Metal",modes:["molten"],tier:"style"
  }, {
    id:"vitrine",label:"Vitrine",modes:["vitrine"],tier:"style"
  }, {
    id:"starburst",label:"Kaleidoscope",modes:["starburst"],tier:"style"
  }, {
    id:"warpbloom",label:"Warpbloom",modes:["warpbloom"],tier:"style"
  }, {
    id:"lofi",label:"Lofi",modes:["lofi"],tier:"style"
  }, {
    id:"retrostitch",label:"Retro Stitch",modes:["retrostitch"],tier:"style"
  }, {
    id:"text",label:"Text",modes: {
      except:[]
    },tier:"image"
  }, {
    id:"frostedglass",label:"Frosted Glass",modes:["frostedglass"],tier:"style"
  }, {
    id:"motionblur",label:"Motion Blur",modes:["motionblur"],tier:"style"
  }, {
    id:"rgbsplit",label:"RGB Split",modes:["rgbsplit"],tier:"style"
  }, {
    id:"duotone",label:"Duotone",modes:["duotone"],tier:"style"
  }, {
    id:"edgeglow",label:"Edge Glow",modes:["edgeglow"],tier:"style"
  }, {
    id:"posterize",label:"Posterize",modes:["posterize"],tier:"style"
  }, {
    id:"crystallize",label:"Crystallize",modes:["crystallize"],tier:"style"
  }, {
    id:"mezzotint",label:"Mezzotint",modes:["mezzotint"],tier:"style"
  }, {
    id:"pointillize",label:"Pointillize",modes:["pointillize"],tier:"style"
  }, {
    id:"distort",label:"Distort",modes:["pinch","spherize","twirl","ripple","zigzag","polar","shear"],tier:"style"
  }, {
    id:"pixelsort",label:"Pixel Sort",modes:["pixelsort"],tier:"style"
  }, {
    id:"oilpaint",label:"Oil Paint",modes:["oilpaint"],tier:"style"
  }, {
    id:"lowpoly",label:"Low Poly",modes:["lowpoly"],tier:"style"
  }, {
    id:"comic",label:"Comic",modes:["comic"],tier:"style"
  }, {
    id:"sketch",label:"Sketch",modes:["sketch"],tier:"style"
  }, {
    id:"watercolor",label:"Watercolor",modes:["watercolor"],tier:"style"
  }, {
    id:"chrome",label:"Chrome",modes:["chrome"],tier:"style"
  }, {
    id:"hexmosaic",label:"Hex Mosaic",modes:["hexmosaic"],tier:"style"
  }, {
    id:"stainedglass",label:"Tinted Glass",modes:["stainedglass"],tier:"style"
  }, {
    id:"anaglyph",label:"Anaglyph 3D",modes:["anaglyph"],tier:"style"
  }, {
    id:"droste",label:"Droste",modes:["droste"],tier:"style"
  }, {
    id:"tiltshift",label:"Tilt-Shift",modes:["tiltshift"],tier:"style"
  }, {
    id:"gaussianblur",label:"Gaussian Blur",modes:["gaussianblur"],tier:"style"
  }, {
    id:"radialblur",label:"Radial Blur",modes:["radialblur"],tier:"style"
  }, {
    id:"thinfilm",label:"Thin-Film",modes:["thinfilm"],tier:"style"
  }, {
    id:"truchet",label:"Truchet",modes:["truchet"],tier:"style"
  }, {
    id:"isoextrude",label:"Iso Extrude",modes:["isoextrude"],tier:"style"
  }, {
    id:"flowfield",label:"Flow Field",modes:["flowfield"],tier:"style"
  }, {
    id:"engraving",label:"Engraving",modes:["engraving"],tier:"style"
  }, {
    id:"gradientmap",label:"Gradient Map",modes:["gradientmap"],tier:"style"
  }, {
    id:"warhol",label:"Warhol",modes:["warhol"],tier:"style"
  }, {
    id:"shatter",label:"Shatter",modes:["shatter"],tier:"style"
  }, {
    id:"scanline",label:"Scanline",modes:["scanline"],tier:"style"
  }, {
    id:"crosshatch",label:"Crosshatch",modes:["crosshatch"],tier:"style"
  }, {
    id:"neongrid",label:"Neon Grid",modes:["neongrid"],tier:"style"
  }, {
    id:"ledmatrix",label:"LED Matrix",modes:["ledmatrix"],tier:"style"
  }, {
    id:"thermal",label:"Thermal",modes:["thermal"],tier:"style"
  }, {
    id:"beacon",label:"Beacon",modes:["beacon"],tier:"style"
  }, {
    id:"emboss",label:"Emboss",modes:["emboss"],tier:"style"
  }, {
    id:"halftonecmyk",label:"CMYK Dots",modes:["halftonecmyk"],tier:"style"
  }, {
    id:"lens",label:"Aberration",modes:["lens"],tier:"style"
  }, {
    id:"flutedglass",label:"Fluted Glass",modes:["flutedglass"],tier:"style"
  }, {
    id:"shapes",label:"Shapes",modes:["shapes"],tier:"style"
  }, {
    id:"glassorb",label:"Glass Orb",modes:["glassorb"],tier:"style"
  }, {
    id:"shaderfx",label:"Effect",modes:[...t.SHADER_FX_MODES],tier:"style"
  }, {
    id:"depth",label:"Depth",modes:["characters","mixed","block-chars","dots","pixel","lego","mosaic","cross","diamond","lines","diagonal","braille"],tier:"style"
  }, {
    id:"intensity",label:"Intensity",modes: {
      except:["dither"]
    },tier:"style"
  }, {
    id:"animation",label:"Animation",modes: {
      except:[]
    },tier:"style"
  }, {
    id:"lights",label:"Lights",modes: {
      except:l
    },tier:"style"
  }, {
    id:"color",label:"Color",modes:"all",tier:"image"
  }, {
    id:"postfx",label:"Post FX",modes:"all",tier:"image"
  }, {
    id:"mask",label:"Mask",modes:"all",tier:"image"
  }];
  r.filter(e=>"image"===e.tier),e.s(["EFFECT_GROUPS",0,r,"STYLES",0,i,"groupsForMode",0,function(e) {
    return r.filter(t=> {
      var i;
      return i=t.modes,"all"===i||(Array.isArray(i)?i.includes(e):!i.except.includes(e))
    })
  }],1731);
```

### 4.6 PostFX Effect Catalog (`1e9ankkwjbloq.js` mod `4912`)

```js
      prop:"sliceMax",label:"Slice Size",min:2,max:80
    }, {
      prop:"rgb",label:"RGB Split",min:0,max:100
    }]
  }, {
    key:"rgbSplit",label:"RGB Split",controls:[ {
      prop:"offset",label:"Offset",min:1,max:20
    }]
  }, {
    key:"pixelate",label:"Pixelate",controls:[ {
      prop:"size",label:"Size",min:2,max:30
    }]
  }, {
    key:"halftone",label:"Halftone",controls:[ {
      prop:"size",label:"Size",min:2,max:20
    }, {
      prop:"shape",label:"Shape",kind:"select",options:[ {
        value:"dots",label:"Dots"
      }, {
        value:"squares",label:"Squares"
      }, {
        value:"lines",label:"Lines"
      }]
    }, {
      prop:"colour",label:"Colour",kind:"select",options:[ {
        value:"source",label:"From image"
      }, {
        value:"mono",label:"Mono"
      }]
    }]
  }, {
    key:"ascii",label:"ASCII",controls:[ {
      prop:"charset",label:"Character Set",kind:"select",options:[ {
        value:"forensic",label:"Forensic (bitmap)"
      }, {
        value:"standard",label:"Standard"
      }, {
        value:"blocks",label:"Blocks"
      }, {
        value:"dots",label:"Dots"
      }, {
        value:"minimal",label:"Minimal"
      }, {
        value:"binary",label:"Binary"
      }]
    }, {
      prop:"size",label:"Size",min:4,max:64
    }, {
      prop:"color",label:"Colour",kind:"select",options:[ {
        value:"source",label:"Source"
      }, {
        value:"green",label:"Terminal Green"
      }, {
        value:"amber",label:"Amber"
      }, {
        value:"white",label:"White"
      }]
    }, {
      prop:"invert",label:"Invert",kind:"select",options:[ {
        value:0,label:"Off"
      }, {
        value:1,label:"On"
      }]
    }]
  }, {
    key:"diffuse",label:"Diffuse",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"mode",label:"Mode",kind:"select",options:[ {
        value:"normal",label:"Normal"
      }, {
        value:"lighten",label:"Lighten Only"
      }, {
        value:"darken",label:"Darken Only"
      }]
    }]
  }, {
    key:"threshold",label:"Threshold",controls:[ {
      prop:"cutoff",label:"Cutoff",min:0,max:100
    }, {
      prop:"smoothness",label:"Smoothness",min:0,max:100
    }]
  }, {
    key:"reduceNoise",label:"Reduce Noise",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"radius",label:"Radius",kind:"select",options:[ {
        value:1,label:"3 × 3"
      }, {
        value:2,label:"5 × 5"
      }]
    }]
  }, {
    key:"pinch",label:"Pinch",controls:[ {
      prop:"amount",label:"Amount",min:-150,max:150
    }, {
      prop:"radius",label:"Radius",min:10,max:150
    }, {
      prop:"centerX",label:"Center X",min:0,max:100
    }, {
      prop:"centerY",label:"Center Y",min:0,max:100
    }]
  }, {
    key:"spherize",label:"Spherize",controls:[ {
      prop:"amount",label:"Amount",min:-150,max:150
    }, {
      prop:"radius",label:"Radius",min:10,max:150
    }, {
      prop:"centerX",label:"Center X",min:0,max:100
    }, {
      prop:"centerY",label:"Center Y",min:0,max:100
    }]
  }, {
    key:"twirl",label:"Twirl",controls:[ {
      prop:"amount",label:"Amount",min:-300,max:300
    }, {
      prop:"radius",label:"Radius",min:10,max:150
    }, {
      prop:"centerX",label:"Center X",min:0,max:100
    }, {
      prop:"centerY",label:"Center Y",min:0,max:100
    }]
  }, {
    key:"ripple",label:"ZigZag",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"wavelength",label:"Wavelength",min:5,max:100
    }]
  }, {
    key:"zigzag",label:"Ripple",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"ridges",label:"Ridges",min:1,max:20
    }, {
      prop:"radius",label:"Radius",min:10,max:150
    }, {
      prop:"centerX",label:"Center X",min:0,max:100
    }, {
      prop:"centerY",label:"Center Y",min:0,max:100
    }]
  }, {
    key:"polar",label:"Polar",controls:[ {
      prop:"mode",label:"Mode",kind:"select",options:[ {
        value:"rect2polar",label:"Rect → Polar"
      }, {
        value:"polar2rect",label:"Polar → Rect"
      }]
    }, {
      prop:"rotation",label:"Rotation",min:0,max:100
    }]
  }, {
    key:"shear",label:"Shear",controls:[ {
      prop:"amount",label:"Amount",min:-100,max:100
    }, {
      prop:"period",label:"Period",min:25,max:300
    }]
  }, {
    key:"fragment",label:"Fragment",controls:[ {
      prop:"offset",label:"Offset",min:1,max:40
    }, {
      prop:"copies",label:"Copies",min:2,max:8
    }]
  }, {
    key:"filmDust",label:"Film Dust",controls:[ {
      prop:"density",label:"Density",min:0,max:100
    }]
  }, {
    key:"noise",label:"Noise",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"size",label:"Size",min:1,max:10
    }, {
      prop:"colour",label:"Colour",min:0,max:100
    }]
  }, {
    key:"sharpen",label:"Sharpen",controls:[ {
      prop:"amount",label:"Amount",min:0,max:100
    }]
  }, {
    key:"advBlur",label:"Blur",controls:[ {
      prop:"type",label:"Type",kind:"select",options:[ {
        value:"gaussian",label:"Gaussian"
      }, {
        value:"zoom",label:"Zoom"
      }, {
        value:"progressive",label:"Progressive"
      }]
    }, {
      prop:"amount",label:"Amount",min:0,max:100
    }, {
      prop:"focus",label:"Focus (Zoom)",min:0,max:100
    }, {
      prop:"progNear",label:"Near (Progressive)",min:0,max:100
    }, {
      prop:"progFar",label:"Far (Progressive)",min:0,max:100
    }, {
      prop:"progAngle",label:"Angle (Progressive)",min:0,max:360
    }]
  }],a=Object.fromEntries(t.map(e=>[e.key,e.controls]));
  e.s(["POSTFX_CONTROLS",0,a,"POSTFX_EFFECTS",0,t])
},11245,e=> {
```

### 4.7 Recipe URL & PNG Chunk Serialization

- **Format**: `recipe:v1:<base64(JSON)>` containing `v: 1` plus only keys in `RECIPE_KEYS` that differ from `RECIPE_DEFAULTS`, plus non-default enabled `pfx` entries and `cell`/`filter`/`exposureBias`/`minLuma` overrides.

- **PNG Metadata (`embedRecipeInPng` / `extractRecipeFromPng`)**: Inserts an uncompressed PNG `tEXt` chunk immediately before `IEND` with keyword `"asciimagicRecipe"`, null separator `0x00`, ASCII payload `recipe:v1:...`, and big-endian IEEE 802.3 CRC-32.


## 5. Verbatim Character Sets, Palettes, Dither Matrices & Character Mapping Engine

### 5.1 Character Set Presets (`CHARACTER_SETS`, `13z4m-xf70o-2.js`)

```js
  let sp=[ {
    id:"blueprint",label:"Blueprint Cyan",colors:["#7fd4ff"]
  }, {
    id:"amber",label:"Amber CRT",colors:["#ffb03a"]
  }, {
    id:"phosphor",label:"Green Phosphor",colors:["#5cff9d"]
  }, {
    id:"magenta",label:"Magenta",colors:["#ff5ce1"]
  }, {
    id:"white",label:"White",colors:["#ffffff"]
  }],sg=[ {
    group:"Classic",items:[ {
      id:"standard",label:"Standard",chars:"@#S08Xx+=-;:. "
    }, {
      id:"classic",label:"Classic ASCII",chars:"@%#*+=-:. "
    }, {
      id:"ink",label:"Ink",chars:"@&$%#?*+~:. "
    }, {
      id:"minimal",label:"Minimal",chars:"█▄▀ "
    }, {
      id:"forensic",label:"Forensic",chars:sm.FORENSIC_RAMP
    }]
  }, {
    group:"Blocks",items:[ {
      id:"blocks",label:"Blocks",chars:"█▓▒░ "
    }, {
      id:"bars",label:"Bars",chars:"█▇▆▅▄▃▂▁ "
    }, {
      id:"quadrants",label:"Quadrants",chars:"█▛▙▟▜▚▞▘▝ "
    }, {
      id:"braille",label:"Braille",chars:"⣿⣷⣦⣤⣠⣄⡄⠆⠄⠂ "
    }]
  }, {
    group:"Coded",items:[ {
      id:"numeric",label:"Numeric",chars:"8069453271. "
    }, {
      id:"binary",label:"Binary",chars:"10 "
    }, {
      id:"hacker",label:"Hacker",chars:"@#10Xx*+-. "
    }, {
      id:"alpha",label:"Alpha",chars:"WMBHAXKOQwvcr:. "
    }]
  }, {
    group:"Glyphs",items:[ {
      id:"dots",label:"Dots",chars:"●◕◑◔○∙·. "
    }, {
      id:"geometric",label:"Geometric",chars:"█◆◼▲▼◇△▽·. "
    }, {
      id:"math",label:"Math",chars:"#ΣΔΨΩ×÷+·. "
    }, {
      id:"katakana",label:"Katakana",chars:"ﾊﾐﾋﾂｳｼﾅﾓﾆｻﾜｵﾘｱﾎﾃﾏｹﾒｰ･ "
    }]
  }],sv=Object.fromEntries(sg.flatMap(e=>e.items.map(e=>[e.id,e.chars])));
```

### 5.2 Style Pools & Forensic Bitmap Glyphs & Keycap Character Sets

```js
// STYLE_POOLS (0bh3r09q91j2s.js mod 64764)
},64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084,e=> {
  "use strict";
  e.s(["STYLE_POOLS",0, {
    "block-chars":"█▓▒░ ",lines:"▌▍▎▏",diagonal:"╳╲⟍\\⋱",cross:"╋┼+× ",diamond:"⬥◆◇⋄ "
  }],64764),e.s(["drawCharFx",0,function(e,t,n,r,a,i,o,l,s,d,c) {
    if(l<=0)return;

// FORENSIC_RAMP & 5x5 BITMAP_GLYPHS (14oy7epej0wf_.js mod 35722)
  "use strict";
  let t,a,r,o,l,n,i,s,u,c,h,f,d,m="@#*+=-:. ",g= {
    " ":0,".":128,":":131200,"-":14336,"=":459200,"+":4357252,"*":4897444,"#":0xafabea,"@":0xefefee
  };
  e.s(["BITMAP_GLYPHS",0,g,"FORENSIC_RAMP",0,m,"drawBitmapGlyph",0,function(e,t,a,r,o,l,n,i,s,u) {
    if(u<=0||0===t)return;
    let c=o/6,h=l/7;
    e.fillStyle=`rgba(${Math.round(n)}, ${Math.round(i)}, ${Math.round(s)}, ${u})`;
    for(let o=0; o<5; o++) {
      let l=(4-o)*5,n=r+(o+1)*h,i=Math.max(1,Math.round(n+h)-Math.round(n));
      for(let r=0; r<5; r++) {
        if((t>>l+(4-r)&1)==0)continue;
        let o=a+r*c,s=Math.max(1,Math.round(o+c)-Math.round(o));
        e.fillRect(Math.round(o),Math.round(n),s,i)
      }
    }
  },"isBitmapRamp",0,function(e) {
    return e===m
  }],35722);

// KEYCAP_CHARSETS & KEYCAP_FONTS (01jpk1hfnhssj.js + 14oy7epej0wf_.js mod 91073)
  let R= {
    classic:".'`:;!otS%X8#@",blocks:"·░▒▓█",binary:"01",hex:"1723456980ABCDEF",letters:"ilcrvsoaeuxzkhbdgpqmwMW"
  },k=[".","·","'","-","o"],P= {
    "░":.3,"▒":.55,"▓":.8,"█":1
  };
  function C(e,t) {
    let r="string"==typeof e?/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim()):null;
  "use strict";
  let t='ui-monospace, "SF Mono", Menlo, Consolas, "DejaVu Sans Mono", monospace',a=[ {
    id:"geistmono",label:"Geist Mono",family:"KC Geist Mono",file:"GeistMono-Variable.woff2",range:"100 900",weight:600,mono:!0
  }, {
    id:"geist",label:"Geist",family:"KC Geist",file:"Geist-Variable.woff2",range:"100 900",weight:600
  }, {
    id:"pixel",label:"Geist Pixel",family:"KC Geist Pixel",file:"GeistPixel-Square.woff2",weight:400
  }, {
    id:"typewriter",label:"Typewriter",stack:'"Courier New", Courier, "Nimbus Mono PS", "Liberation Mono"',weight:700,mono:!0
  }, {
    id:"satoshi",label:"Satoshi",family:"KC Satoshi",file:"Satoshi-Bold.woff2",range:"700",weight:700
  }],r="geistmono",o=new Map(a.map(e=>[e.id,e])),l=new Set,n=new Map,i=new Map,s=null,u=null,c=0;
  function h(e) {
    if(!e.family||!e.file||"u"<typeof document||"u"<typeof FontFace)return Promise.resolve();
    let t=n.get(e.id);
    if(t)return t;
    let a=i.get(e.id);
    if(void 0!==a&&Date.now()-a<3e4)return Promise.resolve();
    let r=new FontFace(e.family,`url(/app/fonts/${e.file}) format("woff2")`,e.range? {
      weight:e.range
    }
    : {
    }).load().then(t=> {
      document.fonts.add(t),l.add(e.id),s?.()
    },()=> {
      n.delete(e.id),i.set(e.id,Date.now())
    });
    return n.set(e.id,r),r
  }
  function f(e) {
    return"custom"===e?u?null:o.get(r):o.get(e??"")??o.get(r)
  }
  async function d(e,t=6e3) {
    if("keycap"!==e.renderMode)return;
    let a=f(e.kcFont);
    !a||a.stack||l.has(a.id)||await Promise.race([h(a),new Promise(e=>setTimeout(e,t))])
  }
  async function m(e) {
    if(e.size>8388608)return {
      error:"size"
    };
    if("u"<typeof FontFace)return {
      error:"font"
    };
    let t=++c;
    try {
      let a=`KC Custom ${t}`,r=await new FontFace(a,await e.arrayBuffer()).load();
      if(t!==c)return null;
      return u&&document.fonts.delete(u.face),document.fonts.add(r),u= {
        family:a,name:e.name.replace(/\.(ttf|otf|woff2?)$/i,""),face:r
      },s?.(), {
        name:u.name
      }
    }
    catch {
      return t===c? {
        error:"font"
      }
      :null
    }
  }
  e.s(["DEFAULT_KEYCAP_FONT",0,r,"KEYCAP_FONTS",0,a,"customKeycapFontName",0,function() {
    return u?.name??null
  },"ensureKeycapFont",0,d,"keycapFontIsMono",0,function(e) {
    return("custom"!==e||!u)&&f(e)?.mono===!0
  },"keycapFontTemplate",0,function(e) {
    if("custom"===e&&u)return`400 {px}px "${u.family}", ${t}`;
    let a=f(e);
    return a.stack?`${a.weight} {px}px ${a.stack}, ${t}`:l.has(a.id)?`${a.weight} {px}px "${a.family}", ${t}`:(h(a),`${a.weight} {px}px ${t}`)
  },"loadCustomKeycapFont",0,m,"registerKeycapFontRepaint",0,function(e) {
    s=e
  }])
```

### 5.3 Studio Color Palettes & Dither Matrices/Palettes (`0bh3r09q91j2s.js`)

```js
// DITHER matrices & palettes
  let en=[[0,2],[3,1]],er=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  function ea(e) {
    if(1===e)return[[0]];
    let t=ea(e/2),n=Array.from( {
      length:e
    },()=>Array(e));
    for(let r=0; r<e/2; r++)for(let a=0; a<e/2; a++) {
      let i=t[r][a];
      n[r][a]=4*i+0,n[r][a+e/2]=4*i+2,n[r+e/2][a]=4*i+3,n[r+e/2][a+e/2]=4*i+1
    }
    return n
  }
  let ei=ea(8),eo=ea(16),el=[[24,10,12,26,35,47,49,37],[8,0,2,14,45,59,61,51],[22,6,4,16,43,57,63,53],[30,20,18,28,33,41,55,39],[34,46,48,36,25,11,13,27],[44,58,60,50,9,1,3,15],[42,56,62,52,23,7,5,17],[32,40,54,38,31,21,19,29]],es= {
    floyd:[[1,0,7/16],[-1,1,3/16],[0,1,5/16],[1,1,1/16]],atkinson:[[1,0,1/8],[2,0,1/8],[-1,1,1/8],[0,1,1/8],[1,1,1/8],[0,2,1/8]],stucki:[[1,0,8/42],[2,0,4/42],[-2,1,2/42],[-1,1,4/42],[0,1,8/42],[1,1,4/42],[2,1,2/42],[-2,2,1/42],[-1,2,2/42],[0,2,4/42],[1,2,2/42],[2,2,1/42]],sierra:[[1,0,5/32],[2,0,3/32],[-2,1,2/32],[-1,1,4/32],[0,1,5/32],[1,1,4/32],[2,1,2/32],[-1,2,2/32],[0,2,3/32],[1,2,2/32]],sierraTwo:[[1,0,.25],[2,0,3/16],[-2,1,1/16],[-1,1,2/16],[0,1,3/16],[1,1,2/16],[2,1,1/16]],sierraLite:[[1,0,.5],[-1,1,1/4],[0,1,1/4]],burkes:[[1,0,.25],[2,0,4/32],[-2,1,2/32],[-1,1,4/32],[0,1,.25],[1,1,4/32],[2,1,2/32]],jjn:[[1,0,7/48],[2,0,5/48],[-2,1,3/48],[-1,1,5/48],[0,1,7/48],[1,1,5/48],[2,1,3/48],[-2,2,1/48],[-1,2,3/48],[0,2,5/48],[1,2,3/48],[2,2,1/48]]
  };
  function ed(e) {
    return[parseInt((e=e.replace("#","")).slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]
  }
  let ec= {
    mono:[[0,0,0],[255,255,255]],grey4:[[0,0,0],[85,85,85],[170,170,170],[255,255,255]],grey8:Array.from( {
      length:8
    },(e,t)=> {
      let n=Math.round(255*t/7);
      return[n,n,n]
    }),rgb3:[[0,0,0],[255,0,0],[0,255,0],[0,0,255],[255,255,0],[255,0,255],[0,255,255],[255,255,255]],gameboy:[[15,56,15],[48,98,48],[139,172,15],[155,188,15]],cga0:[[0,0,0],[85,255,85],[255,85,85],[255,255,85]],cga1:[[0,0,0],[85,255,255],[255,85,255],[255,255,255]],pico8:["#000000","#1D2B53","#7E2553","#008751","#AB5236","#5F574F","#C2C3C7","#FFF1E8","#FF004D","#FFA300","#FFEC27","#00E436","#29ADFF","#83769C","#FF77A8","#FFCCAA"].map(ed),c64:["#000000","#FFFFFF","#880000","#AAFFEE","#CC44CC","#00CC55","#0000AA","#EEEE77","#DD8855","#664400","#FF7777","#333333","#777777","#AAFF66","#0088FF","#BBBBBB"].map(ed),nes16:["#000000","#7C7C7C","#0000FC","#0000BC","#4428BC","#940084","#A80020","#A81000","#881400","#503000","#007800","#006800","#005800","#004058","#FCFCFC","#F8B800"].map(ed),cyberpunk:["#0d0221","#ff2a6d","#05d9e8","#d1f7ff"].map(ed),pastel:["#2b2d42","#8d99ae","#ef8354","#f6bd60","#f7ede2","#84a59d"].map(ed),riso:["#2a2a2a","#ff4858","#ffd23f","#1b9aaa","#f6f4e6"].map(ed),sepia:["#2b1d0e","#6b4f2a","#b08d57","#e8d8b0"].map(ed),original:null
  },eu=Object.keys(ec);
  function eh(e,t,n,r) {
    let a=r[0],i=1/0;
    for(let o=0; o<r.length; o++) {
      let l=r[o],s=e-l[0],d=t-l[1],c=n-l[2],u=s*s+d*d+c*c;
      u<i&&(i=u,a=l)
    }
    return a
  }

  e.s(["DITHER_ALGOS",0,["bayer2","bayer4","bayer8","bayer16","halftone","radial","linesH","linesV","linesD","whiteNoise","blueNoise","floyd","atkinson","stucki","sierraLite"],"PALETTE_NAMES",0,eu,"getPaletteHexes",0,function(e) {
    if("original"===e||"custom"===e)return[];
    let t=ec[e]||ec.mono;
    return t?t.map(e=>`rgb(${e[0]},${e[1]},${e[2]})`):[]
  },"renderDitherEngine",0,function(e,t,n,r,a,i=1) {

// STUDIO_PALETTES & BAYER8
  let tB=(e,t,n)=>(.2126*e+.7152*t+.0722*n)/255,tD=e=>tB(e[0],e[1],e[2]),tL= {
    source: {
      name:"Source image",kind:"source"
    },acidPop: {
      name:"Acid Pop",kind:"palette",colors:["#F5E500","#00B341","#FFFFFF","#0A6BFF","#FF2DA0"]
    },cmykShock: {
      name:"CMYK Shock",kind:"palette",colors:["#00E8FF","#FF00E1","#FFF200","#111111"]
    },yvesDots: {
      name:"Yves Dots",kind:"palette",colors:["#1738F0","#F7F7FF"]
    },candyDots: {
      name:"Candy Dots",kind:"palette",colors:["#FF00C8","#B01CFF","#FFF200","#FF4BA6","#0EFFA3","#FFFFFF"]
    },toxicGreen: {
      name:"Toxic Green",kind:"palette",colors:["#0DFF00","#1E4BFF","#FF1493","#FFF200","#000000"]
    },purplePop: {
      name:"Purple Pop",kind:"palette",colors:["#000000","#D84BFF"]
    },nightDots: {
      name:"Night Dots",kind:"palette",colors:["#1536FF","#0B8C4A","#FF2DA0","#FFFFFF"]
    },lemonade: {
      name:"Lemonade",kind:"palette",colors:["#FF3D8A","#FF7A00","#FFD200","#0DBE62","#0A84FF"]
    },neonSunset: {
      name:"Neon Sunset",kind:"palette",colors:["#FF0055","#FF6B00","#FFD500","#6B00FF","#00FFD1"]
    },cottonCandy: {
      name:"Cotton Candy",kind:"palette",colors:["#FF9BE0","#9BE8FF","#C9FF4B","#FFFFFF","#FF4B4B"]
    },laserGrid: {
      name:"Laser Grid",kind:"palette",colors:["#0F0F2D","#00F0FF","#FF00A8","#7BFF00","#FFFFFF"]
    },vapor: {
      name:"Vapor",kind:"palette",colors:["#3D0CFF","#FF6AD5","#00E5FF","#FFF94B"]
    },heat: {
      name:"Heat",kind:"palette",colors:["#FF2200","#FF8800","#FFEE00","#FFFFFF"]
    },mono: {
      name:"Mono",kind:"palette",colors:["#FFFFFF","#888888","#000000"]
    },blueprint: {
      name:"Blueprint",kind:"palette",colors:["#0A2A6B","#2E7CFF","#B9D4FF","#FFFFFF"]
    }
  };
  function t_(e,t) {
    let n=0,r=1/0;
    for(let a=0; a<t.length; a++) {
      let i=e[0]-t[a][0],o=e[1]-t[a][1],l=e[2]-t[a][2],s=i*i*.3+o*o*.59+l*l*.11;
      s<r&&(r=s,n=a)
    }
    return t[n]
  }
  [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]].map(e=>e.map(e=>(e+.5)/16));
  let tz=(()=> {
    let e=[[0,2],[3,1]];
    for(; e.length<8; ) {
      let t=e.length;
      e=Array.from( {
        length:2*t
      },(n,r)=>Array.from( {
        length:2*t
      },(n,a)=> {
        let i=4*e[r%t][a%t],o=+(a>=t);
        return i+(+(r>=t)?o?1:3:2*!!o)
      }))
    }
    return e.map(e=>e.map(e=>(e+.5)/64))
  })();
  e.s(["BAYER8",0,tz,"STUDIO_PALETTES",0,tL,"applyLevels",0,function(e,t) {
```

### 5.4 Character-Mapping, Luminance, Stretch, Randomization & WebGL2 Glyph Atlas Pipeline

- **Grid Geometry (`render()` in `0bh3r09q91j2s.js` mod `74247`)**:

  - `eo = fontSize * scale`, `el = 0.6 * eo` (cell width = `0.6 * cellHeight`).

  - `cols = (eu ? Math.ceil : Math.floor)(canvasW / el)`, `rows = (eu ? Math.ceil : Math.floor)(canvasH / eo)`, where `eu` is `true` for `mosaic`, `lego`, `dots`, `pixel`, `3d`, `block-chars`, `disco`.

- **Luminance & Dynamic Percentile Contrast Stretch**:

  - `g = 0.299 * R + 0.587 * G + 0.114 * B`

  - Histogram across sampled cells -> `eQ = 1st percentile`, `eZ = Math.max(99th percentile, eQ + 0.5 * (max - eQ))`; minimum span enforced at `20` (`if (eZ - eQ < 20) expand symmetrically`).

  - Normalized brightness `M = clamp01((g - eQ) / (eZ - eQ) + pointLightTerm)`, flipped if `state.invert` (`M = 1 - M`).

- **Coverage Hatching**: Deterministic integer hash per cell `(n, t)`:

  - `(((0x466f45d * n ^ 0x127409f * t) >>> 0) % 1000) > 10 * state.coverage` skips cell.

- **Deterministic vs Random Character Selection**:

  - Non-randomized: `idx = Math.min(G.length - 1, Math.floor((1 - W) * G.length))` (darkest/lowest luma maps to index 0 after inversion adjustment).

  - Randomized (`state.randomChars === true`): unseeded `Math.floor(Math.random() * nonSpaceChars.length)`.

  - Mixed Mode (`renderMode === "mixed"`): `Q = ["▒░·", "║┃│┊", "╳╲⟍⋱", "╋✚┼+", "◆⬥◇⋄"]`, pool index `((0x466f45d * n ^ 0x127409f * t) >>> 0) % 5`.

  - ASCII Studio Confetti PRNG: `mulberry32(((0x9e3779b1 * (asciiConfettiSeed || 1)) >>> 0) || 1)`.

  - Disco Cell Seed Hash: `((0x165667b1 * n ^ 0x27d4eb2f * t ^ 0x85ebca77 * ((discoSeed || 1) >>> 0)) >>> 0)`.

- **WebGL2 Instanced Glyph Atlas (`glyphBatchBegin` / `glyphBatchFlush`)**:

  - Offscreen `2048x2048` 2D canvas atlas rasterized with `"${eo}px \"Courier New\", Courier, monospace"`, `textBaseline = "top"`, `#fff` fill.

  - Slot size `p = Math.ceil(1.1 * eo) + 4`, `b = Math.ceil(1.3 * eo) + 4`. Disabled if `charBloom` or `charChroma` or `isBitmapRamp(ramp)` or `?webgl=0`.

  - Instance buffer stride: `7` floats (`28` bytes): `[x, y, slotIdx, r, g, b, a]` (premultiplied alpha).


## 6. Verbatim GLSL Shaders & Uniform Specifications

### 6.1 Shared GLSL Helper Includes

#### `COV_GLSL`
```glsl
uniform vec2  uCovC;   // ranking-field centroid, uv
uniform vec4  uCovP;   // aspect, invMaxD, lo, span
uniform float uCovT;   // solved coverage threshold; < -1 = full coverage
uniform float uCovSub; // substrate stage, 0..1 (staged engines only)
float covRank(vec2 uv, float lum) {
  float prox = 1.0 - length((uv - uCovC) * vec2(uCovP.x, 1.0)) * uCovP.y;
  return (lum * 0.6 + prox * 0.4 - uCovP.z) * uCovP.w;
}
float covGateAt(float f, float t) {
  if (t < -1.0) return 1.0;
  float g = clamp((f - t) * 25.0 + 1.0, 0.0, 1.0);
  return g * g * (3.0 - 2.0 * g);
}
float srcCovGate(vec2 uv, float lum) { return covGateAt(covRank(uv, lum), uCovT); }
```

#### `COV_FIELD_GLSL`
```glsl
uniform sampler2D uCovField; // solved ranking field, R8, oriented like vUV
uniform float uCovT;         // solved coverage threshold; < -1 = full coverage
uniform float uCovSub;       // substrate stage, 0..1 (staged engines only)
float covGateAt(float f, float t) {
  if (t < -1.0) return 1.0;
  float g = clamp((f - t) * 25.0 + 1.0, 0.0, 1.0);
  return g * g * (3.0 - 2.0 * g);
}
float srcCovGate(vec2 uv) { return covGateAt(texture(uCovField, uv).r, uCovT); }
```

#### `flow_VERTEX_SHADER`
```glsl
#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_imageUV;

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}
```

#### `flow_FRAG_HEADER`
```glsl
#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

// --- Common uniforms (every mode gets these) ---
uniform float u_time;
uniform vec2  u_resolution;
uniform int   u_blobCount;
uniform vec3  u_colors[8];
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;
uniform float u_grain;

// --- Noise: 2D Simplex (Ashima Arts) ---
vec3 _mod289_3(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec2 _mod289_2(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec3 _permute(vec3 x){ return _mod289_3(((x*34.0)+1.0)*x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = _mod289_2(i);
  vec3 p = _permute(_permute( i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// FBM (fractional Brownian motion) — sums octaves of simplex noise.
float fbm(vec2 p, int octaves, float lacunarity, float gain) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    v += amp * snoise(p);
    p *= lacunarity;
    amp *= gain;
  }
  return v;
}

// Sample a color from the active palette by a 0..1 scalar t.
// Maps t across u_blobCount entries with smooth interpolation.
vec3 paletteAt(float t) {
  t = clamp(t, 0.0, 1.0);
  float n = float(max(u_blobCount - 1, 1));
  float ft = t * n;
  int i0 = int(floor(ft));
  int i1 = int(min(float(u_blobCount - 1), float(i0 + 1)));
  float f = ft - float(i0);
  vec3 c0 = u_colors[i0];
  vec3 c1 = u_colors[i1];
  return mix(c0, c1, smoothstep(0.0, 1.0, f));
}

vec3 applyGrade(vec3 col) {
  col *= u_brightness;
  col = (col - 0.5) * u_contrast + 0.5;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, u_saturation);
  return col;
}

// Final write — applies grade + grain. Each mode must call this.
void writeColor(vec3 col) {
  col = applyGrade(col);
  float g = (snoise(v_uv * u_resolution.y * 0.6 + u_time * 137.0) - 0.5) * u_grain;
  col += g;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### `schematic_drift`
```glsl
uniform float uTime;
uniform float uAmp;
uniform float uRand;
vec2 drift(float s) {
  float a = s * 6.2831853;
  float f1 = 0.6 + fract(s * 7.31) * 0.9 * uRand;
  float f2 = 0.5 + fract(s * 3.77) * 1.1 * uRand;
  return uAmp * vec2(sin(uTime * f1 + a), cos(uTime * f2 + a * 1.7));
}
```

#### `schematic_project`
```glsl
uniform vec2 uCenter;   // canvas px
uniform float uFocal;   // camera distance, px
uniform float uDepth;   // relief depth scale, px
uniform float uRotX;
uniform float uRotY;
vec4 project(vec2 p, float z) {
  vec3 P = vec3(p - uCenter, z * uDepth);
  float cy = cos(uRotY), sy = sin(uRotY);
  P = vec3(P.x * cy + P.z * sy, P.y, P.z * cy - P.x * sy);
  float cx = cos(uRotX), sx = sin(uRotX);
  P = vec3(P.x, P.y * cx - P.z * sx, P.y * sx + P.z * cx);
  float persp = uFocal / max(uFocal - P.z, uFocal * 0.35);
  return vec4(uCenter + P.xy * persp, persp, P.z / max(uDepth, 1.0));
}
// Depth-of-field, measured on the node's own RELIEF depth (aZ, roughly \xb10.5),
// never on the rotated depth. The rotated value mixes in screen Y through the
// X-axis tilt — at a 0.2 rad tilt a node at the top of the plate picks up ~80px
// of "depth" it doesn't have — so whole bands of the picture went soft purely
// because of where they sat on screen. That was the blur. Now only genuinely
// deep or near nodes soften, and the dead zone covers most of the relief, so
// the dots read crisp.
float defocus(float zRelief) { return clamp(abs(zRelief) * 1.5 - 0.5, 0.0, 1.0); }
```

#### `sfx_header_ek`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;      // output size in device px
uniform vec2  uTexel;    // 1 / uRes
uniform float uScale;    // export scale (1 on screen)
uniform float uPhase;    // animation loop phase 0..1 (0 when still)
uniform float uAnim;     // animation amount 0..1 (0 when still)
uniform float uContrast; // global contrast factor (1 = neutral)
uniform float uBright;   // global brightness offset
uniform vec2  uDir;      // Animation Style direction, unit vector, y down
uniform float uDirMode;  // 0 linear, 1 out from centre, 2 in to centre, 3 uniform

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;
const vec3  LUMA = vec3(0.299, 0.587, 0.114);

// --- source -----------------------------------------------------------------
vec3 tone(vec3 c) { return clamp((c - 0.5) * uContrast + 0.5 + uBright, 0.0, 1.0); }
vec3 srcRaw(vec2 uv) { return texture(uSrc, clamp(uv, 0.0, 1.0)).rgb; }
vec3 src(vec2 uv) { return tone(srcRaw(uv)); }
float luma(vec3 c) { return dot(c, LUMA); }
float lum(vec2 uv) { return luma(src(uv)); }

// Display-px coordinates: identical feature size on screen and in exports.
vec2 PX() { return vUV * uRes / uScale; }
vec2 pxStep(float n) { return uTexel * n * uScale; }
float aspect() { return uRes.x / uRes.y; }
// uv with x scaled by aspect, for round shapes.
vec2 sq(vec2 uv) { return vec2(uv.x * aspect(), uv.y); }

// --- hash / noise -----------------------------------------------------------
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2  hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
float fbm3(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.875;
}
// Domain-warped fbm, the "smoke / marble / fluid" field.
float warpfbm(vec2 p, float k, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p + k * q + vec2(1.7, 9.2) + t), fbm(p + k * q + vec2(8.3, 2.8)));
  return fbm(p + k * r);
}

// Voronoi: x = distance to nearest, y = distance to edge, zw = cell id.
vec4 voronoi(vec2 p) {
  vec2 n = floor(p), f = fract(p);
  vec2 mg, mr; float md = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float ed = 8.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 g = mg + vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    if (dot(mr - r, mr - r) > 0.00001) ed = min(ed, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec4(sqrt(md), ed, n + mg);
}

// --- colour -----------------------------------------------------------------
vec3 hsv2rgb(vec3 c) { vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x);
}
// Thin-film / iridescence palette, t in turns.
vec3 iridescent(float t) { return 0.5 + 0.5 * cos(TAU * (t + vec3(0.0, 0.33, 0.67))); }
vec3 sat(vec3 c, float s) { return mix(vec3(luma(c)), c, s); }
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
vec3 overlay(vec3 a, vec3 b) { return mix(2.0 * a * b, 1.0 - 2.0 * (1.0 - a) * (1.0 - b), step(0.5, a)); }
vec3 softlight(vec3 a, vec3 b) { return mix(a - (1.0 - 2.0 * b) * a * (1.0 - a), a + (2.0 * b - 1.0) * (sqrt(a) - a), step(0.5, b)); }
vec3 multiply(vec3 a, vec3 b) { return a * b; }
float sstep(float e, float w, float x) { return smoothstep(e - w, e + w, x); }

// --- motion -----------------------------------------------------------------
// Every helper here is phrased in uPhase alone and returns the STILL value when
// uAnim is 0 (the runner sends uPhase = 0 then), so Intensity 0 is frame-
// identical to animation off, and frame(p = 0) == frame(p = 1): exports loop.
float A() { return uAnim; }
// A whole-turn sine: k must be a whole number for the loop to close.
float wave(float k) { return sin(TAU * uPhase * k); }
float wave01(float k) { return 0.5 - 0.5 * cos(TAU * uPhase * k); }
// A circular offset through a noise domain: drifts without ever repeating
// visibly, and is back where it started at p = 1.
vec2 orbit(float r) { return (vec2(cos(TAU * uPhase), sin(TAU * uPhase)) - vec2(1.0, 0.0)) * r * uAnim; }
// Stepped frames for hand-made "boil": n whole frames per loop.
float boil(float n) { return floor(uPhase * n); }
// Travel along the Animation Style direction, as a 0..1 sweep position for a
// point, so a front can be placed with fract(sweep(uv) - uPhase).
float sweep(vec2 uv) {
  vec2 c = uv - 0.5;
  if (uDirMode < 0.5) return dot(c, uDir) / (abs(uDir.x) + abs(uDir.y) + 1e-4) + 0.5;
  float r = length(c * vec2(aspect(), 1.0)) / length(vec2(aspect(), 1.0) * 0.5);
  return uDirMode < 1.5 ? r : uDirMode < 2.5 ? 1.0 - r : 0.5;
}
// One-way flow through fbm that still loops: two copies of the field travel
// by vel per loop and crossfade, the second starting where the first began.
// Variance is restored across the fade so the texture never goes soft.
float flowFbm(vec2 p, vec2 vel) {
  float s = uPhase;
  vec2 v = vel * uAnim;
  float a = fbm(p + v * s) - 0.5;
  float b = fbm(p + v * (s - 1.0)) - 0.5;
  return 0.5 + ((1.0 - s) * a + s * b) / sqrt((1.0 - s) * (1.0 - s) + s * s);
}

// --- filters ----------------------------------------------------------------
// 12-tap disc blur, radius in display px.
vec3 blur(vec2 uv, float r) {
  vec2 s = pxStep(r);
  vec3 c = src(uv) * 0.2;
  float w = 0.2;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996; float d = sqrt((float(i) + 0.5) / 12.0);
    vec2 o = vec2(cos(a), sin(a)) * d * s;
    float k = 1.0 - d * 0.5;
    c += src(uv + o) * k; w += k;
  }
  return c / w;
}
// Luma gradient (Sobel), spacing in display px.
vec2 grad(vec2 uv, float r) {
  vec2 s = pxStep(r);
  float tl = lum(uv + vec2(-s.x, -s.y)), t = lum(uv + vec2(0, -s.y)), tr = lum(uv + vec2(s.x, -s.y));
  float l  = lum(uv + vec2(-s.x, 0)),                                   rr = lum(uv + vec2(s.x, 0));
  float bl = lum(uv + vec2(-s.x, s.y)),  b = lum(uv + vec2(0, s.y)),  br = lum(uv + vec2(s.x, s.y));
  return vec2(tr + 2.0 * rr + br - tl - 2.0 * l - bl, bl + 2.0 * b + br - tl - 2.0 * t - tr);
}
float edge(vec2 uv, float r) { return length(grad(uv, r)); }

// --- surface ----------------------------------------------------------------
float grain(float amt) { vec2 p = floor(PX() * uScale); return (hash12(p + floor(uPhase * 24.0) * 13.7) - 0.5) * amt; }
// Fibrous paper tooth, 0..1 around 0.5.
float paperTooth(vec2 uv) {
  vec2 p = uv * uRes / uScale;
  return vnoise(p * 0.45) * 0.5 + vnoise(p * vec2(0.12, 1.4)) * 0.3 + hash12(floor(p)) * 0.2;
}
```

#### `sfx_amBlend_eG`
```glsl
float amSoftD(float b) { return b <= 0.25 ? ((16.0 * b - 12.0) * b + 4.0) * b : sqrt(b); }
vec3 amSetLum(vec3 c, float l) {
  c += l - luma(c);
  float L = luma(c), n = min(min(c.r, c.g), c.b), x = max(max(c.r, c.g), c.b);
  if (n < 0.0) c = L + (c - L) * L / max(L - n, 1e-5);
  if (x > 1.0) c = L + (c - L) * (1.0 - L) / max(x - L, 1e-5);
  return c;
}
vec3 amBlend(vec3 b, vec3 s, float m) {
  if (m < 0.5) return s;
  if (m < 1.5) return b * s;
  if (m < 2.5) return 1.0 - (1.0 - b) * (1.0 - s);
  if (m < 3.5) return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));
  if (m < 4.5) return vec3(
      s.r <= 0.5 ? b.r - (1.0 - 2.0 * s.r) * b.r * (1.0 - b.r) : b.r + (2.0 * s.r - 1.0) * (amSoftD(b.r) - b.r),
      s.g <= 0.5 ? b.g - (1.0 - 2.0 * s.g) * b.g * (1.0 - b.g) : b.g + (2.0 * s.g - 1.0) * (amSoftD(b.g) - b.g),
      s.b <= 0.5 ? b.b - (1.0 - 2.0 * s.b) * b.b * (1.0 - b.b) : b.b + (2.0 * s.b - 1.0) * (amSoftD(b.b) - b.b));
  if (m < 5.5) return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, s));
  if (m < 6.5) return min(vec3(1.0), b / max(1.0 - s, 1e-4));
  if (m < 7.5) return 1.0 - min(vec3(1.0), (1.0 - b) / max(s, 1e-4));
  if (m < 8.5) return min(b, s);
  if (m < 9.5) return max(b, s);
  if (m < 10.5) return abs(b - s);
  if (m < 11.5) return b + s - 2.0 * b * s;
  if (m < 12.5) return amSetLum(b, luma(s));
  return amSetLum(s, luma(b));
}
```

#### `mod_93344_source`
```glsl
"use strict";
  let t=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,a=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,o=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`;
  e.s(["declarePI",0,t,"proceduralHash21",0,o,"rotation2",0,a])
```

#### `shaderfx_assembler_snippet`
```glsl
let i=eR.SHADER_FX[t].params,n=i.map(e=>`uniform float u_${e.k};`).join("\n"),l=a?`${eG}
void main() { vec4 fx = effect(vUV); vec3 bl = clamp(amBlend(src(vUV), fx.rgb, u_blendmode), 0.0, 1.0); outColor = vec4(mix(srcRaw(vUV), bl, uCoverage), 1.0); }`:"void main() { vec4 fx = effect(vUV); outColor = vec4(mix(srcRaw(vUV), fx.rgb, uCoverage), 1.0); }",s=`${r?eP:ek}
uniform float uCoverage;
${n}
${eE[t]}
${l}`,u=eq(e,e.FRAGMENT_SHADER,s,t),c=null;
      if(u&&ez) {
        let r=e.createProgram();
        if(e.attachShader(r,ez),e.attachShader(r,u),e.linkProgram(r),e.getProgramParameter(r,e.LINK_STATUS)) {
          let t= {
          };
          for(let a of eF)t[a]=e.getUniformLocation(r,a);
          for(let a of i)t[`u_${a.k}`]=e.getUniformLocation(r,`u_${a.k}`);
          c= {
            prog:r,uni:t
          }
        }
        else console.error(`shaderFx ${t} link:`,e.getProgramInfoLog(r));
        e.deleteShader(u)
      }
      return eX.set(o,c)
```

### 6.2 Every Unique Application Vertex & Fragment Shader (Verbatim)

#### Shader #00 — `14oy7epej0wf_.js` (module `82546,35722`, lines `144-146`)

Context: `e.i(74121),M=e.i(15267),x=e.i(97219);   let v= {     pinch:0,spherize:1,twirl:2,ripple:3,zigzag:4,polar:5,shear:6   },w=`
```glsl
#version 300 es
layout(location=0) in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
```

#### Shader #01 — `14oy7epej0wf_.js` (module `82546,35722`, lines `146-223`)

Context: `,shear:6   },w=`#version 300 es layout(location=0) in vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`,b=`
```glsl
#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uSrc;
uniform vec2 uSize;        // w, h
uniform bool uFlip;        // true when drawing to the canvas (row 0 is the bottom)
uniform int uKind;
uniform vec4 uA;           // per-kind parameters, see gpuWarpChain
uniform vec4 uB;
uniform int uRings;
uniform float uRing[16];
out vec4 outColor;

const float PI = 3.141592653589793;
const float TAU = 6.283185307179586;

float wave(float arg, float ph, float pm) {
  return pm != 0.0 ? (1.0 - pm) * sin(arg) + pm * sin(arg - ph) : sin(arg);
}

vec2 warpMap(vec2 p) {
  float x = p.x, y = p.y, w = uSize.x, h = uSize.y;
  if (uKind == 0 || uKind == 1) {             // pinch / spherize: cx cy R k
    vec2 d = p - uA.xy; float rp = sqrt(dot(d, d)), r = rp / uA.z;
    if (r >= 1.0 || rp < 1e-3) return p;
    float e = uKind == 0 ? 1.0 + uA.w : 1.0 - uA.w * 0.7;
    return uA.xy + d * (pow(r, e) * uA.z / rp);
  }
  if (uKind == 2) {                           // twirl: cx cy R a
    vec2 d = p - uA.xy; float rp = sqrt(dot(d, d)), r = rp / uA.z;
    if (r >= 1.0) return p;
    float ang = atan(d.y, d.x) - uA.w * (1.0 - r);
    return uA.xy + rp * vec2(cos(ang), sin(ang));
  }
  if (uKind == 3) {                           // ripple: A f ph pm
    return vec2(x + uA.x * wave(y * uA.y, uA.z, uA.w),
                y + uA.x * wave(x * uA.y, uA.z, uA.w));
  }
  if (uKind == 4) {                           // zigzag: cx cy R A | waves ph pm
    vec2 d = p - uA.xy; float rp = sqrt(dot(d, d)), r = rp / uA.z;
    if (rp < 1e-3) return p;
    float f = (rp + uA.w * wave(r * PI * uB.x, uB.y, uB.z)) / rp;
    return uA.xy + d * f;
  }
  if (uKind == 5) {                           // polar: cx cy R rot | toRect
    float cx = uA.x, cy = uA.y, R = uA.z, rot = uA.w;
    if (uB.x > 0.5) {
      float u = 1.0 - y / (h - 1.0);
      float ring = uRings > 0 ? uRing[min(uRings - 1, int(u * float(uRings)))] : 0.0;
      float a = (x / (w - 1.0)) * TAU - PI - rot - ring, rr = u * R;
      return vec2(cx + cos(a) * rr, cy + sin(a) * rr);
    }
    vec2 d = p - uA.xy; float rr = sqrt(dot(d, d)) / R, r = min(1.0, rr);
    float ang = atan(d.y, d.x) + rot;
    if (uRings > 0) ang += uRing[min(uRings - 1, int(rr * float(uRings)))];
    ang = mod(mod(ang + PI, TAU) + TAU, TAU);
    return vec2((ang / TAU) * (w - 1.0), (1.0 - r) * (h - 1.0));
  }
  // shear: A period ph pm
  float arg = (y / h) * TAU * uA.y;
  return vec2(x - uA.x * wave(arg, uA.z, uA.w), y);
}

vec3 texel(int x, int y) { return texelFetch(uSrc, ivec2(x, y), 0).rgb; }

void main() {
  ivec2 fc = ivec2(gl_FragCoord.xy);
  int H = int(uSize.y);
  vec2 p = vec2(float(fc.x), float(uFlip ? H - 1 - fc.y : fc.y));
  vec2 g = clamp(warpMap(p), vec2(0.0), uSize - 1.001);
  ivec2 i0 = ivec2(g);
  vec2 t = g - vec2(i0);
  vec3 c = texel(i0.x, i0.y) * (1.0 - t.x) * (1.0 - t.y)
         + texel(i0.x + 1, i0.y) * t.x * (1.0 - t.y)
         + texel(i0.x, i0.y + 1) * (1.0 - t.x) * t.y
         + texel(i0.x + 1, i0.y + 1) * t.x * t.y;
  outColor = vec4(c, 1.0);
}
```

#### Shader #02 — `14oy7epej0wf_.js` (module `69160,24092`, lines `1175-1189`)

Context: `1)-u)*o-(i+(s-i)*o))*l   }   function s(e,t,a) {     let r=(e-t+a)/a;     return(r=r<0?0:r>1?1:r)*r*(3-2*r)   }   let u=`
```glsl
uniform vec2  uCovC;   // ranking-field centroid, uv
uniform vec4  uCovP;   // aspect, invMaxD, lo, span
uniform float uCovT;   // solved coverage threshold; < -1 = full coverage
uniform float uCovSub; // substrate stage, 0..1 (staged engines only)
float covRank(vec2 uv, float lum) {
  float prox = 1.0 - length((uv - uCovC) * vec2(uCovP.x, 1.0)) * uCovP.y;
  return (lum * 0.6 + prox * 0.4 - uCovP.z) * uCovP.w;
}
float covGateAt(float f, float t) {
  if (t < -1.0) return 1.0;
  float g = clamp((f - t) * 25.0 + 1.0, 0.0, 1.0);
  return g * g * (3.0 - 2.0 * g);
}
float srcCovGate(vec2 uv, float lum) { return covGateAt(covRank(uv, lum), uCovT); }
```

#### Shader #03 — `14oy7epej0wf_.js` (module `69160,24092`, lines `1189-1198`)

Context: `eturn g * g * (3.0 - 2.0 * g); } float srcCovGate(vec2 uv, float lum) { return covGateAt(covRank(uv, lum), uCovT); }`,c=`
```glsl
uniform sampler2D uCovField; // solved ranking field, R8, oriented like vUV
uniform float uCovT;         // solved coverage threshold; < -1 = full coverage
uniform float uCovSub;       // substrate stage, 0..1 (staged engines only)
float covGateAt(float f, float t) {
  if (t < -1.0) return 1.0;
  float g = clamp((f - t) * 25.0 + 1.0, 0.0, 1.0);
  return g * g * (3.0 - 2.0 * g);
}
float srcCovGate(vec2 uv) { return covGateAt(texture(uCovField, uv).r, uCovT); }
```

#### Shader #04 — `14oy7epej0wf_.js` (module `86168,81372,11339`, lines `1930-1936`)

Context: `(a),y:.5+.26*Math.sin(a),w:.14,h:.14       }))     }     return r   }],86168);   var S=e.i(97219),A=e.i(24092);   let R=`
```glsl
#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
```

#### Shader #05 — `14oy7epej0wf_.js` (module `86168,81372,11339`, lines `1936-2284`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,C=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnimated;   // ANIMATION DEPTH 0..1 (Animation Intensity): how far
                           // the scan windows shrink back and travel from the
                           // still layout. 0 = the still layout exactly.
uniform float uScale;
// shared tone pipeline (same order as the other replacement engines)
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
// x-ray base
uniform float uXContrast; // 0..1 specimen S-curve strength
uniform float uEdge;      // 0..1 sobel edge add
uniform float uNoise;     // 0..1 sensor grain
// spectral windows
uniform float uRegions;   // 0..6 window count
uniform float uShapeKind; // 0 rect | 1 circle | 2 mixed
uniform float uSize;      // 0..1 window size
uniform float uManual;    // 1 = windows anchor on uBox[], not on grid slots
uniform vec4  uBox[6];    // manual windows: xy = centre, zw = half-size (normalised)
uniform float uSoft;      // 0..1 mask edge softness
uniform float uSeed;      // layout reshuffle
uniform float uScanSpd;   // 0..1 drift / sweep speed
uniform float uWalkT;     // manual walk clock (CPU-advanced, animSpeed cycles)
uniform float uHold;      // 1 while a manual window is being dragged
uniform float uChroma;    // 0..1 RGB displacement inside windows
// finishing
uniform float uOverlay;   // 0..1 diagnostic ink
uniform float uAscii;     // 0 = smooth; >0 = glyph grid (value = pitch)
uniform float uIntensity; // 0..1 master mix vs. tone-piped source
${a.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// 5x5 bitmap glyph ramp " .:-=+*#@" — row0 (top) in bits 24..20, MSB = left.
const uint GLYPHS[9] = uint[9](
  0x000000u, 0x000080u, 0x020080u, 0x003800u, 0x0701C0u,
  0x427C84u, 0x4ABAA4u, 0xAFABEAu, 0xEFEFEEu
);

vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

float hash11(float n) { return fract(sin(n * 127.1) * 43758.5453123); }

// Centre of grid slot idx (row-major, cols wide) in normalized coords.
vec2 slotCenter(float idx, int cols, float margin, float slotW, float slotH) {
  float c = float(cols);
  float row = floor(idx / c);
  float col = idx - row * c;
  return vec2(margin + (col + 0.5) * slotW, margin + (row + 0.5) * slotH);
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// X-ray tone: S-curve with a lifted floor and a soft ceiling, so the specimen
// reads as translucent structure on black rather than hard black/white.
float xray(vec2 uv) {
  float l = dot(srcAt(uv), LUMA);
  float lo = mix(0.02, 0.30, uXContrast);
  float hi = 1.0 - 0.22 * uXContrast;
  l = smoothstep(lo, hi, l);
  return 0.035 + 0.93 * l;
}

void main() {
  vec2 pxl = vUV * uRes;

  // ASCII: every analysis sample snaps to its cell center so one glyph
  // carries one forensic value. uAscii also sets the pitch (fine → coarse).
  float cellPx = mix(7.0, 20.0, uAscii) * uScale;
  bool ascii = uAscii > 0.001;
  vec2 suv = ascii ? ((floor(pxl / cellPx) + 0.5) * cellPx) / uRes : vUV;

  // ── 1+2+3: x-ray base + Sobel edges + soft bloom ──
  vec2 o = (1.25 * uScale) / uRes;
  float g = xray(suv);
  float tl = xray(suv + vec2(-o.x, -o.y));
  float tc = xray(suv + vec2( 0.0, -o.y));
  float tr = xray(suv + vec2( o.x, -o.y));
  float ml = xray(suv + vec2(-o.x,  0.0));
  float mr = xray(suv + vec2( o.x,  0.0));
  float bl = xray(suv + vec2(-o.x,  o.y));
  float bc = xray(suv + vec2( 0.0,  o.y));
  float br = xray(suv + vec2( o.x,  o.y));
  float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
  float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
  g += sqrt(gx * gx + gy * gy) * uEdge * 0.9;

  vec2 ob = (3.0 * uScale) / uRes;
  float halo = (xray(suv + vec2(ob.x, 0.0)) + xray(suv - vec2(ob.x, 0.0)) +
                xray(suv + vec2(0.0, ob.y)) + xray(suv - vec2(0.0, ob.y))) * 0.25;
  g += smoothstep(0.55, 1.0, halo) * 0.28;

  // ── 4: spectral windows (travelling scan boxes) + self-drawing colour ──
  // The frame is partitioned into a grid of slots. When animated the windows do
  // not sit still: each one eases from its slot to another, holds there while it
  // reads that part of the specimen (colour wiping in on arrival), then moves on
  // — a sensor working its way across the frame. Static = one fixed layout.
  float t = uTime;
  // The still frame and the moving one are two different LAYOUTS here (a
  // parked, slot-filling window vs a smaller one hopping inside its slot), so
  // the intensity lerps between them rather than switching: amt 0 reproduces
  // the parked layout exactly, amt 1 the full patrol.
  float amt = clamp(uAnimated, 0.0, 1.0);
  int nReg = int(uRegions + 0.5);
  float mBest = 0.0;
  vec2  ctrBest = vec2(0.5);
  float tintBest = 0.0;
  float drawBest = 1.0;
  float curBest = 0.0;
  float gchBest = 0.0;
  float marks = 0.0;
  float lw = max(1.0, 1.2 * uScale);

  float margin = 0.05;
  int nGrid = max(nReg, 1);
  int cols = int(ceil(sqrt(float(nGrid))));
  int rows = (nGrid + cols - 1) / cols;
  float slotW = (1.0 - 2.0 * margin) / float(cols);
  float slotH = (1.0 - 2.0 * margin) / float(rows);

  for (int i = 0; i < 6; i++) {
    if (i >= nReg) break;
    float fi = float(i);
    float h1 = hash11(fi * 7.31 + uSeed * 13.73);
    float h2 = hash11(fi * 3.77 + uSeed * 7.19 + 11.0);
    float h3 = hash11(fi * 9.13 + uSeed * 5.41 + 29.0);
    float h4 = hash11(fi * 5.57 + uSeed * 3.91 + 47.0);
    float h5 = hash11(fi * 8.23 + uSeed * 11.27 + 71.0);

    // Each window OWNS one grid slot and never leaves it. That is what makes
    // non-overlap a guarantee rather than a hope: slots are disjoint, so no
    // timing, speed or seed can ever put two windows on top of each other.
    // (Letting windows trade slots was tried and cannot be made safe — two boxes
    // swapping cross in the middle, and even a one-slot-apart convoy around a
    // corner passes within half a slot, which at these box sizes is a collision.)
    vec2 slotC = slotCenter(fi, cols, margin, slotW, slotH);

    // Window half-size (normalized). Animated windows are drawn a little smaller
    // so there is real distance to travel inside the slot; a box that fills its
    // slot has nowhere to go.
    float fill = (0.34 + uSize * 0.54) * mix(1.0, 0.66, amt);
    vec2 halfN = 0.5 * vec2(slotW, slotH) * fill
               * vec2(0.82 + h2 * 0.30, 0.82 + h3 * 0.30);
    vec2 cap = 0.5 * vec2(slotW, slotH) * mix(0.92, 1.0, amt);
    halfN = min(halfN, cap);

    // Travel: continuous hops between random waypoints inside the slot — ease
    // out into the new spot, brief settle, then off again. room is measured from
    // the slot edge, so the box is inside its own slot at every instant.
    vec2 room = max(cap - halfN, vec2(0.0));
    float segSpd = 1.2 + uScanSpd * 3.4;   // hops per animSpeed cycle
    float ph = (t * segSpd + h5 * 3.31) * amt;
    float seg = floor(ph);
    float fseg = fract(ph);
    // The window no longer SLIDES to its next waypoint. It drops out, travels
    // while it is invisible, and tears back in at the new spot — a sensor
    // re-acquiring, not a box being dragged. So the whole move is compressed
    // into the first 12% of the segment, which is exactly the stretch the life
    // envelope below has faded out and the glitch is tearing.
    float hop = smoothstep(0.0, 1.0, clamp(fseg / 0.12, 0.0, 1.0));
    vec2 wpA = vec2(hash11(seg * 2.13 + fi * 19.7 + uSeed * 4.3),
                    hash11(seg * 5.71 + fi * 27.3 + uSeed * 8.9)) - 0.5;
    vec2 wpB = vec2(hash11((seg + 1.0) * 2.13 + fi * 19.7 + uSeed * 4.3),
                    hash11((seg + 1.0) * 5.71 + fi * 27.3 + uSeed * 8.9)) - 0.5;
    vec2 off = mix((vec2(h1, h4) - 0.5) * 2.0, mix(wpA, wpB, hop) * 2.0, amt);
    vec2 ctr = clamp(slotC + off * room, slotC - room, slotC + room);

    // MANUAL WINDOWS: exactly the rect uBox[i] says, at exactly the size the user
    // drew. Their travel is NOT solved here — it is solved on the CPU in
    // forensicsWindowRect() and already baked into uBox, so the editing overlay
    // can draw the window where it actually is. One walk, one answer, no drift
    // between what the shader paints and what the outline promises.
    if (uManual > 0.5) {
      ctr = uBox[i].xy;
      halfN = max(uBox[i].zw, vec2(0.002));
    }
    // BLINK + TEAR. Manual windows are positioned by the CPU walk, so their
    // life must be keyed to the CPU's clock (uWalkT) or the fade would run on a
    // different segment boundary than the hop it belongs to and windows would
    // wink out mid-scan. Auto windows use the shader's own phase.
    float phL = uManual > 0.5 ? (uWalkT * segSpd + h5 * 3.31) : ph;
    float segL = floor(phL);
    float fsegL = fract(phL);
    // Fade in fast, hold while it reads the specimen, drop out just before the
    // next hop. Lerped by amt so Intensity 0 is the parked, always-on layout.
    float envA = smoothstep(0.0, 0.14, fsegL) * (1.0 - smoothstep(0.88, 1.0, fsegL));
    float lifeA = mix(1.0, envA, amt);
    // Glitch burst over the fade-in only: slice tear + chroma split, gone by the
    // time the window settles.
    float gch = (1.0 - smoothstep(0.0, 0.20, fsegL)) * amt;
    // A window being dragged must stay solid and still under the cursor.
    lifeA = max(lifeA, uHold);
    gch *= 1.0 - uHold;

    // Rectangle SDF in device pixels (no rotation — keeps edges slot-aligned).
    vec2 hf = halfN * uRes;
    // Horizontal slice displacement: bands of the box slip sideways by a share
    // of its own half-width, so the tear reads the same on a small window as on
    // a big one. Quantised per band and per segment — a torn signal HOLDS an
    // offset, it does not wobble.
    float slice = floor(vUV.y * uRes.y / max(4.0, 7.0 * uScale));
    float tear = (hash11(slice * 1.73 + segL * 3.11 + fi * 17.3) - 0.5)
               * gch * 0.9 * hf.x;
    vec2 p = (vUV - ctr) * uRes - vec2(tear, 0.0);

    // No draw-in wipe for drifting boxes: they carry their colour as they hop.
    float drawA = 1.0, cur = 0.0;

    float soft = max(1.5, uSoft * min(uRes.x, uRes.y) * 0.05);
    vec2 q = abs(p) - hf;
    float d = max(q.x, q.y);
    // Dropped bands: gaps in the signal while it re-acquires.
    float band = step(hash11(slice * 5.19 + segL * 2.71 + fi * 9.7), 1.0 - 0.3 * gch);
    float m = (1.0 - smoothstep(-soft, soft, d)) * lifeA * band;
    if (m > mBest) {
      mBest = m;
      ctrBest = ctr;
      tintBest = floor(hash11(fi * 4.99 + uSeed * 17.0 + 5.0) * 3.0); // raw|thermal|ice
      drawBest = drawA;
      gchBest = gch;
      curBest = cur;
    }

    // Corner brackets hugging the window edge + plus-ticks just outside.
    vec2 aq = abs(p);
    float arm = min(hf.x, hf.y) * 0.34;
    float vA = step(abs(aq.x - hf.x), lw) * step(hf.y - arm, aq.y) * step(aq.y, hf.y + lw);
    float hA = step(abs(aq.y - hf.y), lw) * step(hf.x - arm, aq.x) * step(aq.x, hf.x + lw);
    marks = max(marks, max(vA, hA) * lifeA);
    vec2 dc = aq - hf - vec2(7.0 * uScale);
    float plus = max(step(abs(dc.x), lw) * step(abs(dc.y), 5.0 * uScale),
                     step(abs(dc.y), lw) * step(abs(dc.x), 5.0 * uScale));
    marks = max(marks, plus * 0.8 * lifeA);
  }

  // ── 5: chromatic analysis inside the winning window ──
  vec3 winCol = vec3(g);
  if (mBest > 0.001) {
    vec2 dir = vUV - ctrBest;
    dir = dot(dir, dir) > 1e-8 ? normalize(dir) : vec2(1.0, 0.0);
    // The chromatic fringe blows out during the tear — the RGB split IS the
    // glitch here, so it rides the same burst as the slice displacement.
    vec2 co = dir * (uChroma * 5.0 * uScale * (1.0 + 5.0 * gchBest)) / uRes;
    vec3 c = vec3(srcAt(suv + co).r, srcAt(suv).g, srcAt(suv - co).b);
    if (tintBest > 1.5) {        // ice — cold spectral scan
      c = vec3(pow(c.r, 3.0) * 0.45, pow(c.g, 1.35) * 0.8, pow(c.b, 0.5));
    } else if (tintBest > 0.5) { // thermal — hot signature
      c = vec3(pow(c.r, 0.5), pow(c.g, 1.6) * 0.62, pow(c.b, 3.2) * 0.4);
    }
    winCol = c * 1.08;
  }

  // Composite: the window's colour is revealed by its own draw-in (drawBest) over
  // the grey x-ray; the hot drawing front glows only inside the window.
  vec3 col = mix(vec3(g), winCol, mBest * drawBest);
  col += vec3(0.6, 0.95, 1.0) * curBest * mBest * 0.9;

  // The same frame WITHOUT the readings on it: bare x-ray grade, no scan
  // windows, no overlay, no crosses. This is the substrate the marks are drawn
  // on, and carrying it alongside is what lets Coverage stage them (see the
  // composite at the end of main() and covStages in coverage.ts).
  vec3 plate = vec3(g);

  // ── 6: ASCII conversion — glyph stamp carries the forensic value ──
  if (ascii) {
    float lum = dot(col, LUMA);
    vec2 f = fract(pxl / cellPx);
    ivec2 gc = ivec2(floor(f * vec2(6.0, 7.0))); // 5x5 glyph in a 6x7 cell
    float bit = 0.0;
    if (gc.x < 5 && gc.y > 0 && gc.y < 6) {
      int idx = int(clamp(lum, 0.0, 0.999) * 9.0);
      int b = (gc.y - 1) * 5 + (4 - gc.x);
      bit = float((GLYPHS[idx] >> uint(b)) & 1u);
    }
    col = min(col * 1.25, vec3(1.0)) * bit;
    plate = min(plate * 1.25, vec3(1.0)) * bit;   // same glyph, no readings
  }

  // ── 7: diagnostic overlay ──
  vec3 ink = vec3(0.93);
  col = mix(col, ink, marks * uOverlay);

  // Registration crosses inset in the four frame corners.
  {
    vec2 q = min(pxl, uRes - pxl);
    vec2 dc = q - vec2(20.0 * uScale);
    float plus = max(step(abs(dc.x), lw) * step(abs(dc.y), 6.0 * uScale),
                     step(abs(dc.y), lw) * step(abs(dc.x), 6.0 * uScale));
    col = mix(col, ink, plus * uOverlay * 0.7);
  }

  // Faint scanline texture — grade, so the plate takes it too.
  float scan = 1.0 - uOverlay * 0.05 * (0.5 + 0.5 * sin(pxl.y * 3.14159 / (2.0 * uScale)));
  col *= scan;
  plate *= scan;

  // ── 8: sensor noise, heavier in the shadows ──
  if (uNoise > 0.001) {
    // Sensor noise re-scatters at a rate set by the depth (a hash field has no
    // partial amplitude — see the same note in lofi.ts); at 0 the grain is the
    // still frame's fixed dust.
    float nt = floor(t * 24.0 * amt);
    float n = hash21(pxl + vec2(fract(nt * 0.7317) * 911.0, fract(nt * 0.4177) * 547.0));
    float lm = dot(col, LUMA);
    vec3 sensor = vec3((n - 0.5) * uNoise * mix(0.22, 0.07, clamp(lm * 1.8, 0.0, 1.0)));
    col += sensor;
    plate += sensor;
  }

  // Quiet lab-monitor vignette.
  vec2 vc = vUV - 0.5;
  float vig = 1.0 - 0.22 * smoothstep(0.12, 0.6, dot(vc, vc));
  col *= vig;
  plate *= vig;

  // Master mix against the untouched (tone-piped) source.
  // COVERAGE: in/out gate on the pixel (see coverage.ts) — full analysis inside
  // the covered region, untouched source outside. uIntensity stays the engine's
  // own look control; coverage no longer rides it as a global fade.
  //
  // Staged (covStages): the READINGS — spectral windows, diagnostic overlay,
  // registration crosses, the drawing front — are the marks and land first,
  // straight onto the photo, carried as the difference between the full frame
  // and the bare plate. The X-RAY GRADE itself (grey conversion, scanlines,
  // vignette) is the substrate and washes in behind them over the back half of
  // the slider. Gating both together turned the whole covered region grey
  // before a single reading was drawn.
  vec3 srcPix = srcAt(vUV);
  float sLum = dot(srcPix, LUMA);
  vec3 plateI = mix(srcPix, plate, uIntensity);
  vec3 colI = mix(srcPix, col, uIntensity);
  vec3 base = mix(srcPix, plateI, uCovSub);
  outColor = vec4(clamp(base + (colI - plateI) * srcCovGate(vUV, sLum), 0.0, 1.0), 1.0);
}
```

#### Shader #06 — `01jpk1hfnhssj.js` (module `unknown`, lines `80-340`)

Context: `76028),N=e.i(72632),j=e.i(88999),H=e.i(63238),Y=e.i(11339),K=e.i(79665),J=e.i(1353),Q=e.i(97219),Z=e.i(93344);   let ee=`
```glsl
#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_spread;
uniform float u_bias;
uniform float u_angle;
uniform float u_perspective;
uniform float u_count;
uniform float u_dispersion;
uniform float u_dispersionShift;
uniform float u_dispersionColor;
uniform float u_focusCenter;
uniform float u_focusEdges;
uniform float u_swirl;
uniform float u_noise;
uniform float u_noiseFrequency;
uniform float u_noiseOffset;
uniform float u_lensBulge;
uniform float u_lensCircle;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_imageX;
uniform float u_imageY;

in vec2 v_imageUV;

out vec4 fragColor;

${Z.declarePI}
${Z.proceduralHash21}
${Z.rotation2}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.));
  float d = hash21(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float getUvFrame(vec2 uv) {
  vec2 invAA = 1. / clamp(fwidth(uv), 1e-5, .02);
  vec2 lo = clamp(uv * invAA + .5, 0., 1.);
  vec2 hi = clamp((1. - uv) * invAA + .5, 0., 1.);
  return lo.x * hi.x * lo.y * hi.y;
}

vec4 sampleOverWhite(vec2 uv) {
  vec4 img = texture(u_image, uv);
  float cover = img.a * getUvFrame(uv);
  vec3 colorOverWhite = mix(vec3(1.), img.rgb, cover);
  return vec4(colorOverWhite, cover);
}

vec3 hueColor(float hue) {
  vec3 rgb = clamp(abs(mod(hue * 6. + vec3(0., 4., 2.), 6.) - 3.) - 1., 0., 1.);
  rgb = rgb * rgb * (3. - 2. * rgb);
  return rgb;
}
                                            
float boxInradius() {
  return .5 * min(u_imageAspectRatio, 1.);
}

float boxOutradius() {
  return .5 * length(vec2(u_imageAspectRatio, 1.));
}

float spreadReach() {
  return .7 * pow(u_spread, 1.3 + 2.7 * u_spread);
}

float innerCircleMask(float radius, float inradius) {
  return 1. - smoothstep(.5 * inradius, 1.1 * inradius, radius);
}

float dispersionCurve(float t, float biasPow) {
  float mirroredT = u_bias < 0. ? 1. - t : t;
  float curved = pow(mirroredT, biasPow);
  return u_bias < 0. ? 1. - curved : curved;
}

vec2 getSpread(vec2 fromCenter, float radius, vec2 warpedUV, float edgeAA, float inradius, float outradius, float reach, out float outStrength) {
  float angleRad = radians(u_angle);
  vec2 uniformDir = vec2(cos(angleRad), sin(angleRad));

  float invInradius = 1. / inradius;
  vec2 radialDir = fromCenter * invInradius;
  float maxLen = (outradius + reach) * invInradius;
  float radialLen = radius * invInradius;
  if (radialLen > maxLen) radialDir *= maxLen / radialLen;
  vec2 spreadDir = mix(uniformDir, radialDir, u_perspective);

  float bandProximity = smoothstep(inradius * .8, inradius, radius);
  float lensCircleMaxing = bandProximity * u_lensCircle * u_lensCircle * u_lensCircle;
  spreadDir = mix(spreadDir, radialDir, lensCircleMaxing);

  vec2 warpedAbs = abs(warpedUV - .5);
  float inner = mix(1., smoothstep(0., mix(inradius, outradius, u_focusCenter), radius), u_focusCenter);
  float boxDist = max(warpedAbs.x, warpedAbs.y) * 2.;
  float outer = mix(1., 1. - min(boxDist, 1.), u_focusEdges);
  float strength = inner * outer;

  strength *= mix(1., mix(.15, .03, max(-u_lensBulge, 0.)), lensCircleMaxing);

  vec2 outside = max(warpedAbs - .5, 0.);
  float margin = max(reach * length(spreadDir) * (1. - u_lensCircle), edgeAA);
  strength *= 1. - smoothstep(0., margin, length(outside));

  outStrength = strength;
  vec2 axis = spreadDir * (reach * strength);

  if (u_noise > 0.) {
    float turn = (valueNoise(fromCenter * u_noiseFrequency * 18. + u_noiseOffset * 30.) - .5) * 2. * u_noise;
    float cs = cos(turn), sn = sin(turn);
    axis = mat2(cs, -sn, sn, cs) * axis;
  }

  axis.x /= u_imageAspectRatio;
  return axis;
}

vec2 lensWarp(vec2 fromCenter, float radius, float inradius, out float bulgeFade) {
  bulgeFade = 1.;
  if (u_lensBulge == 0. && u_lensCircle <= 0.) return fromCenter;
  if (radius < 1e-5) return fromCenter;
  
  float r = radius;

  if (u_lensBulge != 0.) {
    float rn = radius / inradius;
    float bulge = abs(u_lensBulge) * (u_lensBulge > 0. ? 1.4 : 1.2);
    if (u_lensBulge > 0.) bulgeFade = 1. - smoothstep(1.45, 1.53, rn * bulge);
    float map = u_lensBulge > 0.
      ? tan(min(rn * bulge, 1.53)) / tan(bulge)
      : atan(rn * tan(bulge)) / bulge;
    float bulgeScale = map / rn;
    fromCenter *= bulgeScale;
    r *= bulgeScale;
  }

  if (u_lensCircle > 0.) {
    vec2 dir = fromCenter / max(r, 1e-5);
    vec2 halfBox = vec2(u_imageAspectRatio, 1.) * .5;
    float rBox = min(halfBox.x / max(abs(dir.x), 1e-4), halfBox.y / max(abs(dir.y), 1e-4));
    float band = inradius * mix(.03, .2, .5 * (u_lensBulge + 1.));
    float innerEdge = inradius - band;
    float over = smoothstep(0., 1., (r - innerEdge) / band);
    float g = r + (rBox - inradius) * pow(over, 14.);
    fromCenter = dir * mix(r, g, u_lensCircle);
  }

  return fromCenter;
}

void main() {
  vec2 uv = v_imageUV;

  float invAspect = 1. / u_imageAspectRatio;
  float inradius = boxInradius();
  float outradius = boxOutradius();
  float reach = spreadReach();

  vec2 fromCenter = uv - .5;
  fromCenter.x *= u_imageAspectRatio;
  float radius = length(fromCenter);

  float bulgeFade;
  vec2 warpedFromCenter = lensWarp(fromCenter, radius, inradius, bulgeFade);
  vec2 baseUV = vec2(warpedFromCenter.x * invAspect, warpedFromCenter.y) + .5;

  vec2 baseDerivative = fwidth(baseUV);
  float edgeAA = clamp(2. * max(baseDerivative.x, baseDerivative.y), .001, .02);

  float spreadStrength;
  vec2 spreadAxis = getSpread(fromCenter, radius, baseUV, edgeAA, inradius, outradius, reach, spreadStrength);

  vec2 grainUV = vec2(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    vec2 dudx = dFdx(v_imageUV);
    vec2 dudy = dFdy(v_imageUV);
    grainUV = (v_imageUV - .5) * (.8 / vec2(length(dudx), length(dudy))) + .5;
  }

  if (u_grainMixer > 0.) {
    float grainSeed = valueNoise(grainUV);
    vec2 jit = fract(grainSeed * vec2(157.31, 113.57)) * 2. - 1.;
    spreadAxis += jit * .3 * u_grainMixer * length(spreadAxis);
  }

  float count = floor(u_count);
  int countInteger = int(count);

  float invCount = 1. / count;
  float invSpan = 1. / max(count - 1., 1.);
  float hueBase = u_dispersionColor + .5;
  float biasPower = 1. + 2. * abs(u_bias);
  vec2 tapBias = .5 - vec2(u_imageX, u_imageY);

  float centerAmount = clamp(1. - u_dispersionShift, 0., 1.);
  float edgesAmount = clamp(1. + u_dispersionShift, 0., 1.);
  float dispersion = u_dispersion * mix(edgesAmount, centerAmount, innerCircleMask(radius, inradius));
  float dispersionPower = pow(dispersion, .8);

  float warpedRadius = length(warpedFromCenter);
  float swirlAngle = u_swirl * .4 * PI * spreadStrength * u_spread * min(1., inradius / max(warpedRadius, 1e-4));

  vec3 colorSum = vec3(0.);
  vec3 weightSum = vec3(0.);
  float coverSum = 0.;

  for (int i = 0; i < 50; i++) {
    if (i >= countInteger) break;

    float layer = float(i);
    float hue = hueBase + layer * invCount;

    float spread = layer * invSpan;
    if (u_bias != 0.) spread = dispersionCurve(spread, biasPower);

    // mix(axis, -axis, spread) is axis scaled by the signed position along the fan
    float fanPos = 1. - 2. * spread;
    vec2 tapUV = baseUV + spreadAxis * fanPos - .5;

    if (u_swirl != 0.) {
      tapUV.x *= u_imageAspectRatio;
      tapUV = rotate(tapUV, swirlAngle * fanPos);
      tapUV.x *= invAspect;
    }

    vec4 tap = sampleOverWhite(tapUV + tapBias);
    vec3 weight = 1. - dispersionPower * hueColor(hue);

    colorSum += tap.rgb * weight;
    weightSum += weight;
    coverSum += tap.a;
  }

  vec3 color = colorSum / max(weightSum, 1e-4);
  float coverAvg = coverSum * invCount;

  float ground = min(color.r, min(color.g, color.b));
  float alpha = max(coverAvg, 1. - ground);
  vec3 premult = max(color - (1. - alpha), 0.);
  fragColor = vec4(premult, alpha) * bulgeFade;

  if (u_grainOverlay > 0.) {
    float grain = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grain = mix(grain, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grain = pow(grain, 1.3);
    float grainV = grain * 2. - 1.;
    float grainStrength = pow(u_grainOverlay * abs(grainV), .8) * fragColor.a;
    fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);
  }
}
```

#### Shader #07 — `01jpk1hfnhssj.js` (module `unknown`, lines `340-393`)

Context: `gColor.a;     fragColor.rgb = mix(fragColor.rgb, vec3(step(0., grainV)) * fragColor.a, .35 * grainStrength);   } } `,et=`
```glsl
#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_imageUV;

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}
```

#### Shader #08 — `01jpk1hfnhssj.js` (module `unknown`, lines `428-593`)

Context: `e.save(),c(-u,s,1+.03*l),e.drawImage(f,0,0),e.restore(),e.restore()   }   var eT=e.i(38848),eR=e.i(85537);   let ek=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;      // output size in device px
uniform vec2  uTexel;    // 1 / uRes
uniform float uScale;    // export scale (1 on screen)
uniform float uPhase;    // animation loop phase 0..1 (0 when still)
uniform float uAnim;     // animation amount 0..1 (0 when still)
uniform float uContrast; // global contrast factor (1 = neutral)
uniform float uBright;   // global brightness offset
uniform vec2  uDir;      // Animation Style direction, unit vector, y down
uniform float uDirMode;  // 0 linear, 1 out from centre, 2 in to centre, 3 uniform

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;
const vec3  LUMA = vec3(0.299, 0.587, 0.114);

// --- source -----------------------------------------------------------------
vec3 tone(vec3 c) { return clamp((c - 0.5) * uContrast + 0.5 + uBright, 0.0, 1.0); }
vec3 srcRaw(vec2 uv) { return texture(uSrc, clamp(uv, 0.0, 1.0)).rgb; }
vec3 src(vec2 uv) { return tone(srcRaw(uv)); }
float luma(vec3 c) { return dot(c, LUMA); }
float lum(vec2 uv) { return luma(src(uv)); }

// Display-px coordinates: identical feature size on screen and in exports.
vec2 PX() { return vUV * uRes / uScale; }
vec2 pxStep(float n) { return uTexel * n * uScale; }
float aspect() { return uRes.x / uRes.y; }
// uv with x scaled by aspect, for round shapes.
vec2 sq(vec2 uv) { return vec2(uv.x * aspect(), uv.y); }

// --- hash / noise -----------------------------------------------------------
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2  hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3  hash32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s;
}
float fbm3(vec2 p) {
  float s = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * vnoise(p); p = r * p * 2.03 + 17.1; a *= 0.5; }
  return s / 0.875;
}
// Domain-warped fbm, the "smoke / marble / fluid" field.
float warpfbm(vec2 p, float k, float t) {
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));
  vec2 r = vec2(fbm(p + k * q + vec2(1.7, 9.2) + t), fbm(p + k * q + vec2(8.3, 2.8)));
  return fbm(p + k * r);
}

// Voronoi: x = distance to nearest, y = distance to edge, zw = cell id.
vec4 voronoi(vec2 p) {
  vec2 n = floor(p), f = fract(p);
  vec2 mg, mr; float md = 8.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float ed = 8.0;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
    vec2 g = mg + vec2(float(i), float(j));
    vec2 r = g + hash22(n + g) - f;
    if (dot(mr - r, mr - r) > 0.00001) ed = min(ed, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec4(sqrt(md), ed, n + mg);
}

// --- colour -----------------------------------------------------------------
vec3 hsv2rgb(vec3 c) { vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0); return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y); }
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x);
}
// Thin-film / iridescence palette, t in turns.
vec3 iridescent(float t) { return 0.5 + 0.5 * cos(TAU * (t + vec3(0.0, 0.33, 0.67))); }
vec3 sat(vec3 c, float s) { return mix(vec3(luma(c)), c, s); }
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
vec3 overlay(vec3 a, vec3 b) { return mix(2.0 * a * b, 1.0 - 2.0 * (1.0 - a) * (1.0 - b), step(0.5, a)); }
vec3 softlight(vec3 a, vec3 b) { return mix(a - (1.0 - 2.0 * b) * a * (1.0 - a), a + (2.0 * b - 1.0) * (sqrt(a) - a), step(0.5, b)); }
vec3 multiply(vec3 a, vec3 b) { return a * b; }
float sstep(float e, float w, float x) { return smoothstep(e - w, e + w, x); }

// --- motion -----------------------------------------------------------------
// Every helper here is phrased in uPhase alone and returns the STILL value when
// uAnim is 0 (the runner sends uPhase = 0 then), so Intensity 0 is frame-
// identical to animation off, and frame(p = 0) == frame(p = 1): exports loop.
float A() { return uAnim; }
// A whole-turn sine: k must be a whole number for the loop to close.
float wave(float k) { return sin(TAU * uPhase * k); }
float wave01(float k) { return 0.5 - 0.5 * cos(TAU * uPhase * k); }
// A circular offset through a noise domain: drifts without ever repeating
// visibly, and is back where it started at p = 1.
vec2 orbit(float r) { return (vec2(cos(TAU * uPhase), sin(TAU * uPhase)) - vec2(1.0, 0.0)) * r * uAnim; }
// Stepped frames for hand-made "boil": n whole frames per loop.
float boil(float n) { return floor(uPhase * n); }
// Travel along the Animation Style direction, as a 0..1 sweep position for a
// point, so a front can be placed with fract(sweep(uv) - uPhase).
float sweep(vec2 uv) {
  vec2 c = uv - 0.5;
  if (uDirMode < 0.5) return dot(c, uDir) / (abs(uDir.x) + abs(uDir.y) + 1e-4) + 0.5;
  float r = length(c * vec2(aspect(), 1.0)) / length(vec2(aspect(), 1.0) * 0.5);
  return uDirMode < 1.5 ? r : uDirMode < 2.5 ? 1.0 - r : 0.5;
}
// One-way flow through fbm that still loops: two copies of the field travel
// by vel per loop and crossfade, the second starting where the first began.
// Variance is restored across the fade so the texture never goes soft.
float flowFbm(vec2 p, vec2 vel) {
  float s = uPhase;
  vec2 v = vel * uAnim;
  float a = fbm(p + v * s) - 0.5;
  float b = fbm(p + v * (s - 1.0)) - 0.5;
  return 0.5 + ((1.0 - s) * a + s * b) / sqrt((1.0 - s) * (1.0 - s) + s * s);
}

// --- filters ----------------------------------------------------------------
// 12-tap disc blur, radius in display px.
vec3 blur(vec2 uv, float r) {
  vec2 s = pxStep(r);
  vec3 c = src(uv) * 0.2;
  float w = 0.2;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996; float d = sqrt((float(i) + 0.5) / 12.0);
    vec2 o = vec2(cos(a), sin(a)) * d * s;
    float k = 1.0 - d * 0.5;
    c += src(uv + o) * k; w += k;
  }
  return c / w;
}
// Luma gradient (Sobel), spacing in display px.
vec2 grad(vec2 uv, float r) {
  vec2 s = pxStep(r);
  float tl = lum(uv + vec2(-s.x, -s.y)), t = lum(uv + vec2(0, -s.y)), tr = lum(uv + vec2(s.x, -s.y));
  float l  = lum(uv + vec2(-s.x, 0)),                                   rr = lum(uv + vec2(s.x, 0));
  float bl = lum(uv + vec2(-s.x, s.y)),  b = lum(uv + vec2(0, s.y)),  br = lum(uv + vec2(s.x, s.y));
  return vec2(tr + 2.0 * rr + br - tl - 2.0 * l - bl, bl + 2.0 * b + br - tl - 2.0 * t - tr);
}
float edge(vec2 uv, float r) { return length(grad(uv, r)); }

// --- surface ----------------------------------------------------------------
float grain(float amt) { vec2 p = floor(PX() * uScale); return (hash12(p + floor(uPhase * 24.0) * 13.7) - 0.5) * amt; }
// Fibrous paper tooth, 0..1 around 0.5.
float paperTooth(vec2 uv) {
  vec2 p = uv * uRes / uScale;
  return vnoise(p * 0.45) * 0.5 + vnoise(p * vec2(0.12, 1.4)) * 0.3 + hash12(floor(p)) * 0.2;
}
```

#### Shader #09 — `01jpk1hfnhssj.js` (module `unknown`, lines `593-593`)

Context: `>(e.includes(t)||console.warn("shaderFx: seed hook missing for",t),e.replace(t,r)),ek.replace("uniform float uDirMode;",`
```glsl
uniform float uDirMode;\nuniform float uSeed;     // the effect's Seed
```

#### Shader #10 — `01jpk1hfnhssj.js` (module `unknown`, lines `593-600`)

Context: `,r)),ek.replace("uniform float uDirMode;","uniform float uDirMode;\nuniform float uSeed;     // the effect's Seed")),eC=`
```glsl
#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
```

#### Shader #11 — `01jpk1hfnhssj.js` (module `unknown`, lines `601-638`)

Context: `id main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,eU= {     oilpool:`
```glsl
// Oil pool: a petrol film over the picture, rainbow bands strongest where it
// lies flat and bright.
vec4 effect(vec2 uv) {
  vec3 c = src(uv);
  float l = luma(c);
  // Motion, "the slick swirls": the film drifts on a slow eddy and its
  // thickness rolls, so the rainbow bands slide across the picture and back.
  float thick = fbm(sq(uv) * u_scale * 2.0 + orbit(0.9)) * 1.5 + l * 0.8;
  vec3 film = iridescent(thick * u_bands * 2.0 + A() * 0.35 * sin(TAU * uPhase));
  float flat_ = 1.0 - smoothstep(0.05, 0.4, edge(uv, 2.0));
  float m = u_strength * (0.35 + 0.65 * flat_) * (0.4 + 0.6 * l);
  vec3 col = mix(c, softlight(c, film), m);
  col = mix(col, screen(col, film * 0.35), m * 0.6);
  // Puddle Islands: the film tears into separate slicks drifting with it.
  // Between them the water is bare, dark and clear; a bright meniscus rims
  // each island where the oil's edge curls up and catches the sky.
  if (u_islands > 0.0) {
    float ik = u_scale * 3.2;
    vec2 ip = sq(uv) * ik + vec2(7.3, 2.9) + orbit(0.9);
    float e1 = uScale / uRes.y * ik;
    float f0 = fbm3(ip);
    float gl = length(vec2(fbm3(ip + vec2(e1, 0.0)) - f0, fbm3(ip + vec2(0.0, e1)) - f0)) + 1e-5;
    float th = mix(0.22, 0.56, u_islands);
    // Signed distance to the island's edge in display px, positive inside.
    float dpx = (f0 - th) / gl;
    float inside = smoothstep(-0.8, 0.8, dpx);
    vec3 water = c * vec3(0.36, 0.40, 0.45) + vec3(0.012, 0.016, 0.022);
    float rim = exp(-(dpx - 1.2) * (dpx - 1.2) / 1.6);
    float sheen = exp(-max(dpx, 0.0) / 9.0) * inside;
    vec3 lip = mix(vec3(1.0, 0.99, 0.96), film, 0.3);
    col = mix(water, col, inside);
    col = mix(col, screen(col, film * 0.6), sheen * 0.5);
    col *= 1.0 - exp(-(dpx + 2.0) * (dpx + 2.0) / 3.0) * 0.35;
    col = mix(col, lip, rim * 0.8);
  }
  return vec4(col, 1.0);
}
```

#### Shader #12 — `01jpk1hfnhssj.js` (module `unknown`, lines `638-675`)

Context: `(-(dpx + 2.0) * (dpx + 2.0) / 3.0) * 0.35;     col = mix(col, lip, rim * 0.8);   }   return vec4(col, 1.0); }`,anodized:`
```glsl
// Anodized titanium: the oxide layer turns the tones into bronze, violet, blue
// and gold, over a brushed metal grain.
vec4 effect(vec2 uv) {
  float l = lum(uv);
  float brush = vnoise(PX() * vec2(0.02, 1.2)) * 0.12 * u_brush;
  // Motion, "the anodising current": the voltage rises and falls, so the oxide
  // colours climb through the sequence and back; a brushed sheen glides along.
  float t = l * 0.55 + u_shift + brush + A() * 0.12 * sin(TAU * uPhase);
  // Interference sequence of titanium anodising.
  vec3 a = vec3(0.55, 0.42, 0.25), b = vec3(0.38, 0.22, 0.55), cc = vec3(0.15, 0.35, 0.85), d = vec3(0.45, 0.8, 0.95), e = vec3(0.95, 0.85, 0.45);
  float s = fract(t) * 4.0;
  vec3 col = s < 1.0 ? mix(a, b, s) : s < 2.0 ? mix(b, cc, s - 1.0) : s < 3.0 ? mix(cc, d, s - 2.0) : mix(d, e, s - 3.0);
  col *= 0.55 + 0.75 * l;
  col += pow(l, 6.0) * 0.4 * u_metal;
  col = mix(col, col * (0.9 + brush * 2.0), u_metal);
  float sx = uv.x - mix(-0.3, 1.3, uPhase);
  col += vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  // Torch Rings: a torch was held to one spot of the sheet. The oxide grows
  // thickest at the hot point and thins outward, so the interference colours
  // ring out from it (straw, bronze, purple, blue, teal) over the tone; near
  // the heat the colour passes smoothly round the sequence instead of snapping.
  if (u_torch > 0.0) {
    vec2 tq = (uv - vec2(0.7, 0.34)) * vec2(aspect(), 1.0);
    float tr = length(tq) * (1.0 + (fbm3(sq(uv) * 2.6 + 4.1) - 0.5) * 0.22);
    float heat = 1.0 - smoothstep(0.0, 0.62, tr);
    float hk = heat * u_torch;
    float tt = t + hk * (1.7 - l * 0.25);
    float s2 = fract(tt) * 4.0;
    vec3 c2 = s2 < 1.0 ? mix(a, b, s2) : s2 < 2.0 ? mix(b, cc, s2 - 1.0) : s2 < 3.0 ? mix(cc, d, s2 - 2.0) : mix(d, e, s2 - 3.0);
    c2 = mix(c2, a, smoothstep(3.6, 4.0, s2) * smoothstep(0.0, 0.3, hk));
    c2 *= 0.55 + 0.75 * l;
    c2 += pow(l, 6.0) * 0.4 * u_metal;
    c2 = mix(c2, c2 * (0.9 + brush * 2.0), u_metal);
    col = c2 + vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  }
  return vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #13 — `01jpk1hfnhssj.js` (module `unknown`, lines `678-742`)

Context: `.4 + brush * 3.0) * u_metal * A();   }   return vec4(clamp(col, 0.0, 1.0), 1.0); }`   },eE= {     ... {       cyanotype:`
```glsl
vec4 effect(vec2 uv) {
  // Motion, "the wash": the tray rocks and a sheet of water slides across the
  // print and back, along the Animation Style direction. Under the water the
  // paper is wet: the view refracts through small ripples, the blue reads
  // deeper, and a bright sheen rides the crest.
  float crest = 0.5 + 0.62 * sin(TAU * uPhase);
  float wobble = (fbm(sq(uv) * 3.0 + orbit(0.5)) - 0.5) * 0.25;
  float sw = sweep(uv) - crest + wobble;
  float wet = A() * smoothstep(0.22, 0.0, abs(sw));
  // Shallow-water ripples: noise-shaped, so they read as water, not lines.
  vec2 wq = sq(uv) * 14.0 + orbit(1.2);
  float h0 = fbm(wq), hx = fbm(wq + vec2(0.08, 0.0)), hy = fbm(wq + vec2(0.0, 0.08));
  vec2 slope = vec2(hx - h0, hy - h0) / 0.08;
  uv += slope * 0.004 * wet;
  // Bleed: the iron salts wick into the fibres, so the print is a little soft.
  vec3 c = mix(src(uv), blur(uv, 2.5), u_bleed);
  float l = luma(c);
  if ((0.0) > 0.5) l = 1.0 - l;
  // Sun exposure bends the curve: more sun, deeper blue further up the tones.
  l = pow(l, u_exposure);
  // The process is steep: shadows print solid, anything past the upper mids
  // stays bare paper. Midpoint ~0.42 (fitted to a real sun-print response).
  float d = 1.0 - smoothstep(0.22, 0.64, l);
  // Rinse streaks: the wash in the tray ran unevenly, so long vertical runs
  // of the blue rinsed out paler, each starting where the water broke over
  // the sheet and running on down it. Only iron that took colour can lose it:
  // bare paper is untouched, the mid blues lose the most, and a faint darker
  // tide marks where the loosened blue settled at a run's edge.
  if (u_rinse > 0.0) {
    vec2 rp = PX();
    float runs = vnoise(vec2(rp.x / 70.0, rp.y / 900.0)) * 0.6
               + vnoise(vec2(rp.x / 23.0 + 5.0, rp.y / 420.0)) * 0.28
               + vnoise(vec2(rp.x / 7.0 + 9.0, rp.y / 180.0)) * 0.12;
    float start = vnoise(vec2(rp.x / 90.0, 7.0)) * 0.75 * uRes.y / uScale;
    float streak = smoothstep(0.52, 0.7, runs) * smoothstep(start, start + 160.0, rp.y);
    float mid = smoothstep(0.0, 0.3, d) * (1.0 - 0.45 * smoothstep(0.55, 1.0, d));
    float tide = streak * (1.0 - streak) * 4.0;
    d *= 1.0 - u_rinse * (0.7 * streak - 0.12 * tide) * mid;
  }
  // Prussian blue; Blue Depth runs from a washed slate to near-black navy.
  vec3 prussian = vec3(0.0, 0.105, 0.303) * mix(1.55, 0.75, u_blue) / 1.03;
  prussian += vec3(0.06, 0.07, 0.06) * (1.0 - u_blue);
  // Paper Age: fresh white rag toward old cream.
  vec3 paper = mix(vec3(0.965, 0.955, 0.89), vec3(0.925, 0.90, 0.77), u_age);
  prussian = mix(prussian, prussian + vec3(0.05, 0.05, 0.02), max(u_age - 0.5, 0.0));
  vec3 col = mix(paper, prussian, d);
  // Paper tooth: lifts the blue in the hollows, a faint fibre in the white.
  float t = paperTooth(uv) - 0.5;
  col += t * u_paper * mix(0.05, 0.2, d);
  // Uneven coating: a slow wash in the density.
  col = mix(col, col * (0.9 + 0.2 * fbm(sq(uv) * 3.0)), u_paper * d);
  // Brushed edge: the sensitiser was painted on, so the frame is ragged.
  if (u_brush > 0.0) {
    vec2 q = min(uv, 1.0 - uv);
    float m = min(q.x * aspect(), q.y);
    float rag = fbm(sq(uv) * vec2(6.0, 30.0)) * 0.06 + fbm(sq(uv) * 40.0) * 0.02;
    float inside = smoothstep(0.0, 0.01, m - u_brush * 0.12 + rag * u_brush);
    col = mix(paper + t * 0.04, col, inside);
  }
  col = mix(col, col * vec3(0.84, 0.9, 1.0), wet * 0.5);
  // Sheen where the ripple faces the light.
  col += vec3(0.92, 0.96, 1.0) * smoothstep(0.8, 0.97, dot(normalize(vec3(-slope, 1.5)), normalize(vec3(-0.5, -0.6, 0.6)))) * wet * 0.14;
  return vec4(col, 1.0);
}
```

#### Shader #14 — `01jpk1hfnhssj.js` (module `unknown`, lines `742-787`)

Context: `(normalize(vec3(-slope, 1.5)), normalize(vec3(-0.5, -0.6, 0.6)))) * wet * 0.14;   return vec4(col, 1.0); }`,hexhalftone:`
```glsl
// Hexagonal halftone: dots on a hex lattice, sized by ink coverage.
vec4 hhBody(vec2 uv, float shape) {
  float cell = u_size;
  vec2 p = PX() / cell;
  // Motion, "the screen breathes": the lattice rocks on its centre and a pulse
  // rolls outward through the dot sizes, like a halftone screen being tuned.
  float a = radians(u_angle + 12.0 * A() * sin(TAU * uPhase));
  vec2 pc = PX() - uRes / uScale * 0.5;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * (pc / cell);
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 ga = mod(p, r) - h, gb = mod(p - h, r) - h;
  vec2 g = dot(ga, ga) < dot(gb, gb) ? ga : gb;
  vec2 cen = p - g;
  cen = mat2(cos(a), sin(a), -sin(a), cos(a)) * cen;
  vec2 cuv = (cen * cell + uRes / uScale * 0.5) * uScale / uRes;
  float ink = 1.0 - lum(cuv);
  ink = clamp((ink - 0.5) * (1.0 + (0.4)) + 0.5, 0.0, 1.0);
  float dist = length((cuv - 0.5) * vec2(aspect(), 1.0));
  float pulse = sin(dist * 9.0 - TAU * uPhase * 2.0);
  float rad = sqrt(ink) * 0.62 * (1.0 + A() * 0.28 * pulse);
  float aa = 1.2 / (cell * uScale);
  float dotm = 1.0 - smoothstep(rad - aa, rad + aa, length(g));
  // Dot Shape: the round dot squares up into a hexagon on the lattice's own
  // axes, holding the same ink area, and stops growing a hair short of the
  // cell wall, so the darks tile into a solid honeycomb with thin paper seams.
  if (shape > 0.0) {
    vec2 ag = abs(g);
    float hexd = max(ag.x, dot(ag, vec2(0.5, 0.8660254)));
    float seam = max(0.75, cell * 0.045) / cell;
    float apo = min(rad * 0.9523, 0.5 - seam);
    float sd = mix(length(g) - rad, hexd - apo, shape);
    dotm = 1.0 - smoothstep(-aa, aa, sd);
  }
  vec3 paper = mix(vec3(0.90, 0.87, 0.80), vec3(0.62, 0.57, 0.49), u_paper);
  paper += (paperTooth(uv) - 0.5) * 0.06;
  vec3 inkc = mix(vec3(0.12, 0.11, 0.10), src(cuv) * 0.85, u_color);
  return vec4(mix(paper, inkc, dotm), 1.0);
}
// Dot Shape 0 enters the body with a literal 0, so its code compiles away and
// the default is exactly the effect without it.
vec4 effect(vec2 uv) {
  if (u_shape > 0.0) return hhBody(uv, u_shape);
  return hhBody(uv, 0.0);
}
```

#### Shader #15 — `01jpk1hfnhssj.js` (module `unknown`, lines `787-854`)

Context: `out it. vec4 effect(vec2 uv) {   if (u_shape > 0.0) return hhBody(uv, u_shape);   return hhBody(uv, 0.0); }`,paperstock:`
```glsl
// Paper: the photo printed on crumpled, grainy stock. The sheet's creases are
// lit from one side, fibres show in the light areas, and the ink sinks a shade.
// Torn Edge: how far in from one side the tear runs, in display px, at a
// point t (display px) along that side: a slow wander, a ragged bite, and grit.
float psTear(float t, float k, float seed) {
  return k * (12.0 + 48.0 * fbm(vec2(t / 150.0, seed * 7.1)))
       + k * 9.0 * (vnoise(vec2(t / 11.0, seed * 3.3)) - 0.5)
       + k * 2.5 * (vnoise(vec2(t / 2.5, seed * 5.7)) - 0.5);
}
// The sheet was torn out. Each side tears its own ragged line, the split
// exposes a white fibrous lip of the paper's core, loose fibres stand off it,
// and beyond lies a near-black ground in the sheet's shadow. Returns what
// covers the print here and how much of it.
vec4 psTorn(float k) {
  vec2 TR = uRes / uScale;
  vec2 P = vUV * TR;
  float dL = P.x - psTear(P.y, k, 1.0);
  float dR = TR.x - P.x - psTear(P.y, k, 2.0);
  float dT = P.y - psTear(P.x, k, 3.0);
  float dB = TR.y - P.y - psTear(P.x, k, 4.0);
  float d = min(min(dL, dR), min(dT, dB));
  float taa = 0.7 / uScale;
  float lipW = (1.5 + 7.0 * vnoise(P / 23.0 + 8.0)) * smoothstep(0.0, 0.3, k);
  float inner = d - lipW + (vnoise(P * 0.7) - 0.5) * 2.0;
  float sheet = smoothstep(-taa, taa, d);
  float fuzz = smoothstep(0.62, 0.78, vnoise(P * 0.9 + 3.0)) * smoothstep(-4.0, 0.0, d);
  vec3 core = vec3(0.95, 0.94, 0.90) - (vnoise(P * 1.3) - 0.5) * 0.06;
  vec3 ground = vec3(0.05, 0.048, 0.045) * (0.9 + 0.2 * vnoise(P * 0.4));
  ground *= mix(0.45, 1.0, smoothstep(0.0, 22.0, -d));
  float a1 = 1.0 - smoothstep(-taa, taa, inner);
  float a2 = 1.0 - max(sheet, fuzz * 0.85);
  float cov = 1.0 - (1.0 - a1) * (1.0 - a2);
  return vec4((core * a1 * (1.0 - a2) + ground * a2) / max(cov, 1e-4), cov);
}
vec4 effect(vec2 uv) {
  // The tear is worked out first and laid over the print with a mix that is
  // exactly nothing at 0, so the default print is unchanged.
  vec4 torn = vec4(0.0);
  if (u_tear > 0.0) torn = psTorn(u_tear);
  vec2 p = sq(uv) * u_crumple_scale;
  // Crumple height field and its lit normal.
  float e = 0.004;
  float h  = fbm(p) + fbm(p * 2.7 + 5.0) * 0.35;
  float hx = fbm(p + vec2(e * u_crumple_scale * 10.0, 0.0)) + fbm((p + vec2(e * u_crumple_scale * 10.0, 0.0)) * 2.7 + 5.0) * 0.35;
  float hy = fbm(p + vec2(0.0, e * u_crumple_scale * 10.0)) + fbm((p + vec2(0.0, e * u_crumple_scale * 10.0)) * 2.7 + 5.0) * 0.35;
  vec3 n = normalize(vec3((h - hx) * 60.0 / max(u_flatness, 1.0), (h - hy) * 60.0 / max(u_flatness, 1.0), 1.0));
  // Motion, "the raking light": the lamp swings across the sheet and dips low
  // at each end of its arc, so the creases throw longer shadows as it passes.
  float swing = A() * sin(TAU * uPhase);
  float la = u_light_angle * TAU + swing * 1.4;
  vec3 L = normalize(vec3(cos(la), sin(la), mix(0.2, 2.5, u_light_elev) * (1.0 - 0.35 * abs(swing))));
  float shade = dot(n, L) / L.z;
  // The creases bend the print a hair.
  vec2 disp = (n.xy) * u_displace;
  vec3 c = src(uv + disp);
  // Ink sinks into paper: everything prints a shade darker.
  c = c * 0.86 + 0.015;
  c *= 1.0 + clamp(shade - 1.0, -1.0, 1.0) * 0.07 * u_crumple * u_intensity * (1.0 + 1.1 * abs(swing));
  // Fibres and grain.
  // Long fibres read stronger as well as longer; past the default, the pulp
  // turns properly fibrous.
  float fib = vnoise(PX() * vec2(0.6, 0.08) / u_fiber_scale) * vnoise(PX() * vec2(0.08, 0.6) / u_fiber_scale);
  c += (fib - 0.25) * 0.12 * u_fiber * u_intensity * (1.0 + 1.5 * max(u_fiber - 0.44, 0.0)) * sqrt(u_fiber_scale / 1.7);
  c += (hash12(floor(PX())) - 0.5) * 0.42 * (0.26) * u_intensity;
  c = mix(c, torn.rgb, torn.a);
  return vec4(clamp(c, 0.0, 1.0), 1.0);
}
```

#### Shader #16 — `01jpk1hfnhssj.js` (module `unknown`, lines `921-922`)

Context: `if(eX.has(o))return eX.get(o);       let i=eR.SHADER_FX[t].params,n=i.map(e=>`uniform float u_${e.k};`).join("\n"),l=a?`
```glsl
${eG}
void main() { vec4 fx = effect(vUV); vec3 bl = clamp(amBlend(src(vUV), fx.rgb, u_blendmode), 0.0, 1.0); outColor = vec4(mix(srcRaw(vUV), bl, uCoverage), 1.0); }
```

#### Shader #17 — `01jpk1hfnhssj.js` (module `unknown`, lines `922-922`)

Context: `bl = clamp(amBlend(src(vUV), fx.rgb, u_blendmode), 0.0, 1.0); outColor = vec4(mix(srcRaw(vUV), bl, uCoverage), 1.0); }`:`
```glsl
void main() { vec4 fx = effect(vUV); outColor = vec4(mix(srcRaw(vUV), fx.rgb, uCoverage), 1.0); }
```

#### Shader #18 — `01jpk1hfnhssj.js` (module `unknown`, lines `922-926`)

Context: `verage), 1.0); }`:"void main() { vec4 fx = effect(vUV); outColor = vec4(mix(srcRaw(vUV), fx.rgb, uCoverage), 1.0); }",s=`
```glsl
${r?eP:ek}
uniform float uCoverage;
${n}
${eE[t]}
${l}
```

#### Shader #19 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `480-496`)

Context: `ll,l=null,s=null,d=null,c=null,u=null,h=null,f=null,m=!1,g=-1,p=0,b=0,y=0,M=0,v=new Map,x=new Float32Array(28672),w=0,S=`
```glsl
#version 300 es
layout(location=0) in vec2 aCorner;   // unit quad 0..1
layout(location=1) in vec3 aPos;      // x, y (canvas px), atlas slot index
layout(location=2) in vec4 aColor;
uniform vec2 uScale;                  // 2/w, -2/h
uniform vec2 uSlot;                   // slot size in px (also quad size)
uniform vec3 uGrid;                   // slots per row, 1/texW, 1/texH
out vec2 vUV;
out vec4 vColor;
void main() {
  vec2 px = aPos.xy + aCorner * uSlot;
  gl_Position = vec4(px * uScale + vec2(-1.0, 1.0), 0.0, 1.0);
  float col = mod(aPos.z, uGrid.x);
  float row = floor(aPos.z / uGrid.x);
  vUV = (vec2(col, row) + aCorner) * uSlot * uGrid.yz;
  vColor = aColor;
}
```

#### Shader #20 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `496-505`)

Context: `;   float row = floor(aPos.z / uGrid.x);   vUV = (vec2(col, row) + aCorner) * uSlot * uGrid.yz;   vColor = aColor; }`,T=`
```glsl
#version 300 es
precision mediump float;
uniform sampler2D uTex;
in vec2 vUV;
in vec4 vColor;
out vec4 outColor;
void main() {
  float a = texture(uTex, vUV).a * vColor.a;
  outColor = vec4(vColor.rgb * a, a);   // premultiplied
}
```

#### Shader #21 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1271-1280`)

Context: `l,e2=null,e5=!1,e3=null,e4=null,e8=null,e6=null,e7=null,e9=null,te=null,tt=null,tn=!0,tr= {   },ta= {   },ti=0,to=!1,tl=`
```glsl
uniform float uTime;
uniform float uAmp;
uniform float uRand;
vec2 drift(float s) {
  float a = s * 6.2831853;
  float f1 = 0.6 + fract(s * 7.31) * 0.9 * uRand;
  float f2 = 0.5 + fract(s * 3.77) * 1.1 * uRand;
  return uAmp * vec2(sin(uTime * f1 + a), cos(uTime * f2 + a * 1.7));
}
```

#### Shader #22 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1280-1302`)

Context: `t f2 = 0.5 + fract(s * 3.77) * 1.1 * uRand;   return uAmp * vec2(sin(uTime * f1 + a), cos(uTime * f2 + a * 1.7)); }`,ts=`
```glsl
uniform vec2 uCenter;   // canvas px
uniform float uFocal;   // camera distance, px
uniform float uDepth;   // relief depth scale, px
uniform float uRotX;
uniform float uRotY;
vec4 project(vec2 p, float z) {
  vec3 P = vec3(p - uCenter, z * uDepth);
  float cy = cos(uRotY), sy = sin(uRotY);
  P = vec3(P.x * cy + P.z * sy, P.y, P.z * cy - P.x * sy);
  float cx = cos(uRotX), sx = sin(uRotX);
  P = vec3(P.x, P.y * cx - P.z * sx, P.y * sx + P.z * cx);
  float persp = uFocal / max(uFocal - P.z, uFocal * 0.35);
  return vec4(uCenter + P.xy * persp, persp, P.z / max(uDepth, 1.0));
}
// Depth-of-field, measured on the node's own RELIEF depth (aZ, roughly \xb10.5),
// never on the rotated depth. The rotated value mixes in screen Y through the
// X-axis tilt — at a 0.2 rad tilt a node at the top of the plate picks up ~80px
// of "depth" it doesn't have — so whole bands of the picture went soft purely
// because of where they sat on screen. That was the blur. Now only genuinely
// deep or near nodes soften, and the dead zone covers most of the relief, so
// the dots read crisp.
float defocus(float zRelief) { return clamp(abs(zRelief) * 1.5 - 0.5, 0.0, 1.0); }
```

#### Shader #23 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1302-1338`)

Context: `lief, so // the dots read crisp. float defocus(float zRelief) { return clamp(abs(zRelief) * 1.5 - 0.5, 0.0, 1.0); }`,td=`
```glsl
#version 300 es
layout(location=0) in vec2 aCorner;   // x: 0..1 along segment, y: 0..1 across
layout(location=1) in vec4 aEnds;     // ax ay bx by, canvas px
layout(location=2) in vec2 aSeeds;    // node seeds for endpoint drift
layout(location=3) in vec3 aMeta;     // strength, flowSeed, glow half-width px
layout(location=4) in vec3 aColor;
layout(location=5) in vec2 aDepths;   // relief z of endpoints A, B
uniform vec2 uScale;                  // 2/w, -2/h
${tl}
${ts}
out float vD;      // signed distance across the line, px
out float vT;      // 0..1 along the line
out vec3 vColor;
out vec3 vMeta;
out vec2 vDepth;   // x: near factor 0..1, y: defocus 0..1
void main() {
  vec4 A = project(aEnds.xy + drift(aSeeds.x), aDepths.x);
  vec4 B = project(aEnds.zw + drift(aSeeds.y), aDepths.y);
  vec2 dir = B.xy - A.xy;
  float len = max(length(dir), 0.0001);
  vec2 n = vec2(-dir.y, dir.x) / len;
  float persp = mix(A.z, B.z, aCorner.x);
  float zn = mix(A.w, B.w, aCorner.x);
  // Rotated depth still drives the near/far grade (vDepth.x); only the blur
  // reads the raw relief, so lines don't soften by screen position.
  float blur = defocus(mix(aDepths.x, aDepths.y, aCorner.x));
  // Perspective thins far lines; defocus widens the quad so the softened
  // glow has room to spread.
  float hw = aMeta.z * persp * (1.0 + blur * 1.2);
  vec2 px = mix(A.xy, B.xy, aCorner.x) + n * (aCorner.y - 0.5) * 2.0 * hw;
  gl_Position = vec4(px * uScale + vec2(-1.0, 1.0), 0.0, 1.0);
  vD = (aCorner.y - 0.5) * 2.0 * hw;
  vT = aCorner.x;
  vColor = aColor;
  vMeta = aMeta;
  vDepth = vec2(clamp(zn + 0.5, 0.0, 1.0), blur);
}
```

#### Shader #24 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1338-1394`)

Context: `2.0 * hw;   vT = aCorner.x;   vColor = aColor;   vMeta = aMeta;   vDepth = vec2(clamp(zn + 0.5, 0.0, 1.0), blur); }`,tc=`
```glsl
#version 300 es
precision highp float;
uniform float uGain;
uniform float uCore;   // core radius px
uniform float uLoop;   // 0..1 position within one animation loop
uniform float uPulse;  // animation intensity: packet strength (0 = steady link)
// Same uniform the vertex stage declares (one program, one location): here it
// scatters the per-edge packet phase instead of drift frequency.
uniform float uRand;
uniform float uBuild;  // boot-up assembly progress 0..1 (1 = fully drawn)
uniform float uPure;   // 0 = cool glass grade, 1 = picked ink shows through
in float vD;
in float vT;
in vec3 vColor;
in vec3 vMeta;
in vec2 vDepth;
out vec4 outColor;
void main() {
  float d = abs(vD);
  float coreR = uCore * (1.0 + vDepth.y * 1.4);   // defocused lines melt wider
  // The core is a HARD, pixel-antialiased edge (fwidth gives one screen pixel
  // in vD's units), not a bare gaussian. A gaussian this thin has no edge at
  // all, so every link read as a smear with no line inside it. The gaussian
  // survives only as the halo around that solid core.
  float aa = max(fwidth(d), 1e-4);
  float core = 1.0 - smoothstep(coreR - aa, coreR + aa, d);
  float halo = exp(-pow(d / (coreR * 2.4), 2.0)) * 0.22;
  // Traveling packet: a bright pulse sweeping A -> B, phase per edge. Animation
  // Intensity sets how hard it pulses and Randomness how far the per-edge phases
  // scatter (0 = every link fires in unison) — both light, never geometry, since
  // nodes are pinned. Driven off uLoop (0..1 across one loop) times a WHOLE
  // number of traversals, so the last frame of the loop lands exactly on the
  // first: no seam on repeat or in an exported GIF.
  float ph = fract(vT - uLoop * 3.0 - vMeta.y * uRand * 2.0);
  float packet = exp(-pow((ph - 0.5) * 5.5, 2.0));
  float body = 0.34 + 0.85 * packet * uPulse;
  // Boot-up: each link draws itself A->B. Per-edge staggered start (vMeta.y is
  // the edge's phase seed); the part past the drawing front is hidden and a hot
  // tip rides the front. When uBuild reaches 1 the whole link is drawn.
  if (uBuild < 1.0) {
    float start = 0.28 + vMeta.y * 0.5;
    float front = smoothstep(start, start + 0.16, uBuild);
    if (vT > front) discard;
    body += exp(-pow((vT - front) / 0.05, 2.0)) * 1.4;
  }
  // Depth cues: near = bright and crisp, far = dim; defocus loses energy
  float depthGain = mix(0.5, 1.25, vDepth.x) / (1.0 + vDepth.y * 1.3);
  float i = (core + halo) * body * vMeta.x * uGain * depthGain;
  // cool glass tint in the halo, whiter core — both neutralise as uPure rises
  // so a picked ink reads as itself instead of drifting blue/white.
  vec3 haloG = mix(vec3(0.8, 0.95, 1.2), vec3(1.0), uPure);
  vec3 col = mix(vColor * haloG, mix(vColor, vec3(1.0), mix(0.55, 0.22, uPure)), core);
  // aerial perspective: far lines cool off and desaturate toward haze
  vec3 aerial = mix(vec3(0.55, 0.7, 1.05), vec3(0.62, 0.62, 0.62), uPure);
  col = mix(col * aerial, col, vDepth.x);
  outColor = vec4(col * i, i * 0.85);
}
```

#### Shader #25 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1394-1417`)

Context: `, vec3(0.62, 0.62, 0.62), uPure);   col = mix(col * aerial, col, vDepth.x);   outColor = vec4(col * i, i * 0.85); }`,tu=`
```glsl
#version 300 es
layout(location=0) in vec2 aCorner;
layout(location=1) in vec3 aPos;      // x, y (canvas px), quad size px
layout(location=2) in vec2 aInfo;     // seed, strength
layout(location=3) in vec3 aColor;
layout(location=4) in float aZ;       // relief depth
uniform vec2 uScale;
${tl}
${ts}
out vec2 vUV;
out vec2 vInfo;
out vec3 vColor;
out vec2 vDepth;   // x: near factor 0..1, y: defocus 0..1
void main() {
  vec4 P = project(aPos.xy + drift(aInfo.x), aZ);
  float blur = defocus(aZ);
  float size = aPos.z * P.z * (1.0 + blur * 0.6);
  vec2 px = P.xy + (aCorner - 0.5) * size;
  gl_Position = vec4(px * uScale + vec2(-1.0, 1.0), 0.0, 1.0);
  vUV = aCorner;
  vInfo = aInfo;
  vColor = aColor;
  vDepth = vec2(clamp(P.w + 0.5, 0.0, 1.0), blur);
}
```

#### Shader #26 — `0bh3r09q91j2s.js` (module `64764,85534,32260,10308,3818,62940,99672,51067,3134,16986,3574,20118,45840,15216,17083,5428,145,29367,66084`, lines `1417-1469`)

Context: `.0, 1.0);   vUV = aCorner;   vInfo = aInfo;   vColor = aColor;   vDepth = vec2(clamp(P.w + 0.5, 0.0, 1.0), blur); }`,th=`
```glsl
#version 300 es
precision highp float;
uniform float uGain;
uniform float uLoop;   // 0..1 position within one animation loop
uniform float uPulse;  // animation intensity: twinkle depth (0 = steady lamps)
uniform float uBuild;  // boot-up assembly progress 0..1 (1 = fully lit)
uniform float uPure;   // 0 = cool glass grade, 1 = picked ink shows through
in vec2 vUV;
in vec2 vInfo;
in vec3 vColor;
in vec2 vDepth;
out vec4 outColor;
void main() {
  float r = length((vUV - 0.5) * 2.0);
  // Defocus flattens the profile: tight bokeh point -> soft disc
  float coreK = mix(6.2, 3.0, vDepth.y);
  float haloK = mix(2.6, 1.7, vDepth.y);
  // The dot is a REAL disc with a hard, pixel-antialiased edge — a bare
  // gaussian reads as a smudge at any size. fwidth(r) gives the screen-space
  // width of one pixel in r's units, so the edge stays one pixel wide however
  // big the node quad is projected. Defocus widens and thins it (bokeh), it
  // never dissolves the edge on in-focus nodes.
  float aa = max(fwidth(r), 1e-4);
  float discR = mix(0.30, 0.44, vDepth.y);
  float disc = (1.0 - smoothstep(discR - aa, discR + aa, r)) * mix(1.0, 0.5, vDepth.y);
  // Halo and rim are deliberately tight: they existed at a spread that buried
  // the disc in bloom, which is what killed the dots' definition.
  float core = max(disc, exp(-pow(r * coreK, 2.0)) * 0.45);
  float halo = exp(-pow(r * haloK, 2.0)) * 0.30;
  // glassy rim, melts away when out of focus
  float ring = exp(-pow((r - 0.58) * 11.0, 2.0)) * 0.18 * (1.0 - vDepth.y * 0.8);
  // Twinkle depth follows Animation Intensity; at 0 the dots hold a steady lamp.
  // Per-node rate is quantised to whole cycles per loop so every dot returns to
  // its starting phase at the wrap — same seamlessness rule as the packets.
  float twF = 1.0 + floor(fract(vInfo.x * 5.1) * 4.0);
  float tw = (1.0 - 0.28 * uPulse)
           + 0.28 * uPulse * sin(uLoop * 6.2831853 * twF + vInfo.x * 6.2831853);
  // Custom ink (uPure = 1) keeps the dot hue: less blow-out to white in the
  // core, neutral halo tint instead of the cool glass grade.
  vec3 coreCol = mix(vColor, vec3(1.0), mix(0.8, 0.3, uPure));
  vec3 haloCol = vColor * mix(vec3(0.72, 0.93, 1.28), vec3(1.0), uPure);
  float depthGain = mix(0.5, 1.25, vDepth.x) / (1.0 + vDepth.y * 1.2);
  float s = vInfo.y * tw * uGain * depthGain;
  // Boot-up: nodes light up first, staggered by seed, before the links trace.
  if (uBuild < 1.0) {
    float nstart = fract(vInfo.x * 3.7) * 0.4;
    s *= smoothstep(nstart, nstart + 0.12, uBuild);
  }
  vec3 rgb = (coreCol * core + haloCol * halo + coreCol * ring) * s;
  vec3 aerial = mix(vec3(0.55, 0.7, 1.05), vec3(0.62, 0.62, 0.62), uPure);
  rgb = mix(rgb * aerial, rgb, vDepth.x);                  // aerial perspective
  outColor = vec4(rgb, (core + halo * 0.8 + ring) * s * 0.9);
}
```

#### Shader #27 — `1citd-91emiv-.js` (module `unknown`, lines `10-346`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,s=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uCellPx;    // screen ruling: cell pitch, px
uniform float uTexture;   // screen pattern id (0 = size-varying dots, >0 = threshold texture)
uniform float uShape;     // dot shape id (see formAlpha)
uniform float uAngle;     // screen angle, radians
uniform float uGamma;     // tone gamma (from htContrast)
uniform float uDensity;   // master dot-size multiplier (from coverage)
uniform float uSpread;    // 0..1 dot gain
uniform float uTime;      // animation clock (0 when static)
uniform float uAnim;      // ANIMATION DEPTH 0..1 (Animation Intensity) — the
                          // amplitude of the dot-gain ripple, 0 = no ripple
uniform float uSharp;     // 0..1 edge hardness
uniform float uIsColor;   // 1 = ink from source colour, 0 = mono ink
uniform vec3  uInk;       // mono ink colour
uniform vec3  uPaper;     // paper colour
uniform float uContrast;  // global tone pipeline contrast factor
uniform float uBright;    // global brightness, -1..1
uniform float uInvert;    // 0/1
${a.COV_GLSL}


const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Cell average: 5 taps so a big cell doesn't hinge on one texel.
vec3 cellColor(vec2 cc) {
  vec2 o = vec2(uCellPx * 0.25) / uRes;
  vec2 uv = cc / uRes;
  vec3 c = srcAt(uv) * 0.4;
  c += srcAt(uv + o) * 0.15;
  c += srcAt(uv - o) * 0.15;
  c += srcAt(uv + vec2(o.x, -o.y)) * 0.15;
  c += srcAt(uv + vec2(-o.x, o.y)) * 0.15;
  return c;
}

// ── Dot SDFs, unit space (dot radius = 1). Negative inside. ──
// ids: 0 circle 1 ellipse 2 square 3 diamond 4 triangle 5 ring 6 plus 7 xmark
//      8 hexagon 9 star5 10 sparkle4 11 heart 12 petal 13 dash

float sdBox(vec2 p, vec2 b) {
  vec2 d = abs(p) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float sdTriangle(vec2 p) {
  const float k = 1.7320508;
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

float sdNgon(vec2 p, float n) {            // regular n-gon, apothem = 1
  float a = atan(p.x, p.y);
  float r = TAU / n;
  return cos(floor(0.5 + a / r) * r - a) * length(p) - 1.0;
}

float sdStar(vec2 p, float n, float m) {   // polar star, outer radius = 1
  float an = 3.14159265 / n;
  float en = 3.14159265 / m;
  vec2 acs = vec2(cos(an), sin(an));
  vec2 ecs = vec2(cos(en), sin(en));
  float bn = mod(atan(p.x, p.y), 2.0 * an) - an;
  p = length(p) * vec2(cos(bn), abs(sin(bn)));
  p -= acs;
  p += ecs * clamp(-dot(p, ecs), 0.0, acs.y / ecs.y);
  return length(p) * sign(p.x);
}

float sdPlus(vec2 p, float t) {
  return min(sdBox(p, vec2(1.0, t)), sdBox(p, vec2(t, 1.0)));
}

float dot2(vec2 v) { return dot(v, v); }

// Exact heart distance (lobes up, tip down, spanning roughly \xb11 in unit space).
// It has to be a real SDF like every other shape here: dotAlpha runs inside the
// 3x3 cell loop under non-uniform control flow, where screen-space derivatives
// (fwidth) are undefined and leak across cell borders — an implicit curve
// normalised that way collapses into a cell grid instead of a dot.
float sdHeart(vec2 p) {
  const float S = 0.587;                     // unit space → heart space
  vec2 q = vec2(abs(p.x), p.y) * S + vec2(0.0, 0.5518);
  float d;
  if (q.y + q.x > 1.0) {
    d = sqrt(dot2(q - vec2(0.25, 0.75))) - 0.35355339;
  } else {
    d = sqrt(min(dot2(q - vec2(0.0, 1.0)),
                 dot2(q - 0.5 * max(q.x + q.y, 0.0)))) * sign(q.x - q.y);
  }
  return d / S;
}

float sdPetal(vec2 p) {                     // 4-lobe rosette
  float r = length(p);
  float th = atan(p.y, p.x);
  float lobe = pow(abs(cos(2.0 * th)), 0.9);
  return r - mix(0.18, 1.0, lobe);
}

// Coverage of the dot shape s at unit-space point p. Sharpness folds the AA band.
float dotAlpha(vec2 p, float aa, int s) {
  float sd;
  if (s == 0)       sd = length(p) - 1.0;
  else if (s == 1)  sd = length(p * vec2(1.0, 1.55)) - 1.0;
  else if (s == 2)  sd = sdBox(p, vec2(0.88));
  else if (s == 3)  sd = (abs(p.x) + abs(p.y) - 1.0) * 0.70710678;
  else if (s == 4)  sd = sdTriangle(p * 0.9);
  else if (s == 5)  sd = abs(length(p) - 0.72) - 0.28;
  else if (s == 6)  sd = sdPlus(p, 0.34);
  else if (s == 7)  { float c = 0.70710678;
                      vec2 r = vec2(p.x * c - p.y * c, p.x * c + p.y * c);
                      sd = sdPlus(r, 0.3); }
  else if (s == 8)  sd = sdNgon(p, 6.0) * 0.86;
  else if (s == 9)  sd = sdStar(p, 5.0, 2.4);
  else if (s == 10) sd = sdStar(p, 4.0, 2.0);
  else if (s == 11) sd = sdHeart(p);
  else if (s == 12) sd = sdPetal(p);
  else              sd = sdBox(p, vec2(1.0, 0.34));   // dash / line screen
  return 1.0 - smoothstep(-aa, aa, sd);
}

// Area compensation so each shape reproduces the same tone as the round dot.
float shapeComp(int s) {
  if (s == 1)  return 1.12;  // ellipse
  if (s == 2)  return 0.92;  // square
  if (s == 3)  return 1.14;  // diamond
  if (s == 4)  return 1.28;  // triangle
  if (s == 5)  return 1.35;  // ring
  if (s == 6)  return 1.2;   // plus
  if (s == 7)  return 1.2;   // x
  if (s == 8)  return 0.92;  // hexagon
  if (s == 9)  return 1.34;  // star
  if (s == 10) return 1.4;   // sparkle
  if (s == 11) return 1.10;  // heart
  if (s == 12) return 1.24;  // petal
  if (s == 13) return 1.1;   // dash
  return 1.0;                // circle
}

// -- Texture screens (ids 1+). Ordered-dither threshold in grid space: a cell's
// ink coverage cov is compared against this pattern threshold, so tone drives
// how much of the pattern inks (dark → pattern welds to solid, light → sparse).
// g = point in grid space, C = cell pitch.
//   1 checker 2 stripesV 3 stripesH 4 diagonal 5 crosshatch 6 grid
//   7 brick   8 triangle 9 dash     10 rings    11 plus
float patternThr(vec2 g, float C, int t) {
  vec2 lf = fract(g / C) - 0.5;               // local cell coord, [-0.5,0.5]
  float par = mod(floor(g.x / C) + floor(g.y / C), 2.0);
  if (t == 1) {                                // checker
    float box = max(abs(lf.x), abs(lf.y)) * 2.0;
    return par < 0.5 ? box : 1.0 - box;
  } else if (t == 2) {                         // vertical stripes
    return abs(lf.x) * 2.0;
  } else if (t == 3) {                         // horizontal stripes
    return abs(lf.y) * 2.0;
  } else if (t == 4) {                         // diagonal stripes
    return abs(fract((g.x + g.y) / C) - 0.5) * 2.0;
  } else if (t == 5) {                         // crosshatch
    float a = abs(fract((g.x + g.y) / C) - 0.5) * 2.0;
    float b = abs(fract((g.x - g.y) / C) - 0.5) * 2.0;
    return min(a, b);
  } else if (t == 6) {                         // grid (inks the cell borders)
    return 1.0 - max(abs(lf.x), abs(lf.y)) * 2.0;
  } else if (t == 7) {                         // brick (row-offset grid)
    float ox = mod(floor(g.y / C), 2.0) * 0.5;
    float bx = fract(g.x / C + ox) - 0.5;
    return 1.0 - max(abs(bx), abs(lf.y)) * 2.0;
  } else if (t == 8) {                         // triangle tiling
    return clamp(sdTriangle(lf * 1.7) * 0.7 + 0.5, 0.0, 1.0);
  } else if (t == 9) {                         // dashes
    float bar = abs(lf.y) * 2.6;
    float gap = abs(fract(g.x / C) - 0.5) * 2.0 - 0.35;
    return max(bar, gap);
  } else if (t == 10) {                        // concentric rings
    return abs(fract(length(lf) * 2.0 * 2.0) - 0.5) * 2.0;
  } else if (t == 11) {                        // plus grid
    return clamp(sdPlus(lf * 2.0, 0.34) * 0.9 + 0.5, 0.0, 1.0);
  }
  return length(lf) * 2.0;                     // fallback: round dots
}

// ── DOT-GAIN RIPPLE ── a wave of extra ink coverage travels outward from the
// sheet centre: dots fatten (that band darkens/blooms) then thin back, so the
// print breathes in tone. Signed, so highlights briefly drop to bare paper on
// the thin phase. Added straight into each cell's coverage, so it rides the
// halftone's own "size = tone" law — a size wave reads as a tone wave.
float dotGainWave(vec2 cc) {
  // uAnim is the wave's DEPTH, not a switch: the ripple is a signed excursion
  // added to each cell's coverage, so scaling it is exactly what Animation
  // Intensity means here. At 0 every cell prints its still tone.
  if (uAnim <= 0.0) return 0.0;
  vec2 ctr = uRes * 0.5;
  float dl = distance(cc, ctr) / (min(uRes.x, uRes.y) * 0.5);
  return uAnim * 0.14 * sin(uTime * TAU - dl * 6.0);
}

// COVERAGE = fewer dots printed. Halftone is a cell-grid engine, so the gate
// decides WHOLE CELLS (see the cell-grid notes in coverage.ts): a covered cell
// prints paper + its full-size dot, an uncovered one shows the bare source,
// and the print's edge follows the screen grid — never a soft pixel blob that
// slices dots in half. A small stable per-cell jitter breaks ties inside flat
// regions so equal cells don't all flip at once.
float covHash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}
float cellCovGate(vec2 cell, vec2 cc, float lum) {
  if (uCovT < -1.0) return 1.0;
  float l = clamp(lum + (covHash(cell) - 0.5) * 0.16, 0.0, 1.0);
  return step(0.5, srcCovGate(clamp(cc / uRes, 0.0, 1.0), l));
}
// Substrate stage (uCovSub, see covStages in coverage.ts): the dots are the
// marks and print first — by the slider's midpoint they are on every cell —
// and only then does the PAPER come up behind them. Not a per-cell gate: a
// gated cell is 100% paper, which is a white tile against untouched photo and
// reads as the page arriving before the print.

void main() {
  vec2 px = vUV * uRes;
  int shape = int(uShape + 0.5);
  int tex = int(uTexture + 0.5);
  float comp = shapeComp(shape);

  // Paper plate — the dots print onto this. A whisper of the toned source keeps
  // large flats from banding, without breaking the two-tone read.
  vec3 ghost = srcAt(vUV);
  vec3 srcPix = ghost;
  if (uIsColor < 0.5) ghost = vec3(dot(ghost, LUMA));
  vec3 paper = uPaper * (0.97 + 0.03 * ghost);

  // Screen angle: rotate the sampling/dot GRID about the canvas centre while
  // the source image stays upright — the classic rotated halftone screen.
  vec2 center = uRes * 0.5;
  float ac = cos(uAngle), as = sin(uAngle);
  mat2 R    = mat2(ac,  as, -as, ac);   // screen → grid
  mat2 Rinv = mat2(ac, -as,  as, ac);   // grid → screen
  vec2 gpx = R * (px - center) + center;

  // ── Texture screens: single-cell ordered-dither threshold (no size-varying
  // dot loop). Cheaper and covers checker / stripes / grid / hatch / etc.
  if (tex > 0) {
    vec2 cellC = (floor(gpx / uCellPx) + 0.5) * uCellPx;      // cell centre, grid
    vec2 cc = Rinv * (cellC - center) + center;                // ... in screen
    vec3 c = cellColor(cc);
    float lum = dot(c, LUMA);
    float gCov = cellCovGate(floor(gpx / uCellPx), cc, lum);
    float cov = clamp(pow(1.0 - lum, uGamma) * uDensity + uSpread + dotGainWave(cc), 0.0, 1.0);

    float thr = patternThr(gpx, uCellPx, tex);
    float aa = mix(0.16, 0.02, uSharp);                        // sharpness → edge
    float a = 1.0 - smoothstep(cov - aa, cov + aa, thr);

    vec3 ink = uIsColor > 0.5
      ? clamp(mix(vec3(lum), c, 1.25), 0.0, 1.0) * (0.5 + 0.5 * smoothstep(0.0, 0.9, lum))
      : uInk;
    outColor = vec4(mix(mix(srcPix, paper, uCovSub), ink, a * gCov), 1.0);
    return;
  }

  // AA band in unit space: crisper as sharpness rises.
  float aaBase = mix(2.4, 0.7, uSharp);

  float bestA = 0.0;
  vec3 bestInk = uInk;

  // 3\xd73 neighbourhood so fat shadow dots spill past their cell and merge into
  // solid ink (the shadow-fill that makes a halftone read as continuous tone).
  vec2 baseCell = floor(gpx / uCellPx);

  // This pixel's own cell decides paper vs. bare source (substrate stage) and
  // clips ink spilling in from a covered neighbour (marks stage); each
  // candidate dot is gated by ITS cell below, so an uncovered neighbour
  // contributes no spill either way.
  float gCov = 1.0;
  if (uCovT > -1.0) {
    vec2 gcc0 = (baseCell + 0.5) * uCellPx;
    vec2 cc0 = Rinv * (gcc0 - center) + center;
    gCov = cellCovGate(baseCell, cc0, dot(cellColor(cc0), LUMA));
  }

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = baseCell + vec2(float(i), float(j));
      vec2 gcc = (cell + 0.5) * uCellPx;               // cell centre, grid space
      vec2 cc = Rinv * (gcc - center) + center;         // ... in screen space
      if (cc.x < -uCellPx || cc.y < -uCellPx ||
          cc.x > uRes.x + uCellPx || cc.y > uRes.y + uCellPx) continue;

      vec3 c = cellColor(cc);
      float lum = dot(c, LUMA);
      if (cellCovGate(cell, cc, lum) < 0.5) continue;

      // Ink coverage = darkness, shaped by gamma / density / dot gain, plus the
      // travelling dot-gain ripple when animated.
      float cov = pow(1.0 - lum, uGamma) * uDensity + uSpread + dotGainWave(cc);
      cov = clamp(cov, 0.0, 1.0);
      if (cov < 0.004) continue;

      // Area-linear: dot area ∝ coverage → radius ∝ sqrt(coverage). fill > 1 so
      // full coverage overruns the cell and the shadow dots weld together.
      float r = sqrt(cov) * 0.5 * uCellPx * 1.32 * comp;
      if (r < 0.35) continue;

      vec2 q = (gpx - gcc) / r;
      float a = dotAlpha(q, aaBase / r, shape);
      if (a <= bestA) continue;

      // Mono → fixed ink. Colour → ink pulled from the source, floor-lifted so
      // shadow dots stay saturated instead of muddy.
      vec3 ink = uIsColor > 0.5
        ? clamp(mix(vec3(lum), c, 1.25), 0.0, 1.0) * (0.5 + 0.5 * smoothstep(0.0, 0.9, lum))
        : uInk;
      bestA = a;
      bestInk = ink;
    }
  }

  outColor = vec4(mix(mix(srcPix, paper, uCovSub), bestInk, bestA * gCov), 1.0);
}
```

#### Shader #28 — `1citd-91emiv-.js` (module `60282`, lines `423-433`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,s=`
```glsl
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
vec3 srcAt(sampler2D t, vec2 uv) {
  vec3 c = texture(t, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}
```

#### Shader #29 — `1citd-91emiv-.js` (module `60282`, lines `433-624`)

Context: `.501961) * uContrast + 0.501961 + uBright;   c = clamp(c, 0.0, 1.0);   if (uInvert > 0.5) c = 1.0 - c;   return c; }`,l=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnimated;   // ANIMATION DEPTH 0..1 (Animation Intensity): how far
                           // the break/heal cycle is allowed to swing away from
                           // the still frame's full corruption. 0 = the still.
uniform float uCoverage;   // 0..1 band height (this engine's own control)
uniform float uCov;        // 0..1 MASTER Coverage: how much corruption happens
uniform float uPosition;   // 0..1 band vertical center
uniform float uDisplace;   // 0..1 slice tear
uniform float uSplit;      // 0..1 rgb aberration
uniform float uBlocks;     // 0..1 macroblock datamosh corruption

uniform float uSpectrum;   // 0..1 rainbow injection
uniform float uNoise;      // 0..1 digital grain
uniform float uDesat;      // 0..1 base desaturation
uniform float uSeed;       // layout seed
uniform sampler2D uSubject; // r = subject mask (1 inside object, 0 backdrop)
uniform float uConfine;    // 0..1 clamp corruption onto the subject
${s}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

void main() {
  vec2 uv = vUV;

  // ── Animation: "Loss of Sync" ──
  // ONE fixed-position cycle per animSpeed: a clean NORMAL frame, then a small
  // corruption grows in, horizontal data blocks tear + FREEZE at the peak while
  // the RGB channels pull apart, then the image RECONSTRUCTS back to clean and
  // holds — a corrupted GPU frame coming apart and healing. The band corrupts
  // IN PLACE; it never rolls or drifts around. Static (animation off) shows the
  // full effect (corr = 1).
  float corr = 1.0;   // corruption strength this frame (0 = clean, 1 = full break)
  float peak = 0.0;   // 1 only through the violent middle of the cycle
  float churn = 0.0;  // layout reseed steps (only while corrupting)
  if (uAnimated > 0.0) {
    float p = fract(uTime);                        // cycle progress, one per animSpeed
    float up = smoothstep(0.12, 0.42, p);          // small corruption grows in
    float down = 1.0 - smoothstep(0.60, 0.86, p);  // reconstruct back to clean
    corr = min(up, down);                          // trapezoid: clean → break → clean
    peak = smoothstep(0.38, 0.48, p) * (1.0 - smoothstep(0.64, 0.72, p));
    // Unstable flicker at the peak so the break stutters instead of swelling.
    // Both reseed clocks below run on the cycle phase p, not on uTime, so every
    // cycle replays the same stutter and a GIF of whole cycles loops without a
    // jump. Cycle 0 is unchanged (p = uTime there).
    float flick = 0.65 + 0.35 * step(0.5, hash11(floor(p * 22.0) + uSeed));
    corr *= mix(1.0, flick, peak);
    // DEPTH. The still frame is FULL corruption (corr 1); the animation is the
    // swing down to clean and back. So the intensity is how deep that swing
    // cuts — at 0 corr pins to 1 and the break sits exactly where the paused
    // frame has it, at 1 the band heals all the way to clean.
    corr = mix(1.0, corr, uAnimated);
    peak *= uAnimated;
    churn = floor(p * 14.0 * uAnimated) * step(0.02, corr);
  }
  float seed = uSeed + churn;
  float center = uPosition;                         // FIXED — no drift, corrupts in place

  // Per-effect amounts scale with the cycle (identity when static: corr = 1).
  float dsp = uDisplace * corr;
  float spl = uSplit * (0.35 + 0.65 * corr);        // channels separate at the peak
  float spc = uSpectrum * corr;
  float nz  = uNoise * (0.4 + 0.6 * corr);

  // ── Glitch field: a ragged horizontal band + scattered corrupt blocks ──
  // Coverage is quartic-boosted at the top of its range: the low/mid half keeps
  // the tight band look, the last third opens up past full-frame height (the
  // band needs 2.0 to cover the image from any Position) so Coverage = 100
  // corrupts the ENTIRE frame, not a strip.
  float cov = clamp(uCoverage, 0.0, 1.0);
  float cov4 = cov * cov * cov * cov;
  float bandH = 0.04 + cov * 0.55 + cov4 * 1.75;
  float dBand = abs(uv.y - center);
  float band = 1.0 - smoothstep(bandH * 0.5 - 0.015, bandH * 0.5 + 0.03, dBand);
  // Full-coverage blend: raggedness and subject confinement both punch holes in
  // the field, so they dissolve as Coverage approaches 100 → solid full-frame.
  float full = smoothstep(0.72, 1.0, cov);
  // Ragged sliced edges: some rows extend, some cut short.
  float rowN = floor(uv.y * 90.0);
  float rag = 0.55 + 0.45 * step(0.25, hash11(rowN * 1.7 + seed));
  band *= mix(rag, 1.0, full);

  // ── Subject confinement: clamp the corruption onto the detected object so it
  // stops leaking onto the (flat) backdrop. uConfine=0 keeps the full band. ──
  float subj = texture(uSubject, uv).r;
  band *= mix(1.0, subj, uConfine * (1.0 - full));

  // Master Coverage closes the corruption field itself (the band never goes to
  // zero height on its own), so everything gated on it — tears, frozen strips,
  // block corruption, spectral streaks, scanline darkening — retreats with it.
  float field = clamp(band, 0.0, 1.0) * uCov;

  // ── Per-slice horizontal tearing ──
  float sliceH = mix(46.0, 7.0, uDisplace);
  float slice = floor(uv.y * uRes.y / sliceH);
  float isActive = step(0.55, hash11(slice * 1.13 + seed * 0.7));
  float dx = (hash11(slice * 2.31 + seed) - 0.5) * dsp * 0.22 * field * isActive;

  vec2 suv = uv + vec2(dx, 0.0);

  // Some active slices FREEZE: they repeat their top row (a stuck data strip)
  // instead of live content — the frozen-scanline hang of a desynced frame.
  // Gated by the cycle so freezing only happens while corrupting.
  float frozen = step(0.72, hash11(slice * 3.7 + seed)) * step(0.35, corr) * field;
  float sliceTopY = slice * sliceH / uRes.y;
  suv.y = mix(suv.y, sliceTopY, frozen);

  // ── Macroblocks: rectangular datamosh corruption inside the band. Each cell
  // of a coarse grid is hashed; "active" cells rip their sampled content
  // sideways (hard-edged, no AA → crisp blocks) and get flagged for a colour
  // corruption pass below. This is the signature of the reference look: chunky
  // channel-swapped / spectral rectangles sliced across the face.
  vec2 guv = suv;
  float blkCorrupt = 0.0;      // 1 = block flagged for colour corruption
  float blkR = 0.0;            // per-block hash (drives its corruption flavour)
  if (uBlocks > 0.001) {
    // Non-square cells (wider than tall) → tear-shaped blocks. Denser as uBlocks↑.
    float bw = mix(0.24, 0.05, uBlocks);
    float bh = mix(0.14, 0.032, uBlocks);
    vec2 bcell = floor(vec2(uv.x / bw, (uv.y - center) / bh));
    blkR = hash21(bcell + seed * 3.37);
    // Activation scales with the cycle: blocks vanish on the clean frame and
    // pop back (reseeded → different layout) as corruption returns.
    float isActiveBlock = step(1.0 - uBlocks * 0.7 * corr, blkR) * step(0.12, band);
    // Datamosh: displace the block's sample by a hashed vector (mostly sideways).
    float shx = (hash11(blkR * 11.3) - 0.5) * 0.30 * uBlocks;
    float shy = (hash11(blkR * 17.1) - 0.5) * 0.06 * uBlocks;
    guv += vec2(shx, shy) * isActiveBlock;
    blkCorrupt = isActiveBlock * step(0.45, hash11(blkR * 5.0));
  }

  // ── RGB channel split (samples the block-displaced UV) ──
  float ab = spl * 0.02 * field + spl * 0.003;
  vec3 c;
  c.r = srcAt(uSrc, guv + vec2(ab, 0.0)).r;
  c.g = srcAt(uSrc, guv).g;
  c.b = srcAt(uSrc, guv - vec2(ab, 0.0)).b;

  // ── Base: desaturate the whole frame, keep more color inside the field ──
  float lum = dot(c, LUMA);
  vec3 gray = vec3(lum);
  vec3 col = mix(c, gray, uDesat * (1.0 - field * 0.7));

  // ── Macroblock colour corruption: flagged blocks get a hard channel rotate +
  // posterize (flat datamosh block), and a fraction are flooded with a solid
  // spectral colour. Crisp, high-chroma rectangles — the reference's core.
  if (blkCorrupt > 0.5) {
    vec3 sw = (hash11(blkR * 9.0) > 0.5) ? col.gbr : col.brg;   // channel rotate
    vec3 q = floor(sw * 5.0) / 5.0 + 0.05;                       // posterize → flat
    vec3 inj = hsv2rgb(vec3(fract(blkR * 2.3 + seed * 0.11), 0.9, 0.55 + 0.45 * lum));
    q = mix(q, inj, step(0.68, hash11(blkR * 4.0)));             // some → solid colour
    col = mix(col, q, 0.85);
  }

  // ── Spectrum: rainbow streaks inside the band (hue varies with x) ──
  float specHue = fract(uv.x * 3.0 + seed * 0.17);
  vec3 spec = hsv2rgb(vec3(specHue, 0.85, 1.0));
  float specAmt = spc * band * step(0.8, hash11(rowN * 3.1 + seed));
  col = mix(col, spec * (0.5 + 0.5 * lum + 0.3), specAmt);

  // ── Fine digital noise (heavier inside the field) ──
  if (uNoise > 0.001) {
    float n = hash21(vUV * uRes + vec2(fract(seed) * 137.0, fract(seed * 0.7) * 79.0));
    col += (n - 0.5) * nz * 0.25 * (0.3 + 0.7 * field);
  }

  // Subtle digital scanline darkening inside the band.
  col *= 1.0 - 0.12 * field * step(0.5, fract(uv.y * uRes.y * 0.5));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #30 — `1citd-91emiv-.js` (module `67731`, lines `691-716`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,l=`
```glsl
uniform float uContrast;
uniform float uBright;
uniform float uInvert;

// Soft shoulder above k, asymptotic to 1.0, slope-continuous at the knee.
vec3 shoulder(vec3 x, float k) {
  vec3 s = k + (1.0 - k) * (1.0 - exp(-max(x - k, 0.0) / (1.0 - k)));
  return mix(x, s, step(vec3(k), x));
}

vec3 srcAt(sampler2D t, vec2 uv) {
  vec3 c = texture(t, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  // The tube DRIVES rather than clips. A hard clamp here is what made
  // brightness/contrast blow the picture out of the frame: once whole regions
  // pin at 1.0 they lose all tonal separation, every phosphor cell grows to
  // maximum, and the image collapses into a flat lit grid with no subject in it.
  // A soft shoulder (and its mirrored toe) keeps overdriven highlights and
  // crushed shadows separated, so the picture stays legible at any drive.
  c = shoulder(c, 0.75);
  c = 1.0 - shoulder(1.0 - c, 0.75);
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}
```

#### Shader #31 — `1citd-91emiv-.js` (module `67731`, lines `716-964`)

Context: `.75);   c = 1.0 - shoulder(1.0 - c, 0.75);   c = clamp(c, 0.0, 1.0);   if (uInvert > 0.5) c = 1.0 - c;   return c; }`,c=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uPitch;    // phosphor pitch, device px
uniform float uMaskKind; // 0 grille | 1 slot | 2 dots
uniform float uPalette;  // 0 phosphor | 1 amber | 2 ice | 3 magenta | 4 vapor | 5 rgb
uniform float uHue;      // hue rotation, radians (duotones only)
uniform float uScan;     // 0..1 scanline darkness
uniform float uNoise;    // 0..1 — drives sync jitter here
uniform float uTime;
uniform float uAnimated;
uniform float uBeam;     // electron-beam draw front, 0..1 along uBeamDir
uniform float uBeamAmt;  // Animation Intensity 0..1 — how hard the beam draws
uniform vec2  uBeamDir;  // sweep direction, screen space y-down (see scanDir.ts)
uniform float uBeamMode; // 0 linear | 1 radial out | 2 radial in | 3 uniform
${l}
${a.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec3 hsv2rgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}
vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

// Duotone palettes: shadow ink → highlight phosphor.
vec3 shadowInk(float id) {
  if (id < 0.5) return vec3(0.004, 0.075, 0.035); // phosphor mint
  if (id < 1.5) return vec3(0.085, 0.028, 0.0);   // amber
  if (id < 2.5) return vec3(0.0, 0.045, 0.10);    // ice
  if (id < 3.5) return vec3(0.075, 0.0, 0.09);    // magenta
  return             vec3(0.10, 0.0, 0.22);       // vapor (indigo)
}
vec3 highlight(float id) {
  if (id < 0.5) return vec3(0.55, 1.0, 0.78);     // phosphor mint
  if (id < 1.5) return vec3(1.0, 0.72, 0.24);     // amber
  if (id < 2.5) return vec3(0.62, 0.90, 1.0);     // ice
  if (id < 3.5) return vec3(1.0, 0.48, 0.88);     // magenta
  return             vec3(0.42, 1.0, 0.93);       // vapor (cyan)
}

void main() {
  vec2 px = vUV * uRes;
  float pitch = uPitch;
  float rowPitch = pitch * 1.3;
  // COVERAGE = HOW MUCH TUBE — now an in/out gate on the pixel (see
  // coverage.ts): inside the covered region the FULL tube (mask, scanlines,
  // grade, duty compensation), outside it the untouched tone-piped source.
  // Never a translucent crossfade of the whole screen.
  vec3 plainC = srcAt(uSrc, vUV);
  float cov = srcCovGate(vUV, dot(plainC, LUMA));

  // Per-scanline horizontal sync jitter (signal moves, mask stays put).
  float scanRow = floor(px.y / rowPitch);
  float jx = 0.0;
  // uAnimated is the ANIMATION DEPTH (0..1), not a switch: the jitter is a
  // signed excursion around a clean row, so scaling it lands on the still tube
  // at 0, and the reseed rate rides the same amount (a hash field has no
  // partial amplitude of its own).
  if (uAnimated > 0.0 && uNoise > 0.001) {
    // Cycle phase, not wall time: every cycle replays the same jitter, so an
    // export of whole cycles loops without a jump. Cycle 0 is unchanged.
    float tt = floor(fract(uTime) * 19.0 * uAnimated);
    jx = (hash21(vec2(scanRow, tt)) - 0.5) * uNoise * 1.8;
    // Rare full tear: one scanline rips sideways for a frame.
    float tear = step(0.996, hash21(vec2(scanRow * 0.37 + 7.0, tt)));
    jx += tear * (hash21(vec2(scanRow, tt + 3.0)) - 0.5) * uNoise * 30.0;
    jx *= uAnimated;
  }

  // Fixed phosphor geometry.
  float colI = floor(px.x / pitch);
  float fx = fract(px.x / pitch);
  // Slot/dot masks stagger alternate columns by half a cell.
  float yOff = (uMaskKind > 0.5) ? mod(colI, 2.0) * 0.5 : 0.0;
  float rowI = floor(px.y / rowPitch + yOff);
  float fy = fract(px.y / rowPitch + yOff);

  // One source sample per cell (jittered signal under the fixed mask).
  vec2 suv = vec2((colI + 0.5) * pitch + jx, (rowI + 0.5 - yOff) * rowPitch) / uRes;
  vec3 srcC = srcAt(uSrc, suv);
  // RGB triads sample per TRIAD, not per stripe. A triad's three stripes are one
  // pixel of the picture, so they must all read the SAME source point — sampling
  // each stripe at its own centre pulls R, G and B from spots a whole triad
  // apart, which scrambles every colour into a rainbow grid instead of an image.
  if (uPalette > 4.5) {
    float triadX = (floor(colI / 3.0) * 3.0 + 1.5) * pitch + jx;
    srcC = srcAt(uSrc, vec2(triadX, (rowI + 0.5 - yOff) * rowPitch) / uRes);
  }
  float lum = dot(srcC, LUMA);
  // Phosphor response: slight gamma lift so midtones glow.
  float l = pow(clamp(lum, 0.0, 1.0), 0.85);

  // Cell shape. Brightness grows the cell — highlights fuse into ribbons,
  // shadows crumble into specks (the reference-photo behaviour). The growth
  // drive is capped short of full: however hard brightness/contrast push, a
  // black gap always survives between cells, so the tube can never wash out
  // into a flat lit sheet with no structure left.
  float lShape = min(l, 0.92);
  float dxs = abs(fx - 0.5);
  float shape;
  // duty = fraction of the cell the lit shape actually covers. Used below to put
  // back the light the stencil blocks, so the tube isn't near-black.
  float duty = 1.0;
  if (uMaskKind > 1.5) {
    // Dot triads: radial stamp. Radius capped well below the cell so each
    // R/G/B subpixel stays a DISCRETE round dot on a black grid — even in the
    // brightest areas the dots must not fuse into ribbons (the LED-panel /
    // phosphor look in the reference).
    float r = length(vec2(dxs, abs(fy - 0.5)) * 2.0);
    // Radius range sized so the triad actually carries the picture's light: at
    // 0.30 a dot lit barely 7% of its cell, which capped the whole screen at
    // ~7% mean brightness no matter how hard the phosphors were driven. These
    // still never touch (0.88 < 1.0 plus the soft edge), so the black grid holds.
    float rad = mix(0.52, 0.88, lShape);
    shape = 1.0 - smoothstep(rad - 0.12, rad + 0.10, r);
    // Duty is measured at MID luminance and held fixed — never per-cell. A
    // per-cell duty would divide out exactly the thing it measures (cells grow
    // with brightness), flattening every cell to the same output and erasing the
    // picture into a uniform rainbow grid.
    duty = 3.14159 * 0.70 * 0.70 * 0.25;  // r is 2x centre distance → radius = rad/2
  } else {
    float hw = mix(0.20, 0.35, lShape);
    shape = 1.0 - smoothstep(hw - 0.10, hw + 0.06, dxs);
    duty = 2.0 * 0.275;                   // stripe spans +/- hw across the cell
    if (uMaskKind > 0.5) {
      // Slot mask: vertical breaks, tighter in the dark.
      float dys = abs(fy - 0.5);
      float vh = mix(0.26, 0.45, lShape);
      shape *= 1.0 - smoothstep(vh - 0.12, vh + 0.05, dys);
      duty *= 2.0 * 0.355;
    }
  }

  // Emission color.
  vec3 emiss;
  if (uPalette > 4.5) {
    // True RGB triads: each stripe emits one channel of the source. Only one of
    // the three channels is lit per stripe, so the stripe must emit at 3x for
    // the triad to average back to the source's own colour — otherwise the tube
    // reads ~3x too dark and the user has to crank Brightness to compensate
    // (which is what blew the picture out).
    float sub = mod(colI, 3.0);
    vec3 chan = sub < 0.5 ? vec3(1.0, 0.0, 0.0)
              : sub < 1.5 ? vec3(0.0, 1.0, 0.0)
              :             vec3(0.0, 0.0, 1.0);
    float cv = pow(dot(srcC, chan), 0.9);
    // Full-strength channel split — the coverage gate below decides whether
    // this pixel is tube at all, not how strong the stripes are.
    emiss = chan * cv;
    // Very bright pixels whiten across the triad (tube blows out).
    emiss += vec3(0.30) * smoothstep(0.82, 1.0, lum);
  } else {
    float t = smoothstep(0.03, 0.92, lum);
    vec3 body = mix(shadowInk(uPalette), highlight(uPalette), t);
    // White-hot cores above ~80% — reads as an over-driven tube.
    body += vec3(0.85) * smoothstep(0.78, 1.0, lum) * 0.55;
    if (abs(uHue) > 0.001) {
      vec3 hsv = rgb2hsv(body);
      hsv.x = fract(hsv.x + uHue / 6.2831853);
      body = hsv2rgb(hsv);
    }
    emiss = body * (0.06 + 0.94 * l);
  }

  // ── ELECTRON BEAM SCAN (construction reveal) ──
  // The beam DRAWS the picture and the dots STAY lit. uBeam is the draw front:
  // cells it has already passed are lit at full brightness; cells ahead of it
  // aren't drawn yet (dark). A hot scanline flares right at the front — the
  // excited phosphor — which the persistence pass lets settle into the steady
  // image just behind it. When uBeam reaches 1 the whole picture is drawn and
  // holds.
  //
  // Which WAY it draws comes from the Animation Style picker via uBeamDir /
  // uBeamMode (engine/scanDir.ts). A real tube only ever scans top→bottom, but
  // the picker is the universal direction control and engine/animStyle.ts
  // already runs the same preset over this engine's output, so a fixed downward
  // beam contradicted the setting the user picked.
  if (uAnimated > 0.0) {
    vec2 sp = vec2(vUV.x, 1.0 - vUV.y);                // 0,0 = top-left
    float coord;
    if (uBeamMode > 2.5) {
      coord = 0.0;                                     // pulse: draws all at once
    } else if (uBeamMode > 0.5) {
      float r = min(1.0, length(sp - 0.5) / 0.70710678);
      coord = uBeamMode > 1.5 ? 1.0 - r : r;           // ripple-in / wave
    } else {
      float span = abs(uBeamDir.x) + abs(uBeamDir.y);
      float lo = min(0.0, uBeamDir.x) + min(0.0, uBeamDir.y);
      coord = (dot(sp, uBeamDir) - lo) / max(span, 1e-4);
    }
    float gate = 1.0 - smoothstep(uBeam - 0.008, uBeam + 0.008, coord);
    float head = exp(-pow((coord - uBeam) / 0.018, 2.0)); // hot line at the front
    // Intensity = HOW HARD IT DRAWS: how dark the not-yet-scanned region sits
    // and how hot the flare is. Anchored so 0 % is a tube already showing its
    // full picture, not a black screen — the slider is the draw-on's depth, not
    // an on/off for the animation. It used to reach this engine only through
    // animStyle.ts, which dimmed the whole composited frame instead.
    float g = mix(1.0, gate, uBeamAmt);
    emiss = emiss * g + vec3(head) * 0.5 * uBeamAmt;
  }

  // Coverage gate on the emission itself: outside the imaged region the pixel
  // shows the plain (un-cell-snapped) source, so no phosphor pixelation leaks.
  emiss = mix(plainC, emiss, cov);

  // Scanlines: darkest at row boundaries, clear at row centers.
  float s = 0.5 + 0.5 * cos((px.y / rowPitch) * 6.2831853);
  float scan = 1.0 - uScan * 0.65 * s * cov;

  // Coverage = HOW MUCH TUBE, never an opacity crossfade to the source (that
  // would ghost a second copy of the picture through the phosphor). It thins the
  // tube's own structure: the mask and scanlines recede toward a clean, still
  // CRT-graded image as coverage drops.
  //
  // That structure factor also rides along in ALPHA so the composite pass can
  // tell "black gap between phosphors" from "dark picture". Without it, a bright
  // or high-contrast source drives the tube to white, the bloom halo goes white
  // with it, and the added glow floods the gaps — grid and scanlines disappear
  // exactly when the drive goes up.
  float maskA = mix(1.0, shape, cov) * scan;
  // The mask and the scanlines are stencils: a dot triad lights barely 7% of its
  // cell in the shadows, so multiplying by them raw threw away ~90% of the
  // picture's light and left a near-black screen — which is exactly why
  // Brightness had to be cranked until everything blew out. Dividing by the duty
  // cycle puts that average back: lit phosphors burn brighter, gaps stay black,
  // and mean brightness tracks the graded source. Gain is capped so the sparse
  // shadow dots don't detonate, and the whole compensation fades out with
  // coverage, since a receding mask blocks less to begin with.
  float scanMean = 1.0 - uScan * 0.325 * cov;
  float d = clamp(duty, 0.25, 1.0) * scanMean;
  outColor = vec4(emiss * maskA / mix(1.0, d, cov), maskA);
}
```

#### Shader #32 — `1citd-91emiv-.js` (module `67731`, lines `964-980`)

Context: `* cov;   float d = clamp(duty, 0.25, 1.0) * scanMean;   outColor = vec4(emiss * maskA / mix(1.0, d, cov), maskA); }`,u=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uCur;   // current phosphor frame
uniform sampler2D uHist;  // previous persisted frame
uniform float uDecay;     // base trail retention 0..~0.97
void main() {
  vec4 cur = texture(uCur, vUV);
  vec3 hist = texture(uHist, vUV).rgb;
  float lum = dot(hist, vec3(0.299, 0.587, 0.114));
  // Brighter trails hold longer; darks decay faster (0.55..1.0 of base decay).
  float decay = uDecay * (0.55 + 0.45 * lum);
  // Alpha (the phosphor-mask factor) passes through untouched — it's fixed
  // screen geometry, so it must not trail.
  outColor = vec4(max(cur.rgb, hist * decay), cur.a);
}
```

#### Shader #33 — `1citd-91emiv-.js` (module `67731`, lines `980-995`)

Context: `hed — it's fixed   // screen geometry, so it must not trail.   outColor = vec4(max(cur.rgb, hist * decay), cur.a); }`,h=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uTex;
uniform vec2 uStep;   // one-tap offset in UV (direction * spacing / res)
void main() {
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (int i = -6; i <= 6; i++) {
    float w = exp(-float(i * i) / 18.0);
    acc += texture(uTex, vUV + uStep * float(i)) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}
```

#### Shader #34 — `1citd-91emiv-.js` (module `67731`, lines `995-1086`)

Context: `(i * i) / 18.0);     acc += texture(uTex, vUV + uStep * float(i)) * w;     wsum += w;   }   outColor = acc / wsum; }`,f=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uGrille;
uniform sampler2D uHalo;
uniform vec2  uRes;
uniform float uCurve;     // 0..1 barrel amount
uniform float uVig;       // 0..1 vignette
uniform float uNoiseAmt;  // 0..1 static grain
uniform float uAberr;     // convergence error, device px
uniform float uIntensity; // master gain
uniform float uGlowGain;  // bloom gain
uniform float uTime;
uniform float uAnimated;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 warp(vec2 uv, float k) {
  vec2 c = uv - 0.5;
  float r2 = dot(c, c);
  return 0.5 + c * (1.0 + k * r2 + k * 0.6 * r2 * r2);
}

void main() {
  vec2 uv = warp(vUV, uCurve * 0.30);

  // Hard bezel outside the curved screen, with a whisper of edge falloff.
  vec2 dd = min(uv, 1.0 - uv);
  float inside = step(0.0, min(dd.x, dd.y));
  float edgeFade = smoothstep(0.0, 0.006 + uCurve * 0.006, min(dd.x, dd.y));

  // Horizontal RGB convergence error — the guns don't quite land together.
  float ab = uAberr / uRes.x;
  vec3 col = vec3(
    texture(uGrille, uv - vec2(ab, 0.0)).r,
    texture(uGrille, uv).g,
    texture(uGrille, uv + vec2(ab, 0.0)).b
  );
  vec3 halo = texture(uHalo, uv).rgb;
  // Phosphor-mask factor at this pixel (1 = lit cell, ~0 = black gap / scanline).
  float maskA = texture(uGrille, uv).a;

  // Flicker + rolling luminance band when animated.
  float I = uIntensity;
  if (uAnimated > 0.0) {
    // Both terms are phrased as a DEVIATION from the steady tube (1.0) and then
    // scaled by the depth, so Intensity 0 leaves I at exactly uIntensity — the
    // still frame — instead of parking it 3.5% down with the flicker frozen.
    float flick = -0.035 + 0.035 * sin(uTime * 12.566371)
       + 0.025 * (hash21(vec2(floor(fract(uTime) * 24.0 * uAnimated), 3.0)) - 0.5);
    I *= 1.0 + uAnimated * flick;
    // The hum bar rolls one full screen per cycle, so it is back where it
    // started when the cycle wraps (at 0.13 screens per cycle it teleported at
    // every loop point). Intensity still sets how bright the bar is.
    float bandPos = fract(uv.y - fract(uTime)) - 0.5;
    I *= 1.0 + uAnimated * 0.12 * exp(-bandPos * bandPos * 36.0);
  }

  // Soft-saturated bloom screen-added over the tube face. Held back inside the
  // mask's black gaps so a bright/high-contrast picture can't bloom the grid
  // and the scanlines shut — the structure survives at any drive level.
  vec3 glow = 1.0 - exp(-halo * (uGlowGain * I) * 1.8);
  col = col * I + glow * (1.0 - 0.5 * col);

  // Broadcast static: fine luminance grain, heavier in the shadows.
  if (uNoiseAmt > 0.001) {
    // Same rule as the sync jitter: the static re-scatters at a rate set by the
    // depth, so at 0 it is the fixed grain the paused tube shows.
    float tn = fract(uTime) * uAnimated;
    float n = hash21(vUV * uRes + vec2(fract(tn) * 913.0, fract(tn * 0.71) * 541.0));
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    col += (n - 0.5) * uNoiseAmt * mix(0.16, 0.05, clamp(lum * 2.0, 0.0, 1.0));
  }

  // Corner vignette on the warped screen.
  vec2 c = uv - 0.5;
  col *= 1.0 - uVig * smoothstep(0.08, 0.55, dot(c, c));

  col *= edgeFade * inside;
  // Everything above stacks multiplicatively — mask compensation, master gain,
  // bloom, flicker. A hard clamp here lets that stack pin whole regions at pure
  // white, which is what made Brightness/Contrast wash the picture out of the
  // frame. Roll the highlights off instead: overdrive compresses, tonal
  // separation (and the phosphor structure) survives at any drive.
  vec3 s = 0.75 + 0.25 * (1.0 - exp(-max(col - 0.75, 0.0) / 0.25));
  col = mix(col, s, step(vec3(0.75), col));
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #35 — `1citd-91emiv-.js` (module `77609`, lines `1210-1455`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,n=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uHtPx;      // screen pitch, px
uniform vec3  uAng;       // per-gun screen angles, radians
uniform float uReg;       // per-gun registration offset, px
uniform float uLevels;    // posterise steps per gun
uniform float uChroma;    // hue push (luminance preserved, see gunDrive)
uniform float uGain;      // output gain, compensates a pure gun's low luma
uniform float uDensity;   // master coverage (Coverage slider) → dot AREA
uniform float uCov;       // master coverage, clamped 0..1 → screen vs. picture
uniform float uContrast;  // tone pipeline contrast factor
uniform float uEmit;      // emission gain (Brightness slider), 0..2
uniform float uInvert;    // 0/1
// ---- press motion ----------------------------------------------------------
// TWO rules, both learned by getting them wrong.
//
// 1. THE MOTION MUST BE COHERENT IN TIME. Re-rolling a random offset every
//    printed frame does not read as a plate moving, it reads as a still picture
//    with noise on it, and no amount of amplitude fixes that — it only makes it
//    a noisier still. So each plate follows a SMOOTH PATH through the loop, and
//    the path is merely SAMPLED on the print clock. A moving thing sampled at
//    12fps reads as printed animation; a shaking thing does not read as
//    anything. Randomness survives only as grit, at a fraction of a pixel.
//
// 2. THE MOTION MUST BE VISIBLE AT PICTURE SCALE. What people recognise as riso
//    animation is MISREGISTRATION: the colour separations sliding apart and back
//    together, edges opening into fringes you can see across the room. That is
//    tens of pixels of plate travel, not the sub-pixel wobble a physical press
//    would actually have. Motion that only shifts dot edges is texture, and
//    texture on its own is what "looks like static" means.
//
// So a plate here moves as a RIGID BODY — slide, twist and stretch together,
// screen included, because the screen is printed on the plate — and it does so
// along a slow two-octave orbit, all frequencies integer over the loop so an
// exported loop closes on itself.
//
// Every amplitude is scaled by Animation Intensity on the JS side, so all of
// them are 0 at Intensity 0 and the plates sit exactly on their still offsets.
uniform float uFrame;     // index of the current printed frame (hash seed)
uniform float uTq;        // that frame's phase through the loop, 0..1
// The plate orbits are evaluated ONCE PER FRAME on the CPU (plateOrbits below),
// not per pixel: they are frame constants, and computing eighteen sines per
// pixel to arrive at three vectors cost ~20% of the render for nothing.
uniform vec2  uOrb[3];    // plate slide this frame, px  ← the main event
uniform vec3  uSpin;      // plate twist about frame centre, rad
uniform vec3  uBreath;    // plate stretch, fraction
uniform vec3  uInk;       // plate ink multiplier this frame
uniform float uSeat;      // per-frame random re-seat, px (grit, sub-pixel)
uniform float uGrain;     // per-frame ink boil (dot-size), 0..1
uniform vec2  uShake;     // whole-frame paper-feed slop, px

// The three guns. Near-pure primaries with a whisker of cross-bleed, which is
// what a phosphor triad actually measures — dead-pure channels read as a test
// card rather than as a lit screen.
const vec3 GUN[3] = vec3[3](
  vec3(1.00, 0.05, 0.06),
  vec3(0.04, 0.95, 0.30),
  vec3(0.10, 0.13, 1.00));

// Per-gun registration directions. A misaligned gun shifts its whole field, so
// the offset is rigid; this is what splits edges into colour fringes.
const vec2 REG_DIR[3] = vec2[3](
  vec2(-1.0, 0.5), vec2(1.0, -0.6), vec2(0.2, 1.0));

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Cheap value hashes. They are only ever fed integers — frame index, plate
// index, cell coordinate — so a given frame of the loop always hashes to the
// same press state and the loop closes on itself.
float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// Smooth value noise on the cell lattice. The ink boil needs a SCALE: noise
// drawn per cell has none, and a texture with no scale is television static.
// This gives blotches several cells wide that swell and starve together, which
// is how ink actually pools on a drum.
float vnoise(vec2 p, float seed) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i + seed);
  float b = hash21(i + vec2(1.0, 0.0) + seed);
  float c = hash21(i + vec2(0.0, 1.0) + seed);
  float d = hash21(i + vec2(1.0, 1.0) + seed);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  // Brightness deliberately does NOT bias here. Anything added to the source
  // tone travels straight through gunDrive into dot AREA, which is exactly what
  // Coverage already does — the two sliders then read as one control. Brightness
  // acts on the guns' emission instead (see emit()).
  c = clamp((c - 0.501961) * uContrast + 0.501961, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// How hot the lit dots burn, at whatever area the screen gave them.
//
// A gun is near-pure, so scaling past 1.0 would only clip one channel and pin a
// hot field to a flat primary. The overflow is spilled into the other two guns
// instead: a strongly lit region blooms through its own hue toward a white core,
// which is the highlight behaviour that makes this an emissive screen rather
// than ink. Below 1.0 it simply dims, and the dot grid stays put either way.
vec3 emit(vec3 c) {
  c *= uEmit;
  float over = max(0.0, max(max(c.r, c.g), c.b) - 1.0);
  return clamp(c + vec3(over), 0.0, 1.0);
}

// How hard each gun fires. Hue is pushed out to a near-pure primary, but the
// pixel's LUMINANCE is put back afterwards, and that second half is the whole
// trick: boosting saturation the naive way clips the dominant channel to 1.0,
// so a lit red wall and a red shadow both come out as full-strength red. Every
// coloured region then collapses to maximum dot coverage and you get flat solid
// fields with all the modelling burned out of them.
//
// Brightness has to ride on dot AREA — that is what a halftone is for — so the
// screen must be handed a value that still varies with tone.
vec3 gunDrive(vec3 c) {
  float l = dot(c, LUMA);
  vec3 s = max(mix(vec3(l), c, uChroma), vec3(0.0));   // push hue outward
  float m = max(max(s.r, s.g), s.b);
  s = m > 1e-4 ? s / m : vec3(1.0);                    // normalise to pure hue
  return clamp(s * l * uGain, 0.0, 1.0);               // luminance back on top
}

// Analytic rotated-grid halftone. MAX_R stays under half a cell diagonal
// (0.707), so even a fully lit field keeps its dark interstices and the screen
// remains visible everywhere — that grid of black specks over solid colour is
// the most recognisable thing about the look, and letting dots fuse erases it.
const float MAX_R = 0.66;
float halftone(vec2 p, float ang, float d, float blot) {
  float s = sin(ang), c = cos(ang);
  vec2 q = (mat2(c, -s, s, c) * p) / uHtPx;
  vec2 g = fract(q) - 0.5;
  float r = sqrt(clamp(d, 0.0, 1.0)) * MAX_R;
  // Ink boil. A press never lays the same dot twice, so every dot re-rolls its
  // size each printed frame. This is the motion that carries the whole effect:
  // the plate offsets only move coloured edges, while the boil makes the entire
  // ink surface breathe. Reseeded per frame so it crawls instead of sliding.
  //
  // Two octaves, weighted hard toward the coarse one: blotches a few cells wide
  // are the ink, and the per-cell speck on top is only the tooth of the paper.
  // All-speck was the first cut and it looked like static.
  //
  // The blotch field arrives from the caller because it belongs to the SHEET,
  // not to a plate: one field shared by all three guns, in unrotated screen
  // space. Evaluating it per gun meant three lots of smooth noise per pixel and
  // cost a fifth of the whole render for a difference no one can see.
  if (uGrain > 0.0) {
    float tooth = hash21(floor(q) * 1.7 + uFrame * 31.0) - 0.5;
    r *= 1.0 + (blot * 0.8 + tooth * 0.2) * uGrain;
    r = min(r, MAX_R);
  }
  float aa = 1.2 / uHtPx;
  return 1.0 - smoothstep(r - aa, r + aa, length(g));
}

void main() {
  vec2 px = vUV * uRes;
  // The ground is black. Everything below ADDS to it.
  vec3 col = vec3(0.0);

  // Ink pooling on the sheet — one field for all three plates, see halftone().
  float blot = uGrain > 0.0 ? vnoise(px / uHtPx * 0.22, uFrame * 17.0) - 0.5 : 0.0;


  for (int i = 0; i < 3; i++) {
    float fi = float(i);

    // One press state per plate per printed frame.
    float seed = uFrame * 3.0 + fi * 7.0;

    // RIGID-BODY PLATE MOVE. Twist and stretch are taken about the frame centre
    // and driven off the same orbit as the slide, because a plate that slips in
    // the press also cocks slightly — correlating them reads as one physical
    // object being badly seated, where independent wobbles read as three
    // unrelated glitches.
    float cs = cos(uSpin[i]), sn = sin(uSpin[i]);
    vec2 q = (mat2(cs, -sn, sn, cs) * (px - uRes * 0.5)) * (1.0 + uBreath[i]);

    // Grit: a sub-pixel re-seat, re-rolled per printed frame. Deliberately far
    // too small to be the motion — it is the roughness ON the motion. It was
    // the motion once, and that is exactly when this looked like static.
    vec2 seat = vec2(hash11(seed) - 0.5, hash11(seed + 41.0) - 0.5) * 2.0 * uSeat;

    // The still plate position — and, crucially, THE SCREEN. The halftone grid
    // is evaluated here and never anywhere else, so the lattice is nailed to the
    // frame while the picture slides underneath it.
    //
    // Physically the screen is printed on the plate and should travel with it,
    // and that is how this was first written. It scrambles: at this pitch a few
    // px of travel is a large fraction of a cell, so the three grids land in a
    // new beat relationship every printed frame and the rosette re-forms from
    // scratch — measurably, consecutive frames differed as much as frames half a
    // loop apart. A fixed lattice is the armature that lets the eye read the
    // movement at all: dots hold their places and only swell and shrink as the
    // image travels through them.
    vec2 sp = px + REG_DIR[i] * uReg;
    // Where this plate SAMPLES the picture: the full rigid-body move.
    vec2 ip = q + uRes * 0.5 + REG_DIR[i] * uReg + uOrb[i] + seat + uShake;

    // Inking pulses across the RUN, not frame to frame: a plate starves and
    // floods over the loop, so its colour swells and recedes. Per-frame random
    // inking was tried first and it strobes — a flat field flipping a posterise
    // level every 83ms is a flicker, not a print. Slow, and the same field
    // instead breathes through one level over half a second.
    float ink = uInk[i];

    // Posterise BEFORE screening. A flat field then maps to one dot size, which
    // is what makes a background read as a single solid colour carrying an even
    // grid, rather than a photographic ramp of ever-changing dots.
    float v = clamp(gunDrive(srcAt(ip / uRes))[i] * uDensity * ink, 0.0, 1.0);
    v = floor(v * uLevels + 0.5) / uLevels;

    // NOTE: the screen angle is NOT jittered per frame. It was, and it is the
    // single change that made this look like static: a rotation is applied
    // about the origin, so a jitter small enough to be plausible at the centre
    // still swings the far corner by whole cells and re-forms the entire
    // rosette every frame. The plates translate; the screens stay put.
    col += GUN[i] * halftone(sp, uAng[i], v, blot);
  }

  // Coverage thins the dots via uDensity, but the screen's ground is BLACK —
  // winding the guns down alone left an empty plate rather than the picture, so
  // the bottom of the slider was a black frame. Fade the whole screened result
  // onto the source at the same rate (clamped at the neutral 85, so the default
  // look and everything above it are untouched): coverage 0 is the untouched
  // source, which is what Coverage means (see engine/coverage.ts).
  outColor = vec4(mix(srcAt(vUV), emit(col), uCov), 1.0);
}
```

#### Shader #36 — `1citd-91emiv-.js` (module `83268,76157`, lines `1837-2665`)

Context: `out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,U=`
```glsl
#version 300 es
precision highp float;

in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;
// Loop position, 0..1, exactly one cycle per animSpeed — the clock the rest of
// the engine animates on, and the only one that loops. uTime is seconds-ish and
// advances 3.0 per cycle, so anything keyed to it lands mid-stride at the loop
// seam. 0 when not animating.
uniform float uPhase;
uniform int uStyle;// 0=diamond 1=fluted 2=hammered 3=liquid 4=pixel 5=ripple 6=crackle 7=chevron 8=seedy 9=cross 10=hexagon 11=jello

// Pattern rotation, radians. The pane is milled at an angle: screen coords are
// rotated INTO pattern space before any height map is evaluated, and the normal
// that comes back out is rotated the other way into screen space, so refraction,
// dispersion and every glint still point where the tilted surface actually
// faces. Rotating the finished image instead would spin the picture too.
uniform float uAngle;
// Travel direction of the signature animation, screen space, y-down. This is
// the Animation Style picker (engine/scanDir.ts) — same vector every other
// replacement engine sweeps along, so the picker steers the glass as well.
uniform vec2 uDir;
// Whole-cell pane drift per cycle, in PATTERN space (applied after the rotation).
// Zero for the textures that move by seed orbit instead — see SIGNATURE MOTION.
uniform vec2 uDrift;
// Which way the reeded pane slides along its own cross-axis: +1 or -1. Derived
// from uDir on the CPU because it depends on uAngle too (a pane rotated 90 deg
// travels vertically, so "left to right" has to become "along the reed normal").
uniform float uFlow;
// ANIMATION DEPTH 0..1 (Animation Intensity), for the motions that CAN be scaled
// without breaking the export loop — the ones that are an amplitude rather than
// a travel. See the note at the uPhase uniform write in renderLiquidGlass().
uniform float uAnimAmt;

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

uniform float uScale;       // cell scale / frequency
uniform float uRefract;     // UV displacement throw
uniform float uReflect;     // Specular highlight strength
uniform float uDispersion;  // RGB chromatic split
uniform float uFrost;       // Edge blur
uniform float uFog;         // White haze
uniform float uDepth;       // Glass thickness — scales the refraction throw (100 = neutral)
uniform float uSplay;       // Jello: how far the domes spread toward each other (100 = default)
uniform float uReedWave;    // Fluted: how much the reeds curve into waves (0 = straight)
uniform float uCov;         // 0..1 master Coverage: how much glass is in the way

uniform float uBright;
uniform float uContrast;
uniform float uInvert;

// ── Noise Primitives ──
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}

// Gradient noise. The gradients MUST be centred (hash*2-1): hash22 alone is
// all-positive, which biases every cell the same way and prints a faint square
// lattice across the pane — visible as a grid once the liquid pattern is large
// and smooth enough to see through.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix( mix( dot( hash22(i + vec2(0.0,0.0)) * 2.0 - 1.0, f - vec2(0.0,0.0) ),
                   dot( hash22(i + vec2(1.0,0.0)) * 2.0 - 1.0, f - vec2(1.0,0.0) ), u.x),
              mix( dot( hash22(i + vec2(0.0,1.0)) * 2.0 - 1.0, f - vec2(0.0,1.0) ),
                   dot( hash22(i + vec2(1.0,1.0)) * 2.0 - 1.0, f - vec2(1.0,1.0) ), u.x), u.y);
}

// ── SIGNATURE MOTION ────────────────────────────────────────────────────────
// Every texture moves ONE WAY and lands back on its exact starting state after
// one cycle of uPhase, so the exported loop closes without ever reversing.
// Which mechanism a texture gets is decided by what its height map is:
//
//   PANE DRIFT (diamond, cross, hexagon, pixel, chevron, and the reeds) — the
//   sheet slides bodily across the picture along the Animation Style vector, by
//   exactly one cell per cycle. These maps are periodic on their cell, so a
//   whole-cell shift IS the identity and the loop closes for free. Applied once
//   to p in main() (uDrift), so coverage holes travel with the pane too.
//
//   SEED ORBIT (hammered, crackle, seedy, liquid) — the voronoi seeds / bubbles
//   / noise field each travel a small CIRCLE, each at its own hashed starting
//   angle. A hash lattice is NOT periodic under translation, so drifting one
//   could never close a loop; a circle closes exactly. And unlike the sin()
//   wobble this replaces, a circle never turns around: the dimples and plates
//   keep creeping the same way for as long as it runs. A sine is a circle seen
//   edge-on, which is precisely why it read as a shudder.
//
// Both are keyed to uPhase, never to uTime — uTime does not loop.

// Offset for a seed in cell, travelling a circle of the given radius once per
// cycle.
vec2 seedOrbit(vec2 cell, float radius) {
  if (uTime <= 0.0) return vec2(0.0);
  // Hashed start angle, so neighbouring seeds are never in step — in lockstep
  // the whole field reads as one sliding sheet instead of as churn.
  float a = 6.2831853 * (uPhase + hash22(cell + 7.13).x);
  // The orbit RADIUS is an amplitude, so the depth scales it directly and the
  // loop still closes (the angle sweeps a whole turn per cycle either way).
  return vec2(cos(a), sin(a)) * radius * uAnimAmt;
}

// ── Glass Height Maps (Returns Elevation) ──

// 0: Diamond (Square pyramid grid)
float mapDiamond(vec2 p) {
  vec2 f = fract(p);
  // Distance to the edge of the cell (pyramid shape)
  float d = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
  return d * 2.0; // 0 at edges, 1 at peak
}

// 1: Fluted (Vertical cylinders/reeds)
float mapFluted(vec2 p) {
  float f = fract(p.x);
  // Semicircle profile: sqrt(1 - x^2)
  float x = f * 2.0 - 1.0;
  return sqrt(max(0.0, 1.0 - x*x));
}

// 2: Hammered (Smooth Voronoi bumps)
float mapHammered(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float minDist = 1.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 cell = i + neighbor;
      // Each dimple creeps round a small circle. Radius stays well under the
      // 0.5 of headroom the 3x3 neighbourhood gives, so no seed can wander far
      // enough that a cell outside the searched ring becomes the nearest one
      // (which shows up as dimples popping in and out).
      vec2 point = hash22(cell) + seedOrbit(cell, 0.18);
      vec2 diff = neighbor + point - f;
      float dist = length(diff);
      minDist = min(minDist, dist);
    }
  }
  return smoothstep(0.0, 1.0, 1.0 - minDist); // inverted voronoi spheres
}

// 3: Liquid (FBM). A pour of molten glass is a FEW large lobes, not a field of
// grain: the cell frequency that suits reeds/tiles (up to ~70 across the frame)
// turns an equal-octave FBM into burlap, which is what made this read as a
// generic texture overlay instead of liquid. So the domain is scaled well down
// and the upper octaves are damped — the base lobe carries the surface, the
// octaves only ripple its edges.
float mapLiquid(vec2 p) {
  p *= 0.25;
  // The pour circles rather than sloshing: sin/cos of the SAME angle is a
  // circle, sin/cos of two unrelated rates is a lissajous that stalls and
  // reverses twice a lap. It also loops, which the old uTime pair never did.
  p += 0.9 * seedOrbit(vec2(0.0), 1.0);
  // Octave weights are chosen by their SLOPE contribution (amp x freq), not by
  // amplitude: the normal is a derivative, so a 0.25-amplitude octave at 4x the
  // frequency dominates the surface and pebbles it. Here the base lobe carries
  // ~3x the slope of the detail octave.
  float n = noise(p);
  n += 0.16 * noise(p * 2.0 + 1.7 * seedOrbit(vec2(31.0), 1.0));
  return n * 3.0;
}

// 4: Pixel (rounded square glass tile per cell)
float mapPixel(vec2 p) {
  vec2 f = abs(fract(p) - 0.5) * 2.0;      // 0 at centre, 1 at edge
  float d = pow(pow(f.x, 6.0) + pow(f.y, 6.0), 1.0 / 6.0); // squircle
  return smoothstep(1.0, 0.6, d);          // flat top, rounded bevel, 0 in grout
}

// 5: Ripple (concentric water rings radiating from each cell centre)
float mapRipple(vec2 p) {
  vec2 f = fract(p) - 0.5;
  float d = length(f);
  // Rings travel OUTWARD from each cell centre — two full rings per cycle, so
  // the crests keep marching away and the field is identical again at uPhase 1.
  // A drifting pane is wrong for this one: concentric rings have no axis, so
  // sliding them sideways just slides a static texture.
  // Crossfaded against the STILL ring field rather than scaling the phase: the
  // phase term is two whole cycles per loop and shrinking it by a fraction is
  // exactly what would put a seam in an exported GIF. Mixing two phase-periodic
  // fields keeps every endpoint intact and costs one extra cos.
  float rings = mix(
    0.5 + 0.5 * cos(d * 26.0),
    0.5 + 0.5 * cos(d * 26.0 - uPhase * 12.5663706),
    uAnimAmt
  );
  return rings * smoothstep(0.7, 0.0, d); // fade rings toward cell edge
}

// 6: Crackle / Ice (sharp voronoi ridges between flat frozen panes)
float mapCrackle(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 cell = i + nb;
      // Small orbit only: the crack lines are the d2-d1 ridge between seeds, so
      // they move at several times the seed's own speed. 0.12 is about as far
      // as the plates can creep before the ice reads as liquid.
      vec2 pt = nb + hash22(cell) + seedOrbit(cell, 0.12);
      float d = length(pt - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
    }
  }
  float edge = d2 - d1;                 // 0 on the crack line, grows into the pane
  return smoothstep(0.0, 0.14, edge);   // raised flat panes, sharp valleys = cracks
}

// 7: Chevron / Prism (chevron-sheared glass bars — rounded, like reeded glass
// bent into a zigzag)
//
// The profile across each bar is a semicircle, NOT the linear sawtooth this
// used to be. A sawtooth has the SAME slope at every point of a facet, so every
// pixel of that facet carries an identical normal — and the tight specular
// (pow(dot, 110) further down) either misses a facet entirely or lights it up
// whole. Half the facets aligned with the key light, so the "sparkle" landed as
// a broad flat white wash over half the frame: measured +11 mean luminance and
// 3x the contrast sd of the source, i.e. a bland white texture laid over the
// picture instead of glass you can see through.
//
// A round bar sweeps its normal continuously from flat at the crown to steep at
// the seam, so only a thin band near each seam can catch the highlight. That
// gives the sharp zigzag glint line the style is named for, and leaves the
// crown of every bar optically clear.
float mapChevron(vec2 p) {
  float zig = abs(fract(p.y) - 0.5) * 2.0;  // vertical triangle 0..1..0
  float t = fract(p.x + zig * 0.5);         // shear x by zig => chevron V facets
  float u = t * 2.0 - 1.0;                  // -1..1 across the bar
  return sqrt(max(0.0, 1.0 - u * u));       // round bar: flat crown, steep seam
}

// 8: Seedy (sparse round bubbles trapped in the glass)
float mapSeedy(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float h = 0.0;
  for(int y=-1; y<=1; y++) {
    for(int x=-1; x<=1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 rnd = hash22(i + nb);
      if (rnd.x < 0.55) continue;           // ~45% of cells hold a bubble
      vec2 c = nb + 0.25 + rnd * 0.5 + seedOrbit(i + nb, 0.10);
      float d = length(c - f) / (0.14 + rnd.y * 0.22);
      h = max(h, sqrt(max(0.0, 1.0 - d*d)));// hemispherical cap
    }
  }
  return h;
}

// 9: Cross-reeded (waffle — vertical + horizontal reeds crossed)
float mapCross(vec2 p) {
  float fx = fract(p.x) * 2.0 - 1.0;
  float fy = fract(p.y) * 2.0 - 1.0;
  float rx = sqrt(max(0.0, 1.0 - fx*fx));
  float ry = sqrt(max(0.0, 1.0 - fy*fy));
  return max(rx, ry);                       // crossed cylinders => waffle grid
}

// 10: Hexagon (honeycomb glass tiles)
float mapHex(vec2 p) {
  vec2 s = vec2(1.0, 1.7320508);
  vec2 a = mod(p, s) - s * 0.5;
  vec2 b = mod(p + s * 0.5, s) - s * 0.5;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;   // offset to the nearest hex centre
  // HEXAGONAL distance, not euclidean. length(g) is a circle inscribed in the
  // cell, so the pane came out as a field of round bumps with no six-sided
  // anything — the max-projection metric traces the real cell wall, and hits
  // 0.5 exactly on it, so the tile can have flat faces and straight seams.
  vec2 q = abs(g);
  float d = max(q.x, q.x * 0.5 + q.y * 0.8660254);
  return smoothstep(0.5, 0.33, d);          // flat hex face, bevel, then seam
}

// 11: Jello (fat wobbly gummy domes — glass pixel gone soft; it jiggles like
// set jelly). Falls through to the generic refraction path (no grout/solid-tile
// branch), so the image bends THROUGH each dome like a bank of little lenses.
float mapJello(vec2 p) {
  // Undulate the lattice so the cells read as soft set jelly, not a rigid grid.
  // seedOrbit loops on uPhase, so an exported GIF stays seamless and a still
  // frame just gets a fixed, organic wobble.
  p += 0.10 * vec2(
    sin(p.y * 2.7 + 6.2831853 * seedOrbit(vec2(7.0), 1.0).x),
    cos(p.x * 2.7 + 6.2831853 * seedOrbit(vec2(23.0), 1.0).y)
  );
  vec2 f = abs(fract(p) - 0.5) * 2.0;          // 0 centre, 1 edge
  // Gummy roundness: squircle power ~2.4 is far rounder than pixel's 6, so the
  // cell is a soft blob rather than a crisp tile.
  float d = clamp(pow(pow(f.x, 2.4) + pow(f.y, 2.4), 1.0 / 2.4), 0.0, 1.0);
  // Fat hemispherical bulge = the jelly dome; the 0.65 power flattens the crown
  // and rounds the shoulders so it magnifies like a wobbly lens, not a spike.
  float dome = pow(max(0.0, 1.0 - d * d), 0.65);
  // Splay spreads the domes toward one another: high = they fill the grout and
  // nearly touch (packed jelly), low = separate blobs with dark seams between.
  float sp = clamp(uSplay / 100.0, 0.0, 2.0);
  return dome * smoothstep(1.02 + sp * 0.10, 0.90 - sp * 0.22, d);
}

// ── Coverage: HOW MUCH GLASS IS IN FRONT OF THE IMAGE ──
// Coverage is not opacity. The glass that is still there bends, splits and
// glints at FULL strength; there is simply less of it, and the bare image shows
// through where it isn't. Each style drops its own structural unit — whole
// reeds for fluted, rows for chevron, tiles for the grids, organic patches for
// liquid — picked by a stable per-cell rank, so winding coverage down uncovers
// the picture cell by cell instead of dimming the whole pane (the mark-thinning
// rule in engine/coverage.ts, same idea as stippling's dot rank test).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float coverageMask(vec2 p) {
  if (uCov >= 0.999) return 1.0;
  if (uCov <= 0.001) return 0.0;
  float rank;
  if (uStyle == 1) {
    rank = hash21(vec2(floor(p.x), 0.0));          // fluted: whole reeds
  } else if (uStyle == 7) {
    rank = hash21(vec2(0.0, floor(p.y)));          // chevron: whole rows
  } else if (uStyle == 3) {
    rank = clamp(noise(p * 0.15) * 2.2 + 0.5, 0.0, 1.0); // liquid: soft patches
  } else if (uStyle == 10) {
    vec2 s = vec2(1.0, 1.7320508);                 // hexagon: whole cells
    vec2 a = mod(p, s) - s * 0.5;
    vec2 b = mod(p + s * 0.5, s) - s * 0.5;
    vec2 c = dot(a, a) < dot(b, b) ? p - a : p - b;
    rank = hash21(floor(c * 4.0 + 0.5));
  } else {
    rank = hash21(floor(p));                       // grid + voronoi cells
  }
  // Soft 0.1-wide window so a cell grows in as the slider crosses its rank,
  // instead of popping. Outside the window it is fully glass or fully bare.
  return clamp((uCov - rank) / 0.1, 0.0, 1.0);
}

// Value noise on hash21, 0..1. The frost grain needs this rather than the
// gradient noise() above: gradient noise is ~0-centred and its amplitude
// collapses at the 2-3 pixel scale a ground-glass surface lives at, which
// leaves the pane looking smooth instead of etched.
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

/** Height of the ground-glass surface at a screen-pixel position. */
float frostGrain(vec2 p) {
  return vnoise(p) * 0.6 + vnoise(p * 2.3 + 11.0) * 0.4;
}

// ── Reeded pane in motion (style 1 only) ────────────────────────────────────
// A reeded panel animates by MOVING THE GLASS, not the picture: the pane shifts
// sideways in front of a fixed image, and each reed drags its own vertical slice
// of that image along with it, squeezing and releasing as it goes. That is the
// whole look of real fluted glass in motion, and it costs nothing extra — the
// normals are already derived from this height field, so shifting the field
// shifts the refraction with it.
//
// The motion is a ONE-WAY GLIDE, not a rock. A sway reverses, and a reversal is
// the one thing a sheet of glass sliding past you never does — the picture
// squeezes open and then unwinds back through exactly the states it came from,
// which reads as a wobble rather than as travel.
//
// Travel loops anyway, for free: mapFluted is periodic in p.x with period 1
// (fract), so shifting the pane by EXACTLY ONE REED over a cycle returns the
// height field to itself. uPhase runs 0..1 per animSpeed, so shifting p.x by
// uFlow * uPhase is a constant-velocity glide with a seamless export loop — no
// turnaround needed to close it.
//
// The generic flow-film noise is deliberately NOT used here: it is isotropic, so
// it puts y-structure into a surface whose entire read is "no y-structure", and
// the reeds turn to mush. Instead:
//   1. GLIDE — one reed per cycle, in the direction uFlow picks out of the
//      Animation Style vector. Each lens hands its slice of the image to its
//      neighbour at the seam and keeps going.
//   2. BOW — a lateral wave running down the reed axis, so the reeds are
//      hand-pulled rather than machine-straight and the refracted slice crawls
//      down each column. Amplitude is small (0.06 cell) on purpose: it adds
//      ~2% y-slope, enough to see, far too little to break the vertical read
//      or to wake the tilt-gated sheen into a haze. Its phase advances with the
//      glide (one cycle per loop), so it travels with the pane instead of
//      standing still and pulsing.
// Static reed wave: curves the vertical reeds by shifting each column of the
// pane sideways as a function of y. uReedWave 0 = straight (unchanged); higher
// bends the reeds into waves / folds. Applied before flutedPane's animation bow.
vec2 flutedReeds(vec2 p) {
  p.x += (uReedWave / 100.0) * 0.20 * sin(p.y * 1.2);
  return p;
}

vec2 flutedPane(vec2 p) {
  float a = uPhase * 6.2831853;
  p.x += uFlow * uPhase;
  p.x += 0.06 * sin(p.y * 0.35 + a) * uAnimAmt;   // bow: an amplitude, scalable
  return p;
}

// Get height based on style
float getHeight(vec2 p) {
  float h = 0.0;
  if (uStyle == 0) h = mapDiamond(p);
  else if (uStyle == 1) h = mapFluted(uTime > 0.0 ? flutedPane(flutedReeds(p)) : flutedReeds(p));
  else if (uStyle == 2) h = mapHammered(p);
  else if (uStyle == 3) h = mapLiquid(p);
  else if (uStyle == 4) h = mapPixel(p);
  else if (uStyle == 5) h = mapRipple(p);
  else if (uStyle == 6) h = mapCrackle(p);
  else if (uStyle == 7) h = mapChevron(p);
  else if (uStyle == 8) h = mapSeedy(p);
  else if (uStyle == 9) h = mapCross(p);
  else if (uStyle == 10) h = mapHex(p);
  else h = mapJello(p);

  // No shared "flow film" any more. It was isotropic noise added to EVERY
  // texture's height, on its own non-looping uTime clock: a second motion
  // running crosswise to whatever the texture itself was doing, which is what
  // made the animated pane read as a shimmering overlay rather than as glass
  // moving. Each map now carries its own one-way motion (SIGNATURE MOTION).
  return h;
}

// Calculate normal map via finite difference
vec3 getNormal(vec2 p) {
  vec2 e = vec2(0.01, 0.0);
  float hx = getHeight(p + e.xy) - getHeight(p - e.xy);
  float hy = getHeight(p + e.yx) - getHeight(p - e.yx);
  return normalize(vec3(-hx, -hy, 0.15)); // Z controls steepness
}

// ── Highlights: SCREEN, never sum ───────────────────────────────────────────
// Specular light on glass has to be added in a way that has somewhere to go. A
// straight col += highlight has nowhere to go once a pixel is already near
// white: it clips, and every bright region of the picture — a sky, a cloud, a
// blown background — collapses into one flat white shape with the glass texture
// erased out of it. That is the white-on-white the sheen, the glint and the
// caustics were all printing on top of each other.
//
// Screen scales the addition by the headroom left in each channel:
//   out = 1 - (1 - base)(1 - light)
// On a midtone it is within a few percent of the sum, so the highlights read
// exactly as strong as before. On something already at 0.95 it can only move
// the last 0.05, so bright areas keep their structure instead of saturating.
// It can never exceed 1, so the clamp after it is now belt-and-braces.
vec3 addLight(vec3 base, vec3 light) {
  return 1.0 - (1.0 - base) * (1.0 - clamp(light, 0.0, 1.0));
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Snell's law through the front face of a pane, then walk the bent ray down to
// the back face. Returns where it lands, as a lateral offset in the same units
// as the pattern grid (cells), for a pane thick cells deep.
//
// This is what makes a reed behave like a LENS instead of a smear. Offsetting
// along the surface normal — what the generic path does — is a displacement that
// grows without bound as the surface steepens, so the seams tear. A refracted
// ray cannot do that: bending is capped by the index ratio, so the offset stays
// finite right into the seam, and because it varies smoothly from zero at the
// reed's flat centre to its maximum at the rim, each reed gathers a wide slice
// of the scene and squeezes it into its own width. That compression is the whole
// optical signature of fluted glass.
vec2 lensOffset(vec3 I, vec3 N, float eta, float thick) {
  vec3 T = refract(I, N, eta);
  // refract() returns 0 on total internal reflection. Entering a denser medium
  // it cannot happen, but eta is slider-driven, so guard rather than divide by
  // a vanishing z and throw the sample to infinity.
  if (T.z > -1e-4) return vec2(0.0);
  return T.xy / (-T.z) * thick;
}

void main() {
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 uv = vUV;
  vec2 p = uv * aspect;
  
  // Base scale (controlled by slider)
  float scale = mix(5.0, 80.0, uScale);
  p *= scale;

  // Into pattern space. Everything below — height maps, coverage ranks, the
  // reed's analytic normal — is evaluated on p, i.e. on a pane milled along
  // the x axis; the rotation lives entirely in this one transform and its
  // inverse on the normal. aspect is already folded in, so the units are
  // isotropic and a rotation here does not shear the pattern.
  mat2 toPat = rot2(-uAngle);
  mat2 toScreen = rot2(uAngle);
  p = toPat * p;

  // The pane slides. One shift, applied here rather than inside each map, so
  // the coverage ranks travel with the glass — the cells that are missing stay
  // missing from the SAME reeds/tiles as the sheet moves, instead of the holes
  // standing still while the pattern walks through them.
  p += uDrift * uPhase;

  // Where there is no glass at all, the image is untouched — one texture read,
  // no optics, no ghosting.
  float glass = coverageMask(p);
  if (glass <= 0.001) {
    outColor = vec4(getSample(uv), 1.0);
    return;
  }

  // ── Surface normal ──
  // Fluted gets an ANALYTIC normal instead of the finite-difference one. A reed
  // is a known half-round, so its unit normal is exactly (x, 0, sqrt(1-x\xb2)) at
  // horizontal offset x — no epsilon, no sampling error, and it stays unit right
  // into the seam. getNormal cannot: mapFluted's slope runs to infinity at the
  // seam, and normalize(vec3(-hx, -hy, 0.15)) then pins the normal flat against
  // the surface, so every pixel near a seam gets the same maximal sideways
  // shove. That plateau is the tearing/smearing at the reed edges — a saturated
  // displacement, not a lens.
  float aPhase = uPhase * 6.2831853;
  vec3 n;
  float reedZ = 1.0;   // cos of the incidence angle across the reed, fluted only
  if (uStyle == 1) {
    vec2 pw = flutedReeds(p);
    vec2 pa = (uTime > 0.0) ? flutedPane(pw) : pw;
    float reedX = fract(pa.x) * 2.0 - 1.0;
    reedZ = sqrt(max(1e-4, 1.0 - reedX * reedX));
    // The reed tilts off vertical by the bow (animation) plus the wave (static),
    // each the d/dy of its own sideways shift, so the normal follows the curve.
    float bowSlope = 0.06 * 0.35 * cos(p.y * 0.35 + aPhase)
                   + (uReedWave / 100.0) * 0.20 * 1.2 * cos(p.y * 1.2);
    n = normalize(vec3(reedX, reedX * bowSlope, reedZ));
  } else {
    n = getNormal(p);
  }
  // Back to screen space. The normal was built on the unrotated pane, so every
  // optical term downstream (refraction offsets, the Fresnel rim, the key-light
  // dot products) would otherwise light and bend a surface facing the wrong way.
  // n.z is the rotation axis and is untouched.
  n.xy = toScreen * n.xy;

  // ── Optics ──
  // Refraction vector (bend amount)
  // uDepth is the glass thickness: a thicker pane throws the refracted image
  // further. 100 = neutral, so every existing style renders exactly as before.
  vec2 ref = n.xy * uRefract * 0.05 * (uDepth / 100.0);

  // Dispersion: R/B refract at different indices. Own throw along the surface
  // normal so it stays visible even at low refraction (was ref*disp — a product
  // of two small terms that collapsed to sub-pixel and read as dead).
  vec2 dispOffset = n.xy * uDispersion * 0.2;
  vec3 col = vec3(0.0);

  if (uStyle == 1) {
    // ── REEDED: real cylindrical-lens refraction ──
    // Snell through the reed's front face, down through the pane, out the flat
    // back. The bend is bounded by the index ratio and reaches ~1.3 reed-widths
    // at the seam, so a reed images roughly 2.5x its own width of scene into
    // itself: squeezed, and handed over to its neighbour at the seam. That
    // squeeze-and-handover is what a real fluted panel does to what is behind
    // it, and it is not something a shift-along-the-normal can imitate.
    //
    // Colour spread is NOT a separate pass here. R/G/B simply travel at three
    // different indices, the way they do in a real pane, so the split falls out
    // of the same refraction: zero where the reed is flat, widest where it turns
    // hardest at the seam. That angle-dependence IS what colour through thick
    // glass looks like. The constant normal-offset it replaces put identical
    // fringing on flat glass and curved alike, which reads as a registration
    // error rather than dispersion.
    //
    // The index split is exaggerated well past real crown glass (Abbe ~64 puts
    // the true R-to-B spread under a pixel here). This is a stylizer: the slider
    // is calibrated to be visible, not to be spectroscopically honest.
    float ior = 1.5;
    float spread = uDispersion * 0.35;    // R↔B index split
    // Pane depth, in reed-widths. CONSTANT while animating: the old cos-driven
    // "breathing" was keyed to the sway's turnarounds, and with the pane now
    // gliding one way at a constant speed there is no turnaround for it to
    // belong to — it survived only as the bend pumping in and out on its own
    // clock, which is the pulsing this glide is meant to be rid of.
    float thick = uRefract * 1.1;

    vec3 I = vec3(0.0, 0.0, -1.0);
    vec2 uvScale = 1.0 / (aspect * scale);   // reed-widths → UV
    // Green is the reference ray; frost and anything else downstream scatters
    // around where the image actually landed, not around the old fudge vector.
    ref = lensOffset(I, n, 1.0 / ior, thick) * uvScale;
    col.r = getSample(uv + lensOffset(I, n, 1.0 / (ior - spread), thick) * uvScale).r;
    col.g = getSample(uv + ref).g;
    col.b = getSample(uv + lensOffset(I, n, 1.0 / (ior + spread), thick) * uvScale).b;

    // Beer-Lambert through the reed, ACHROMATIC. The ray crosses more glass the
    // steeper it enters, so the seams go deep and dense while the reed centres
    // stay clear — that thickness cue is worth keeping.
    //
    // The absorption used to be tinted (vec3(0.055, 0.020, 0.045)), i.e. real
    // bottle-glass green: red out fastest, green surviving. Two problems, and
    // both got worse the further Bend went up. The cast rides path, which is
    // proportional to thick = uRefract, and the old form multiplied by
    // uRefract a SECOND time — so the hue deepened with the square of Bend, and
    // a bend slider that repaints the picture teal is a colour control wearing
    // the wrong label. This is meant to read as clear glass; density is a
    // thickness cue, hue is not.
    //
    // Linear in path (not path times uRefract) and equal in all three channels: at
    // Bend 200 the seams sit at ~0.85 and the reed centres at ~0.96, a visible
    // pane without a colour of its own.
    float path = thick / max(0.22, reedZ);
    col *= exp(-path * 0.018);
  } else if (uStyle == 4) {
    // ── Glass pixels: each tile is a solid slab of glass showing one colour ──
    float hgt = getHeight(p);
    // floor(p) is a cell index in PATTERN space; the UV it names is only correct
    // once it is rotated back out, or every tile samples its colour from
    // somewhere else in the picture as soon as the pane is turned.
    vec2 cellUV = (toScreen * (floor(p) + 0.5)) / (aspect * scale);
    // tile colour: sampled at cell centre, gently lensed by the local normal
    vec2 lens = ref * 0.35;
    // chromatic split: per-channel zoom around the tile centre (fringes at edges)
    vec2 dv = (uv - cellUV) * uDispersion * 0.6;
    vec3 tile;
    tile.r = getSample(cellUV + lens + dv).r;
    tile.g = getSample(cellUV + lens).g;
    tile.b = getSample(cellUV + lens - dv).b;
    // at the bevelled rim the glass refracts through to the real image below
    vec3 seen;
    seen.r = getSample(uv + ref + dispOffset).r;
    seen.g = getSample(uv + ref).g;
    seen.b = getSample(uv + ref - dispOffset).b;
    float body = smoothstep(0.15, 0.75, hgt);
    col = mix(seen, tile, body);
    // internal depth: faint gradient toward the lit corner of each tile
    vec2 fc = fract(p) - 0.5;
    col += (0.06 - (fc.x + fc.y) * 0.06) * hgt * (0.3 + uReflect);
    // grout between tiles
    col *= mix(0.22, 1.0, smoothstep(0.0, 0.3, hgt));
  } else {
    col.r = getSample(uv + ref + dispOffset).r;
    col.g = getSample(uv + ref).g;
    col.b = getSample(uv + ref - dispOffset).b;
  }

  // ── Glass optics: environment reflection + Fresnel rim + ridge glints ──
  // What sells "glass" is not the bent image, it is the way a smooth dielectric
  // surface reflects its surroundings and lights up at grazing angles.
  vec3 viewDir  = vec3(0.0, 0.0, 1.0);
  // Signature animation: the key light slowly orbits, so glints and sheen
  // travel across the ridges — light playing through real glass. Static when
  // not animating (uTime == 0 → fixed top-left key).
  float la = uTime * 0.9;
  vec3 lightDir = normalize(vec3(-0.6 + 0.5 * sin(la), 0.8, 0.55 + 0.35 * cos(la)));
  vec3 halfDir  = normalize(lightDir + viewDir);

  // Fresnel: steep parts of the surface (small n.z) reflect much more than the
  // flat parts. This is the single biggest "glassy" cue — bright, crisp rims.
  float fres = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);

  // Reeded and chevron are CLEAR glass, and the cool cast every other style
  // wants is exactly what breaks them. A diamond/hammered pane has scattered
  // steep facets, so a blue-white environment lands on a few of them and reads
  // as sky. A reed — or a chevron bar, which is the same reed sheared into a
  // zigzag — puts the same slope profile in EVERY column, so fres and tilt are
  // non-zero across the whole pane and that same cast becomes a flat blue film
  // over the picture. Neutral (achromatic) environment for those two, cool for
  // the rest — the light is still there, it just stops carrying a hue.
  bool clearGlass = (uStyle == 1 || uStyle == 7);

  // Fake environment reflected off the surface: cool sky up, warm floor down.
  // Reflect the view vector about the normal and read its vertical tilt.
  vec3 rvec = reflect(-viewDir, n);
  vec3 sky  = mix(clearGlass ? vec3(0.55)          : vec3(0.42, 0.50, 0.62),
                  clearGlass ? vec3(0.99)          : vec3(0.97, 0.99, 1.0),
                  clamp(rvec.y * 0.5 + 0.5, 0.0, 1.0));
  col = mix(col, sky, fres * (0.30 + 0.45 * uReflect));

  // Chromatic fringe on the reflective rim — thin rainbow edge of thick glass.
  // Signed (one channel up, the other down), so it goes on as a screen for the
  // rising channel and a straight subtract for the falling one. Summing both
  // turned a white rim into a solid red or cyan block: the up side clipped away
  // while the down side kept cutting, which is a hue shift, not a fringe.
  float fringe = fres * uDispersion * 0.25 * n.x;
  col = addLight(col, vec3(max(fringe, 0.0), 0.0, max(-fringe, 0.0)));
  col.r -= max(-fringe, 0.0);
  col.b -= max(fringe, 0.0);

  // Broad soft sheen across the whole facet — gated on how TILTED the facet is.
  // Without the gate this is a constant additive haze, not a highlight: a flat
  // pane has n = (0,0,1), so dot(n, halfDir) = halfDir.z = 0.86 and an exponent
  // of 6 leaves 0.41 of it standing. On fluted/cross the reed body is very
  // nearly flat (the semicircle only steepens at the seams) and mapFluted has
  // no y-slope at all, so that floor lands on EVERY pixel — a ~0.12 white-blue
  // lift over the whole frame, blacks included, which reads as a haze layer
  // sitting on the picture. fres and glint already self-gate this way (they go
  // to ~0 on a flat normal); sheen was the one term that did not.
  float tilt = 1.0 - n.z * n.z;   // 0 on a flat facet, ~0.45 at a reed seam
  float sheen = pow(max(dot(n, halfDir), 0.0), 6.0) * tilt;
  col = addLight(col, (clearGlass ? vec3(1.0) : vec3(0.9, 0.95, 1.0)) * sheen * (0.12 + 0.30 * uReflect));

  // Tight mirror glint on the ridge crests — the sharp sparkle of cut glass.
  // Self-gating on a FLAT facet (pow(0.86, 110) is nothing), but not on a
  // uniformly SLOPED one: the chevron bars all carry the same slope profile, so
  // whichever band of every single bar happens to line up with the key light
  // lights up at once and the "sparkle" becomes a repeating white stripe across
  // the frame. Gate it on tilt for the clear styles, so the glint can only ride
  // the steep part near a seam and the crown of each bar stays see-through.
  float glint = pow(max(dot(n, halfDir), 0.0), 110.0) * (clearGlass ? tilt : 1.0);
  col = addLight(col, vec3(glint * (0.5 + uReflect)));

  // Signature animation: slow caustic dapple drifting across the glass, like
  // light refracted through moving water. Only when animating.
  if (uTime > 0.0 && uStyle != 1) {
    float c = noise(p * 0.6 + vec2(uTime * 0.35, -uTime * 0.28));
    c += 0.5 * noise(p * 1.3 - uTime * 0.22);
    float caust = smoothstep(0.55, 1.0, c);
    col = addLight(col, vec3(0.85, 0.93, 1.0) * caust * 0.14 * (0.5 + uReflect));
  }
  // Reeded gets a directional sweep instead of the dapple: a soft vertical bar
  // of key light walking across the pane, lighting the crest of each reed as it
  // passes. The dapple is exactly wrong here — it is a broad blobby field, so on
  // a surface this flat it lands as an unlit additive wash (the haze, back
  // again) and its round shapes fight the reeds. The sweep is multiplied by
  // tilt, so it can only ever brighten curved glass and can never touch the
  // flat picture behind it.
  // It runs on uPhase and on the same direction vector as the pane's glide, so
  // the highlight travels with the glass rather than on a second unrelated
  // clock, and it loops with everything else.
  else if (uTime > 0.0) {
    // The bar travels along the Animation Style vector and WRAPS, rather than
    // sliding back and forth: fract() of the distance behind it puts it back on
    // the upstream edge the instant it leaves the downstream one, so it always
    // moves the same way and the cycle still closes exactly.
    float span = max(0.001, abs(uDir.x) + abs(uDir.y));
    float lo = min(0.0, uDir.x) + min(0.0, uDir.y);
    float c = (dot(uv, uDir) - lo) / span;
    // Wrapped signed distance to the bar, in -0.5..0.5.
    float bd = (fract(c - uPhase + 0.5) - 0.5) * 4.0;
    // squared by hand: pow() with a negative base is undefined in GLSL ES, and
    // bd is negative on one side of the bar.
    float bar = exp(-bd * bd);
    // White, not blue-white: this bar rides tilt, which on a reed is reedX\xb2 —
    // non-zero over most of every column, so any hue here paints the whole pane.
    col = addLight(col, vec3(bar * tilt * (0.15 + 0.35 * uReflect)));
  }

  col = clamp(col, 0.0, 1.0);

  // ── FROST — etched/sandblasted glass, not a blur ──
  // Real frosted glass is a field of microscopic facets: each one bends the ray
  // its own way, so what reaches the eye is the AVERAGE of many directions. Fine
  // detail dissolves into broad colour fields while the SURFACE itself stays
  // sharp and sparkles. The old 4-tap symmetric box could not do that — a clean
  // low-radius blur keeps the picture legible through it and reads as "slightly
  // out of focus", never as etched glass.
  //
  // Two parts, and both matter:
  //   1. SCATTER — 16 taps on a golden-angle spiral whose phase is hashed per
  //      pixel, so neighbouring pixels sample different directions (the same
  //      stochastic trick as depth-of-field sampling). sqrt(i) spacing keeps the
  //      density uniform across the disc instead of piling up in the middle.
  //   2. GRAIN — the ground surface itself: fine noise with lit tops and shaded
  //      pits, so the pane is a physical rough thing in front of the picture.
  if (uFrost > 0.0) {
    // frost\xb2 so the low end stays a light haze and the top goes properly milky.
    float rad = uFrost * uFrost * 0.085;
    float ar = uRes.x / uRes.y;                  // keep the scatter disc round
    float a0 = hash21(floor(gl_FragCoord.xy)) * 6.2831853;
    vec3 acc = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 16; i++) {
      float fi = (float(i) + 0.5) / 16.0;
      float ang = a0 + float(i) * 2.39996323;    // golden angle → even coverage
      vec2 dir = vec2(cos(ang), sin(ang) * ar);
      float wgt = 1.0 - fi * 0.5;                // mild centre bias
      acc += getSample(uv + ref + dir * sqrt(fi) * rad) * wgt;
      wsum += wgt;
    }
    vec3 diffuse = acc / wsum;

    // Forward scatter: etched glass throws light on, so it lifts and washes out
    // rather than just softening.
    diffuse = mix(diffuse, vec3(dot(diffuse, vec3(0.299, 0.587, 0.114))), uFrost * 0.28);
    diffuse += vec3(0.05, 0.055, 0.065) * uFrost;

    col = mix(col, diffuse, clamp(uFrost * 1.3, 0.0, 1.0));

    // The ground surface is a REAL surface, not a brightness overlay. Build its
    // normal from the grain gradient and light it with the same key the rest of
    // the pane uses: pebbles then shade directionally (lit on the key side, dark
    // opposite) and throw a tiny specular sparkle. Adding/subtracting luminance
    // by height instead just looks like noise laid on a blurred photo, which is
    // the thing that did not read as etched glass.
    // Measured in screen pixels, so the grain is the glass's own and does not
    // scale with the macro pattern.
    vec2 gp = gl_FragCoord.xy * 0.34;
    float gx = frostGrain(gp + vec2(0.7, 0.0)) - frostGrain(gp - vec2(0.7, 0.0));
    float gy = frostGrain(gp + vec2(0.0, 0.7)) - frostGrain(gp - vec2(0.0, 0.7));
    vec3 gn = normalize(vec3(-gx, -gy, 0.5));
    float gdiff = clamp(dot(gn, lightDir), 0.0, 1.0);
    float gspec = pow(max(dot(gn, halfDir), 0.0), 40.0);
    col *= mix(1.0, 0.70 + 0.58 * gdiff, uFrost);
    col = addLight(col, vec3(gspec * uFrost * 0.55));
    col = clamp(col, 0.0, 1.0);
  }

  // ── Fog / Haze ──
  if (uFog > 0.0) {
    col = mix(col, vec3(0.95, 0.97, 1.0), uFog * 0.8);
  }

  // Partially-covered cells (the slider mid-crossing a cell's rank) blend back
  // to the bare image; fully-covered cells keep the glass exactly as computed.
  if (glass < 0.999) col = mix(getSample(uv), col, glass);

  outColor = vec4(col, 1.0);
}
```

#### Shader #37 — `1citd-91emiv-.js` (module `27771,56425,48852,76028,72632,63238`, lines `2830-3192`)

Context: `out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,p=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;

uniform float uSensitivity; // 0..1 (threshold)
uniform float uThickness;   // 0..1 (dilation strength)
uniform float uSpeckle;     // 0..1 (noise grain)
uniform float uGrid;        // 0..1 (grid opacity)
uniform int uTheme;         // 0: cyanotype, 1: draft, 2: dark, 3: light
uniform float uContrast;
uniform float uBright;
uniform float uInvert;
uniform float uLod;         // mip level that matches the source -> canvas downscale
uniform float uStep;        // tap spacing in output px (holds line scale at export scale)

// Animation — signature "exposure develop" motion unique to Cyanotype. A UV
// exposure front sweeps across the print: lines ahead of it read
// faint/unexposed, lines behind are fully printed, and a bright chemical bloom
// blazes at the front itself. The whole print breathes once per cycle, like a
// sheet settling in the wash. Driven only by animated + animSpeed.
//
// WHICH WAY it sweeps is the Animation Style picker's job (engine/scanDir.ts),
// exactly as it is for CRT's beam: animStyle.ts already runs the same preset as
// a frame-wide wave over this engine's output, so a front hardcoded to the ↘
// diagonal travelled one way while the wave over it travelled another.
uniform float uAnim;          // 0 off, 1 on
uniform float uAnimTime;      // fract(animTimestamp / animSpeed), 0..1
uniform vec2  uSweepDir;      // unit travel vector, screen space y-down
uniform float uSweepMode;     // 0 linear, 1 wave (out), 2 ripple-in, 3 pulse
// HOW HARD the UV develops, 0..1 from the Animation panel's Intensity. It is
// the exposure gap — how faint the paper reads ahead of the front versus behind
// it — plus the bloom's heat and the breathe's depth, because those are the
// same physical thing: more light, more swing. At 0 the print is fully
// developed and dead still. Intensity used to reach this engine only through
// animStyle.ts, which dimmed the whole frame toward the backdrop in a SECOND
// wave on top of a sweep whose own depth was hardcoded — one slider, two
// unrelated motions. That pass now skips blueprint (see animStyle.ts).
uniform float uAnimAmt;

const float TAU = 6.2831853;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Hash for noise
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Smooth value noise — the slow wash unevenness of a hand-coated sheet.
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// The tone-piped source in colour — the floor Coverage lands the drawing on.
vec3 srcRGB(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Sample and apply contrast/brightness adjustments. Reads from uLod, not level
// 0: one output pixel can cover many source texels, and point-sampling those
// fed the Sobel film grain instead of structure.
float getLum(vec2 uv, float lod) {
  vec3 c = textureLod(uSrc, uv, lod).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(dot(c, LUMA), 0.0, 1.0);
}

// ── Edge detection helpers, all reading one 5x5 luminance cache ──
// 5x5 is the minimum window that lets us gaussian-blur BEFORE differentiating
// (3x3 blur) and still take a 3x3 Sobel at the centre and at its neighbours.
float lumAt(float L[25], int x, int y) { return L[(y + 2) * 5 + (x + 2)]; }

// 3x3 gaussian on the cache — denoise, so the gradient tracks shapes not speckle.
float blurAt(float L[25], int ox, int oy) {
  return (      lumAt(L, ox-1, oy-1) + 2.0*lumAt(L, ox, oy-1) +      lumAt(L, ox+1, oy-1)
         + 2.0*lumAt(L, ox-1, oy  ) + 4.0*lumAt(L, ox, oy  ) + 2.0*lumAt(L, ox+1, oy  )
         +      lumAt(L, ox-1, oy+1) + 2.0*lumAt(L, ox, oy+1) +      lumAt(L, ox+1, oy+1)) / 16.0;
}

// Sobel gradient on the raw cache at an offset (|ox|,|oy| <= 1), scaled to 0..1.
vec2 gradAt(float L[25], int ox, int oy) {
  float tl = lumAt(L, ox-1, oy-1), tc = lumAt(L, ox, oy-1), tr = lumAt(L, ox+1, oy-1);
  float cl = lumAt(L, ox-1, oy  ),                          cr = lumAt(L, ox+1, oy  );
  float bl = lumAt(L, ox-1, oy+1), bc = lumAt(L, ox, oy+1), br = lumAt(L, ox+1, oy+1);
  return vec2((tr + 2.0*cr + br) - (tl + 2.0*cl + bl),
              (bl + 2.0*bc + br) - (tl + 2.0*tc + tr)) * 0.25;
}

// One full detector pass over a cache.
//   .x = ridge-thinned edge strength at the centre
//   .y = strongest raw edge in the 4-neighbourhood (feeds thickness dilation)
vec2 edgeAt(float L[25]) {
  // Sobel over the BLURRED field: differentiating raw pixels turned every grain
  // speck into a contour.
  vec2 g = vec2(
    (blurAt(L, 1,-1) + 2.0*blurAt(L, 1,0) + blurAt(L, 1,1)) - (blurAt(L,-1,-1) + 2.0*blurAt(L,-1,0) + blurAt(L,-1,1)),
    (blurAt(L,-1, 1) + 2.0*blurAt(L, 0,1) + blurAt(L, 1,1)) - (blurAt(L,-1,-1) + 2.0*blurAt(L, 0,-1) + blurAt(L, 1,-1))
  ) * 0.25;
  float mag = length(g);

  // Weber-ish normalisation: the same luminance step reads as a stronger edge in
  // shadow than in highlight, so contours stop dropping out of dark areas.
  float norm = 0.55 + 0.45 * blurAt(L, 0, 0);

  // Non-max suppression — keep only the crest of each gradient ramp, so a soft
  // boundary draws ONE line instead of a wide smear.
  float mCtr = length(gradAt(L, 0, 0));
  vec2 dir = mag > 1e-5 ? g / mag : vec2(0.0);
  dir /= max(max(abs(dir.x), abs(dir.y)), 1e-5);   // snap to one of the 8 neighbours
  ivec2 d = ivec2(round(clamp(dir, -1.0, 1.0)));
  float mFwd = length(gradAt(L,  d.x,  d.y));
  float mBck = length(gradAt(L, -d.x, -d.y));
  float ridge = mix(0.35, 1.0, smoothstep(-0.02, 0.015, mCtr - max(mFwd, mBck)));

  float nb = max(max(length(gradAt(L, 1, 0)), length(gradAt(L,-1, 0))),
                 max(length(gradAt(L, 0, 1)), length(gradAt(L, 0,-1))));
  return vec2(mag * ridge, nb) / norm;
}
${r.COV_FIELD_GLSL}

void main() {
  vec2 px = uStep / uRes;

  // ── 1. Edge detection: two scales, blur -> Sobel -> ridge test ──
  // A photograph has almost no 1-pixel edges. A jaw, a nose, the turn of a
  // cheek are shading ramps spread over many pixels, so a single 1px kernel
  // scored them below any usable threshold and the print came back with nothing
  // but eyelashes. FINE catches detail, COARSE (3px spacing, one mip up) catches
  // the soft structural boundaries that make the drawing read as a drawing.
  float Lf[25];
  float Lc[25];
  for (int y = -2; y <= 2; y++) {
    for (int x = -2; x <= 2; x++) {
      vec2 o = vec2(float(x), float(y));
      Lf[(y + 2) * 5 + (x + 2)] = getLum(vUV + o * px,       uLod);
      Lc[(y + 2) * 5 + (x + 2)] = getLum(vUV + o * px * 3.0, uLod + 1.2);
    }
  }
  float cc = lumAt(Lf, 0, 0);

  vec2 ef = edgeAt(Lf);
  vec2 ec = edgeAt(Lc);
  // Coarse gradients accumulate over a wider baseline, so scale them back before
  // the two scales compete; max() keeps whichever scale actually saw the edge.
  float edgeC  = max(ef.x, ec.x * 0.45);
  float edgeNb = max(ef.y, ec.y * 0.45);

  // ── 2. Threshold + dilation (Thickening) ──
  // Threshold range is tuned to real normalised Sobel magnitudes (roughly
  // 0.01-0.2 on a photo), not the old 0.05-0.8 which sat above nearly every
  // gradient in the image.
  float edgeThresh = mix(0.085, 0.006, pow(uSensitivity, 0.6)); // high sensitivity = low threshold
  float band = edgeThresh * 0.55 + 0.004;
  float lineWeight = smoothstep(edgeThresh, edgeThresh + band, edgeC);

  // Real dilation: take the strongest edge in the 4-neighbourhood and blend it
  // in by thickness. The old version faked this from local luminance contrast,
  // which lit flat texture as line noise instead of widening actual contours.
  if (uThickness > 0.01) {
    float lineN = smoothstep(edgeThresh, edgeThresh + band, edgeNb);
    lineWeight = mix(lineWeight, max(lineWeight, lineN), uThickness);
  }
  lineWeight = clamp(lineWeight, 0.0, 1.0);

  // ── 2b. Animation: exposure develop sweep ──
  float lineGlow = 0.0; // chemical bloom at the exposure front
  float expoLift = 0.0; // UV light lifting the background under the front
  if (uAnim > 0.5) {
    // Position along the exposure axis: 0 where the front starts, 1 where it
    // finishes, in whichever layout the Style picker asked for. vUV is already
    // screen space with y down (see VS), so it feeds the scanDir.ts formulas
    // directly.
    float axis;
    if (uSweepMode > 2.5) {
      // Pulse: no front. Every pixel shares one coordinate, so the whole sheet
      // develops and blooms together instead of anything crossing the frame.
      axis = 0.0;
    } else if (uSweepMode > 0.5) {
      // Wave / ripple-in: a ring, normalised by the half-diagonal so it reaches
      // the corners exactly as the cycle ends.
      float r = min(1.0, length(vUV - 0.5) / 0.70710678);
      axis = uSweepMode > 1.5 ? 1.0 - r : r;
    } else {
      // Linear: project onto the travel vector, rebased so the most-upstream
      // corner is 0 and the most-downstream one is 1.
      float span = abs(uSweepDir.x) + abs(uSweepDir.y);
      float lo = min(0.0, uSweepDir.x) + min(0.0, uSweepDir.y);
      axis = (dot(vUV, uSweepDir) - lo) / max(span, 1e-4);
    }
    float front = fract(uAnimTime);          // exposure front travels 0 -> 1, loops

    // Wrap-aware signed distance from this pixel to the moving front.
    float dd = axis - front;
    dd -= floor(dd + 0.5);                    // nearest copy, in [-0.5, 0.5]

    // Bright chemical bloom at the front. Wide gaussian plus a wider, weaker
    // halo: a narrow band read as a hard bright stripe scanning the sheet,
    // because its falloff died inside a couple of pixels. The halo carries the
    // energy out far enough that the front has no visible edge at all.
    float bloom = exp(-dd * dd / 0.016) * 0.72
                + exp(-dd * dd / 0.075) * 0.28;

    // Develop ramp: fully printed just behind the front (dd < 0), fading to
    // faint/unexposed ahead of it (dd > 0). Never fully blank so the image
    // stays legible. Ramp is long and cubed-smooth (smoothstep of a smoothstep)
    // — the plain ramp's endpoints still kinked, and a kink in a slow-moving
    // gradient is exactly what shows up as a rough travelling line.
    float dev = smoothstep(0.34, -0.16, dd);
    float develop = dev * dev * (3.0 - 2.0 * dev);
    // Intensity IS the exposure floor: how faint the unexposed paper reads.
    // Anchored at 1.0 so 0 % leaves a finished, motionless print rather than
    // needing the Animated toggle to say the same thing twice. The default 60 %
    // lands on 0.49, i.e. within a hair of the 0.45 this was fixed at.
    float exposure = mix(mix(1.0, 0.15, uAnimAmt), 1.0, develop);

    // Whole sheet breathes once per cycle, like settling in the wash. Written
    // as a dip from 1.0 rather than a swing about 0.9 so the amplitude can
    // scale to nothing without also darkening the still frame.
    float breathe = 1.0 - 0.2 * uAnimAmt * (0.5 - 0.5 * sin(uAnimTime * TAU));

    lineWeight *= exposure * breathe;
    lineGlow = lineWeight * bloom * uAnimAmt;  // lines flare white as the front hits
    expoLift = bloom * uAnimAmt;               // background lightens under the front
  }

  // ── 3. Theme Colors ──
  // Cyanotype is a PHOTOGRAPHIC print; the other three themes are line art on a
  // flat sheet. The photo flag splits those two worlds for the rest of the shader.
  bool photo = (uTheme == 0);
  vec3 bgCol, lineCol;
  vec3 inkDeep = vec3(0.055, 0.105, 0.36); // shadow: near-navy Prussian blue
  if (photo) {
    // Prussian blue deposits in proportion to the light that reached the paper,
    // so the WHOLE tonal range prints and the subject is visible. Painting a flat
    // blue sheet and drawing contours on it lost the sitter completely.
    //
    // Two chromatic poles only, both blue — a real print has no white and no
    // neutral grey anywhere in it, which is why white lines read as fake.
    vec3 inkMid = vec3(0.17, 0.27, 0.66);  // midtone: full Prussian blue
    vec3 paper  = vec3(0.60, 0.68, 0.88);  // highlight: pale periwinkle, NOT white

    // Contact-print curve. The gamma lift comes FIRST and matters most: the
    // ferric coating renders high-key, so a dark negative still prints as an
    // airy mid-blue. Curving without lifting just gave a dim blue photo.
    // Skip the lift on a negative print — the frame is already bright there and
    // lifting it again washed the sheet out to near-white.
    float t = pow(clamp(cc, 0.0, 1.0), uInvert > 0.5 ? 1.0 : 0.55);
    t = smoothstep(0.06, 0.95, t);
    t = mix(t, t * t * (3.0 - 2.0 * t), 0.5); // gentle S: hold the shoulder soft
    bgCol = t < 0.5 ? mix(inkDeep, inkMid, t * 2.0) : mix(inkMid, paper, (t - 0.5) * 2.0);
    // Marks are more ink, never white: contours deepen the print like a second
    // exposure instead of scratching light lines over it.
    lineCol = inkDeep * 0.72;
  } else if (uTheme == 1) { // Draft
    bgCol = vec3(0.2, 0.25, 0.35); // Slate/faded indigo
    lineCol = vec3(0.9, 0.9, 0.85); // Off-white
  } else if (uTheme == 2) { // Dark
    bgCol = vec3(0.02, 0.05, 0.1); // Near black/navy
    lineCol = vec3(0.1, 0.7, 1.0); // Neon cyan
  } else { // Light
    bgCol = vec3(0.95, 0.95, 0.95); // Off-white
    lineCol = vec3(0.05, 0.2, 0.6); // Dark blue
  }

  // Invert Mapping = swap ink and paper (white-on-blue <-> blue-on-white).
  // Inverting the source luminance alone does nothing here: Sobel magnitude is
  // unchanged by |grad(1 - L)| == |grad(L)|, so the lines came out identical.
  // Cyanotype is exempt: its sheet is a tone ramp off the (already inverted)
  // luminance, so invert gives a negative print on its own. Swapping there would
  // just flood the frame white.
  if (uInvert > 0.5 && uTheme != 0) {
    vec3 swapCol = bgCol;
    bgCol = lineCol;
    lineCol = swapCol;
  }

  // ── 4. Speckle / Grain ──
  float n = hash21(vUV * uRes);
  // Add noise mostly to the background, and subtract slightly from lines to make them look hand-drawn/chemical
  float grainBg = (n - 0.5) * 0.3 * uSpeckle;
  float grainLine = (n - 0.5) * 0.8 * uSpeckle;

  if (photo) {
    // A real cyanotype is grainy everywhere: iron salts clump on the fibre, so
    // the noise is coarse and patchy, not a per-pixel dither. Two octaves —
    // fine speckle plus 2px clumps — then a slow wash mottle for the uneven
    // brush coating. Grain shows most in the mid and upper tones; the deepest
    // shadows are saturated and hide it.
    float clump = hash21(floor(vUV * uRes * 0.5) + 7.3);
    float mottle = vnoise(vUV * 9.0) - 0.5;
    float tone = dot(bgCol, LUMA);
    grainBg = ((n - 0.5) * 0.62 + (clump - 0.5) * 0.38) * 0.55 * uSpeckle * (0.35 + 0.85 * tone)
            + mottle * 0.14 * uSpeckle;
    grainLine = grainBg;
  }

  bgCol = clamp(bgCol + grainBg, 0.0, 1.0);
  // UV exposure: lighten the paper toward the line colour under the sweep front.
  bgCol = clamp(mix(bgCol, lineCol, expoLift * 0.18), 0.0, 1.0);
  
  // ── 5. Grid Overlay ──
  float grid = 0.0;
  if (uGrid > 0.0) {
    vec2 gridUV = vUV * uRes;
    // Major grid lines
    vec2 gm = fract(gridUV / 100.0);
    float major = step(0.98, gm.x) + step(0.98, gm.y);
    // Minor grid lines
    vec2 gs = fract(gridUV / 20.0);
    float minor = step(0.95, gs.x) + step(0.95, gs.y);
    
    grid = clamp(major * 0.6 + minor * 0.2, 0.0, 1.0) * uGrid;
  }

  // ── Compose ──
  // COVERAGE = HOW MUCH SHEET IS DRAWN — an in/out gate on the pixel (see
  // coverage.ts): inside the covered region the FULL print, outside it the
  // untouched tone-piped source. Never a translucent crossfade of the sheet.
  //
  // Staged (covStages) on the LINE-ART themes only: there the DRAWN LINES are
  // the marks and go down first, over the untouched photo; the flat SHEET
  // (paper + grid + speckle) is the substrate and washes in behind them over
  // the back half of the slider. One gate for both filled the frame with flat
  // colour before a single line was legible, which read as the background
  // arriving first.
  //
  // Cyanotype is exempt: its sheet is not a substrate, it IS the print (a blue
  // tone ramp of the photo itself). Staging it put the whole effect in the back
  // half of the slider — 0..50 moved 1% of the pixels, and 50..100 was a flat
  // crossfade over every pixel at once, i.e. the opacity fade Coverage is not
  // supposed to be. Both layers share ONE area gate instead, so the print
  // develops over a growing region and the rest stays untouched photo.
  float covG = srcCovGate(vUV);
  float covS = photo ? covG : uCovSub;

  // Sheet: grid sits on top of bg, below lines. On the photo print the grid is
  // faint drafting ink over the image, not a bright overlay burning through it.
  vec3 sheet = mix(bgCol, lineCol, grid * (photo ? 0.14 : 0.3));
  vec3 compCol = mix(srcRGB(vUV), sheet, covS);

  // Marks overlay everything. On the print they are a light second exposure —
  // full-strength contours turned the portrait into a neon wire drawing, which
  // is the opposite of a contact print.
  float markAmt = lineWeight * covG * (photo ? 0.40 : 1.0);
  compCol = mix(compCol, clamp(lineCol + grainLine, 0.0, 1.0), markAmt);
  // Crest glow — nudge lit lines toward white as the wave peaks.
  compCol = clamp(compCol + lineCol * lineGlow * 0.4 * covG, 0.0, 1.0);

  outColor = vec4(compCol, 1.0);
}
```

#### Shader #38 — `1citd-91emiv-.js` (module `27771,56425,48852,76028,72632,63238`, lines `3260-3485`)

Context: `out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,C=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uElevation; // 0..1 steepness / depth
uniform float uDensity;   // 0..1 number of contour lines
uniform float uFlow;      // 0..1 simplex noise distortion
uniform float uSmooth;    // 0..1 blur pass amount
uniform float uCov;       // 0..1 master Coverage: how much map is plotted
uniform int uTheme;       // 0:gold, 1:cyberpunk, 2:topsecret, 3:monochrome, 4:relief

uniform float uContrast;
uniform float uBright;
uniform float uInvert;
uniform vec3 uColor;

${r.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Simplex noise (3D)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

// The tone-piped source in colour — the floor Coverage lands the map on.
vec3 srcRGB(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// Multi-tap blur for smoothness
float getBaseLum(vec2 uv) {
  vec3 c = texture(uSrc, uv).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(dot(c, LUMA), 0.0, 1.0);
}

float getSmoothLum(vec2 uv) {
  if (uSmooth <= 0.01) return getBaseLum(uv);
  
  float rad = mix(0.0, 0.02, uSmooth);
  float sum = 0.0;
  float w = 0.0;
  // 9-tap gaussian approx
  for(float x = -1.0; x <= 1.0; x++) {
    for(float y = -1.0; y <= 1.0; y++) {
      float weight = 1.0 / (1.0 + x*x + y*y);
      sum += getBaseLum(uv + vec2(x,y)*rad) * weight;
      w += weight;
    }
  }
  return sum / w;
}

float getElevation(vec2 uv) {
  float l = getSmoothLum(uv);
  
  // Inject flow noise.
  // Contour lines are level sets of this elevation, so displacing it by d sweeps
  // linesScale*d lines through every pixel. A fixed amplitude therefore strobes
  // harder and harder as Line Count climbs (0.3 * 160 = 48 lines per cycle).
  // Normalising by the contour spacing keeps the wobble moving the same ~2.4
  // lines at any density: organic at low counts, stable at high ones.
  if (uFlow > 0.0) {
    float linesScale = mix(8.0, 160.0, uDensity);
    float amp = 2.4 / linesScale;
    float n1 = snoise(vec3(uv * 3.0, uTime * 0.2));
    float n2 = snoise(vec3(uv * 6.0, uTime * 0.3));
    float n3 = snoise(vec3(uv * 15.0, uTime * 0.1)); // high freq squiggles
    float combinedNoise = (n1 + n2 * 0.5 + n3 * 0.25) * amp;
    l = mix(l, l + combinedNoise, uFlow);
  }
  
  // Apply elevation steepness curve
  return pow(clamp(l, 0.0, 1.0), mix(1.0, 3.0, 1.0 - uElevation));
}

void main() {
  vec2 px = 1.0 / uRes;
  
  // Calculate elevation and gradient (normals)
  float h = getElevation(vUV);
  float hX = getElevation(vUV + vec2(px.x*2.0, 0.0));
  float hY = getElevation(vUV + vec2(0.0, px.y*2.0));
  
  vec3 normal = normalize(vec3(h - hX, h - hY, mix(0.01, 0.2, 1.0 - uElevation)));
  
  // 3D Lighting setup
  vec3 lightDir = normalize(vec3(0.5, 0.5, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVector = normalize(lightDir + viewDir);
  
  float diff = max(dot(normal, lightDir), 0.0);
  float spec = pow(max(dot(normal, halfVector), 0.0), 64.0); // sharp specular
  
  // Contour lines — density sets line COUNT.
  // Instead of fwidth(f) which calculates differences in 2x2 blocks on the GPU and flickers
  // wildly when animated or high-density, we calculate the exact difference over 1 pixel
  // since we already explicitly sample getElevation for the normal.
  float linesScale = mix(8.0, 160.0, uDensity);
  float f = h * linesScale;
  float fw = linesScale * length(vec2(hX - h, hY - h)); // analytical 1-pixel gradient
  float edgeDist = min(fract(f), 1.0 - fract(f));  // 0 at a contour line
  float core = uTheme == 4 ? 0.07 : 0.045;         // fixed half-width, contour units
  float aa = min(fw * 1.2, 0.1);                   // pixel-scaled soft edge, capped
  float line = 1.0 - smoothstep(core, core + aa, edgeDist);
  line *= 1.0 - smoothstep(0.4, 0.9, fw);          // fade undersampled lines → no speckle
  // A contour is a level CROSSING, so it needs slope under it. Crushed shadows
  // and blown highlights clamp to exactly one value across whole regions, and
  // every pixel there shares a single phase — when that phase lands on a line
  // the region floods solid, then flips off as Line Count shifts the phase.
  line *= smoothstep(0.0, 0.003, fw);              // no slope, no line
  line = clamp(line, 0.0, 1.0);
  
  // Theme application
  vec3 bgCol, lineCol, specCol;
  
  if (uTheme == 0) { // Gold
    bgCol = vec3(0.05, 0.04, 0.03);
    lineCol = vec3(1.0, 0.8, 0.3);
    specCol = vec3(1.0, 0.9, 0.5);
  } else if (uTheme == 1) { // Cyberpunk
    bgCol = vec3(0.05, 0.0, 0.1);
    // Gradient lines based on height
    lineCol = mix(vec3(1.0, 0.0, 0.5), vec3(0.0, 1.0, 1.0), h);
    specCol = vec3(1.0, 0.5, 1.0);
  } else if (uTheme == 2) { // Top Secret
    bgCol = vec3(0.0, 0.05, 0.0);
    lineCol = vec3(0.1, 1.0, 0.2);
    specCol = vec3(0.5, 1.0, 0.5);
  } else if (uTheme == 3) { // Monochrome
    bgCol = vec3(0.02);
    lineCol = vec3(0.95);
    specCol = vec3(1.0);
  } else if (uTheme == 4) { // Relief
    // Soft volumetric background mapped to the elevation itself
    bgCol = vec3(mix(0.15, 0.85, h));
    // Etched black lines. We set it negative so it subtracts from the composition below.
    lineCol = vec3(-0.8);
    // Soft specular
    specCol = vec3(0.4);
  } else { // Custom
    bgCol = uColor * 0.05;
    lineCol = uColor;
    specCol = mix(uColor, vec3(1.0), 0.5);
  }
  
  // Ambient occlusion trick (valleys are darker)
  if (uTheme != 4) {
    bgCol *= mix(0.3, 1.0, h);
  }
  
  // Compose
  vec3 finalCol = bgCol;
  
  if (uTheme == 4) {
    // Etched lines (subtractive blending)
    finalCol += (lineCol * line);
    // Smooth shading over everything
    finalCol += specCol * spec * uElevation;
  } else {
    finalCol += (lineCol * line) * mix(0.5, 1.5, diff); // Lines lit by diffuse
    finalCol += specCol * spec * uElevation * 2.0;       // Specular highlight on ridges
  }
  
  // Vignette
  float d = distance(vUV, vec2(0.5));
  finalCol *= mix(1.0, smoothstep(0.8, 0.2, d), uCov);

  // COVERAGE: the area gate grows the mapped effect over the source image.
  // Instead of uniformly fading the opacity, it solves a threshold based on source luminance.
  float gCov = srcCovGate(vUV, getBaseLum(vUV));
  finalCol = mix(srcRGB(vUV), finalCol, gCov);

  outColor = vec4(finalCol, 1.0);
}
```

#### Shader #39 — `1citd-91emiv-.js` (module `27771,56425,48852,76028,72632,63238`, lines `3552-3733`)

Context: `out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,O=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uFacets;     // 0..1 scale of voronoi cells
uniform float uRefract;    // 0..1 UV bend strength
uniform float uDispersion; // 0..1 RGB split strength
uniform float uFrost;      // 0..1 edge blur/glow
uniform int uTheme;        // 0: clear, 1: iridescent, 2: jewel
uniform float uCov;        // 0..1 master Coverage: how much glass is in the way

uniform float uContrast;
uniform float uBright;
uniform float uInvert;

// Basic 2D Hash
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

// Voronoi Cell generator. Returns vec3(distToEdge, cellCenterX, cellCenterY)
// Actually we need the facet slope. We can return distance and the random vector for that cell.
vec4 voronoi(vec2 x, float animOffset) {
  vec2 n = floor(x);
  vec2 f = fract(x);

  vec2 mg, mr;
  float md = 8.0;
  
  // First pass: find closest point
  for(int j=-1; j<=1; j++) {
    for(int i=-1; i<=1; i++) {
      vec2 g = vec2(float(i),float(j));
      vec2 o = hash22(n + g);
      // animate the points slightly
      o = 0.5 + 0.5 * sin(animOffset + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r,r);
      if(d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }

  // Second pass: find distance to edge
  md = 8.0;
  for(int j=-2; j<=2; j++) {
    for(int i=-2; i<=2; i++) {
      vec2 g = mg + vec2(float(i),float(j));
      vec2 o = hash22(n + g);
      o = 0.5 + 0.5 * sin(animOffset + 6.2831 * o);
      vec2 r = g + o - f;
      if(dot(mr-r, mr-r) > 0.00001) {
        // Distance to the line separating the two voronoi points
        md = min(md, dot(0.5*(mr+r), normalize(r-mr)));
      }
    }
  }
  
  // Return: md = dist to edge. mr = vector to center (used for slope/refraction direction). mg = cell id
  return vec4(md, mr.x, mr.y, hash22(n + mg).x); 
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUV;
  vec2 p = uv;
  p.x *= aspect;

  // ── 1. Voronoi Shards ──
  // uFacets runs WITH the voronoi cell scale: low = few big shards, high =
  // dense small ones. The curve is piecewise so the bottom half can reach
  // genuinely huge shards without compressing the rest:
  //   0%   = scale 2, only a handful of shards across the frame
  //   15%  = scale 7.4 (the default: big plate-glass shards)
  //   50%  = scale 20
  //   100% = dense small scale-35 cells
  float scale = uFacets < 0.5
    ? mix(2.0, 20.0, uFacets * 2.0)
    : mix(20.0, 35.0, (uFacets - 0.5) * 2.0);
  vec4 v = voronoi(p * scale, uTime * 0.5);
  float edgeDist = v.x;
  vec2 toCenter = v.yz;
  float cellId = v.w; // random value per cell

  // ── 2. Refraction & Normals ──
  // The vector from the fragment to the cell center acts as our "slope" or normal.
  vec2 refVec = -toCenter * 0.1 * uRefract;
  
  // Add some randomness to the refraction vector per cell so facets bend differently
  float angle = cellId * 6.2831;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  refVec = rot * refVec;
  // COVERAGE: thin the glass itself — the facets bend the ray less, so lowering
  // it relaxes the shards back toward flat instead of fading them over the source.
  refVec *= uCov;

  // ── 3. Chromatic Dispersion (Color Split) ──
  // Split R/B along the facet's refraction DIRECTION by an absolute amount.
  // The old form was "refVec * disp" with disp <= 0.05: since refVec is itself
  // only ~0.06 UV long at default Bend, the split maxed out around 0.003 UV —
  // under one pixel — and collapsed to exactly zero whenever Bend was 0. Using a
  // normalised direction keeps the control biting independently of Bend.
  //
  // The direction is derived from the ROTATED facet slope, not from refVec, and
  // is guarded with max() instead of a branch. Normalising refVec made dispDir
  // depend on Bend: at low Bend the vector is short, so pixels near a cell centre
  // fell under the epsilon and flipped to a different (unrotated, opposite-sign)
  // fallback direction. The voronoi points drift with uTime, so that sub-epsilon
  // region crawled between frames and the split popped in and out — the flicker
  // seen dragging Bend down to 0. This form is continuous in both Bend and time.
  vec3 col = vec3(0.0);
  vec2 slopeDir = rot * (-toCenter);
  vec2 dispDir = slopeDir / max(length(slopeDir), 1e-4);
  float disp = uDispersion * 0.025 * uCov;

  // To keep performance high, we do 3 main taps (R, G, B) separated by the dispersion vector.
  // We could do more taps for smoother dispersion, but 3 is crisp and fast.
  vec2 uvR = uv + refVec + dispDir * disp;
  vec2 uvG = uv + refVec;
  vec2 uvB = uv + refVec - dispDir * disp;

  col.r = getSample(uvR).r;
  col.g = getSample(uvG).g;
  col.b = getSample(uvB).b;

  // ── 4. Edge Frost / Wear ──
  // Blur/brighten the edges of the shards
  float frostThresh = mix(0.01, 0.15, uFrost);
  float edgeMask = (1.0 - smoothstep(0.0, frostThresh, edgeDist)) * uCov;

  // Simple multi-tap blur for the frosted edges
  if (edgeMask > 0.0) {
    vec3 frostCol = vec3(0.0);
    float blurRadius = 0.02 * uFrost;
    frostCol += getSample(uv + vec2(blurRadius, 0.0));
    frostCol += getSample(uv + vec2(-blurRadius, 0.0));
    frostCol += getSample(uv + vec2(0.0, blurRadius));
    frostCol += getSample(uv + vec2(0.0, -blurRadius));
    frostCol *= 0.25;
    
    col = mix(col, frostCol + vec3(0.1), edgeMask); // Add slight white glow to cracks
  }

  // ── 5. Themes (Tints & Specular) ──
  // Fake a specular highlight on the facet based on its angle
  float spec = pow(max(dot(normalize(vec3(refVec, 0.5)), normalize(vec3(0.5, 0.5, 1.0))), 0.0), 32.0) * uCov;

  if (uTheme == 1) { // Iridescent
    // Map cell angle to a rainbow spectrum
    vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (cellId + vec3(0.0, 0.33, 0.67)));
    col = mix(col, col * rainbow * 2.0, 0.5 * uCov);
    col += spec * rainbow;
  } else if (uTheme == 2) { // Jewel (Emerald/Ruby randomly per cell)
    vec3 jewelCol = cellId > 0.5 ? vec3(0.9, 0.1, 0.3) : vec3(0.1, 0.8, 0.4);
    col *= mix(vec3(1.0), jewelCol * 1.5, uCov);
    col += spec;
  } else { // Clear
    col += spec * 0.8;
  }

  // Add thin dark line right at the very edge of the cracks (Coverage dissolves
  // the crack lines along with the rest of the glass).
  col *= mix(1.0, smoothstep(0.0, 0.02, edgeDist), uCov);

  outColor = vec4(col, 1.0);
}
```

#### Shader #40 — `1citd-91emiv-.js` (module `27771,56425,48852,76028,72632,63238`, lines `3789-3974`)

Context: `out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,Z=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uTurbulence; // 0..1 amplitude
uniform float uViscosity;  // 0..1 scale (inverted)
uniform float uDetail;     // 0..1 iterations
uniform float uFlow;       // 0..1 animation speed
uniform int uTheme;        // 0: source, 1: monochrome, 2: oilspill, 3: goldvein

uniform float uContrast;
uniform float uBright;
uniform float uInvert;
${r.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// Simplex noise (3D)
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return clamp(c, 0.0, 1.0);
}

// 2D Rotation Matrix
mat2 rot(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 uv = vUV;
  vec2 p = uv;
  
  // Basic parameters
  float speed = uTime * uFlow;
  float scale = mix(1.0, 10.0, uViscosity);
  float amp = mix(0.0, 0.5, uTurbulence);
  int iters = int(mix(1.0, 6.0, uDetail));
  
  // ── Domain Warping (fBm iteratively applied to coordinates) ──
  vec2 q = p;
  
  for(int i = 0; i < 6; i++) {
    if (i >= iters) break; // Dynamic loop limit based on detail slider
    
    // Calculate noise vector for X and Y separately
    float nx = snoise(vec3(q * scale, speed));
    float ny = snoise(vec3((q + vec2(5.2, 1.3)) * scale, speed + 10.0));
    
    vec2 offset = vec2(nx, ny) * amp;
    
    // Rotate offset slightly per iteration to create swirling folding motion
    offset *= rot(float(i) * 0.5);
    
    // Warp the domain
    q += offset;
    
    // Increase frequency and decrease amplitude for next octave
    scale *= 2.0;
    amp *= 0.5;
  }
  
  // We now have our heavily folded/swirled coordinates 'q'.
  // We can blend them slightly with original UV to prevent total chaos at high turbulence.
  vec2 finalUV = mix(uv, q, mix(0.1, 1.0, uTurbulence));

  // ── Sample the Image ──
  vec3 plain = getSample(uv);          // same pixel, unfolded — the Coverage floor
  // COVERAGE = how much of the frame is marbled. In/out gate on the pixel (see
  // coverage.ts): inside, the fully folded + themed marble; outside, the bare
  // source. vUV is already image-space here (the VS flips), so no v-flip.
  //
  // Staged (covStages): the FOLD is the mark and it goes first — the picture
  // swirls while still being the picture — and the themed WASH (palette, gold
  // plate, vignette) is the substrate that arrives behind it over the back half
  // of the slider. One gate for both dropped the flat theme colour in at the
  // same moment as the swirl, and since the wash covers every pixel while the
  // swirl only moves them, the wash was all the eye saw.
  float gCov = srcCovGate(uv, dot(plain, LUMA));
  float gSub = uCovSub;
  // Displacement scales with the gate: ONE sample per pixel, so winding the
  // fold down never leaves a ghosted double image (see coverage.ts).
  finalUV = mix(uv, finalUV, gCov);
  vec3 col = getSample(finalUV);
  float luma = dot(col, LUMA);

  // ── Thematic Mapping ──
  vec3 themed = col;
  if (uTheme == 1) { // Monochrome
    themed = vec3(luma);
  } else if (uTheme == 2) { // Oil Spill
    // Map luma to a psychedelic iridescent spectrum
    vec3 oilCol = 0.5 + 0.5 * cos(6.2831 * (luma + vec3(0.0, 0.33, 0.67) + speed * 0.2));
    // Enhance contrast and blend
    oilCol = smoothstep(0.1, 0.9, oilCol);
    themed = mix(themed, oilCol * 1.5, 0.8);

    // Add specular reflection to the folds (using derivative of noise)
    float fold = abs(snoise(vec3(q * 10.0, speed)));
    themed += vec3(0.8, 0.9, 1.0) * pow(1.0 - fold, 8.0) * 0.5;
  } else if (uTheme == 3) { // Gold Vein
    // Base is dark, rich marble
    themed = mix(vec3(0.05, 0.05, 0.08), vec3(0.2, 0.2, 0.25), luma);

    // The "veins" exist where the noise crosses zero (the folds)
    float fold = abs(snoise(vec3(q * 5.0, speed)));
    // Isolate sharp edges
    float veinMask = smoothstep(0.05, 0.0, fold);

    // Give veins a metallic gold color
    vec3 gold = vec3(1.0, 0.8, 0.3);

    // Add specular highlight to veins based on luma
    gold += vec3(1.0, 0.9, 0.7) * smoothstep(0.5, 1.0, luma) * 2.0;

    themed = mix(themed, gold, veinMask);
  }
  // If uTheme == 0 (Source), themed stays the folded sample.
  col = mix(col, themed, gSub);

  // Very subtle vignette — part of the themed plate, so it rides the substrate
  // stage with it rather than dimming photo the marble hasn't reached.
  //
  // d is normalised by the centre→corner distance (0.7071 in UV space) so the
  // corners land at exactly 1.0. Raw distance topped out at 0.707, where the
  // old smoothstep(0.8, 0.2, d) evaluated to ~0.065 and crushed all four
  // corners to near-black — the opposite of subtle. Falloff now starts past
  // mid-radius and the darkening is capped at VIG_MAX.
  const float VIG_MAX = 0.12;
  float d = distance(vUV, vec2(0.5)) / 0.70710678;
  col *= mix(1.0, 1.0 - VIG_MAX * smoothstep(0.55, 1.0, d), gSub);

  outColor = vec4(col, 1.0);
}
```

#### Shader #41 — `1citd-91emiv-.js` (module `27771,56425,48852,76028,72632,63238`, lines `4032-4175`)

Context: `ut vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   vUV.y = 1.0 - vUV.y;   gl_Position = vec4(aPos, 0.0, 1.0); }`,eu=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2 uRes;
uniform float uTime;

uniform float uLength;
uniform vec2  uDir;          // unit wind direction (screen space, y-down)
uniform float uThreshold;
uniform float uGlow;
uniform float uTurb;         // turbulence 0..1
uniform float uWave;         // 0..1 coherent curl, ramps toward the streak end
uniform float uDispersion;
uniform float uDecay;        // 0..1 streak falloff (0=long trails, 1=quick fade)

uniform float uContrast;
uniform float uBright;
uniform float uInvert;

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 getSample(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.5) * uContrast + 0.5 + uBright;
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

void main() {
  vec2 uv = vUV;
  vec3 base = getSample(uv);

  float aspect = uRes.x / uRes.y;
  vec2 aspFwd  = vec2(aspect, 1.0);      // uv -> square flow space
  vec2 aspBack = vec2(1.0 / aspect, 1.0); // flow-space offset -> uv

  // Gather the light that lives *upstream* (along -dir) so bright pixels
  // trail a long comet tail in the +dir wind direction.
  vec2 dir  = normalize(uDir + vec2(1e-6));
  vec2 perp = vec2(-dir.y, dir.x);

  const int STEPS = 128;
  float maxDist = uLength * 2.2;   // uv units — how far the smear reaches

  // Per-pixel jitter breaks up banding in the march.
  float jitter = hash(uv * uRes + uTime) - 0.5;

  // (1) SMEAR — a one-sided directional motion blur of the WHOLE frame. Every
  //     pixel is a weighted average of what sits upstream (along -dir), so the
  //     entire image (subject, background, band) trails forward in the wind.
  // (2) GLOW — an additive boost from bright pixels only, so light sources bleed
  //     a hotter, longer streak on top of the smear.
  vec3 smear = vec3(0.0);
  float smW  = 0.0;
  vec3 glow  = vec3(0.0);

  // Falloff / decay: how fast the streak fades over distance. Low decay = a
  // gentle taper (long, far-reaching trails); high decay = a steep taper
  // (short, tight glints). Drives both the smear tail and the glow comet.
  float smearFall = mix(1.0, 5.5, uDecay);   // exp rate of the smear tail
  float glowFall  = mix(0.6, 3.8, uDecay);   // power taper of the glow comet

  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + 0.5 + jitter) / float(STEPS);   // 0..1
    float dist = t * maxDist;

    // Gentle turbulent sway — a slow curl that grows with distance and drifts
    // over time. Stays near-straight at low turbulence so the smear reads clean.
    float flow = vnoise(uv * aspFwd * 2.2 + dir * dist * 2.6
                        - vec2(uTime * 0.5, uTime * 0.12));
    float sway = (flow - 0.5) * uTurb * dist * 0.4;

    // Waviness — a COHERENT sideways bend, unlike the noise sway above.
    // The amplitude ramps with t so the tap next to the source barely moves and
    // the far end of the trail swings wide — the streak leaves straight and
    // curls as it travels, which is what makes the drift read as wind rather
    // than as a rigid smear. The ramp is pow(t, 1.2), near-linear, NOT t\xb2: the
    // smear weight is exp(-t * smearFall) and the glow taper is pow(1-t, …), so
    // the last third of the march is nearly transparent. A quadratic ramp puts
    // the whole bend out there where nothing is bright enough to show it.
    float waveAmp = maxDist * 0.45;
    // Phase is keyed off the pixel's position ACROSS the wind, so neighbouring
    // streaks bend in step instead of each curling on its own — the frame gets
    // one flowing ribbon field. The t term adds a single S along each streak's
    // own length; uTime travels the whole wave downwind when animated.
    float wavePhase = dot(uv * aspFwd, perp) * 8.0 + t * 2.6 + uTime * 1.6;
    float wave = sin(wavePhase) * uWave * waveAmp * pow(t, 1.2);

    vec2 off = (-dir * dist + perp * (sway + wave)) * aspBack;

    // Chromatic dispersion pulls R/B apart along the streak.
    vec2 dofs = dir * (uDispersion * 0.08 * dist) * aspBack;
    vec3 samp = vec3(
      getSample(uv + off - dofs).r,
      getSample(uv + off).g,
      getSample(uv + off + dofs).b
    );

    // Front-loaded weight: near samples dominate (keeps the source edge crisp)
    // while a long exponential tail drags the whole frame into a soft trail.
    float wSmear = exp(-t * smearFall);
    smear += samp * wSmear;
    smW   += wSmear;

    // Bright pixels (by MAX channel so a saturated red band still counts) emit
    // a comet-tail glow with a smooth taper.
    float bright   = max(max(samp.r, samp.g), samp.b);
    float glowMask = smoothstep(uThreshold, uThreshold + 0.25, bright);
    glow += samp * glowMask * pow(1.0 - t, glowFall);
  }

  smear /= max(smW, 1e-3);
  vec3 windGlow = glow * (uGlow * 6.0 / float(STEPS));

  // Keep the ORIGINAL sharp — max() lets the crisp base win wherever it has
  // content, and the directional blur only shows where it bleeds forward past
  // the source into darker regions ahead. The image is extended by a blur, not
  // itself blurred.
  vec3 sm  = clamp(smear, 0.0, 1.0);
  vec3 ext = max(clamp(base, 0.0, 1.0), sm);

  // Screen the hot glow over the extension so bright trails punch.
  vec3 g   = clamp(windGlow, 0.0, 1.0);
  vec3 col = 1.0 - (1.0 - ext) * (1.0 - g);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #42 — `1citd-91emiv-.js` (module `36322`, lines `4233-4525`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,s=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uCellPx;   // cell pitch, px
uniform float uShape;    // 0 soft 1 dot 2 heart 3 triangle 4 hourglass 5 ring 6 flower
uniform float uRange;    // 0..1 tone range: 0 = uniform stamps, 1 = full spread
uniform float uScale;    // 0..2 stamp size vs cell
uniform float uRadius;   // 0..1 per-form secondary weight
uniform float uRays;     // 2..16 flower petals
uniform float uTime;     // animation clock (0 when static)
uniform float uAnim;     // ANIMATION DEPTH 0..1 (Animation Intensity). The
                         // bloom-and-spin crest is folded into the wave term
                         // below, so
                         // it is an amplitude: 0 leaves every stamp at its still
                         // size and rotation.
uniform vec2  uMouse;    // spring-tracked cursor, px (same space as gl_FragCoord-ish)
uniform float uMouseK;   // 0..1 cursor influence (0 = off)
uniform vec2  uOrigin;   // effect position, px
uniform vec2  uSweepDir; // unit travel vector, screen space y-down (scanDir.ts)
uniform float uSweepBase;// sweep coordinate of the Effect Position, 0..1
uniform float uContrast; // tone pipeline contrast factor
uniform float uBright;   // tone pipeline brightness, -1..1
uniform float uInvert;   // 0/1
uniform float uDensity;  // master density (fixed — Coverage is the spatial gate)
uniform float uIsColor;  // 1 = color stamps, 0 = mono ink
uniform float uJitter;   // 0..1 per-stamp size randomness
uniform float uSeed;     // reshuffles the jitter draw (Randomize)

const float TAU = 6.28318530718;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
// Stamp size every cell collapses to at Tone Range 0 — a comfortable mid weight
// (~0.71 of the cell after the 0.24 floor), neither a sparse grid nor a blackout.
const float FLAT_TONE = 0.62;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Cell average: 5 taps (center + half-cell diagonals) so huge cells don't
// hinge on a single texel.
vec3 cellColor(vec2 cc) {
  vec2 o = vec2(uCellPx * 0.25) / uRes;
  vec2 uv = cc / uRes;
  vec3 c = srcAt(uv) * 0.4;
  c += srcAt(uv + o) * 0.15;
  c += srcAt(uv - o) * 0.15;
  c += srcAt(uv + vec2(o.x, -o.y)) * 0.15;
  c += srcAt(uv + vec2(-o.x, o.y)) * 0.15;
  return c;
}
${a.COV_GLSL}

// ── SDFs, unit space (stamp radius = 1). Negative inside. ──

float sdTriangle(vec2 p) {
  const float k = 1.7320508;
  p.x = abs(p.x) - 1.0;
  p.y = p.y + 1.0 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
  p.x -= clamp(p.x, -2.0, 0.0);
  return -length(p) * sign(p.y);
}

// Heart — the classic construction: two lobe discs unioned with the wedge that
// runs down to the point. Design space has the lobes at (\xb10.5, 0.35) r 0.55 and
// the tip at (0, -1), so the silhouette spans x \xb11.05, y -1..0.9: round lobes,
// a cleft 17% of the height (a proper dip, not a nick), and a tapered point.
//
// Why not the sextic implicit ((x\xb2+y\xb2-1)\xb3 = x\xb2y\xb3) this replaced: its edge was
// normalised by f/|∇f|, a first-order estimate whose gradient collapses at the
// tip and at the cleft, so the smoothstep band stretched over many pixels there
// and only the heart read as blurry. min() of exact primitives keeps |∇sd| ≈ 1
// all along the outline, so AA is the 1.4px the caller asks for. (fwidth is
// still not an option — screen-space derivatives of a per-cell field explode on
// cell seams.) The wedge is max() of its three half-planes: exact inside, and
// outside it only under-reads within a pixel of the tip vertex.
float sdHeartUnit(vec2 p) {
  p.x = abs(p.x);
  float lobes = length(p - vec2(0.5, 0.35)) - 0.55;
  // Top edge y = 0.35 and the side running (1.05, 0.35) → (0, -1);
  // vec2(0.78933, -0.61393) is that side's outward unit normal.
  float wedge = max(p.y - 0.35,
                    dot(p - vec2(1.05, 0.35), vec2(0.78933, -0.61393)));
  return min(lobes, wedge);
}

// Caller unit space (stamp radius 1) → design space. Two things matter here:
//   • NO y flip. Cell-local y runs the same way as gl_FragCoord, i.e. up, and
//     the design space has its lobes at +y. The old code negated y, which is
//     why hearts have always printed point-up with the cleft underneath.
//   • The -0.05 shift is the design silhouette's own midpoint (it spans
//     y -1..0.9), so the heart is centred on the cell and the per-stamp
//     rotation spins it about itself instead of swinging it around.
// K maps the design half-width onto the stamp radius.
float sdHeart(vec2 p) {
  const float K = 1.05;
  vec2 hp = p * K + vec2(0.0, -0.05);
  return sdHeartUnit(hp) / K;
}

// Hourglass / bowtie: wide top+bottom, pinched waist. uRadius opens the waist.
float sdHourglass(vec2 p, float waist) {
  float w = mix(0.12, 0.85, waist);
  float top = abs(p.y) - 1.0;
  float side = abs(p.x) - mix(w, 1.0, abs(p.y)) ;
  return max(top, side);
}

float sdRing(vec2 p, float hole) {
  float hr = mix(0.35, 0.72, hole);
  float mid = (1.0 + hr) * 0.5;
  float th = (1.0 - hr) * 0.5;
  return abs(length(p) - mid) - th;
}

// Flower: cosine petal rose with a solid center disk. uRadius fattens petals.
float sdFlower(vec2 p, float petals, float width) {
  float r = length(p);
  float th = atan(p.y, p.x);
  float pw = mix(3.2, 0.65, width);
  float lobe = pow(abs(cos(0.5 * petals * th)), pw);
  float rr = max(0.2, mix(0.16, 1.0, lobe));
  return r - rr;
}

// Coverage of one stamp at unit-space point p. aa = one pixel in unit space.
float formAlpha(vec2 p, float aa) {
  int s = int(uShape + 0.5);
  if (s == 0) {
    // Soft dot: gaussian-ish falloff; uRadius grows the solid core.
    float core = mix(0.05, 0.8, uRadius);
    return 1.0 - smoothstep(core, 1.0, length(p));
  }
  float sd;
  if (s == 1)      sd = length(p) - 1.0;
  else if (s == 2) sd = sdHeart(p);
  else if (s == 3) sd = sdTriangle(p * 0.9);
  else if (s == 4) sd = sdHourglass(p, uRadius);
  else if (s == 5) sd = sdRing(p, uRadius);
  else             sd = sdFlower(p, uRays, uRadius);
  return 1.0 - smoothstep(-aa, aa, sd);
}

// Equal-area-ish compensation so switching forms doesn't shift overall tone.
float formComp() {
  int s = int(uShape + 0.5);
  if (s == 0) return 1.12;
  if (s == 2) return 1.15;
  if (s == 3) return 1.3;
  if (s == 4) return 1.2;
  if (s == 5) return 1.12;
  if (s == 6) return 1.28;
  return 1.0;
}

void main() {
  vec2 px = vUV * uRes;
  float minDim = min(uRes.x, uRes.y);

  // Plate: flat near-black. Empty cells stay empty — the stamps ARE the image,
  // so no ghost of the source is composited underneath (it read as a blurry
  // photo showing through at large cell pitches).
  vec3 col = vec3(0.028, 0.028, 0.032);

  float comp = formComp();
  // TONE RANGE (uRange) — how far apart the smallest and biggest stamps sit.
  // 0 = every stamp the same size (tone ignored, pure pattern), 100 = full
  // spread, shadows dropping out entirely. The gamma alone can't do this: it
  // only bends the curve, so at both ends the spread stayed roughly as wide and
  // the slider read backwards (low = everything big, high = everything tiny).
  // Range is therefore a blend between a flat mid-size and the tone-driven
  // size, with the gamma riding along so the top end still has print punch.
  float gamma = mix(1.0, 2.0, uRange);

  // Cursor / rest-point influence field parameters (evaluated per cell).
  float sig = minDim * 0.16;
  float sig2 = 2.0 * sig * sig;

  float bestA = 0.0;
  vec3 bestC = vec3(0.0);

  // 3\xd73 neighbourhood: a neighbour's oversized or swollen stamp can reach
  // into this fragment's cell.
  vec2 baseCell = floor(px / uCellPx);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = baseCell + vec2(float(i), float(j));
      vec2 cc = (cell + 0.5) * uCellPx;
      if (cc.x < -uCellPx || cc.y < -uCellPx ||
          cc.x > uRes.x + uCellPx || cc.y > uRes.y + uCellPx) continue;

      vec3 c = cellColor(cc);
      float lum = dot(c, LUMA);
      float d = mix(FLAT_TONE, pow(lum, gamma) * uDensity, uRange);
      if (d < 0.03) continue;
      d = min(d, 1.0);

      // Cursor swell + animation breathing ripple.
      float mg = 0.0;
      if (uMouseK > 0.001) {
        vec2 md = cc - uMouse;
        mg = exp(-dot(md, md) / sig2) * uMouseK;
      }
      // Bloom-and-spin wave: a crest travels outward from the Effect Position;
      // as it reaches a cell, that stamp swells and gets a spin burst, then
      // settles. Only SIZE + ROTATION animate — the chosen form is unchanged.
      float wave = 0.0;
      if (uAnim > 0.0) {
        // Position along the sweep the Animation Style picker asked for: 0 at
        // the most-upstream corner, 1 at the most-downstream one (the
        // scanDir.ts linear formula). px is y-UP here (see VS), so flip v.
        // Rebased on the Effect Position so the crest still passes through it.
        vec2 uv = vec2(cc.x / uRes.x, 1.0 - cc.y / uRes.y);
        float span = abs(uSweepDir.x) + abs(uSweepDir.y);
        float lo = min(0.0, uSweepDir.x) + min(0.0, uSweepDir.y);
        float axis = (dot(uv, uSweepDir) - lo) / max(span, 1e-4) - uSweepBase;
        // Scaled here, once, so both consumers below (stamp size and the spin
        // burst) inherit the depth without either double-counting it.
        wave = uAnim * smoothstep(0.25, 1.0, sin(uTime * TAU - axis * 5.0));
      }

      // Per-stamp size jitter: one stable hash per cell (uSeed reshuffles the
      // draw) scales this stamp up or down. Tone still sets the base size —
      // jitter only widens the spread around it, so the grid reads hand-set
      // instead of machine-uniform. Centred on 1.0 so overall tone holds.
      float jr = hash(cell * 1.37 + vec2(uSeed * 13.7, uSeed * 7.31));
      float jitterK = mix(1.0, 0.3 + 1.5 * jr, uJitter);

      float sizeK = (0.24 + 0.76 * d) * jitterK * (1.0 + mg * 0.9) * (1.0 + 0.6 * wave);
      float r = 0.5 * uCellPx * uScale * comp * sizeK;
      if (r < 0.35) continue;

      // Stable per-stamp rotation jitter + slow animated twist + cursor twist.
      float h = hash(cell + 0.7);
      float rot = (h - 0.5) * 1.4
        + uAnim * uTime * TAU * 0.05 * (h > 0.5 ? 1.0 : -1.0)
        + wave * TAU * 0.5 * (h > 0.5 ? 1.0 : -1.0)  // spin burst at crest (already depth-scaled)
        + mg * 1.1;
      float cs = cos(rot), sn = sin(rot);
      vec2 q = px - cc;
      q = vec2(q.x * cs - q.y * sn, q.x * sn + q.y * cs) / r;

      float a = formAlpha(q, 1.4 / r);
      if (a <= bestA) continue;

      // Stamp ink: source color with a saturation push and a floor lift so
      // shadows print as deep colored stamps, not invisible ones. Mono mode
      // prints warm chalk scaled by tone.
      vec3 ink;
      if (uIsColor > 0.5) {
        vec3 boosted = clamp(mix(vec3(lum), c, 1.35), 0.0, 1.0);
        ink = boosted * (0.35 + 0.65 * smoothstep(0.0, 0.85, lum)) + 0.04;
      } else {
        ink = vec3(0.95, 0.93, 0.88) * (0.3 + 0.7 * lum);
      }
      bestA = a;
      bestC = ink;
    }
  }

  // COVERAGE = how much of the frame is stamped. In/out gate on the pixel (see
  // coverage.ts): inside, the print — outside, the untouched tone-piped source.
  // Stamp size is Power/Scale's job, never Coverage's, so low Coverage can't
  // fade the whole sheet to the black plate.
  //
  // NOT staged. The plate and the stamps advance TOGETHER, on the same spatial
  // gate: a stamp printed straight onto the photo is very close to the tone it
  // replaced, so this print only reads once the near-black plate is behind it.
  // Holding the plate back to the second half of the slider therefore left the
  // FIRST half doing nothing visible (measurably: the frame barely moved from
  // the source until Coverage passed 50). Inside the gate the whole print,
  // outside the bare source, which is what Coverage means.
  vec3 srcPix = srcAt(vUV);
  float sLum = dot(srcPix, LUMA);
  float gate = srcCovGate(vUV, sLum);
  vec3 base = mix(srcPix, col, gate * uCovSub);
  outColor = vec4(mix(base, bestC, bestA * gate), 1.0);
}
```

#### Shader #43 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `4608-4850`)

Context: `.501961) * uContrast + 0.501961 + uBright;   c = clamp(c, 0.0, 1.0);   if (uInvert > 0.5) c = 1.0 - c;   return c; }`,c=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnimated;   // ANIMATION DEPTH 0..1 (Animation Intensity): how far
                           // the loss/reconstruct cycle swings away from the
                           // still frame's full mosh. 0 = the still.
uniform float uBlock;      // 0..1 block size (higher = larger blocks)
uniform float uDisplace;   // 0..1 torn-block shift distance
uniform float uScatter;    // 0..1 fraction of blocks torn
uniform float uSmear;      // 0..1 horizontal streak smear
uniform float uSplit;      // 0..1 rgb aberration
uniform float uGrain;      // 0..1 film grain
uniform float uDuotone;    // 0..1 duotone grade blend
uniform vec3  uInks[5];    // duotone gradient inks, dark → light
uniform int   uInkCount;   // 2..5 inks actually in use
uniform vec2  uDir;        // Animation Style travel direction, GL space (y UP)
uniform float uSeed;       // shuffle seed
uniform float uIntensity;  // master gain
uniform float uCov;        // 0..1 master Coverage: how far the decode fails
${l}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// N-stop duotone gradient map (inks spread evenly across luma). A function, not
// inline in main(), because the lost-block branch relocates a SECOND sample of
// the frame and it has to come back through the same grade — a relocated block
// that skipped the map was exactly the "colourful block" that broke the look.
vec3 duoGrade(vec3 c) {
  float lum = dot(c, LUMA);
  int segs = uInkCount - 1;
  float g = clamp(lum, 0.0, 1.0) * float(segs);
  int i0 = min(int(floor(g)), segs - 1);
  // smoothstep inside the segment keeps the eased ramp the 3-stop grade had.
  vec3 duo = mix(uInks[i0], uInks[i0 + 1], smoothstep(0.0, 1.0, g - float(i0)));
  return mix(c, duo, uDuotone);
}

void main() {
  // ── I-frame decode-failure cycle ──
  // One cycle per animSpeed: a CLEAN decoded frame, then the decoder "loses"
  // information — large macroblocks appear holding WRONG colours and whole areas
  // go MISSING — then the reconstruction front sweeps back and the missing areas
  // SLOWLY FILL to the correct image. All in place, like a broken MP4 recovering
  // its keyframe. Static (animation off) shows the full mosh (corr = 1).
  //
  // Both fronts are RADIAL and travel OUTWARD FROM THE FRAME CENTRE: the loss
  // edge (lossF) races out first, the heal edge (healF) follows more slowly, so
  // the corruption reads as a ring blowing out of the middle and off the edges.
  // Animation Style aims that ring (uDir) — see the rank below.
  // Ranking the fronts by a hash of the cell (as this once did) is what made the
  // decode appear to start in one corner — hash21 is near-linear for small
  // integer cells, so the rank correlated with x+y and swept diagonally.
  float corr = 1.0;      // corruption strength (0 = clean decode, 1 = full loss)
  float lossF = 1.0;     // loss front radius: blocks inside it have lost data
  float healF = 0.0;     // heal front radius: blocks inside it are decoded back
  float cycSeed = 0.0;   // ONE layout per cycle so the fill is coherent, not frantic
  if (uAnimated > 0.0) {
    float p = fract(uTime);
    float rise = smoothstep(0.08, 0.24, p);        // decoder loses info fast
    float fall = 1.0 - smoothstep(0.32, 0.92, p);  // reconstruct slowly (the fill)
    // DEPTH. The still frame is the FULLY moshed one (corr 1, nothing decoded
    // back), and the animation is the swing down to a clean decode and back, so
    // the intensity is how deep that swing cuts. At 0 corr holds at 1 and the
    // residual branch below is gated off entirely, so the paused frame stands.
    corr = mix(1.0, min(rise, fall), uAnimated);
    lossF = mix(1.0, smoothstep(0.04, 0.46, p), uAnimated);
    healF = smoothstep(0.30, 0.96, p) * uAnimated;
    // One layout for EVERY cycle. Keyed to the cycle count, the blocks jumped
    // mid-cycle below Intensity 100 and the seam frame changed at 100, so no
    // export could loop cleanly. Cycle 0 keeps the layout it always had.
    cycSeed = 0.0;
  }
  float seed = uSeed + cycSeed;
  vec2 px = vUV * uRes;

  // ── Macroblock grid. Blocks are slightly wider than tall (rectangular tiles,
  //    like real macroblocks), and the width is jittered per-row so tiles come
  //    in mixed sizes rather than a uniform checkerboard. rowJit MUST be keyed to
  //    the tile row (blockPx), not a separate band — otherwise the column width
  //    changes mid-tile and cells shred into ragged fragments instead of clean
  //    rectangles. Blocks BLOOM larger as the decode fails (big macroblocks). ──
  // Blocks bloom with the decode failure, by the animation's depth — at 0 the
  // grid is the still frame's, not a permanently doubled one.
  float blockPx = mix(18.0, 130.0, uBlock) * mix(1.0, 1.0 + corr * 1.1, uAnimated);
  float row     = floor(px.y / blockPx);
  float rowJit  = 0.7 + 0.6 * hash11(row * 1.7 + seed);
  vec2  bSize   = vec2(blockPx * 1.25 * rowJit, blockPx);
  vec2  cell    = vec2(floor(px.x / bSize.x), row);
  vec2  cf      = vec2(fract(px.x / bSize.x), fract(px.y / blockPx));

  // Per-block randoms.
  float r  = hash21(cell + seed * 3.1);
  float r2 = hash21(cell.yx * 1.7 + seed * 2.3);

  // Torn blocks: the top uScatter fraction of blocks slide out of place. At high
  // Scatter this reassembles nearly the WHOLE frame (not a sprinkle of tears).
  // Scaled by the cycle so a clean-decoded frame has no tears (corr → 0).
  float torn = step(1.0 - uScatter * corr, r);

  // Integer-block shift so torn tiles land on the block grid (reads as shuffle,
  // not a smooth warp). Signed magnitude is biased OFF zero so every torn block
  // visibly slides — no "dead" tiles that sit in place and read as untorn.
  // Horizontal tearing dominates (real macroblocks rip sideways); vertical is
  // lighter and can be zero.
  vec2  rnd = vec2(hash11(r * 91.7), hash11(r * 13.3));
  float sx  = hash11(r * 57.1) < 0.5 ? -1.0 : 1.0;
  float sy  = hash11(r * 23.9) < 0.5 ? -1.0 : 1.0;
  vec2  off = vec2(
    sx * (floor(rnd.x * (2.0 + uDisplace * 12.0)) + 1.0),
    sy *  floor(rnd.y * (1.0 + uDisplace * 6.0))
  );

  vec2 sPx = px;
  float smear = step(0.62, r2) * step(0.5, torn) * uSmear;
  if (torn > 0.5) {
    sPx = px + off * bSize;
  }
  // Chunky quantize inside EVERY tile — coarse "pixelated" datamosh blocks so the
  // WHOLE frame reads as a mosaic of macroblocks (torn tiles just sample from a
  // shifted cell), not a clean image with a few scattered blocks over it.
  // Chunky quantize fades in with the decode failure: a clean frame samples the
  // real image (quantK → 0), corruption snaps it to coarse macroblocks.
  vec2 q = bSize * 0.25;
  vec2 sPxQ = (floor(sPx / q) + 0.5) * q;
  // Coverage decides how coarse the decode gets: at 0 the tile samples the real
  // pixel (no quantize at all), so there is nothing to fade over the source.
  float quantK = ((uAnimated > 0.5) ? smoothstep(0.0, 0.35, corr) : 1.0) * uCov;
  sPx = mix(sPx, sPxQ, quantK);
  // Smear: freeze x to the tile's left column → a horizontal streak rip.
  if (smear > 0.5) {
    sPx.x = (cell.x + off.x) * bSize.x + bSize.x * 0.06;
  }
  vec2 sUV = sPx / uRes;

  // ── RGB channel split, heaviest on torn edges ──
  float ab = uSplit * 0.014 * (0.35 + torn) + uSplit * 0.002;
  vec3 c;
  c.r = srcAt(uSrc, sUV + vec2(ab, 0.0)).r;
  c.g = srcAt(uSrc, sUV).g;
  c.b = srcAt(uSrc, sUV - vec2(ab, 0.0)).b;

  // ── N-stop duotone gradient map (inks are spread evenly across luma) ──
  float lum = dot(c, LUMA);
  vec3 col = duoGrade(c);
  vec3 inkHigh = uInks[uInkCount - 1];

  // ── I-frame residual: blocks the loss front has passed but the heal front has
  // not yet reached have LOST THEIR PLACE, not their colour. Two outcomes, and
  // only two: the block shows a far-away part of the frame (relocation), or it
  // decodes to nothing and sits as a flat void plate. Injected hues are
  // deliberately absent — a real broken decode re-points at the wrong memory,
  // it does not synthesise colours the picture never had, and the confetti that
  // came out of hsv2rgb here fought the duotone grade for the whole frame.
  // Membership is by the block's RADIUS from the frame centre, so the corruption
  // expands outward from the middle and then clears from the middle, in a stable
  // spatial order rather than flickering. ──
  float voidBlk = 0.0;   // this block decoded to nothing (drives the marquee below)
  if (uAnimated > 0.0) {
    // Block centre → distance from frame centre, normalised so the corners sit
    // at 1.0 (length of the half-diagonal is sqrt(2) in half-extent units). The
    // per-block hash only JITTERS the radius, so the front is ragged instead of
    // a clean circle without reintroducing a directional bias.
    vec2  bCenter = (cell + 0.5) * bSize;
    vec2  d       = (bCenter - uRes * 0.5) / (uRes * 0.5);
    // ANIMATION STYLE. The picker aims the sweep without moving its origin: the
    // front still starts at the centre, but blocks DOWNSTREAM of the direction
    // get their rank pulled down (engulfed sooner) and upstream ones pushed up
    // (engulfed later), so the ring leaves the middle as a teardrop running the
    // way the picker points. A pure radius has no axis for a direction control
    // to steer, which is what left the picker dead in this mode.
    // uDir is unit, so |x|+|y| is the projected extent of the unit square — the
    // same span rebasing scanCoord() uses, so a diagonal reads as far as an axis.
    float span    = max(abs(uDir.x) + abs(uDir.y), 1e-4);
    float proj    = dot(d, uDir) / span;
    float rad     = clamp(length(d) * 0.70710678 - proj * 0.45 + (r - 0.5) * 0.16, 0.0, 1.0);
    float missing = step(rad, lossF) * step(healF, rad);
    if (missing > 0.5) {
      // RELOCATION. The lost block re-points at another cell entirely — a whole
      // -block jump, several blocks out, so the tile reads as a piece of the
      // picture that has travelled, not as a local warp. The jump WRAPS
      // (fract) instead of clamping: a clamped jump off the frame smears the
      // border pixel across the tile, which is the one artifact that looks like
      // a bug rather than a broken decode.
      vec2 jSgn  = vec2(hash11(r * 31.7) < 0.5 ? -1.0 : 1.0,
                        hash11(r * 51.3) < 0.5 ? -1.0 : 1.0);
      vec2 jump  = jSgn * vec2(floor(hash11(r * 9.0) * 9.0) + 2.0,
                               floor(hash11(r * 71.1) * 6.0));
      vec3 moved = duoGrade(srcAt(uSrc, fract((sPx + jump * bSize) / uRes)));
      // A share of relocated blocks land on the SAME row band, giving the long
      // horizontal runs of shifted tiles the reference frame is built out of.
      float runB = step(0.55, hash11(r * 17.9));
      vec3 run   = duoGrade(srcAt(uSrc,
                     fract((sPx + vec2(jump.x * 2.0, 0.0) * bSize) / uRes)));
      moved = mix(moved, run, runB);

      // VOID. The rest decode to nothing: a flat plate just off the darkest ink,
      // slightly varied per block so the holes do not read as one painted shape.
      voidBlk = step(0.66, hash11(r * 7.3));
      vec3 hole = uInks[0] * (0.55 + 0.5 * hash11(r * 3.7));

      col = mix(col, mix(moved, hole, voidBlk), 0.95 * uCov);
    }
  }

  // Smeared tiles read as blown-out light streaks — lift toward the highlight.
  col += inkHigh * smear * 0.22 * smoothstep(0.25, 0.9, lum);

  // ── Dashed selection marquee on a subset of torn blocks ──
  float edgePx = min(min(cf.x * bSize.x, (1.0 - cf.x) * bSize.x),
                     min(cf.y * bSize.y, (1.0 - cf.y) * bSize.y));
  float onEdge = 1.0 - step(1.4, edgePx);
  float dash   = step(0.5, fract((px.x + px.y) / 7.0));
  // Void plates keep their selection drawn around them far more often than torn
  // tiles do — an empty slot still ringed by marching ants is the tell that an
  // edit took the data out, and it is what makes the holes read as intentional.
  float sel    = max(step(0.74, r2) * torn, voidBlk * step(0.30, r2));
  float marq   = onEdge * dash * sel;
  col = mix(col, vec3(0.92), marq * mix(0.55, 0.8, voidBlk) * uCov);

  // ── Fine film grain ──
  if (uGrain > 0.001) {
    float n = hash21(vUV * uRes + vec2(fract(seed) * 137.0, fract(seed * 0.7) * 79.0));
    col += (n - 0.5) * uGrain * 0.34;
  }

  col *= uIntensity;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #44 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `4921-5152`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,T=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uPanel;      // grid cells across (world frequency of the tiling)
uniform float uSeam;       // 0..1 mullion darkness + glint
uniform float uRefract;    // 0..1 reed-lens bend + per-panel shift
uniform float uFlow;       // 0..1 vertical liquid warp strength
uniform float uViscosity;  // ripple scale (world frequency of the flow)
uniform float uSheen;      // 0..1 wet specular
uniform float uLight;      // light angle, radians
uniform float uPhase;      // 0..1 position inside one animation loop, 0 when still
uniform float uAnim;       // ANIMATION DEPTH 0..1 (Animation Intensity). Scales
                           // the reflection sweep, the water's advection and the
                           // gleam's swing; 0 is the still pane.
uniform float uContrast;   // global tone pipeline contrast factor
uniform float uBright;     // global brightness, -1..1
uniform float uInvert;     // 0/1
uniform sampler2D uPaneMask; // per-pane coverage: 1 = glazed, 0 = open frame
uniform vec2  uPaneCells;    // pane grid dims; x < 0.5 = every pane glazed

const vec3 LUMA = vec3(0.299, 0.587, 0.114);

// COVERAGE = HOW MANY PANES ARE GLAZED. The sheet is a grid, so coverage is
// resolved on that grid: each pane is fitted WHOLE or left as open frame. Never
// a region growing over the picture — glass comes in sheets, not in blobs.
float paneGlazed(vec2 cell) {
  if (uPaneCells.x < 0.5) return 1.0;
  return texture(uPaneMask, (cell + 0.5) / uPaneCells).r;
}

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// ---- value-noise fbm --------------------------------------------------------
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + vec2(19.1, 47.3);
    a *= 0.5;
  }
  return s;
}

// Seamlessly looping fbm: the field is advected by travel over one loop and
// crossfaded against a copy that is already one full period along, weighted by
// the phase itself. At uPhase 0 and 1 the result is the same field, so the water
// runs continuously and the export still loops.
float loopFbm(vec2 p, vec2 travel) {
  // Animation Intensity scales the TRAVEL, not the phase: shrinking the phase
  // would break the seam this function exists to hide (it needs the full 0..1
  // sweep for the crossfade to land back on the same field). Shorter travel is
  // a shallower current, and at 0 both taps collapse to fbm(p) — the still
  // water the paused frame draws.
  vec2 tr = travel * uAnim;
  float a = fbm(p + tr * uPhase);
  float b = fbm(p + tr * (uPhase - 1.0));
  return mix(a, b, uPhase);
}

// Glass height field: fluted reed bulge (per column) + liquid ripple. Feeds the
// normal that lights the wet surface.
float heightAt(vec2 uv, vec2 asp) {
  vec2 g = uv * asp * uPanel;
  float fcx = fract(g.x) * 2.0 - 1.0;              // -1..1 across the column
  float reed = sqrt(max(0.0, 1.0 - fcx * fcx));    // semicircle reed profile
  vec2 wp = uv * asp * uViscosity;
  float rip = loopFbm(wp, vec2(0.0, 0.30));
  return reed * 0.55 + rip * 0.9;
}

void main() {
  vec2 uv  = vUV;
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);

  // The panel grid is resolved first: the reflection sweep needs the cell id to
  // give every sheet its own beat, and Coverage is decided on this same grid.
  vec2 g   = uv * asp * uPanel;
  vec2 cell = floor(g);
  vec2 fc  = fract(g);

  // Is this pane glazed? Whole panes only — inside one, the FULL glass (bend,
  // mullions, sheen); where a pane is missing, the bare picture through the
  // open frame.
  vec3 plain = srcAt(uv);
  float gCov = paneGlazed(cell);

  // 1. REFLECTION SWEEP — the signature animation. A reflected window travels
  //    along the light axis: one wide bar with a thin companion, the pair fully
  //    off-frame at phase 0 and 1 so the loop closes invisibly. Each sheet is
  //    delayed by its own panel hash, so the glare crosses the wall sheet by
  //    sheet instead of as one straight line — non-coplanar glass.
  vec2 Ldir = vec2(cos(uLight), sin(uLight));
  float projS = dot(uv - 0.5, Ldir);                    // ≈ -0.7 .. 0.7
  float ps  = fract(uPhase + hash(cell + 3.7) * 0.18);
  float bc  = mix(-1.05, 1.05, ps);                     // bar centre, starts/ends off-frame
  float barA = exp(-pow((projS - bc) / 0.10, 2.0));     // wide pane of the reflection
  float barB = exp(-pow((projS - bc + 0.17) / 0.042, 2.0)); // thin mullion beside it
  float sweep = min(1.5, barA * 0.85 + barB) * uAnim;

  // 2. Liquid warp — anisotropic domain warp. Sideways drag varies down the
  //    frame, so the picture smears into wavering vertical ribbons.
  vec2 wp = uv * asp * uViscosity;
  float nx = loopFbm(wp, vec2(0.0, 0.30));
  float ny = loopFbm(wp * 1.7 + vec2(5.2, 1.3), vec2(-0.22, -0.22));
  vec2 flow = vec2((nx - 0.5), (ny - 0.5) * 0.30) * (uFlow * 0.10);

  // 3. Fluted panels — reed lens bends the horizontal sample within each column;
  //    a per-cell shift jogs the whole panel so sheets misalign at the seams.
  //    Under the sweep the bend deepens: glare reads as thicker glass.
  float fcx = fc.x * 2.0 - 1.0;
  float lens = fcx * sqrt(max(0.0, 1.0 - fcx * fcx));   // reed refraction slope
  vec2 panelShift = (hash22(cell) - 0.5) * uRefract * 0.018;
  vec2 refr = (vec2(lens * uRefract * 0.05, 0.0) + panelShift) * (1.0 + sweep * 0.35);

  vec2 suv = uv + flow + refr;

  // Chromatic dispersion through the glass — thickest where it bends most.
  float disp = (uRefract * 0.004 + uFlow * 0.002);
  vec2 dv = normalize(flow + refr + 1e-5) * disp;
  vec3 col;
  col.r = srcAt(suv + dv).r;
  col.g = srcAt(suv).g;
  col.b = srcAt(suv - dv).b;

  // 4. Mullions — the seams are ROUNDED GLASS BARS, not painted lines. Each seam
  //    is a half-round glass rod: it has its own cross-section normal, so it
  //    lenses the picture behind it, carries a running specular highlight and a
  //    bright fresnel rim. Adjacent cells each render half a rod, so the full
  //    round bar forms continuously across the shared border.
  vec2 edgeD = min(fc, 1.0 - fc);
  float bw    = mix(0.045, 0.10, uSeam);      // bar half-width grows with Seam
  bool  vert  = edgeD.x < edgeD.y;            // nearer seam axis
  float e1    = vert ? edgeD.x : edgeD.y;
  float t     = clamp(e1 / bw, 0.0, 1.0);     // 0 rod centre → 1 rod edge
  float inBar = 1.0 - smoothstep(0.82, 1.0, t);
  float dome  = sqrt(max(0.0, 1.0 - t * t));  // rounded cross-section height
  // rod normal points across the bar (semicircle), flat on top, sideways at rim
  vec2 nm = vec2(0.0);
  if (vert) nm.x = (fc.x < 0.5 ? 1.0 : -1.0) * t;
  else      nm.y = (fc.y < 0.5 ? 1.0 : -1.0) * t;
  vec3 Nbar = normalize(vec3(nm * 1.6, dome + 0.05));

  if (inBar > 0.001) {
    // lens the picture through the rod — the round glass bar magnifies and bends
    // what's behind it toward its axis (stronger throw than the flat panels).
    vec2 lensUV = suv - Nbar.xy * (0.03 + uRefract * 0.04);
    vec3 glass;
    glass.r = srcAt(lensUV + dv * 2.0).r;
    glass.g = srcAt(lensUV).g;
    glass.b = srcAt(lensUV - dv * 2.0).b;
    glass = mix(glass, glass * vec3(0.88, 0.94, 1.07), 0.4);     // faint cool glass tint
    glass *= mix(0.9, 1.05, dome);                               // gentle rim shade
    col = mix(col, glass, inBar);
    // BRIGHT SPECULAR CROWN — the signature glint line running along the rod's
    // top. Absolute white so the bar reads as glass even over a dark picture.
    float crown = smoothstep(0.5, 0.0, t);                       // thin line at rod centre
    col += vec3(1.0) * crown * crown * inBar * (0.35 + 0.6 * uSheen);
    // The passing reflection sets the rod alight as it crosses it — the rods are
    // what actually announce the sweep, the panes only bloom.
    col += vec3(1.0) * crown * inBar * sweep * (0.5 + 0.8 * uSheen);
    // directional running highlight (light angle) — glides along the bar
    vec3 Lb = normalize(vec3(cos(uLight), sin(uLight), 0.7));
    vec3 Hb = normalize(Lb + vec3(0.0, 0.0, 1.0));
    float sb = pow(max(dot(Nbar, Hb), 0.0), 30.0);
    col += vec3(1.0) * sb * inBar * (0.5 + 0.9 * uSheen);
    // FRESNEL RIM — bright cool edge where the glass curves away from view
    float fres = pow(1.0 - dome, 2.0);
    col += vec3(0.8, 0.9, 1.0) * fres * inBar * (0.4 + 0.6 * uSheen) * (1.0 + sweep);
  }

  // 5. Wet sheen — normal from the glass height field, lit by a moving specular
  //    plus a broad diagonal sweep.
  vec2 e = vec2(1.5 / uRes.x, 1.5 / uRes.y);
  float hL = heightAt(uv - vec2(e.x, 0.0), asp);
  float hR = heightAt(uv + vec2(e.x, 0.0), asp);
  float hD = heightAt(uv - vec2(0.0, e.y), asp);
  float hU = heightAt(uv + vec2(0.0, e.y), asp);
  vec3 N = normalize(vec3((hL - hR) * 3.0, (hD - hU) * 3.0, 1.0));

  vec3 L = normalize(vec3(cos(uLight), sin(uLight), 0.7));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), mix(12.0, 80.0, uSheen));

  // Standing diagonal gleam, one whole cycle per loop so it closes cleanly.
  // The gleam's TRAVEL is what animates (its standing shape is in the still
  // frame at uPhase 0), so the depth rides on the phase term alone.
  float gleam = 0.5 + 0.5 * sin(projS * 4.0 + uPhase * 6.28318 * uAnim);
  col += vec3(1.0) * spec * (0.5 + 0.9 * uSheen);
  col += vec3(0.9, 0.95, 1.0) * gleam * gleam * uSheen * 0.10;

  // The reflection's own bloom on the panes: cool white, scaled by how wet the
  // surface is, on top of the rod flare above.
  col += vec3(1.0, 0.99, 0.96) * sweep * (0.10 + 0.22 * uSheen);

  // 6. COVERAGE: glazed panes keep everything above; empty ones fall back to
  //    the picture at this pixel's own uv. One sample path either way, so there
  //    is never a displaced ghost blended over a sharp copy.
  col = mix(plain, col, gCov);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #45 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `5221-5356`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,B=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform vec2  uCenter;      // kaleidoscope centre, uv space (0..1)
uniform float uLength;      // Zoom: radial scale of sampled source detail
uniform float uCore;        // Segments: number of mirrored wedges
uniform float uStreaks;     // Twist: radius-dependent swirl, radians
uniform float uChroma;      // 0..1 prismatic seam fringe
uniform float uSpin;        // Rotate: overall mandala rotation, radians
uniform float uVignette;    // 0..1 petal gaps + corner darkening
uniform float uCov;         // 0..1 master Coverage: how far the fold happens
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity), 0 still.
                            // Every motion term below is multiplied by it, so it
                            // is a continuous amplitude, not an on/off gate: at 0
                            // the mandala is frame-identical to the paused frame,
                            // at 1 it runs the full designed breathe/twist/ripple.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const float PI  = 3.14159265359;
const float TAU = 6.28318530718;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}
// Mirror-tile a uv into 0..1 so folded coords stay continuous at the frame edge.
vec2 mirrorUV(vec2 uv) {
  uv = abs(uv);
  uv = 1.0 - abs(1.0 - mod(uv, 2.0));
  return uv;
}
vec3 srcAt(vec2 uv) {
  return tone(texture(uSrc, mirrorUV(uv)).rgb);
}

void main() {
  // Aspect-correct the geometry so the mandala is round on non-square frames.
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);
  vec2  c   = uCenter;
  vec2  d   = (vUV - c) * asp;          // vector from centre, corrected
  float r   = length(d);                // radius in corrected space
  float ang = atan(d.y, d.x);

  // 1. Rotate the whole mandala (SPIN + slow animation drift) and add a
  //    radius-dependent TWIST. The twist swings back and forth over time, so
  //    the spokes bow in and out — the mandala breathes like a live pinwheel.
  // The drift is gated too — uTime keeps running at any intensity, so without
  // uAnim here the mandala would still rotate at Intensity 0.
  //
  // uTime is the LOOP phase, 0..1 across one export loop (two animation
  // cycles, engine/motionLoop.ts). Every motion term is a whole number of
  // turns of it, so the last frame of a loop runs straight into the first.
  float ph   = uTime * TAU;
  float N    = max(2.0, floor(uCore + 0.5));
  float seg  = TAU / N;
  // Drift turns a WHOLE number of mirror wedges per loop (the fold makes a
  // one-wedge turn identical to no turn), picked so the turn stays near the
  // old ~1 rad per loop whatever the mirror count.
  float wedges = max(1.0, floor(N / TAU + 0.5));
  ang += uSpin + step(0.0001, uAnim) * wedges * seg * uTime;
  ang += (uStreaks + uAnim * 0.7 * sin(ph)) * r;

  // 2. Mirror-fold the angle into one of N wedges — the kaleidoscope mirror.
  float halfSeg = seg * 0.5;
  float aw   = mod(ang, seg);
  aw = abs(aw - halfSeg);                  // reflect about the wedge midline: 0..halfSeg

  // 3. Rebuild a sample coord from the folded angle and a ZOOM-scaled radius,
  //    then read the source (with an optional prismatic seam split).
  // Zoom pulse: source detail slowly inhales toward / exhales from the centre.
  float zr   = r * uLength * (1.0 + uAnim * 0.10 * sin(ph + 2.1));
  vec2  sd   = vec2(cos(aw), sin(aw)) * zr;
  // COVERAGE: lerp the folded sample coord back toward the pixel's own uv, so
  // lowering Coverage un-folds the kaleidoscope instead of fading a finished one
  // over the source. Still ONE tap per pixel, so there is no ghosted double.
  vec2  base = mix(vUV, c + sd / asp, uCov);

  vec3 col;
  // Dispersion: the prismatic seam fringe. R and B are sampled a little to
  // either side of the wedge angle so the mandala seams split into spectrum.
  // The old 0.05 ceiling was imperceptible; 0.22 rad at the top gives a real
  // rainbow spread, and it still pulses with the animation so the seams glint.
  float chroma = uChroma * 0.22 * (1.0 + uAnim * 0.6 * sin(ph + 1.0)) * uCov;
  if (chroma > 0.0005) {
    float a1 = aw + chroma, a2 = aw - chroma;
    vec2 bR = mix(vUV, c + vec2(cos(a1), sin(a1)) * zr / asp, uCov);
    vec2 bB = mix(vUV, c + vec2(cos(a2), sin(a2)) * zr / asp, uCov);
    col = vec3(
      texture(uSrc, mirrorUV(bR)).r,
      texture(uSrc, mirrorUV(base)).g,
      texture(uSrc, mirrorUV(bB)).b
    );
    col = tone(col);
  } else {
    col = srcAt(base);
  }

  // 4. Petal gaps: carve out pure black negative space between the spokes.
  // The distance from the seam (aw) determines if we are in a spoke or a gap.
  // We make the gaps widen as radius (r) increases, creating sharp petal shapes.
  float seamDist = aw / halfSeg; // 0.0 at the bright spoke, 1.0 at the dark middle
  
  float breathe = 1.0 + uAnim * 0.12 * sin(ph + 4.2);
  
  // spoke thickness shrinks as radius grows. uVignette controls the overall gap size.
  float baseThickness = mix(1.3, 0.4, uVignette);
  float thickness = mix(baseThickness, 0.08, smoothstep(0.0, 1.0, r)) * breathe;
  
  // Sharp, elegant cutoff for the pure black gaps
  float gap = smoothstep(thickness - 0.15, thickness + 0.05, seamDist);
  
  // The gaps are ALWAYS pure black. No ghosting of the original image!
  // Coverage opens the petals back up: at 0 no gap is carved at all.
  col *= clamp(1.0 - gap * uCov, 0.0, 1.0);

  // 5. Radiating energy: bright rings race outward from the centre along the
  //    spokes, giving the burst a real sense of pulsing outward. Rides on the
  //    spoke mask (1 - gap) so the dark petals stay clean.
  float ripple = 0.5 + 0.5 * sin(r * 9.0 - ph * 2.0);
  col += col * uAnim * 0.22 * ripple * (1.0 - gap) * uCov;

  // Corner sink so the mandala sits on darkness (shares the VIGNETTE control).
  col *= 1.0 - uVignette * uCov * 0.6 * smoothstep(0.55, 1.3, r);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #46 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `5415-5527`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,J=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform vec2  uCenter;      // focus / pull origin, uv space (0..1)
uniform float uStrength;    // radial pull, 0..~0.85 (streak length)
uniform float uFocus;       // radius of the sharp central eye, uv space
uniform float uBloom;       // 0..1 highlight glow
uniform float uTwist;       // static spiral of the streaks, -3..3 rad at the rim (0 = radial)
uniform float uTime;        // cycle phase in radians (0..2pi), 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity), 0 still.
                            // Both motion terms below are multiplied by it, so
                            // it reads as a continuous amplitude: at 0 the pull
                            // and swirl sit at their still values.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const int MAX_SAMPLES = 64;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Interleaved gradient noise, 0..1. Screen-stable, no visible structure — used
// to offset each pixel's tap ladder so neighbouring pixels sample DIFFERENT
// points along the streak. Without it the taps land on the same discrete ring
// radii frame-wide and the blur reads as stacked ghost copies ("layers").
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);
  vec2  c   = uCenter;
  vec2  d   = vUV - c;                       // ray from centre, uv space
  float r   = length(d * asp);               // aspect-correct radius

  // Animation: the burst blooms once per cycle. The pull swells and eases
  // (streaks lengthen and retract) and the glow flares with it below. No
  // rotation: the streaks stay radial, only the static Twist control turns
  // them. uTime is the cycle phase in radians, so the loop closes with no
  // seam, and sin() is zero at phase 0, so switching Animated on starts from
  // the still frame.
  // Capped where the old breath peaked: past 1.0 the march would cross the
  // centre and smear in a mirrored copy of the frame.
  float pull  = min(uStrength * (1.0 + uAnim * 0.35 * sin(uTime)), 0.95);
  float swirl = uTwist * r;
  float cs = cos(swirl), sn = sin(swirl);
  mat2  rot = mat2(cs, -sn, sn, cs);

  // 1. Radial march: walk N taps from the pixel toward the centre, averaging.
  //    Each tap scales the ray down by up to "pull", so displacement grows w/ radius.
  //
  //    Tap COUNT is adaptive: the streak this pixel travels is (pull * r) in uv,
  //    i.e. pull*r*uRes.y pixels long. One tap per ~1.2px keeps consecutive taps
  //    inside a texel of each other (no gaps = no bands), and pixels near the
  //    centre — whose streak is a few pixels — cost only the floor of 8 taps.
  float streakPx = pull * r * uRes.y;
  int   n = int(clamp(streakPx * 0.85, 8.0, float(MAX_SAMPLES)));

  //    Tap OFFSET is jittered per pixel by up to one tap spacing, so what is
  //    left of the gap turns into fine noise instead of a hard ring edge.
  float jitter = ign(gl_FragCoord.xy);

  vec3  acc  = vec3(0.0);
  float wsum = 0.0;
  vec3  bloomAcc = vec3(0.0);
  float bsum = 0.0;
  for (int i = 0; i < MAX_SAMPLES; i++) {
    if (i >= n) break;
    float t = (float(i) + jitter) / float(n);    // 0..1 along the ray
    float scale = 1.0 - pull * t;                // pull toward centre
    vec2  off = rot * (d * scale);
    vec2  suv = c + off;
    vec3  s = tone(texture(uSrc, suv).rgb);
    // Smooth forward weighting keeps the crisp outer sample dominant so the
    // streaks read as motion off a sharp subject, not uniform mush. Smoothstep
    // (not linear) so the tail fades out instead of ending on a visible step.
    float w = mix(1.0, 0.35, smoothstep(0.0, 1.0, t));
    acc  += s * w;
    wsum += w;
    // 3. Bloom energy: brights smeared along the streak, weighted by luminance\xb2.
    float lum = dot(s, vec3(0.299, 0.587, 0.114));
    bloomAcc += s * lum * lum * w;
    bsum += w;
  }
  vec3 col = acc / max(wsum, 1e-4);
  vec3 bloom = bloomAcc / max(bsum, 1e-4);

  // 2. Focus: blend the untouched source back over the central eye so the
  //    subject stays sharp inside the calm centre of the burst.
  if (uFocus > 0.001) {
    vec3 sharp = tone(texture(uSrc, vUV).rgb);
    // Wide ramp (0.15x → 1x of the radius): a narrow one puts a visible ring
    // where the sharp eye meets the blur.
    float eye = 1.0 - smoothstep(uFocus * 0.15, uFocus, r);
    col = mix(col, sharp, eye * 0.7);
  }

  // 3. Add the bloom glow on top (soft-additive, so only brights flare). It
  //    flares with the pull, so the brights burn hardest at full stretch.
  col += bloom * uBloom * 0.9 * (1.0 + uAnim * 0.4 * sin(uTime));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #47 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `5586-5714`)

Context: `tion=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,ec=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uBlur;        // defocus disc radius, uv space
uniform float uGrain;       // 0..1 grain strength
uniform float uBloom;       // 0..1 highlight glow
uniform float uSat;         // saturation multiplier (1 = neutral)
uniform float uWarmth;      // -1..1 cool..warm grade
uniform float uVignette;    // 0..1 corner darkening
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity): the
                            // rate of the film-grain re-scatter. 0 = stable dust
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1
${a.COV_GLSL}

const int SAMPLES = 32;
const float GOLDEN = 2.399963229728653; // golden angle (rad)

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Dave Hoskins hash21 — decorrelated in both axes (the naive p.x*p.y hash
// bands into vertical streaks on a grain field, so we avoid it here).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2  asp = vec2(uRes.x / uRes.y, 1.0);

  // 1. Defocus: golden-angle spiral of taps over a disc, gaussian-weighted.
  vec3  acc  = vec3(0.0);
  float wsum = 0.0;
  vec3  bloomAcc = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i);
    float t  = (fi + 0.5) / float(SAMPLES);   // 0..1 (radial fraction)
    float rad = sqrt(t) * uBlur;              // sqrt = even area coverage
    float ang = fi * GOLDEN;
    vec2  off = vec2(cos(ang), sin(ang)) * rad / asp;
    vec3  s   = tone(texture(uSrc, vUV + off).rgb);
    float w   = exp(-2.2 * t);                // gaussian-ish falloff
    acc  += s * w;
    wsum += w;
    // 2. Bloom energy from the brights along the disc.
    float lum = dot(s, vec3(0.299, 0.587, 0.114));
    bloomAcc += s * lum * lum * w;
  }
  vec3 col   = acc / max(wsum, 1e-4);
  vec3 bloom = bloomAcc / max(wsum, 1e-4);

  // 2. Soft-additive bloom (only brights flare).
  col += bloom * uBloom * 0.9;

  // 3a. Saturation: push colour away from its grey luminance.
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(l), col, uSat);

  // 3b. Warmth grade: tilt toward amber / steel, gently rebalanced so overall
  //     brightness holds. Warm lifts R, drops B; cool the reverse.
  col.r = clamp(col.r + uWarmth * 0.09, 0.0, 1.0);
  col.b = clamp(col.b - uWarmth * 0.09, 0.0, 1.0);
  col.g = clamp(col.g + uWarmth * 0.02, 0.0, 1.0);

  // 4. Sprinkle film grain: SCATTERED specks (impulse noise), not uniform TV
  //    static. Most pixels stay clean; a sparse set flare bright/dark, over two
  //    grain scales so the dust clumps like scanned film. Denser as grain rises.
  //    Animated => the speck field re-scatters each frame; still => stable dust.
  // A re-scatter has no amplitude to scale — a hash field is either this
  // frame's or another one's, and any non-zero offset gives a completely
  // different (not a milder) field. So the depth lands on how OFTEN the specks
  // are re-drawn, inside the floor: at uAnim 0 the frame index pins to 0, which
  // is the stable dust the still frame shows, and it climbs to the full 24
  // re-scatters per clock-second at 1.
  float frame = floor(uTime * 24.0 * uAnim);
  vec2  fo   = vec2(frame * 1.7, frame * 2.3);
  vec2  gpF  = floor(vUV * uRes / 1.4);        // fine specks
  vec2  gpC  = floor(vUV * uRes / 3.0);        // coarse dust clumps
  float hF   = hash21(gpF + fo);
  float hC   = hash21(gpC + fo * 1.31 + 7.0);
  // High threshold => only the tail of the noise becomes a speck, so the dust
  // stays SPARSE (scattered flecks, not a solid field). Opens a little as grain
  // rises but never floods (~6% coverage min .. ~16% max). uGrain is 0..0.6.
  float thr  = mix(0.965, 0.86, clamp(uGrain / 0.6, 0.0, 1.0));
  float fine   = smoothstep(thr, 1.0, hF)        - smoothstep(thr, 1.0, 1.0 - hF);
  float coarse = smoothstep(thr + 0.02, 1.0, hC) - smoothstep(thr + 0.02, 1.0, 1.0 - hC);
  float speck  = fine * 0.85 + coarse * 0.45;
  // A whisper of uniform base so flat areas aren't dead-clean — kept tiny so it
  // never reads as full-frame static on dark backgrounds.
  float base   = (hash21(gpF + fo + 3.0) - 0.5) * 0.05;
  // Per-speck chroma tint so the dust reads analogue, not pure black/white.
  vec3  cn = vec3(
    hash21(gpF + fo + 11.0),
    hash21(gpF + fo + 23.0),
    hash21(gpF + fo + 41.0)
  ) - 0.5;
  vec3  grain = vec3(speck + base) + cn * abs(speck) * 0.5;
  float lumNow = dot(col, vec3(0.299, 0.587, 0.114));
  // Film dust shows most in the low-mids; ease it off in the deep shadows too so
  // pure-black areas stay calm, and pull back in the highlights.
  float grainMod = smoothstep(0.0, 0.12, lumNow) * mix(1.0, 0.55, smoothstep(0.4, 1.0, lumNow));
  col += grain * grainMod * uGrain;

  // 5. Vignette: sink the corners.
  vec2  d = vUV - 0.5;
  float r = length(d * asp);
  col *= 1.0 - uVignette * smoothstep(0.35, 1.1, r);

  // COVERAGE: an in/out gate on the pixel, not a wind-down of the grade. Inside
  // the covered region the full look (defocus, grain, grade, vignette); outside,
  // the untouched source; a thin feather between. Never a translucent fade.
  vec3 plain = tone(texture(uSrc, vUV).rgb);
  col = mix(plain, col, srcCovGate(vUV, dot(plain, vec3(0.299, 0.587, 0.114))));

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #48 — `1citd-91emiv-.js` (module `36997,34472,15783,47152,7512,94228`, lines `5775-5929`)

Context: `tion=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,eA=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uWeave;       // 0..1 fabric thread depth
uniform float uWeavePitch;  // px per thread
uniform float uHalfPitch;   // px halftone dot pitch
uniform float uReg;         // px plate misregistration throw
uniform float uInk;         // 0..2 master ink density
uniform float uFade;        // 0..1 vintage fade (desat + warm)
uniform float uGrain;       // 0..1 paper grain
uniform float uVignette;    // 0..1 corner darkening
uniform float uCov;         // 0..1 master Coverage: how much print is on the frame
uniform float uTime;        // animation phase, 0 when still
uniform float uAnim;        // ANIMATION DEPTH 0..1 (Animation Intensity): the
                            // amplitude of the weave sway and the rate of the
                            // grain re-scatter. 0 = the still cloth.
uniform float uContrast;    // global tone pipeline contrast factor
uniform float uBright;      // global brightness, -1..1
uniform float uInvert;      // 0/1

const float PI = 3.14159265;

// Shared tone pipeline (same order as the other replacement engines), + invert.
vec3 tone(vec3 c) {
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// Dave Hoskins hash21 — decorrelated in both axes (avoids grain banding).
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Rotate a uv-in-pixels by angle (degrees) about the frame centre.
vec2 rot(vec2 p, float deg) {
  float a = radians(deg);
  float s = sin(a), c = cos(a);
  return mat2(c, -s, s, c) * p;
}

// One halftone plate: dot coverage 0..1 for the given ink amount, at a screen
// pitch and angle. Dot radius grows with sqrt(ink) so coverage is perceptually
// even; AA'd against the local pixel footprint so it stays crisp at any scale.
float plate(vec2 px, float pitch, float angle, float ink) {
  vec2 g = rot(px, angle) / pitch;
  vec2 c = fract(g) - 0.5;
  float d = length(c);
  float radius = sqrt(clamp(ink, 0.0, 1.0)) * 0.66;
  float aa = fwidth(d) + 0.004;
  return smoothstep(radius + aa, radius - aa, d);
}

void main() {
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 px  = vUV * uRes;                 // pixel-space coords

  // Per-plate registration offsets, in uv, fanned to distinct directions so the
  // fringe reads as CMYK misalignment rather than a single RGB shift. Static —
  // the plates stay locked (no animated drift).
  float reg = uReg / max(uRes.x, uRes.y);
  vec2 oC = rot(vec2(reg, 0.0),  25.0);
  vec2 oM = rot(vec2(reg, 0.0), 145.0);
  vec2 oY = rot(vec2(reg, 0.0), 265.0);

  // 1. GRADE each plate's source sample toward a faded, paper-warm vintage tone.
  //    (Sampled per-plate at its own offset so the misregistration is real.)
  vec3 sC = tone(texture(uSrc, vUV + oC).rgb);
  vec3 sM = tone(texture(uSrc, vUV + oM).rgb);
  vec3 sY = tone(texture(uSrc, vUV - oC).rgb);
  vec3 sK = tone(texture(uSrc, vUV + oY).rgb);

  // Vintage fade: desaturate toward luminance and warm-tint, scaled by uFade.
  #define FADE(c) mix(c, mix(vec3(dot(c, vec3(0.299,0.587,0.114))), c, 0.45) \
                          * vec3(1.06, 1.0, 0.90) + 0.03, uFade)
  sC = FADE(sC); sM = FADE(sM); sY = FADE(sY); sK = FADE(sK);

  // 2. SEPARATE into CMYK ink amounts (with a little grey-component black gen).
  float ic = (1.0 - sC.r);
  float im = (1.0 - sM.g);
  float iy = (1.0 - sY.b);
  float ik = (1.0 - max(sK.r, max(sK.g, sK.b)));      // black from the darkest
  ik = ik * 0.65;                                     // GCR: don't oversaturate K
  // Master ink density (coverage slider) with a gentle contrast curve.
  ic = pow(clamp(ic, 0.0, 1.0), 1.15) * uInk;
  im = pow(clamp(im, 0.0, 1.0), 1.15) * uInk;
  iy = pow(clamp(iy, 0.0, 1.0), 1.15) * uInk;
  ik = pow(clamp(ik, 0.0, 1.0), 1.15) * uInk;

  // 3. HALFTONE each plate at the classic CMYK screen angles.
  float covC = plate(px, uHalfPitch, 105.0, ic);
  float covM = plate(px, uHalfPitch,  75.0, im);
  float covY = plate(px, uHalfPitch,  90.0, iy);
  float covK = plate(px, uHalfPitch,  45.0, ik);

  // 4. PRINT: subtractive ink transmittance stacked on warm paper stock.
  vec3 paper = vec3(0.94, 0.915, 0.855);
  vec3 t = vec3(1.0);
  t *= mix(vec3(1.0), vec3(0.12, 0.66, 0.86), covC);  // cyan
  t *= mix(vec3(1.0), vec3(0.92, 0.14, 0.55), covM);  // magenta
  t *= mix(vec3(1.0), vec3(0.98, 0.86, 0.10), covY);  // yellow
  t *= mix(vec3(1.0), vec3(0.10, 0.10, 0.11), covK);  // key/black
  vec3 col = paper * t;

  // 5. WEAVE: warp/weft thread grid. Alternate which thread rides on top per
  //    cell (over-under), crowns catch light, the gaps between threads sink.
  vec2 wp = px / max(uWeavePitch, 1.0);
  // Sway is a signed excursion around the still thread grid, so the depth is
  // simply its amplitude.
  wp += vec2(sin(uTime * 0.7), cos(uTime * 0.6)) * 0.15 * uAnim;
  vec2 wf = fract(wp);
  float warp = sin(wf.x * PI);          // vertical thread crown (varies in x)
  float weft = sin(wf.y * PI);          // horizontal thread crown (varies in y)
  float over = mod(floor(wp.x) + floor(wp.y), 2.0);   // checker: who's on top
  float top = mix(weft, warp, over);
  float bot = mix(warp, weft, over);
  float crown = top * 0.85 + bot * 0.15;              // top thread dominates
  float gap = smoothstep(0.0, 0.5, min(warp, weft));  // dark valley at crossings
  float shade = mix(0.66, 1.12, crown) * mix(0.82, 1.0, gap);
  col *= mix(1.0, shade, uWeave);
  // A whisper of thread-coloured tint so the cloth reads warm, not just shaded.
  col = mix(col, col * vec3(1.02, 0.99, 0.95), uWeave * 0.5);

  // 6. GRAIN: fine paper speckle, animated re-scatter when living.
  // A re-scatter has no amplitude to scale — a hash field is either this
  // frame's or another one's, and any non-zero offset gives a completely
  // different (not a milder) field. So the depth lands on how OFTEN the specks
  // are re-drawn, inside the floor: at uAnim 0 the frame index pins to 0, which
  // is the stable dust the still frame shows, and it climbs to the full 12
  // re-scatters per clock-second at 1.
  float frame = floor(uTime * 12.0 * uAnim);
  vec2 gp = floor(px / 1.3) + vec2(frame * 1.7, frame * 2.3);
  float g = hash21(gp) - 0.5;
  col += g * uGrain * 0.16;

  // 6b. VIGNETTE: sink the corners like an old print.
  vec2 d = (vUV - 0.5) * asp;
  float r = length(d);
  col *= 1.0 - uVignette * uCov * smoothstep(0.35, 1.05, r);

  // 7. COVERAGE: how much of the frame the print has been pulled over. The ink,
  //    weave and grain above already thin with Coverage; the remainder lands on
  //    the pixel's OWN source colour (never a shifted copy of it), so lowering
  //    Coverage lifts the print off the photo instead of ghosting one over it.
  col = mix(tone(texture(uSrc, vUV).rgb), col, uCov);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #49 — `1citd-91emiv-.js` (module `22754`, lines `6004-6334`)

Context: `,0,o,"rotation2",0,a]) },22754,e=> {   "use strict";   var t=e.i(88884),a=e.i(97219),o=e.i(24092),r=e.i(93344);   let i=`
```glsl
#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_rotation;

uniform vec4 u_colorBack;
uniform vec4 u_colorShadow;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_shadows;
uniform float u_angle;
uniform float u_stretch;
uniform float u_shape;
uniform float u_distortion;
uniform float u_highlights;
uniform float u_distortionShape;
uniform float u_shift;
uniform float u_blur;
uniform float u_edges;
uniform float u_marginLeft;
uniform float u_marginRight;
uniform float u_marginTop;
uniform float u_marginBottom;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_imageUV;

out vec4 fragColor;

${r.declarePI}
${r.rotation2}
${r.proceduralHash21}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, float softness) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);
  float left   = smoothstep(0., aax + softness, uv.x);
  float right  = 1. - smoothstep(1. - softness - aax, 1., uv.x);
  float bottom = smoothstep(0., aay + softness, uv.y);
  float top    = 1. - smoothstep(1. - softness - aay, 1., uv.y);
  return left * right * bottom * top;
}

const int MAX_RADIUS = 50;
vec4 samplePremultiplied(sampler2D tex, vec2 uv) {
  vec4 c = texture(tex, uv);
  c.rgb *= c.a;
  return c;
}
vec4 getBlur(sampler2D tex, vec2 uv, vec2 texelSize, vec2 dir, float sigma) {
  if (sigma <= .5) return texture(tex, uv);
  int radius = int(min(float(MAX_RADIUS), ceil(3.0 * sigma)));

  float twoSigma2 = 2.0 * sigma * sigma;
  float gaussianNorm = 1.0 / sqrt(TWO_PI * sigma * sigma);

  vec4 sum = samplePremultiplied(tex, uv) * gaussianNorm;
  float weightSum = gaussianNorm;

  for (int i = 1; i <= MAX_RADIUS; i++) {
    if (i > radius) break;

    float x = float(i);
    float w = exp(-(x * x) / twoSigma2) * gaussianNorm;

    vec2 offset = dir * texelSize * x;
    vec4 s1 = samplePremultiplied(tex, uv + offset);
    vec4 s2 = samplePremultiplied(tex, uv - offset);

    sum += (s1 + s2) * w;
    weightSum += 2.0 * w;
  }

  vec4 result = sum / weightSum;
  if (result.a > 0.) {
    result.rgb /= result.a;
  }

  return result;
}

vec2 rotateAspect(vec2 p, float a, float aspect) {
  p.x *= aspect;
  p = rotate(p, a);
  p.x /= aspect;
  return p;
}

float smoothFract(float x) {
  float f = fract(x);
  float w = fwidth(x);

  float edge = abs(f - 0.5) - 0.5;
  float band = smoothstep(-w, w, edge);

  return mix(f, 1.0 - f, band);
}

void main() {

  float patternRotation = -u_angle * PI / 180.;
  float patternSize = mix(200., 5., u_size);

  vec2 uv = v_imageUV;

  vec2 uvMask = gl_FragCoord.xy / u_resolution.xy;
  vec2 sw = vec2(.005);
  vec4 margins = vec4(u_marginLeft, u_marginTop, u_marginRight, u_marginBottom);
  float mask =
  smoothstep(margins[0], margins[0] + sw.x, uvMask.x + sw.x) *
  smoothstep(margins[2], margins[2] + sw.x, 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1], margins[1] + sw.y, uvMask.y + sw.y) *
  smoothstep(margins[3], margins[3] + sw.y, 1.0 - uvMask.y + sw.y);
  float maskOuter =
  smoothstep(margins[0] - sw.x, margins[0], uvMask.x + sw.x) *
  smoothstep(margins[2] - sw.x, margins[2], 1.0 - uvMask.x + sw.x) *
  smoothstep(margins[1] - sw.y, margins[1], uvMask.y + sw.y) *
  smoothstep(margins[3] - sw.y, margins[3], 1.0 - uvMask.y + sw.y);
  float maskStroke = maskOuter - mask;
  float maskInner =
  smoothstep(margins[0] - 2. * sw.x, margins[0], uvMask.x) *
  smoothstep(margins[2] - 2. * sw.x, margins[2], 1.0 - uvMask.x) *
  smoothstep(margins[1] - 2. * sw.y, margins[1], uvMask.y) *
  smoothstep(margins[3] - 2. * sw.y, margins[3], 1.0 - uvMask.y);
  float maskStrokeInner = maskInner - mask;

  uv -= .5;
  uv *= patternSize;
  uv = rotateAspect(uv, patternRotation, u_imageAspectRatio);

  float curve = 0.;
  float patternY = uv.y / u_imageAspectRatio;
  if (u_shape > 4.5) {
    // pattern
    curve = .5 + .5 * sin(.5 * PI * uv.x) * cos(.5 * PI * patternY);
  } else if (u_shape > 3.5) {
    // zigzag
    curve = 10. * abs(fract(.1 * patternY) - .5);
  } else if (u_shape > 2.5) {
    // wave
    curve = 4. * sin(.23 * patternY);
  } else if (u_shape > 1.5) {
    // lines irregular
    curve = .5 + .5 * sin(.5 * uv.x) * sin(1.7 * uv.x);
  } else {
    // lines
  }

  vec2 UvToFract = uv + curve;
  vec2 fractOrigUV = fract(uv);
  vec2 floorOrigUV = floor(uv);

  float x = smoothFract(UvToFract.x);
  float xNonSmooth = fract(UvToFract.x) + .0001;

  float highlightsWidth = 2. * max(.001, fwidth(UvToFract.x));
  highlightsWidth += 2. * maskStrokeInner;
  float highlights = smoothstep(0., highlightsWidth, xNonSmooth);
  highlights *= smoothstep(1., 1. - highlightsWidth, xNonSmooth);
  highlights = 1. - highlights;
  highlights *= u_highlights;
  highlights = clamp(highlights, 0., 1.);
  highlights *= mask;

  float shadows = pow(x, 1.3);
  float distortion = 0.;
  float fadeX = 1.;
  float frameFade = 0.;

  float aa = fwidth(xNonSmooth);
  aa = max(aa, fwidth(uv.x));
  aa = max(aa, fwidth(UvToFract.x));
  aa = max(aa, .0001);

  if (u_distortionShape == 1.) {
    distortion = -pow(1.5 * x, 3.);
    distortion += (.5 - u_shift);

    frameFade = pow(1.5 * x, 3.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
  } else if (u_distortionShape == 2.) {
    distortion = 2. * pow(x, 2.);
    distortion -= (.5 + u_shift);

    frameFade = pow(abs(x - .5), 4.);
    aa = max(.2, aa);
    aa += mix(.2, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion = mix(.5, distortion, fadeX);
    frameFade = mix(1., frameFade, .5 * fadeX);
  } else if (u_distortionShape == 3.) {
    distortion = pow(2. * (xNonSmooth - .5), 6.);
    distortion -= .25;
    distortion -= u_shift;

    frameFade = 1. - 2. * pow(abs(x - .4), 2.);
    aa = .15;
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    frameFade = mix(1., frameFade, fadeX);

  } else if (u_distortionShape == 4.) {
    x = xNonSmooth;
    distortion = sin((x + .25) * TWO_PI);
    shadows = .5 + .5 * asin(distortion) / (.5 * PI);
    distortion *= .5;
    distortion -= u_shift;
    frameFade = .5 + .5 * sin(x * TWO_PI);
  } else if (u_distortionShape == 5.) {
    distortion -= pow(abs(x), .2) * x;
    distortion += .33;
    distortion -= 3. * u_shift;
    distortion *= .33;

    frameFade = .3 * (smoothstep(.0, 1., x));
    shadows = pow(x, 2.5);

    aa = max(.1, aa);
    aa += mix(.1, 0., u_size);
    fadeX = smoothstep(0., aa, xNonSmooth) * smoothstep(1., 1. - aa, xNonSmooth);
    distortion *= fadeX;
  }

  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= (.8 / vec2(length(dudx), length(dudy)));
  grainUV += .5;
  float grain = valueNoise(grainUV);
  grain = smoothstep(.4, .7, grain);
  grain *= u_grainMixer;
  distortion = mix(distortion, 0., grain);

  shadows = min(shadows, 1.);
  shadows += maskStrokeInner;
  shadows *= mask;
  shadows = min(shadows, 1.);
  shadows *= pow(u_shadows, 2.);
  shadows = clamp(shadows, 0., 1.);

  distortion *= 3. * u_distortion;
  frameFade *= u_distortion;

  fractOrigUV.x += distortion;
  floorOrigUV = rotateAspect(floorOrigUV, -patternRotation, u_imageAspectRatio);
  fractOrigUV = rotateAspect(fractOrigUV, -patternRotation, u_imageAspectRatio);

  uv = (floorOrigUV + fractOrigUV) / patternSize;
  uv += pow(maskStroke, 4.);

  uv += vec2(.5);

  uv = mix(v_imageUV, uv, smoothstep(0., .7, mask));
  float blur = mix(0., 50., u_blur);
  blur = mix(0., blur, smoothstep(.5, 1., mask));

  float edgeDistortion = mix(.0, .04, u_edges);
  edgeDistortion += .06 * frameFade * u_edges;
  edgeDistortion *= mask;
  float frame = getUvFrame(uv, edgeDistortion);

  float stretch = 1. - smoothstep(0., .5, xNonSmooth) * smoothstep(1., 1. - .5, xNonSmooth);
  stretch = pow(stretch, 2.);
  stretch *= mask;
  stretch *= getUvFrame(uv, .1 + .05 * mask * frameFade);
  uv.y = mix(uv.y, .5, u_stretch * stretch);

  vec4 image = getBlur(u_image, uv, 1. / u_resolution / u_pixelRatio, vec2(0., 1.), blur);
  image.rgb *= image.a;
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;
  vec4 highlightColor = u_colorHighlight;
  highlightColor.rgb *= highlightColor.a;
  vec4 shadowColor = u_colorShadow;

  vec3 color = highlightColor.rgb * highlights;
  float opacity = highlightColor.a * highlights;

  shadows = mix(shadows * shadowColor.a, 0., highlights);
  color = mix(color, shadowColor.rgb * shadowColor.a, .5 * shadows);
  color += .5 * pow(shadows, .5) * shadowColor.rgb;
  opacity += shadows;
  color = clamp(color, vec3(0.), vec3(1.));
  opacity = clamp(opacity, 0., 1.);

  color += image.rgb * (1. - opacity) * frame;
  opacity += image.a * (1. - opacity) * frame;

  color += backColor.rgb * (1. - opacity);
  opacity += backColor.a * (1. - opacity);

  float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
  grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  grainOverlayStrength *= mask;
  color = mix(color, grainOverlayColor, .35 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
```

#### Shader #50 — `1citd-91emiv-.js` (module `1353`, lines `6466-6740`)

Context: `}],22754) },1353,e=> {   "use strict";   var t=e.i(88884),a=e.i(65443),o=e.i(97219),r=e.i(24092),i=e.i(93344);   let n=`
```glsl
#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorC;
uniform vec4 u_colorM;
uniform vec4 u_colorY;
uniform vec4 u_colorK;
uniform float u_size;
uniform float u_minDot;
uniform float u_contrast;
uniform float u_grainSize;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_gridNoise;
uniform float u_softness;
uniform float u_floodC;
uniform float u_floodM;
uniform float u_floodY;
uniform float u_floodK;
uniform float u_gainC;
uniform float u_gainM;
uniform float u_gainY;
uniform float u_gainK;
uniform float u_type;
uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

const float shiftC = -.5;
const float shiftM = -.25;
const float shiftY = .2;
const float shiftK = 0.;

// Precomputed sin/cos for rotation angles (15\xb0, 75\xb0, 0\xb0, 45\xb0)
const float cosC = 0.9659258;  const float sinC = 0.2588190;   // 15\xb0
const float cosM = 0.2588190;  const float sinM = 0.9659258;   // 75\xb0
const float cosY = 1.0;        const float sinY = 0.0;         // 0\xb0
const float cosK = 0.7071068;  const float sinK = 0.7071068;   // 45\xb0

${i.declarePI}

vec2 randomRG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).rg;
}
vec3 hash23(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.3183099, 0.3678794, 0.3141592)) + 0.1;
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3(p3.x * p3.y, p3.y * p3.z, p3.z * p3.x));
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

vec3 valueNoise3(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec3 a = hash23(i);
  vec3 b = hash23(i + vec2(1.0, 0.0));
  vec3 c = hash23(i + vec2(0.0, 1.0));
  vec3 d = hash23(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec3 x1 = mix(a, b, u.x);
  vec3 x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, vec2 pad) {
  float left   = smoothstep(-pad.x, 0., uv.x);
  float right  = smoothstep(1. + pad.x, 1., uv.x);
  float bottom = smoothstep(-pad.y, 0., uv.y);
  float top    = smoothstep(1. + pad.y, 1., uv.y);

  return left * right * bottom * top;
}

vec4 RGBAtoCMYK(vec4 rgba) {
  float k = 1. - max(max(rgba.r, rgba.g), rgba.b);
  float denom = 1. - k;
  vec3 cmy = vec3(0.);
  if (denom > 1e-5) {
    cmy = (1. - rgba.rgb - vec3(k)) / denom;
  }
  return vec4(cmy, k) * rgba.a;
}

vec3 applyContrast(vec3 rgb) {
  return clamp((rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
}

// Single-component CMYK extractors with contrast built-in, alpha-aware
float getCyan(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.r) / maxRGB : 0.) * rgba.a;
}
float getMagenta(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.g) / maxRGB : 0.) * rgba.a;
}
float getYellow(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.b) / maxRGB : 0.) * rgba.a;
}
float getBlack(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  return (1. - max(max(c.r, c.g), c.b)) * rgba.a;
}

vec2 cellCenterPos(vec2 uv, vec2 cellOffset, float channelIdx) {
  vec2 cellCenter = floor(uv) + .5 + cellOffset;
  return cellCenter + (randomRG(cellCenter + channelIdx * 50.) - .5) * u_gridNoise;
}

vec2 gridToImageUV(vec2 cellCenter, float cosA, float sinA, float shift, vec2 pad) {
  vec2 uvGrid = mat2(cosA, -sinA, sinA, cosA) * (cellCenter - shift);
  return uvGrid * pad + 0.5;
}

void colorMask(vec2 pos, vec2 cellCenter, float rad, float transparency, float grain, float channelAddon, float channelgain, float generalComp, bool isJoined, inout float outMask) {
  float dist = length(pos - cellCenter);

  float radius = rad;
  radius *= (1. + generalComp);
  radius += (.15 + channelgain * radius);
  radius = max(0., radius);
  radius = mix(0., radius, transparency);
  radius += channelAddon;
  radius *= (1. - grain);

  float mask = 1. - sst(0., radius, dist);
  if (isJoined) {
    // ink or sharp (joined)
    mask = pow(mask, 1.2);
  } else {
    // dots (separate)
    mask = sst(.5 - .5 * u_softness, .51 + .49 * u_softness, mask);
  }

  mask *= mix(1., mix(.5, 1., 1.5 * radius), u_softness);
  outMask += mask;
}

vec3 applyInk(vec3 paper, vec3 inkColor, float cov) {
  vec3 inkEffect = mix(vec3(1.0), inkColor, clamp(cov, 0.0, 1.0));
  return paper * inkEffect;
}

void main() {
  vec2 uv = v_imageUV;

  float cellsPerSide = mix(400.0, 7.0, pow(u_size, 0.7));
  float cellSizeY = 1.0 / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1.0 / u_imageAspectRatio, 1.0);
  vec2 uvGrid = (uv - .5) / pad;
  float insideImageBox = getUvFrame(uv, pad);

  float generalComp = .1 * u_softness + .1 * u_gridNoise + .1 * (1. - step(0.5, u_type)) * (1.5 - u_softness);

  vec2 uvC = mat2(cosC, sinC, -sinC, cosC) * uvGrid + shiftC;
  vec2 uvM = mat2(cosM, sinM, -sinM, cosM) * uvGrid + shiftM;
  vec2 uvY = mat2(cosY, sinY, -sinY, cosY) * uvGrid + shiftY;
  vec2 uvK = mat2(cosK, sinK, -sinK, cosK) * uvGrid + shiftK;

  vec2 grainSize = mix(2000., 200., u_grainSize) * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = (v_imageUV - .5) * grainSize + .5;
  vec3 noiseValues = valueNoise3(grainUV);
  float grain = sst(.55, 1., noiseValues.r);
  grain *= u_grainMixer;

  vec4 outMask = vec4(0.);
  bool isJoined = u_type > 0.5;

  if (u_type < 1.5) {
    // dots or ink: per-cell color sampling
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        vec2 cellCenterC = cellCenterPos(uvC, cellOffset, 0.);
        vec4 texC = texture(u_image, gridToImageUV(cellCenterC, cosC, sinC, shiftC, pad));
        colorMask(uvC, cellCenterC, getCyan(texC), insideImageBox * texC.a, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);

        vec2 cellCenterM = cellCenterPos(uvM, cellOffset, 1.);
        vec4 texM = texture(u_image, gridToImageUV(cellCenterM, cosM, sinM, shiftM, pad));
        colorMask(uvM, cellCenterM, getMagenta(texM), insideImageBox * texM.a, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);

        vec2 cellCenterY = cellCenterPos(uvY, cellOffset, 2.);
        vec4 texY = texture(u_image, gridToImageUV(cellCenterY, cosY, sinY, shiftY, pad));
        colorMask(uvY, cellCenterY, getYellow(texY), insideImageBox * texY.a, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);

        vec2 cellCenterK = cellCenterPos(uvK, cellOffset, 3.);
        vec4 texK = texture(u_image, gridToImageUV(cellCenterK, cosK, sinK, shiftK, pad));
        colorMask(uvK, cellCenterK, getBlack(texK), insideImageBox * texK.a, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  } else {
    // sharp: direct px color sampling
    vec4 tex = texture(u_image, uv);
    tex.rgb = applyContrast(tex.rgb);
    insideImageBox *= tex.a;
    vec4 cmykOriginal = RGBAtoCMYK(tex);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        colorMask(uvC, cellCenterPos(uvC, cellOffset, 0.), cmykOriginal.x, insideImageBox, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);
        colorMask(uvM, cellCenterPos(uvM, cellOffset, 1.), cmykOriginal.y, insideImageBox, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);
        colorMask(uvY, cellCenterPos(uvY, cellOffset, 2.), cmykOriginal.z, insideImageBox, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);
        colorMask(uvK, cellCenterPos(uvK, cellOffset, 3.), cmykOriginal.w, insideImageBox, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  }

  float shape;

  float C = outMask[0];
  float M = outMask[1];
  float Y = outMask[2];
  float K = outMask[3];

  if (isJoined) {
    // ink or sharp: apply threshold for joined dots
    float th = .5;
    float sLeft = th * u_softness;
    float sRight = (1. - th) * u_softness + .01;
    C = smoothstep(th - sLeft - fwidth(C), th + sRight, C);
    M = smoothstep(th - sLeft - fwidth(M), th + sRight, M);
    Y = smoothstep(th - sLeft - fwidth(Y), th + sRight, Y);
    K = smoothstep(th - sLeft - fwidth(K), th + sRight, K);
  }

  C *= u_colorC.a;
  M *= u_colorM.a;
  Y *= u_colorY.a;
  K *= u_colorK.a;

  vec3 ink = vec3(1.);
  ink = applyInk(ink, u_colorK.rgb, K);
  ink = applyInk(ink, u_colorC.rgb, C);
  ink = applyInk(ink, u_colorM.rgb, M);
  ink = applyInk(ink, u_colorY.rgb, Y);

  shape = clamp(max(max(C, M), max(Y, K)), 0., 1.);

  vec3 color = u_colorBack.rgb * u_colorBack.a;

  float opacity = u_colorBack.a;
  color = mix(color, ink, shape);
  opacity += shape;
  opacity = clamp(opacity, 0., 1.);

  float grainOverlay = mix(noiseValues.g, noiseValues.b, .5);
  grainOverlay = pow(grainOverlay, 1.3);

  float grainOverlayV = grainOverlay * 2. - 1.;
  vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
  float grainOverlayStrength = u_grainOverlay * abs(grainOverlayV);
  grainOverlayStrength = pow(grainOverlayStrength, .8);
  color = mix(color, grainOverlayColor, .5 * grainOverlayStrength);

  opacity += .5 * grainOverlayStrength;
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
```

#### Shader #51 — `1w_w6bk2u9ijc.js` (module `39190,41785,79665`, lines `14-336`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,i=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uTime;
uniform float uAnim;         // ANIMATION DEPTH 0..1 (Animation Intensity) — the
                             // amplitude of every living-print motion below
uniform float uReveal;       // 0..1 ink-wipe reveal front (1 = fully printed)
uniform sampler2D uLetter;   // r = brushed-ink coverage, g = bloom field
uniform float uLetterAlpha;  // 0..1 letter opacity (brush-in → melt fade)
uniform float uLetterDraw;   // 0..1 top→bottom brush-laid progress

uniform vec3  uPalette[8];   // pigments, pre-sorted dark → light
uniform int   uPalCount;     // pigments in use (<= 8)
uniform float uColorSteps;   // posterize bands (2..12)
uniform float uInk;          // 0..1 ink line opacity master
uniform float uEdge;         // 0..1 edge tap spread (thickness)
uniform float uGradient;     // 0..1 bokashi strength
uniform float uPaperAmt;     // 0..1 paper grain amount
uniform float uHalftone;     // 0..1 ink-dot screen amount
uniform float uBleed;        // 0..1 ink bleed blur
uniform float uOffset;       // registration offset, px
uniform float uTexScale;     // paper/dot feature scale multiplier

uniform float uContrast;     // global tone contrast factor
uniform float uBright;       // global brightness, -1..1
uniform float uInvert;       // 0/1
${a.COV_GLSL}

const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const float TAU = 6.28318530718;

// ── tone: shared brightness/contrast/invert pipeline ──
vec3 toneSrc(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}

// ── procedural noise (value-noise fbm) for paper + dither ──
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; }
  return v;
}

// ── STAGE: quantize luma into flat tonal bands ──
float quantizeLuma(float l) {
  float steps = max(2.0, uColorSteps);
  return floor(l * steps + 0.5) / steps;
}

// ── STAGE: palette map — nearest pigment in luma+chroma space ──
// Matching on luma (dominant, x3 weight) keeps the tonal ramp faithful while
// chroma steers hue so sky-blue and mountain-orange land on different pigments.
vec3 mapPalette(vec3 c, out int idx) {
  float l = dot(c, LUMA);
  vec2 chroma = c.rb - l;                 // cheap hue signature
  float best = 1e9; idx = 0; vec3 out0 = uPalette[0];
  for (int i = 0; i < 8; i++) {
    if (i >= uPalCount) break;
    vec3 p = uPalette[i];
    float pl = dot(p, LUMA);
    vec2 pc = p.rb - pl;
    float d = 3.0 * (l - pl) * (l - pl) + dot(chroma - pc, chroma - pc);
    if (d < best) { best = d; idx = i; out0 = p; }
  }
  return out0;
}

// pigment at an integer index, clamped
vec3 pigment(int i) {
  i = clamp(i, 0, uPalCount - 1);
  for (int k = 0; k < 8; k++) if (k == i) return uPalette[k];
  return uPalette[0];
}

// ── STAGE: one printed plate — tone → bokashi → quantize → pigment.
// Run once per plate so Print Offset shifts the FINISHED pigment field. Shifting
// the raw source channels (the old path) did nothing visible: the palette match
// downstream snapped the shifted channels straight back onto the same pigment,
// so the misregistration was quantized away before it could be seen.
vec3 plate(vec2 uv, float gBoost, out float lqOut) {
  vec3 s = toneSrc(uv);
  float l = dot(s, LUMA);
  float grad = (uv.y - 0.5) * uGradient * gBoost;   // bokashi, + at bottom
  float lg = clamp(l + grad, 0.0, 1.0);
  float lq = quantizeLuma(lg);
  lqOut = lq;
  vec3 toned = s * (lq / max(l, 0.02));             // re-tint toward banded luma
  int idx;
  vec3 p = mapPalette(toned, idx);
  // Soft bokashi seam: blend toward the neighbouring lighter/darker pigment by
  // the sub-band remainder so field boundaries feather like wiped ink, not a
  // hard posterized step.
  float bandF = fract(lg * max(2.0, uColorSteps));
  int nIdx = (grad + (l - lq)) > 0.0 ? idx + 1 : idx - 1;
  return mix(p, pigment(nIdx), smoothstep(0.35, 0.65, bandF) * uGradient * 0.85);
}

// Sobel gradient magnitude at an arbitrary tap spacing.
float sobelMag(vec2 uv, vec2 e) {
  float tl = dot(toneSrc(uv + vec2(-e.x,  e.y)), LUMA);
  float tc = dot(toneSrc(uv + vec2( 0.0,  e.y)), LUMA);
  float tr = dot(toneSrc(uv + vec2( e.x,  e.y)), LUMA);
  float ml = dot(toneSrc(uv + vec2(-e.x,  0.0)), LUMA);
  float mr = dot(toneSrc(uv + vec2( e.x,  0.0)), LUMA);
  float bl = dot(toneSrc(uv + vec2(-e.x, -e.y)), LUMA);
  float bc = dot(toneSrc(uv + vec2( 0.0, -e.y)), LUMA);
  float br = dot(toneSrc(uv + vec2( e.x, -e.y)), LUMA);
  float gx = (tr + 2.0 * mr + br) - (tl + 2.0 * ml + bl);
  float gy = (tl + 2.0 * tc + tr) - (bl + 2.0 * bc + br);
  return length(vec2(gx, gy));
}

void main() {
  vec2 uv = vUV;
  vec2 px = 1.0 / uRes;

  // ── LIVING-PRINT ANIMATION (uAnim) ───────────────────────────────────────
  // The block being pressed to paper. A soft "brayer" (inking roller) rolls
  // top→bottom on a slow seamless loop; where it presses, ink deepens, the line
  // bleeds wider and the pigment blooms wet, then the paper relaxes as it passes.
  // Two slower motions ride under it: a plate ORBIT (registration halo drifts on
  // a lissajous) and a re-ink BREATH (the whole plate darkens a hair on the
  // beat). Every term is SCALED by uAnim, so the slider is a depth and not a
  // switch: at 0 the roller, the orbit and the current all collapse to nothing
  // and the static print is untouched; at 1 they run at full throw.
  float roll = 0.0, breath = 0.0;
  vec2 drift = vec2(0.0);
  vec2 flow = vec2(0.0);
  if (uAnim > 0.0) {
    float t = uTime;
    float rollY = fract(t * 0.18);              // roller position, ~8s loop
    float dY = uv.y - rollY; dY -= round(dY);   // wrap so it re-enters at top
    roll   = exp(-(dY * dY) / (0.14 * 0.14)) * uAnim;  // 1 under roller → 0 away
    breath = sin(t * 0.9) * 0.5 + 0.5;           // re-ink pulse, 0..1
    drift  = vec2(sin(t * 0.6), cos(t * 0.47)) * 0.4 * uAnim;  // plate orbit
    // LIVING PIGMENT: a slow low-frequency current sways the sampled image so
    // the flat colour fields and carved lines gently undulate — the print
    // breathes like water/flowers in the wind instead of sitting frozen. Warps
    // only the image sample (below), never the paper grain, so the sheet stays
    // put while the ink flows on it.
    flow = vec2(
      sin(uv.y * 7.0 + t * 0.9) + 0.6 * sin(uv.x * 4.3 - t * 0.7),
      cos(uv.x * 6.0 - t * 0.8) + 0.6 * sin(uv.y * 3.5 + t * 0.6)
    ) * 0.006 * uAnim;
  }
  vec2 wuv = uv + flow;

  // Registration mis-alignment (Stage: print offset). Each conceptual plate is
  // pulled a sub-pixel in a different direction; we bake it into the sample UV
  // per pseudo-channel so pigment edges show a faint 3-plate halo, never glitch.
  // The orbit drifts the halo; the roller momentarily splits the plates wider.
  float off = uOffset * 7.0;                 // px, 0 = perfect registration
  vec2 wob = drift + vec2(roll * 0.7, 0.0);  // roller kick + plate orbit
  vec2 offR = vec2(-off - wob.x,  off * 0.3 + wob.y) * px;
  vec2 offB = vec2( off + wob.x, -off * 0.3 - wob.y) * px;

  // STAGE: bokashi — the hand-wiped vertical pigment fade, applied inside
  // plate() pre-quantize so it moves pixels between bands.
  // BOKASHI BRUSH: where the sweeping stroke passes, the fade is refreshed —
  // deepen the gradient in the brush band, broken up by horizontal bristle
  // streaks so it reads as a brush wiping pigment, not a bar. The base gradient
  // is always present, so the atmospheric fade never vanishes; the brush just
  // makes it flow/undulate down the print as if being re-wiped.
  float gBoost = 1.0;
  if (uAnim > 0.0) {
    float bristle = vnoise(vec2(uv.x * 34.0, fract(uTime * 0.18) * 6.0)) - 0.5;
    gBoost += roll * (0.4 + 0.55 * bristle);
  }

  // STAGE: three pigment plates, each pulled a little off register. Every plate
  // is quantized and palette-matched on its own, then one channel is taken from
  // each — so Print Offset produces a real pigment halo that survives the
  // posterize. At offset 0 all three are identical and the field is clean.
  float lqR, lqG, lqB;
  vec3 plR = plate(wuv + offR, gBoost, lqR);
  vec3 plG = plate(wuv,        gBoost, lqG);
  vec3 plB = plate(wuv + offB, gBoost, lqB);
  vec3 pig = vec3(plR.r, plG.g, plB.b);
  float lq = lqG;

  // STAGE: carved ink outline (Sobel on luma), DUAL SCALE.
  //
  // A Sobel is a differentiator: widening its tap spacing widens the kernel, so
  // past ~2px it stops resolving the edge at all. Driving the spacing from Edge
  // Thickness / Ink Bleed therefore ran the sliders BACKWARDS — turning either
  // one up smeared the outlines away instead of fattening them.
  //
  // So: a fine pass at a fixed 1px keeps the crisp carved core no matter what,
  // and a wide pass adds a halo around it whose radius grows with Thickness /
  // Bleed. max() unions them, which dilates the line — the actual thickening.
  float bleedAmt = clamp(uBleed + roll * 0.5, 0.0, 1.0);   // roller wicks wider
  // Outline Strength drives the carve threshold as well as the opacity: low =
  // only the hardest contours survive, 100% = fine detail is cut too and the
  // line lands at full ink. Threshold ramp is what makes the slider read.
  float e0 = mix(0.34, 0.07, uInk);
  float e1 = mix(0.72, 0.30, uInk);
  float inkCore = smoothstep(e0, e1, sobelMag(wuv, px));
  float spread = 1.0 + uEdge * 5.0 + bleedAmt * 3.0;
  // Bleed also softens the halo's ramp so the wick fades out instead of ending
  // on a hard rim; Thickness alone keeps it solid.
  float haloMag = sobelMag(wuv, px * spread);
  float halo = smoothstep(e0 * (1.0 - 0.45 * bleedAmt), e1 * (1.0 + 0.4 * bleedAmt), haloMag);
  halo *= mix(0.5, 1.0, max(uEdge, bleedAmt * 0.7));
  float ink = max(inkCore, halo);
  ink *= min(1.0, uInk * 2.2) * (1.0 + roll * 0.35);   // deeper under roller

  // STAGE: ink-dot screen (traditional print texture, not comic dots). A soft
  // rotated dot grid whose coverage rises with darkness, so dots only gather in
  // the shadows and mid-tones and dissolve in the highlights.
  float dotScale = mix(340.0, 45.0, clamp(uTexScale, 0.0, 1.0));
  vec2 rp = mat2(0.87, 0.5, -0.5, 0.87) * (uv * uRes / uRes.y) * dotScale;
  float cell = length(fract(rp) - 0.5);
  float darkness = 1.0 - lq;
  float dotR = mix(0.02, 0.62, clamp(darkness * 1.15, 0.0, 1.0));
  float dotCov = smoothstep(dotR + 0.06, dotR - 0.02, cell);
  float dots = dotCov * uHalftone * (0.35 + 0.65 * darkness);

  // STAGE: paper — layered fibre grain plate. Fine grain + a stretched fibre
  // band; multiplied in so it darkens like absorbed light, never as dirt.
  // ts is a FREQUENCY multiplier, so Grain Size must drive it DOWNWARD — the old
  // ramp went up, which made the paper fibre get finer while the dot screen on
  // the same slider got coarser. The two halves of "Grain Size" now agree.
  float ts = mix(7.0, 0.8, clamp(uTexScale, 0.0, 1.0));
  vec2 pcoord = uv * uRes / 320.0 * ts;
  float grain = fbm(pcoord * 6.0);
  float fibre = fbm(vec2(pcoord.x * 0.4, pcoord.y * 9.0));
  float paperN = mix(1.0, (0.60 + 0.62 * grain) * (0.86 + 0.28 * fibre), uPaperAmt);

  // ── composite ──
  // Wet bloom under the roller, biased to inked areas so paper highlights stay
  // clean and only the pigment/shadow fields read as freshly, deeply pressed.
  float wet = roll * (0.25 + 0.75 * darkness);
  vec3 inkCol = uPalette[0];                       // darkest pigment = ink

  // COVERAGE = how much of the frame is printed. In/out gate on the pixel (see
  // coverage.ts): inside the print, outside the untouched source photo.
  //
  // Staged (covStages): the CARVED OUTLINE and the DOT SCREEN are the marks and
  // are pulled first, straight onto the photo; the PIGMENT-ON-PAPER sheet is the
  // substrate and only fills in behind them over the back half of the slider.
  // One gate for both laid down flat pigment across the whole covered region
  // before any line was legible — the background arriving ahead of the print.
  vec3 photo = toneSrc(vUV);
  float pLum = dot(photo, LUMA);
  float gMark = srcCovGate(vUV, pLum);
  float gSub = uCovSub;

  vec3 sheet = pig * paperN;                        // pigment on paper
  sheet *= 1.0 - wet * 0.18;                         // fresh ink presses deeper
  vec3 col = mix(photo, sheet, gSub);
  col = mix(col, inkCol, clamp(dots, 0.0, 1.0) * gMark);  // dot screen in shadows
  col = mix(col, inkCol, clamp(ink, 0.0, 1.0) * gMark);   // carved outline on top
  col *= mix(1.0, 0.988 + 0.012 * breath, uAnim);   // re-ink breath (subtle)

  // ── CALLIGRAPHY → PRINT ──
  // uLetter.r = crisp brushed-ink coverage (dry-brush kasure + wet bleed baked in
  // on the CPU); uLetter.g = a soft bloom field radiating out from the strokes.
  // The character is brushed onto blank washi first; then the woodblock print
  // BLOOMS OUTWARD FROM THE CENTRE at a steady pace (reveal ordered by distance
  // from the middle, nudged in near the strokes so the image still reads as born
  // from the character), and the letter fades as it does.
  // Static (uReveal=1, no letter) skips it all.
  if (uReveal < 0.999 || uLetterAlpha > 0.001) {
    vec2 lt = texture(uLetter, uv).rg;
    float ink = lt.r;
    float bloom = lt.g;

    // Aged washi (no image yet) — a substrate too, so it rides the same stage
    // as the sheet and never blanks out photo the print hasn't reached.
    vec3 base = mix(photo, vec3(0.90, 0.86, 0.76) * paperN, gSub);
    // Print grows as ONE circle out of the centre. field = distance from the
    // middle normalised so 0 = centre and 1 = far corner; a linearly rising
    // uReveal therefore sweeps the wet front outward at a constant speed.
    //
    // (The old field was 1-bloom, and bloom is a small-radius blur of the glyph:
    // outside that radius it is flat 0, so most of the frame sat on one plateau
    // value and flipped in a single instant — the print appeared slowly, then
    // burst in from the sides. A real distance field has no plateau.)
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 rv = (uv - 0.5) * vec2(aspect, 1.0);
    float field = length(rv) / max(length(vec2(aspect, 1.0)) * 0.5, 1e-4);
    field -= bloom * 0.22;                        // ink pulls the front in early
    field += (fbm(uv * 2.6) - 0.5) * 0.10;        // wet edge wanders, not a disc
    field = clamp(field, 0.0, 1.0);

    // Wide feather = soft wet front. uReveal is rescaled over [-fw, 1+fw] so the
    // sheet is genuinely empty at 0 and genuinely full at 1: no leftover band
    // snapping shut at the end of the sweep.
    const float fw = 0.20;
    float front = uReveal * (1.0 + 2.0 * fw) - fw;
    float wmask = smoothstep(field - fw, field + fw, front);
    col = mix(base, col, wmask);

    // Brushed letter on top: laid top→bottom, fades out as the print blooms.
    float lit = smoothstep((1.0 - uLetterDraw) - 0.05, (1.0 - uLetterDraw) + 0.05, uv.y);
    float lm = clamp(ink * lit * uLetterAlpha, 0.0, 1.0);
    vec3 sumi = vec3(0.08, 0.075, 0.08);
    sumi = mix(sumi, vec3(0.20, 0.19, 0.20), (1.0 - ink) * ink * 3.0); // wet rim sheen
    col = mix(col, sumi, lm * gMark);   // brushed ink is a mark
  }

  outColor = vec4(col, 1.0);
}
```

#### Shader #52 — `1w_w6bk2u9ijc.js` (module `39190,41785,79665`, lines `453-601`)

Context: `ation=0) in vec2 aPos; out vec2 vUV; void main() {   vUV = aPos * 0.5 + 0.5;   gl_Position = vec4(aPos, 0.0, 1.0); }`,P=`
```glsl
#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;

uniform sampler2D uSrc;
uniform vec2  uRes;
uniform float uFlow;       // 0..1 domain-warp strength
uniform float uViscosity;  // noise scale (world frequency of the flow)
uniform float uDrip;       // 0..1 downward gravity bias
uniform float uSheen;      // 0..1 specular intensity
uniform float uRelief;     // 0..1 relief depth from tone gradient
uniform float uHeat;       // 0..1 ember rim glow
uniform float uGrain;      // 0..1 foundry grain
uniform float uGamma;      // tone gamma (from moltenContrast)
uniform float uCov;        // 0..1 master Coverage: how much metal has been poured
uniform float uLight;      // light angle, radians
uniform float uTime;       // animation phase, 0 when still
uniform vec3  uPalA;       // ramp: shadow
uniform vec3  uPalB;       // ramp: ember
uniform vec3  uPalC;       // ramp: metal
uniform vec3  uPalD;       // ramp: specular tip
uniform float uContrast;   // global tone pipeline contrast factor
uniform float uBright;     // global brightness, -1..1
uniform float uInvert;     // 0/1

const vec3  LUMA = vec3(0.299, 0.587, 0.114);

// Tone pipeline (same order as the other replacement engines), then invert.
vec3 srcAt(vec2 uv) {
  vec3 c = texture(uSrc, clamp(uv, 0.0, 1.0)).rgb;
  c = (c - 0.501961) * uContrast + 0.501961 + uBright;
  c = clamp(c, 0.0, 1.0);
  if (uInvert > 0.5) c = 1.0 - c;
  return c;
}
float lumAt(vec2 uv) { return dot(srcAt(uv), LUMA); }

// ---- value-noise fbm --------------------------------------------------------
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * vnoise(p);
    p = p * 2.02 + vec2(37.1, 17.7);
    a *= 0.5;
  }
  return s;
}

// Domain-warp the sample coordinate: two nested fbm layers drag the picture into
// churning liquid ribbons, plus a downward gravity drip. Aspect-corrected so the
// flow is round, not stretched, on non-square frames.
vec2 warpUV(vec2 uv) {
  vec2 asp = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = uv * asp * uViscosity;
  float t = uTime;

  vec2 q = vec2(fbm(p + t * 0.10),
                fbm(p + vec2(5.2, 1.3) + t * 0.12));
  vec2 r = vec2(fbm(p + 3.5 * q + vec2(1.7, 9.2) - t * 0.14),
                fbm(p + 3.5 * q + vec2(8.3, 2.8) + t * 0.11));

  vec2 flow = (r - 0.5);
  flow.y -= uDrip * (r.x * 0.6 + 0.2);   // pour downward (vUV.y up → subtract)
  return uv + (flow / asp) * (uFlow * 0.5);
}

// 4-stop metal gradient: shadow → ember → metal → specular tip.
vec3 metalRamp(float t) {
  t = clamp(t, 0.0, 1.0);
  if (t < 0.40) return mix(uPalA, uPalB, t / 0.40);
  if (t < 0.75) return mix(uPalB, uPalC, (t - 0.40) / 0.35);
  return mix(uPalC, uPalD, (t - 0.75) / 0.25);
}

void main() {
  vec2 uv = vUV;

  // 1. Liquefy: warp the coordinate, sample the dragged tone.
  vec2 wuv = warpUV(uv);
  float lum   = lumAt(wuv);
  float toneG = pow(clamp(lum, 0.0, 1.0), uGamma);

  // 2. Relief normal from the screen-space gradient of the warped tone — every
  //    liquid ridge gets a real slope (neighbours warp themselves, so dFdx of
  //    toneG is the gradient of the flowing surface for free).
  float relief = mix(0.4, 3.0, uRelief);
  vec3 N = normalize(vec3(-dFdx(toneG) * uRes.x, -dFdy(toneG) * uRes.y, 900.0 / relief));

  // 3. Lighting: moving Blinn glint + broad diagonal sheen sweep.
  vec3 L = normalize(vec3(cos(uLight), sin(uLight), 0.75));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float ndl  = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, H), 0.0), mix(8.0, 90.0, uSheen));

  vec2  ldir  = vec2(cos(uLight), sin(uLight));
  float proj  = dot(uv - 0.5, ldir);
  float sweep = 0.5 + 0.5 * sin(proj * 3.2 + uTime * 0.6);
  float macro = sweep * sweep;

  // 4. Position on the metal ramp: warped brightness, lifted by the diffuse
  //    bevel term and the sweeping sheen.
  float metalT = clamp(toneG * 0.82 + ndl * 0.14 * uRelief + macro * 0.16 * uSheen, 0.0, 1.0);
  vec3 col = metalRamp(metalT);

  // Specular glints — tinted toward the hot tip, strongest on the sweep peaks.
  vec3 specCol = mix(vec3(1.0), uPalD, 0.35);
  col += specCol * spec * (0.55 + 0.45 * macro) * (0.35 + 0.9 * uSheen);

  // 5. Ember rim from the UN-warped source edge — glowing silhouette.
  float ls = lumAt(uv);
  float edge = length(vec2(dFdx(ls), dFdy(ls))) * (uRes.x + uRes.y) * 0.5;
  float rim = clamp(edge * 0.08, 0.0, 1.0);
  rim = pow(rim, 0.7);
  vec3 ember = mix(uPalB, uPalD, 0.35) * 1.6;
  col += ember * rim * uHeat * (0.5 + 0.5 * toneG);

  // Anisotropic brushed streak along the flow — micro metal grain.
  float streak = 0.5 + 0.5 * sin((wuv.x + wuv.y) * uRes.y * 0.09 + (wuv.y - uv.y) * 40.0);
  col *= (1.0 - 0.05 * uSheen) + 0.05 * uSheen * streak;

  // 6. Foundry grain — per-pixel hash, animated, heavier where the metal is lit.
  float g = hash(gl_FragCoord.xy + floor(uTime * 24.0) * 71.7);
  float grainAmt = uGrain * (0.35 + 0.65 * toneG);
  col *= 1.0 + (g - 0.5) * grainAmt * 0.9;

  // 7. COVERAGE: the flow, drip, heat and grain above already wind down with it;
  //    this lands what is left of the metal ramp on the pixel's OWN source colour.
  //    The warp collapses at the same rate, so the two are the same pixel — the
  //    metal lifts off the photo, it never ghosts a displaced copy over it.
  col = mix(srcAt(uv), col, uCov);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #53 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `384-391`)

Context: `t/static/media/sketchPlanWorker.1g5_qvx28vuu0.ts") },26636,23479,73423,e=> {   "use strict";   var t=e.i(9729);   let l=`
```glsl
#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
```

#### Shader #54 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `391-477`)

Context: `es in vec2 a_pos; out vec2 v_uv; void main() {   v_uv = a_pos * 0.5 + 0.5;   gl_Position = vec4(a_pos, 0.0, 1.0); } `,a=`
```glsl
#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

// --- Common uniforms (every mode gets these) ---
uniform float u_time;
uniform vec2  u_resolution;
uniform int   u_blobCount;
uniform vec3  u_colors[8];
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;
uniform float u_grain;

// --- Noise: 2D Simplex (Ashima Arts) ---
vec3 _mod289_3(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec2 _mod289_2(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec3 _permute(vec3 x){ return _mod289_3(((x*34.0)+1.0)*x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = _mod289_2(i);
  vec3 p = _permute(_permute( i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// FBM (fractional Brownian motion) — sums octaves of simplex noise.
float fbm(vec2 p, int octaves, float lacunarity, float gain) {
  float v = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    v += amp * snoise(p);
    p *= lacunarity;
    amp *= gain;
  }
  return v;
}

// Sample a color from the active palette by a 0..1 scalar t.
// Maps t across u_blobCount entries with smooth interpolation.
vec3 paletteAt(float t) {
  t = clamp(t, 0.0, 1.0);
  float n = float(max(u_blobCount - 1, 1));
  float ft = t * n;
  int i0 = int(floor(ft));
  int i1 = int(min(float(u_blobCount - 1), float(i0 + 1)));
  float f = ft - float(i0);
  vec3 c0 = u_colors[i0];
  vec3 c1 = u_colors[i1];
  return mix(c0, c1, smoothstep(0.0, 1.0, f));
}

vec3 applyGrade(vec3 col) {
  col *= u_brightness;
  col = (col - 0.5) * u_contrast + 0.5;
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, u_saturation);
  return col;
}

// Final write — applies grade + grain. Each mode must call this.
void writeColor(vec3 col) {
  col = applyGrade(col);
  float g = (snoise(v_uv * u_resolution.y * 0.6 + u_time * 137.0) - 0.5) * u_grain;
  col += g;
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### Shader #55 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `486-523`)

Context: `p:"shape"     }, {       name:"u_speed",label:"Drift",min:0,max:.5,step:.002,default:.05,group:"motion"     }],fragment:`
```glsl
uniform vec2  u_blobOffsets[8];
uniform float u_blur;
uniform float u_spread;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * u_speed;

  // No domain warp — just clean radial blending. Larger blur = softer falloff.
  float falloff = mix(8.0, 1.2, clamp(u_blur, 0.0, 1.0));

  vec3 col = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= u_blobCount) break;
    float fi = float(i);
    vec2 base = u_blobOffsets[i] * vec2(aspect, 1.0) * u_spread * 1.4;
    // Tiny breathing motion; mostly static.
    vec2 drift = 0.04 * vec2(
      sin(t + fi * 1.7),
      cos(t * 1.1 + fi * 2.3)
    );
    vec2 center = base + drift;
    float d = distance(p, center);
    float w = 1.0 / (d * d * falloff + 0.012);
    col += u_colors[i] * w;
    total += w;
  }
  col /= max(total, 1e-4);

  writeColor(col);
}
```

#### Shader #56 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `533-578`)

Context: `}, {       name:"u_flowSpeed",label:"Flow speed",min:0,max:1.5,step:.01,default:.18,group:"motion"     }],fragment:`
```glsl
uniform vec2  u_blobOffsets[8];
uniform float u_noiseScale;
uniform float u_flowSpeed;
uniform float u_warp;
uniform float u_softness;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * u_flowSpeed;

  vec2 q = vec2(
    snoise(p * u_noiseScale + vec2(t,        0.0)),
    snoise(p * u_noiseScale + vec2(5.2,      t * 0.7) + vec2(1.3))
  );
  vec2 r = vec2(
    snoise(p * u_noiseScale + 4.0 * q + vec2(1.7 + t * 0.4, 9.2)),
    snoise(p * u_noiseScale + 4.0 * q + vec2(8.3, 2.8 + t * 0.5))
  );
  vec2 warped = p + r * u_warp;

  vec3 col = vec3(0.0);
  float totalWeight = 0.0;
  float falloff = mix(12.0, 2.5, clamp(u_softness, 0.0, 1.0));
  for (int i = 0; i < 8; i++) {
    if (i >= u_blobCount) break;
    float fi = float(i);
    vec2 base = u_blobOffsets[i] * vec2(aspect, 1.0);
    vec2 orbit = 0.32 * vec2(
      sin(t * 0.5 + fi * 1.7) * aspect * 0.5,
      cos(t * 0.6 + fi * 2.3) * 0.5
    );
    vec2 center = base + orbit;
    float d = distance(warped, center);
    float w = 1.0 / (d * d * falloff + 0.04);
    col += u_colors[i] * w;
    totalWeight += w;
  }
  col /= max(totalWeight, 1e-4);

  writeColor(col);
}
```

#### Shader #57 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `590-622`)

Context: `p:"motion"     }, {       name:"u_swirl",label:"Swirl",min:0,max:1.5,step:.01,default:.5,group:"motion"     }],fragment:`
```glsl
uniform float u_density;
uniform float u_octaves;   // float; cast to int
uniform float u_contrast2;
uniform float u_speed;
uniform float u_swirl;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_density;

  float t = u_time * u_speed;

  // Domain-warp the FBM input by another FBM evaluation — gives swirly
  // smoke shapes instead of a uniform cloud field.
  int oct = int(u_octaves);
  vec2 warp = vec2(
    fbm(p + vec2(t,         0.0), oct, 2.0, 0.5),
    fbm(p + vec2(0.0,  t * 0.8) + vec2(5.2, 1.3), oct, 2.0, 0.5)
  ) * u_swirl;

  float n = fbm(p + warp + vec2(0.0, -t * 0.5), oct, 2.0, 0.5);

  // Map noise [-1,1] → [0,1] and bias for cloudy bite.
  float k = 0.5 + 0.5 * n;
  k = clamp(pow(k, u_contrast2), 0.0, 1.0);

  vec3 col = paletteAt(k);

  writeColor(col);
}
```

#### Shader #58 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `634-682`)

Context: `ion"     }, {       name:"u_wave",label:"Wave amount",min:0,max:.5,step:.005,default:.18,group:"motion"     }],fragment:`
```glsl
uniform float u_bandWidth;
uniform float u_curtains;
uniform float u_glow;
uniform float u_speed;
uniform float u_wave;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;

  // Horizontal coordinate, scaled by aspect so bands are uniform width.
  float x = (uv.x - 0.5) * aspect;
  float y = uv.y;

  float t = u_time * u_speed;

  // Curtain wave — horizontal band position oscillates with height.
  float wave = snoise(vec2(y * 2.5 - t, t * 0.5)) * u_wave;
  float bandX = x + wave;

  // Multi-frequency horizontal sweep gives that "shifting curtain" look.
  float band =
      0.6 * snoise(vec2(bandX * u_bandWidth - t, 0.7))
    + 0.3 * snoise(vec2(bandX * u_bandWidth * 2.1 + t * 0.6, 1.7))
    + 0.1 * snoise(vec2(bandX * u_bandWidth * 4.0 + t * 1.5, 3.7));

  // Vertical curtain falloff — concentrated in the middle vertically.
  // Tweakable via u_curtains: lower = tall curtains, higher = compressed band.
  float verticalFall = 1.0 - pow(abs(y - 0.5) * 2.0, u_curtains);
  verticalFall = clamp(verticalFall, 0.0, 1.0);

  // 0..1 scalar through the palette — biased so darker palette entries
  // dominate near the edges and brighter ones glow in the band's core.
  float t01 = clamp(0.5 + band * 0.55, 0.0, 1.0);
  vec3 base = paletteAt(t01);

  // Multiply by curtain falloff so the band fades into darkness at top/bottom.
  vec3 col = base * mix(0.15, 1.0, verticalFall);

  // Soft additive glow at the band centerline.
  float glowT = clamp(0.5 + band * 0.4, 0.0, 1.0);
  vec3 glowCol = paletteAt(glowT);
  float glowBand = exp(-pow((y - 0.5) * 3.5, 2.0)) * (0.5 + 0.5 * band);
  col += glowCol * glowBand * u_glow;

  writeColor(col);
}
```

#### Shader #59 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `692-724`)

Context: `roup:"shape"     }, {       name:"u_speed",label:"Speed",min:0,max:2,step:.01,default:.4,group:"motion"     }],fragment:`
```glsl
uniform float u_zoom;
uniform float u_complexity;
uniform float u_smooth;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Classic plasma — sum of multiple sinusoidal fields at different
  // frequencies / orientations. u_complexity controls high-frequency mix.
  float v = sin(p.x * 4.0 + t);
  v += sin(4.0 * (p.y + 0.5 * sin(t * 0.7)));
  v += sin(u_complexity * (p.x + p.y) + t * 1.3);
  // Concentric ripple from the origin
  float r = length(p + vec2(sin(t * 0.5), cos(t * 0.4)) * 0.4);
  v += sin(r * (4.0 + u_complexity) - t * 1.2);

  v *= 0.25; // average out the four contributions

  // Map -1..1 → 0..1, with optional smoothstep for a softer transition.
  float k = 0.5 + 0.5 * v;
  k = mix(k, smoothstep(0.0, 1.0, k), u_smooth);

  vec3 col = paletteAt(k);

  writeColor(col);
}
```

#### Shader #60 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `736-773`)

Context: `p:"shape"     }, {       name:"u_speed",label:"Speed",min:0,max:.5,step:.002,default:.05,group:"motion"     }],fragment:`
```glsl
uniform float u_zoom;
uniform float u_turbulence;
uniform float u_veining;
uniform float u_sharpness;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Domain-warp using FBM, then run a sine through it.
  // Gives stretched, twisted veining unlike isotropic FBM clouds.
  vec2 warp = vec2(
    fbm(p + vec2(t * 0.6, 0.0), 5, 2.0, 0.5),
    fbm(p + vec2(0.0, t * 0.5) + 5.2, 5, 2.0, 0.5)
  ) * u_turbulence;

  float v = sin(p.y * u_veining + warp.x * 4.0 + t);

  // Bias: 1 - |v| then power to sharpen into thin bright veins.
  float vein = pow(1.0 - abs(v), u_sharpness);

  // Smooth body color across the palette.
  float bodyT = clamp(0.5 + warp.x * 0.3, 0.0, 1.0);
  vec3 body = paletteAt(bodyT);

  // Vein color from the brightest palette entry.
  vec3 vColor = paletteAt(0.0);

  vec3 col = mix(body, vColor, vein);

  writeColor(col);
}
```

#### Shader #61 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `787-825`)

Context: `n"     }, {       name:"u_drift",label:"Source drift",min:0,max:.5,step:.005,default:.18,group:"motion"     }],fragment:`
```glsl
uniform float u_zoom;
uniform float u_frequency;
uniform float u_decay;
uniform float u_count;   // 1..4
uniform float u_speed;
uniform float u_drift;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;
  int count = int(u_count);

  // Sum ripples from N drifting source points.
  float wave = 0.0;
  float totalWeight = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= count) break;
    float fi = float(i);
    vec2 src = vec2(
      sin(t * 0.3 + fi * 1.3) * aspect * u_drift,
      cos(t * 0.4 + fi * 1.7) * u_drift
    );
    float r = distance(p, src);
    float w = exp(-r * u_decay);
    wave += sin(r * u_frequency - t * 2.0 - fi * 1.7) * w;
    totalWeight += w;
  }
  wave /= max(totalWeight, 0.001);

  float k = 0.5 + 0.5 * wave;
  vec3 col = paletteAt(k);

  writeColor(col);
}
```

#### Shader #62 — `2129g7iwioxhj.js` (module `26636,23479,73423`, lines `837-872`)

Context: `up:"shape"     }, {       name:"u_speed",label:"Speed",min:0,max:1,step:.005,default:.18,group:"motion"     }],fragment:`
```glsl
uniform float u_zoom;
uniform float u_swirl;
uniform float u_filmDensity;
uniform float u_shimmer;
uniform float u_speed;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5) * u_zoom;

  float t = u_time * u_speed;

  // Slow domain warp — gives the liquid film surface its drifting curvature.
  vec2 q = vec2(
    snoise(p + vec2(t, 0.0)),
    snoise(p + vec2(0.0, t * 0.7) + 5.2)
  );
  vec2 warped = p + q * u_swirl;

  // Slow base palette traversal — sets the dominant hue at each position.
  float baseT = 0.5 + 0.5 * snoise(warped * 0.9);

  // Thin-film interference — a much higher-frequency sine modulated by
  // local FBM "thickness". Different surface "thickness" → different
  // interference offset → palette traversal rolls fast in shimmery bands.
  float thickness = fbm(warped * 1.4, 4, 2.0, 0.5);
  float interference = sin(thickness * u_filmDensity * 6.2831 + t * 1.5);
  float palT = fract(baseT + interference * u_shimmer * 0.32);

  vec3 col = paletteAt(palT);

  writeColor(col);
}
```

#### Shader #63 — `07l5eys8ong-6.js` (module `70003,55734`, lines `204-214`)

Context: `0,bloom:.7,bloomThreshold:.2,bloomLevels:8,bloomRadius:.85   };   e.s(["DEFAULT_NEBULALOGO_PARAMS",0,u],55734);   let c=`
```glsl
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vLocal = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
```

#### Shader #64 — `07l5eys8ong-6.js` (module `70003,55734`, lines `214-246`)

Context: `4 mv = modelViewMatrix * vec4(position, 1.0);   vView = normalize(-mv.xyz);   gl_Position = projectionMatrix * mv; }`,f=`
```glsl
varying vec3 vLocal;
varying vec3 vNormal;
varying vec3 vView;
uniform float uTime, uDensity, uFlow, uCycle, uContrast, uGlow, uBright;
uniform vec3 uColA, uColB, uColC, uCore;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0)), c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; } return v; }

void main() {
  vec2 p = vLocal.xy * uDensity;
  float t = uTime * uFlow;
  // two-step domain warp -> flowing, liquid gas
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(t, 5.2)));
  vec2 r = vec2(fbm(p + 2.0 * q + vec2(1.7, 9.2) + 0.15 * t), fbm(p + 2.0 * q + vec2(8.3, 2.8) - 0.12 * t));
  float f = fbm(p + 2.5 * r);
  f = pow(clamp(f, 0.0, 1.0), uContrast);
  // rotate through the palette over time
  float h = fract(f + uTime * uCycle);
  vec3 col = mix(uColA, uColB, smoothstep(0.0, 0.5, h));
  col = mix(col, uColC, smoothstep(0.5, 1.0, h));
  col *= (0.55 + 0.9 * f) * uBright;
  // fresnel metal rim
  float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.5);
  col += uCore * fres * uGlow;
  gl_FragColor = vec4(col, 1.0);
}
```

### 6.3 ShaderFX Dynamic Program Assembly Template & Verbatim `effect(vec2 uv)` Bodies (`01jpk1hfnhssj.js`)

For any ShaderFX mode `t` (`cyanotype`, `hexhalftone`, `paperstock`, `oilpool`, `anodized`), the runtime compiles:

```glsl
${hasNonZeroSeed ? eP : ek}
uniform float uCoverage;
${params.map(p => `uniform float u_${p.k};`).join("\n")}
${EFFECT_BODY[t]}
${hasNonNormalBlend ? `${eG}
void main() { vec4 fx = effect(vUV); vec3 bl = clamp(amBlend(src(vUV), fx.rgb, u_blendmode), 0.0, 1.0); outColor = vec4(mix(srcRaw(vUV), bl, uCoverage), 1.0); }` : `void main() { vec4 fx = effect(vUV); outColor = vec4(mix(srcRaw(vUV), fx.rgb, uCoverage), 1.0); }`}
```

Seed-variant header transform `eP` (from `sfx_header_ek` in Section 6.1):
```js
eP=[["float hash11(float p) { p = fract(p * 0.1031);","float hash11(float p) { p = fract((p + uSeed * 7.137) * 0.1031);"],["float hash12(vec2 p) { vec3 p3","float hash12(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"],["vec2  hash22(vec2 p) { vec3 p3","vec2  hash22(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"],["vec3  hash32(vec2 p) { vec3 p3","vec3  hash32(vec2 p) { p += uSeed * vec2(7.137, 3.913); vec3 p3"]].reduce((e,[t,r])=>(e.includes(t)||console.warn("shaderFx: seed hook missing for",t),e.replace(t,r)),ek.replace("uniform float uDirMode;","uniform float uDirMode;\nuniform float uSeed;     // the effect's Seed")),eC=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,eU= {
    oilpool:`
// Oil pool: a petrol film over the picture, rainbow bands strongest where it
// lies flat and bright.
vec4 effect(vec2 uv) {
  vec3 c = src(uv);
  float l = luma(c);
  // Motion, "the slick swirls": the film drifts on a slow eddy and its
  // thickness rolls, so the rainbow bands slide across the picture and back.
  float thick = fbm(sq(uv) * u_scale * 2.0 + orbit(0.9)) * 1.5 + l * 0.8;
  vec3 film = iridescent(thick * u_bands * 2.0 + A() * 0.35 * sin(TAU * uPhase));
  float flat_ = 1.0 - smoothstep(0.05, 0.4, edge(uv, 2.0));
  float m = u_strength * (0.35 + 0.65 * flat_) * (0.4 + 0.6 * l);
  vec3 col = mix(c, softlight(c, film), m);
  col = mix(col, screen(col, film * 0.35), m * 0.6);
  // Puddle Islands: the film tears into separate slicks drifting with it.
  // Between them the water is bare, dark and clear; a bright meniscus rims
  // each island where the oil's edge curls up and catches the sky.
  if (u_islands > 0.0) {
    float ik = u_scale * 3.2;
    vec2 ip = sq(uv) * ik + vec2(7.3, 2.9) + orbit(0.9);
    float e1 = uScale / uRes.y * ik;
    float f0 = fbm3(ip);
    float gl = length(vec2(fbm3(ip + vec2(e1, 0.0)) - f0, fbm3(ip + vec2(0.0, e1)) - f0)) + 1e-5;
    float th = mix(0.22, 0.56, u_islands);
    // Signed distance to the island's edge in display px, positive inside.
    float dpx = (f0 - th) / gl;
    float inside = smoothstep(-0.8, 0.8, dpx);
    vec3 water = c * vec3(0.36, 0.40, 0.45) + vec3(0.012, 0.016, 0.022);
    float rim = exp(-(dpx - 1.2) * (dpx - 1.2) / 1.6);
    float sheen = exp(-max(dpx, 0.0) / 9.0) * inside;
    vec3 lip = mix(vec3(1.0, 0.99, 0.96), film, 0.3);
    col = mix(water, col, inside);
    col = mix(col, screen(col, film * 0.6), sheen * 0.5);
    col *= 1.0 - exp(-(dpx + 2.0) * (dpx + 2.0) / 3.0) * 0.35;
    col = mix(col, lip, rim * 0.8);
  }
  return vec4(col, 1.0);
}`,anodized:`
// Anodized titanium: the oxide layer turns the tones into bronze, violet, blue
// and gold, over a brushed metal grain.
vec4 effect(vec2 uv) {
  float l = lum(uv);
  float brush = vnoise(PX() * vec2(0.02, 1.2)) * 0.12 * u_brush;
  // Motion, "the anodising current": the voltage rises and falls, so the oxide
  // colours climb through the sequence and back; a brushed sheen glides along.
  float t = l * 0.55 + u_shift + brush + A() * 0.12 * sin(TAU * uPhase);
  // Interference sequence of titanium anodising.
  vec3 a = vec3(0.55, 0.42, 0.25), b = vec3(0.38, 0.22, 0.55), cc = vec3(0.15, 0.35, 0.85), d = vec3(0.45, 0.8, 0.95), e = vec3(0.95, 0.85, 0.45);
  float s = fract(t) * 4.0;
  vec3 col = s < 1.0 ? mix(a, b, s) : s < 2.0 ? mix(b, cc, s - 1.0) : s < 3.0 ? mix(cc, d, s - 2.0) : mix(d, e, s - 3.0);
  col *= 0.55 + 0.75 * l;
  col += pow(l, 6.0) * 0.4 * u_metal;
  col = mix(col, col * (0.9 + brush * 2.0), u_metal);
  float sx = uv.x - mix(-0.3, 1.3, uPhase);
  col += vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  // Torch Rings: a torch was held to one spot of the sheet. The oxide grows
  // thickest at the hot point and thins outward, so the interference colours
  // ring out from it (straw, bronze, purple, blue, teal) over the tone; near
  // the heat the colour passes smoothly round the sequence instead of snapping.
  if (u_torch > 0.0) {
    vec2 tq = (uv - vec2(0.7, 0.34)) * vec2(aspect(), 1.0);
    float tr = length(tq) * (1.0 + (fbm3(sq(uv) * 2.6 + 4.1) - 0.5) * 0.22);
    float heat = 1.0 - smoothstep(0.0, 0.62, tr);
    float hk = heat * u_torch;
    float tt = t + hk * (1.7 - l * 0.25);
    float s2 = fract(tt) * 4.0;
    vec3 c2 = s2 < 1.0 ? mix(a, b, s2) : s2 < 2.0 ? mix(b, cc, s2 - 1.0) : s2 < 3.0 ? mix(cc, d, s2 - 2.0) : mix(d, e, s2 - 3.0);
    c2 = mix(c2, a, smoothstep(3.6, 4.0, s2) * smoothstep(0.0, 0.3, hk));
    c2 *= 0.55 + 0.75 * l;
    c2 += pow(l, 6.0) * 0.4 * u_metal;
    c2 = mix(c2, c2 * (0.9 + brush * 2.0), u_metal);
    col = c2 + vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  }
  return vec4(clamp(col, 0.0, 1.0), 1.0);
}`
  },eE= {
    ... {
      cyanotype:`
vec4 effect(vec2 uv) {
  // Motion, "the wash": the tray rocks and a sheet of water slides across the
  // print and back, along the Animation Style direction. Under the water the
  // paper is wet: the view refracts through small ripples, the blue reads
  // deeper, and a bright sheen rides the crest.
  float crest = 0.5 + 0.62 * sin(TAU * uPhase);
  float wobble = (fbm(sq(uv) * 3.0 + orbit(0.5)) - 0.5) * 0.25;
  float sw = sweep(uv) - crest + wobble;
  float wet = A() * smoothstep(0.22, 0.0, abs(sw));
  // Shallow-water ripples: noise-shaped, so they read as water, not lines.
  vec2 wq = sq(uv) * 14.0 + orbit(1.2);
  float h0 = fbm(wq), hx = fbm(wq + vec2(0.08, 0.0)), hy = fbm(wq + vec2(0.0, 0.08));
  vec2 slope = vec2(hx - h0, hy - h0) / 0.08;
  uv += slope * 0.004 * wet;
  // Bleed: the iron salts wick into the fibres, so the print is a little soft.
  vec3 c = mix(src(uv), blur(uv, 2.5), u_bleed);
  float l = luma(c);
  if ((0.0) > 0.5) l = 1.0 - l;
  // Sun exposure bends the curve: more sun, deeper blue further up the tones.
  l = pow(l, u_exposure);
  // The process is steep: shadows print solid, anything past the upper mids
  // stays bare paper. Midpoint ~0.42 (fitted to a real sun-print response).
  float d = 1.0 - smoothstep(0.22, 0.64, l);
  // Rinse streaks: the wash in the tray ran unevenly, so long vertical runs
  // of the blue rinsed out paler, each starting where the water broke over
  // the sheet and running on down it. Only iron that took colour can lose it:
  // bare paper is untouched, the mid blues lose the most, and a faint darker
  // tide marks where the loosened blue settled at a run's edge.
  if (u_rinse > 0.0) {
    vec2 rp = PX();
    float runs = vnoise(vec2(rp.x / 70.0, rp.y / 900.0)) * 0.6
               + vnoise(vec2(rp.x / 23.0 + 5.0, rp.y / 420.0)) * 0.28
               + vnoise(vec2(rp.x / 7.0 + 9.0, rp.y / 180.0)) * 0.12;
    float start = vnoise(vec2(rp.x / 90.0, 7.0)) * 0.75 * uRes.y / uScale;
    float streak = smoothstep(0.52, 0.7, runs) * smoothstep(start, start + 160.0, rp.y);
    float mid = smoothstep(0.0, 0.3, d) * (1.0 - 0.45 * smoothstep(0.55, 1.0, d));
    float tide = streak * (1.0 - streak) * 4.0;
    d *= 1.0 - u_rinse * (0.7 * streak - 0.12 * tide) * mid;
  }
  // Prussian blue; Blue Depth runs from a washed slate to near-black navy.
  vec3 prussian = vec3(0.0, 0.105, 0.303) * mix(1.55, 0.75, u_blue) / 1.03;
  prussian += vec3(0.06, 0.07, 0.06) * (1.0 - u_blue);
  // Paper Age: fresh white rag toward old cream.
  vec3 paper = mix(vec3(0.965, 0.955, 0.89), vec3(0.925, 0.90, 0.77), u_age);
  prussian = mix(prussian, prussian + vec3(0.05, 0.05, 0.02), max(u_age - 0.5, 0.0));
  vec3 col = mix(paper, prussian, d);
  // Paper tooth: lifts the blue in the hollows, a faint fibre in the white.
  float t = paperTooth(uv) - 0.5;
  col += t * u_paper * mix(0.05, 0.2, d);
  // Uneven coating: a slow wash in the density.
  col = mix(col, col * (0.9 + 0.2 * fbm(sq(uv) * 3.0)), u_paper * d);
  // Brushed edge: the sensitiser was painted on, so the frame is ragged.
  if (u_brush > 0.0) {
    vec2 q = min(uv, 1.0 - uv);
    float m = min(q.x * aspect(), q.y);
    float rag = fbm(sq(uv) * vec2(6.0, 30.0)) * 0.06 + fbm(sq(uv) * 40.0) * 0.02;
    float inside = smoothstep(0.0, 0.01, m - u_brush * 0.12 + rag * u_brush);
    col = mix(paper + t * 0.04, col, inside);
  }
  col = mix(col, col * vec3(0.84, 0.9, 1.0), wet * 0.5);
  // Sheen where the ripple faces the light.
  col += vec3(0.92, 0.96, 1.0) * smoothstep(0.8, 0.97, dot(normalize(vec3(-slope, 1.5)), normalize(vec3(-0.5, -0.6, 0.6))))
```

Vertex shader `eC`:
```glsl
#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
```

#### ShaderFX `oilpool` (`effect(vec2 uv)`)
```glsl
// Oil pool: a petrol film over the picture, rainbow bands strongest where it
// lies flat and bright.
vec4 effect(vec2 uv) {
  vec3 c = src(uv);
  float l = luma(c);
  // Motion, "the slick swirls": the film drifts on a slow eddy and its
  // thickness rolls, so the rainbow bands slide across the picture and back.
  float thick = fbm(sq(uv) * u_scale * 2.0 + orbit(0.9)) * 1.5 + l * 0.8;
  vec3 film = iridescent(thick * u_bands * 2.0 + A() * 0.35 * sin(TAU * uPhase));
  float flat_ = 1.0 - smoothstep(0.05, 0.4, edge(uv, 2.0));
  float m = u_strength * (0.35 + 0.65 * flat_) * (0.4 + 0.6 * l);
  vec3 col = mix(c, softlight(c, film), m);
  col = mix(col, screen(col, film * 0.35), m * 0.6);
  // Puddle Islands: the film tears into separate slicks drifting with it.
  // Between them the water is bare, dark and clear; a bright meniscus rims
  // each island where the oil's edge curls up and catches the sky.
  if (u_islands > 0.0) {
    float ik = u_scale * 3.2;
    vec2 ip = sq(uv) * ik + vec2(7.3, 2.9) + orbit(0.9);
    float e1 = uScale / uRes.y * ik;
    float f0 = fbm3(ip);
    float gl = length(vec2(fbm3(ip + vec2(e1, 0.0)) - f0, fbm3(ip + vec2(0.0, e1)) - f0)) + 1e-5;
    float th = mix(0.22, 0.56, u_islands);
    // Signed distance to the island's edge in display px, positive inside.
    float dpx = (f0 - th) / gl;
    float inside = smoothstep(-0.8, 0.8, dpx);
    vec3 water = c * vec3(0.36, 0.40, 0.45) + vec3(0.012, 0.016, 0.022);
    float rim = exp(-(dpx - 1.2) * (dpx - 1.2) / 1.6);
    float sheen = exp(-max(dpx, 0.0) / 9.0) * inside;
    vec3 lip = mix(vec3(1.0, 0.99, 0.96), film, 0.3);
    col = mix(water, col, inside);
    col = mix(col, screen(col, film * 0.6), sheen * 0.5);
    col *= 1.0 - exp(-(dpx + 2.0) * (dpx + 2.0) / 3.0) * 0.35;
    col = mix(col, lip, rim * 0.8);
  }
  return vec4(col, 1.0);
}
```

#### ShaderFX `anodized` (`effect(vec2 uv)`)
```glsl
// Anodized titanium: the oxide layer turns the tones into bronze, violet, blue
// and gold, over a brushed metal grain.
vec4 effect(vec2 uv) {
  float l = lum(uv);
  float brush = vnoise(PX() * vec2(0.02, 1.2)) * 0.12 * u_brush;
  // Motion, "the anodising current": the voltage rises and falls, so the oxide
  // colours climb through the sequence and back; a brushed sheen glides along.
  float t = l * 0.55 + u_shift + brush + A() * 0.12 * sin(TAU * uPhase);
  // Interference sequence of titanium anodising.
  vec3 a = vec3(0.55, 0.42, 0.25), b = vec3(0.38, 0.22, 0.55), cc = vec3(0.15, 0.35, 0.85), d = vec3(0.45, 0.8, 0.95), e = vec3(0.95, 0.85, 0.45);
  float s = fract(t) * 4.0;
  vec3 col = s < 1.0 ? mix(a, b, s) : s < 2.0 ? mix(b, cc, s - 1.0) : s < 3.0 ? mix(cc, d, s - 2.0) : mix(d, e, s - 3.0);
  col *= 0.55 + 0.75 * l;
  col += pow(l, 6.0) * 0.4 * u_metal;
  col = mix(col, col * (0.9 + brush * 2.0), u_metal);
  float sx = uv.x - mix(-0.3, 1.3, uPhase);
  col += vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  // Torch Rings: a torch was held to one spot of the sheet. The oxide grows
  // thickest at the hot point and thins outward, so the interference colours
  // ring out from it (straw, bronze, purple, blue, teal) over the tone; near
  // the heat the colour passes smoothly round the sequence instead of snapping.
  if (u_torch > 0.0) {
    vec2 tq = (uv - vec2(0.7, 0.34)) * vec2(aspect(), 1.0);
    float tr = length(tq) * (1.0 + (fbm3(sq(uv) * 2.6 + 4.1) - 0.5) * 0.22);
    float heat = 1.0 - smoothstep(0.0, 0.62, tr);
    float hk = heat * u_torch;
    float tt = t + hk * (1.7 - l * 0.25);
    float s2 = fract(tt) * 4.0;
    vec3 c2 = s2 < 1.0 ? mix(a, b, s2) : s2 < 2.0 ? mix(b, cc, s2 - 1.0) : s2 < 3.0 ? mix(cc, d, s2 - 2.0) : mix(d, e, s2 - 3.0);
    c2 = mix(c2, a, smoothstep(3.6, 4.0, s2) * smoothstep(0.0, 0.3, hk));
    c2 *= 0.55 + 0.75 * l;
    c2 += pow(l, 6.0) * 0.4 * u_metal;
    c2 = mix(c2, c2 * (0.9 + brush * 2.0), u_metal);
    col = c2 + vec3(0.9, 0.95, 1.0) * exp(-sx * sx / 0.006) * (0.4 + brush * 3.0) * u_metal * A();
  }
  return vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

#### ShaderFX `cyanotype` (`effect(vec2 uv)`)
```glsl
vec4 effect(vec2 uv) {
  // Motion, "the wash": the tray rocks and a sheet of water slides across the
  // print and back, along the Animation Style direction. Under the water the
  // paper is wet: the view refracts through small ripples, the blue reads
  // deeper, and a bright sheen rides the crest.
  float crest = 0.5 + 0.62 * sin(TAU * uPhase);
  float wobble = (fbm(sq(uv) * 3.0 + orbit(0.5)) - 0.5) * 0.25;
  float sw = sweep(uv) - crest + wobble;
  float wet = A() * smoothstep(0.22, 0.0, abs(sw));
  // Shallow-water ripples: noise-shaped, so they read as water, not lines.
  vec2 wq = sq(uv) * 14.0 + orbit(1.2);
  float h0 = fbm(wq), hx = fbm(wq + vec2(0.08, 0.0)), hy = fbm(wq + vec2(0.0, 0.08));
  vec2 slope = vec2(hx - h0, hy - h0) / 0.08;
  uv += slope * 0.004 * wet;
  // Bleed: the iron salts wick into the fibres, so the print is a little soft.
  vec3 c = mix(src(uv), blur(uv, 2.5), u_bleed);
  float l = luma(c);
  if ((0.0) > 0.5) l = 1.0 - l;
  // Sun exposure bends the curve: more sun, deeper blue further up the tones.
  l = pow(l, u_exposure);
  // The process is steep: shadows print solid, anything past the upper mids
  // stays bare paper. Midpoint ~0.42 (fitted to a real sun-print response).
  float d = 1.0 - smoothstep(0.22, 0.64, l);
  // Rinse streaks: the wash in the tray ran unevenly, so long vertical runs
  // of the blue rinsed out paler, each starting where the water broke over
  // the sheet and running on down it. Only iron that took colour can lose it:
  // bare paper is untouched, the mid blues lose the most, and a faint darker
  // tide marks where the loosened blue settled at a run's edge.
  if (u_rinse > 0.0) {
    vec2 rp = PX();
    float runs = vnoise(vec2(rp.x / 70.0, rp.y / 900.0)) * 0.6
               + vnoise(vec2(rp.x / 23.0 + 5.0, rp.y / 420.0)) * 0.28
               + vnoise(vec2(rp.x / 7.0 + 9.0, rp.y / 180.0)) * 0.12;
    float start = vnoise(vec2(rp.x / 90.0, 7.0)) * 0.75 * uRes.y / uScale;
    float streak = smoothstep(0.52, 0.7, runs) * smoothstep(start, start + 160.0, rp.y);
    float mid = smoothstep(0.0, 0.3, d) * (1.0 - 0.45 * smoothstep(0.55, 1.0, d));
    float tide = streak * (1.0 - streak) * 4.0;
    d *= 1.0 - u_rinse * (0.7 * streak - 0.12 * tide) * mid;
  }
  // Prussian blue; Blue Depth runs from a washed slate to near-black navy.
  vec3 prussian = vec3(0.0, 0.105, 0.303) * mix(1.55, 0.75, u_blue) / 1.03;
  prussian += vec3(0.06, 0.07, 0.06) * (1.0 - u_blue);
  // Paper Age: fresh white rag toward old cream.
  vec3 paper = mix(vec3(0.965, 0.955, 0.89), vec3(0.925, 0.90, 0.77), u_age);
  prussian = mix(prussian, prussian + vec3(0.05, 0.05, 0.02), max(u_age - 0.5, 0.0));
  vec3 col = mix(paper, prussian, d);
  // Paper tooth: lifts the blue in the hollows, a faint fibre in the white.
  float t = paperTooth(uv) - 0.5;
  col += t * u_paper * mix(0.05, 0.2, d);
  // Uneven coating: a slow wash in the density.
  col = mix(col, col * (0.9 + 0.2 * fbm(sq(uv) * 3.0)), u_paper * d);
  // Brushed edge: the sensitiser was painted on, so the frame is ragged.
  if (u_brush > 0.0) {
    vec2 q = min(uv, 1.0 - uv);
    float m = min(q.x * aspect(), q.y);
    float rag = fbm(sq(uv) * vec2(6.0, 30.0)) * 0.06 + fbm(sq(uv) * 40.0) * 0.02;
    float inside = smoothstep(0.0, 0.01, m - u_brush * 0.12 + rag * u_brush);
    col = mix(paper + t * 0.04, col, inside);
  }
  col = mix(col, col * vec3(0.84, 0.9, 1.0), wet * 0.5);
  // Sheen where the ripple faces the light.
  col += vec3(0.92, 0.96, 1.0) * smoothstep(0.8, 0.97, dot(normalize(vec3(-slope, 1.5)), normalize(vec3(-0.5, -0.6, 0.6)))) * wet * 0.14;
  return vec4(col, 1.0);
}
```

#### ShaderFX `hexhalftone` (`effect(vec2 uv)`)
```glsl
// Hexagonal halftone: dots on a hex lattice, sized by ink coverage.
vec4 hhBody(vec2 uv, float shape) {
  float cell = u_size;
  vec2 p = PX() / cell;
  // Motion, "the screen breathes": the lattice rocks on its centre and a pulse
  // rolls outward through the dot sizes, like a halftone screen being tuned.
  float a = radians(u_angle + 12.0 * A() * sin(TAU * uPhase));
  vec2 pc = PX() - uRes / uScale * 0.5;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * (pc / cell);
  vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 ga = mod(p, r) - h, gb = mod(p - h, r) - h;
  vec2 g = dot(ga, ga) < dot(gb, gb) ? ga : gb;
  vec2 cen = p - g;
  cen = mat2(cos(a), sin(a), -sin(a), cos(a)) * cen;
  vec2 cuv = (cen * cell + uRes / uScale * 0.5) * uScale / uRes;
  float ink = 1.0 - lum(cuv);
  ink = clamp((ink - 0.5) * (1.0 + (0.4)) + 0.5, 0.0, 1.0);
  float dist = length((cuv - 0.5) * vec2(aspect(), 1.0));
  float pulse = sin(dist * 9.0 - TAU * uPhase * 2.0);
  float rad = sqrt(ink) * 0.62 * (1.0 + A() * 0.28 * pulse);
  float aa = 1.2 / (cell * uScale);
  float dotm = 1.0 - smoothstep(rad - aa, rad + aa, length(g));
  // Dot Shape: the round dot squares up into a hexagon on the lattice's own
  // axes, holding the same ink area, and stops growing a hair short of the
  // cell wall, so the darks tile into a solid honeycomb with thin paper seams.
  if (shape > 0.0) {
    vec2 ag = abs(g);
    float hexd = max(ag.x, dot(ag, vec2(0.5, 0.8660254)));
    float seam = max(0.75, cell * 0.045) / cell;
    float apo = min(rad * 0.9523, 0.5 - seam);
    float sd = mix(length(g) - rad, hexd - apo, shape);
    dotm = 1.0 - smoothstep(-aa, aa, sd);
  }
  vec3 paper = mix(vec3(0.90, 0.87, 0.80), vec3(0.62, 0.57, 0.49), u_paper);
  paper += (paperTooth(uv) - 0.5) * 0.06;
  vec3 inkc = mix(vec3(0.12, 0.11, 0.10), src(cuv) * 0.85, u_color);
  return vec4(mix(paper, inkc, dotm), 1.0);
}
// Dot Shape 0 enters the body with a literal 0, so its code compiles away and
// the default is exactly the effect without it.
vec4 effect(vec2 uv) {
  if (u_shape > 0.0) return hhBody(uv, u_shape);
  return hhBody(uv, 0.0);
}
```

#### ShaderFX `paperstock` (`effect(vec2 uv)`)
```glsl
// Paper: the photo printed on crumpled, grainy stock. The sheet's creases are
// lit from one side, fibres show in the light areas, and the ink sinks a shade.
// Torn Edge: how far in from one side the tear runs, in display px, at a
// point t (display px) along that side: a slow wander, a ragged bite, and grit.
float psTear(float t, float k, float seed) {
  return k * (12.0 + 48.0 * fbm(vec2(t / 150.0, seed * 7.1)))
       + k * 9.0 * (vnoise(vec2(t / 11.0, seed * 3.3)) - 0.5)
       + k * 2.5 * (vnoise(vec2(t / 2.5, seed * 5.7)) - 0.5);
}
// The sheet was torn out. Each side tears its own ragged line, the split
// exposes a white fibrous lip of the paper's core, loose fibres stand off it,
// and beyond lies a near-black ground in the sheet's shadow. Returns what
// covers the print here and how much of it.
vec4 psTorn(float k) {
  vec2 TR = uRes / uScale;
  vec2 P = vUV * TR;
  float dL = P.x - psTear(P.y, k, 1.0);
  float dR = TR.x - P.x - psTear(P.y, k, 2.0);
  float dT = P.y - psTear(P.x, k, 3.0);
  float dB = TR.y - P.y - psTear(P.x, k, 4.0);
  float d = min(min(dL, dR), min(dT, dB));
  float taa = 0.7 / uScale;
  float lipW = (1.5 + 7.0 * vnoise(P / 23.0 + 8.0)) * smoothstep(0.0, 0.3, k);
  float inner = d - lipW + (vnoise(P * 0.7) - 0.5) * 2.0;
  float sheet = smoothstep(-taa, taa, d);
  float fuzz = smoothstep(0.62, 0.78, vnoise(P * 0.9 + 3.0)) * smoothstep(-4.0, 0.0, d);
  vec3 core = vec3(0.95, 0.94, 0.90) - (vnoise(P * 1.3) - 0.5) * 0.06;
  vec3 ground = vec3(0.05, 0.048, 0.045) * (0.9 + 0.2 * vnoise(P * 0.4));
  ground *= mix(0.45, 1.0, smoothstep(0.0, 22.0, -d));
  float a1 = 1.0 - smoothstep(-taa, taa, inner);
  float a2 = 1.0 - max(sheet, fuzz * 0.85);
  float cov = 1.0 - (1.0 - a1) * (1.0 - a2);
  return vec4((core * a1 * (1.0 - a2) + ground * a2) / max(cov, 1e-4), cov);
}
vec4 effect(vec2 uv) {
  // The tear is worked out first and laid over the print with a mix that is
  // exactly nothing at 0, so the default print is unchanged.
  vec4 torn = vec4(0.0);
  if (u_tear > 0.0) torn = psTorn(u_tear);
  vec2 p = sq(uv) * u_crumple_scale;
  // Crumple height field and its lit normal.
  float e = 0.004;
  float h  = fbm(p) + fbm(p * 2.7 + 5.0) * 0.35;
  float hx = fbm(p + vec2(e * u_crumple_scale * 10.0, 0.0)) + fbm((p + vec2(e * u_crumple_scale * 10.0, 0.0)) * 2.7 + 5.0) * 0.35;
  float hy = fbm(p + vec2(0.0, e * u_crumple_scale * 10.0)) + fbm((p + vec2(0.0, e * u_crumple_scale * 10.0)) * 2.7 + 5.0) * 0.35;
  vec3 n = normalize(vec3((h - hx) * 60.0 / max(u_flatness, 1.0), (h - hy) * 60.0 / max(u_flatness, 1.0), 1.0));
  // Motion, "the raking light": the lamp swings across the sheet and dips low
  // at each end of its arc, so the creases throw longer shadows as it passes.
  float swing = A() * sin(TAU * uPhase);
  float la = u_light_angle * TAU + swing * 1.4;
  vec3 L = normalize(vec3(cos(la), sin(la), mix(0.2, 2.5, u_light_elev) * (1.0 - 0.35 * abs(swing))));
  float shade = dot(n, L) / L.z;
  // The creases bend the print a hair.
  vec2 disp = (n.xy) * u_displace;
  vec3 c = src(uv + disp);
  // Ink sinks into paper: everything prints a shade darker.
  c = c * 0.86 + 0.015;
  c *= 1.0 + clamp(shade - 1.0, -1.0, 1.0) * 0.07 * u_crumple * u_intensity * (1.0 + 1.1 * abs(swing));
  // Fibres and grain.
  // Long fibres read stronger as well as longer; past the default, the pulp
  // turns properly fibrous.
  float fib = vnoise(PX() * vec2(0.6, 0.08) / u_fiber_scale) * vnoise(PX() * vec2(0.08, 0.6) / u_fiber_scale);
  c += (fib - 0.25) * 0.12 * u_fiber * u_intensity * (1.0 + 1.5 * max(u_fiber - 0.44, 0.0)) * sqrt(u_fiber_scale / 1.7);
  c += (hash12(floor(PX())) - 0.5) * 0.42 * (0.26) * u_intensity;
  c = mix(c, torn.rgb, torn.a);
  return vec4(clamp(c, 0.0, 1.0), 1.0);
}
```



## 7. Complete UI Controls Matrix (`13z4m-xf70o-2.js` — All 454 Inputs Across 88 Sections)

Every `<input type="range">` and `<select>` across `SECTION_REGISTRY` with exact ID, label, bounds (`min`/`max`/`step`), unit/value formatting expression, and option lists:


| Section | ID | Type | Label | Min | Max | Step | Value / Unit Display | Options |
|---|---|---|---|---:|---:|---:|---|---|

| `p` | `ditherScale` | `range` |  | "1" | "12" | 1 | `a.state.ditherScale` |  |

| `p` | `ditherStrength` | `range` |  | "0" | "100" | 1 | `a.state.ditherStrength` |  |

| `p` | `ditherContrast` | `range` |  | "0" | "200" | 1 | `a.state.ditherContrast` |  |

| `p` | `ditherThreshold` | `range` |  | "0" | "100" | 1 | `a.state.ditherThreshold` |  |

| `p` | `ditherAngle` | `range` |  | "0" | "180" | 1 | `[a.state.ditherAngle,"°"]` |  |

| `S` | `fontSize` | `range` |  | l | "80" | "1" | `a.state.fontSize` |  |

| `w` | `wave-chop` | `range` | Wave Scale | "0" | "100" | 1 | `[a.state.waveChop,"%"]` |  |

| `w` | `wave-sheen` | `range` |  | "0" | "100" | 1 | `[a.state.waveSheen,"%"]` |  |

| `w` | `wave-grain` | `range` |  | "0" | "100" | 1 | `[a.state.waveGrain,"%"]` |  |

| `w` | `wave-weave` | `range` |  | "0" | "100" | 1 | `[a.state.waveWeave,"%"]` |  |

| `w` | `wave-angle` | `range` |  | "0" | "360" | 1 | `[a.state.waveAngle,"°"]` |  |

| `C` | `riso-levels` | `range` | Cell Size | "2" | "8" | "1" | `a.state.risoLevels` |  |

| `C` | `riso-reg` | `range` |  | "0" | "100" | 1 | `[a.state.risoRegOffset,"%"]` |  |

| `C` | `riso-angle` | `range` |  | "0" | "90" | 1 | ``${a.state.risoAngle??0}\xb0`` |  |

| `C` | `riso-chroma` | `range` |  | "0" | "300" | 1 | ``${a.state.risoChroma??200}%`` |  |

| `M` | `crt-pitch` | `range` |  | "0" | "100" | 1 | `[a.state.crtPitch,"%"]` |  |

| `M` | `crt-scanlines` | `range` |  | "0" | "100" | 1 | `[a.state.crtScanlines,"%"]` |  |

| `M` | `crt-curvature` | `range` |  | "0" | "100" | 1 | ``${a.state.crtCurvature??0}%`` |  |

| `M` | `crt-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.crtGlow??60}%`` |  |

| `M` | `crt-noise` | `range` |  | "0" | "100" | 1 | ``${a.state.crtNoise??30}%`` |  |

| `M` | `crt-intensity` | `range` |  | "0" | "200" | 1 | `[a.state.crtIntensity,"%"]` |  |

| `F` | `specimen-manualCount` | `range` |  | "0" | E.MAX_MANUAL_BOXES | 1 | `r.length` |  |

| `F` | `specimen-swatchCount` | `range` |  | "0" | "100" | 1 | `u(a.state.specimenSwatchCount)` |  |

| `F` | `specimen-seed` | `range` |  | "0" | "100" | 1 | `a.state.specimenSeed>100?100:a.state.specimenSeed` |  |

| `F` | `specimen-boxSize` | `range` |  | "20" | "200" | 1 | `[a.state.specimenBoxSize,"%"]` |  |

| `F` | `specimen-boxWeight` | `range` |  | "10" | "400" | "5" | `[a.state.specimenBoxWeight,"%"]` |  |

| `F` | `specimen-radius` | `range` |  | "0" | "100" | 1 | `[a.state.specimenRadius,"%"]` |  |

| `F` | `specimen-blur` | `range` |  | "0" | "60" | 1 | `[a.state.specimenBlur,"px"]` |  |

| `F` | `specimen-labelSize` | `range` |  | "40" | "250" | "5" | `[a.state.specimenLabelSize,"%"]` |  |

| `F` | `specimen-connectors` | `range` |  | "0" | "100" | 1 | `[a.state.specimenConnectors,"%"]` |  |

| `G` | `smudge-radius` | `range` |  | "2" | "60" | 1 | ``${r.smudgeRadius??18}%`` |  |

| `G` | `smudge-strength` | `range` |  | "0" | "200" | 1 | ``${r.smudgeStrength??100}%`` |  |

| `G` | `smudge-color` | `range` |  | "0" | "100" | 1 | ``${r.smudgeColor??70}%`` |  |

| `G` | `smudge-reveal` | `range` |  | "0" | "100" | 1 | ``${r.smudgeReveal??40}%`` |  |

| `U` | `lattice-resolution` | `range` |  | "0" | "100" | 1 | `[a.state.latticeResolution,"%"]` |  |

| `U` | `lattice-threshold` | `range` |  | "0" | "100" | 1 | `[a.state.latticeThreshold,"%"]` |  |

| `U` | `lattice-nodeSize` | `range` |  | "0" | "100" | 1 | `[a.state.latticeNodeSize,"%"]` |  |

| `U` | `lattice-wireThick` | `range` |  | "0" | "100" | 1 | `[a.state.latticeWireThickness,"%"]` |  |

| `U` | `lattice-wireOpacity` | `range` |  | "0" | "100" | 1 | `[a.state.latticeWireOpacity,"%"]` |  |

| `U` | `lattice-bloom` | `range` |  | "0" | "100" | 1 | `[a.state.latticeBloom,"%"]` |  |

| `U` | `lattice-dimming` | `range` |  | "0" | "100" | 1 | `[a.state.latticeDimming,"%"]` |  |

| `Z` | `` | `range` |  | "0" | "100" | 1 | `l` |  |

| `es` | `blueprint-sensitivity` | `range` |  | "0" | "100" | 1 | `[a.state.blueprintSensitivity,"%"]` |  |

| `es` | `blueprint-thickness` | `range` |  | "0" | "100" | 1 | `[a.state.blueprintThickness,"%"]` |  |

| `es` | `blueprint-speckle` | `range` |  | "0" | "100" | 1 | `[a.state.blueprintSpeckle,"%"]` |  |

| `es` | `blueprint-grid` | `range` |  | "0" | "100" | 1 | `[a.state.blueprintGrid,"%"]` |  |

| `ea` | `topography-elevation` | `range` |  | "0" | "100" | 1 | `[a.state.topographyElevation,"%"]` |  |

| `ea` | `topography-flow` | `range` |  | "0" | "100" | 1 | `[a.state.topographyFlow,"%"]` |  |

| `el` | `prism-facets` | `range` |  | "0" | "100" | 1 | `[a.state.prismFacets,"%"]` |  |

| `el` | `prism-refraction` | `range` |  | "0" | "100" | 1 | `[a.state.prismRefraction,"%"]` |  |

| `el` | `prism-dispersion` | `range` |  | "0" | "100" | 1 | `[a.state.prismDispersion,"%"]` |  |

| `ei` | `marble-turbulence` | `range` |  | "0" | "100" | 1 | `[a.state.marbleTurbulence,"%"]` |  |

| `ei` | `marble-viscosity` | `range` |  | "0" | "100" | 1 | `[a.state.marbleViscosity,"%"]` |  |

| `ei` | `marble-detail` | `range` |  | "0" | "100" | 20 | `Math.min(6,1+Math.floor(a.state.marbleDetail/100*5))` |  |

| `en` | `glass-scale` | `range` |  | "5" | "80" | 1 | `a.state.fontSize` |  |

| `en` | `glassAngle` | `range` |  | "0" | "360" | 1 | `[a.state.glassAngle,"°"]` |  |

| `en` | `glassRefraction` | `range` |  | "0" | "200" | 1 | `[a.state.glassRefraction,"%"]` |  |

| `en` | `glassDepth` | `range` |  | "0" | "200" | 1 | `[a.state.glassDepth??100,"%"]` |  |

| `en` | `glassReedWave` | `range` |  | "0" | "100" | 1 | `[a.state.glassReedWave??0,"%"]` |  |

| `en` | `glassSplay` | `range` |  | "0" | "200" | 1 | `[a.state.glassSplay??100,"%"]` |  |

| `en` | `glassDispersion` | `range` |  | "0" | "100" | 1 | `[a.state.glassDispersion,"%"]` |  |

| `en` | `glassFrost` | `range` |  | "0" | "100" | 1 | `[a.state.glassFrost,"%"]` |  |

| `er` | `dream-density` | `range` |  | "0" | "100" | 1 | `[a.state.dreamDensity,"%"]` |  |

| `er` | `dream-threshold` | `range` |  | "0" | "100" | 1 | `[a.state.dreamThreshold,"%"]` |  |

| `er` | `dream-softness` | `range` |  | "0" | "100" | 1 | `[a.state.dreamSoftness,"%"]` |  |

| `er` | `dream-grain` | `range` |  | "0" | "100" | 1 | `[a.state.dreamGrain,"%"]` |  |

| `er` | `dream-dispersion` | `range` |  | "0" | "100" | 1 | `[a.state.dreamDispersion,"%"]` |  |

| `er` | `dream-swirl` | `range` |  | "0" | "100" | 1 | `[a.state.dreamSwirl,"%"]` |  |

| `er` | `dream-glow` | `range` |  | "0" | "100" | 1 | `[a.state.dreamGlow,"%"]` |  |

| `ec` | `form-scale` | `range` |  | "10" | "200" | 1 | `[a.state.formScale,"%"]` |  |

| `ec` | `form-power` | `range` |  | "0" | "100" | 1 | `[a.state.formPower,"%"]` |  |

| `ec` | `form-jitter` | `range` |  | "0" | "100" | 1 | `0===a.state.formJitter?"Off":`${a.state.formJitter}%`` |  |

| `ec` | `form-rays` | `range` |  | "2" | "16" | 1 | `a.state.formRays` |  |

| `eu` | `ht-angle` | `range` |  | "0" | "90" | 1 | ``${a.state.htAngle??15}\xb0`` |  |

| `eu` | `ht-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.htContrast??50}%`` |  |

| `eu` | `ht-spread` | `range` |  | "0" | "100" | 1 | ``${a.state.htSpread??0}%`` |  |

| `eu` | `ht-sharpness` | `range` |  | "0" | "100" | 1 | ``${a.state.htSharpness??70}%`` |  |

| `em` | `forensics-edge` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsEdge,"%"]` |  |

| `em` | `forensics-noise` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsNoise,"%"]` |  |

| `em` | `forensics-chroma` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsChroma,"%"]` |  |

| `em` | `forensics-scanspeed` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsScanSpeed,"%"]` |  |

| `em` | `forensics-manualCount` | `range` |  | "0" | ex.MAX_FORENSICS_BOXES | 1 | `n.length` |  |

| `em` | `forensics-regions` | `range` |  | "0" | "6" | "1" | `a.state.forensicsRegions` |  |

| `em` | `forensics-size` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsSize,"%"]` |  |

| `em` | `forensics-softness` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsSoftness,"%"]` |  |

| `em` | `forensics-seed` | `range` |  | "1" | "100" | 1 | `a.state.forensicsSeed>100?100:a.state.forensicsSeed` |  |

| `em` | `forensics-overlay` | `range` |  | "0" | "100" | 1 | `[a.state.forensicsOverlay,"%"]` |  |

| `em` | `forensics-ascii` | `range` |  | "0" | "100" | 1 | `0===a.state.forensicsAscii?"Off":`${a.state.forensic...` |  |

| `ep` | `glitch-coverage` | `range` |  | "0" | "100" | 1 | `[a.state.glitchCoverage,"%"]` |  |

| `ep` | `glitch-position` | `range` |  | "0" | "100" | 1 | `[a.state.glitchPosition,"%"]` |  |

| `ep` | `glitch-displace` | `range` |  | "0" | "100" | 1 | `[a.state.glitchDisplace,"%"]` |  |

| `ep` | `glitch-split` | `range` |  | "0" | "100" | 1 | `[a.state.glitchSplit,"%"]` |  |

| `ep` | `glitch-blocks` | `range` |  | "0" | "100" | 1 | `[a.state.glitchBlocks,"%"]` |  |

| `ep` | `glitch-spectrum` | `range` |  | "0" | "100" | 1 | `[a.state.glitchSpectrum,"%"]` |  |

| `ep` | `glitch-desat` | `range` |  | "0" | "100" | 1 | `[a.state.glitchDesat,"%"]` |  |

| `ep` | `glitch-noise` | `range` |  | "0" | "100" | 1 | `[a.state.glitchNoise,"%"]` |  |

| `ev` | `dm-block` | `range` |  | "0" | "100" | 1 | `[a.state.dmBlock,"%"]` |  |

| `ev` | `dm-scatter` | `range` |  | "0" | "100" | 1 | `[a.state.dmScatter,"%"]` |  |

| `ev` | `dm-displace` | `range` |  | "0" | "100" | 1 | `[a.state.dmDisplace,"%"]` |  |

| `ev` | `dm-smear` | `range` |  | "0" | "100" | 1 | `[a.state.dmSmear,"%"]` |  |

| `ev` | `dm-split` | `range` |  | "0" | "100" | 1 | `[a.state.dmSplit,"%"]` |  |

| `ev` | `dm-duotone` | `range` |  | "0" | "100" | 1 | `[a.state.dmDuotone,"%"]` |  |

| `ev` | `dm-grain` | `range` |  | "0" | "100" | 1 | `[a.state.dmGrain,"%"]` |  |

| `ev` | `dm-intensity` | `range` |  | "0" | "200" | 1 | `[a.state.dmIntensity,"%"]` |  |

| `ef` | `uk-ink` | `range` |  | "0" | "100" | 1 | ``${a.state.ukInkStrength??60}%`` |  |

| `ef` | `uk-edge` | `range` |  | "0" | "100" | 1 | ``${a.state.ukEdgeThickness??45}%`` |  |

| `ef` | `uk-gradient` | `range` |  | "0" | "100" | 1 | ``${a.state.ukGradient??55}%`` |  |

| `ef` | `uk-paper` | `range` |  | "0" | "100" | 1 | ``${a.state.ukPaperGrain??50}%`` |  |

| `ef` | `uk-halftone` | `range` |  | "0" | "100" | 1 | ``${a.state.ukHalftone??35}%`` |  |

| `ef` | `uk-bleed` | `range` |  | "0" | "100" | 1 | ``${a.state.ukInkBleed??40}%`` |  |

| `ef` | `uk-offset` | `range` |  | "0" | "100" | 1 | ``${a.state.ukPrintOffset??30}%`` |  |

| `ef` | `uk-texscale` | `range` |  | "0" | "100" | 1 | ``${a.state.ukTextureScale??50}%`` |  |

| `ew` | `molten-flow` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenFlow??55}%`` |  |

| `ew` | `molten-visc` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenViscosity??45}%`` |  |

| `ew` | `molten-drip` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenDrip??45}%`` |  |

| `ew` | `molten-sheen` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenSheen??70}%`` |  |

| `ew` | `molten-relief` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenRelief??55}%`` |  |

| `ew` | `molten-heat` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenHeat??55}%`` |  |

| `ew` | `molten-grain` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenGrain??40}%`` |  |

| `ew` | `molten-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.moltenContrast??55}%`` |  |

| `ew` | `molten-light` | `range` |  | "0" | "360" | 1 | ``${a.state.moltenLight??135}\xb0`` |  |

| `eC` | `vitrine-panel` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrinePanel??45}%`` |  |

| `eC` | `vitrine-seam` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrineSeam??55}%`` |  |

| `eC` | `vitrine-refract` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrineRefract??50}%`` |  |

| `eC` | `vitrine-flow` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrineFlow??55}%`` |  |

| `eC` | `vitrine-visc` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrineViscosity??40}%`` |  |

| `eC` | `vitrine-sheen` | `range` |  | "0" | "100" | 1 | ``${a.state.vitrineSheen??60}%`` |  |

| `eC` | `vitrine-light` | `range` |  | "0" | "360" | 1 | ``${a.state.vitrineLight??135}\xb0`` |  |

| `ek` | `lightwind-length` | `range` |  | "0" | "100" | 1 | ``${a.state.lightwindLength??70}%`` |  |

| `ek` | `lightwind-angle` | `range` |  | "0" | "360" | 1 | ``${a.state.lightwindAngle??0}\xb0`` |  |

| `ek` | `lightwind-thresh` | `range` |  | "0" | "100" | 1 | ``${a.state.lightwindThreshold??40}%`` |  |

| `ek` | `lightwind-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.lightwindGlow??55}%`` |  |

| `ek` | `lightwind-decay` | `range` |  | "0" | "100" | 1 | ``${a.state.lightwindDecay??35}%`` |  |

| `ek` | `lightwind-wave` | `range` |  | "0" | "100" | 1 | ``${a.state.lightwindWave??25}%`` |  |

| `e$` | `starburst-length` | `range` | Center | "0" | "100" | 1 | ``${a.state.starburstLength??62}%`` |  |

| `e$` | `starburst-core` | `range` |  | "0" | "100" | 100/13 | ``${c}`` |  |

| `e$` | `starburst-streaks` | `range` |  | "0" | "100" | 1 | ``${a.state.starburstStreaks??55}%`` |  |

| `e$` | `starburst-spin` | `range` |  | "0" | "100" | 1 | ``${a.state.starburstSpin??50}%`` |  |

| `e$` | `starburst-vig` | `range` |  | "0" | "100" | 1 | ``${a.state.starburstVignette??42}%`` |  |

| `e$` | `starburst-chroma` | `range` |  | "0" | "100" | 1 | ``${a.state.starburstChroma??0}%`` |  |

| `eM` | `warpbloom-strength` | `range` | Center | "0" | "100" | 1 | ``${a.state.warpbloomStrength??58}%`` |  |

| `eM` | `warpbloom-focus` | `range` |  | "0" | "100" | 1 | ``${a.state.warpbloomFocus??28}%`` |  |

| `eM` | `warpbloom-bloom` | `range` |  | "0" | "100" | 1 | ``${a.state.warpbloomBloom??45}%`` |  |

| `eM` | `warpbloom-twist` | `range` |  | "-100" | "100" | 1 | ``${a.state.warpbloomTwist??0}%`` |  |

| `eE` | `lofi-blur` | `range` |  | "0" | "100" | 1 | ``${a.state.lofiBlur??42}%`` |  |

| `eE` | `lofi-grain` | `range` |  | "0" | "100" | 1 | ``${a.state.lofiGrain??55}%`` |  |

| `eE` | `lofi-bloom` | `range` |  | "0" | "100" | 1 | ``${a.state.lofiBloom??30}%`` |  |

| `eP` | `stitch-weave` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchWeave??55}%`` |  |

| `eP` | `stitch-screen` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchScreen??45}%`` |  |

| `eP` | `stitch-register` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchRegister??35}%`` |  |

| `eP` | `stitch-ink` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchInk??60}%`` |  |

| `eP` | `stitch-fade` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchFade??45}%`` |  |

| `eP` | `stitch-grain` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchGrain??40}%`` |  |

| `eP` | `stitch-vig` | `range` |  | "0" | "100" | 1 | ``${a.state.stitchVignette??45}%`` |  |

| `eA` | `text-size` | `range` |  | "2" | "40" | "0.5" | ``${e.textSize??8}%`` |  |

| `eA` | `text-tracking` | `range` |  | "-5" | "40" | "0.5" | ``${e.textTracking??0}px`` |  |

| `eA` | `text-opacity` | `range` |  | "0" | "100" | 1 | ``${e.textOpacity??100}%`` |  |

| `eA` | `text-sh-x` | `range` |  | "-40" | "40" | "0.5" | `e.textShadowX??0` |  |

| `eA` | `text-sh-y` | `range` |  | "-40" | "40" | "0.5" | `e.textShadowY??8` |  |

| `eA` | `text-sh-blur` | `range` |  | "0" | "60" | "0.5" | `e.textShadowBlur??16` |  |

| `eA` | `text-sh-spread` | `range` |  | "0" | "30" | "0.5" | `e.textShadowSpread??0` |  |

| `eA` | `text-sh-opacity` | `range` |  | "0" | "100" | 1 | ``${e.textShadowOpacity??45}%`` |  |

| `eF` | `frost-scale` | `range` |  | "25" | "300" | 1 | ``${o.frostScale??100}%`` |  |

| `eF` | `frost-scatter` | `range` |  | "0" | "100" | 1 | ``${o.frostScatter??45}%`` |  |

| `eF` | `frost-haze` | `range` |  | "0" | "100" | 1 | ``${o.frostHaze??40}%`` |  |

| `eF` | `frost-milk` | `range` |  | "0" | "100" | 1 | ``${o.frostMilk??30}%`` |  |

| `eF` | `frost-grain` | `range` |  | "0" | "100" | 1 | ``${o.frostGrain??18}%`` |  |

| `eG` | `motion-amount` | `range` |  | "0" | "100" | 1 | ``${g}%`` |  |

| `eU` | `rgb-amount` | `range` |  | "0" | "100" | 1 | ``${a.state.rgbAmount}%`` |  |

| `eU` | `rgb-angle` | `range` |  | "0" | "360" | 1 | ``${a.state.rgbAngle}\xb0`` |  |

| `eU` | `rgb-falloff` | `range` |  | "0" | "100" | 1 | ``${a.state.rgbFalloff??0}%`` |  |

| `eU` | `rgb-balance` | `range` |  | "0" | "100" | 1 | ``${a.state.rgbBalance??50}%`` |  |

| `eW` | `duo-mid` | `range` |  | "0" | "100" | 1 | ``${a.state.duoMidpoint??50}%`` |  |

| `eW` | `duo-contrast` | `range` |  | "0" | "200" | 1 | ``${a.state.duoContrast??100}%`` |  |

| `eH` | `eg-thresh` | `range` |  | "0" | "100" | 1 | ``${a.state.egThreshold}%`` |  |

| `eH` | `eg-int` | `range` |  | "0" | "200" | 1 | ``${a.state.egIntensity}%`` |  |

| `eH` | `eg-bg` | `range` |  | "0" | "100" | 1 | ``${a.state.egBg}%`` |  |

| `eH` | `eg-width` | `range` |  | "0" | "3" | 1 | ``${a.state.egWidth??0}px`` |  |

| `eH` | `eg-falloff` | `range` |  | "20" | "300" | 1 | ``${a.state.egFalloff??100}%`` |  |

| `eq` | `posterize-levels` | `range` |  | "2" | "16" | 1 | ``${a.state.posterizeLevels}`` |  |

| `e_` | `crystal-cells` | `range` |  | "3" | "200" | 1 | ``${a.state.crystalCells}`` |  |

| `e_` | `crystal-jitter` | `range` |  | "0" | "100" | 1 | ``${a.state.crystalJitter}%`` |  |

| `e_` | `crystal-outline` | `range` |  | "0" | "100" | 1 | ``${a.state.crystalOutline}%`` |  |

| `e_` | `crystal-seed` | `range` |  | "0" | "100" | 1 | ``${a.state.crystalSeed}`` |  |

| `eK` | `mezzo-density` | `range` |  | "0" | "100" | 1 | ``${a.state.mezzoDensity}%`` |  |

| `eK` | `mezzo-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.mezzoContrast}%`` |  |

| `eV` | `point-cell` | `range` |  | "3" | "80" | 1 | ``${a.state.pointCell}`` |  |

| `eV` | `point-fill` | `range` |  | "10" | "100" | 1 | ``${a.state.pointFill}%`` |  |

| `eV` | `point-jitter` | `range` |  | "0" | "100" | 1 | ``${a.state.pointJitter}%`` |  |

| `eX` | `` | `range` |  | t | n | 1 | `l` |  |

| `eQ` | `psort-low` | `range` |  | "0" | "100" | 1 | ``${a.state.psortLow}%`` |  |

| `eQ` | `psort-high` | `range` |  | "0" | "100" | 1 | ``${a.state.psortHigh}%`` |  |

| `eQ` | `psort-max` | `range` |  | "0" | "100" | 1 | `a.state.psortMaxLen>0?`${a.state.psortMaxLen}%`:"off"` |  |

| `e0` | `oil-brush` | `range` |  | "1" | "15" | 1 | ``${a.state.oilBrush}`` |  |

| `e0` | `oil-detail` | `range` |  | "0" | "100" | 1 | ``${a.state.oilDetail}%`` |  |

| `e0` | `oil-levels` | `range` |  | "0" | "8" | 1 | `a.state.oilLevels>=2?`${a.state.oilLevels}`:"off"` |  |

| `e1` | `lp-density` | `range` |  | "120" | "3000" | "20" | ``${a.state.lpDensity}`` |  |

| `e1` | `lp-bias` | `range` |  | "0" | "100" | 1 | ``${a.state.lpEdgeBias}%`` |  |

| `e1` | `lp-stroke` | `range` |  | "0" | "100" | 1 | `a.state.lpStroke>0?`${a.state.lpStroke}%`:"off"` |  |

| `e1` | `lp-seed` | `range` |  | "0" | "100" | 1 | ``${a.state.lpSeed}`` |  |

| `e5` | `cm-levels` | `range` |  | "2" | "8" | 1 | ``${a.state.cmLevels}`` |  |

| `e5` | `cm-ink` | `range` |  | "0" | "100" | 1 | ``${a.state.cmInk}%`` |  |

| `e5` | `cm-threshold` | `range` |  | "0" | "100" | 1 | ``${a.state.cmThreshold}%`` |  |

| `e5` | `cm-thickness` | `range` |  | "1" | "3" | 1 | ``${a.state.cmThickness}px`` |  |

| `e5` | `cm-smooth` | `range` |  | "0" | "100" | 1 | ``${a.state.cmSmooth}%`` |  |

| `e2` | `sk-scale` | `range` |  | "1" | "10" | 1 | ``${a.state.skScale}`` |  |

| `e2` | `sk-tau` | `range` |  | "50" | "100" | 1 | ``${a.state.skTau}%`` |  |

| `e2` | `sk-phi` | `range` |  | "1" | "60" | 1 | ``${a.state.skPhi}`` |  |

| `e2` | `sk-threshold` | `range` |  | "0" | "100" | 1 | ``${a.state.skThreshold}%`` |  |

| `e2` | `sk-shading` | `range` |  | "0" | "100" | 1 | ``${a.state.skShading}%`` |  |

| `e4` | `wc-wash` | `range` |  | "0" | "100" | 1 | ``${a.state.wcWash}%`` |  |

| `e4` | `wc-wobble` | `range` |  | "0" | "100" | 1 | ``${a.state.wcWobble}%`` |  |

| `e4` | `wc-edge` | `range` |  | "0" | "100" | 1 | ``${a.state.wcEdge}%`` |  |

| `e4` | `wc-grain` | `range` |  | "0" | "100" | 1 | ``${a.state.wcGrain}%`` |  |

| `e4` | `wc-pigment` | `range` |  | "0" | "100" | 1 | ``${a.state.wcPigment}%`` |  |

| `e3` | `ch-bands` | `range` |  | "1" | "20" | 1 | ``${a.state.chBands}`` |  |

| `e3` | `ch-smooth` | `range` |  | "0" | "100" | 1 | ``${a.state.chSmooth}%`` |  |

| `e3` | `ch-light` | `range` |  | "0" | "360" | 1 | ``${a.state.chLight}\xb0`` |  |

| `e3` | `ch-shine` | `range` |  | "0" | "100" | 1 | ``${a.state.chShine}%`` |  |

| `e6` | `hex-size` | `range` |  | "4" | "60" | 1 | ``${a.state.hexSize}px`` |  |

| `e6` | `hex-grout` | `range` |  | "0" | "100" | 1 | `a.state.hexGrout>0?`${a.state.hexGrout}%`:"off"` |  |

| `se` | `gm-mix` | `range` |  | "0" | "100" | 1 | ``${a.state.gmMix}%`` |  |

| `se` | `gm-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.gmContrast}%`` |  |

| `se` | `gm-midpoint` | `range` |  | "0" | "100" | 1 | ``${a.state.gmMidpoint}%`` |  |

| `se` | `gm-bands` | `range` |  | "0" | "32" | 1 | `a.state.gmBands>1?`${a.state.gmBands}`:"Off"` |  |

| `ss` | `sg-cells` | `range` |  | "8" | "80" | 1 | ``${a.state.sgCells}px`` |  |

| `ss` | `sg-lead` | `range` |  | "1" | "6" | 1 | ``${a.state.sgLead}px`` |  |

| `ss` | `sg-sat` | `range` |  | "0" | "100" | 1 | ``${a.state.sgSaturation}%`` |  |

| `ss` | `sg-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.sgGlow}%`` |  |

| `ss` | `sg-jitter` | `range` |  | "0" | "100" | 1 | ``${a.state.sgJitter}%`` |  |

| `sa` | `ag-disparity` | `range` |  | "0" | "100" | 1 | ``${a.state.agDisparity}%`` |  |

| `sa` | `ag-focus` | `range` |  | "0" | "100" | 1 | ``${a.state.agFocus}%`` |  |

| `sa` | `ag-blur` | `range` |  | "0" | "100" | 1 | ``${a.state.agDepthBlur}%`` |  |

| `sl` | `dr-zoom` | `range` |  | "2" | "8" | "0.1" | ``${a.state.drZoom}\xd7`` |  |

| `sl` | `dr-twist` | `range` |  | "-100" | "100" | 1 | ``${a.state.drTwist}%`` |  |

| `sl` | `dr-spin` | `range` |  | "0" | "360" | 1 | ``${a.state.drSpin}\xb0`` |  |

| `si` | `ts-focus` | `range` |  | "0" | "100" | 1 | ``${l(a.state.tsFocus)}%`` |  |

| `si` | `ts-width` | `range` |  | "4" | "100" | 1 | ``${l(a.state.tsWidth)}%`` |  |

| `si` | `ts-blur` | `range` |  | "0" | "100" | 1 | ``${l(a.state.tsBlur)}%`` |  |

| `si` | `ts-angle` | `range` |  | "-45" | "45" | 1 | ``${l(a.state.tsAngle)}\xb0`` |  |

| `si` | `ts-sat` | `range` |  | "0" | "200" | 1 | ``${l(a.state.tsSat)}%`` |  |

| `st` | `gb-amount` | `range` |  | "0" | "100" | 1 | ``${a.state.gbAmount}%`` |  |

| `sn` | `rb-amount` | `range` |  | "0" | "100" | 1 | ``${a.state.rbAmount}%`` |  |

| `sr` | `tf-thickness` | `range` |  | "0" | "100" | 1 | ``${a.state.tfThickness}%`` |  |

| `sr` | `tf-bands` | `range` |  | "0" | "100" | 1 | ``${a.state.tfBands}%`` |  |

| `sr` | `tf-swirl` | `range` |  | "0" | "100" | 1 | ``${a.state.tfSwirl}%`` |  |

| `sr` | `tf-sheen` | `range` |  | "0" | "100" | 1 | ``${a.state.tfSheen}%`` |  |

| `sr` | `tf-hue` | `range` |  | "0" | "360" | 1 | ``${a.state.tfHue}\xb0`` |  |

| `so` | `tr-tile` | `range` |  | "0" | "100" | 1 | ``${a.state.trTile}%`` |  |

| `so` | `tr-weight` | `range` |  | "2" | "100" | 1 | ``${a.state.trWeight}%`` |  |

| `so` | `tr-tone` | `range` |  | "0" | "100" | 1 | ``${a.state.trTone}%`` |  |

| `sc` | `ce-cell` | `range` |  | "0" | "100" | 1 | ``${a.state.ceCell}%`` |  |

| `sc` | `ce-height` | `range` |  | "0" | "100" | 1 | ``${a.state.ceHeight}%`` |  |

| `sc` | `ce-gap` | `range` |  | "0" | "100" | 1 | ``${a.state.ceGap}%`` |  |

| `sc` | `ce-light` | `range` |  | "0" | "100" | 1 | ``${a.state.ceLight}%`` |  |

| `sc` | `ce-rotate` | `range` |  | "0" | "360" | 1 | ``${a.state.ceRotate}\xb0`` |  |

| `sc` | `ce-pitch` | `range` |  | "6" | "89" | 1 | ``${a.state.cePitch}\xb0`` |  |

| `sc` | `ce-zoom` | `range` |  | "35" | "300" | 1 | ``${a.state.ceZoom}%`` |  |

| `sd` | `co-threshold` | `range` |  | "0" | "100" | 1 | ``${r.coThreshold}%`` |  |

| `sd` | `co-blur` | `range` |  | "0" | "100" | 1 | ``${r.coBlur}%`` |  |

| `sd` | `co-outline` | `range` |  | "0" | "100" | 1 | ``${r.coOutline}%`` |  |

| `sd` | `co-feather` | `range` |  | "0" | "100" | 1 | ``${r.coFeather}%`` |  |

| `sj` | `shape3dCellSize` | `range` |  | "4" | "60" | "1" | `a.state.shape3dCellSize` |  |

| `sj` | `shape3dHSpacing` | `range` |  | "60" | "200" | "5" | `[a.state.shape3dHSpacing,"%"]` |  |

| `sj` | `shape3dVSpacing` | `range` |  | "60" | "200" | "5" | `[a.state.shape3dVSpacing,"%"]` |  |

| `sj` | `shape3dTopShade` | `range` |  | "50" | "200" | "5" | `(a.state.shape3dTopShade/100).toFixed(2)` |  |

| `sj` | `shape3dLightShade` | `range` |  | "30" | "150" | "5" | `(a.state.shape3dLightShade/100).toFixed(2)` |  |

| `sj` | `shape3dDarkShade` | `range` |  | "20" | "150" | "5" | `(a.state.shape3dDarkShade/100).toFixed(2)` |  |

| `sj` | `shape3dOutline` | `range` |  | "0" | "50" | "5" | `a.state.shape3dOutline` |  |

| `sj` | `discoUniformity` | `range` |  | "0" | "100" | "1" | `a.state.discoUniformity` |  |

| `sj` | `shapesHSpacing` | `range` |  | "40" | "200" | "5" | `[a.state.shapesHSpacing,"%"]` |  |

| `sj` | `shapesVSpacing` | `range` |  | "40" | "200" | "5" | `[a.state.shapesVSpacing,"%"]` |  |

| `sj` | `shapesJitter` | `range` |  | "0" | "100" | "1" | `a.state.shapesJitter` |  |

| `sj` | `shapesThreshold` | `range` |  | "1" | "99" | "1" | `a.state.shapesThreshold` |  |

| `sj` | `shapesPosterize` | `range` |  | "2" | "16" | "1" | `a.state.shapesPosterize` |  |

| `sj` | `fontSize` | `range` |  | v | "80" | "1" | `Math.max(v,a.state.fontSize)` |  |

| `sj` | `stipple-dot-size` | `range` |  | "40" | "200" | 1 | `[a.state.stippleDotSize,"%"]` |  |

| `sj` | `stipple-size-jitter` | `range` |  | "0" | "100" | 1 | `[a.state.stippleSizeJitter,"%"]` |  |

| `sj` | `charOpacity` | `range` |  | "0" | "100" | 1 | `[a.state.charOpacity,"%"]` |  |

| `sj` | `dotGridIntensity` | `range` |  | "0" | "100" | 1 | `[o,"%"]` |  |

| `sy` | `fontSize` | `range` |  | "3" | "80" | "1" | `a.state.fontSize` |  |

| `sy` | `asciiSeed` | `range` |  | "0" | "100" | 1 | `t` |  |

| `sy` | `charOpacity` | `range` |  | "0" | "100" | 1 | `[a.state.charOpacity,"%"]` |  |

| `sN` | `ff-density` | `range` |  | "200" | "6000" | "50" | ``${a.state.ffDensity}`` |  |

| `sN` | `ff-length` | `range` |  | "4" | "120" | 1 | ``${a.state.ffLength}`` |  |

| `sN` | `ff-weight` | `range` |  | "0" | "100" | 1 | ``${a.state.ffWeight}%`` |  |

| `sN` | `ff-swirl` | `range` |  | "0" | "100" | 1 | ``${a.state.ffSwirl}%`` |  |

| `sS` | `en-spacing` | `range` |  | "3" | "20" | 1 | ``${a.state.enSpacing}px`` |  |

| `sS` | `en-wave` | `range` |  | "0" | "100" | 1 | ``${a.state.enWave}%`` |  |

| `sS` | `en-relief` | `range` |  | "0" | "100" | 1 | ``${a.state.enRelief}%`` |  |

| `sS` | `en-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.enContrast}%`` |  |

| `sw` | `wh-grid` | `range` |  | "2" | "6" | 1 | ``${a.state.whGrid}\xd7${a.state.whGrid}`` |  |

| `sw` | `wh-levels` | `range` |  | "2" | "5" | 1 | ``${a.state.whLevels}`` |  |

| `sw` | `wh-contrast` | `range` |  | "0" | "100" | 1 | ``${a.state.whContrast}%`` |  |

| `sw` | `wh-gap` | `range` |  | "0" | "100" | 1 | ``${a.state.whGap}%`` |  |

| `sC` | `sh-cracks` | `range` | Focus | "0" | "100" | 1 | ``${a.state.shCracks}%`` |  |

| `sC` | `sh-spread` | `range` |  | "0" | "100" | 1 | ``${a.state.shSpread}%`` |  |

| `sC` | `sh-seam` | `range` |  | "0" | "100" | 1 | ``${a.state.shSeam}%`` |  |

| `sk` | `scan-spacing` | `range` |  | "2" | "16" | 1 | ``${a.state.scanSpacing}px`` |  |

| `sk` | `scan-dark` | `range` |  | "0" | "100" | 1 | ``${a.state.scanDarkness}%`` |  |

| `sk` | `scan-drift` | `range` |  | "0" | "100" | 1 | ``${a.state.scanDrift}%`` |  |

| `sk` | `scan-thickness` | `range` |  | "1" | "6" | 1 | ``${a.state.scanThickness??1}px`` |  |

| `sk` | `scan-bloom` | `range` |  | "0" | "100" | 1 | ``${a.state.scanBloom??0}%`` |  |

| `sM` | `hatch-scale` | `range` |  | "0" | "100" | 1 | ``${a.state.hatchScale}%`` |  |

| `sM` | `hatch-weight` | `range` |  | "0.5" | "3" | "0.1" | ``${(a.state.hatchWeight??1).toFixed(1)}x`` |  |

| `sM` | `hatch-dark` | `range` |  | "0" | "100" | 1 | ``${a.state.hatchDarkness??50}%`` |  |

| `sM` | `hatch-angle` | `range` |  | "-90" | "90" | 1 | ``${a.state.hatchAngle??0}\xb0`` |  |

| `sP` | `grid-scale` | `range` |  | "0" | "100" | 1 | ``${a.state.gridScale}%`` |  |

| `sP` | `grid-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.gridGlow}%`` |  |

| `sP` | `grid-confine` | `range` |  | "0" | "100" | 1 | `0===a.state.gridConfine?"Off":`${a.state.gridConfine}%`` |  |

| `sP` | `grid-warp` | `range` |  | "0" | "100" | 1 | ``${a.state.gridWarp}%`` |  |

| `sP` | `grid-solve` | `range` |  | "0" | "100" | 1 | ``${a.state.gridSolve}%`` |  |

| `sR` | `led-scale` | `range` |  | "0" | "100" | 1 | ``${a.state.ledScale}%`` |  |

| `sR` | `led-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.ledGlow}%`` |  |

| `sR` | `led-bright` | `range` |  | "0" | "200" | 1 | ``${a.state.ledBrightness??100}%`` |  |

| `sI` | `thermal-sensitivity` | `range` |  | "0" | "100" | 1 | ``${a.state.thermalSensitivity}%`` |  |

| `sI` | `thermal-bleed` | `range` |  | "0" | "100" | 1 | ``${a.state.thermalBleed}%`` |  |

| `sI` | `thermal-noise` | `range` |  | "0" | "100" | 1 | ``${a.state.thermalNoise}%`` |  |

| `sI` | `thermal-scale` | `range` |  | "0" | "100" | 1 | ``${a.state.thermalScale}%`` |  |

| `sI` | `thermal-solarize` | `range` |  | "0" | "100" | 1 | ``${a.state.thermalSolarize}%`` |  |

| `sT` | `beacon-scale` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconScale}%`` |  |

| `sT` | `beacon-spacing` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconSpacing}%`` |  |

| `sT` | `beacon-decay` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconDecay}%`` |  |

| `sT` | `beacon-glow` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconBloomIntensity??45}%`` |  |

| `sT` | `beacon-glow-radius` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconBloomRadius??0}%`` |  |

| `sT` | `beacon-glow-fade` | `range` |  | "0" | "100" | 1 | ``${a.state.beaconBloomOpacity??14}%`` |  |

| `sF` | `emboss-depth` | `range` |  | "0" | "100" | 1 | ``${r.embossDepth??60}%`` |  |

| `sF` | `emboss-sweep` | `range` |  | "-180" | "180" | 1 | ``${r.embossSweep??-45}\xb0`` |  |

| `sF` | `emboss-shine` | `range` |  | "0" | "100" | 1 | ``${r.embossShine??45}%`` |  |

| `sF` | `emboss-detail` | `range` |  | "1" | "6" | 1 | ``${r.embossDetail??1}px`` |  |

| `sO` | `` | `range` |  | t | n | r | `e[l]??0` |  |

| `sq` | `` | `range` |  | t | n | r | `e[l]??0` |  |

| `sV` | `` | `range` |  | a.min | a.max | a.step | `d` |  |

| `sV` | `` | `range` |  | a.min | a.max | a.step | `d` |  |

| `sQ` | `` | `range` |  | t | n | r | `e[l]??0` |  |

| `s5` | `shapes-size` | `range` |  | "3" | "48" | 1 | `c.fontSize??16` |  |

| `s5` | `shapes-h` | `range` |  | "40" | "300" | 1 | ``${c.shapesHSpacing??100}%`` |  |

| `s5` | `shapes-v` | `range` |  | "40" | "300" | 1 | ``${c.shapesVSpacing??100}%`` |  |

| `s5` | `shapes-jitter` | `range` |  | "0" | "100" | 1 | ``${c.shapesJitter??30}%`` |  |

| `s5` | `shapes-threshold` | `range` |  | "0" | "100" | 1 | ``${c.shapesThreshold??50}%`` |  |

| `s5` | `shapes-posterize` | `range` |  | "2" | "12" | 1 | `c.shapesPosterize??4` |  |

| `s2` | `orb-size` | `range` |  | "0" | "100" | 1 | ``${a.state.orbSize}%`` |  |

| `s2` | `orb-refraction` | `range` | Position | "0" | "100" | 1 | ``${a.state.orbRefraction}%`` |  |

| `s2` | `orb-chroma` | `range` |  | "0" | "100" | 1 | ``${a.state.orbChroma}%`` |  |

| `s2` | `orb-rim` | `range` |  | "0" | "100" | 1 | ``${a.state.orbRim??60}%`` |  |

| `s6` | `depthParallax` | `range` |  | "0" | "100" | 1 | `[a.state.depthParallax,"%"]` |  |

| `s6` | `depthParallaxSpeed` | `range` |  | "0" | "100" | 1 | `[a.state.depthParallaxSpeed,"%"]` |  |

| `s6` | `depthFog` | `range` |  | "0" | "100" | 1 | `[a.state.depthFog,"%"]` |  |

| `s6` | `depthScale` | `range` |  | "0" | "100" | 1 | `[a.state.depthScale,"%"]` |  |

| `s7` | `coverage` | `range` |  | "0" | "100" | 1 | `[a.state.coverage,"%"]` |  |

| `s7` | `hideShadows` | `range` |  | "0" | "60" | 1 | `[c,"%"]` |  |

| `s7` | `brightness` | `range` |  | "-100" | "100" | 1 | `a.state.brightness` |  |

| `s7` | `contrast` | `range` |  | "-100" | "100" | 1 | `a.state.contrast` |  |

| `au` | `asciiAnimSpeed` | `range` |  | "0.2" | "3" | "0.1" | `[a.state.asciiAnimSpeed,"x"]` |  |

| `au` | `asciiAnimAmp` | `range` |  | "0" | "1" | "0.05" | `[Math.round(100*a.state.asciiAnimAmp),"%"]` |  |

| `au` | `animSpeed` | `range` |  | "0" | ac.length-1 | "1" | ``${ac[ad(o)]}x`` |  |

| `au` | `animIntensity` | `range` |  | "0" | "100" | 1 | `[a.state.animIntensity,"%"]` |  |

| `au` | `animRandomness` | `range` |  | "0" | "100" | 1 | `[a.state.animRandomness,"%"]` |  |

| `au` | `ditherAnimSpeed` | `range` |  | "1" | "4" | 1 | `[a.state.ditherAnimSpeed,"x"]` |  |

| `am` | `` | `range` |  | "5" | "100" | 1 | `Math.round(100*g.radius)` |  |

| `am` | `` | `range` |  | "0" | "100" | 1 | `Math.round(g.intensity)` |  |

| `am` | `` | `range` |  | "0" | "40" | 1 | `Math.round(g.blur\|\|0)` |  |

| `am` | `` | `range` |  | "0" | "90" | 1 | `Math.round(g.tilt\|\|0)` |  |

| `ag` | `bgBlur` | `range` |  | "0" | "60" | 1 | `[a.state.bgBlur,"px"]` |  |

| `ag` | `bgOpacity` | `range` |  | "0" | "100" | 1 | `[a.state.bgOpacity,"%"]` |  |

| `aj` | `maskBrushSize` | `range` |  | "5" | "100" | 1 | `d` |  |

| `ak` | `overlayOpacity` | `range` |  | "0" | "100" | 1 | `[e,"%"]` |  |

| `ak` | `saturation` | `range` |  | "0" | "200" | 1 | `[r,"%"]` |  |

| `ak` | `vibrance` | `range` |  | "-100" | "100" | 1 | `c` |  |

| `ak` | `hue` | `range` |  | "-180" | "180" | 1 | ``${o}\xb0`` |  |

| `ak` | `gradient-map-amount` | `range` |  | "0" | "100" | 1 | ``${h}%`` |  |

| `ak` | `grayscale` | `range` |  | "0" | "100" | 1 | `[t,"%"]` |  |

| `aM` | `advBlur-amount` | `range` |  | "0" | "100" | 1 | `l.amount` |  |

| `aM` | `advBlur-angle` | `range` |  | "0" | "360" | 1 | `[l.angle,"°"]` |  |

| `aM` | `advBlur-focus` | `range` |  | "0" | "100" | 1 | `l.focus` |  |

| `aM` | `advBlur-progNear` | `range` |  | "0" | "100" | 1 | `l.progNear` |  |

| `aM` | `advBlur-progFar` | `range` |  | "0" | "100" | 1 | `l.progFar` |  |

| `aD` | `` | `range` |  | e.min | e.max | e.step??1 | `h[e.prop]??0` |  |

| `p` | `ditherAlgo` | `select` |  |  |  |  | `e` | `bayer4`=Bayer 4×4; `bayer8`=Bayer 8×8; `bayer16`=Bayer 16×16; `halftone`=Halftone (clu... |

| `p` | `ditherPalette` | `select` |  |  |  |  | `i` | `grey4`=Grey 2-bit (4 levels); `grey8`=Grey 3-bit (8 levels); `gameboy`=Game Boy; `cga0... |

| `p` | `ditherChromaMode` | `select` |  |  |  |  | `a.state.ditherChromaMode` | `luminance`=Luminance only; `perChannel`=Per-channel R/G/B |

| `M` | `crtMask` | `select` |  |  |  |  | `l` | `slot`=Slot Mask; `dots`=Shadow Mask (dots) |

| `F` | `specimenSelected` | `select` |  |  |  |  | `String(o)` | `-1`=None |

| `F` | `specimenOverlay` | `select` |  |  |  |  | `a.state.specimenOverlay\|\|"coords"` | `none`=None |

| `U` | `latticeConnections` | `select` |  |  |  |  | `a.state.latticeConnections\|\|"both"` | `ortho`=Orthogonal; `diag`=Diagonal |

| `ee` | `kcBackground` | `select` |  |  |  |  | `k?"light":"dark"` | `dark`=Dark; `light`=Light paper |

| `ee` | `kcPalette` | `select` |  |  |  |  | `$` |  |

| `ee` | `kcChars` | `select` | Grid Lines |  |  |  | `N` | `blocks`=Blocks; `binary`=Binary; `hex`=Hex; `letters`=Letters; `custom`=Custom |

| `ee` | `kcFont` | `select` |  |  |  |  | `w` | `__upload`=Upload a font… |

| `ee` | `kcColor` | `select` |  |  |  |  | `C?"tint":"source"` | `source`=Photo colours |

| `es` | `blueprintTheme` | `select` |  |  |  |  | `a.state.blueprintTheme\|\|"cyanotype"` | `draft`=Draft Paper; `dark`=Dark Mode; `light`=Light Mode |

| `ea` | `topographyTheme` | `select` |  |  |  |  | `a.state.topographyTheme\|\|"gold"` | `cyberpunk`=Cyberpunk; `topsecret`=Top Secret; `monochrome`=Monochrome; `relief`=Etched... |

| `el` | `prismTheme` | `select` |  |  |  |  | `a.state.prismTheme\|\|"clear"` | `iridescent`=Holographic; `jewel`=Jewel Tones |

| `ei` | `marbleTheme` | `select` |  |  |  |  | `a.state.marbleTheme\|\|"source"` | `monochrome`=Monochrome; `oilspill`=Oil Spill; `goldvein`=Gold Vein |

| `er` | `dreamColorMode` | `select` |  |  |  |  | `a.state.dreamColorMode\|\|"dream"` | `source`=Image Colors; `mono`=Monochrome; `moonlight`=Moonlight; `rose`=Rose; `amber`=A... |

| `er` | `dreamPalette` | `select` |  |  |  |  | `a.state.dreamPalette\|\|"moonlight"` | `rose`=Rose; `amber`=Amber; `mint`=Mint; `violet`=Violet |

| `eu` | `htColorMode` | `select` |  |  |  |  | `t` | `color`=Color (from source) |

| `em` | `forensicsSelected` | `select` |  |  |  |  | `String(r)` | `-1`=None |

| `eW` | `duotonePreset` | `select` |  |  |  |  | `p` | `custom`=Custom palette… |

| `eK` | `mezzoType` | `select` |  |  |  |  | `a.state.mezzoType\|\|"grain"` | `dots`=Fine Dots; `coarse`=Coarse Dots; `lines`=Lines; `strokes`=Strokes |

| `eK` | `mezzoColor` | `select` |  |  |  |  | `a.state.mezzoColor\|\|"mono"` | `saturated`=Saturated; `source`=Source |

| `eV` | `pointShape` | `select` |  |  |  |  | `a.state.pointShape\|\|"circle"` | `square`=Square; `white`=White; `black`=Black; `cream`=Cream; `charcoal`=Charcoal |

| `eV` | `pointBg` | `select` |  |  |  |  | `a.state.pointBg\|\|"white"` | `black`=Black; `cream`=Cream; `charcoal`=Charcoal |

| `eZ` | `distortPolarMode` | `select` |  |  |  |  | `a.state.distortPolarMode\|\|"rect2polar"` | `polar2rect`=Polar → Rect |

| `eQ` | `psortDir` | `select` |  |  |  |  | `a.state.psortDir\|\|"horizontal"` | `vertical`=Vertical |

| `eQ` | `psortKey` | `select` |  |  |  |  | `a.state.psortKey\|\|"brightness"` | `hue`=Hue; `saturation`=Saturation; `red`=Red; `asc`=Ascending; `desc`=Descending |

| `eQ` | `psortOrder` | `select` |  |  |  |  | `a.state.psortOrder\|\|"asc"` | `desc`=Descending |

| `e3` | `chTint` | `select` |  |  |  |  | `a.state.chTint\|\|"steel"` | `gold`=Gold; `copper`=Copper; `mono`=Chrome; `oilslick`=Oil Slick |

| `e6` | `hexOrient` | `select` |  |  |  |  | `a.state.hexOrient\|\|"pointy"` | `flat`=Flat Top; `black`=Black |

| `e6` | `hexGroutColor` | `select` |  |  |  |  | `a.state.hexGroutColor\|\|"black"` | `white`=White |

| `se` | `gmPalette` | `select` |  |  |  |  | `l\|\|"inferno"` | `inferno`=Inferno; `magma`=Magma; `viridis`=Viridis; `sunset`=Sunset; `tealorange`=Teal... |

| `ss` | `sgPattern` | `select` |  |  |  |  | `a.state.sgPattern\|\|"shards"` | `rose`=Rose Window; `lattice`=Lattice; `diamond`=Diamond; `hexagon`=Hexagon; `triangle`... |

| `ss` | `sgColorMode` | `select` |  |  |  |  | `t` | `palette`=Palette (your colours) |

| `sa` | `agScheme` | `select` |  |  |  |  | `a.state.agScheme\|\|"redcyan"` | `greenmagenta`=Green / Magenta; `chromadepth`=ChromaDepth |

| `sn` | `rbMode` | `select` |  |  |  |  | `a.state.rbMode\|\|"zoom"` | `spin`=Spin |

| `so` | `trStyle` | `select` |  |  |  |  | `a.state.trStyle\|\|"arcs"` | `diagonal`=Diagonal; `triangle`=Triangle |

| `so` | `trColor` | `select` |  |  |  |  | `a.state.trColor\|\|"mono"` | `ink`=Ink; `source`=Source |

| `sc` | `ceColor` | `select` |  |  |  |  | `a.state.ceColor\|\|"source"` | `mono`=Mono; `heat`=Heat; `iso`=Isometric; `persp`=Perspective |

| `sc` | `ceProject` | `select` |  |  |  |  | `a.state.ceProject\|\|"iso"` | `persp`=Perspective |

| `sd` | `coKeep` | `select` |  |  |  |  | `r.coInvertMask?"background":"subject"` | `background`=Background; `smooth`=Smooth blur; `dither`=Dither; `ascii`=ASCII |

| `sd` | `coStyle` | `select` |  |  |  |  | `r.coStyle\|\|"smooth"` | `dither`=Dither; `ascii`=ASCII |

| `sj` | `renderMode` | `select` |  |  |  |  | `e` | `dither`=Dither ▦; `block-chars`=Block Characters; `dots`=Dots; `lines`=Lines; `diagona... |

| `sj` | `mosaicShape` | `select` |  |  |  |  | `a.state.mosaicShape` | `wide`=Wide; `tall`=Tall |

| `sj` | `shapesKind` | `select` |  |  |  |  | `a.state.shapesKind` | `circle`=Circle; `triangle`=Triangle; `hexagon`=Hexagon; `octagon`=Octagon; `star`=Star... |

| `sj` | `shapesColorMode` | `select` |  |  |  |  | `a.state.shapesColorMode` | `source`=Sampled from source; `palette`=8-step palette |

| `sj` | `stippleShape` | `select` |  |  |  |  | `J` | `ring`=Ring; `triangle`=Triangle; `square`=Square; `diamond`=Diamond; `hexagon`=Hexagon... |

| `sj` | `schematicColorMode` | `select` |  |  |  |  | `E` | `custom`=Custom |

| `sj` | `charPreset` | `select` |  |  |  |  | `w` | `custom`=Custom |

| `sj` | `blendMode` | `select` |  |  |  |  | `a.state.blendMode` | `overlay`=Overlay; `color-dodge`=Color Dodge; `screen`=Screen; `lighter`=Lighter |

| `sy` | `asciiGlyphKind` | `select` |  |  |  |  | `e` | `chars`=Characters; ``=Custom (randomized) |

| `sy` | `asciiShapeSet` | `select` |  |  |  |  | `p` | ``=Custom (randomized); `ramp`=Ramp (tone → shape); `interleave`=Interleave; `checker`=... |

| `sy` | `asciiMixMode` | `select` |  |  |  |  | `a.state.asciiMixMode` | `interleave`=Interleave; `checker`=Checker; `noise`=Noise scatter; `stack`=Stack all; `... |

| `sy` | `asciiStudioCharPreset` | `select` |  |  |  |  | `sb.flatMap(e=>e.items).find(e=>e.chars===r)?.id??"cu...` |  |

| `sy` | `asciiPalette` | `select` |  |  |  |  | `a.state.asciiPalette` | `extract`=Extract from image |

| `sy` | `blendMode` | `select` |  |  |  |  | `a.state.blendMode` | `overlay`=Overlay; `color-dodge`=Color Dodge; `screen`=Screen; `lighter`=Lighter |

| `sN` | `ffColor` | `select` |  |  |  |  | `a.state.ffColor\|\|"source"` | `mono`=Mono; `ink`=Ink |

| `sS` | `enColor` | `select` |  |  |  |  | `a.state.enColor\|\|"ink"` | `mono`=Mono; `blueprint`=Blueprint; `currency`=Currency |

| `sw` | `whPalette` | `select` |  |  |  |  | `a.state.whPalette\|\|"pop"` | `neon`=Neon; `acid`=Acid; `warm`=Warm |

| `sR` | `ledType` | `select` |  |  |  |  | `o` | `square`=Square SMD; `stripe`=RGB Stripe; `bulb`=Marquee Bulb |

| `sR` | `ledColorMode` | `select` |  |  |  |  | `d` | `source`=Detect from Source |

| `sI` | `thermalPalette` | `select` |  |  |  |  | `a.state.thermalPalette\|\|"rainbow"` | `ironbow`=Ironbow (FLIR); `whitehot`=White Hot; `blackhot`=Black Hot; `lava`=Lava; `arc... |

| `sT` | `beaconColorMode` | `select` |  |  |  |  | `d` | `source`=From source; `white`=White |

| `sF` | `emboss-color` | `select` |  |  |  |  | `r.embossColor??"metal"` | `source`=Source colour |

| `s5` | `shapes-color` | `select` |  |  |  |  | `c.shapesColorMode\|\|"mono"` | `source`=Source; `palette`=Palette |

| `au` | `animType` | `select` |  |  |  |  | `d` | `shimmer`=Shimmer |

| `au` | `animPreset` | `select` |  |  |  |  | `C` | `ripple-in`=Ripple In; `pulse`=Pulse; `cascade-lr`=Cascade Left → Right; `cascade-rl`=C... |

| `au` | `shimmerDir` | `select` |  |  |  |  | `a.state.shimmerDir` | `left`=← Left; `down`=↓ Down; `up`=↑ Up; `downright`=↘ Down-right; `downleft`=↙ Down-le... |

| `au` | `ditherAnimDir` | `select` |  |  |  |  | `a.state.ditherAnimDir` | `left`=← Left; `down`=↓ Down; `up`=↑ Up; `downright`=↘ Down-right; `downleft`=↙ Down-le... |

| `ag` | `bgMode` | `select` |  |  |  |  | `i` | `solid`=Solid Black; `original`=Original Image; `none`=None (Transparent) |

| `aj` | `maskTool` | `select` |  |  |  |  | `c` | `rect`=Rectangle; `ellipse`=Ellipse |

| `ak` | `photo-filter` | `select` |  |  |  |  | `""` |  |

| `ak` | `overlayBlend` | `select` |  |  |  |  | `l` | `multiply`=Multiply; `overlay`=Overlay; `screen`=Screen; `color`=Color; `hue`=Hue; `sat... |

| `ak` | `gradient-map` | `select` |  |  |  |  | `d` | `none`=None; `mono`=Mono; `fire`=Fire; `ice`=Ice; `sepia`=Sepia; `viridis`=Viridis; `ma... |

| `aM` | `advBlur-type` | `select` |  |  |  |  | `l.enabled?l.type:"off"` | `gaussian`=Gaussian; `lens`=Lens; `tilt`=Tilt-Shift; `directional`=Directional; `radial... |



## 8. Event Wiring, Render Invalidation, Media Pipeline, Web Workers & Export Specs

### 8.1 Event Wiring & Render Scheduling (`0bh3r09q91j2s.js` mod `5897` & `81296`)

- Slider `onChange` (`useSlider`): mutates `window.state[key] = parseFloat(val)`, immediately updates `${id}-val.textContent` synchronously, calls `checkAnimState()`, and coalesces React re-renders via `triggerUIUpdateSoon()` (`requestAnimationFrame` singleton).

- Select / Toggle `onChange`: mutates `window.state[key]`, calls `checkAnimState()`, and calls `triggerUIUpdate()` synchronously.

- `checkAnimState()` / `queueRender()`:

  - Static frames (`!playing && !anyAnim`): coalesced to one `requestAnimationFrame` (`et` guard) calling `render(state, outputCanvas, outputCtx, offscreen, maskCanvas, undefined, viewScale)`.

  - Active video or animation (`playing || animated || ditherAnimate || depthParallaxActive || asciiAnimActive`): runs `videoLoop` via `requestAnimationFrame`.

  - Playing `<video>` without overlay motion uses `video.requestVideoFrameCallback` (fallback threshold `100ms` if `rVFC` stalls or unsupported) before calling `await processFrame(state)` + `render(...)`.

  - Non-video procedural animation / depth parallax / animated dither throttles at `ta = 1000 / 33` ms (`~30fps`) when `glUsedRecently(now, 250)` is false, or unthrottled `0ms` when WebGL was recently used.

### 8.2 Media Decoding, Limits & Errors (`0bh3r09q91j2s.js` mod `31273`, `36575`, `38513`, `8202`)

- **Pre-load File Validation (`validateFileBeforeLoad`)**:

  - Video max bytes: `0x9600000` (`150 MB` = `157,286,400` bytes). Error string: `"This video can't be uploaded.\n\nYour file:\n  • File size: <n.toFixed(1)> MB  ✗ (too large)\n\nUpload limits:\n  • Max file size: 150 MB\n\nPlease use a smaller file."`

  - Image max bytes: `0xc800000` (`200 MB` = `209,715,200` bytes). Error: `"This image can't be uploaded.\n\nYour file:\n  • File size: <n.toFixed(0)> MB  ✗ (way too large)\n\nFiles over 200 MB can't even be decoded in the browser. Please use a smaller file."`

- **Post-decode Image Validation (`validateImageResolution`)**:

  - Soft-cap check: file `> 40 MB` (`0x2800000`) OR resolution `> 25,000,000` px (`25` MP).

- **Preview Plate Scaling (`fitPreviewPlate`)**:

  - Phone viewport (`isPhoneViewport()`): `1,200,000` px cap (`12e5`); tablet/desktop: `2,300,000` px cap (`23e5`). Tests rational scale ratios `[3/4, 2/3, 3/5, 1/2, 2/5, 1/3, 3/10, 1/4, 1/5, 1/6, 1/8, 1/10]` before falling back to `Math.sqrt(cap / (w*h))`.

- **Video Cell Sampling (`processFrame`)**: When `mode === "video"` and source exceeds `1.2x` cell grid (`ceil(sourceW / (0.6*fontSize))` x `ceil(sourceH / fontSize)`), draws downsampled directly to cell dims before `getImageData`.

- **Edge Detection Worker (`edgeWorker.1ea1zdgj8m8hb.ts` Verbatim)**:
```ts
// Web Worker for Edge Detection. // // Offloads heavy convolution math from the main thread. Emits the same three // buffers the renderer expects — `edges` (thick magnitude for the soft glow), // `ridge` (1px thinned contour for inked tracing), `dirs` (orientation bin for // glyph choice) — but derives them from a subject-focused pipeline instead of a // bare Sobel pass: // //   1. Gaussian pre-smooth      → kills per-pixel sensor noise before gradients. //   2. Colour structure tensor  → gradient over R,G,B (Di Zenzo), so chroma //                                  edges with flat luma survive. //   3. Tensor integration blur  → smear Jxx/Jyy/Jxy over a window so a pixel's //                                  coherence reflects its NEIGHBOURHOOD, the //                                  basis for telling contours from texture. //   4. Coherence weighting      → contours = one dominant local orientation //                                  (high coherence); texture/noise = mixed //                                  orientations (low coherence) → suppressed. //   5. Coarse-scale gate        → a half-res pass agrees on large silhouettes //                                  and washes out fine texture entirely. //   6. Adaptive floor + NMS     → per-image threshold, then thin to 1px ridges. //   7. Morphological close      → fill speckle gaps in the THICK glow band only //                                  (ridge stays thin, so ink strokes read clean). // // All steps are separable / single-pass and operate on typed arrays — Canvas2D // ImageData in, plain ArrayBuffers out. No DOM, no WebGL, no external libs. const EPS= 1e-6;
function clamp01(x: number): number {
  return x< 0? 0: x> 1? 1: x;
}
function smoothstep(e0: number, e1: number, x: number): number {
  const t= clamp01((x - e0) /(e1 - e0 + EPS));
  return t* t*(3 - 2* t);
}
// Separable Gaussian (5-tap [1 4 6 4 1]/16, σ≈1) with clamped edges. Running it // N times widens the effective σ (≈√N). Writes into `dst`, scratch in `tmp`. function blur5(src: Float32Array, dst: Float32Array, tmp: Float32Array, w: number, h: number, passes= 1): void {
  let from= src;
  for(let p= 0; p< passes; p++) {
    // Horizontal. for(let y= 0; y< h; y++) {
      const row= y* w;
      for(let x= 0; x< w; x++) {
        const x0= x> 1? x - 2: 0, x1= x> 0? x - 1: 0;
        const x3= x< w - 1? x + 1: w - 1, x4= x< w - 2? x + 2: w - 1;
        tmp[row + x]=(from[row + x0] + 4* from[row + x1] + 6* from[row + x] + 4* from[row + x3] + from[row + x4]) / 16;
      }
    }
    // Vertical. for(let y= 0; y< h; y++) {
      const y0=(y> 1? y - 2: 0)* w, y1=(y> 0? y - 1: 0)* w;
      const yc= y* w;
      const y3=(y< h - 1? y + 1: h - 1)* w, y4=(y< h - 2? y + 2: h - 1)* w;
      for(let x= 0; x< w; x++) {
        dst[yc + x]=(tmp[y0 + x] + 4* tmp[y1 + x] + 6* tmp[yc + x] + 4* tmp[y3 + x] + tmp[y4 + x]) / 16;
      }
    }
    from= dst;
    // chain further passes off the result
  }
}
interface TensorResult {
  mag: Float32Array;
  // sqrt of largest tensor eigenvalue (gradient strength) coh: Float32Array;
  // 0..1 anisotropy: how single-directional the local edge is phi: Float32Array;
  // dominant gradient orientation in [0,π)
}
// Colour structure tensor at one resolution. `chans` is [R,G,B] as Float32 0..255, // already split out. Returns smoothed magnitude / coherence / orientation fields. function structureTensor(chans: Float32Array[], w: number, h: number): TensorResult {
  const n= w* h;
  const tmpA= new Float32Array(n);
  const tmpB= new Float32Array(n);
  const sm: Float32Array[]=[new Float32Array(n), new Float32Array(n), new Float32Array(n)];
  // (1) Pre-smooth each channel — gradients of noise are huge; blur first. for(let c= 0; c< 3; c++) blur5(chans[c], sm[c], tmpB, w, h, 1);
  // (2) Accumulate the per-pixel colour structure tensor J = Σ_c ∇c ∇cᵀ. const Jxx= new Float32Array(n), Jyy= new Float32Array(n), Jxy= new Float32Array(n);
  for(let y= 1; y< h - 1; y++) {
    for(let x= 1; x< w - 1; x++) {
      const i= y* w + x;
      let gx= 0, gy= 0;
      // sum tensor across channels (not summing gradients — that cancels opposing // chroma edges; summing outer products keeps every channel's contribution). let jxx= 0, jyy= 0, jxy= 0;
      for(let c= 0; c< 3; c++) {
        const g= sm[c];
        gx= -g[i - w - 1] + g[i - w + 1] + -2* g[i - 1] + 2* g[i + 1] + -g[i + w - 1] + g[i + w + 1];
        gy= -g[i - w - 1] - 2* g[i - w] - g[i - w + 1] + g[i + w - 1] + 2* g[i + w] + g[i + w + 1];
        jxx += gx* gx;
        jyy += gy* gy;
        jxy += gx* gy;
      }
      Jxx[i]= jxx;
      Jyy[i]= jyy;
      Jxy[i]= jxy;
    }
  }
  // (3) Integration scale: blur the tensor fields (two passes, σ≈1.4). This is // what turns coherence into a texture discriminator — a single pixel's tensor // is always rank-1; only over a window does a contour stay aligned while // texture/noise averages toward isotropy. blur5(Jxx, Jxx, tmpA, w, h, 2);
  blur5(Jyy, Jyy, tmpA, w, h, 2);
  blur5(Jxy, Jxy, tmpA, w, h, 2);
  // (4) Eigen-decompose the 2×2 symmetric tensor per pixel. //   λ1,2 = trace/2 ± D,  D = √(((Jxx-Jyy)/2)² + Jxy²) //   mag  = √λ1            (dominant gradient strength) //   coh  = (λ1-λ2)/(λ1+λ2) = 2D/trace   (0=isotropic texture, 1=clean edge) //   φ    = ½·atan2(2Jxy, Jxx-Jyy)        (orientation of max change) const mag= new Float32Array(n), coh= new Float32Array(n), phi= new Float32Array(n);
  for(let i= 0; i< n; i++) {
    const a= Jxx[i], b= Jyy[i], c= Jxy[i];
    const trace= a + b;
    const D= Math.sqrt(((a - b)* 0.5)*((a - b)* 0.5) + c* c);
    const l1= trace* 0.5 + D;
    mag[i]= Math.sqrt(l1> 0? l1: 0);
    coh[i]= trace> EPS?(2* D) / trace: 0;
    let p= 0.5* Math.atan2(2* c, a - b);
    if(p< 0) p += Math.PI;
    // normalise orientation to [0,π) phi[i]= p;
  }
  return {
    mag, coh, phi
  };
}
// Box-average downsample by 2 (cheap anti-aliasing for the coarse scale). function downsample2(src: Float32Array, w: number, h: number, dw: number, dh: number): Float32Array {
  const out= new Float32Array(dw* dh);
  for(let y= 0; y< dh; y++) {
    const sy= y* 2, sy1= Math.min(sy + 1, h - 1);
    for(let x= 0; x< dw; x++) {
      const sx= x* 2, sx1= Math.min(sx + 1, w - 1);
      out[y* dw + x]=(src[sy* w + sx] + src[sy* w + sx1] + src[sy1* w + sx] + src[sy1* w + sx1])* 0.25;
    }
  }
  return out;
}
self.addEventListener('message',(e: MessageEvent)=> {
  const {
    imageData, w, h
  }
  = e.data;
  const src= new Uint8ClampedArray(imageData);
  const n= w* h;
  // Split RGB into planar Float32 channels for the colour tensor. const R= new Float32Array(n), G= new Float32Array(n), B= new Float32Array(n);
  for(let i= 0; i< n; i++) {
    const idx= i* 4;
    R[i]= src[idx];
    G[i]= src[idx + 1];
    B[i]= src[idx + 2];
  }
  // (2-4) Full-resolution colour structure tensor. const full= structureTensor([R, G, B], w, h);
  // (5) Coarse scale: same analysis at half-res. Downsampling box-averages fine // texture into oblivion, so coarse coherence is a confidence map for genuine // large-scale silhouettes. Nearest-upsample its coherence back to full res. const dw= Math.max(1, w>> 1), dh= Math.max(1, h>> 1);
  const cR= downsample2(R, w, h, dw, dh);
  const cG= downsample2(G, w, h, dw, dh);
  const cB= downsample2(B, w, h, dw, dh);
  const coarse= structureTensor([cR, cG, cB], dw, dh);
  const cohCoarseUp= new Float32Array(n);
  for(let y= 0; y< h; y++) {
    const cy= Math.min(y>> 1, dh - 1)* dw;
    for(let x= 0; x< w; x++) {
      cohCoarseUp[y* w + x]= coarse.coh[cy + Math.min(x>> 1, dw - 1)];
    }
  }
  const edges= new Float32Array(n);
  // thick magnitude (soft glow) const ridge= new Float32Array(n);
  // thinned magnitude (inked contour) const dirs= new Uint8Array(n);
  // edge orientation bin (glyph choice) const gbin= new Uint8Array(n);
  // gradient direction bin (NMS neighbours) // (4 cont.) Texture-suppressed magnitude + adaptive-floor statistics. // texWeight gates magnitude by BOTH scales agreeing it is a coherent edge: // fine coherence (smoothstep 0.2→0.6) gives shape, coarse coherence confirms // the structure is large enough to be subject rather than surface detail. const magS= new Float32Array(n);
  let magSum= 0, magSumSq= 0, magCount= 0;
  for(let i= 0; i< n; i++) {
    const fineW= smoothstep(0.2, 0.6, full.coh[i]);
    const coarseW= 0.5 + 0.5* cohCoarseUp[i];
    const m= full.mag[i]* fineW* coarseW;
    magS[i]= m;
    if(m> 0) {
      magSum += m;
      magSumSq += m* m;
      magCount++;
    }
    // Direction bins from the tensor orientation φ (gradient direction). // dirs = edge direction (φ+π/2); gbin = gradient direction (φ) for NMS. const p= full.phi[i];
    const a=(p + Math.PI / 2)% Math.PI;
    dirs[i]= Math.floor(((a + Math.PI / 8)% Math.PI) /(Math.PI / 4))% 4;
    gbin[i]= Math.floor(((p + Math.PI / 8)% Math.PI) /(Math.PI / 4))% 4;
  }
  // (6) Adaptive noise floor. Surviving texture clusters near the mean; real // contours sit far above it. mean + k·std adapts per image instead of a fixed // cutoff that breaks on busy or low-contrast frames. const mean= magCount? magSum / magCount: 0;
  const variance= magCount? Math.max(0, magSumSq / magCount - mean* mean): 0;
  const std= Math.sqrt(variance);
  const noiseFloor= mean + 1.1* std;
  // (6 cont.) Non-maximum suppression along the gradient normal → 1px ridge. // Peak geometry tested on magS; stored value is floor-subtracted so sub-floor // texture peaks collapse to zero. for(let y= 1; y< h - 1; y++) {
    for(let x= 1; x< w - 1; x++) {
      const i= y* w + x;
      const m= magS[i];
      if(m<= noiseFloor) continue;
      let n1: number, n2: number;
      switch(gbin[i]) {
        case 1: n1= magS[i - w + 1];
        n2= magS[i + w - 1];
        break;
        // NE-SW case 2: n1= magS[i - w];
        n2= magS[i + w];
        break;
        // N-S case 3: n1= magS[i - w - 1];
        n2= magS[i + w + 1];
        break;
        // NW-SE default: n1= magS[i - 1];
        n2= magS[i + 1];
        // E-W
      }
      if(m>= n1&& m>= n2) ridge[i]= m - noiseFloor;
    }
  }
  // (6 cont.) Soft-threshold the thick band by the same floor. for(let i= 0; i< n; i++) edges[i]= magS[i]> noiseFloor? magS[i] - noiseFloor: 0;
  // (7) Morphological close (dilate→erode, 3×3) on the THICK glow band only. // Bridges 1px speckle gaps so the glow reads continuous along a contour; // the ridge map is deliberately left thin so inked strokes stay crisp. const dil= new Float32Array(n);
  for(let y= 0; y< h; y++) {
    const y0=(y> 0? y - 1: 0)* w, yc= y* w, y1=(y< h - 1? y + 1: h - 1)* w;
    for(let x= 0; x< w; x++) {
      const x0= x> 0? x - 1: 0, x1= x< w - 1? x + 1: w - 1;
      let mx= edges[yc + x];
      mx= Math.max(mx, edges[y0 + x0], edges[y0 + x], edges[y0 + x1]);
      mx= Math.max(mx, edges[yc + x0], edges[yc + x1]);
      mx= Math.max(mx, edges[y1 + x0], edges[y1 + x], edges[y1 + x1]);
      dil[yc + x]= mx;
    }
  }
  for(let y= 0; y< h; y++) {
    const y0=(y> 0? y - 1: 0)* w, yc= y* w, y1=(y< h - 1? y + 1: h - 1)* w;
    for(let x= 0; x< w; x++) {
      const x0= x> 0? x - 1: 0, x1= x< w - 1? x + 1: w - 1;
      let mn= dil[yc + x];
      mn= Math.min(mn, dil[y0 + x0], dil[y0 + x], dil[y0 + x1]);
      mn= Math.min(mn, dil[yc + x0], dil[yc + x1]);
      mn= Math.min(mn, dil[y1 + x0], dil[y1 + x], dil[y1 + x1]);
      edges[yc + x]= mn;
    }
  }
  // Normalise both maps to 0..1 on the surviving edges (texture already zeroed). let maxEdge= 0;
  for(let i= 0; i< n; i++) if(edges[i]> maxEdge) maxEdge= edges[i];
  if(maxEdge> 0) {
    const inv= 1 / maxEdge;
    for(let i= 0; i< n; i++) {
      edges[i]*= inv;
      ridge[i]*= inv;
    }
  }
  // Transfer buffers back (no main-thread copy of large arrays). self.postMessage( {
    edges: edges.buffer, ridge: ridge.buffer, dirs: dirs.buffer
  }, {
    transfer:[edges.buffer, ridge.buffer, dirs.buffer]
  });
});
```

- **Sketch Pen Plan Worker (`sketchPlanWorker.1g5_qvx28vuu0.ts` Verbatim)**:
```ts
// Web Worker for the Sketch mode's pen plan (engine/sketchDraw.ts). // // buildSketchPlan is a few hundred ms of pure typed-array work at 1280², run // again whenever the image or a Sketch slider changes while animating. Done on // the main thread that was a visible freeze; here it is not. The plan comes // back without its inputs (b1 / b2 / lum), which the caller still holds. import {
  buildSketchPlan
}
from "./sketchDraw";
self.onmessage=(e: MessageEvent)=> {
  const {
    id, b1, b2, lum, w, h, tau, phi, eps, shading, dir
  }
  = e.data;
  const plan= buildSketchPlan(b1, b2, lum, w, h, tau, phi, eps, shading, dir);
  const out= {
    ...plan, b1: null, b2: null, lum: null
  };
  const bufs= new Set<ArrayBuffer>();
  for(const v of Object.values(out)) {
    if(ArrayBuffer.isView(v)) bufs.add(v.buffer as ArrayBuffer);
  }
  (self as unknown as Worker).postMessage( {
    id, plan: out
  },[...bufs]);
};
```

- **Depth Estimation**: `@huggingface/transformers` (`pipeline("depth-estimation", "onnx-community/depth-anything-v2-small", { device: "gpu" in navigator ? "webgpu" : "wasm", dtype: webgpu ? "fp16" : "q8" })`), falls back to WASM (`ort-wasm-simd-threaded.asyncify.*.wasm`), input capped to `1024px` long edge.

### 8.3 Post-Processing Pipeline Order (`applyPostProcessing` in `14oy7epej0wf_.js` mod `82546`)

Exact execution order on output canvas after style render:

1. Color overlay (`overlayOpacity > 0`, `overlayBlend`, `overlayColor`) -> 2. Grayscale (`grayscale > 0`) -> 3. `advBlur` (`dof` / `progressive` / `zoom` / `glassy` / `gaussian` / `directional` / `radial` / `lens` / `tilt`) -> 4. `vignette` -> 5. `scanLines` -> 6. `bloom` -> 7. `chromatic` -> 8. `rgbSplit` -> 9. `crtCurve` -> 10. `glitch` -> 11. `filmGrain` -> 12. `pixelate` -> 13. `halftone` -> 14. Batched GPU WebGL2 Warps (`pinch`, `spherize`, `twirl`, `ripple`, `zigzag`, `polar`, `shear`; flushes prior to next CPU pass or at end) -> 15. `reduceNoise` -> 16. `diffuse` -> 17. `threshold` -> 18. `fragment` -> 19. `ascii` -> 20. `filmDust` -> 21. `sharpen` -> 22. `noise`.

### 8.4 Export Paths, Encoding Parameters, Filenames & MIME Types (`0zz4y88q1ewuj.js`)

- **Counter Filename Helper (`G(ext)`)**: Increments `localStorage["ascii-magic-export-counter"]` (starts at `1`), produces `ascii-magic-${counter}.${ext}` for PNG, JPG, GIF, video MP4, TXT, MD, SVG, JSON, HTML; **Exception**: `exportAnimationMP4` downloads fixed filename `"ascii-animation.mp4"`.

- **Max Caps**: Still image `min(16384, GL_MAX_TEXTURE_SIZE)` px, `100e6` total pixels (`16e6` on iOS); GIF `2048` px dim, `4,000,000` px area; Video MP4 `3840` px width/height (`2560` iOS), max duration capped at `9000` frames (`5` minutes @ `30fps`).

- **Formats**:

  - `png`: `canvas.toBlob(..., "image/png")` + `embedRecipeInPng` `tEXt` chunk (`"asciimagicRecipe"`).

  - `jpg`: `canvas.toBlob(..., "image/jpeg", 0.92)`.

  - `gif`: `gif.js` (`workers: clamp(2..8, hardwareConcurrency-1)`, `quality: 10`, `delay: Math.round(1000/fps)`).

  - `mp4-anim` / `mp4-video`: WebCodecs `VideoEncoder` (`avc1.42001e..640040`, H.264 + AAC `mp4a.40.2` @ `64kbps/ch` via `AudioEncoder`) + `Mp4Muxer.ArrayBufferTarget` (`fastStart: "in-memory"`) + custom ISO BMFF `MP4` demuxer for exact frame extraction.

  - `txt` (`text/plain;charset=utf-8`): trailing whitespace trimmed per row + trailing `\n`.

  - `md` (`text/markdown;charset=utf-8`): ```` ```text\n...\n```\n ````.

  - `svg` (`image/svg+xml;charset=utf-8`): `viewBox="0 0 ${7.2*cols} ${12*rows}"`, `'Courier New', Courier, monospace` `12px`, `<rect fill="${bg}">`, `<tspan>` runs, HTML comment `<!-- Made with ASCII Magic, https://www.ascii-magic.com -->`.

  - `json` (`application/json;charset=utf-8`): `{ format: "ascii-magic/text-grid", version: 1, source: "https://www.ascii-magic.com", cols, rows, background, color?, fps?, frames: [{ lines, colors? }] }`.

  - `html` (`text/html;charset=utf-8`): Standalone document with `<pre class="am">`, `.c{n}` palette classes, plus inline self-playing JS frame loop (`setInterval(show, Math.round(1000/fps))`) when animated.


## 9. Persistence Keys, IndexedDB Schema & URL Parameters

- **URL Query Parameters**: `?r=<recipe:v1:...>` | `?recipe=<presetName>` | `?project=<id>` | `?demo=1` (skip random boot demo) | `?tour=1` | `?visualize=0|1` | `?perf=1` | `?gpu2d=1` | `?webgl=0` | `?buy=credits|pro&qty=&cycle=` | `?onboarding=preview&layout=compact` | `?unlock=1` | `?dev=1` | `?dial=1`.

- **`localStorage` Keys**: `ascii-magic-v2-tour-seen`, `ascii-magic-whatsnew-seen`, `ascii-magic-sessions`, `ascii-magic-last-seen`, `ascii-magic-gizmos-hidden`, `ascii-magic-attribution`, `ascii-magic-export-counter`, `ascii-magic-theme`, `ascii-magic-pro-bg`, `ascii-magic-cancel-reasons`, `ascii-magic-pro-strip-dismissed`, `ascii-magic-export-upsell-shown`, `ascii-magic-shuffle-nudge`, `ascii-magic-inspire-nudge`, `ascii-magic-ai-rated`, `ascii-magic-ai-intent`, `ascii-magic-purchase-intent`, `ascii-magic-gens:<id>`, `ascii-magic-<id>`, `ascii-magic-auth`, `ascii-pro-bg`, `am:favStyles`, `am:userRecipes`, `am:projects` (BroadcastChannel name), `am-visualize`, `am-visualize-layout`, `am-preview-unlock`, `am-60`, `am-61`, `amPerf`, `amGpu2d`, `am_anon_id`, `am_session`, `am_ph`, `am_onboarding_due`, `am_onboarding_done:<id>`, `am_source_ask:<id>`, `am_checkout`, `am_checkout_balance`, `composeDebug`, `depth-note-dismissed`.

- **`sessionStorage` Keys**: `am-buy-deeplink`, `am_pro_source`, `am:currentProject`, `ascii-magic-purchase-intent`.

- **IndexedDB (`indexedDB.open("am-projects", 1)`)**: Object stores `projects` (`keyPath: "id"`, index `"updatedAt"`), `folders` (`keyPath: "id"`), `blobs` (raw uploaded File/Blob storage).
