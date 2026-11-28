/* am-track.js — first-party analytics client for ASCII Magic.
 *
 * Same-origin, no third party, no cookies, ~2KB. Exposes one function:
 *
 *     amTrack('export_completed', { format: 'png', scale: 2, ms: 1840 })
 *
 * WHY EVERY STORAGE READ IS WRAPPED
 * A user reported the upload button dead until they reset Chrome. The most
 * likely cause is a localStorage read throwing during boot (corrupt value,
 * quota exceeded, or storage blocked entirely in some privacy modes) and
 * killing initialisation before the upload handler was ever attached. The
 * button then looks completely normal and does nothing.
 *
 * So: storage is treated as a service that can fail, not as a variable. Every
 * access goes through safeGet/safeSet, a failure degrades to an in-memory id
 * for the session, and analytics can never be the reason the editor fails to
 * start. If this file throws, the app must still work.
 */
(function () {
  'use strict';

  var ENDPOINT = '/api/track';
  var KEY_ANON = 'am_anon_id';
  var KEY_SESS = 'am_session';
  var KEY_AUTH = 'ascii-magic-auth'; // Supabase session (storageKey in lib/supabase.ts), read-only
  var SESSION_GAP_MS = 30 * 60 * 1000; // 30 min idle starts a new session

  // Memory fallback for when storage is unavailable. Analytics degrades to
  // per-pageview instead of per-visitor; nothing breaks.
  var mem = {};
  var storageOk = true;

  function safeGet(k) {
    if (!storageOk) return mem[k] || null;
    try {
      return window.localStorage.getItem(k);
    } catch (e) {
      storageOk = false;               // stop retrying, every call would throw
      return mem[k] || null;
    }
  }

  function safeSet(k, v) {
    mem[k] = v;
    if (!storageOk) return;
    try {
      window.localStorage.setItem(k, v);
    } catch (e) {
      storageOk = false;
    }
  }

  function uuid() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      var b = new Uint8Array(16);
      crypto.getRandomValues(b);
      return Array.prototype.map.call(b, function (x) {
        return ('0' + x.toString(16)).slice(-2);
      }).join('');
    } catch (e) {
      // crypto missing or blocked. Not cryptographic, just needs to be unique
      // enough to separate one browser from another.
      return 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    }
  }

  function anonId() {
    var id = safeGet(KEY_ANON);
    // Validate rather than trust: a corrupt value is exactly the kind of thing
    // that was suspected of killing boot in the first place.
    if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
      id = uuid();
      safeSet(KEY_ANON, id);
    }
    return id;
  }

  function sessionId() {
    var now = Date.now();
    var raw = safeGet(KEY_SESS);
    var id, last;
    if (raw) {
      var parts = String(raw).split('|');
      id = parts[0];
      last = parseInt(parts[1], 10);
    }
    if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id) || !last || (now - last) > SESSION_GAP_MS) {
      id = uuid();
    }
    safeSet(KEY_SESS, id + '|' + now);
    return id;
  }

  /**
   * sendBeacon survives page unload, which a fetch does not. An export that
   * finishes as the user closes the tab is exactly the event we most want and
   * would otherwise most often lose.
   */
  function send(payload) {
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: 'application/json' });
        if (navigator.sendBeacon(ENDPOINT, blob)) return;
      }
    } catch (e) { /* fall through to fetch */ }
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: body,
        keepalive: true,
      }).catch(function () {});
    } catch (e) { /* telemetry must never throw into the caller */ }
  }

  /**
   * The signed-in account id, read from the Supabase session the app persists
   * in localStorage (storageKey "ascii-magic-auth", see lib/supabase.ts).
   *
   * READ-ONLY: this file never writes that key. Stamping the account onto each
   * event is what lets "active" be measured accurately, usage of ANY effect,
   * including the free ones that never touch the server, is now tied to the
   * account. We take only the opaque user id (a uuid), never the email, so no
   * address ever reaches the events table.
   */
  function userId() {
    try {
      var raw = safeGet(KEY_AUTH);
      if (!raw) return null;
      var s = JSON.parse(raw);
      var u = (s && (s.user
        || (s.currentSession && s.currentSession.user)
        || (s.session && s.session.user))) || null;
      var id = u && u.id;
      return (typeof id === 'string' && /^[0-9a-fA-F-]{16,64}$/.test(id)) ? id : null;
    } catch (e) { return null; }
  }

  function track(name, props) {
    try {
      if (!name || !/^[a-z0-9_]{1,40}$/i.test(name)) return;
      var p = props && typeof props === 'object' ? props : {};
      var uid = userId();
      if (uid && p.uid == null) p.uid = uid; // stamp the signed-in account (pseudonymous)
      send({
        event: name,
        props: p,
        v: anonId(),
        s: sessionId(),
        path: location.pathname + location.search,
        ref: document.referrer || '',
      });
    } catch (e) { /* never let analytics break a feature */ }
  }

  window.amTrack = track;

  /**
   * Catch the boot failure this file was partly written to diagnose. If the
   * editor throws during initialisation, we want to know the reason and how
   * often, instead of hearing it from one user who happened to email.
   */
  try {
    window.addEventListener('error', function (e) {
      track('js_error', {
        msg: String((e && e.message) || '').slice(0, 180),
        src: String((e && e.filename) || '').slice(0, 120),
        line: (e && e.lineno) || 0,
      });
    });
    window.addEventListener('unhandledrejection', function (e) {
      var r = e && e.reason;
      track('js_rejection', {
        msg: String((r && r.message) || r || '').slice(0, 180),
      });
    });
    if (!storageOk) track('storage_blocked', {});
  } catch (e) { /* ignore */ }
})();
