/* kokoro.js — Lailish live character voices (Lana 12-18: natural, gentle, with emotion, a DIFFERENT voice for every hero,
   and the same on phone and computer). Kokoro-82M (Apache-2.0) runs on the device in kokoro/worker.js; the model downloads once
   (~92 MB, then the browser keeps it). English only: Ukrainian parts are read by voice.js with a Ukrainian voice.
   API: KOKORO.say(text, hero, rate) → Promise<bool> (false = engine not ready / failed, caller falls back), KOKORO.stop(), KOKORO.ready() */
(() => {
  const PARTS = 5;
  // hero → [voice file, speed, accent a=American b=British]. Nova B, Mira B, Sol A chosen by Lana 12-18.
  // Lana 12-18: each hero sounds like its own TYPE of person (age, temperament) → [speed, accent a/b, pitch]. Mixes in lailish-voices/tools/heroes.json
  const HERO = { nova: [1.05, "a", 1], mira: [.9, "a", 1.03], sol: [.92, "a", .97], kai: [1, "a", 1], leo: [1.12, "a", 1.12], bea: [.9, "a", 1.1], tom: [1.04, "b", 1.03], zara: [1.1, "a", .93], pip: [.9, "b", .88], lumi: [1.05, "b", 1.07], li: [1.05, "a", 1.15] };
  const base = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "") + "kokoro/";
  let w = null, state = "off", readyP = null, seq = 0, gen = 0, ctx = null, src = null; const wait = {}, cache = new Map();
  function start() {
    if (readyP) return readyP;
    readyP = new Promise(res => {
      try { w = new Worker(base + "worker.js"); } catch (e) { state = "fail"; res(false); return; }
      state = "loading";
      w.onmessage = e => { const d = e.data;
        if (d.type === "ready") { // warm-up: a device that cannot make one short phrase in 20 s keeps its old voice, so nobody waits
          state = "ready"; const t0 = performance.now();
          synth("Hi.", "li", 1).then(a => { const ms = performance.now() - t0; if (!a || !a.length || ms > 20000) { state = "fail"; window.KOKORO_ERR = window.KOKORO_ERR || "slow " + Math.round(ms); document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: (a && a.length ? "цей пристрій створював фразу " + Math.round(ms / 1000) + " с" : "фразу не створено: " + (window.KOKORO_ERR || "без відповіді")) })); res(false); }
            else { window.KOKORO_MS = Math.round(ms); res(true); document.dispatchEvent(new CustomEvent("kokoro-ready")); } }); }
        else if (d.type === "error") { state = "fail"; window.KOKORO_ERR = d.msg; res(false); document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: d.msg })); }
        else if (d.type === "progress") document.dispatchEvent(new CustomEvent("kokoro-progress", { detail: d.done / d.parts }));
        else if (d.type === "audio" && wait[d.id]) { if (d.error) { window.KOKORO_ERR = d.error; document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: d.error })); } window.KOKORO_GENMS = d.ms; wait[d.id](d.audio || null); delete wait[d.id]; } };
      w.onerror = e => { state = "fail"; window.KOKORO_ERR = String(e && e.message || "worker"); document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: window.KOKORO_ERR })); res(false); };
      w.postMessage({ type: "init", parts: PARTS, size: 92361271 });
    });
    return readyP;
  }
  const heroOf = h => (h && HERO[h] ? h : "li");
  let busy = 0; const pre = []; const inflight = new Map();
  function synth(text, hero, rate) {
    const k = hero + "|" + rate + "|" + text; if (cache.has(k)) return Promise.resolve(cache.get(k)); if (inflight.has(k)) return inflight.get(k);
    const [sp, lang, pt] = HERO[hero], id = ++seq; busy++;
    const p = new Promise(res => { wait[id] = a => { busy--; inflight.delete(k); if (a && a.length) { a.pitch = pt || 1; cache.set(k, a); if (cache.size > 200) cache.delete(cache.keys().next().value); } res(a); setTimeout(pump, 30); };
      w.postMessage({ type: "gen", id, text, hero, speed: Math.min(1.6, Math.max(.55, sp * (rate || 1) / (pt || 1))), lang }); // played back at the hero pitch, so the pace stays right
      // a phone that runs out of memory kills the worker silently: give up after 25 s so the old voice can speak
      setTimeout(() => { if (wait[id]) { wait[id](null); delete wait[id]; window.KOKORO_ERR = "timeout"; document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: "голос не встиг (25 с)" })); } }, 25000); });
    inflight.set(k, p); return p;
  }
  /* Lana 12-18: no waiting — words and sentences that are on screen are prepared quietly while nothing else is speaking,
     so a tap plays them at once */
  function pump() { if (state !== "ready" || busy || !pre.length) return; const [t, h] = pre.shift(); synth(t, h, 1); }
  function prefetch(texts, hero) { if (state !== "ready") return; hero = heroOf(hero);
    texts.forEach(t => { t = String(t || "").replace(/\s+/g, " ").trim(); if (!t || t.length > 160 || /[А-Яа-яІіЇїЄєҐґ]/.test(t)) return; const k = hero + "|1|" + t; if (cache.has(k) || pre.some(x => x[0] === t && x[1] === hero)) return; pre.push([t, hero]); });
    if (pre.length > 40) pre.splice(0, pre.length - 40); pump(); }
  /* Lana 12-18 (iPhone: "can't listen"): Web Audio is silent on iPhones in silent mode and needs a fresh tap, so the sound
     plays through one <audio> element that the first tap unlocks; audioSession "playback" also ignores the silent switch */
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
  const el = new Audio(); el.preload = "auto"; el.setAttribute("playsinline", ""); let url = null;
  function wav(a) {
    const n = a.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), w4 = (o, t) => { for (let i = 0; i < 4; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    w4(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); w4(8, "WAVE"); w4(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 24000, true); v.setUint32(28, 48000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w4(36, "data"); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, a[i])) * 32767, true);
    return new Blob([b], { type: "audio/wav" });
  }
  function play(a, my) {
    return new Promise(res => {
      if (my !== gen || !a || !a.length) return res(my === gen);
      try { if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(wav(a)); el.onended = () => res(my === gen); el.onerror = () => res(false); el.src = url; const pr = a.pitch || 1; el.preservesPitch = el.webkitPreservesPitch = el.mozPreservesPitch = false; el.playbackRate = el.defaultPlaybackRate = pr;
        const p = el.play(); if (p && p.catch) p.catch(err => { document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: "звук: " + (err && err.name || err) })); res(false); }); setTimeout(() => res(my === gen), a.length / 24 / (a.pitch || 1) + 3000); } catch (e) { res(false); }
    });
  }
  // sentences: generate the next one while the current one plays
  const sentences = t => (String(t).match(/[^.!?…]+[.!?…]+["”']?|\S[^.!?…]*$/g) || [t]).map(s => s.trim()).filter(Boolean).flatMap(s => s.length > 300 ? s.split(/(?<=[,;:])\s+/) : [s]);
  async function say(text, hero, rate = 1) {
    text = String(text || "").replace(/\s+/g, " ").trim(); if (!text) return true;
    if (state !== "ready") { start(); return false; }
    hero = heroOf(hero); const my = ++gen; stopSrc();
    const ss = sentences(text); let next = synth(ss[0], hero, rate);
    for (let i = 0; i < ss.length; i++) { const a = await next; if (my !== gen) return true; next = i + 1 < ss.length ? synth(ss[i + 1], hero, rate) : null; if (!a) return false; await play(a, my); if (my !== gen) return true; }
    return true;
  }
  function stopSrc() { try { el.pause(); } catch (e) {} }
  function stop() { gen++; stopSrc(); }
  let pfT = 0;
  const scan = () => { clearTimeout(pfT); pfT = setTimeout(() => { try { if (state !== "ready" || document.hidden) return; let hero = "li"; try { hero = String(window.APP.MASCOT.id()).replace(/^3d-/, ""); } catch (e) {}
    const ts = [...document.querySelectorAll("[data-say],[data-slow]")].filter(e => e.getClientRects().length).slice(0, 24).map(e => e.dataset.say || e.dataset.slow);
    prefetch(ts, hero); } catch (e) {} }, 700); };
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("kokoro-ready", scan);
  // unlock audio on the first tap (phones only play sound after a touch)
  const unlock = () => { try { el.src = URL.createObjectURL(wav(new Float32Array(2400))); const p = el.play(); p && p.catch && p.catch(() => {}); } catch (e) {} };
  document.addEventListener("pointerdown", function un() { document.removeEventListener("pointerdown", un, true); unlock(); }, true);
  window.KOKORO = { prefetch, _synth: (t, h, r) => synth(t, heroOf(h), r), say, stop, start, ready: () => state === "ready", state: () => state, heroes: Object.keys(HERO) };
})();
