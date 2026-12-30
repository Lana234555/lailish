/* kokoro.js — Lailish live character voices (Lana 12-18: natural, gentle, with emotion, a DIFFERENT voice for every hero,
   and the same on phone and computer). Kokoro-82M (Apache-2.0) runs on the device in kokoro/worker.js; the model downloads once
   (~92 MB, then the browser keeps it). English only: Ukrainian parts are read by voice.js with a Ukrainian voice.
   API: KOKORO.say(text, hero, rate) → Promise<bool> (false = engine not ready / failed, caller falls back), KOKORO.stop(), KOKORO.ready() */
(() => {
  const PARTS = 5;
  // hero → [voice file, speed, accent a=American b=British]. Nova B, Mira B, Sol A chosen by Lana 12-18.
  // Lana 12-18: each hero sounds like its own TYPE of person (age, temperament) → [speed, accent a/b, pitch]. Mixes in lailish-voices/tools/heroes.json
  const HERO = { nova: [1.05, "a", 1], mira: [.9, "a", 1.03], sol: [.92, "a", .97], kai: [1, "a", 1], leo: [1.12, "a", 1.12], bea: [.9, "a", 1.1], tom: [1.04, "b", 1.03], zara: [1.1, "a", .93], pip: [.9, "b", .88], lumi: [1.05, "b", 1.07], li: [1.05, "a", 1.15],
    /* Lana 12-19: coin and free buddies get their own voices too (animals sounded the same) */
    classic: [0.95, "a", 0.95], bip: [1.08, "a", 1.1], cat: [0.97, "a", 1.08], fox: [1.08, "b", 1.05], panda: [0.88, "a", 0.92], owl: [0.88, "b", 0.9], penguin: [1.08, "a", 1.12], artist: [0.98, "b", 1.1], music: [1.02, "a", 1.04], cloud: [0.86, "a", 1.05], dino: [1.04, "a", 1.0] };
  const base = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, "") + "kokoro/";
  let w = null, state = "off", readyP = null, seq = 0, gen = 0, ctx = null, src = null; const wait = {}, cache = new Map();
  /* Lana 12-18: the heroes' own lines (greetings, cheers, comments) are pre-recorded in their live voices (lines.json),
     so they play at once on every device, also on an iPhone that cannot make the voice itself */
  let LINES = null, linesP = null;
  const norm = t => String(t || "").replace(/\s+/g, " ").trim().toLowerCase();
  /* 12-24: the same words with other quotes/commas/dashes ("Today's topic is, Hello!") still find their recording */
  const loose = t => norm(t).replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s]/g, " ").replace(/\s+/g, " ").trim();
  /* PKV: bump whenever recorded packs are re-recorded, so phones drop the old cached json + mp3 together */
  const PKV = "12", pkClean = (async () => { try { if (localStorage.getItem("lana-pkv") === PKV || !window.caches) return; const c = await caches.open("lailish-voices-v1");
    for (const r of await c.keys()) if (/\/kokoro\/(tx|lx|gx|wx|ln|texts)[-.]/.test(r.url)) await c.delete(r); localStorage.setItem("lana-pkv", PKV); } catch (e) {} })();
  const cfetch = async u => { await pkClean; try { const c = await caches.open("lailish-voices-v1"); let r = await c.match(u); if (!r) { r = await fetch(u); if (r.ok) await c.put(u, r.clone()); } return r; } catch (e) { return fetch(u); } };
  const getJ = f => cfetch(base + f).then(r => r.ok ? r.json() : null).catch(() => null);
  /* voices.json grew (buddies got voices 12-19): drop the old cached copy once so the worker loads the new one */
  // 12-22: the model now ships as raw .wasm parts (was base64 .txt, 30 MB bigger): drop the old copies from the device cache once
  try { if (localStorage.getItem("lana-vm") !== "2" && window.caches) caches.open("lailish-voices-v1").then(c => Promise.all([0, 1, 2, 3, 4].map(i => c.delete(base + "model." + i + ".txt")))).then(() => { try { localStorage.setItem("lana-vm", "2"); } catch (e) {} }).catch(() => {}); } catch (e) {}
  try { if (localStorage.getItem("lana-vv") !== "2" && window.caches) caches.open("lailish-voices-v1").then(c => c.delete(base + "voices.json")).then(() => { try { localStorage.setItem("lana-vv", "2"); } catch (e) {} }).catch(() => {}); } catch (e) {}
  /* 12-23: lines ship as two raw mp3 files + ln.json index { hero: { text: [file, offset, length] } } (was base64 lines.json + lines2.json, 11 MB bigger) */
  const loadLines = () => linesP || (linesP = getJ("ln.json").then(j => j ? Promise.all([0, 1, 2].map(i => pkFile("ln-" + i + ".mp3"))).then(bs => (LINES = bs.every(Boolean) ? j : null)) : null));
  // Lana 12-18: voices download only after she agrees in the popup (or did before); iPhones get the recorded lines only (they cannot make the voice)
  const okKey = "lana-voices-dl", got = () => { try { return localStorage.getItem(okKey) === "1"; } catch (e) { return false; } };
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || ""));
  const failKey = "lana-kokoro-fail";
  const failedHere = () => { try { return Date.now() - (+localStorage.getItem(failKey) || 0) < 3 * 864e5; } catch (e) { return false; } };
  const markFail = () => { try { localStorage.setItem(failKey, String(Date.now())); } catch (e) {} };
  function start(force) {
    if (readyP) return readyP;
    if (!force && !got()) return Promise.resolve(false);
    loadLines();
    if (failedHere() || ios) { state = "fail"; return (readyP = Promise.resolve(false)); } // this device could not make the voice recently: only the recorded lines
    readyP = new Promise(res => {
      try { w = new Worker(base + "worker.js"); } catch (e) { state = "fail"; res(false); return; }
      state = "loading";
      w.onmessage = e => { const d = e.data;
        if (d.type === "ready") { // warm-up: a device that cannot make one short phrase in 20 s keeps its old voice, so nobody waits
          state = "ready"; const t0 = performance.now();
          synth("Hi.", "li", 1).then(a => { const ms = performance.now() - t0; if (!a || !a.length || ms > 20000) { state = "fail"; markFail(); window.KOKORO_ERR = window.KOKORO_ERR || "slow " + Math.round(ms); document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: (a && a.length ? "цей пристрій створював фразу " + Math.round(ms / 1000) + " с" : "фразу не створено: " + (window.KOKORO_ERR || "без відповіді")) })); res(false); }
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
  /* Lana 12-19: her own music must keep playing, so voices share the "ambient" session with everything else. Only with
     Settings → «Голоси в беззвучному режимі» on do they take "playback" while they talk (that pauses other music) */
  const AS = navigator.audioSession; let asT = 0;
  const sess = talk => { if (!AS) return; clearTimeout(asT); const LA = window.LailishAudio, want = talk && LA && (LA.wantLoud ? LA.wantLoud() : LA.silentVoices()) ? "playback" : "ambient"; if (want === "playback" && LA.keepLoud) LA.keepLoud(4000);
    if (want === "ambient" && talk === false) { asT = setTimeout(() => { try { if (AS.type !== "ambient") AS.type = "ambient"; } catch (e) {} }, 600); return; }
    try { if (AS.type !== want) AS.type = want; } catch (e) {} };
  sess(null);
  const el = new Audio(); el.preload = "auto"; el.setAttribute("playsinline", ""); let url = null;
  ["ended", "pause", "error"].forEach(ev => el.addEventListener(ev, () => sess(false)));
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
        sess(true); const p = el.play(); if (p && p.catch) p.catch(err => { document.dispatchEvent(new CustomEvent("kokoro-fail", { detail: "звук: " + (err && err.name || err) })); res(false); }); setTimeout(() => res(my === gen), a.length / 24 / (a.pitch || 1) + 3000); } catch (e) { res(false); }
    });
  }
  function playUrl(u, my, rate = 1) {
    return new Promise(res => {
      // Lana 12-21: «Повільно» slows a recorded line itself (same voice, same pitch), not by switching to another voice
      try { el.onended = () => res(my === gen); el.onerror = () => res(false); el.src = u; el.preservesPitch = el.webkitPreservesPitch = el.mozPreservesPitch = true;
        /* Lana 12-22: on her iPhone «Повільно» still sounded normal. iOS can reset the speed when the clip loads, so set it again on load/play; and slow a bit more */
        const r = rate < 1 ? Math.max(.55, Math.min(.68, rate * .85)) : rate, fix = () => { if (Math.abs(el.playbackRate - r) > .01) { el.defaultPlaybackRate = r; el.playbackRate = r; } };
        el.playbackRate = el.defaultPlaybackRate = r; ["loadedmetadata", "canplay", "playing"].forEach(ev => el.addEventListener(ev, fix, { once: true }));
        sess(true); const p = el.play(); if (p && p.catch) p.catch(() => res(false)); setTimeout(() => res(my === gen), 15000 / Math.min(1, r)); } catch (e) { res(false); }
    });
  }
  /* Lana 12-21: the reading texts (68 texts, stories, game worlds) are pre-recorded sentence by sentence in every hero's voice,
     so on an iPhone they are read by the hero too, not by the phone's own voice. texts.json = { keys: [sentence], h: { hero: [[offset, length], …] } };
     tx-<hero>.mp3 = all that hero's sentences one after another (each slice is a whole mp3). */
  /* 12-22: second pack = everything the lessons say (unit words, phrases, slang, grammar examples), because on an iPhone only recordings
     sound in the hero's voice. lx.json = { keys, files: { hero: [file names] }, h: { hero: [[file, offset, length], …] } }, one file per level group.
     gx.json (12-22) = the same for everything outside lessons (word bank, city, cases, scenes, questions). */
  const PK = [{ j: "texts.json", key: new Map(), lk: new Map(), d: null, p: null }, { j: "lx.json", key: new Map(), lk: new Map(), d: null, p: null }, { j: "gx.json", key: new Map(), lk: new Map(), d: null, p: null }, { j: "wx.json", key: new Map(), lk: new Map(), d: null, p: null }], txBuf = {};
  let TX = null; // texts pack (kept for txPre)
  const txSents = t => (String(t).match(/[^.!?…]+[.!?…]+["”’']?|\S[^.!?…]*$/g) || []).map(s => s.trim()).filter(Boolean);
  const loadPk = P => P.p || (P.p = getJ(P.j).then(j => { P.d = j; if (j) j.keys.forEach((x, i) => { P.key.set(x, i); const l = loose(x); if (l && !P.lk.has(l)) P.lk.set(l, i); }); if (P === PK[0]) TX = j; return j; }));
  const loadTx = () => loadPk(PK[0]);
  const pkHero = (P, h) => { const d = P.d; return !d ? null : d.h[h] ? h : d.h.li ? "li" : Object.keys(d.h)[0] || null; }; // only some heroes may ship (Claude artifact size cap): Li, then any recorded hero
  const txHero = h => pkHero(PK[0], h);
  /* packs are cut by byte offset from a file whose ID3 tag is 45 bytes; a host that adds tag data
     (e.g. a 5.8 KB C2PA frame) shifts every clip, so cut the extra bytes off the front */
  const unstamp = b => { if (!b || b.byteLength < 10) return b; const u = new Uint8Array(b, 0, 10);
    if (u[0] !== 73 || u[1] !== 68 || u[2] !== 51) return b; const n = ((u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | (u[9] & 127)) + 10 + (u[5] & 16 ? 10 : 0);
    return n > 45 ? b.slice(n - 45) : b; };
  const pkFile = name => txBuf[name] || (txBuf[name] = cfetch(base + name).then(r => r.ok ? r.arrayBuffer() : null).then(unstamp).catch(() => { delete txBuf[name]; return null; }));
  const txFile = h => pkFile("tx-" + h + ".mp3");
  // where one sentence lives: [pack, hero, [file, offset, length]] or null
  const pkFind = (s, hero) => { const k = norm(s); for (const P of PK) { let i = P.key.get(k); if (i === undefined) i = P.lk.get(loose(k)); if (i === undefined) continue; const h = pkHero(P, hero); if (!h) continue;
      const e = P.d.h[h][i]; return P === PK[0] ? ["tx-" + h + ".mp3", e[0], e[1]] : [P.d.files[h][e[0]], e[1], e[2]]; } return null; };
  async function txLine(text, hero, rate) {
    if (PK.some(P => !P.d)) await Promise.race([Promise.all(PK.map(loadPk)), new Promise(r => setTimeout(r, 1500))]);
    /* 12-23: play what is recorded. A sentence without its own recording is said word by word when every word is recorded (wx.json = single words),
       otherwise it is skipped: on a phone a gap is better than the phone's robot voice (Lana) */
    const sents = txSents(text); let parts = sents.map(s => pkFind(s, hero)), miss = 0;
    parts = parts.flatMap((x, i) => { if (x) return [x]; const ws = (sents[i].match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’-]*/g) || []).map(w => pkFind(w.replace(/['’-]+$/, ""), hero));
      if (ws.length && ws.length <= 12 && ws.every(Boolean)) return ws; miss++; return []; });
    if (!parts.length || (miss && state === "ready")) return false; // a device that makes the voice itself says the whole text live instead
    const my = ++gen; stopSrc();
    let slow = setTimeout(() => { try { typeof toast === "function" && toast("Завантажую голос героя…"); } catch (e) {} }, 1200);
    const bufs = await Promise.all([...new Set(parts.map(x => x[0]))].map(n => pkFile(n).then(b => [n, b]))); clearTimeout(slow);
    const B = Object.fromEntries(bufs); if (bufs.some(x => !x[1]) || my !== gen) return false;
    for (const [n, o, len] of parts) { const u = URL.createObjectURL(new Blob([B[n].slice(o, o + len)], { type: "audio/mpeg" }));
      const ok = await playUrl(u, my, rate); URL.revokeObjectURL(u); if (!ok || my !== gen) return ok; }
    return true;
  }
  // lessons: load the lesson index early and the chosen hero's file for the learner's level, so the first word is not late
  const lxPre = () => loadPk(PK[1]).then(d => { if (!d) return; let id = "", lv = "A1"; try { id = String(APP.MASCOT.id() || "").replace(/^3d-/, ""); lv = APP.gLevel ? APP.gLevel() : "A1"; } catch (e) {}
    const h = pkHero(PK[1], id), f = h && d.files[h]; if (!f) return; const g = d.groups ? d.groups[lv] : 0; f[g || 0] && pkFile(f[g || 0]); });
  setTimeout(lxPre, 5000);
  // opening the reading pages starts loading the chosen hero's text voice
  const txPre = () => { if (/^#(reading|xv|practice)/.test(location.hash) || document.querySelector(".rd-play")) loadTx().then(j => { if (j) { let id = ""; try { id = String(window.APP && APP.MASCOT && APP.MASCOT.id() || "").replace(/^3d-/, ""); } catch (e) {} const th = txHero(id); th && txFile(th); } }); };
  addEventListener("hashchange", () => setTimeout(txPre, 300)); setTimeout(txPre, 4000);
  // a recorded line of this hero → true when it played
  async function line(text, hero, rate = 1) {
    hero = heroOf(hero); if (!LINES) { await Promise.race([loadLines(), new Promise(r => setTimeout(r, 150))]); if (!LINES) return txLine(text, hero, rate); }
    const e = LINES[hero] && LINES[hero][norm(text)]; if (!e) return txLine(text, hero, rate);
    const my = ++gen; stopSrc(); const buf = await pkFile("ln-" + e[0] + ".mp3"); if (!buf || my !== gen) return false;
    const u = URL.createObjectURL(new Blob([buf.slice(e[1], e[1] + e[2])], { type: "audio/mpeg" })); const ok = await playUrl(u, my, rate); URL.revokeObjectURL(u); return ok;
  }
  // Ukrainian phrases recorded with the natural Ukrainian voices (HolosTTS; f = female, m = male hero)
  let UK = null, ukP = null;
  const loadUk = () => ukP || (ukP = cfetch(base + "uk.json").then(r => r.ok ? r.json() : null).then(j => (UK = j)).catch(() => null));
  const ukSents = t => (String(t).match(/[^.!?…]+[.!?…]+|\S[^.!?…]*$/g) || []).map(s => s.trim()).filter(Boolean);
  async function ukLine(text, g) {
    if (!UK) { await Promise.race([loadUk(), new Promise(r => setTimeout(r, 2500))]); if (!UK) return false; }
    const B = UK[g === "m" ? "m" : "f"] || {}; const whole = B[norm(text)];
    const list = whole ? [whole] : ukSents(text).map(s => B[norm(s)]);
    if (!list.length || list.some(x => !x)) return false;
    const my = ++gen; stopSrc();
    for (const b of list) { const ok = await playUrl("data:audio/mpeg;base64," + b, my); if (!ok || my !== gen) return ok; }
    return true;
  }
  const hasLine = (text, hero) => !!(LINES && LINES[heroOf(hero)] && LINES[heroOf(hero)][norm(text)]);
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
  /* ---------- popup «Завантажити голоси героїв» ---------- */
  function popup() {
    if (got() || document.getElementById("vdl")) return;
    // 12-18 newbie test: never over the name card, the tour or a lesson (the popup is z 9999, so the check below always passed)
    if (document.querySelector("#mName, #tourOv, .tour-card, body.lsn-open")) { setTimeout(popup, 6000); return; }
    try { if (Date.now() - (+localStorage.getItem("lana-voices-later") || 0) < 864e5) return; } catch (e) {}
    const d = document.createElement("div"); d.id = "vdl"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Живі голоси героїв");
    d.innerHTML = `<style>#vdl{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;width:min(92vw,420px);padding:16px 16px 14px;border-radius:22px;
      background:rgba(26,23,50,.82);-webkit-backdrop-filter:blur(14px) saturate(140%);backdrop-filter:blur(14px) saturate(140%);border:1px solid rgba(255,255,255,.18);color:#fff;font:15px/1.45 Nunito,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.35)}
      #vdl b{display:block;font-size:17px;margin-bottom:4px}#vdl p{margin:0 0 12px;color:rgba(255,255,255,.82)}#vdl .r{display:flex;gap:8px}
      #vdl button{font:inherit;font-weight:800;min-height:44px;border-radius:999px;border:0;padding:0 18px;cursor:pointer}#vdl .y{flex:1;background:linear-gradient(90deg,#8b5cf6,#ec4899);color:#fff}#vdl .n{background:rgba(255,255,255,.12);color:#fff}
      #vdl .bar{height:8px;border-radius:9px;background:rgba(255,255,255,.15);overflow:hidden;margin:4px 0 6px}#vdl .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#8b5cf6,#ec4899);transition:width .3s}
      @media(min-width:721px){#vdl{bottom:24px}}</style>
      <b>Живі голоси героїв</b><p>Завантаж голоси всіх героїв один раз (${ios ? "близько 43 МБ" : "близько 175 МБ"}), і вони звучатимуть живо й однаково, також без інтернету.</p>
      <div class="r"><button class="y" type="button">Завантажити</button><button class="n" type="button">Пізніше</button></div>`;
    document.body.appendChild(d);
    // never on top of another step (name, tour, splash): wait until the screen is free
    { const r = d.getBoundingClientRect(), pts = [[.08, .1], [.92, .1], [.5, .5], [.08, .9], [.92, .9]];
      if (pts.some(([x, y]) => { const h = document.elementFromPoint(r.left + r.width * x, r.top + r.height * y); return !h || !d.contains(h); })) { d.remove(); setTimeout(popup, 6000); return; } }
    d.querySelector(".n").onclick = () => { try { localStorage.setItem("lana-voices-later", String(Date.now())); } catch (e) {} d.remove(); };
    d.querySelector(".y").onclick = async () => {
      try { localStorage.setItem(okKey, "1"); } catch (e) {} unlock();
      d.querySelector(".r").outerHTML = `<div class="bar"><i></i></div><small class="st">Завантажую…</small>`;
      const bar = d.querySelector(".bar i"), st = d.querySelector(".st"); let lp = 0, mp = ios ? 1 : 0;
      const show = () => { bar.style.width = Math.round((lp * (ios ? 1 : .15) + mp * (ios ? 0 : .85)) * 100) + "%"; };
      document.addEventListener("kokoro-progress", e => { mp = e.detail; show(); });
      const L = loadLines().then(() => { lp = 1; show(); }); const M = start(true);
      await L; await M; lp = 1; mp = 1; show();
      st.textContent = LINES ? "Готово! Голоси героїв на пристрої." : "Не вдалося завантажити. Спробуй пізніше.";
      if (!LINES) try { localStorage.removeItem(okKey); } catch (e) {}
      setTimeout(() => d.remove(), 2500);
    };
  }
  const later = () => setTimeout(popup, 4000);
  if (document.readyState === "complete") later(); else addEventListener("load", later);

  setTimeout(() => { try { loadUk(); } catch (e) {} }, 3000);
  /* Lana 12-24: a listen button that is pressed again while its voice is playing stops it (one tap on, one tap off) */
  let sayBtn = null, lastPlay = 0;
  const isPlaying = () => (el && !el.paused && !el.ended) || Date.now() - lastPlay < 600;
  el && ["playing", "timeupdate"].forEach(ev => el.addEventListener(ev, () => { lastPlay = Date.now(); }));
  setInterval(() => { if (sayBtn && !isPlaying()) { sayBtn.classList.remove("say-on"); sayBtn = null; } }, 400);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-say],[data-slow],#sayAll,.rd-play,.ls-hear,.ls-slow,.say-btn"); if (!b) return;
    if (sayBtn === b && isPlaying()) { e.preventDefault(); e.stopImmediatePropagation(); try { stop(); } catch (x) {} try { window.hushAll && window.hushAll(); } catch (x) {}
      lastPlay = 0; b.classList.remove("say-on"); sayBtn = null; return; }
    if (sayBtn && sayBtn !== b) sayBtn.classList.remove("say-on"); sayBtn = b; lastPlay = Date.now() + 1500; b.classList.add("say-on");
  }, true);
  try { const st = document.createElement("style"); st.textContent = ".say-on{outline:2px solid rgba(126,224,208,.9)!important;outline-offset:3px}"; document.head.appendChild(st); } catch (e) {}
  window.KOKORO = { popup, line, ukLine, loadUk, hasLine, loadLines, prefetch, _synth: (t, h, r) => synth(t, heroOf(h), r), say, stop, start, ready: () => state === "ready", state: () => state, heroes: Object.keys(HERO) };
})();
