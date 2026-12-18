/* kokoro.js — Lailish live character voices (Lana 12-18: natural, gentle, with emotion, a DIFFERENT voice for every hero,
   and the same on phone and computer). Kokoro-82M (Apache-2.0) runs on the device in kokoro/worker.js; the model downloads once
   (~92 MB, then the browser keeps it). English only: Ukrainian parts are read by voice.js with a Ukrainian voice.
   API: KOKORO.say(text, hero, rate) → Promise<bool> (false = engine not ready / failed, caller falls back), KOKORO.stop(), KOKORO.ready() */
(() => {
  const PARTS = 5;
  // hero → [voice file, speed, accent a=American b=British]. Nova B, Mira B, Sol A chosen by Lana 12-18.
  const HERO = { nova: [1.05, "a"], mira: [.9, "a"], sol: [.92, "a"], kai: [1, "a"], leo: [1.1, "a"], bea: [.92, "a"], tom: [1, "b"], zara: [1.1, "a"], pip: [.92, "b"], lumi: [1.05, "b"], li: [1, "a"] };
  const base = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "") + "kokoro/";
  let w = null, state = "off", readyP = null, seq = 0, gen = 0, ctx = null, src = null; const wait = {}, cache = new Map();
  function start() {
    if (readyP) return readyP;
    readyP = new Promise(res => {
      try { w = new Worker(base + "worker.js"); } catch (e) { state = "fail"; res(false); return; }
      state = "loading";
      w.onmessage = e => { const d = e.data;
        if (d.type === "ready") { state = "ready"; res(true); document.dispatchEvent(new CustomEvent("kokoro-ready")); }
        else if (d.type === "error") { state = "fail"; res(false); }
        else if (d.type === "progress") document.dispatchEvent(new CustomEvent("kokoro-progress", { detail: d.done / d.parts }));
        else if (d.type === "audio" && wait[d.id]) { wait[d.id](d.audio || null); delete wait[d.id]; } };
      w.onerror = () => { state = "fail"; res(false); };
      w.postMessage({ type: "init", parts: PARTS });
    });
    return readyP;
  }
  const heroOf = h => (h && HERO[h] ? h : "li");
  let busy = 0; const pre = []; const inflight = new Map();
  function synth(text, hero, rate) {
    const k = hero + "|" + rate + "|" + text; if (cache.has(k)) return Promise.resolve(cache.get(k)); if (inflight.has(k)) return inflight.get(k);
    const [sp, lang] = HERO[hero], id = ++seq; busy++;
    const p = new Promise(res => { wait[id] = a => { busy--; inflight.delete(k); if (a && a.length) { cache.set(k, a); if (cache.size > 200) cache.delete(cache.keys().next().value); } res(a); setTimeout(pump, 30); };
      w.postMessage({ type: "gen", id, text, hero, speed: Math.min(1.5, Math.max(.6, sp * (rate || 1))), lang }); });
    inflight.set(k, p); return p;
  }
  /* Lana 12-18: no waiting — words and sentences that are on screen are prepared quietly while nothing else is speaking,
     so a tap plays them at once */
  function pump() { if (state !== "ready" || busy || !pre.length) return; const [t, h] = pre.shift(); synth(t, h, 1); }
  function prefetch(texts, hero) { if (state !== "ready") return; hero = heroOf(hero);
    texts.forEach(t => { t = String(t || "").replace(/\s+/g, " ").trim(); if (!t || t.length > 160 || /[А-Яа-яІіЇїЄєҐґ]/.test(t)) return; const k = hero + "|1|" + t; if (cache.has(k) || pre.some(x => x[0] === t && x[1] === hero)) return; pre.push([t, hero]); });
    if (pre.length > 40) pre.splice(0, pre.length - 40); pump(); }
  function play(a, my) {
    return new Promise(res => {
      if (my !== gen || !a || !a.length) return res(my === gen);
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume();
        const b = ctx.createBuffer(1, a.length, 24000); b.copyToChannel ? b.copyToChannel(a, 0) : b.getChannelData(0).set(a);
        src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.onended = () => res(my === gen); src.start(); } catch (e) { res(false); }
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
  function stopSrc() { try { src && src.stop(); } catch (e) {} src = null; }
  function stop() { gen++; stopSrc(); }
  let pfT = 0;
  const scan = () => { clearTimeout(pfT); pfT = setTimeout(() => { try { if (state !== "ready" || document.hidden) return; let hero = "li"; try { hero = String(window.APP.MASCOT.id()).replace(/^3d-/, ""); } catch (e) {}
    const ts = [...document.querySelectorAll("[data-say],[data-slow]")].filter(e => e.getClientRects().length).slice(0, 24).map(e => e.dataset.say || e.dataset.slow);
    prefetch(ts, hero); } catch (e) {} }, 700); };
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("kokoro-ready", scan);
  // unlock audio on the first tap (phones only play sound after a touch)
  document.addEventListener("pointerdown", function un() { document.removeEventListener("pointerdown", un, true); try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) {} }, true);
  window.KOKORO = { prefetch, _synth: (t, h, r) => synth(t, heroOf(h), r), say, stop, start, ready: () => state === "ready", state: () => state, heroes: Object.keys(HERO) };
})();
