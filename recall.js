/* recall.js — «🧠 Пригадай»: memory without cramming (Lana 12-17: «не люблю зубрити, мозок має запамʼятовувати сам»).
   Replaces the old flash cards (self-graded «Знаю / Не памʼятаю») on #review with real retrieval:
     • guess  — the word sits in a real sentence; you guess the meaning from context BEFORE options appear (box 0–1)
     • pick   — the word is a gap in a sentence; pick it from 4 (box 2–3)
     • type   — the gap must be recalled and typed; hint ladder: first letter → hear it → options (box ≥4)
     • own    — use the word in YOUR sentence about music / web / drawing; AI checks and gives a natural spoken version
     • situ   — phrases: a real situation + example with a gap → which phrase fits (trap = word-by-word translation)
     • story  — AI writes a tiny story about you with today's words as gaps (mode «Історія з моїх слів»)
   Grading is automatic (no «Знаю» buttons): right without help → next meeting further away; with a hint → tomorrow;
   wrong → comes back in a minute in an easier form, and the word steps back. Same 8 meetings (0,1,3,5,7,14,21,30 days).
   Learned phrases (S.phr[en].ok ≥ 2) join the schedule: S.recall.p[en] = {box, due}.
   API: APP.RECALL.mount(host) (#review), APP.RECALL.items(n) — due items for other games. */
(function () {
  const A = window.APP; if (!A) return;
  const { esc, norm, shuffle, today, dayAdd, plural } = A;
  const INT = [0, 1, 3, 5, 7, 14, 21, 30], MASTER = A.MASTER || 7;
  const R = () => { const S = A.S; S.recall = S.recall || {}; const r = S.recall; r.p = r.p || {}; r.ctx = r.ctx || {}; r.log = r.log || {}; return r; };
  const lv = () => { try { return A.gLevel ? A.gLevel() : "A2"; } catch (e) { return "A2"; } };
  const say = t => { try { A.speak(t); } catch (e) {} };

  /* ---------- sentence corpus: topic bank situations, grammar drills, phrase examples ---------- */
  let CORP = null;
  function corpus() {
    if (CORP && !(window.PHRASES && !CORP.ph)) return CORP;
    const out = [];
    const pair = s => { const [en, uk] = String(s).split("|"); if (en && /\s/.test(en.trim())) out.push({ en: en.trim(), uk: (uk || "").trim() }); };
    try { (window.TOPIC_BANK || []).forEach(t => (t[4] || []).forEach(([, list]) => String(list || "").split(";").forEach(pair))); } catch (e) {}
    try { const D = window.DRILL && window.DRILL.data; if (D) Object.values(D).forEach(ls => ls.forEach(l => pair(l))); } catch (e) {}
    let ph = false;
    try { const P = window.PHRASES; if (P) { ph = true; Object.values(P).forEach(ls => ls.forEach(l => { const f = l.split("|"); pair(f[3] + "|" + f[4]); })); } } catch (e) {}
    try { (A.C.levels || []).forEach(l => l.units.forEach(u => (u.examples || []).forEach(pair))); } catch (e) {}
    CORP = out; CORP.ph = ph; return CORP;
  }
  // where is the word in the sentence (any simple ending: -s -ed -ing -er …)
  function findIn(sent, en) {
    const base = String(en).replace(/\(.*?\)/g, "").replace(/^to\s+/i, "").split(/\s*[\/—–]\s*/)[0].trim(); if (!base) return null;
    const words = base.split(/\s+/).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const stem = w => w.length > 3 && /e$/i.test(w) ? w.slice(0, -1) + "e?" : w;
    const re = new RegExp("\\b(" + words.map((w, i) => i === words.length - 1 || words.length === 1 ? stem(w) + "(?:s|es|d|ed|ing|er|est|ly|'s)?" : w).join("\\s+") + ")\\b", "i");
    const m = re.exec(sent); return m ? { i: m.index, s: m[1] } : null;
  }
  function sentenceFor(w) {
    const k = A.wordKey(w.en), c = R().ctx[k];
    if (c && findIn(c.en, w.en)) return c;
    if (w.ctx && findIn(w.ctx, w.en) && w.ctx.split(/\s+/).length >= 4 && w.ctx.length < 180) return { en: w.ctx, uk: "" };
    // prefer a sentence whose translation contains the word's meaning (so «tall» isn't taken from «a tall order»)
    const stems = String(w.uk || "").toLowerCase().split(/[,;\/()]+|\s+/).filter(x => x.length >= 3).map(x => x.slice(0, Math.max(3, Math.min(5, x.length - 2))));
    const score = p => (stems.some(st => p.uk.toLowerCase().includes(st)) ? 0 : 100) + Math.abs(p.en.length - 55) / 10;
    let best = null, bs = 1e9;
    for (const p of corpus()) { if (p.en.length > 120 || !findIn(p.en, w.en)) continue; const sc = score(p); if (sc < bs) { bs = sc; best = p; } }
    return best;
  }
  // missing sentences: ask AI once for all of them (natural spoken English about Lana's interests)
  async function fillSentences(ws) {
    const miss = ws.filter(w => !sentenceFor(w)).slice(0, 14); if (!miss.length) return;
    try {
      const s = await A.getSample(); if (!s) return;
      const ask = s(`For each English word or phrase below write ONE short, natural, spoken-style English sentence (max 14 words, CEFR ${lv()}) that a young woman who loves music, web development and drawing might really say. Use the word exactly (a natural form is ok). Add a natural Ukrainian translation. Answer ONLY with JSON array: [{"w":"word","en":"sentence","uk":"переклад"}]\n\nWords: ${miss.map(w => w.en).join("; ")}`, { modelTier: "quick" });
      const r = await Promise.race([ask, new Promise((_, no) => setTimeout(() => no(0), 12000))]);
      const arr = JSON.parse(String(r.text || "").replace(/^[^\[]*/, "").replace(/[^\]]*$/, ""));
      arr.forEach(o => { const w = miss.find(x => norm(x.en) === norm(o.w)) || miss.find(x => findIn(o.en || "", x.en)); if (w && o.en && findIn(o.en, w.en)) R().ctx[A.wordKey(w.en)] = { en: o.en, uk: o.uk || "" }; });
      A.persist();
    } catch (e) {}
  }

  /* ---------- phrases on the same 8-meeting schedule ---------- */
  function phraseList() { const P = window.PHRASES; if (!P) return []; const out = []; Object.entries(P).forEach(([L, ls]) => ls.forEach(l => { const f = l.split("|"); out.push({ en: f[0], uk: f[1], trap: f[2], ex: f[3], exuk: f[4], when: f[5], lv: L }); })); return out; }
  function phraseDue() {
    const S = A.S, phr = S.phr || {}, r = R(), t = today(), all = phraseList(), out = [];
    all.forEach(p => { const st = phr[p.en]; if (!st || (st.ok || 0) < 2) return;
      if (!r.p[p.en]) r.p[p.en] = { box: 1, due: dayAdd(String(st.at ? new Date(st.at).toISOString().slice(0, 10) : t), 1) };
      if (r.p[p.en].due <= t) out.push(p); });
    return out;
  }
  function gradePhrase(p, g) {
    const s = R().p[p.en] || (R().p[p.en] = { box: 1, due: today() });
    s.seen = (s.seen || 0) + 1;
    if (g === "again") { s.box = Math.max(0, s.box - 2); s.due = today(); }
    else if (g === "hard") s.due = dayAdd(today(), 1);
    else { s.box = Math.min(INT.length - 1, s.box + (g === "great" ? 2 : 1)); s.due = dayAdd(today(), INT[s.box]); }
    A.bump("rev"); A.persist();
  }
  function gradeWord(w, g) {
    if (g === "great") { A.grade(w, "good"); w.box = Math.min(INT.length - 1, w.box + 1); w.due = dayAdd(today(), INT[w.box]); A.persist(); }
    else A.grade(w, g);
  }

  /* ---------- distractors ---------- */
  function poolWords() {
    const out = []; Object.values(A.S.words || {}).forEach(w => w.uk && out.push([w.en, w.uk]));
    const L = lv(); try { (window.TOPIC_BANK || []).forEach(t => String((t[3] || {})[L] || "").split(";").forEach(s => { const [e, u] = s.split("|"); if (e && u) out.push([e, u]); })); } catch (e) {}
    return out;
  }
  function others(field, right, n, like) {
    const mine = shuffle(Object.values(A.S.words || {}).filter(w => w.uk).map(w => [w.en, w.uk])), P = mine.concat(shuffle(poolWords().slice(mine.length))), seen = new Set([norm(right)]), out = [];
    const ok = x => !seen.has(norm(x)) && (!like || Math.abs(x.length - like.length) < Math.max(4, like.length * .6));
    for (const p of P) { const v = p[field]; if (v && ok(v)) { seen.add(norm(v)); out.push(v); if (out.length >= n) break; } }
    return out;
  }

  /* ---------- building today's session ---------- */
  function items(n = 12, extra) {
    let words = extra ? shuffle(Object.values(A.S.words).filter(w => !(A.isKnown && A.isKnown(w.en)))).slice(0, n) : A.dueWords().slice().sort((a, b) => (a.due < b.due ? -1 : 1));
    words = words.slice(0, n);
    const phs = (extra ? shuffle(phraseList().filter(p => (A.S.phr || {})[p.en] && A.S.phr[p.en].ok >= 2)) : phraseDue()).slice(0, Math.max(3, n - words.length));
    const out = []; let own = 0;
    words.forEach((w, i) => {
      const s = sentenceFor(w), box = w.box || 0;
      if (!s && !w.uk) return;
      let type = !s ? (box >= 4 ? "recall" : "meaning") : box <= 1 ? "guess" : box <= 3 ? "pick" : "type";
      if (type === "guess" && !w.uk) type = "pick";
      if (box >= 2 && own < 2 && i % 4 === 3) { type = "own"; own++; }
      out.push({ kind: "w", w, s, type });
    });
    phs.forEach(p => out.push({ kind: "p", p, type: ((R().p[p.en] || {}).box || 1) <= 1 ? "pmean" : "situ" }));
    // interleave: words and phrases mixed, not in blocks (mixing helps memory)
    const ws = out.filter(x => x.kind === "w"), ps = out.filter(x => x.kind === "p"), mix = [];
    while (ws.length || ps.length) { if (ws.length) mix.push(ws.shift()); if (ws.length) mix.push(ws.shift()); if (ps.length) mix.push(ps.shift()); }
    return mix;
  }

  /* ---------- styles ---------- */
  const css = document.createElement("style");
  css.textContent = `
  .rc { display:grid; grid-template-columns:minmax(0,1fr) 260px; gap:12px; align-items:start; }
  .rc-card { border-radius:var(--r-tile); background:rgba(255,255,255,.06); border:1px solid var(--line); padding:22px 20px; min-height:300px; display:flex; flex-direction:column; gap:14px; }
  .rc-top { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; font-size:12.5px; color:var(--ink-3); }
  .rc-dots { display:flex; gap:4px; flex-wrap:wrap; } .rc-dots i { width:9px; height:9px; border-radius:50%; background:rgba(255,255,255,.15); } .rc-dots i.ok { background:var(--ok); } .rc-dots i.no { background:var(--bad); } .rc-dots i.cur { background:var(--acc); box-shadow:0 0 0 3px rgba(255,255,255,.12); }
  .rc-q { font-size:14px; color:var(--ink-2); line-height:1.5; }
  .rc-s { font-family:var(--f-head); font-weight:300; font-size:clamp(21px,3.4vw,30px); line-height:1.3; overflow-wrap:anywhere; }
  .rc-s b { font-weight:600; color:var(--acc); } .rc-gap { display:inline-block; min-width:3.2em; border-bottom:2px dashed var(--acc); color:var(--acc); text-align:center; }
  .rc-sit { font-size:14px; padding:10px 12px; border-radius:12px; background:rgba(255,255,255,.05); border:1px solid var(--line-soft); }
  .rc-ops { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:8px; }
  .rc-ops button { text-align:left; padding:13px 14px; border-radius:14px; border:1px solid var(--line); background:rgba(255,255,255,.05); color:var(--ink); font:inherit; font-size:15px; cursor:pointer; line-height:1.35; }
  .rc-ops button:hover { background:rgba(255,255,255,.1); } .rc-ops button.ok { background:var(--ok-bg); border-color:var(--ok); } .rc-ops button.no { background:var(--bad-bg); border-color:var(--bad); }
  .rc-ops button:disabled { cursor:default; }
  .rc-in { display:flex; gap:8px; flex-wrap:wrap; } .rc-in input, .rc-in textarea { flex:1 1 220px; min-width:0; font:inherit; font-size:16px; padding:12px 14px; border-radius:14px; border:1px solid var(--line); background:rgba(0,0,0,.25); color:var(--ink); }
  .rc-in textarea { min-height:74px; resize:vertical; width:100%; }
  .rc-fb { border-radius:14px; padding:12px 14px; font-size:14px; line-height:1.5; } .rc-fb.ok { background:var(--ok-bg); } .rc-fb.no { background:var(--bad-bg); } .rc-fb.mid { background:rgba(250,204,21,.14); }
  .rc-fb .en { font-size:16px; margin-top:6px; } .rc-fb .tuk { display:block; margin-top:4px; color:var(--ink-2); }
  .rc-row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; } .rc-row .grow { flex:1; }
  .rc-side { display:flex; flex-direction:column; gap:10px; } .rc-side .stat { padding:14px; border-radius:16px; background:rgba(255,255,255,.05); border:1px solid var(--line); font-size:13px; line-height:1.5; color:var(--ink-2); }
  .rc-side .lbl { font-size:11px; letter-spacing:.08em; text-transform:uppercase; color:var(--ink-3); margin-bottom:6px; }
  .rc-mem { display:grid; gap:6px; } .rc-mem div { display:grid; grid-template-columns:22px 1fr auto; gap:6px; align-items:center; } .rc-mem s { display:block; height:7px; border-radius:9px; background:rgba(255,255,255,.1); text-decoration:none; overflow:hidden; } .rc-mem s i { display:block; height:100%; background:var(--grad); }
  .rc-modes { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:10px; }
  .rc-mode { text-align:left; padding:16px; border-radius:18px; border:1px solid var(--line); background:rgba(255,255,255,.06); color:var(--ink); font:inherit; cursor:pointer; display:flex; flex-direction:column; gap:6px; }
  .rc-mode:hover { background:rgba(255,255,255,.1); } .rc-mode b { font-size:16px; font-weight:600; } .rc-mode span { font-size:13px; color:var(--ink-2); line-height:1.45; } .rc-mode em { font-style:normal; font-size:12px; color:var(--acc); }
  .rc-mode:disabled { opacity:.5; cursor:default; }
  .rc-story p { margin:0 0 8px; font-size:17px; line-height:1.55; } .rc-story .tuk { font-size:13px; color:var(--ink-2); display:block; }
  .rc-hint { font-size:13px; color:var(--ink-3); }
  @media (max-width: 860px) { .rc-card > .rc-top, .rc-head { padding-right:46px; } .rc { grid-template-columns:minmax(0,1fr); } .rc-card { padding:16px 14px; } }`;
  document.head.appendChild(css);

  /* ---------- page ---------- */
  function strength() {
    const all = Object.values(A.S.words || {}), b = [0, 0, 0, 0];
    all.forEach(w => { const x = w.box || 0; b[x <= 1 ? 0 : x <= 4 ? 1 : x < MASTER ? 2 : 3]++; });
    Object.values(R().p).forEach(s => { const x = s.box || 0; b[x <= 1 ? 0 : x <= 4 ? 1 : x < MASTER ? 2 : 3]++; });
    return b;
  }
  function side() {
    const b = strength(), tot = Math.max(1, b.reduce((a, c) => a + c, 0)), t1 = dayAdd(today(), 1);
    const tom = Object.values(A.S.words || {}).filter(w => w.due === t1).length + Object.values(R().p).filter(s => s.due === t1).length;
    const L = [["🌱", "Нове"], ["🌿", "Міцніє"], ["🌳", "Міцне"], ["🏔️", "Довга памʼять"]];
    return `<div class="rc-side">
      <div class="stat"><div class="lbl">Сила памʼяті</div><div class="rc-mem">${L.map(([e, n], i) => `<div><span>${e}</span><span>${n}<s><i style="width:${b[i] / tot * 100}%"></i></s></span><b>${b[i]}</b></div>`).join("")}</div>
      <div style="margin-top:8px">Завтра повернеться: <b>${tom}</b></div></div>
      <div class="stat"><div class="lbl">Чому без зубріння</div>Ти не перечитуєш картки. Ти щоразу <b>витягаєш</b> слово з памʼяті в живому реченні: спершу здогадуєшся з контексту, потім вставляєш, потім згадуєш сама, а далі пишеш своє речення. Кожне таке пригадування зміцнює памʼять сильніше, ніж 10 перечитувань.</div>
      <div class="stat"><div class="lbl">Як повертаються слова</div>Сама оцінювати «знаю / не знаю» не треба. Згадала без підказки: наступна зустріч далі (0 → 1 → 3 → 5 → 7 → 14 → 21 → 30 днів). З підказкою: завтра. Помилилась: слово повернеться за хвилину в легшому вигляді.</div>
      <div class="stat"><div class="lbl">Граматика</div>${(() => { const gd = A.ANALYSIS ? A.ANALYSIS.gramDue().length : 0; return `${gd ? `${gd} ${plural(gd, "тема чекає", "теми чекають", "тем чекають")} повторення.` : "Сьогодні теми повторено."} <div class="rc-row" style="margin-top:8px"><button class="btn ${gd ? "accent" : "ghost"} small" data-go="gramrev">Граматика</button><button class="btn ghost small" data-go="words">Мої слова</button></div>`; })()}</div>
    </div>`;
  }

  function mount(host) {
    if (!host) return;
    start(host);
    // learned phrases live in the «phrases» bundle: load it, then redraw the menu with their count
    const load = (n = 0) => { if (window.PHRASES) return; if (!A.need) { if (n < 40) setTimeout(() => load(n + 1), 50); return; }
      A.need("phrases").then(() => { CORP = null; if (host.isConnected && host.querySelector(".rc-modes")) start(host); }); };
    load();
  }

  function start(host) {
    const due = A.dueWords().length, pd = phraseDue().length, n = due + pd;
    const total = Object.keys(A.S.words || {}).length;
    host.innerHTML = `<div class="rc-top rc-head" style="margin-bottom:12px"><h1 style="font-size:clamp(22px,3vw,30px);font-weight:500;color:var(--ink)">🧠 Пригадай</h1><span>${n ? `${n} ${plural(n, "зустріч", "зустрічі", "зустрічей")} на сьогодні` : "сьогодні все на місці"}</span></div>
    <div class="rc"><div class="rc-card">
      <div class="rc-q">Тут нічого не треба зубрити. Слова й фрази самі повертаються до тебе в живих реченнях, а ти їх пригадуєш, здогадуєшся, вставляєш і говориш своїми словами.</div>
      <div class="rc-modes">
        <button class="rc-mode" data-m="live" ${n ? "" : "disabled"}><b>🎯 Живе пригадування</b><span>${due} ${plural(due, "слово", "слова", "слів")} і ${pd} ${plural(pd, "фраза", "фрази", "фраз")} у реченнях. Здогадка, вставка, своє речення.</span><em>≈ 5 хвилин</em></button>
        <button class="rc-mode" data-m="story" ${total >= 3 ? "" : "disabled"}><b>📖 Історія з моїх слів</b><span>Персонаж складе коротку історію про музику, сайти чи малювання, а твої слова в ній пропущені. Встав їх.</span><em>потрібен AI</em></button>
        <button class="rc-mode" data-m="own" ${total >= 1 ? "" : "disabled"}><b>✍️ Моє речення</b><span>Три слова, три твої речення про себе. Я підкажу, як це сказав би носій мови в розмові.</span><em>найсильніше для памʼяті</em></button>
        <button class="rc-mode" data-m="extra" ${total + Object.keys(A.S.phr || {}).length >= 3 ? "" : "disabled"}><b>🔁 Розминка</b><span>Випадкові слова, які ти вже бачила, без впливу на розклад.</span><em>коли хочеться ще</em></button>
      </div>
      ${!total ? `<div class="rc-hint">Список поки порожній. Торкнись незнайомого слова в тексті, історії чи сцені й натисни «＋ Вчити»: воно саме прийде сюди в реченні, де ти його зустріла.</div>` : ""}
    </div>${side()}</div>`;
    host.querySelectorAll("[data-m]").forEach(b => b.onclick = () => {
      const m = b.dataset.m;
      if (m === "story") return story(host);
      if (m === "own") { const ws = shuffle(Object.values(A.S.words)).sort((a, b) => (a.due < b.due ? -1 : 1)).slice(0, 3); return run(host, ws.map(w => ({ kind: "w", w, s: sentenceFor(w), type: "own" })), false); }
      const extra = m === "extra"; const its = items(12, extra);
      host.innerHTML = `<div class="ld-wait" role="status"><i></i><span>Шукаю живі речення з твоїми словами…</span></div>`;
      fillSentences(its.filter(x => x.kind === "w").map(x => x.w)).then(() => { if (!host.isConnected) return; run(host, items(12, extra).map(x => x), extra); });
    });
  }

  /* ---------- one session ---------- */
  function run(host, queue, extra) {
    const res = [], mark = []; let i = 0;
    const dots = () => `<div class="rc-dots">${queue.map((_, k) => `<i class="${mark[k] === true ? "ok" : mark[k] === false ? "no" : k === i ? "cur" : ""}"></i>`).join("")}</div>`;
    const finish = () => {
      const ok = res.filter(Boolean).length;
      const d = today(), L = R().log; L[d] = L[d] || { ok: 0, all: 0 }; L[d].ok += ok; L[d].all += res.length; A.persist(); A.refreshChrome && A.refreshChrome();
      host.innerHTML = `<div class="rc"><div class="rc-card" style="align-items:center;text-align:center;justify-content:center">
        <div style="font-size:54px">${ok >= res.length * .8 ? "🌟" : "🌿"}</div><h2 style="font-size:22px;margin:0">Пригадала ${ok} з ${res.length}</h2>
        <p class="rc-q" style="max-width:46ch">${extra ? "Це була розминка: розклад повторень не змінився." : "Те, що ти згадала сама, повернеться пізніше, коли вже майже забудеш. Саме тоді памʼять міцніє найбільше."}</p>
        <div class="rc-row" style="justify-content:center"><button class="btn accent" data-rc="again">До меню</button><button class="btn ghost" data-go="home">На головну</button></div></div>${side()}</div>`;
      host.querySelector('[data-rc="again"]').onclick = () => start(host);
      say(ok >= res.length * .8 ? "Great job! Your memory is getting stronger." : "Nice work. These words will come back soon.");
    };
    const next = () => { i++; if (i >= queue.length) return finish(); draw(); };
    function draw() {
      const it = queue[i];
      const head = `<div class="rc-top">${dots()}<span>${it.retry ? "ще раз · " : ""}${i + 1} / ${queue.length}</span></div>`;
      host.innerHTML = `<div class="rc"><div class="rc-card" id="rcCard">${head}<div id="rcBody"></div></div>${side()}</div>`;
      const body = host.querySelector("#rcBody");
      (TYPES[it.type] || TYPES.meaning)(body, it, (g, fbHtml) => done(it, g, fbHtml));
    }
    function done(it, g, fbHtml) {
      mark[i] = g !== "again";
      if (!it.retry) { res.push(g !== "again"); if (!extra) { if (it.kind === "w") gradeWord(it.w, g); else gradePhrase(it.p, g); } }
      if (g === "again" && !it.retry) queue.splice(Math.min(queue.length, i + 4), 0, Object.assign({}, it, { type: it.kind === "p" ? "situ" : it.s ? "pick" : "meaning", retry: true }));
      const card = host.querySelector("#rcCard"); if (!card) return;
      const top = card.querySelector(".rc-top"); if (top) top.innerHTML = `${dots()}<span>${i + 1} / ${queue.length}</span>`;
      const fb = document.createElement("div"); fb.innerHTML = fbHtml + `<div class="rc-row" style="margin-top:10px"><span class="grow rc-hint">${g === "again" ? (it.retry ? "Повернеться в наступній сесії." : "Нічого страшного: повернеться за хвилину.") : g === "hard" ? "З підказкою: повторимо завтра." : g === "great" ? "Своє речення: памʼять міцніє найбільше!" : "Згадала сама: наступна зустріч пізніше."}</span><button class="btn accent" id="rcNext">Далі →</button></div>`;
      card.appendChild(fb); const nb = fb.querySelector("#rcNext"); nb.focus({ preventScroll: true }); nb.onclick = next;
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    draw();
    document.onkeydown = e => { if (!host.isConnected) { document.onkeydown = null; return; } if (e.key === "Enter" && !e.target.closest("textarea, input")) { const b = host.querySelector("#rcNext"); if (b) { e.preventDefault(); b.click(); } } };
  }

  /* ---------- question types ---------- */
  const hl = (s, en) => { const m = findIn(s, en); return m ? esc(s.slice(0, m.i)) + "<b>" + esc(m.s) + "</b>" + esc(s.slice(m.i + m.s.length)) : esc(s); };
  const gap = (s, en) => { const m = findIn(s, en); return m ? esc(s.slice(0, m.i)) + `<span class="rc-gap">${"&nbsp;".repeat(3)}</span>` + esc(s.slice(m.i + m.s.length)) : esc(s); };
  const fbSent = (s, ok, lead) => `<div class="rc-fb ${ok === true ? "ok" : ok === "mid" ? "mid" : "no"}">${lead}${s ? `<div class="en">🔊 ${esc(s.en)}</div>${s.uk ? `<button type="button" class="tuk">${esc(s.uk)}</button>` : ""}` : ""}</div>`;
  const sayBtn = t => `<button class="mini" data-say aria-label="Послухати">${A.ICON.speak}</button>`;
  function options(body, list, right, cb) {
    const box = document.createElement("div"); box.className = "rc-ops";
    box.innerHTML = list.map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join(""); body.appendChild(box);
    box.querySelectorAll("button").forEach(b => b.onclick = () => { box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.dataset.o === right) x.classList.add("ok"); }); const ok = b.dataset.o === right; if (!ok) b.classList.add("no"); cb(ok); });
  }
  const lev = (a, b) => { a = norm(a); b = norm(b); const d = Array.from({ length: a.length + 1 }, (_, k) => [k]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let k = 1; k <= a.length; k++) for (let j = 1; j <= b.length; j++) d[k][j] = Math.min(d[k - 1][j] + 1, d[k][j - 1] + 1, d[k - 1][j - 1] + (a[k - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };

  const TYPES = {
    // 1) guess the meaning from context, think first, then see options
    guess(body, it, end) {
      const { w, s } = it;
      body.innerHTML = `<div class="rc-q">🕵️ Здогадайся з речення: що тут означає <b>${esc(w.en)}</b>?</div><div class="rc-row"><div class="rc-s grow">${hl(s.en, w.en)}</div>${sayBtn()}</div>
        <button class="btn accent" id="rcGuess" style="align-self:flex-start">Маю здогадку → покажи варіанти</button><div class="rc-hint">Спершу подумай кілька секунд: мозок краще запамʼятовує те, що сам вгадав.</div>`;
      body.querySelector("[data-say]").onclick = () => say(s.en); say(s.en);
      body.querySelector("#rcGuess").onclick = e => { e.target.remove(); body.querySelector(".rc-hint").remove();
        const right = w.uk || "?"; options(body, shuffle([right, ...others(1, right, 2)]), right, ok => { say(s.en); end(ok ? "good" : "again", fbSent(s, ok, ok ? `✅ Так! <b>${esc(w.en)}</b> = ${esc(right)}` : `Тут <b>${esc(w.en)}</b> означає <b>${esc(right)}</b>.`)); }); };
    },
    // 2) the word is a gap: pick it
    pick(body, it, end) {
      const { w, s } = it, m = findIn(s.en, w.en), right = m ? m.s : w.en;
      body.innerHTML = `<div class="rc-q">🧩 Якого слова бракує?</div><div class="rc-row"><div class="rc-s grow">${gap(s.en, w.en)}</div></div>${w.uk ? `<div class="rc-hint">Підказка: <button type="button" class="tuk">${esc(w.uk)}</button></div>` : ""}`;
      options(body, shuffle([right, ...others(0, right, 3, right)]), right, ok => { say(s.en); end(ok ? "good" : "again", fbSent(s, ok, ok ? "✅ Саме так!" : `Правильно: <b>${esc(right)}</b>`)); });
    },
    // 3) recall and type it; hint ladder
    type(body, it, end) {
      const { w, s } = it, m = findIn(s.en, w.en), right = m ? m.s : w.en; let hints = 0;
      body.innerHTML = `<div class="rc-q">🧠 Згадай сама й напиши слово, якого бракує.</div><div class="rc-s">${gap(s.en, w.en)}</div>${s.uk ? `<div class="rc-hint">Що означає речення: <button type="button" class="tuk">${esc(s.uk)}</button></div>` : ""}
        <div class="rc-in"><input id="rcT" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Напиши англійською"><button class="btn accent" id="rcOk">Перевірити</button></div>
        <div class="rc-row"><button class="btn ghost small" id="rcH">💡 Підказка</button><span class="rc-hint" id="rcHs"></span></div>`;
      const inp = body.querySelector("#rcT"); setTimeout(() => inp.focus({ preventScroll: true }), 50);
      const check = () => { const v = inp.value.trim(); if (!v) return; body.querySelector(".rc-in").remove(); body.querySelector("#rcH").parentNode.remove(); say(s.en);
        const eq = (x, y) => window.ansEq ? window.ansEq(x, y) : norm(x) === norm(y), exact = eq(v, right) || eq(v, w.en), near = !exact && right.length >= 5 && lev(v, right) <= 1;
        const g = exact ? (hints ? "hard" : "good") : near ? "hard" : "again";
        end(g, fbSent(s, exact ? true : near ? "mid" : false, exact ? (hints ? "✅ Правильно (з підказкою)." : "✅ Згадала сама! Супер.") : near ? `Майже! Правильно пишеться: <b>${esc(right)}</b>` : `Правильно: <b>${esc(right)}</b> (ти написала «${esc(v)}»)`)); };
      body.querySelector("#rcOk").onclick = check; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
      body.querySelector("#rcH").onclick = () => { hints++; const hs = body.querySelector("#rcHs");
        if (hints === 1) hs.textContent = `Починається на «${right[0]}», ${right.length} ${plural(right.length, "літера", "літери", "літер")}: ${right[0]}${" _".repeat(right.length - 1)}`;
        else if (hints === 2) { hs.textContent = "Послухай, як воно звучить 🔊"; say(right); }
        else { body.querySelector(".rc-in").remove(); body.querySelector("#rcH").parentNode.remove(); options(body, shuffle([right, ...others(0, right, 3, right)]), right, ok => { say(s.en); end(ok ? "hard" : "again", fbSent(s, ok, ok ? "✅ Правильно (з варіантів)." : `Правильно: <b>${esc(right)}</b>`)); }); } };
    },
    // no sentence found: meaning from the word itself
    meaning(body, it, end) {
      const { w } = it, right = w.uk || "?";
      body.innerHTML = `<div class="rc-q">Що означає це слово? Спробуй згадати, де ти його бачила.</div><div class="rc-row"><div class="rc-s grow"><b>${esc(w.en)}</b></div>${sayBtn()}</div>${w.ctx ? `<div class="rc-hint">Ти зустріла його тут: «${esc(w.ctx)}»</div>` : ""}`;
      body.querySelector("[data-say]").onclick = () => say(w.en); say(w.en);
      options(body, shuffle([right, ...others(1, right, 2)]), right, ok => end(ok ? "good" : "again", fbSent(null, ok, ok ? `✅ ${esc(w.en)} = ${esc(right)}` : `<b>${esc(w.en)}</b> = ${esc(right)}`)));
    },
    // no sentence, strong word: from meaning to English
    recall(body, it, end) {
      const { w } = it; if (!w.uk) return TYPES.meaning(body, it, end);
      body.innerHTML = `<div class="rc-q">🧠 Як це англійською? Згадай і скажи вголос, потім напиши.</div><div class="rc-s">${esc(w.uk)}</div>
        <div class="rc-in"><input id="rcT" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Англійською"><button class="btn accent" id="rcOk">Перевірити</button></div>`;
      const inp = body.querySelector("#rcT"); setTimeout(() => inp.focus({ preventScroll: true }), 50);
      const check = () => { const v = inp.value.trim(); if (!v) return; body.querySelector(".rc-in").remove(); say(w.en); const ok = (window.ansEq ? window.ansEq(v, w.en.replace(/\(.*?\)/g, "")) : norm(v) === norm(w.en.replace(/\(.*?\)/g, ""))), near = !ok && lev(v, w.en) <= 1;
        end(ok ? "good" : near ? "hard" : "again", fbSent(null, ok ? true : near ? "mid" : false, ok ? `✅ ${esc(w.en)}` : `Правильно: <b>${esc(w.en)}</b>`)); };
      body.querySelector("#rcOk").onclick = check; inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); check(); } };
    },
    // your own sentence about you; AI checks and offers a natural spoken version
    own(body, it, end) {
      const { w } = it, topic = shuffle(["музику", "свій сайт чи код", "малювання", "свій день", "друзів"])[0];
      body.innerHTML = `<div class="rc-q">✍️ Напиши <b>своє</b> речення зі словом <b>${esc(w.en)}</b>${w.uk ? ` (<button type="button" class="tuk">${esc(w.uk)}</button>)` : ""}. Наприклад, про ${topic}. Можна просто, як говориш у житті.</div>
        <div class="rc-in"><textarea id="rcT" placeholder="I ... "></textarea></div><div class="rc-row"><button class="btn accent" id="rcOk">Перевірити</button><button class="btn ghost small" id="rcSkip">Не зараз</button></div>`;
      const inp = body.querySelector("#rcT"); setTimeout(() => inp.focus({ preventScroll: true }), 50);
      body.querySelector("#rcSkip").onclick = () => { const s = it.s || sentenceFor(w); if (s) { body.innerHTML = ""; it.type = "pick"; return TYPES.pick(body, Object.assign({}, it, { s }), end); } body.innerHTML = ""; TYPES.meaning(body, it, end); };
      body.querySelector("#rcOk").onclick = async () => {
        const v = inp.value.trim(); if (v.split(/\s+/).length < 3) { A.toast("Напиши хоча б 3 слова 🙂"); return; }
        const used = !!findIn(v, w.en);
        if (!used) { A.toast(`Додай у речення слово «${w.en}» 🙂`); inp.focus(); return; }
        const btns = body.querySelector(".rc-row"); btns.innerHTML = `<span class="rc-hint">Читаю твоє речення…</span>`; inp.readOnly = true;
        let r = null;
        try { const s = await A.getSample(); if (s) { const x = await Promise.race([s(`A Ukrainian learner (CEFR ${lv()}) practises the English word "${w.en}"${w.uk ? ` (= ${w.uk})` : ""} by writing her own sentence: "${v}"\nReply ONLY with JSON: {"ok": true if the word is used with the right meaning and the sentence is understandable (small mistakes are fine), "fix": "the sentence with grammar fixed (or the same)", "natural": "how a young native speaker would casually say the same idea in conversation", "tip": "one short friendly tip in Ukrainian, max 18 words"}`, { modelTier: "quick" }), new Promise((_, no) => setTimeout(() => no(0), 15000))]);
          r = JSON.parse(String(x.text || "").replace(/^[^{]*/, "").replace(/[^}]*$/, "")); } } catch (e) { r = null; }
        btns.remove();
        if (r) { const ok = !!r.ok && used; if (r.natural) say(r.natural);
          end(ok ? "great" : used ? "hard" : "again", `<div class="rc-fb ${ok ? "ok" : used ? "mid" : "no"}">${ok ? "✅ Чудове речення!" : used ? "Слово є, але щось не так." : `Тут бракує слова <b>${esc(w.en)}</b>.`}
            ${r.fix && norm(r.fix) !== norm(v) ? `<div class="en">✏️ ${esc(r.fix)}</div>` : ""}${r.natural ? `<div class="en">💬 У розмові скажуть: <b>${esc(r.natural)}</b></div>` : ""}${r.tip ? `<div style="margin-top:6px">${esc(r.tip)}</div>` : ""}</div>`); }
        else { say(v); end(used ? "good" : "again", `<div class="rc-fb ${used ? "ok" : "no"}">${used ? "✅ Слово на місці. AI зараз недоступний, тому граматику я не перевіряла." : `У реченні немає слова <b>${esc(w.en)}</b>.`}</div>`); }
      };
    },
    // phrase: meaning in context; the word-by-word trap is one of the options
    pmean(body, it, end) {
      const { p } = it, right = p.uk, opts = [right]; if (p.trap) opts.push(p.trap); others(1, right, 3 - opts.length).forEach(x => opts.push(x));
      const ex = p.ex.includes(p.en.replace(/[.!?]$/, "")) ? p.ex : p.en;
      body.innerHTML = `<div class="rc-q">🗣️ Що насправді мають на увазі? Обережно з дослівним перекладом.</div><div class="rc-row"><div class="rc-s grow">${esc(ex).replace(esc(p.en.replace(/[.!?]$/, "")), m => `<b>${m}</b>`)}</div>${sayBtn()}</div>`;
      body.querySelector("[data-say]").onclick = () => say(ex); say(ex);
      options(body, shuffle(opts), right, ok => end(ok ? "good" : "again", fbSent({ en: p.ex, uk: p.exuk }, ok, ok ? `✅ <b>${esc(p.en)}</b> = ${esc(right)}` : `<b>${esc(p.en)}</b> = ${esc(right)}${p.trap ? ` (а не «${esc(p.trap)}»)` : ""}`)));
    },
    // phrase: real situation → which phrase fits
    situ(body, it, end) {
      const { p } = it, core = p.en.replace(/[.!?]$/, ""), has = p.ex.includes(core);
      const same = phraseList().filter(x => x.lv === p.lv && x.en !== p.en), opts = shuffle([p.en, ...shuffle(same).slice(0, 2).map(x => x.en)]);
      body.innerHTML = `<div class="rc-q">💬 Що ти скажеш у такій ситуації?</div><div class="rc-sit">📍 ${esc(p.when || "")}</div>${has ? `<div class="rc-s">${esc(p.ex).replace(esc(core), `<span class="rc-gap">&nbsp;&nbsp;&nbsp;</span>`)}</div>` : ""}<div class="rc-hint">Скажи вголос свій варіант, перш ніж обрати.</div>`;
      options(body, opts, p.en, ok => { say(p.ex); end(ok ? "good" : "again", fbSent({ en: p.ex, uk: p.exuk }, ok, ok ? "✅ Так говорять у житті!" : `Тут кажуть: <b>${esc(p.en)}</b>`)); });
    }
  };

  /* ---------- mode: a tiny story made of your words ---------- */
  async function story(host) {
    const ws = Object.values(A.S.words).filter(w => !(A.isKnown && A.isKnown(w.en))).sort((a, b) => (a.due < b.due ? -1 : 1) || (a.box - b.box)).slice(0, 6);
    host.innerHTML = `<div class="ld-wait" role="status"><i></i><span>Персонаж пише історію з твоїх слів…</span></div>`;
    let st = null;
    try { const s = await A.getSample(); if (!s) throw 0;
      const x = await Promise.race([s(`Write a short, fun story in natural, modern SPOKEN English (CEFR ${lv()}, 6-8 short sentences, everyday slang is welcome) about Lana, a young Ukrainian woman who loves music, web development and drawing. Use EACH of these words exactly once, each in a different sentence: ${ws.map(w => w.en).join("; ")}. Reply ONLY with JSON: {"title":"...","s":[{"en":"sentence","uk":"natural Ukrainian translation","w":"the word from the list used in this sentence, or empty"}]}`, { modelTier: "quick" }), new Promise((_, no) => setTimeout(() => no(0), 25000))]);
      st = JSON.parse(String(x.text || "").replace(/^[^{]*/, "").replace(/[^}]*$/, ""));
    } catch (e) { st = null; }
    if (!host.isConnected) return;
    if (!st || !st.s || !st.s.length) { host.innerHTML = `<div class="rc"><div class="rc-card"><h2 style="margin:0">📖 Історія з моїх слів</h2><p class="rc-q">Історії пише AI, а він зараз недоступний (так буває поза Claude). Спробуй «Живе пригадування»: воно працює завжди.</p><div class="rc-row"><button class="btn accent" id="rcBack">До меню</button></div></div>${side()}</div>`; host.querySelector("#rcBack").onclick = () => start(host); return; }
    const lines = st.s.map(l => { const w = ws.find(x => norm(x.en) === norm(l.w || "")) || ws.find(x => findIn(l.en || "", x.en)); return { en: l.en || "", uk: l.uk || "", w: w && findIn(l.en, w.en) ? w : null }; });
    let k = 0, okN = 0, gaps = lines.filter(l => l.w).length; const used = new Set();
    const draw = () => {
      host.innerHTML = `<div class="rc"><div class="rc-card"><div class="rc-top"><b style="color:var(--ink);font-size:16px">📖 ${esc(st.title || "Історія")}</b><span>${okN} / ${gaps}</span></div><div class="rc-story" id="rcSt"></div><div id="rcPick"></div></div>${side()}</div>`;
      const box = host.querySelector("#rcSt");
      lines.slice(0, k).forEach(l => { const p = document.createElement("p"); p.innerHTML = `${l.w ? hl(l.en, l.w.en) : esc(l.en)}${l.uk ? `<button type="button" class="tuk">${esc(l.uk)}</button>` : ""}`; box.appendChild(p); });
      if (k >= lines.length) { const d = document.createElement("div"); d.innerHTML = `<div class="rc-fb ok">Історію зібрано! ${okN} з ${gaps} ${plural(gaps, "слова", "слів", "слів")} ти вставила з першої спроби.</div><div class="rc-row" style="margin-top:10px"><button class="btn accent" id="rcAgain">До меню</button><button class="btn ghost" id="rcRead">🔊 Прочитати всю</button></div>`; host.querySelector("#rcPick").appendChild(d);
        d.querySelector("#rcAgain").onclick = () => start(host); d.querySelector("#rcRead").onclick = () => say(lines.map(l => l.en).join(" ")); return; }
      const l = lines[k];
      if (!l.w) { const p = document.createElement("p"); p.innerHTML = esc(l.en) + (l.uk ? `<button type="button" class="tuk">${esc(l.uk)}</button>` : ""); box.appendChild(p); say(l.en); k++; setTimeout(draw, Math.min(4200, 900 + l.en.length * 45)); return; }
      const p = document.createElement("p"); p.innerHTML = gap(l.en, l.w.en); box.appendChild(p);
      const m = findIn(l.en, l.w.en), right = m.s, bank = ws.filter(w => !used.has(w)).map(w => (lines.find(x => x.w === w) && findIn(lines.find(x => x.w === w).en, w.en).s) || w.en);
      const pick = host.querySelector("#rcPick"); pick.innerHTML = `<div class="rc-q" style="margin-bottom:8px">Яке слово тут?</div>`;
      let first = true;
      const ops = document.createElement("div"); ops.className = "rc-ops"; ops.innerHTML = shuffle(bank).map(o => `<button type="button" data-o="${esc(o)}">${esc(o)}</button>`).join(""); pick.appendChild(ops);
      ops.querySelectorAll("button").forEach(b => b.onclick = () => {
        if (b.dataset.o === right) { if (first) okN++; gradeWord(l.w, first ? "good" : "hard"); used.add(l.w); say(l.en); k++; draw(); }
        else { b.classList.add("no"); b.disabled = true; first = false; }
      });
    };
    draw();
  }

  A.RECALL = { mount, items, sentenceFor, phraseDue };
  // the first render ran before this file loaded: redraw if we opened straight on #review
  try { if (A.route && A.route().view === "review") A.render(); } catch (e) {}
})();
