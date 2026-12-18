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
  const USE_EL = false; // the <audio> path below ignores the silent switch, so it is kept only as a spare
  const AS = navigator.audioSession; let asBack = null, asT = 0;
  // a hero voice that is talking right now must not be cut by the switch: then the game sound simply plays along
  const talking = new Set();
  if (AS && window.HTMLMediaElement) { const op = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () {
    const el = this; talking.add(el); const off = () => talking.delete(el); el.addEventListener("ended", off, { once: true }); el.addEventListener("pause", off, { once: true }); el.addEventListener("error", off, { once: true });
    return op.apply(this, arguments); }; }
  function ambient() { if (!AS || [...talking].some(e => !e.paused && !e.ended)) return; try { if (AS.type !== "ambient") { asBack = AS.type; AS.type = "ambient"; } clearTimeout(asT);
    asT = setTimeout(() => { try { if (asBack && AS.type === "ambient") AS.type = asBack; } catch (e) {} asBack = null; }, 3600); } catch (e) {} }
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
    if (ac.state === "suspended") ac.resume().catch(() => {});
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
      if (IOS && live && !live.__u) { live.__u = 1; try { const b = live.ac.createBuffer(1, 1, 22050), src = live.ac.createBufferSource(); src.buffer = b; src.connect(live.ac.destination); src.start(0); } catch (e) {} }
      return; } if (!pool.length) for (let i = 0; i < 4; i++) { const a = new Audio(); a.setAttribute("playsinline", ""); pool.push(a); }
    pool.forEach(a => { if (a.__u) return; a.__u = 1; try { a.src = SIL; const p = a.play(); p && p.catch && p.catch(() => {}); } catch (e) {} });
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
    const p = PACKS[pk || cur]; if (!p || !p[name] || !ctx()) return;
    last = now; if (USE_EL) return elPlay(pk || cur, name);
    ambient();
    try { p[name](); } catch (e) {}
  }
  window.LailishSFX = {
    play, packs: PACKS, isOn,
    pack(id) { if (id && PACKS[id]) { cur = id; put("lana-sfxpack", id); } return cur; },
    on(v) { if (v != null) put("lana-sfx", v ? "1" : "0"); return get("lana-sfx") !== "0"; },
    vol(v) { if (v != null) { volume = v; if (out) out.gain.value = v; } return volume; },
    unlock() { const c = ctx(); unlockEls(); return c; }, ios: USE_EL
  };
  ["pointerdown", "touchend", "click"].forEach(ev => addEventListener(ev, () => { if (isOn()) { ctx(); unlockEls(); } }, { capture: true, passive: true }));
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

/* splash.js — Lailish opening (Lana 12-17): a short "motion-design" intro every time the app opens.
   Four dots fly in, lock into the logo, the diamond flashes, «Lailish» rises letter by letter, then the city is revealed.
   Sounds are synthesised with Web Audio (whoosh, four plucks, chime, soft boom). Browsers may block sound before the
   first tap; then the intro plays silently. Tap anywhere to skip. Loaded as the FIRST tag in <body>.
   Once per browser session (sessionStorage lana-splash); window.SPLASH_TEST forces it. */
(() => {
  try { if (sessionStorage.getItem("lana-splash") && !window.SPLASH_TEST) return; sessionStorage.setItem("lana-splash", "1"); } catch (e) {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let muted = false; try { muted = localStorage.getItem("lana-mute") === "1"; } catch (e) {}
  const D = [["#a78bfa", -1, -1], ["#7dd3fc", 1, -1], ["#60a5fa", -1, 1], ["#5eead4", 1, 1]];
  const el = document.createElement("div"); el.id = "lSplash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="ls-stars">${Array.from({ length: 40 }, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 2).toFixed(2)}s;--s:${(1 + Math.random() * 2).toFixed(1)}px"></i>`).join("")}</div>
    <div class="ls-mark"><svg class="ls-frame" viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="30" /></svg>
      ${D.map(([c, x, y], i) => `<b class="ls-dot" style="--c:${c};--x:${x};--y:${y};--d:${i * 70}ms"></b>`).join("")}
      <span class="ls-dia"></span><span class="ls-ring"></span><span class="ls-flash"></span></div>
    <div class="ls-name">${[..."Lailish"].map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join("")}</div>
    <div class="ls-tag">English, що звучить живо</div>`;
  const css = document.createElement("style"); css.textContent = `
  #lSplash { position: fixed; inset: 0; z-index: 2147483600; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; overflow: hidden;
    background: radial-gradient(120% 80% at 50% 40%, #241f47 0%, #12101f 55%, #08070f 100%); transition: opacity .6s ease, transform .7s cubic-bezier(.6,0,.4,1), filter .6s; }
  #lSplash.out { opacity: 0; transform: scale(1.12); filter: blur(6px); pointer-events: none; }
  .ls-stars i { position: absolute; width: var(--s); height: var(--s); border-radius: 50%; background: #fff; opacity: 0; animation: lsTw 2.4s ease-in-out infinite; }
  .ls-mark { position: relative; width: 132px; height: 132px; }
  .ls-frame { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); fill: rgba(22,19,42,.9); stroke: rgba(255,255,255,.55); stroke-width: 1.6; stroke-dasharray: 420; stroke-dashoffset: 420; animation: lsDraw .7s .5s cubic-bezier(.6,0,.2,1) forwards, lsFill .5s .9s forwards; fill-opacity: 0; }
  .ls-dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; left: calc(50% - 20px + var(--x) * 22px); top: calc(50% - 20px + var(--y) * 22px); background: var(--c);
    box-shadow: 0 0 24px var(--c), 0 0 60px color-mix(in srgb, var(--c) 50%, transparent); opacity: 0; transform: translate(calc(var(--x) * 46vw), calc(var(--y) * 46vh)) scale(.4);
    animation: lsFly .62s var(--d) cubic-bezier(.2,.9,.25,1.25) forwards, lsGlow 1.4s 1.2s ease-out forwards; }
  .ls-dia { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px; border-radius: 5px; background: #fff; transform: rotate(45deg) scale(0); animation: lsPop .5s .82s cubic-bezier(.3,1.6,.5,1) forwards; box-shadow: 0 0 18px #fff; }
  .ls-ring { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px; border-radius: 50%; border: 2px solid rgba(255,255,255,.9); opacity: 0; animation: lsRing .9s .84s ease-out forwards; }
  .ls-flash { position: absolute; left: 50%; top: 50%; width: 300px; height: 300px; margin: -150px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.55), rgba(125,211,252,.15) 35%, transparent 65%); opacity: 0; animation: lsFlash .7s .84s ease-out forwards; pointer-events: none; }
  .ls-name { display: flex; font: 400 44px Unbounded, Montserrat, system-ui, sans-serif; letter-spacing: .02em; }
  .ls-name span { display: inline-block; opacity: 0; transform: translateY(26px) scale(.9); filter: blur(8px); animation: lsRise .6s calc(1.05s + var(--i) * 55ms) cubic-bezier(.2,.8,.2,1) forwards;
    background: linear-gradient(100deg, #fff 0%, #fff 40%, #c4b5fd 50%, #7dd3fc 56%, #fff 66%, #fff 100%); background-size: 600% 100%; background-position: 100% 0; -webkit-background-clip: text; background-clip: text; color: transparent; }
  .ls-name.shine span { animation: lsShine 1.1s cubic-bezier(.4,0,.2,1) forwards; opacity: 1; transform: none; filter: none; }
  .ls-tag { font: 500 14px Inter, system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.65); opacity: 0; transform: translateY(8px); animation: lsIn .6s 1.65s ease-out forwards; }
  @keyframes lsTw { 50% { opacity: .8; } }
  @keyframes lsFly { 60% { opacity: 1; } to { opacity: 1; transform: none; } }
  @keyframes lsGlow { to { box-shadow: 0 0 10px var(--c); } }
  @keyframes lsDraw { to { stroke-dashoffset: 0; } }
  @keyframes lsFill { to { fill-opacity: 1; stroke: rgba(255,255,255,.18); } }
  @keyframes lsPop { to { transform: rotate(45deg) scale(1); } }
  @keyframes lsRing { 0% { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(9); } }
  @keyframes lsFlash { 0% { opacity: 0; transform: scale(.4); } 25% { opacity: 1; } to { opacity: 0; transform: scale(1.3); } }
  @keyframes lsRise { to { opacity: 1; transform: none; filter: none; } }
  @keyframes lsShine { from { background-position: 100% 0; } to { background-position: 0 0; } }
  @keyframes lsIn { to { opacity: 1; transform: none; } }
  @media (max-width: 720px) { .ls-mark { width: 112px; height: 112px; } .ls-dot { width: 34px; height: 34px; left: calc(50% - 17px + var(--x) * 19px); top: calc(50% - 17px + var(--y) * 19px); } .ls-name { font-size: 38px; } }
  `;
  document.head.appendChild(css); document.body.prepend(el);

  /* ---- sound: all synthesised, nothing to download ---- */
  let ac = null;
  const sound = () => {
    if (muted) return;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const go = () => {
      const t0 = ac.currentTime + .03, out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination);
      const noise = (at, dur, f0, f1, vol) => { const n = ac.sampleRate * dur, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = "bandpass"; f.Q.value = 1.2;
        f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + dur * .6); g.gain.exponentialRampToValueAtTime(.001, at + dur);
        s.connect(f).connect(g).connect(out); s.start(at); s.stop(at + dur); };
      const tone = (at, fr, dur, vol, type = "sine", slide) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(fr, at); if (slide) o.frequency.exponentialRampToValueAtTime(slide, at + dur);
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.001, at + dur); o.connect(g).connect(out); o.start(at); o.stop(at + dur + .02); };
      noise(t0, .55, 300, 4200, .35);                                   // whoosh in
      [659, 784, 988, 1175].forEach((f, i) => { const at = t0 + .42 + i * .07; tone(at, f, .35, .22, "triangle"); tone(at, f * 2, .2, .05); }); // dots land
      tone(t0 + .84, 110, .7, .5, "sine", 42);                          // soft boom
      [1568, 2093, 2637, 3136].forEach((f, i) => tone(t0 + .86 + i * .045, f, 1.1, .07));       // chime
      noise(t0 + 1.0, .9, 2500, 9000, .06);                             // shimmer
      [523, 659, 784].forEach(f => tone(t0 + 1.05, f, 1.6, .06, "sine"));                        // soft chord under the name
      noise(t0 + 2.35, .5, 5000, 400, .18);                             // whoosh out
    };
    if (ac.state === "running") go(); else ac.resume().then(() => ac.state === "running" && go()).catch(() => {});
  };
  sound();

  let done = false;
  const end = () => { if (done) return; done = true; el.classList.add("out"); setTimeout(() => { el.remove(); css.remove(); try { ac && ac.close(); } catch (e) {} }, 750); };
  setTimeout(() => el.querySelector(".ls-name").classList.add("shine"), 2000);
  setTimeout(end, reduce ? 900 : 2700);
  el.addEventListener("pointerdown", end);
  window.LAILISH_SPLASH = { end };
})();
