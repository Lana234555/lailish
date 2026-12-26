/* «Ігри» 2.0 (Lana 12-21): colourful picture cards and different games, and the app itself leads the learner through them
   at the level it knows from completed work (A.gLevel: level test + lessons passed). No level picker.
   Sets = the lessons of her level in order, then the word-bank topics of that level (10 words each).
   Each set has a short game path: «Картки» → «Пари» → «Блискавка». A game counts as done at ≥70%.
   The next set opens when the previous one is done, or when its lesson is passed. Progress: S.gp[setId][game] = {best, at, n}.
   Mistakes go to «Повторення» quietly (addWord "auto"). Loaded after sections.js; old deck links (games~mine, ~u-…, ~r0) still work. */
(function () {
  const A = window.APP; if (!A || !A.EXTRA || !A.C) return;
  const { esc, shuffle, persist } = A;
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LVC = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const PAL = ["#f472b6", "#a78bfa", "#facc15", "#34d399", "#60a5fa", "#fb923c", "#f87171", "#22d3ee"];
  const say = t => { try { A.speak(t); } catch (e) {} };
  const S = () => A.S;
  const lv = () => { try { return A.gLevel ? A.gLevel() : "A1"; } catch (e) { return "A1"; } };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

  /* ---------- own flat icons (single colour, no gradients) ---------- */
  const SV = (p, s = 28) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = {
    cards: '<rect x="4" y="5" width="12" height="15" rx="2.5"/><path d="M8 3.5h9.5A2.5 2.5 0 0 1 20 6v12"/><path d="M8 11h4M8 14h3"/>',
    pairs: '<rect x="3" y="4" width="8" height="10" rx="2"/><rect x="13" y="10" width="8" height="10" rx="2"/><path d="M7 14v2.5a2 2 0 0 0 2 2h4"/><path d="M17 10V7.5a2 2 0 0 0-2-2h-4"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    tick: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M8 5.5v13l10.5-6.5L8 5.5Z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    snd: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z"/>',
    door: '<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21"/><path d="M3 21h18"/><circle cx="15" cy="12.5" r="1.2"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5M12 2.5V5"/>',
    flip: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>'
  };
  const GAMES = {
    cards: { t: "Картки", h: "картинка, слово, звук", c: "#f472b6" },
    pairs: { t: "Пари", h: "знайди слово і переклад", c: "#a78bfa" },
    bolt: { t: "Блискавка", h: "встигни, поки слово падає", c: "#facc15" },
    escape: { t: "Втеча з кімнати", h: "5 замків: слух, помилка, фраза, речення, письмо", c: "#22d3ee" }
  };
  const PATH = ["cards", "pairs", "bolt"];

  /* ---------- words + pictures ---------- */
  const clean = s => String(s || "").replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
  const splitW = s => { const i = s.indexOf("|"); return { en: clean(i < 0 ? s : s.slice(0, i)), uk: clean(i < 0 ? "" : s.slice(i + 1)) }; };
  // «big — small|великий — маленький» → two words (same as splitPairs in tasks.js)
  const unpair = w => { const a = w.en.split(/\s+[—–]\s+|\s*\/\s*/), b = w.uk.split(/\s+[—–]\s+|\s*\/\s*/);
    if (a.length > 1 && a.length === b.length) return a.map((en, i) => ({ en: en.trim(), uk: b[i].trim() })); return [{ en: w.en.split(/\s+[—–]\s+/)[0], uk: w.uk.split(/\s+[—–]\s+/)[0] }]; };
  const prep = list => { const seen = new Set(), out = [];
    list.forEach(s => unpair(typeof s === "string" ? splitW(s) : s).forEach(w => { const k = w.en.toLowerCase(); if (!w.en || !w.uk || w.en.length > 28 || seen.has(k)) return; seen.add(k); out.push(w); })); return out; };
  const VIS = window.VIS || {};
  const picOf = en => { const n = String(en).toLowerCase().replace(/^to /, "").trim(); if (VIS[n]) return VIS[n];
    const ws = n.split(/[\s\/—–-]+/).filter(x => x.length > 2).sort((a, b) => b.length - a.length); for (const x of ws) if (VIS[x]) return VIS[x]; return ""; };
  const picHtml = (w, big) => { const p = picOf(w.en); return p ? `<span class="gx-pic${big ? " big" : ""}" data-raw-emoji>${p}</span>` : `<span class="gx-pic gx-let${big ? " big" : ""}">${esc(w.en.replace(/^to /i, "").charAt(0).toUpperCase())}</span>`; };

  /* ---------- sets of her level ---------- */
  let cache = null;
  const setsOf = L => {
    if (cache && cache.L === L) return cache.list;
    const out = [], lvl = (A.C.levels || []).find(x => x.id === L);
    (lvl ? lvl.units : []).forEach(u => { const w = prep(u.vocab || []); if (w.length < 4) return; const n = Math.max(1, Math.round(w.length / 10));
      for (let k = 0; k < n; k++) { const part = w.slice(Math.round(k * w.length / n), Math.round((k + 1) * w.length / n));
        out.push({ id: "u:" + u.id + (k ? ":" + k : ""), unit: u.id, title: u.title + (n > 1 ? " · " + (k + 1) : ""), words: part, kind: "Урок" }); } });
    (window.TOPIC_BANK || []).forEach(m => { const str = (m[3] || {})[L]; if (!str) return; const w = prep(str.split(";")); if (w.length < 6) return;
      const n = Math.ceil(w.length / 10); for (let k = 0; k < n && k < 4; k++) { const part = w.slice(k * 10, k * 10 + 10); if (part.length < 6) break;
        out.push({ id: "b:" + m[0] + ":" + L + ":" + k, title: (m[2] || m[0]) + (n > 1 ? " · " + (k + 1) : ""), words: part, kind: "Тема" }); } });
    out.forEach((s, i) => { s.c = PAL[i % PAL.length]; s.i = i; });
    cache = { L, list: out }; return out;
  };
  const GP = () => { const s = S(); s.gp = s.gp || {}; return s.gp; };
  const gDone = (set, g) => { const r = (GP()[set.id] || {})[g] || {}; return r.best >= 70 || !!r.done; };
  const setDone = set => PATH.every(g => gDone(set, g));
  const lessonPassed = set => set.unit && ((S().units || {})[set.unit] || {}).best >= 70;
  const isOpen = (list, i) => i === 0 || setDone(list[i]) || lessonPassed(list[i]) || setDone(list[i - 1]) || PATH.some(g => (GP()[list[i].id] || {})[g]);
  const current = list => { for (let i = 0; i < list.length; i++) if (isOpen(list, i) && !setDone(list[i])) return list[i]; return list[list.length - 1]; };
  const nextGame = set => PATH.find(g => !gDone(set, g)) || null;
  /* Lana 12-26: games have a clock that counts down, ticks, and sounds on a mistake and when time is up */
  /* Lana 12-26: games follow her level AND the game stages she passes: difficulty 0..3 grows with sets done at this level
     (+1 every 4 sets), +1 when her last results in this game are ≥90%, −1 when they are below 50%. It sets time, speed and size. */
  const diff = g => { const list = setsOf(lv()), done = list.filter(setDone).length; let d = Math.min(3, Math.floor(done / 4));
    const rs = Object.values(GP()).map(r => r[g]).filter(r => r && r.at).sort((a, b) => b.at - a.at).slice(0, 3);
    if (rs.length >= 2) { const avg = rs.reduce((a, r) => a + (r.best || 0), 0) / rs.length; if (avg >= 90) d++; else if (avg < 50) d--; }
    return Math.max(0, Math.min(3, d)); };
  const DLBL = ["легко", "середньо", "складно", "дуже складно"];
  const sfx = n => { try { window.LailishSFX && window.LailishSFX.play(n); } catch (e) {} };
  const fmt = ms => Math.floor(ms / 60000) + ":" + String(Math.floor(ms / 1000) % 60).padStart(2, "0");
  /* Lana 12-24: wrong options must LOOK like the right one (tasks.js lookAlike); exactly one right answer */
  const look = (t, cands, n, key) => { try { if (window.lookAlike) { const r = window.lookAlike(t, cands, n, key); if (r.length >= n) return r; } } catch (e) {} return shuffle(cands.slice()).slice(0, n); };
  const levelWords = () => { const out = []; setsOf(lv()).forEach(s => out.push(...s.words)); return out; };
  const alike = (w, set, n, key) => { const k = key(w).toLowerCase(), ok = x => key(x).toLowerCase() !== k && x.en.toLowerCase() !== w.en.toLowerCase();
    const seen = new Set(), pool = set.words.concat(levelWords()).filter(x => { const v = key(x).toLowerCase(); if (!ok(x) || seen.has(v)) return false; seen.add(v); return true; });
    return look(key(w), pool, n, key); };

  /* ---------- styles ---------- */
  const css = document.createElement("style"); css.id = "gxCss";
  css.textContent = `
  .gx { --gap: 16px; display: flex; flex-direction: column; gap: var(--gap); padding-bottom: 24px; }
  .gx h2 { margin: 4px 0 0; font: 600 17px Unbounded, Inter, sans-serif; color: #fff; }
  .gx-card { border-radius: 24px; border: 1px solid rgba(255,255,255,.18); background: rgba(24,21,46,.38); -webkit-backdrop-filter: blur(6px) saturate(140%); backdrop-filter: blur(6px) saturate(140%); color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.55); }
  .gx-hero { padding: 16px; display: flex; flex-direction: column; gap: 12px; background-color: rgba(24,21,46,.38); background-image: linear-gradient(var(--tint), var(--tint)); }
  .gx-lv { display: flex; align-items: center; gap: 10px; font: 500 13px Inter, sans-serif; opacity: .92; }
  .gx-lv b { display: inline-flex; align-items: center; justify-content: center; min-width: 40px; height: 28px; padding: 0 10px; border-radius: 999px; background: var(--lc); color: #1a1530; font: 700 14px Inter, sans-serif; text-shadow: none; }
  .gx-set { display: flex; align-items: center; gap: 14px; }
  .gx-coll { flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 4px; width: 76px; height: 76px; padding: 6px; border-radius: 20px; background: var(--c); box-sizing: border-box; }
  .gx-coll span { display: flex; align-items: center; justify-content: center; border-radius: 10px; background: rgba(255,255,255,.3); font-size: 20px; line-height: 1; color: #1a1530; font-weight: 700; text-shadow: none; }
  .gx-coll.one { grid-template-columns: 1fr; } .gx-coll.one span { font-size: 40px; } .gx-tile .gx-coll.one span { font-size: 52px; }
  .gx-set .gx-st { min-width: 0; flex: 1; } .gx-set small { display: block; font: 500 12px Inter, sans-serif; opacity: .75; margin-bottom: 3px; }
  .gx-set h3 { margin: 0; font: 600 18px/1.25 Inter, sans-serif; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .gx-go { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 52px; border: 0; border-radius: 18px; background: #fff; color: #1a1530; font: 700 16px Inter, sans-serif; cursor: pointer; }
  .gx-go:active { transform: scale(.98); }
  .gx-path { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .gx-step { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; min-height: 112px; padding: 14px 12px; border-radius: 20px; border: 1px solid ${"rgba(255,255,255,.18)"}; background-color: rgba(24,21,46,.38); background-image: linear-gradient(var(--t), var(--t)); color: #fff; text-align: left; cursor: pointer; font: inherit; box-sizing: border-box; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
  .gx-step .gx-i { display: flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 14px; background: var(--c); color: #1a1530; }
  .gx-step b { font: 600 15px Inter, sans-serif; } .gx-step small { font: 500 12px/1.3 Inter, sans-serif; opacity: .78; }
  .gx-step .gx-n { position: absolute; top: 12px; right: 12px; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(255,255,255,.16); font: 700 12px Inter, sans-serif; }
  .gx-step.done .gx-n { background: #fff; color: #1a1530; } .gx-step.cur { border-color: var(--c); box-shadow: 0 0 0 2px var(--c) inset; }
  .gx-step.lock > * { opacity: .45; } .gx-step.lock { cursor: default; }
  .gx-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  @media (min-width: 721px) { .gx-grid { grid-template-columns: repeat(3, 1fr); } .gx-path { gap: 12px; } .gx-hero { padding: 20px; gap: 16px; } .gx-step { min-height: 128px; padding: 16px; } }
  @media (min-width: 1200px) { .gx-grid { grid-template-columns: repeat(4, 1fr); } }
  .gx-tile { display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 22px; border: 1px solid rgba(255,255,255,.18); background-color: rgba(24,21,46,.38); background-image: linear-gradient(var(--t), var(--t)); color: #fff; text-align: left; cursor: pointer; font: inherit; box-sizing: border-box; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); text-shadow: 0 1px 3px rgba(0,0,0,.55); }
  .gx-tile .gx-coll { width: 100%; height: auto; aspect-ratio: 1.6; } .gx-tile .gx-coll span { font-size: 26px; }
  .gx-tile b { font: 600 14px/1.3 Inter, sans-serif; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; min-height: 36px; }
  .gx-tile .gx-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px; font: 500 12px Inter, sans-serif; opacity: .85; }
  .gx-dots { display: flex; gap: 4px; } .gx-dots i { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,.25); } .gx-dots i.on { background: #fff; }
  .gx-tile.lock > * { opacity: .45; } .gx-tile.lock { cursor: default; } .gx-tile.cur { box-shadow: 0 0 0 2px var(--c) inset; }
  .gx-tile .gx-lk { display: inline-flex; }
  .gx-more { min-height: 48px; border-radius: 16px; border: 1px solid rgba(255,255,255,.18); background: rgba(24,21,46,.38); color: #fff; font: 600 15px Inter, sans-serif; cursor: pointer; }
  .gx-pic { display: inline-flex; align-items: center; justify-content: center; font-size: 34px; line-height: 1; }
  .gx-pic.big { font-size: 84px; } .gx-let { width: 44px; height: 44px; border-radius: 14px; background: rgba(255,255,255,.22); font: 700 24px Unbounded, Inter, sans-serif; color: #fff; }
  .gx-let.big { width: 110px; height: 110px; border-radius: 30px; font-size: 56px; }

  /* player */
  body.gx-open { overflow: hidden; } body.gx-open #mBar { display: none !important; }
  #gxPlay { position: fixed; inset: 0; z-index: 2147482000; display: flex; flex-direction: column; background-color: #14112b; background-image: radial-gradient(120% 60% at 15% 0%, var(--glow, rgba(167,139,250,.35)), transparent 60%), radial-gradient(90% 50% at 100% 100%, rgba(244,114,182,.22), transparent 60%), radial-gradient(3px 3px at 20% 30%, rgba(255,255,255,.5), transparent), radial-gradient(2px 2px at 70% 15%, rgba(255,255,255,.4), transparent), radial-gradient(2px 2px at 85% 55%, rgba(255,255,255,.35), transparent), radial-gradient(2px 2px at 35% 80%, rgba(255,255,255,.3), transparent); color: #fff; font-family: Inter, sans-serif; touch-action: manipulation; }
  #gxPlay .gp-top { display: flex; align-items: center; gap: 12px; padding: calc(12px + env(safe-area-inset-top, 0px)) 16px 12px; }
  #gxPlay .gp-x { flex: none; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.08); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  #gxPlay .gp-bar { flex: 1; height: 10px; border-radius: 999px; background: rgba(255,255,255,.12); overflow: hidden; } #gxPlay .gp-bar i { display: block; height: 100%; width: 0; border-radius: 999px; background: var(--c); transition: width .3s; }
  #gxPlay .gp-tag { flex: none; font: 600 13px Inter, sans-serif; opacity: .85; }
  #gxPlay .gp-body { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: 4px 16px calc(16px + env(safe-area-inset-bottom, 0px)); width: 100%; max-width: 720px; margin: 0 auto; box-sizing: border-box; }
  #gxPlay .gp-h { margin: 0 0 12px; font: 600 15px Inter, sans-serif; opacity: .9; text-align: center; }
  /* flip cards */
  .gc-wrap { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; perspective: 1200px; }
  .gc { position: relative; width: min(100%, 420px); height: min(100%, 440px); cursor: pointer; }
  .gc-in { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .5s cubic-bezier(.3,.8,.3,1); }
  .gc.on .gc-in { transform: rotateY(180deg); }
  .gc-f { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 24px; border-radius: 30px; background-color: rgba(24,21,46,.85); background-image: linear-gradient(var(--t), var(--t)); border: 2px solid var(--c); backface-visibility: hidden; -webkit-backface-visibility: hidden; box-sizing: border-box; text-align: center; }
  .gc-f.bk { transform: rotateY(180deg); }
  .gc-f .gc-w { font: 700 32px/1.2 Unbounded, Inter, sans-serif; word-break: break-word; } .gc-f .gc-u { font: 600 28px/1.25 Inter, sans-serif; }
  .gc-f .gc-hint { position: absolute; bottom: 16px; font: 500 13px Inter, sans-serif; opacity: .7; display: flex; align-items: center; gap: 6px; }
  .gc-snd { width: 52px; height: 52px; border-radius: 50%; border: 0; background: rgba(255,255,255,.18); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .gp-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
  .gp-btns button { min-height: 56px; border-radius: 18px; border: 1px solid rgba(255,255,255,.2); font: 700 16px Inter, sans-serif; cursor: pointer; }
  .gp-btns .no { background: rgba(255,255,255,.1); color: #fff; } .gp-btns .ok { background: #fff; color: #1a1530; border-color: #fff; }
  /* pairs */
  .gpair { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 12px; }
  @media (min-width: 721px) { #gxPlay .gp-top { max-width: 760px; width: 100%; margin: 0 auto; box-sizing: border-box; padding-top: 28px; } .gpair { grid-template-columns: repeat(4, 1fr); grid-auto-rows: 120px; align-content: center; } .gb-sky { max-height: 460px; } .gc { height: min(100%, 420px); } }
  .gpair button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px; border-radius: 20px; border: 2px solid transparent; background-color: rgba(24,21,46,.45); background-image: linear-gradient(var(--t), var(--t)); color: #fff; font: 600 15px/1.2 Inter, sans-serif; text-align: center; cursor: pointer; word-break: break-word; min-height: 0; transition: transform .15s, opacity .3s; text-shadow: 0 1px 3px rgba(0,0,0,.5); }
  .gpair button .gx-pic { font-size: 30px; }
  .gpair button.sel { border-color: #fff; transform: scale(1.04); }
  .gpair button.ok { background-image: none; background-color: var(--c); color: #1a1530; text-shadow: none; transform: scale(.94); opacity: .0; pointer-events: none; transition: opacity .45s .25s, transform .3s, background-color .2s; }
  .gpair button.no { border-color: #f87171; animation: gxShake .35s; }
  @keyframes gxShake { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
  .gp-stat { display: flex; justify-content: space-between; margin-bottom: 12px; font: 600 14px Inter, sans-serif; opacity: .9; }
  /* bolt */
  .gb-sky { position: relative; flex: 1; min-height: 220px; border-radius: 26px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.04); overflow: hidden; }
  .gb-sky::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 6px; background: #f87171; opacity: .6; }
  .gb-w { position: absolute; left: 50%; top: 0; transform: translate(-50%, -110%); display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 20px; border-radius: 22px; background: var(--c); color: #1a1530; font: 700 22px Unbounded, Inter, sans-serif; text-align: center; max-width: 86%; box-sizing: border-box; will-change: top; }
  .gb-w .gx-pic { font-size: 40px; } .gb-w.hit { animation: gxPop .35s forwards; } .gb-w.miss { background: #f87171; }
  @keyframes gxPop { to { transform: translate(-50%, -50%) scale(1.5); opacity: 0; } }
  .gb-opts { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 12px; }
  .gb-opts button { min-height: 54px; border-radius: 18px; border: 1px solid rgba(255,255,255,.2); background-color: rgba(24,21,46,.45); background-image: linear-gradient(var(--t), var(--t)); color: #fff; font: 600 16px Inter, sans-serif; cursor: pointer; }
  .gb-opts button.ok { background: #34d399; color: #1a1530; } .gb-opts button.no { background: #f87171; color: #1a1530; }
  .gx-clock { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; background: rgba(255,255,255,.12); font: 700 15px Inter, sans-serif; font-variant-numeric: tabular-nums; }
  .gx-clock.low { background: #f87171; color: #1a1530; animation: gxBeat 1s infinite; } @keyframes gxBeat { 50% { transform: scale(1.08); } }
  .gb-hearts { display: flex; gap: 4px; color: #f472b6; } .gb-hearts .off { opacity: .25; }
  /* result */
  .gr { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center; }
  .gr { position: relative; } .gr .gr-stars { display: flex; gap: 8px; }
  .gr .gr-stars .on { color: #facc15; filter: drop-shadow(0 0 10px rgba(250,204,21,.55)); } .gr .gr-stars .on svg { fill: #facc15; }
  .gr .gr-stars .off { color: rgba(255,255,255,.22); } .gr .gr-stars .off svg { fill: rgba(0,0,0,.35); }
  .gr-conf { position: absolute; inset: -40px 0 0; pointer-events: none; overflow: hidden; } .gr-conf i { position: absolute; top: -10px; left: var(--x); width: 8px; height: 14px; border-radius: 2px; background: var(--c); animation: gxConf 1.8s var(--d) ease-in forwards; }
  @keyframes gxConf { to { transform: translateY(520px) rotate(540deg); opacity: 0; } }
  .gr h2 { margin: 0; font: 700 26px Unbounded, Inter, sans-serif; } .gr p { margin: 0; opacity: .85; font-size: 15px; max-width: 340px; }
  .gr .gx-go { max-width: 360px; } .gr .gr-2 { background: rgba(255,255,255,.1); color: #fff; border: 1px solid rgba(255,255,255,.2); }
#gxPlay.th-cards { background-color: #221632; background-image: radial-gradient(60% 40% at 50% 0%, rgba(244,114,182,.32), transparent 70%), repeating-linear-gradient(0deg, transparent 0 34px, rgba(167,139,250,.16) 34px 35px), linear-gradient(90deg, transparent 0 46px, rgba(244,114,182,.28) 46px 48px, transparent 48px), linear-gradient(#2a1a3d, #1a1230); }
  #gxPlay.th-pairs { background-color: #17132e; background-image: radial-gradient(14px 14px at 12% 18%, rgba(250,204,21,.5), transparent), radial-gradient(10px 10px at 82% 12%, rgba(52,211,153,.5), transparent), radial-gradient(16px 16px at 90% 70%, rgba(244,114,182,.45), transparent), radial-gradient(12px 12px at 8% 82%, rgba(96,165,250,.5), transparent), radial-gradient(9px 9px at 55% 94%, rgba(251,146,60,.5), transparent), radial-gradient(80% 50% at 50% 0%, rgba(167,139,250,.32), transparent 70%), linear-gradient(#211a42, #15112b); }
  #gxPlay.th-bolt { background-color: #0f1428; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z' fill='%23facc15' fill-opacity='.14'/%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z' fill='%2360a5fa' fill-opacity='.14'/%3E%3C/svg%3E"), radial-gradient(90% 40% at 50% 0%, rgba(96,165,250,.35), transparent 70%), radial-gradient(70% 30% at 50% 100%, rgba(250,204,21,.18), transparent 70%), linear-gradient(#1b2142, #0f1428); background-repeat: no-repeat; background-size: 220px 220px, 140px 140px, auto, auto, auto; background-position: right -50px top 40px, left -30px bottom 60px, 0 0, 0 0, 0 0; }
  #gxPlay.esc { background-color: #1a1326; background-image: radial-gradient(70% 45% at 50% 0%, rgba(250,204,21,.26), transparent 70%), radial-gradient(80% 40% at 50% 100%, rgba(34,211,238,.18), transparent 70%), repeating-linear-gradient(0deg, transparent 0 38px, rgba(0,0,0,.32) 38px 41px), repeating-linear-gradient(90deg, transparent 0 78px, rgba(0,0,0,.24) 78px 81px), linear-gradient(#2c1f36, #1a1326); }
  .ge-door { color: #22d3ee; } .ge-lock { flex: 1; display: flex; flex-direction: column; gap: 12px; }
  .ge-t { display: flex; align-items: center; gap: 8px; font: 600 16px Inter, sans-serif; }
  .ge-row { display: flex; gap: 12px; justify-content: center; } .ge-slow { font-size: 22px; }
  .ge-f { display: flex; flex-direction: column; gap: 12px; } .ge-f input { min-height: 56px; padding: 0 16px; border-radius: 18px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.08); color: #fff; font: 600 18px Inter, sans-serif; outline: none; }
  .ge-f input.good { border-color: #34d399; } .ge-f input.badv { border-color: #f87171; }
  .ge-res { padding: 14px 16px; border-radius: 18px; font: 600 15px Inter, sans-serif; } .ge-res.ok { background: rgba(52,211,153,.22); } .ge-res.no { background: rgba(248,113,113,.22); }
  .ge-note, .ge-tiles, .ge-line { display: flex; flex-wrap: wrap; gap: 8px; padding: 16px; border-radius: 20px; background: rgba(250,204,21,.12); border: 1px dashed rgba(250,204,21,.5); }
  .ge-tiles { background: rgba(255,255,255,.05); border-color: rgba(255,255,255,.18); } .ge-line { min-height: 60px; background: rgba(34,211,238,.1); border-color: rgba(34,211,238,.5); }
  .ge-w { min-height: 44px; padding: 0 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.22); background: rgba(24,21,46,.5); color: #fff; font: 600 16px Inter, sans-serif; cursor: pointer; }
  .ge-w.on { background: #f87171; color: #1a1530; } .ge-w.no { outline: 2px solid #fff; }
  .ge-sit, .ge-card { padding: 18px; border-radius: 20px; background: rgba(34,211,238,.14); border: 1px solid rgba(34,211,238,.45); font: 600 17px/1.4 Inter, sans-serif; text-align: center; }
  .ge-card { display: flex; flex-direction: column; gap: 8px; } .ge-card b { font: 700 22px Unbounded, Inter, sans-serif; } .ge-card small { opacity: .75; font-weight: 500; }
  .ge-hint { text-align: center; font: 700 22px/1 monospace; letter-spacing: .2em; opacity: .85; }
  .ge-rule { display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border-radius: 16px; background: rgba(167,139,250,.16); font-size: 14px; }
  .gx-new { display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: 22px; border: 2px solid #22d3ee; background-color: rgba(24,21,46,.38); background-image: linear-gradient(rgba(34,211,238,.2), rgba(34,211,238,.2)); color: #fff; text-align: left; cursor: pointer; font: inherit; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
  .gx-new .gx-i { flex: none; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 16px; background: #22d3ee; color: #1a1530; }
  .gx-new small { display: block; font: 600 11px Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: #67e8f9; margin-bottom: 2px; } .gx-new b { display: block; font: 600 16px Inter, sans-serif; } .gx-new span.h { display: block; font: 500 13px Inter, sans-serif; opacity: .8; margin-top: 2px; }
  html.app-paused .gb-w { animation-play-state: paused; }`;
  document.head.appendChild(css);

  /* ---------- page ---------- */
  const coll = set => { const ps = [...new Set(set.words.map(w => picOf(w.en)).filter(Boolean))].slice(0, 4);
    if (ps.length >= 4) return `<div class="gx-coll" style="--c:${set.c}">${ps.map(p => `<span data-raw-emoji>${esc(p)}</span>`).join("")}</div>`;
    const w0 = set.words[0] || { en: "?" };
    return `<div class="gx-coll one" style="--c:${set.c}"><span${ps[0] ? " data-raw-emoji" : ""}>${esc(ps[0] || w0.en.replace(/^to /i, "").charAt(0).toUpperCase())}</span></div>`; };
  let shown = 12;
  const page = host => {
    const L = lv(), list = setsOf(L);
    if (!list.length) { host.innerHTML = `<h1 class="page-h">Ігри</h1><p class="lead">Для твого рівня ще немає наборів.</p>`; return; }
    const cur = current(list), ng = nextGame(cur) || "cards", why = (S().placement && S().placement.level) ? "за тестом рівня й пройденими уроками" : "за твоїми пройденими уроками";
    const dn = list.filter(setDone).length;
    host.innerHTML = `<h1 class="page-h">Ігри</h1>
    <div class="gx">
      <section class="gx-card gx-hero" style="--tint:${rgba(cur.c, .22)};--lc:${LVC[L]}">
        <div class="gx-lv"><b>${L}</b><span>Твій рівень ${why}. Ігри підібрано під нього, а складність росте з кожним пройденим набором (зараз: ${DLBL[diff(ng)]}).</span></div>
        <div class="gx-set">${coll(cur)}<div class="gx-st"><small>${esc(cur.kind)} · набір ${cur.i + 1} · ${cur.words.length} слів</small><h3>${esc(cur.title)}</h3></div></div>
        <div class="gx-path">${PATH.map((g, k) => { const G = GAMES[g], d = gDone(cur, g), lock = !d && PATH.indexOf(ng) < k;
          return `<button class="gx-step${d ? " done" : ""}${g === ng && !setDone(cur) ? " cur" : ""}${lock ? " lock" : ""}" style="--c:${G.c};--t:${rgba(G.c, .2)}" data-gxg="${g}" data-gxs="${esc(cur.id)}"${lock ? " aria-disabled=\"true\"" : ""}>
            <span class="gx-i">${SV(IC[g], 26)}</span><b>${G.t}</b><small>${G.h}</small><span class="gx-n">${d ? SV(IC.tick, 14) : lock ? SV(IC.lock, 13) : k + 1}</span></button>`; }).join("")}</div>
        <button class="gx-go" data-gxg="${setDone(cur) ? "cards" : ng}" data-gxs="${esc(cur.id)}">${SV(IC.play, 20)} ${setDone(cur) ? "Зіграти ще раз" : "Грати: " + GAMES[ng].t}</button>
      </section>
      <button class="gx-new" data-gxg="escape" data-gxs="${esc(cur.id)}"><span class="gx-i">${SV(IC.door, 28)}</span><span><small>Нова гра · складніше</small><b>Втеча з кімнати</b><span class="h">5 замків: почуй і напиши, знайди помилку, фраза до ситуації, склади речення, напиши слово</span></span></button>
      <h2>Набори рівня ${L} <small style="font:500 13px Inter;opacity:.7">· пройдено ${dn} з ${list.length}</small></h2>
      <div class="gx-grid">${list.slice(0, shown).map((s, i) => { const op = isOpen(list, i), d = setDone(s);
        return `<button class="gx-tile${op ? "" : " lock"}${s === cur ? " cur" : ""}" style="--c:${s.c};--t:${rgba(s.c, .2)}" data-gxset="${esc(s.id)}"${op ? "" : " aria-disabled=\"true\""}>
          ${coll(s)}<b>${esc(s.title)}</b><span class="gx-meta"><span>${s.words.length} слів</span>${op ? `<span class="gx-dots">${PATH.map(g => `<i class="${gDone(s, g) ? "on" : ""}"></i>`).join("")}</span>` : `<span class="gx-lk">${SV(IC.lock, 16)}</span>`}</span></button>`; }).join("")}</div>
      ${list.length > shown ? `<button class="gx-more" data-gxmore>Показати ще (${list.length - shown})</button>` : ""}
    </div>`;
    host.onclick = e => {
      const m = e.target.closest("[data-gxmore]"); if (m) { shown += 12; page(host); return; }
      const t = e.target.closest("[data-gxset]"); if (t) { if (t.getAttribute("aria-disabled")) { A.toast && A.toast("Цей набір відкриється, коли пройдеш попередній або урок цієї теми."); return; }
        const s = list.find(x => x.id === t.dataset.gxset); if (s) play(s, nextGame(s) || "cards", host); return; }
      const g = e.target.closest("[data-gxg]"); if (!g) return; if (g.getAttribute("aria-disabled")) { A.toast && A.toast("Спершу пройди попередню гру цього набору."); return; }
      const s = list.find(x => x.id === g.dataset.gxs); if (s) play(s, g.dataset.gxg, host);
    };
  };

  /* ---------- player ---------- */
  let ov = null, timers = [];
  const clearT = () => { timers.forEach(t => { clearTimeout(t); cancelAnimationFrame(t); }); timers = []; };
  const close = () => { clearT(); if (ov) ov.remove(); ov = null; document.body.classList.remove("gx-open"); };
  addEventListener("hashchange", close);
  const save = (set, g, pct, done) => { const gp = GP(), r = (gp[set.id] = gp[set.id] || {}), o = r[g] || {};
    r[g] = { best: Math.max(o.best || 0, pct), at: Date.now(), n: (o.n || 0) + 1 }; if (done || o.done) r[g].done = 1; try { A.bump && A.bump("ex"); } catch (e) {} persist(); };
  const miss = w => { try { A.addWord(w.en, w.uk, "", "auto"); const k = A.wordKey(w.en), s = S().words[k]; if (s) { s.miss = (s.miss || 0) + 1; if (s.miss >= 2) s.weak = true; } } catch (e) {} };

  function play(set, g, host) {
    close(); document.body.classList.add("gx-open");
    ov = document.createElement("div"); ov.id = "gxPlay"; ov.className = g === "escape" ? "esc" : "th-" + g; ov.style.setProperty("--glow", rgba(GAMES[g].c, .35)); ov.style.setProperty("--c", GAMES[g].c); ov.style.setProperty("--t", rgba(GAMES[g].c, .2));
    ov.innerHTML = `<div class="gp-top"><button class="gp-x" aria-label="Закрити">${SV(IC.x, 20)}</button><div class="gp-bar"><i></i></div><span class="gp-tag">${GAMES[g].t}</span></div><div class="gp-body"></div>`;
    document.body.appendChild(ov);
    ov.querySelector(".gp-x").onclick = () => { close(); page(host); };
    const body = ov.querySelector(".gp-body"), bar = p => { const i = ov && ov.querySelector(".gp-bar i"); if (i) i.style.width = Math.round(p * 100) + "%"; };
    const finish = (pct, line, study) => {
      clearT(); bar(1); save(set, g, pct, study); const ok = pct >= 70 || !!study, nx = nextGame(set), list = setsOf(lv()), nxSet = setDone(set) ? current(list) : null;
      // honest result (Lana 12-22): earned stars bright, unearned dark; praise only for a real result
      const st = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
      const TT = [["Нічого страшного", "Спробуй ще раз, слова з помилками вже в «Повторенні»."], ["Ще не зараховано", "Варто потренуватися: для зарахування треба 70%. Слова з помилками вже в «Повторенні»."], ["Добре!", ""], ["Супер!", ""]][st];
      const sub = study && pct < 70 ? "Картки переглянуто, тож можна грати далі. Слова, яких ще не знаєш, уже в «Повторенні»." : TT[1];
      body.innerHTML = `<div class="gr${st === 3 ? " party" : ""}">${st === 3 ? `<div class="gr-conf">${Array.from({ length: 24 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 6) * .12}s;--c:${PAL[i % PAL.length]}"></i>`).join("")}</div>` : ""}<div class="gr-stars">${[0, 1, 2].map(k => `<span class="${k < st ? "on" : "off"}">${SV(IC.star, 44)}</span>`).join("")}</div>
        <h2>${study && pct < 70 ? "Картки переглянуто" : TT[0]}</h2><p>${esc(line)} ${esc(sub)}</p>
        ${ok && nx ? `<button class="gx-go" data-n="${nx}">${SV(IC.play, 20)} Далі: ${GAMES[nx].t}</button>` : ""}
        ${ok && !nx && nxSet && nxSet !== set ? `<button class="gx-go" data-ns="1">${SV(IC.play, 20)} Новий набір: ${esc(nxSet.title)}</button>` : ""}
        ${!ok ? `<button class="gx-go" data-n="${g}">${SV(IC.flip, 20)} Спробувати ще раз</button>` : ""}
        <button class="gx-go gr-2" data-back="1">До ігор</button></div>`;
      try { if (A.BUDDY && A.BUDDY.say) A.BUDDY.say(st === 3 ? "Amazing! You nailed it!" : st === 2 ? "Good job!" : "Keep practising, you can do it!"); } catch (e) {}
      body.onclick = e => { const b = e.target.closest("button"); if (!b || !body.contains(b) || !b.closest(".gr")) return;
        if (b.dataset.n) play(set, b.dataset.n, host); else if (b.dataset.ns) play(nxSet, nextGame(nxSet) || "cards", host); else { close(); page(host); } };
    };
    ({ cards, pairs, bolt, escape })[g](set, body, bar, finish);
  }

  /* 1. «Картки»: picture card, tap flips to the translation; «Ще вчу» puts it back once */
  function cards(set, body, bar, finish) {
    let q = shuffle(set.words.slice()), i = 0, first = new Set(), known = 0; const total = q.length;
    const show = () => {
      if (i >= q.length) return finish(Math.round(known / total * 100), `Ти переглянула всі ${total} карток, з першого разу знала ${known}.`, true);
      const w = q[i], c = PAL[(set.i + i) % PAL.length]; bar(i / q.length);
      body.innerHTML = `<p class="gp-h">Торкнись картки, щоб перевернути</p>
        <div class="gc-wrap"><div class="gc" style="--c:${c};--t:${rgba(c, .22)}"><div class="gc-in">
          <div class="gc-f">${picHtml(w, true)}<div class="gc-w">${esc(w.en)}</div><button class="gc-snd" aria-label="Послухати">${SV(IC.snd, 24)}</button><span class="gc-hint">${SV(IC.flip, 14)} переверни</span></div>
          <div class="gc-f bk">${picOf(w.en) ? picHtml(w, true) : ""}<div class="gc-u">${esc(w.uk)}</div><div style="opacity:.7;font:500 15px Inter">${esc(w.en)}</div></div>
        </div></div></div>
        <div class="gp-btns"><button class="no">Ще вчу</button><button class="ok">Знаю</button></div>`;
      say(w.en);
      const card = body.querySelector(".gc");
      card.onclick = e => { if (e.target.closest(".gc-snd")) { say(w.en); return; } card.classList.toggle("on"); };
      body.querySelector(".ok").onclick = () => { if (!first.has(w.en)) known++; i++; show(); };
      body.querySelector(".no").onclick = () => { if (!first.has(w.en)) { first.add(w.en); q.push(w); miss(w); } i++; show(); };
    };
    show();
  }

  /* 2. «Пари»: colourful tiles, English with picture + Ukrainian; tap two that match */
  function pairs(set, body, bar, finish) {
    const L = lv(), D = diff("pairs"), n = Math.min(set.words.length, D >= 2 ? 8 : 6), pick = shuffle(set.words.slice()).slice(0, n);
    const tiles = shuffle(pick.flatMap((w, k) => [{ k, en: 1, w }, { k, en: 0, w }])); let sel = null, left = n, mist = 0, over = false; const t0 = Date.now();
    const SEC = Math.max(30, ({ A1: 75, A2: 70, B1: 60, B2: 55, C1: 50, C2: 45 }[L] || 60) - D * 8 + (n > 6 ? 15 : 0)); let rest = SEC * 1000, lastT = Date.now();
    body.innerHTML = `<div class="gp-stat"><span id="gxMis">помилок: 0</span><span class="gx-clock" id="gxClk">${SV(IC.clock, 18)}<b>${fmt(rest)}</b></span></div>
      <div class="gpair">${tiles.map((t, j) => { const c = PAL[(j * 3 + set.i) % PAL.length];
        return `<button data-j="${j}" style="--c:${c};--t:${rgba(c, .3)}">${t.en ? (picOf(t.w.en) ? picHtml(t.w) : "") + `<span>${esc(t.w.en)}</span>` : `<span>${esc(t.w.uk)}</span>`}</button>`; }).join("")}</div>`;
    const clk = () => { if (over || !ov) return; const now = Date.now(); if (!window.appPaused) rest -= now - lastT; lastT = now; rest = Math.max(0, rest);
      const c = body.querySelector("#gxClk"); if (c) { c.querySelector("b").textContent = fmt(rest + 999); c.classList.toggle("low", rest <= 10000); }
      if (rest <= 0) { over = true; sfx("timeup"); const found = n - left; return timers.push(setTimeout(() => finish(Math.round(found / (n + mist) * 100), `Час вийшов! Знайдено ${found} з ${n} пар, помилок: ${mist}.`), 900)); }
      if (!window.appPaused) sfx(rest <= 10000 ? "tick2" : "tick"); timers.push(setTimeout(clk, 1000)); };
    timers.push(setTimeout(clk, 1000));
    body.querySelector(".gpair").onclick = e => { if (over) return; const b = e.target.closest("button[data-j]"); if (!b || b.classList.contains("ok")) return; const t = tiles[b.dataset.j];
      if (t.en) say(t.w.en);
      if (!sel) { sel = b; b.classList.add("sel"); return; } if (sel === b) { b.classList.remove("sel"); sel = null; return; }
      const s = tiles[sel.dataset.j], a = sel; sel = null;
      if (s.k === t.k && s.en !== t.en) { a.classList.remove("sel"); a.classList.add("ok"); b.classList.add("ok"); left--; bar((n - left) / n);
        if (!left) { over = true; } if (!left) timers.push(setTimeout(() => { const sec = Math.round((Date.now() - t0) / 1000); finish(Math.max(0, Math.round(n / (n + mist) * 100)), `${n} пар за ${sec} с, помилок: ${mist}.`); }, 700)); }
      else { mist++; sfx("no"); miss(t.w); body.querySelector("#gxMis").textContent = "помилок: " + mist; a.classList.remove("sel"); a.classList.add("no"); b.classList.add("no"); timers.push(setTimeout(() => { a.classList.remove("no"); b.classList.remove("no"); }, 400)); }
    };
  }

  /* 3. «Блискавка»: the word falls; pick its translation before it lands. 10 words, 3 hearts, faster each time */
  function bolt(set, body, bar, finish) {
    const L = lv(), D = diff("bolt"), base = Math.max(4, ({ A1: 9, A2: 8, B1: 7, B2: 6.5, C1: 6, C2: 5.5 }[L] || 8) - D * .7), N = Math.min(10 + D * 2, set.words.length + 2 + D * 2);
    const pool = shuffle(set.words.slice()); let k = 0, right = 0, hearts = 3, busy = false;
    body.innerHTML = `<div class="gp-stat"><span class="gb-hearts">${[0, 1, 2].map(i => `<span data-h="${i}">${SV(IC.heart, 22)}</span>`).join("")}</span><span id="gxSc">0 з ${N}</span></div>
      <div class="gb-sky"></div><div class="gb-opts"></div>`;
    const sky = body.querySelector(".gb-sky"), opts = body.querySelector(".gb-opts");
    const end = () => finish(Math.round(right / N * 100), `Правильно ${right} з ${N}.`);
    const next = () => {
      if (k >= N || hearts <= 0) return timers.push(setTimeout(end, 500));
      const w = pool[k % pool.length], c = PAL[(k + set.i) % PAL.length], dur = Math.max(3.2, base - k * .35) * 1000;
      const others = alike(w, set, D >= 2 ? 3 : 2, x => x.uk), list = shuffle([w, ...others]);
      sky.innerHTML = `<div class="gb-w" style="--c:${c}">${picOf(w.en) ? picHtml(w) : ""}<span>${esc(w.en)}</span></div>`;
      opts.innerHTML = list.map(o => `<button data-ok="${o === w ? 1 : 0}" style="--t:${rgba(c, .18)}">${esc(o.uk)}</button>`).join("");
      say(w.en); busy = false;
      const el = sky.querySelector(".gb-w"), H = () => sky.clientHeight - el.offsetHeight - 8; let t0 = null, paused = 0, last = 0;
      const step = ts => { if (!ov || !el.isConnected) return; if (window.appPaused) { if (last) paused += ts - last; last = ts; timers.push(requestAnimationFrame(step)); return; } last = 0;
        if (t0 == null) t0 = ts; const p = Math.min(1, (ts - t0 - paused) / dur);
        const iv = p > .7 ? 450 : 1000; if (!busy && ts - (el.__tk || 0) > iv) { el.__tk = ts; sfx(p > .7 ? "tick2" : "tick"); } el.style.top = (p * H()) + "px"; el.style.transform = "translate(-50%, 0)";
        if (p >= 1) return lose(); timers.push(requestAnimationFrame(step)); };
      const lose = () => { if (busy) return; busy = true; hearts--; sfx(hearts > 0 ? "no" : "timeup"); miss(w); el.classList.add("miss"); const hb = body.querySelector(`[data-h="${hearts}"]`); if (hb) hb.classList.add("off");
        opts.querySelector('[data-ok="1"]').classList.add("ok"); k++; bar(k / N); timers.push(setTimeout(next, 1100)); };
      timers.push(requestAnimationFrame(step));
      opts.onclick = e => { const b = e.target.closest("button"); if (!b || busy) return;
        if (b.dataset.ok === "1") { busy = true; right++; b.classList.add("ok"); el.classList.add("hit"); body.querySelector("#gxSc").textContent = `${right} з ${N}`; k++; bar(k / N); timers.push(setTimeout(next, 550)); }
        else { b.classList.add("no"); lose(); } };
    };
    next();
  }


  /* 4. «Втеча з кімнати» (Lana 12-21: games must be harder, not «знаю / не знаю»): a story with 5 locks, each a different skill.
     ① hear and type ② find the mistake in a note and fix it ③ the right phrase for a situation ④ build the sentence ⑤ type the word.
     3 lives, 5 minutes. Grammar comes only from rules she has met (S.gm), or a rule card is shown first. Unseen phrases get a card first. */
  const ROOMS = [
    ["Студія звукозапису", "Ти засиділась у студії, а двері зачинились. Щоб вийти, відкрий 5 замків."],
    ["Нічне кафе", "Кафе вже закрите, а ти ще всередині. Бариста залишив 5 загадок на дверях."],
    ["Арт-галерея", "Сигналізація заблокувала зал. Відкрий 5 замків, поки не приїхала охорона."]];
  const loadJs = src => new Promise(res => { const sc = document.createElement("script"); sc.src = src; sc.async = true; sc.onload = sc.onerror = () => res(); document.head.appendChild(sc); });
  const prepEscape = async set => { const jobs = []; if (!window.GRAM_MAX) jobs.push(loadJs("grammar-max.js")); if (A.need && !(A.PHR && A.PHR.DATA)) jobs.push(A.need("phrases").catch(() => {})); await Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 4000))]); };
  const gramPick = set => { const G = window.GRAM_MAX || {}, L = lv(), lvl = (A.C.levels || []).find(x => x.id === L), gm = S().gm || {};
    const units = [set.unit].concat((lvl ? lvl.units : []).map(u => u.id)).filter((u, i, a) => u && G[u] && a.indexOf(u) === i);
    const met = []; units.forEach(u => G[u].forEach((r, k) => { if (gm[u] && gm[u][k]) met.push({ u, k, r }); }));
    if (met.length) return Object.assign(met[Math.floor(Math.random() * met.length)], { seen: 1 });
    const u = units[0]; return u ? { u, k: 0, r: G[u][0], seen: 0 } : null; };
  const words = s => s.split(/\s+/).filter(Boolean);
  function escape(set, body, bar, finish) {
    const room = ROOMS[(set.i + (GP()[set.id] && GP()[set.id].escape ? GP()[set.id].escape.n : 0)) % ROOMS.length];
    body.innerHTML = `<div class="gr"><span class="ge-door">${SV(IC.door, 64)}</span><h2>${room[0]}</h2><p>${room[1]}</p><p style="opacity:.7;font-size:13px">5 замків · 3 життя · ${fmt(300000 - diff("escape") * 30000)} хв. Тут треба писати й думати, а не лише вибирати.</p><button class="gx-go" id="geGo">${SV(IC.play, 20)} Почати</button></div>`;
    body.querySelector("#geGo").onclick = async () => { body.innerHTML = `<p class="gp-h">Готую замки…</p>`; await prepEscape(set); run(); };
    const run = () => {
      let lives = 3, first = 0, n = 0; const t0 = Date.now(), LIM = 300000 - diff("escape") * 30000, locks = ["hear", "fix", "phrase", "build", "type"];
      const pool = shuffle(set.words.slice()), wAt = i => pool[i % pool.length];
      const head = () => `<div class="gp-stat"><span class="gb-hearts">${[0, 1, 2].map(i => `<span class="${i < lives ? "" : "off"}">${SV(IC.heart, 22)}</span>`).join("")}</span><span id="geT" class="gx-clock">${(() => { const l = Math.max(0, LIM - (Date.now() - t0)); return Math.floor(l / 60000) + ":" + String(Math.floor(l / 1000) % 60).padStart(2, "0"); })()}</span><span>Замок ${Math.min(n + 1, 5)} з 5</span></div>`;
      const tick = () => { const left = Math.max(0, LIM - (Date.now() - t0)), el = body.querySelector("#geT"); if (el) el.textContent = Math.floor(left / 60000) + ":" + String(Math.floor(left / 1000) % 60).padStart(2, "0");
        if (el) el.classList.toggle("low", left <= 30000);
        if (!left) { sfx("timeup"); return timers.push(setTimeout(() => done("Час вийшов."), 900)); } if (!window.appPaused) sfx(left <= 30000 ? "tick2" : "tick"); timers.push(setTimeout(tick, 1000)); };
      const done = why => { const pct = Math.round(first / 5 * 100); finish(pct, `${why} Відкрито з першої спроби ${first} з 5.`); };
      const next = ok1 => { if (ok1) first++; n++; bar(n / 5); if (n >= 5) return done("Ти вибралась!"); if (lives <= 0) return done("Життя закінчились."); show(); };
      // one lock: html, check(answer) -> bool, right text; wrong answer costs a life and shows the right one
      const lock = (title, html, wire) => { body.innerHTML = head() + `<div class="ge-lock"><div class="ge-t">${SV(IC.lock, 18)} ${title}</div>${html}</div>`; wire(body.querySelector(".ge-lock")); };
      const result = (box, ok, right, cont) => { box.querySelectorAll("button,input").forEach(x => x.disabled = true);
        if (!ok) { sfx("no"); lives--; body.querySelectorAll(".gb-hearts span")[lives] && body.querySelectorAll(".gb-hearts span")[lives].classList.add("off"); }
        box.insertAdjacentHTML("beforeend", `<div class="ge-res ${ok ? "ok" : "no"}">${ok ? "Замок відкрито!" : "Правильно: <b>" + esc(right) + "</b>"}</div><button class="gx-go ge-next">Далі</button>`);
        box.querySelector(".ge-next").onclick = () => cont(ok); };
      const typeBox = (ph, ans, extra, onOk) => `<form class="ge-f">${extra || ""}<input autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(ph)}"><button class="gx-go">Перевірити</button></form>`;
      const eq = (a, b) => window.ansEq ? window.ansEq(a, b) : a.trim().toLowerCase() === b.trim().toLowerCase();
      const wireType = (box, ans, w) => { const f = box.querySelector(".ge-f"), inp = f.querySelector("input"); setTimeout(() => inp.focus(), 50);
        f.onsubmit = e => { e.preventDefault(); if (!inp.value.trim()) return; const ok = eq(inp.value, ans); inp.classList.add(ok ? "good" : "badv"); if (!ok && w) miss(w); say(ans); result(box, ok, ans, next); }; };
      const show = () => {
        const kind = locks[n];
        if (kind === "hear") { const w = wAt(0);
          lock("Почуй слово і напиши його", `<div class="ge-row"><button class="gc-snd" data-s>${SV(IC.snd, 24)}</button><button class="gc-snd ge-slow" data-sl aria-label="Повільно" style="width:auto;padding:0 18px;border-radius:26px;font:600 15px Inter">Повільно</button></div>` + typeBox("Що ти почула?"), box => {
            box.querySelector("[data-s]").onclick = () => say(w.en); box.querySelector("[data-sl]").onclick = () => { try { A.L && A.L.sayOne ? A.L.sayOne(w.en, "buttery", .7) : say(w.en); } catch (e) { say(w.en); } };
            setTimeout(() => say(w.en), 300); wireType(box, w.en, w); }); return; }
        if (kind === "fix") { const g = gramPick(set); if (!g || !g.r || !(g.r[3] || []).length) { locks[n] = "type2"; return show(); }
          const it = g.r[3][Math.floor(Math.random() * g.r[3].length)], wrong = it[2 + Math.floor(Math.random() * 2)] || it[2], sent = it[0].replace("___", wrong), ws = words(sent);
          const wi = ws.findIndex(x => x.replace(/[.,!?]/g, "") === wrong.split(" ")[0].replace(/[.,!?]/g, ""));
          const rule = !g.seen ? `<div class="ge-rule"><b>Підказка: ${esc(g.r[0])}</b><span>${esc(g.r[1])}</span></div>` : "";
          lock("У записці помилка. Торкнись неправильного слова", rule + `<div class="ge-note">${ws.map((x, i) => `<button class="ge-w" data-i="${i}">${esc(x)}</button>`).join(" ")}</div><div class="ge-fix" hidden></div>`, box => {
            box.querySelector(".ge-note").onclick = e => { const b = e.target.closest(".ge-w"); if (!b || box.dataset.step) return; box.dataset.step = 1; const hit = +b.dataset.i === wi || (wi < 0 && b.textContent.includes(wrong));
              b.classList.add(hit ? "on" : "no"); if (!hit && wi >= 0) box.querySelectorAll(".ge-w")[wi].classList.add("on");
              const fx = box.querySelector(".ge-fix"); fx.hidden = false; const opts = shuffle([it[1], it[2], it[3]].filter(Boolean));
              fx.innerHTML = `<p class="gp-h" style="margin:12px 0">Чим замінити «${esc(wrong)}»?</p><div class="gb-opts">${opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
              fx.querySelector(".gb-opts").onclick = ev => { const o = ev.target.closest("[data-o]"); if (!o) return; const ok = hit && o.dataset.o === it[1]; o.classList.add(o.dataset.o === it[1] ? "ok" : "no");
                if (o.dataset.o !== it[1]) fx.querySelector(`[data-o="${CSS.escape(it[1])}"]`).classList.add("ok"); const full = it[0].replace("___", it[1]); say(full);
                try { const gm = (S().gm = S().gm || {}); gm[g.u] = gm[g.u] || {}; if (!gm[g.u][g.k]) gm[g.u][g.k] = { b: 1, n: Date.now() + 864e5, t0: Date.now(), at: Date.now(), w: 0 }; } catch (e2) {}
                result(box, ok, full, next); }; }; }); return; }
        if (kind === "phrase") { const L = lv(), D = (A.PHR && A.PHR.DATA && A.PHR.DATA[L]) || []; const cand = D.filter(p => p.when && p.en.length < 40);
          if (cand.length < 3) { locks[n] = "type2"; return show(); }
          const seen = cand.filter(p => (S().phr || {})[p.en]), p = shuffle(seen.length ? seen : cand)[0], opts = shuffle([p].concat(look(p, cand.filter(x => x !== p && x.when !== p.when && x.uk !== p.uk), 2, x => x.en)));
          const ask = () => lock("Яку фразу тут скажуть?", `<div class="ge-sit">${esc(p.when)}</div><div class="gb-opts">${opts.map(o => `<button data-o="${esc(o.en)}">${esc(o.en)}</button>`).join("")}</div>`, box => {
            box.querySelector(".gb-opts").onclick = e => { const o = e.target.closest("[data-o]"); if (!o) return; const ok = o.dataset.o === p.en; o.classList.add(ok ? "ok" : "no"); if (!ok) box.querySelector(`[data-o="${CSS.escape(p.en)}"]`).classList.add("ok");
              say(p.en); try { const ph = (S().phr = S().phr || {}); ph[p.en] = ph[p.en] || { ok: 0 }; if (ok) ph[p.en].ok = (ph[p.en].ok || 0) + 1; } catch (e2) {} result(box, ok, p.en, next); }; });
          if ((S().phr || {})[p.en]) return ask();
          body.innerHTML = head() + `<div class="ge-lock"><div class="ge-t">Нова фраза: подивись і послухай</div><div class="ge-card"><b>${esc(p.en)}</b><span class="tuk">${esc(p.uk)}</span><small>${esc(p.ex || "")}</small></div><button class="gx-go">Зрозуміло</button></div>`; say(p.en);
          body.querySelector(".ge-lock .gx-go").onclick = ask; return; }
        if (kind === "build") { const g = gramPick(set), ex = g && g.r && (g.r[2] || []).filter(x => words(x).length >= 3 && words(x).length <= 9);
          if (!ex || !ex.length) { locks[n] = "type2"; return show(); }
          const sent = ex[Math.floor(Math.random() * ex.length)], ws = words(sent), extra = look(ws[Math.floor(Math.random() * ws.length)], set.words.map(w => w.en).concat(levelWords().map(w => w.en)).filter(x => !/\s/.test(x) && !ws.includes(x)), 1)[0];
          const tiles = shuffle(ws.concat(extra ? [extra] : []).map((t, i) => ({ t, i })));
          lock("Склади речення, щоб відкрити сейф (одне слово зайве)", `<div class="ge-line"></div><div class="ge-tiles">${tiles.map((x, j) => `<button class="ge-w" data-j="${j}">${esc(x.t)}</button>`).join("")}</div><button class="gx-go ge-chk">Перевірити</button>`, box => {
            const line = box.querySelector(".ge-line"), tl = box.querySelector(".ge-tiles");
            tl.onclick = e => { const b = e.target.closest(".ge-w"); if (b) line.appendChild(b); };
            line.onclick = e => { const b = e.target.closest(".ge-w"); if (b) tl.appendChild(b); };
            box.querySelector(".ge-chk").onclick = () => { const got = [...line.querySelectorAll(".ge-w")].map(b => b.textContent).join(" "); if (!got) return; const ok = eq(got, sent); say(sent); result(box, ok, sent, next); }; }); return; }
        // type: Ukrainian word → English, only the first letter shown
        const w = wAt(kind === "type2" ? 2 : 1), hint = w.en.charAt(0) + w.en.slice(1).replace(/[a-z]/gi, "·");
        lock("Напиши англійською", `<div class="ge-sit">${esc(w.uk)}</div><div class="ge-hint">${esc(hint)}</div>` + typeBox("English"), box => wireType(box, w.en, w));
      };
      tick(); show();
    };
  }

  /* ---------- route ---------- */
  const old = A.EXTRA.games;
  A.EXTRA.games = function (host, src) { if (src && old) return old.apply(this, arguments); return page(host); };
  A.GAMES_PATH = { sets: () => setsOf(lv()), current: () => current(setsOf(lv())), play: (id, g) => { const s = setsOf(lv()).find(x => x.id === id); if (s) play(s, g || nextGame(s) || "cards", document.getElementById("xv") || document.body); } };
  try { const r = A.route && A.route(); if (r && r.view === "games" && !r.arg) { const h = document.getElementById("xv"); if (h) page(h); } } catch (e) {}
})();
