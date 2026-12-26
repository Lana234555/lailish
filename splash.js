/* Lana 12-19: «коли в мене грає музика і я вмикаю додаток, музика перестає грати — так не має бути».
   On iPhone the page's audio session decides that. "ambient" = Lailish plays ALONG with her music (Spotify, Apple Music…)
   and never pauses it. Every sound in the app keeps it. Only if she turns on Settings → «Голоси в беззвучному режимі»
   (lana-vsilent = 1) do hero voices switch to "playback" for the moment they talk (that one does pause other music). */
(function () { const AS = navigator.audioSession;
  /* 12-19 later: a word she TAPS to hear (🔊 / 🐢 buttons) must always sound, even with the silent switch: for that one line the
     voice takes "playback" (her music pauses only while that word plays). Automatic talk stays "ambient". */
  let loudUntil = 0; const HEAR = "[data-say], [data-slow], .ls-hear, .ls-slow, [data-hear], [data-speak], .say-btn, .spk, [aria-label^='Послухати']";
  ["pointerdown", "touchend", "click"].forEach(ev => addEventListener(ev, e => { try { if (e.target.closest && e.target.closest(HEAR)) loudUntil = Date.now() + 8000; } catch (x) {} }, { capture: true, passive: true }));
  window.LailishAudio = { silentVoices() { try { return localStorage.getItem("lana-vsilent") === "1"; } catch (e) { return false; } }, base: "ambient",
    wantLoud() { return this.silentVoices() || Date.now() < loudUntil; }, keepLoud(ms) { if (Date.now() < loudUntil) loudUntil = Math.max(loudUntil, Date.now() + (ms || 3000)); } };
  try { if (AS && AS.type !== "ambient") AS.type = "ambient"; } catch (e) {} })();
/* sfx.js — Lailish game sounds. All synthesised live with Web Audio: no audio files, nothing copied.
   Three packs to choose from (Lana picks): crystal · arcade · piano.
   API: LailishSFX.play(name)  names: loader, loading, tap, nav, open, toggle, ok, no, coin, star, unlock, levelup, streak
        LailishSFX.pack(id) / LailishSFX.packs / LailishSFX.vol(0..1) */
(function () {
  let ac = null, out = null, verb = null, vg = null, cur = "piano", volume = .8, live = null;
  const R = Math.random;
  /* Lana 12-18: game sounds obey the phone. On an iPhone with the silent switch on they stay quiet (Web Audio, "ambient"),
     while the hero voices (kokoro.js, "playback") still talk. The session type is set to ambient only for the moment
     of a game sound and put back afterwards. */
  const IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || ""));
  const USE_EL = IOS; // Lana 12-18: Web Audio stayed silent inside the app on her iPhone; <audio> works there (hero voices use it)
  const AS = navigator.audioSession; let asBack = null, asT = 0;
  // a hero voice that is talking right now must not be cut by the switch: then the game sound simply plays along
  const talking = new Set();
  if (AS && window.HTMLMediaElement) { const op = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () {
    const el = this; talking.add(el); const off = () => talking.delete(el); el.addEventListener("ended", off, { once: true }); el.addEventListener("pause", off, { once: true }); el.addEventListener("error", off, { once: true });
    return op.apply(this, arguments); }; }
  function ambient() { if (!AS || [...talking].some(e => !e.paused && !e.ended)) return; try { if (AS.type !== "ambient") { asBack = AS.type; AS.type = "ambient"; } clearTimeout(asT);
    asT = setTimeout(() => { try { if (asBack && AS.type !== "ambient") AS.type = "ambient"; } catch (e) {} asBack = null; }, 3600); } catch (e) {} }
  function graph(c) { // master chain for context c (live or offline)
    ac = c; out = c.createGain(); out.gain.value = volume;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    out.connect(comp); comp.connect(c.destination);
    verb = c.createConvolver(); const n = Math.floor(c.sampleRate * 1.6), b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / n, 3); }
    verb.buffer = b; vg = c.createGain(); vg.gain.value = .22; verb.connect(vg); vg.connect(out);
    return { ac, out, verb, vg };
  }
  function ctx() {
    if (USE_EL) return true;
    if (!live) { try { live = graph(new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } }
    ({ ac, out, verb, vg } = live);
    if (ac.state !== "running") ac.resume().catch(() => {}); // iPhone also has "interrupted" (calls, session switches)
    return ac;
  }
  // ---- iPhone path: render → WAV → <audio> pool ----
  const cache = {}, pool = []; let pi = 0;
  function wav(buf) {
    const d = buf.getChannelData(0), d2 = buf.numberOfChannels > 1 ? buf.getChannelData(1) : d; let end = d.length;
    while (end > 2000 && Math.abs(d[end - 1]) < 1e-4 && Math.abs(d2[end - 1]) < 1e-4) end--;
    const sr = buf.sampleRate, ab = new ArrayBuffer(44 + end * 4), v = new DataView(ab), w = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + end * 4, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true); w(36, "data"); v.setUint32(40, end * 4, true);
    for (let i = 0, o = 44; i < end; i++, o += 4) { v.setInt16(o, Math.max(-1, Math.min(1, d[i])) * 32767, true); v.setInt16(o + 2, Math.max(-1, Math.min(1, d2[i])) * 32767, true); }
    return URL.createObjectURL(new Blob([ab], { type: "audio/wav" }));
  }
  function render(pk, name) {
    const key = pk + ":" + name; if (cache[key]) return cache[key];
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return Promise.resolve(null);
    const c = new OAC(2, Math.floor(44100 * (name === "loader" || name === "levelup" ? 3.4 : 2.2)), 44100);
    graph(c); try { PACKS[pk][name](); } catch (e) {}
    return cache[key] = new Promise(res => { const p = c.startRendering(); if (p && p.then) p.then(b => res(wav(b))).catch(() => res(null)); else c.oncomplete = e => res(wav(e.renderedBuffer)); });
  }
  function elPlay(pk, name) {
    if (!pool.length) for (let i = 0; i < 4; i++) { const a = new Audio(); a.setAttribute("playsinline", ""); a.preload = "auto"; pool.push(a); }
    render(pk, name).then(url => { if (!url) return; const a = pool[pi++ % pool.length]; try { a.src = url; a.volume = 1; const p = a.play(); p && p.catch && p.catch(() => {}); } catch (e) {} });
  }
  const SIL = "data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQgAAAAAAAAAAAAAAA==";
  function unlockEls() {
    if (!USE_EL) { // old iPhones open Web Audio only after a tiny sound inside a tap
      if (IOS && live && live.ac.state !== "running") { try { const b = live.ac.createBuffer(1, 1, 22050), src = live.ac.createBufferSource(); src.buffer = b; src.connect(live.ac.destination); src.start(0); } catch (e) {} }
      return; } if (!pool.length) for (let i = 0; i < 4; i++) { const a = new Audio(); a.setAttribute("playsinline", ""); pool.push(a); }
    pool.forEach(a => { if (a.__u || !a.paused) return; try { a.src = SIL; const p = a.play(); if (p && p.then) p.then(() => { a.__u = 1; }).catch(() => {}); else a.__u = 1; } catch (e) {} }); // marked open only when the phone really allowed it
    ["tap", "nav", "ok", "no", "coin", "toggle"].forEach(n => render(cur, n)); }
  const T = () => ac.currentTime + .01;
  function dest(wet) { if (!wet) return out; const g = ac.createGain(); g.connect(out); const s = ac.createGain(); s.gain.value = wet; g.connect(s); s.connect(verb); return g; }
  // basic voice: osc + envelope (+ optional pitch slide, lowpass)
  function tone(at, f, dur, vol, type = "sine", slide, wet = .3, lp = 6000) {
    const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(); const t = T() + at;
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur * .85);
    fl.type = "lowpass"; fl.frequency.value = lp;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(fl); fl.connect(g); g.connect(dest(wet)); o.start(t); o.stop(t + dur + .05);
  }
  // glassy bell: inharmonic partials
  function bell(at, f, dur, vol, wet = .45) { [[1, 1], [2.76, .35], [5.4, .12], [8.93, .05]].forEach(([m, a], i) => tone(at, f * m, dur / (1 + i * .8), vol * a, "sine", 0, wet, 12000)); }
  // marimba / soft key: fundamental + quick 4x partial
  function key(at, f, dur, vol, wet = .25) { tone(at, f, dur, vol, "sine", 0, wet); tone(at, f * 4, dur * .18, vol * .25, "sine", 0, wet); tone(at, f * 2.001, dur * .5, vol * .18, "triangle", 0, wet, 3000); }
  function noise(at, dur, f0, f1, vol, q = 1.2, wet = .2) {
    const n = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = R() * 2 - 1;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = T() + at; s.buffer = b; f.type = "bandpass"; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .5); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest(wet)); s.start(t); s.stop(t + dur);
  }
  const N = m => 440 * Math.pow(2, (m - 69) / 12); // midi → Hz

  const PACKS = {
    /* A — «Кристали»: glass bells and sparkles, echoes the crystal path and the logo diamond */
    crystal: {
      name: "Кристали", about: "Скляні дзвіночки й іскри, як кристали на шляху уроків",
      loader() { noise(0, .7, 400, 5000, .25); [76, 79, 83, 88].forEach((m, i) => bell(.45 + i * .09, N(m), 1.4, .11)); tone(.85, 98, .8, .35, "sine", 45, .1); [88, 91, 95, 100].forEach((m, i) => bell(1.0 + i * .05, N(m), 1.6, .04, .7)); [64, 67, 71, 76].forEach(m => tone(1.1, N(m), 1.8, .045, "sine", 0, .6)); noise(1.1, 1.0, 3000, 9000, .05); },
      loading() { [83, 88].forEach((m, i) => bell(i * .16, N(m), .7, .05, .6)); },
      tap() { bell(0, N(96), .12, .05, .1); },
      nav() { noise(0, .22, 900, 3500, .1, 1.5, .1); bell(.08, N(91), .3, .03); },
      open() { noise(0, .25, 600, 2600, .09); bell(.1, N(88), .4, .05); },
      toggle() { bell(0, N(84), .15, .06, .1); bell(.06, N(91), .2, .05, .1); },
      ok() { bell(0, N(84), .7, .12); bell(.09, N(91), .9, .12); bell(.2, N(96), 1.1, .05, .6); },
      no() { tone(0, N(64), .26, .1, "triangle", N(62), .1, 1800); tone(.13, N(59), .38, .1, "triangle", N(57), .1, 1500); },
      coin() { bell(0, N(95), .35, .09, .2); bell(.07, N(100), .6, .1, .3); },
      star() { [84, 88, 91, 96, 100].forEach((m, i) => bell(i * .06, N(m), .9, .07)); noise(.1, .8, 4000, 11000, .04); },
      unlock() { noise(0, .35, 300, 1200, .12); tone(0, N(48), .3, .2, "sine", N(36), .1); [79, 84, 88].forEach((m, i) => bell(.2 + i * .08, N(m), 1, .08)); },
      levelup() { [72, 76, 79, 84, 88, 91, 96].forEach((m, i) => bell(i * .085, N(m), 1.2, .08)); [60, 64, 67, 72].forEach(m => tone(.6, N(m), 2, .05, "sine", 0, .6)); noise(.55, 1.4, 3000, 12000, .05); tone(.55, 98, .9, .3, "sine", 45, .1); },
      streak() { [88, 92, 95].forEach((m, i) => bell(i * .05, N(m), .6, .07)); noise(0, .5, 1500, 7000, .06); }
    },
    /* B — «Неон-аркада»: bright, bouncy game sounds (soft square & triangle, pitch slides) */
    arcade: {
      name: "Неон-аркада", about: "Яскраві ігрові звуки з «підстрибуванням», як у грі",
      loader() { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => tone(i * .07, N(m), .14, .07, "square", 0, .15, 3500)); tone(.5, N(72), .25, .1, "triangle", N(84), .2); tone(.8, N(84), .5, .09, "square", 0, .3, 4000); tone(.8, N(76), .5, .07, "square", 0, .3, 4000); tone(.8, N(48), .6, .2, "triangle", 0, .1); [91, 96].forEach((m, i) => tone(1.1 + i * .1, N(m), .3, .05, "square", 0, .4, 5000)); },
      loading() { tone(0, N(72), .08, .05, "square", 0, .1, 3000); tone(.12, N(79), .08, .05, "square", 0, .1, 3000); },
      tap() { tone(0, N(84), .05, .05, "square", N(88), 0, 3500); },
      nav() { tone(0, N(67), .14, .07, "triangle", N(79), .1); },
      open() { tone(0, N(60), .16, .08, "triangle", N(72), .15); tone(.06, N(76), .1, .04, "square", 0, .15, 3000); },
      toggle() { tone(0, N(76), .06, .06, "square", 0, 0, 3000); tone(.07, N(83), .08, .06, "square", 0, 0, 3000); },
      ok() { tone(0, N(76), .1, .08, "square", 0, .15, 4000); tone(.09, N(84), .3, .09, "square", 0, .25, 4000); tone(.09, N(88), .3, .04, "triangle", 0, .25); },
      no() { tone(0, N(55), .18, .09, "square", N(50), .1, 1400); tone(.16, N(50), .3, .09, "square", N(43), .1, 1200); },
      coin() { tone(0, N(83), .07, .07, "square", 0, .1, 5000); tone(.07, N(88), .35, .08, "square", 0, .2, 5000); },
      star() { [72, 76, 79, 84, 88].forEach((m, i) => tone(i * .05, N(m), .12, .06, "square", 0, .2, 4500)); tone(.27, N(91), .5, .07, "triangle", 0, .4); },
      unlock() { tone(0, N(48), .12, .12, "square", N(60), .1, 1500); tone(.12, N(60), .12, .1, "square", N(72), .1, 2500); tone(.26, N(79), .4, .08, "square", 0, .3, 4000); tone(.26, N(84), .4, .05, "triangle", 0, .3); },
      levelup() { [60, 64, 67, 72, 67, 72, 76, 79, 84].forEach((m, i) => tone(i * .075, N(m), .14, .07, "square", 0, .2, 4000)); [72, 76, 79, 84].forEach(m => tone(.7, N(m), .9, .05, "square", 0, .45, 3500)); tone(.7, N(48), .9, .16, "triangle", 0, .2); },
      streak() { tone(0, N(60), .4, .08, "sawtooth", N(84), .2, 2500); tone(.3, N(88), .25, .06, "square", 0, .3, 4000); }
    },
    /* C — «Тепле піаніно»: soft keys and marimba, calm and cosy (like the lesson street) */
    piano: {
      name: "Тепле піаніно", about: "М'які клавіші й маримба, спокійно й затишно",
      loader() { noise(0, .6, 300, 2000, .12); [60, 64, 67, 71, 74].forEach((m, i) => key(.25 + i * .11, N(m), 1.6, .12)); [48, 55].forEach(m => key(.85, N(m), 2.2, .1, .4)); [79, 83].forEach((m, i) => key(1.05 + i * .12, N(m), 1.5, .06, .5)); },
      loading() { key(0, N(76), .5, .06); key(.18, N(79), .5, .05); },
      tap() { key(0, N(84), .1, .05, .05); },
      nav() { noise(0, .2, 500, 1800, .07); key(.05, N(79), .3, .05); },
      open() { key(0, N(72), .35, .07); key(.07, N(79), .4, .05); },
      toggle() { key(0, N(76), .2, .06, .05); key(.06, N(81), .25, .05, .05); },
      ok() { key(0, N(76), .6, .11); key(.1, N(83), .9, .11); },
      no() { key(0, N(62), .4, .1, .1); key(.13, N(58), .55, .1, .1); },
      coin() { key(0, N(88), .3, .08); key(.07, N(95), .6, .08); },
      star() { [72, 76, 79, 84, 88].forEach((m, i) => key(i * .08, N(m), 1, .08)); },
      unlock() { key(0, N(55), .5, .12); key(.12, N(62), .5, .1); key(.24, N(71), 1.2, .1); key(.24, N(79), 1.2, .06); },
      levelup() { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => key(i * .1, N(m), 1.4, .1)); [48, 55, 64].forEach(m => key(.75, N(m), 2.4, .08, .5)); },
      streak() { [74, 78, 81, 86].forEach((m, i) => key(i * .06, N(m), .7, .08)); }
    }
  };

  /* Lana 12-26: game clock sounds, the same in every pack: tick (calm), tick2 (last seconds, higher), timeup (alarm) */
  Object.keys(PACKS).forEach(k => Object.assign(PACKS[k], {
    tick() { noise(0, .035, 2600, 2200, .14, 9, .03); tone(0, 1650, .03, .035, "triangle", 0, 0, 4000); },
    tick2() { noise(0, .04, 3600, 3000, .2, 9, .03); tone(0, 2300, .05, .06, "square", 0, 0, 5000); },
    timeup() { [0, .22, .44].forEach(t => tone(t, 1320, .16, .1, "square", 0, .1, 3800)); tone(.7, N(52), .7, .18, "triangle", N(40), .2, 1200); noise(.7, .4, 300, 120, .12, 1, .2); }
  }));
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  // Lana 12-18 13:31 chose «Тепле піаніно» as the app sound: everyone moves to it once, later picks in Settings are kept
  if (get("lana-sfxdef") !== "piano") { put("lana-sfxdef", "piano"); put("lana-sfxpack", "piano"); }
  { const p = get("lana-sfxpack"); if (p && PACKS[p]) cur = p; }
  const isOn = () => get("lana-sfx") !== "0" && !(window.isMuted && window.isMuted()) && !window.appPaused;
  let last = 0;
  // auto = a sound the app picked by itself (tap, page change, answer seen): skipped if something else just played
  function play(name, pk, auto) {
    if (pk === "auto") { pk = null; auto = true; }
    if (!isOn() && !pk) return;
    const now = performance.now(); if (auto && (now - last < 260 || now < 4000)) return; // quiet while the app starts
    const p = PACKS[pk || cur]; if (!p || !p[name]) return;
    ambient(); // switch the session first, then wake the context (a switch can interrupt it)
    if (!ctx()) return;
    last = now; if (USE_EL) return elPlay(pk || cur, name);
    try { p[name](); } catch (e) {}
  }
  window.LailishSFX = {
    play, packs: PACKS, isOn,
    pack(id) { if (id && PACKS[id]) { cur = id; put("lana-sfxpack", id); } return cur; },
    on(v) { if (v != null) put("lana-sfx", v ? "1" : "0"); return get("lana-sfx") !== "0"; },
    vol(v) { if (v != null) { volume = v; if (out) out.gain.value = v; } return volume; },
    unlock() { const c = ctx(); unlockEls(); return c; }, ios: USE_EL, wav, ambient
  };
  ["pointerup", "touchend", "click"].forEach(ev => addEventListener(ev, // iPhone: pointerdown does not count as permission for sound
    () => { if (isOn()) { ctx(); unlockEls(); } }, { capture: true, passive: true }));
  if (window.SFX_PREVIEW) return;

  /* ---------- wiring: the whole app gets sounds without editing every page ---------- */
  // audio may start only after a tap: wake it on the first one

  // taps on buttons, chips, links and toggles
  const TAP = "button, a[href], [data-go], [role=button], [role=tab], summary, .chip, label, input[type=checkbox], input[type=radio], select";
  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest(TAP); if (!el || el.disabled) return;
    if (el.closest("canvas, #lSplash")) return;
    const tog = el.matches("input[type=checkbox], input[type=radio], [aria-pressed]") || el.closest("[data-seg]");
    setTimeout(() => play(tog ? "toggle" : "tap", null, true), 0); // after the page's own handler, so its own sound wins
  }, true);
  // page change
  addEventListener("hashchange", () => play("nav", null, true));

  // right / wrong answers: any answer element that gains ok / no (the app's common feedback classes)
  const OK = /(^|\s)(ok|good|right|correct)(\s|$)/, NO = /(^|\s)(no|bad|badv|wrong|err)(\s|$)/;
  const small = el => el.childElementCount < 12 && (el.textContent || "").length < 160;
  new MutationObserver(list => {
    for (const m of list) {
      const el = m.target, now = el.className, was = m.oldValue || ""; if (typeof now !== "string" || !small(el)) continue;
      if (el.closest("#lSplash, #mBar, nav, .ico-tray")) continue;
      if (OK.test(now) && !OK.test(was)) { play("ok", null, true); return; }
      if (NO.test(now) && !NO.test(was)) { play("no", null, true); return; }
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"], attributeOldValue: true, subtree: true });

  // «Завантажую розділ…» and new sheets / panels opening
  new MutationObserver(list => {
    for (const m of list) for (const n of m.addedNodes) {
      if (n.nodeType !== 1) continue;
      if (n.matches(".ld-wait") || (n.querySelector && n.querySelector(":scope > .ld-wait"))) { play("loading", null, true); return; }
    }
  }).observe(document.body || document.documentElement, { childList: true, subtree: true });

  // rewards: coins, stars, finished lessons, tests and levels (reads the saved progress, like celebrate.js)
  let prev = null, prevS = null; const born = Date.now();
  const snap = A => { const S = A.S || {}, g = S.game || {};
    return { coins: +g.coins || 0, stars: Object.values(g.stars || {}).reduce((a, b) => a + (+b || 0), 0),
      big: Object.values(S.units || {}).filter(u => (u && u.best || 0) >= 70).length + Object.values(S.tests || {}).filter(v => +v >= 70).length }; };
  setInterval(() => {
    const A = window.APP; if (!A || !A.S || document.hidden) return; const s = snap(A);
    if (!prev || A.S !== prevS || Date.now() - born < 5000) { prev = s; prevS = A.S; return; } // first load / sync / import: quiet
    const p = prev; prev = s; if (Math.abs(s.stars - p.stars) > 30) return;
    if (s.big > p.big) return play("levelup");
    if (s.stars > p.stars) return play("star");
    if (s.coins > p.coins) return play("coin");
    if (s.coins < p.coins) return play("unlock"); // spent coins: something opened or was bought
  }, 450);
})();

/* splash.js — Lailish opening. Lana 12-18 picked intro A «Збірка» (After Effects style, sound designed to the frame):
   four dots fly in with panned whooshes and land with plucks, a reverse riser into an impact (boom + flash + ring),
   «Lailish» types in with little ticks, then the camera pushes through the logo into the city with a whoosh.
   Phones play sound only after a touch, so with sound on the intro waits on «Торкнись, щоб увійти»; with sound off
   (all sound / game sounds off) it plays at once, silently. Game-sound rule: respects the iPhone silent switch.
   Once per browser session (sessionStorage lana-splash); window.SPLASH_TEST forces it. */
(() => {
  try { if (sessionStorage.getItem("lana-splash") && !window.SPLASH_TEST) return; sessionStorage.setItem("lana-splash", "1"); } catch (e) {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let muted = false; try { muted = localStorage.getItem("lana-mute") === "1"; } catch (e) {}
  const F = window.LailishSFX, withSound = !muted && (!F || F.isOn());
  const D = [["#a78bfa", -1, -1], ["#7dd3fc", 1, -1], ["#60a5fa", -1, 1], ["#5eead4", 1, 1]];
  const el = document.createElement("div"); el.id = "lSplash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="ls-stars">${Array.from({ length: 40 }, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 2).toFixed(2)}s;--s:${(1 + Math.random() * 2).toFixed(1)}px"></i>`).join("")}</div>
    <div class="ls-gate"><div class="ls-gm">${D.map(([c, x, y]) => `<i style="--c:${c};--x:${x};--y:${y}"></i>`).join("")}</div><span>Торкнись, щоб увійти</span></div>
    <div class="ls-mark">${D.map(([c, x, y], i) => `<b class="ls-dot" style="--c:${c};--x:${x};--y:${y};--d:${i * 110}ms;--r:${(i % 2 ? 1 : -1) * 120}deg"></b>`).join("")}
      <span class="ls-dia"></span><span class="ls-ring"></span><span class="ls-flash"></span></div>
    <div class="ls-name">${[..."Lailish"].map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join("")}</div>
    <div class="ls-tag">English, що звучить живо</div>`;
  const css = document.createElement("style"); css.textContent = `
  #lSplash { position: fixed; inset: 0; z-index: 2147483600; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; overflow: hidden; cursor: pointer;
    -webkit-user-select: none; user-select: none; touch-action: manipulation;
    background: radial-gradient(120% 80% at 50% 40%, #241f47 0%, #12101f 55%, #08070f 100%); transition: opacity .55s ease, filter .55s; }
  #lSplash.out { opacity: 0; filter: blur(6px); pointer-events: none; }
  .ls-stars i { position: absolute; width: var(--s); height: var(--s); border-radius: 50%; background: #fff; opacity: 0; animation: lsTw 2.4s ease-in-out infinite; }
  .ls-gate { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; transition: opacity .2s; }
  .ls-gm { position: relative; width: 70px; height: 70px; animation: lsBr 2.2s ease-in-out infinite; }
  .ls-gm i { position: absolute; width: 28px; height: 28px; border-radius: 50%; background: var(--c); left: calc(50% - 14px + var(--x) * 16px); top: calc(50% - 14px + var(--y) * 16px); box-shadow: 0 0 14px var(--c); }
  .ls-gate span { font: 600 15px Inter, system-ui, sans-serif; letter-spacing: .08em; color: rgba(255,255,255,.82); animation: lsBl 1.6s ease-in-out infinite; }
  #lSplash.run .ls-gate { opacity: 0; pointer-events: none; }
  #lSplash.nogate .ls-gate { display: none; }
  #lSplash:not(.run) .ls-mark, #lSplash:not(.run) .ls-name, #lSplash:not(.run) .ls-tag { visibility: hidden; }
  .ls-mark { position: relative; width: 132px; height: 132px; }
  .ls-dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; left: calc(50% - 20px + var(--x) * 22px); top: calc(50% - 20px + var(--y) * 22px); background: var(--c);
    box-shadow: 0 0 24px var(--c), 0 0 60px color-mix(in srgb, var(--c) 50%, transparent); opacity: 0; }
  .ls-dia { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px; border-radius: 5px; background: #fff; transform: rotate(45deg) scale(0); box-shadow: 0 0 20px #fff; }
  .ls-ring { position: absolute; left: 50%; top: 50%; width: 24px; height: 24px; margin: -12px; border-radius: 50%; border: 2px solid rgba(255,255,255,.9); opacity: 0; }
  .ls-flash { position: absolute; left: 50%; top: 50%; width: 420px; height: 420px; margin: -210px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.7), rgba(125,211,252,.18) 35%, transparent 65%); opacity: 0; pointer-events: none; }
  .ls-name { display: flex; font: 400 44px Unbounded, Montserrat, system-ui, sans-serif; letter-spacing: .02em; color: #fff; }
  .ls-name span { display: inline-block; opacity: 0; }
  .ls-tag { font: 500 13px Inter, system-ui, sans-serif; letter-spacing: .16em; text-transform: uppercase; color: rgba(255,255,255,.65); opacity: 0; }
  #lSplash.run .ls-dot { animation: lsFly .6s var(--d) cubic-bezier(.2,.9,.25,1.25) forwards; }
  #lSplash.run .ls-mark { animation: lsPunch .5s .85s cubic-bezier(.3,1.6,.5,1) both, lsPush .7s 2.55s cubic-bezier(.7,0,.9,.4) forwards; }
  #lSplash.run .ls-dia { animation: lsPop .45s .85s cubic-bezier(.3,1.7,.5,1) forwards; }
  #lSplash.run .ls-ring { animation: lsRing .9s .87s ease-out forwards; }
  #lSplash.run .ls-flash { animation: lsFlash .7s .85s ease-out forwards; }
  #lSplash.run .ls-name span { animation: lsRise .55s calc(1.15s + var(--i) * 60ms) cubic-bezier(.2,.8,.2,1) forwards; }
  #lSplash.run .ls-name { animation: lsOut .45s 2.5s forwards; }
  #lSplash.run .ls-tag { animation: lsIn .6s 1.75s forwards, lsOut .4s 2.5s forwards; }
  @keyframes lsTw { 50% { opacity: .8; } }
  @keyframes lsBr { 50% { transform: scale(1.08); } }
  @keyframes lsBl { 50% { opacity: .45; } }
  @keyframes lsFly { 0% { opacity: 0; transform: translate(calc(var(--x) * 46vw), calc(var(--y) * 46vh)) scale(.3) rotate(var(--r)); } 60% { opacity: 1; } to { opacity: 1; transform: none; } }
  @keyframes lsPunch { 30% { transform: scale(.86); } to { transform: scale(1); } }
  @keyframes lsPush { from { transform: scale(1); } to { transform: scale(14); opacity: 0; filter: blur(6px); } }
  @keyframes lsPop { to { transform: rotate(45deg) scale(1); } }
  @keyframes lsRing { 0% { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(10); } }
  @keyframes lsFlash { 0% { opacity: 0; transform: scale(.4); } 25% { opacity: 1; } to { opacity: 0; transform: scale(1.3); } }
  @keyframes lsRise { 0% { opacity: 0; transform: translateY(24px) scale(.9); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }
  @keyframes lsIn { to { opacity: 1; } }
  @keyframes lsOut { to { opacity: 0; transform: scale(1.15); } }
  @media (max-width: 720px) { .ls-mark { width: 112px; height: 112px; } .ls-dot { width: 34px; height: 34px; left: calc(50% - 17px + var(--x) * 19px); top: calc(50% - 17px + var(--y) * 19px); } .ls-name { font-size: 36px; } }
  @media (prefers-reduced-motion: reduce) { #lSplash.run .ls-dot { animation: lsIn .3s forwards; } #lSplash.run .ls-mark { animation: none; } }
  `;
  document.head.appendChild(css); document.body.prepend(el);

  /* ---- sound design for intro A (synthesised, nothing to download) ---- */
  let ac = null;
  function sound(off) {
    if (off) ac = off; else try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const AS = navigator.audioSession; let back = null; // obey the silent switch like all game sounds, then give the session back to the voices
    try { if (!off && AS && AS.type !== "ambient") { back = AS.type; AS.type = "ambient"; setTimeout(() => { try { if (AS.type !== "ambient") AS.type = "ambient"; } catch (e) {} }, 4200); } } catch (e) {}
    const R = Math.random, N = m => 440 * Math.pow(2, (m - 69) / 12);
    const out = ac.createGain(); out.gain.value = .9; const comp = ac.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 5; out.connect(comp); comp.connect(ac.destination);
    const verb = ac.createConvolver(); { const n = ac.sampleRate * 2.6, b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / n, 2.8); } verb.buffer = b; }
    const vg = ac.createGain(); vg.gain.value = .3; verb.connect(vg); vg.connect(out);
    const nb = (() => { const n = ac.sampleRate * 3, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = R() * 2 - 1; return b; })();
    const bus = (wet, pan) => { const g = ac.createGain(); let n = g; if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); n = p; } n.connect(out); if (wet) { const s = ac.createGain(); s.gain.value = wet; n.connect(s); s.connect(verb); } return g; };
    const tone = (t, f, d, v, type = "sine", to, wet = .3, pan = 0, lp = 8000) => { const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d * .9);
      fl.type = "lowpass"; fl.frequency.value = lp; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(fl); fl.connect(g); g.connect(bus(wet, pan)); o.start(t); o.stop(t + d + .05); };
    const sw = (t, d, f0, f1, v, { q = 1.4, att = .5, wet = .25, pan = 0, pan1 = null, type = "bandpass" } = {}) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d * att); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g);
      let n = g; if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.setValueAtTime(pan, t); if (pan1 != null) p.pan.linearRampToValueAtTime(pan1, t + d); g.connect(p); n = p; } n.connect(out); if (wet) { const w = ac.createGain(); w.gain.value = wet; n.connect(w); w.connect(verb); } s.start(t, R() * 1.5); s.stop(t + d); };
    const boom = (t, v, f) => { tone(t, f, 1.1, v, "sine", 32, .05); tone(t, f * 2, .25, v * .35, "triangle", f * .6, .05, 0, 1200); sw(t, .35, 3000, 200, v * .35, { type: "lowpass", q: .7, att: .02, wet: .3 }); };
    const bell = (t, f, d, v, pan = 0) => [[1, 1], [2.76, .32], [5.4, .1], [8.9, .04]].forEach(([m, a], i) => tone(t, f * m, d / (1 + i * .8), v * a, "sine", 0, .5, pan, 14000));
    const go = () => { const t = ac.currentTime + .06;
      D.forEach(([c, x], i) => { const at = t + i * .11; sw(at, .5, 500, 5000, .22, { att: .85, pan: x * .9, pan1: x * .2, q: 2 }); tone(at + .38, N(76 + [0, 3, 7, 12][i]), .45, .16, "triangle", 0, .35, x * .4, 5000); });
      sw(t + .35, .5, 1500, 12000, .18, { type: "highpass", att: .97, q: .5, wet: .4 });
      boom(t + .85, 1, 95); bell(t + .86, N(88), 1.6, .1); bell(t + .9, N(95), 1.6, .06, .3); [64, 67, 71, 76].forEach(m => tone(t + .86, N(m), 1.8, .05, "sine", 0, .7));
      sw(t + .88, 1.2, 4000, 12000, .07, { att: .1, q: .8, wet: .6 });
      [..."Lailish"].forEach((_, i) => tone(t + 1.15 + i * .06, N(96 + (i % 3) * 2), .06, .05, "square", 0, .15, (i - 3) / 4, 6000));
      sw(t + 2.45, .55, 300, 7000, .4, { att: .8, q: 1 }); tone(t + 2.95, 60, .6, .5, "sine", 30, .1); sw(t + 2.95, .6, 6000, 300, .15, { att: .05 }); };
    try { const b = ac.createBuffer(1, 1, 22050), src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(0); } catch (e) {} // iPhone unlock
    if (off) return go();
    if (ac.state === "running") go(); else { let ok = false; const g2 = () => { if (!ok && ac.state === "running") { ok = true; go(); } };
      ac.resume().then(g2).catch(() => {}); ac.onstatechange = g2; }
  }

  let done = false, started = false;
  const end = () => { if (done) return; done = true; el.classList.add("out"); setTimeout(() => { el.remove(); css.remove(); try { ac && ac.close(); } catch (e) {} }, 650); };
  // iPhone: the intro sound is rendered while the gate shows and played through <audio> on the tap (Web Audio is silent there)
  let introUrl = null;
  if (withSound && F && F.ios && !reduce) try {
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = new OAC(2, Math.floor(44100 * 3.8), 44100); sound(c); ac = null;
    const fin = b => { try { introUrl = F.wav(b); } catch (e) {} }, pr = c.startRendering(); if (pr && pr.then) pr.then(fin).catch(() => {}); else c.oncomplete = e => fin(e.renderedBuffer);
  } catch (e) {}
  const playIntro = () => {
    if (introUrl) { try { F.ambient && F.ambient(); const a = new Audio(introUrl); a.setAttribute("playsinline", ""); const pr = a.play(); pr && pr.catch && pr.catch(() => {}); return; } catch (e) {} }
    sound();
  };
  const start = (audio) => { if (started) return; started = true; if (audio) playIntro(); requestAnimationFrame(() => el.classList.add("run")); setTimeout(end, reduce ? 1400 : 3000); };
  // iPhone counts only touchend / pointerup / click as permission for sound (not pointerdown)
  let t0 = 0; const tap = () => { if (!started) { t0 = Date.now(); start(withSound); } else if (Date.now() - t0 > 700) end(); }; // one tap fires both pointerup and click
  ["pointerup", "touchend", "click"].forEach(ev => el.addEventListener(ev, tap));
  // Lana 12-18 14:21: keep «Торкнись, щоб увійти» (it is the only way phones allow the intro sound)
  if (!withSound) start(false); // no sound wanted: no need to wait for a tap
  window.LAILISH_SPLASH = { end };
})();
