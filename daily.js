/* Word bank (all words from the Miro board and the course) + a daily task: 10 new words and 5 irregular verbs,
   learn with pictures and explanations, then a check. Progress lives in S.bank and is saved with everything else. */
(function () {
  const A = window.APP; if (!A) return;
  const { C, $, esc, norm, shuffle, today, persist, speak, toast, EXTRA, HUBS } = A, L = A.L || {};
  const pic = w => (L.pic && L.pic(w)) || "";

  /* ---------- the bank ---------- */
  const SECS = [];
  (C.notebook || []).forEach(([d, ws]) => SECS.push({ id: "nb-" + d, title: "Нотатки · " + d, src: "Дошка", ws }));
  (window.BOARD_WORDS || []).forEach(([t, note, ws], i) => SECS.push({ id: "bw" + i, title: t, src: note || "Дошка", ws }));
  C.levels.forEach(l => l.units.forEach(u => { if ((u.vocab || []).length) SECS.push({ id: "u-" + u.id, title: `${l.id} · ${u.title}`, src: "Курс", ws: u.vocab }); }));
  const seen = new Set(), BANK = [];
  SECS.forEach(s => { s.items = []; s.ws.forEach(x => { const i = x.indexOf("|"), en = (i < 0 ? x : x.slice(0, i)).trim(), uk = (i < 0 ? "" : x.slice(i + 1)).trim(), k = norm(en); if (!en || !uk || seen.has(k)) return; seen.add(k); const w = { en, uk, k, sec: s }; s.items.push(w); BANK.push(w); }); });
  // 10 000-word topic bank (bank1-3.js + words-*.js, joined by words-merge.js): 44 topics, words split A1-C2, ready phrases for situations
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const TOP = (window.TOPIC_BANK || []).map(([id, emo, title, lv, sits]) => {
    const t = { id, emo, title, sits: sits || [], lv: {} };
    LV.forEach(L => { t.lv[L] = String(lv[L] || "").split(";").filter(Boolean).map(p => { const i = p.indexOf("|"), en = p.slice(0, i).trim(), uk = p.slice(i + 1).trim(); return { en, uk, k: norm(en), topic: t, lvl: L }; }).filter(w => w.en && w.uk); });
    t.all = LV.flatMap(L => t.lv[L]); return t; });
  const TOPIC_N = (window.WORDS_10K && window.WORDS_10K.total) || TOP.reduce((a, t) => a + t.all.length, 0);
  // words per level without repeats (a word counts at its lowest level) for the level ladder
  const LVK = {}; { const u = new Set(); LV.forEach(L => { LVK[L] = []; TOP.forEach(t => t.lv[L].forEach(w => { if (!u.has(w.k)) { u.add(w.k); LVK[L].push(w.k); } })); }); }
  const GOAL = { A1: 700, A2: 1000, B1: 1500, B2: 2000, C1: 2300, C2: 2500 };
  LV.forEach(L => TOP.forEach(t => t.lv[L].forEach(w => { if (seen.has(w.k)) return; seen.add(w.k); w.sec = { title: `${t.emo} ${t.title} · ${L}`, src: "Теми" }; BANK.push(w); })));
  const VERBS = (window.IRREGULAR || []).flatMap(([, , vs]) => vs);

  const B = () => { const S = A.S; S.bank = S.bank || {}; const b = S.bank; b.learned = b.learned || {}; b.verbs = b.verbs || {}; b.days = b.days || {}; return b; };
  const isL = w => !!B().learned[w.k];
  const streak = () => { const d = B().days; let n = 0, t = new Date(); if (!(d[today()] || {}).done) t.setDate(t.getDate() - 1); for (;;) { const k = t.toISOString().slice(0, 10); if (!(d[k] || {}).done) break; n++; t.setDate(t.getDate() - 1); } return n; };
  const myLv = () => (A.gLevel && A.gLevel()) || "A2";
  function todaySet() { const b = B(), k = today(); if (!b.days[k] || !b.days[k].words) {
      // 5 from the board and course, 5 from the topic bank at her level, rotating topics
      const lv = myLv(), own = BANK.filter(w => !w.topic && !isL(w)).slice(0, 5), n = Math.floor(Date.now() / 864e5);
      const tw = []; for (let j = 0; j < TOP.length && tw.length < 10 - own.length; j++) { const t = TOP[(n + j) % TOP.length]; t.lv[lv].filter(w => !isL(w) && !tw.includes(w) && !own.some(o => o.k === w.k)).slice(0, 2).forEach(w => tw.push(w)); }
      const words = [...own, ...tw].slice(0, 10).map(w => w.k), verbs = VERBS.filter(v => !b.verbs[v[0]]).slice(0, 5).map(v => v[0]);
      b.days[k] = { words, verbs, done: false }; persist(); } return b.days[k]; }
  const byK = {}; BANK.forEach(w => byK[w.k] = w); TOP.forEach(t => t.all.forEach(w => { if (!byK[w.k]) byK[w.k] = w; }));
  const wordByK = k => byK[k];
  const verbBy = v => VERBS.find(x => x[0] === v);

  const P = () => A.PIC;
  const EXP = new Proxy({}, { get: (o, k) => P() && P().EXP[k] });
  const explain = w => P().explain(w.en, w.uk);
  const tile = (w, size = 64) => P() ? P().tile(w.en, w.uk, size, pic(w.en)) : `<span class="bk-pic" style="width:${size}px;height:${size}px">${pic(w.en) || "•"}</span>`;
  // Lana 12-17: inside a topic a floating «← Усі теми» stays on screen while you scroll (sticky can't work: the page itself scrolls)
  function floatBack() {
    document.querySelector(".bk-float")?.remove();
    const f = document.createElement("button"); f.className = "bk-float"; f.type = "button"; f.textContent = "← Усі теми";
    f.onclick = () => A.go("bank~topics"); document.body.appendChild(f);
    const top = document.querySelector(".bk-back"); const io = top && "IntersectionObserver" in window ? new IntersectionObserver(([e]) => f.classList.toggle("show", !e.isIntersecting)) : null; if (io) io.observe(top); else f.classList.add("show");
    const off = () => { if (!/^#bank~t~/.test(location.hash)) { f.remove(); io && io.disconnect(); removeEventListener("hashchange", off); } }; addEventListener("hashchange", off);
  }
  const lvTag = L => `<span class="lvt lvc-${L}">${L}</span>`;

  /* ---------- Bank view ---------- */
  EXTRA.bank = (host, arg) => {
    const b = B(), parts = String(arg || "").split("~"), mode = ["t", "board", "help", "learn", "topics"].includes(parts[0]) ? parts[0] : (SECS.some(s => s.id === parts[0]) ? "board" : "topics");
    const total = BANK.length, learned = BANK.filter(isL).length;
    const tab = mode === "t" || mode === "topics" || mode === "learn" ? "topics" : mode;
    host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Банк слів</h1><p class="muted" style="margin:6px 0 0;max-width:62ch">${TOPIC_N} слів у ${TOP.length} темах від A1 до C2, готові фрази для ситуацій і всі слова з нашої дошки й курсу. Натисни на картинку слова, щоб побачити малюнок і пояснення.</p></div>
      <div class="lvl-stat"><div><div class="lbl">Вивчено</div><div class="num">${learned}<span class="muted" style="font-size:.5em">/${total}</span></div></div><button class="btn accent" data-go="daily">Слова дня</button></div></div>
      <div class="bk-bar"><i style="width:${(learned / total * 100).toFixed(1)}%"></i></div>
      <div class="bk-tabs"><button data-go="bank~topics" aria-pressed="${tab === "topics"}">📚 Теми · ${TOPIC_N}</button><button data-go="bank~board" aria-pressed="${tab === "board"}">📝 З дошки й курсу</button><button data-go="bank~help" aria-pressed="${tab === "help"}">❓ Як користуватися</button></div>
      <div class="dict-tools"><input id="bkQ" type="search" placeholder="Пошук по всьому банку: англійською або українською" aria-label="Пошук"></div>
      <div id="bkBody"></div>`;
    const body = $("#bkBody");
    const card = w => `<div class="bk-card ${isL(w) ? "ok" : ""}">${tile(w, 56)}<div class="bk-t"><b data-say="${esc(w.en)}">${esc(w.en)}</b><button class="bk-uk hidden" title="Показати переклад">${esc(w.uk)}</button></div><div class="bk-acts"><button class="bk-ic" data-say="${esc(w.en)}" title="Вимова">🔊</button><button class="bk-ic ${isL(w) ? "on" : ""}" data-learn="${esc(w.k)}" title="Знаю">${isL(w) ? "✓" : "○"}</button></div></div>`;
    const grid = list => `<div class="bk-grid">${list.map(card).join("") || `<p class="muted">Нічого не знайдено.</p>`}</div>`;
    host.onclick = e => { const s = e.target.closest("[data-say]"); if (s) speak(s.dataset.say); const u = e.target.closest(".bk-uk"); if (u) u.classList.toggle("hidden");
      const ph = e.target.closest("[data-ph]"); if (ph) { L.sayOne ? L.sayOne(ph.dataset.ph, "airy", .95) : speak(ph.dataset.ph); }
      const l = e.target.closest("[data-learn]"); if (l) { const k = l.dataset.learn; if (b.learned[k]) delete b.learned[k]; else b.learned[k] = today(); persist(); host.querySelectorAll(`[data-learn="${CSS.escape(k)}"]`).forEach(x => { x.classList.toggle("on", !!b.learned[k]); x.textContent = b.learned[k] ? "✓" : "○"; x.closest(".bk-card").classList.toggle("ok", !!b.learned[k]); }); } };
    $("#bkQ").oninput = e => { const q = e.target.value.trim().toLowerCase(); if (!q) return draw(); const pool = [...BANK]; const hits = pool.filter(w => w.en.toLowerCase().includes(q) || w.uk.toLowerCase().includes(q)).slice(0, 150); body.innerHTML = `<h2 class="bk-h">Знайдено: ${hits.length}</h2>` + (hits.length ? grid(hits) : `<div class="bk-none"><p>«${esc(e.target.value.trim())}» поки немає в банку.</p><div class="row" style="gap:8px;justify-content:center"><button class="btn accent" data-sheet="${esc(e.target.value.trim())}">🖼 Переклад, картинка й приклад</button><button class="btn ghost" id="bkAdd">＋ Додати в мої слова на повторення</button></div></div>`);
      const ad = $("#bkAdd"); if (ad) ad.onclick = async () => { const en = e.target.value.trim(); let uk = (A.lookup(en) || {}).uk || ""; if (!uk && P()) { ad.textContent = "Перекладаю…"; try { const x = await P().explain(en, ""); uk = x.uk || x.meaning_uk || ""; } catch (er) {} } A.addWord(en, uk, ""); ad.textContent = "✓ Додано в «Мої слова»"; ad.disabled = true; };
      if (hits.length) setTimeout(() => P() && P().autoFill(), 300); };
    const lvSel = (cur, base) => `<div class="lv-pick">${["all", ...LV].map(L => `<button data-go="${base}~${L}" class="${L === "all" ? "" : "lvc-" + L}" aria-pressed="${cur === L}">${L === "all" ? "Усі рівні" : L}</button>`).join("")}</div>`;
    function draw() {
      if (mode === "help") { body.innerHTML = HELP; return; }
      if (mode === "board") { const sec = SECS.find(s => s.id === parts[1] || s.id === parts[0]) || SECS.find(s => s.items.some(w => !isL(w))) || SECS[0];
        body.innerHTML = `<div class="bk-wrap"><div class="bk-secs">${SECS.map(s => { const n = s.items.length, d = s.items.filter(isL).length; return n ? `<button class="bk-sec ${s === sec ? "on" : ""}" data-go="bank~board~${esc(s.id)}"><span>${esc(s.title)}</span><small>${d}/${n}</small><i style="width:${(d / n * 100).toFixed(0)}%"></i></button>` : ""; }).join("")}</div>
          <div><h2 class="bk-h">${esc(sec.title)} <span class="muted">· ${esc(sec.src)}</span></h2>${grid(sec.items)}</div></div>`; return; }
      if (mode === "t" || mode === "learn") { const t = TOP.find(x => x.id === parts[1]) || TOP[0], L = LV.includes(parts[2]) ? parts[2] : "all";
        if (mode === "learn") { const ws = (L === "all" ? t.all : t.lv[L]).filter(w => !isL(w)).slice(0, 10); if (!ws.length) { toast("У цій темі все вивчено 🎉"); A.go(`bank~t~${t.id}~${L}`); return; }
          runSession(body, "", ws, [], () => `<button class="btn accent" data-go="bank~t~${t.id}~${L}">${t.emo} До теми</button><button class="btn ghost" data-go="bank~learn~${t.id}~${L}">Ще 10 слів</button>`); return; }
        const list = L === "all" ? t.all : t.lv[L], d = list.filter(isL).length;
        body.innerHTML = `<button class="bk-back" data-go="bank~topics">← Усі теми</button><div class="bk-th"><span class="bk-emo">${t.emo}</span><div><h2 class="bk-h" style="margin:0">${esc(t.title)}</h2><span class="muted">${d} з ${list.length} вивчено</span></div><button class="btn accent" data-go="bank~learn~${t.id}~${L}">▶ Вчити 10 слів</button></div>
          ${lvSel(L, "bank~t~" + t.id)}
          <h3 class="bk-sh">💬 Ситуації: готові фрази <small>натисни, щоб послухати, повтори вголос</small></h3>
          <div class="bk-sits">${t.sits.map(([st, ph]) => `<div class="bk-sit"><b>${esc(st)}</b>${String(ph).split(";").filter(Boolean).map(x => { const i = x.indexOf("|"); return `<button class="bk-ph" data-ph="${esc(x.slice(0, i))}"><span>🔊 ${esc(x.slice(0, i))}</span><small class="tuk">${esc(x.slice(i + 1))}</small></button>`; }).join("")}</div>`).join("")}</div>
          ${(L === "all" ? LV : [L]).map(x => t.lv[x].length ? `<h3 class="bk-sh">${lvTag(x)} Слова рівня ${x} <small>${t.lv[x].filter(isL).length}/${t.lv[x].length}</small></h3>${grid(t.lv[x])}` : "").join("")}<div class="bk-end"><button class="btn ghost" data-go="bank~topics">← До всіх тем</button></div>`; floatBack(); return; }
      const L = LV.includes(parts[1]) ? parts[1] : "all";
      const lad = `<div class="bk-ladder">${LV.map(x => { const ks = LVK[x], d = ks.filter(k => b.learned[k]).length, sum = LV.slice(0, LV.indexOf(x) + 1).reduce((a, y) => a + LVK[y].length, 0); return `<button class="bk-rung lvc-${x}" data-go="bank~topics~${x}" aria-pressed="${L === x}"><b>${x}</b><span>${ks.length} слів</span><small>${d} вивчено · разом ${sum}</small><i style="width:${ks.length ? (d / ks.length * 100).toFixed(1) : 0}%"></i></button>`; }).join("")}</div>`;
      body.innerHTML = `<h3 class="bk-sh">🪜 Словник ${TOPIC_N.toLocaleString("uk-UA")} слів за рівнями <small>кожне слово рахується на своєму першому рівні</small></h3>${lad}${lvSel(L, "bank~topics")}<div class="bk-topics">${TOP.map(t => { const list = L === "all" ? t.all : t.lv[L], d = list.filter(isL).length; return `<button class="bk-top" data-go="bank~t~${t.id}~${L}"><span class="bk-emo">${t.emo}</span><b>${esc(t.title)}</b><small>${d}/${list.length} слів · ${t.sits.length} ситуації</small><i style="width:${list.length ? (d / list.length * 100).toFixed(0) : 0}%"></i></button>`; }).join("")}</div>`;
    }
    draw(); setTimeout(() => P() && P().autoFill(), 400);
  };
  EXTRA.notes = host => EXTRA.bank(host, "board");
  const HELP = `<div class="help-steps">
    <div><i>1</i><b>Обери тему й рівень</b><span>Настрій, робота, подорожі… Кожна тема має слова від A1 до C2. Не знаєш свій рівень? Почни з A1 або A2.</span></div>
    <div><i>2</i><b>Натисни на картинку слова</b><span>AI намалює, що це слово означає, пояснить українською, дасть приклад і навіть коротку сцену з кіно, яку можна послухати різними голосами.</span></div>
    <div><i>3</i><b>Спершу згадай сама</b><span>Переклад розмитий. Спробуй згадати, потім натисни на нього. 🔊 вимовляє слово.</span></div>
    <div><i>4</i><b>Познач ✓, коли знаєш</b><span>Кружечок ○ стає ✓. Прогрес видно в кожній темі й угорі сторінки.</span></div>
    <div><i>5</i><b>Ситуації</b><span>У кожній темі є готові фрази для реального життя. Натисни, послухай і повтори вголос 2–3 рази.</span></div>
    <div><i>6</i><b>«Вчити 10 слів»</b><span>Картки з картинками, а потім перевірка: обрати переклад і написати слово.</span></div>
    <div><i>7</i><b>Щодня «Слова дня»</b><span>10 нових слів (половина з нашої дошки, половина з тем твого рівня) і 5 неправильних дієслів. Помилки потрапляють у «Мої слова» й повертаються в «Повторенні».</span></div></div>`;

  /* ---------- learn + check session (used by the daily task and by "learn this topic") ---------- */
  /* Lana 12-18: «Слова дня» in the SAME player as lessons (full screen, 🔊 on every card and question, «Перевірити» → «Далі» always at the bottom) */
  function playerSession(host, head, words, verbs, extraBtns) {
    const b = B(), pool = BANK.filter(w => !words.includes(w)), f1 = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, "").trim().split(/[\s,;]+/)[0], LA = window.lookAlike, lvI = Math.max(0, LV.indexOf(myLv())), lvOk = x => !x.lvl || LV.indexOf(x.lvl) <= lvI, // Lana 12-24: look-alike wrong options
      uk3 = (not, en) => { const c = pool.filter(x => lvOk(x) && x.uk !== not && f1(x.uk) !== f1(not) && f1(x.en) !== f1(en)); return (LA ? LA(not, c, 3, x => x.uk) : shuffle(c).slice(0, 3)).map(x => x.uk); },
      en3 = (not, uk) => { const c = pool.filter(x => lvOk(x) && x.en !== not && f1(x.uk) !== f1(uk) && f1(x.en) !== f1(not)); return (LA ? LA(not, c, 3, x => x.en) : shuffle(c).slice(0, 3)).map(x => x.en); };
    const picOf = en => (P() && P().has(en) ? P().get(en) : pic(en)) || "";
    const items = [], meta = [];
    words.forEach(w => { items.push({ card: 1, en: w.en, uk: w.uk, say: w.en, pic: picOf(w.en) }); meta.push(null); });
    verbs.forEach(v => { items.push({ card: 1, en: `${v[0]} · ${v[1]} · ${v[2]}`, uk: v[3], say: `${v[0]}, ${v[1]}, ${v[2]}`, pic: picOf(v[0]) || "⚡" }); meta.push(null); });
    words.forEach((w, k) => { items.push(k % 2 === 0 ? { q: w.en, o: [w.uk, ...uk3(w.uk, w.en)], a: 0, say: w.en, h: "Обери переклад" } : { q: w.uk, o: [w.en, ...en3(w.en, w.uk)], a: 0, say: w.en, h: "Обери, як це англійською" }); meta.push({ w }); });
    verbs.forEach(v => { const wrong = window.verbFakes ? window.verbFakes(v[0], v[1], v[2], 3) : shuffle(VERBS.filter(x => x[0] !== v[0])).slice(0, 3).map(x => `${x[1]} · ${x[2]}`); items.push({ q: `${v[0]} → V2 · V3 ?`, o: [`${v[1]} · ${v[2]}`, ...wrong], a: 0, say: `${v[0]}, ${v[1]}, ${v[2]}`, h: "Обери минулий час і третю форму" }); meta.push({ v }); });
    const byQ = new Map(); items.forEach((it, i) => { if (meta[i]) byQ.set(it.q, meta[i]); });
    const start = () => A.LESSON.openSet({ items, mix: true, lvl: myLv(), title: "Слова дня", seed: 7,
      next: () => ({ label: "Готово → Мій план", go: () => { A.LESSON.close(); A.go("home"); } }),
      done: (r, n) => { const L = A.LESSON.state() || {}, first = L.first || {}; let right = 0, all = 0; const miss = [];
        (L.steps || []).forEach((st, i) => { const m = st.k === "choice" && byQ.get(st.q); if (!m) return; all++; const good = first[i] === true; if (good) { right++; if (m.w) b.learned[m.w.k] = today(); if (m.v) b.verbs[m.v[0]] = today(); } else { miss.push(m); if (m.w && A.addWord) A.addWord(m.w.en, m.w.uk, "", "auto"); } });
        const score = all ? Math.round(right / all * 100) : 100; delete b.pos; if (typeof extraBtns === "function") extraBtns(score); persist();
        return { msg: score >= 80 ? "Чудово! Ці слова вже твої." : "Помилки пішли в «Повторення», вони повернуться.", stars: score >= 95 ? 3 : score >= 80 ? 2 : score >= 60 ? 1 : 0, earn: right }; } });
    host.innerHTML = head + `<div class="dl-done"><div class="dl-big">🔤</div><h2>${words.length} слів і ${verbs.length} дієслів</h2><p class="muted">Спершу картки (послухай і подивись переклад), потім питання. Усе як в уроках.</p><div class="row" style="justify-content:center;gap:10px"><button class="btn accent" id="dlStart">Почати</button></div></div>`;
    // Lana 12-18: ✕ must close it: open by itself only once per visit of the page (closing re-renders this page)
    const key = location.hash + "|" + words.map(w => w.k).join(",");
    $("#dlStart").onclick = start; if (autoKey !== key) { autoKey = key; start(); }
  }
  let autoKey = ""; addEventListener("hashchange", () => { autoKey = ""; });
  function runSession(host, head, words, verbs, extraBtns) {
    if (A.LESSON && A.LESSON.openSet) return playerSession(host, head, words, verbs, extraBtns);
    if (document.readyState !== "complete") { addEventListener("load", () => { if (host.isConnected && A.LESSON) playerSession(host, head, words, verbs, extraBtns); }, { once: true }); host.innerHTML = head + `<div class="dl-done"><div class="dl-big">🔤</div><p class="muted">Готую слова…</p></div>`; return; }
    // Lana 12-17: «Продовжити» = the same card / question where she stopped (saved after every step, also after closing the app)
    const b = B(), sid = words.map(w => w.k).concat(verbs.map(v => v[0])).join("|"), pos = b.pos && b.pos.id === sid ? b.pos : null;
    const keepPos = o => { b.pos = Object.assign({ id: sid, at: Date.now() }, o); persist(); };
    if (pos && pos.ph === "check" && pos.qs) check(); else learn();
    function learn() {
      const deck = [...words.map(w => ({ t: "w", w })), ...verbs.map(v => ({ t: "v", v }))]; let i = pos && pos.ph === "learn" ? Math.max(0, Math.min(deck.length - 1, pos.i | 0)) : 0;
      const draw = () => {
        const it = deck[i]; keepPos({ ph: "learn", i });
        const body = it.t === "w" ? (() => { const w = it.w, ex = EXP[P() ? P().key(w.en) : w.k]; return `<div class="dl-card">${tile(w, 170)}<div class="dl-en">${esc(w.en)}</div>${ex && ex.ipa ? `<div class="dl-ipa">${esc(ex.ipa)}</div>` : ""}<div class="dl-uk tuk">${esc(w.uk)}</div>
            <div class="dl-ex" id="dlEx">${ex ? `<p>${esc(ex.meaning_uk || "")}</p><p class="dl-s">${esc(ex.example || "")}</p><p class="muted">${esc(ex.example_uk || "")}</p>${ex.tip_uk ? `<p class="dl-tip">💡 ${esc(ex.tip_uk)}</p>` : ""}` : `<span class="muted">Пояснення готується…</span>`}</div>
            <div class="row" style="justify-content:center;gap:8px"><button class="btn small ghost" data-say="${esc(w.en)}">🔊 Вимова</button><button class="btn small ghost" data-sheet="${esc(w.en)}" data-uk="${esc(w.uk)}">🎬 Більше й сцена з кіно</button></div><span class="muted" style="font-size:12px">${esc((w.sec && w.sec.title) || "")}</span></div>`; })()
          : (() => { const [v1, v2, v3, uk] = it.v; return `<div class="dl-card">${P() ? P().tile(v1, uk, 150, pic(v1) || "⚡") : ""}<div class="dl-verb"><span>${esc(v1)}</span><span>${esc(v2)}</span><span>${esc(v3)}</span></div><div class="dl-vl"><span>V1 · зараз</span><span>V2 · минулий</span><span>V3 · третя форма</span></div><div class="dl-uk tuk">${esc(uk)}</div>
            <div class="dl-ex"><p class="dl-s">Yesterday I ${esc(v2.split("/")[0])}… · I have ${esc(v3.split("/")[0])}…</p></div><div class="row" style="justify-content:center"><button class="btn small ghost" data-say="${esc(`${v1}, ${v2}, ${v3}`)}">🔊 Вимова</button></div></div>`; })();
        host.innerHTML = head + `<div class="dl-steps"><span class="on">1 · Вивчи</span><span>2 · Перевір</span></div><div class="dl-dots">${deck.map((d, k) => `<i class="${k < i ? "ok" : k === i ? "cur" : ""}"></i>`).join("")}</div>${body}
          <div class="row" style="justify-content:center;gap:10px;margin-top:14px"><button class="btn ghost" id="dlPrev" ${i ? "" : "disabled"}>←</button><button class="btn accent" id="dlNext">${i + 1 < deck.length ? `Далі · ${i + 1}/${deck.length}` : "До перевірки →"}</button></div>`;
        host.querySelectorAll("[data-say]").forEach(x => x.onclick = () => speak(x.dataset.say));
        if (P()) { const w = it.t === "w" ? it.w : { en: it.v[0], uk: it.v[3] };
          if (!P().has(w.en)) P().draw(w.en, w.uk).then(s => host.querySelectorAll(`[data-pic="${CSS.escape(P().key(w.en))}"]`).forEach(x => { x.innerHTML = s; x.classList.add("has"); })).catch(() => {});
          if (it.t === "w" && !EXP[P().key(w.en)]) P().explain(w.en, w.uk).then(() => { if (deck[i] === it) draw(); }).catch(() => { const x = $("#dlEx"); if (x) x.innerHTML = ""; }); }
        $("#dlPrev").onclick = () => { i = Math.max(0, i - 1); draw(); };
        $("#dlNext").onclick = () => { if (i + 1 < deck.length) { i++; draw(); } else check(); };
      };
      draw();
    }
    function check() {
      const pool = BANK.filter(w => !words.includes(w)); let qs = [];
      const saved = b.pos && b.pos.id === sid && b.pos.ph === "check" && b.pos.qs ? b.pos : null;
      if (saved) qs = saved.qs.map(s => { if (s.kind === "verb") { const v = verbs.find(x => x[0] === s.v); return v && { kind: "verb", v, q: `${v[0]} — ${v[3]}`, a: [v[1], v[2]] }; } const w = words.find(x => x.k === s.k); return w && (s.kind === "pick" ? { kind: "pick", w, q: w.en, opts: s.opts, a: w.uk } : { kind: "type", w, q: w.uk, a: w.en }); });
      if (!saved || qs.some(x => !x)) { qs = [];
        words.forEach((w, k) => { if (k % 2 === 0) { const f1 = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, "").trim().split(/[\s,;]+/)[0], c = pool.filter(x => (!x.lvl || LV.indexOf(x.lvl) <= Math.max(0, LV.indexOf(myLv()))) && x.uk !== w.uk && f1(x.uk) !== f1(w.uk) && f1(x.en) !== f1(w.en)), wrong = (window.lookAlike ? window.lookAlike(w.uk, c, 3, x => x.uk) : shuffle(c).slice(0, 3)).map(x => x.uk); qs.push({ kind: "pick", w, q: w.en, opts: shuffle([w.uk, ...wrong]), a: w.uk }); } else qs.push({ kind: "type", w, q: w.uk, a: w.en }); });
        verbs.forEach(v => qs.push({ kind: "verb", v, q: `${v[0]} — ${v[3]}`, a: [v[1], v[2]] })); }
      const qsSave = qs.map(q => q.kind === "verb" ? { kind: "verb", v: q.v[0] } : { kind: q.kind, k: q.w.k, opts: q.opts });
      const res = []; let i = 0, right = 0;
      if (saved) (saved.good || []).slice(0, qs.length).forEach((g, k) => { res.push({ it: qs[k], good: !!g }); if (g) right++; i = k + 1; });
      const saveCheck = () => keepPos({ ph: "check", qs: qsSave, good: res.map(r => r.good ? 1 : 0) });
      saveCheck();
      const ok = (given, ans) => { const g = norm(given).replace(/^to /, ""); return ans.split(/\s*\/\s*|\s*,\s*/).some(x => norm(x).replace(/^to /, "").replace(/\s*\(.*?\)\s*/g, "").trim() === g.replace(/\s*\(.*?\)\s*/g, "").trim()) || norm(ans).replace(/^to /, "") === g; };
      const next = (good, rightAns) => { res.push({ it: qs[i], good }); if (good) right++; saveCheck(); const fb = $("#dlFb"); fb.innerHTML = good ? `<span class="good">Правильно! ✓</span>` : `<span class="bad">Правильно: <b>${esc(rightAns)}</b></span>`; host.querySelectorAll(".dl-q input, .dl-q button").forEach(x => x.disabled = true); $("#dlGo").hidden = false; $("#dlGo").disabled = false; $("#dlGo").focus(); };
      const draw = () => {
        if (i >= qs.length) return finish();
        const it = qs[i];
        const body = it.kind === "pick" ? `<div class="dl-qh">${tile(it.w, 80)}<div><div class="dl-en">${esc(it.q)}</div><div class="muted">Обери переклад</div></div></div><div class="dl-opts">${it.opts.map(o => `<button class="dl-opt">${esc(o)}</button>`).join("")}</div>`
          : it.kind === "type" ? `<div class="dl-qh">${tile(it.w, 80)}<div><div class="dl-en">${esc(it.q)}</div><div class="muted">Напиши англійською</div></div></div><form class="dl-form"><input id="dlIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="англійською…"><button class="btn accent">Перевірити</button></form>`
          : `<div class="dl-qh"><span class="bk-pic" style="font-size:40px;width:72px;height:72px">${pic(it.v[0]) || "⚡"}</span><div><div class="dl-en">${esc(it.q)}</div><div class="muted">Напиши V2 і V3</div></div></div><form class="dl-form"><input id="dlV2" placeholder="V2 (past)" autocomplete="off" autocapitalize="off" spellcheck="false"><input id="dlV3" placeholder="V3 (participle)" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn accent">Перевірити</button></form>`;
        host.innerHTML = head + `<div class="dl-steps"><span>1 · Вивчи</span><span class="on">2 · Перевір</span></div><div class="dl-dots">${qs.map((q, k) => `<i class="${k < i ? (res[k].good ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div>
          <div class="dl-card dl-q">${body}<div class="dl-fb" id="dlFb"></div><button class="btn accent" id="dlGo" hidden>${i + 1 < qs.length ? "Далі →" : "Результат"}</button></div>`;
        $("#dlGo").onclick = () => { i++; draw(); };
        if (it.kind === "pick") host.querySelectorAll(".dl-opt").forEach(bt => bt.onclick = () => { const good = bt.textContent === it.a; bt.classList.add(good ? "ok" : "no"); if (!good) host.querySelectorAll(".dl-opt").forEach(x => { if (x.textContent === it.a) x.classList.add("ok"); }); speak(it.w.en); next(good, it.a); });
        else { const f = host.querySelector(".dl-form"); const inp = f.querySelector("input"); if (matchMedia("(pointer: fine)").matches) setTimeout(() => inp.focus(), 50);
          f.onsubmit = e => { e.preventDefault(); if (it.kind === "type") { const good = ok($("#dlIn").value, it.a); speak(it.w.en); next(good, it.a); } else { const g2 = ok($("#dlV2").value, it.v[1]), g3 = ok($("#dlV3").value, it.v[2]); speak(`${it.v[0]}, ${it.v[1]}, ${it.v[2]}`); next(g2 && g3, `${it.v[1]} · ${it.v[2]}`); } }; }
      };
      const finish = () => {
        const score = Math.round(right / qs.length * 100); delete b.pos;
        res.forEach(r => { if (!r.good) return; if (r.it.w) b.learned[r.it.w.k] = today(); if (r.it.v) b.verbs[r.it.v[0]] = today(); });
        res.forEach(r => { if (!r.good && r.it.w && A.addWord) A.addWord(r.it.w.en, r.it.w.uk, "", "auto"); });
        const extra = typeof extraBtns === "function" ? extraBtns(score) : ""; persist(); A.refreshChrome && A.refreshChrome();
        host.innerHTML = head + `<div class="dl-done"><div class="dl-big">${score >= 80 ? "🌟" : score >= 50 ? "👍" : "💪"}</div><h2>${right} з ${qs.length} · ${score}%</h2><p class="muted">${score >= 80 ? "Чудово! Ці слова вже твої." : "Непогано! Помилки додано в «Мої слова», вони повернуться на повторенні."}</p>
          ${res.some(r => !r.good) ? `<div class="dl-miss">${res.filter(r => !r.good).map(r => `<div>${esc(r.it.w ? r.it.w.en : r.it.v.slice(0, 3).join(" · "))} <b>${esc(r.it.w ? r.it.w.uk : r.it.v[3])}</b></div>`).join("")}</div>` : ""}
          <div class="row" style="justify-content:center;gap:10px">${extra || `<button class="btn accent" data-go="bank">Банк слів</button><button class="btn ghost" data-go="verbs">Усі дієслова</button>`}</div></div>`;
      };
      draw();
    }
  }

  // every quick quiz (.dl-opt): choose, change your mind, then press "Перевірити"
  document.addEventListener("click", e => {
    const b = e.target.closest(".dl-opt"); if (!b || b.disabled || b.dataset.pass) return;
    e.stopImmediatePropagation(); e.preventDefault();
    const box = b.parentNode; box.querySelectorAll(".dl-opt").forEach(x => x.classList.toggle("sel", x === b));
    let c = box.nextElementSibling && box.nextElementSibling.classList.contains("dl-confirm") ? box.nextElementSibling : null;
    if (!c) { c = document.createElement("button"); c.className = "btn accent dl-confirm"; c.textContent = "Перевірити"; box.after(c); }
    c.onclick = () => { c.remove(); b.classList.remove("sel"); b.dataset.pass = 1; b.click(); };
  }, true);

  /* ---------- Daily task ---------- */
  EXTRA.daily = host => {
    const b = B(), day = todaySet(), words = day.words.map(wordByK).filter(Boolean), verbs = day.verbs.map(verbBy).filter(Boolean);
    const learnedN = BANK.filter(isL).length, vN = Object.keys(b.verbs).length;
    const head = `<div class="unit-head"><div><span class="badge">${new Date().toLocaleDateString("uk-UA", { day: "numeric", month: "long" })}</span><h1 class="page-h" style="margin-top:12px">Слова дня</h1><p class="muted" style="margin:6px 0 0;max-width:62ch">${words.length} нових слів (з нашої дошки і з тем рівня ${myLv()}) і ${verbs.length} неправильних дієслів. Спершу картки з картинками, потім перевірка. Правильні позначаться як вивчені, помилки повернуться в повторенні.</p></div>
      <div class="lvl-stat"><div><div class="lbl">Банк</div><div class="num">${learnedN}<span class="muted" style="font-size:.5em">/${BANK.length}</span></div></div><div><div class="lbl">Дієслова</div><div class="num">${vN}<span class="muted" style="font-size:.5em">/${VERBS.length}</span></div></div><div><div class="lbl">Днів поспіль</div><div class="num">${streak()}</div></div></div></div>`;
    if (day.done) { host.innerHTML = head + `<div class="dl-done"><div class="dl-big">🎉</div><h2>Сьогодні все зроблено: ${day.score || 0}%</h2><p class="muted">Нові слова чекатимуть завтра. Можна пройти ще раз або вчити теми з банку.</p><div class="row" style="justify-content:center;gap:10px"><button class="btn accent" id="dlAgain">Пройти ще раз</button><button class="btn ghost" data-go="bank">Банк слів</button></div></div>`; $("#dlAgain").onclick = () => runSession(host, head, words, verbs); return; }
    runSession(host, head, words, verbs, score => { try { A.learned(); } catch (e) {} day.done = true; day.score = Math.max(day.score || 0, score); return ""; });
  };
  A.BANK = { TOP, BANK, B, isL, todaySet };

  // navigation: the bank and the daily task lead the "Слова" section
  if (HUBS && HUBS.vocab) { const v = HUBS.vocab.filter(([id]) => id !== "notes"); v.unshift(["bank", "Банк слів"], ["daily", "Слова дня"]); HUBS.vocab.splice(0, HUBS.vocab.length, ...v); }
  const ni = document.getElementById("icoNotes"); if (ni) { ni.title = ni.ariaLabel = "Банк слів"; ni.onclick = e => { e.stopImmediatePropagation(); A.go("bank"); }; }
  const css = document.createElement("style"); css.textContent = `
  .bk-bar { height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; margin: 14px 0 4px; } .bk-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#f472b6,#a78bfa); border-radius: 4px; }
  .bk-wrap { display: grid; grid-template-columns: minmax(200px, 270px) 1fr; gap: 18px; margin-top: 14px; } @media (max-width: 800px) { .bk-wrap { grid-template-columns: 1fr; } .bk-secs { max-height: 200px; } }
  .bk-secs { display: flex; flex-direction: column; gap: 6px; max-height: 66vh; overflow: auto; padding-right: 4px; }
  .bk-sec { flex: none; position: relative; overflow: hidden; display: flex; justify-content: space-between; gap: 8px; text-align: left; padding: 9px 12px; border-radius: 12px; border: 1px solid var(--line-soft, rgba(255,255,255,.12)); background: var(--glass-in, rgba(255,255,255,.05)); color: inherit; font-size: 12.5px; cursor: pointer; }
  .bk-sec.on { border-color: #f472b6; } .bk-sec small { opacity: .7; flex: none; } .bk-sec i { position: absolute; left: 0; bottom: 0; height: 3px; background: #34d399; }
  .bk-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 14px 0 6px; } .bk-tabs button { padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13.5px; cursor: pointer; } .bk-tabs button[aria-pressed="true"] { background: #fff; color: #17162a; font-weight: 600; }
  .bk-ladder { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-bottom: 6px; } @media (max-width: 760px) { .bk-ladder { grid-template-columns: repeat(3, 1fr); } } @media (max-width: 420px) { .bk-ladder { grid-template-columns: repeat(2, 1fr); } }
  .bk-rung { position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 10px 12px 12px; border-radius: 16px; border: 1px solid color-mix(in srgb, var(--lc, #fff) 55%, transparent); background: color-mix(in srgb, var(--lc, #fff) 16%, rgba(255,255,255,.04)); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .bk-rung b { font-size: 18px; color: var(--lc); } .bk-rung span { font-weight: 600; font-size: 13.5px; } .bk-rung small { opacity: .7; font-size: 11.5px; } .bk-rung i { position: absolute; left: 0; bottom: 0; height: 4px; background: var(--lc); } .bk-rung[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--lc), 0 0 18px color-mix(in srgb, var(--lc) 45%, transparent); }
  .bk-topics { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 10px; margin-top: 12px; }
  .bk-top { position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 14px; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: inherit; font: inherit; text-align: left; cursor: pointer; } .bk-top:hover { border-color: #f472b6; }
  .bk-top b { font-weight: 600; font-size: 15px; } .bk-top small { opacity: .7; font-size: 12px; } .bk-top i { position: absolute; left: 0; bottom: 0; height: 4px; background: #34d399; } .bk-emo { font-size: 30px; line-height: 1; }
  .bk-th { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin: 8px 0 12px; } .bk-th .bk-emo { font-size: 44px; } .bk-th .btn { margin-left: auto; }
  .bk-sh { font-size: 15px; font-weight: 600; margin: 22px 0 10px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; } .bk-sh small { font-weight: 400; opacity: .65; font-size: 12.5px; }
  .bk-sits { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 10px; } .bk-sit { padding: 14px; border-radius: 18px; background: rgba(94,234,212,.08); border: 1px solid rgba(94,234,212,.25); display: flex; flex-direction: column; gap: 6px; }
  .bk-ph { display: flex; flex-direction: column; gap: 1px; text-align: left; padding: 7px 10px; border-radius: 12px; border: 0; background: rgba(255,255,255,.05); color: inherit; font: inherit; cursor: pointer; } .bk-ph:hover { background: rgba(255,255,255,.1); } .bk-ph small { opacity: .7; font-size: 12.5px; }
  .lvt { flex: none; padding: 2px 7px; border-radius: 999px; font-size: 10.5px; font-weight: 700; }
  .help-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; margin-top: 12px; } .help-steps > div { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; padding: 16px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); }
  .help-steps i { grid-row: span 2; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 700; background: linear-gradient(135deg,#facc15,#f472b6); color: #1b1530; } .help-steps span { opacity: .8; font-size: 13.5px; line-height: 1.45; }
  .bk-h { font-size: 18px; margin: 0 0 10px; } .bk-none { text-align: center; padding: 24px; border-radius: 20px; background: rgba(255,255,255,.05); } .bk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 8px; } @media (max-width: 560px) { .bk-grid { grid-template-columns: 1fr; } .bk-topics { grid-template-columns: 1fr 1fr; } .dl-opts { grid-template-columns: 1fr !important; } .dl-card { padding: 18px 14px !important; } .dl-verb { font-size: 20px !important; } }
  .bk-card { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 16px; border: 1px solid var(--line-soft, rgba(255,255,255,.12)); background: var(--glass-in, rgba(255,255,255,.05)); }
  .bk-card.ok { border-color: rgba(52,211,153,.6); } .bk-t { flex: 1; min-width: 0; display: flex; flex-direction: column; } .bk-t b { font-weight: 600; cursor: pointer; } .bk-uk { text-align: left; border: 0; background: none; color: inherit; opacity: .8; padding: 0; font: inherit; font-size: 13px; cursor: pointer; } .bk-uk.hidden { color: transparent; text-shadow: 0 0 8px rgba(255,255,255,.6); }
  .bk-pic { flex: none; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, rgba(250,204,21,.25), rgba(244,114,182,.25), rgba(167,139,250,.25)); line-height: 1; } .bk-pic.let { font-family: Unbounded, sans-serif; color: #fff; background: linear-gradient(135deg,#f472b6,#a78bfa); }
  .bk-ic { flex: none; width: 32px; height: 32px; border-radius: 10px; border: 1px solid rgba(255,255,255,.15); background: none; color: inherit; cursor: pointer; } .bk-ic.on { background: #34d399; color: #062; border-color: #34d399; }
  /* Lana 12-17: long words must not run over the icons: buttons sit in their own row under the word, stretched across the card */
  /* Lana 12-17: the way out of a topic must be easy to find: sticky pill at the top + a button at the end */
  .bk-back { display: inline-flex; align-items: center; gap: 6px; margin: 12px 0; padding: 9px 16px; border-radius: 999px; border: 1px solid var(--line, rgba(255,255,255,.2)); background: rgba(20,22,34,.85); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); color: var(--ink, #fff); font: inherit; font-size: 14px; font-weight: 600; cursor: pointer; }
  .bk-float { position: fixed; left: 50%; bottom: calc(18px + env(safe-area-inset-bottom, 0px)); transform: translate(-50%, 20px); opacity: 0; pointer-events: none; z-index: 60; padding: 12px 22px; border-radius: 999px; border: 1px solid rgba(255,255,255,.25); background: var(--grad, #8b5cf6); color: var(--acc-ink, #111); font: inherit; font-size: 15px; font-weight: 600; box-shadow: 0 8px 24px rgba(0,0,0,.4); transition: opacity .2s, transform .2s; cursor: pointer; }
  .bk-float.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
  @media (min-width: 900px) { .bk-float { left: auto; right: 40px; bottom: 40px; transform: translateY(20px); padding: 10px 18px; font-size: 14px; } .bk-float.show { transform: none; } }
  .bk-back:hover { background: rgba(40,44,64,.95); } .bk-end { display: flex; justify-content: center; margin: 18px 0 6px; }
  /* wide screens: one neat row, icons compact on the right, a long word wraps instead of running under them */
  .bk-acts { display: flex; gap: 6px; flex: none; } .bk-t b { overflow-wrap: anywhere; }
  /* phones: buttons in their own row under the word, stretched across the card */
  @media (max-width: 560px) { .bk-card { flex-wrap: wrap; } .bk-acts { flex: 1 0 100%; gap: 8px; } .bk-acts .bk-ic { flex: 1; width: auto; height: 34px; } }
  .dl-steps { display: flex; gap: 8px; justify-content: center; margin: 16px 0 8px; } .dl-steps span { padding: 6px 14px; border-radius: 999px; font-size: 13px; background: rgba(255,255,255,.08); } .dl-steps .on { background: linear-gradient(135deg,#facc15,#fb923c); color: #1b1530; font-weight: 600; }
  .dl-dots { display: flex; gap: 5px; justify-content: center; margin-bottom: 14px; flex-wrap: wrap; } .dl-dots i { width: 22px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.15); } .dl-dots i.cur { background: #fff; } .dl-dots i.ok { background: #34d399; } .dl-dots i.no { background: #f87171; }
  .dl-card { max-width: 560px; margin: 0 auto; padding: 26px; border-radius: 28px; border: 1px solid var(--line-soft, rgba(255,255,255,.14)); background: var(--glass-in, rgba(255,255,255,.06)); display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
  .dl-en { font: 500 28px Montserrat, sans-serif; } .dl-ipa { opacity: .7; } .dl-uk { font-size: 19px; color: #fde68a; } .dl-ex { max-width: 46ch; } .dl-ex p { margin: 4px 0; } .dl-s { font-style: italic; } .dl-tip { color: #a7f3d0; }
  .dl-verb { display: flex; gap: 10px; font: 500 26px Montserrat, sans-serif; } .dl-verb span { padding: 6px 14px; border-radius: 14px; background: rgba(255,255,255,.08); } .dl-vl { display: flex; gap: 10px; font-size: 11px; opacity: .6; } .dl-vl span { min-width: 90px; }
  .dl-qh { display: flex; align-items: center; gap: 16px; text-align: left; align-self: stretch; } .dl-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; align-self: stretch; margin-top: 6px; }
  .dl-opt { padding: 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.05); color: inherit; font: inherit; cursor: pointer; } .dl-opt.sel { border-color: #facc15; background: rgba(250,204,21,.16); } .dl-confirm { align-self: center; margin-top: 8px; } .dl-opt.ok { background: rgba(52,211,153,.25); border-color: #34d399; } .dl-opt.no { background: rgba(248,113,113,.2); border-color: #f87171; }
  .dl-form { display: flex; gap: 8px; align-self: stretch; margin-top: 6px; flex-wrap: wrap; } .dl-form input { flex: 1; min-width: 140px; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.2); background: rgba(0,0,0,.2); color: inherit; font: inherit; font-size: 17px; }
  .dl-fb { min-height: 24px; } .dl-fb .good { color: #34d399; font-weight: 600; } .dl-fb .bad { color: #fca5a5; }
  .dl-done { max-width: 520px; margin: 20px auto; text-align: center; } .dl-big { font-size: 64px; } .dl-miss { text-align: left; margin: 12px 0; display: flex; flex-direction: column; gap: 4px; } .dl-miss div { display: flex; justify-content: space-between; gap: 10px; padding: 6px 10px; border-radius: 10px; background: rgba(248,113,113,.12); }
  `; document.head.appendChild(css);
  if (/^#(bank|daily|notes)/.test(location.hash) || location.hash === "" || location.hash === "#home") setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
