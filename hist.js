/* hist.js — «Моя історія» (#history), Lana 12-13: what I finished and what I started but didn't finish.
   RULE (Lana): only verified completed work counts as «Пройдено»:
     lesson test ≥70%, level test ≥70%, text/story 4+ of 6 right, every chapter of a book, scene ≥70%,
     role-play ≥70%, detective case solved, city task with at least 1 ★.
   Anything opened or tried but below that line is «Не доробила», with a «Продовжити» button that opens it.
   State (saved and synced with everything else): S.hist = { base: ts, o: { key: last opened ts }, d: { key: done ts, 0 = before history existed } }
   Keys: u:<unit> t:<level> rd:<text>:read|listen bk:<book> sc:<scene> rp:<roleplay> cs:<case> ct:<city task> city:<level> */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const KIND = {
    unit: ["📘", "Урок"], test: ["🧪", "Тест рівня"], read: ["📖", "Текст"], story: ["🧚", "Історія"], game: ["🎮", "Світ гри"],
    listen: ["🎧", "Текст на слух"], book: ["📚", "Книжка"], scene: ["🎬", "Сцена"], role: ["🗣️", "Розмова з героєм"], case: ["🕵️", "Справа"], city: ["🏙️", "Місто"], phrase: ["🧩", "Фрази цілком"]
  };
  const GROUPS = [["all", "Усе"], ["learn", "📘 Уроки й тести", ["unit", "test", "phrase"]], ["read", "📖 Читання", ["read", "story", "game", "book"]], ["listen", "🎧 Слухання", ["listen"]],
    ["talk", "🎬 Сцени й розмови", ["scene", "role"]], ["case", "🕵️ Справи", ["case"]], ["city", "🏙️ Місто", ["city"]]];
  const H = () => { const S = A.S; S.hist = S.hist || {}; const h = S.hist; h.o = h.o || {}; h.d = h.d || {}; return h; };
  const dayTs = d => { if (!d) return 0; const t = Date.parse(d + "T12:00:00"); return isNaN(t) ? 0 : t; };

  /* ---------- everything she has touched, with a verified status ---------- */
  function collect(withCityTasks) {
    const S = A.S, h = H(), out = [], ct = [];
    const add = it => { it.opened = h.o[it.k] || 0; if (it.done || it.started || it.opened) { it.started = !it.done; out.push(it); } };
    // lessons + level tests
    (A.C.levels || []).forEach(l => {
      l.units.forEach(u => {
        const s = S.units[u.id] || {}, best = s.best, exs = s.exs ? Object.keys(s.exs).length : 0;
        add({ k: "u:" + u.id, kind: "unit", lv: l.id, title: u.title, sub: u.gram || "", done: (best || 0) >= 70, started: best != null || exs > 0,
          info: best != null ? `Тест уроку: ${best}%${best < 70 ? " · треба 70%" : ""}` : exs ? `Вправ зроблено: ${exs}` : "Відкрито, тест ще не пройдено", pct: best != null ? Math.min(1, best / 70) : exs ? .25 : .08, go: "u-" + u.id });
      });
      const tv = (S.tests || {})["level-" + l.id];
      add({ k: "t:" + l.id, kind: "test", lv: l.id, title: "Тест рівня " + l.id, done: +tv >= 70, started: tv != null, info: tv != null ? `Результат: ${tv}%${tv < 70 ? " · треба 70%" : ""}` : "Відкрито, ще не здано", pct: tv != null ? Math.min(1, tv / 70) : .08, go: "test-" + l.id });
    });
    // texts, stories, game worlds: reading and listening separately (done = 4+ of 6 right)
    const R = S.reading || {};
    ((A.READ && A.READ.texts) || window.READ_TEXTS || []).forEach(t => ["read", "listen"].forEach(m => {
      const v = (R[t.id] || {})[m], n = (t.q || []).length || 6;
      add({ k: `rd:${t.id}:${m}`, kind: m === "listen" ? "listen" : t.game ? "game" : t.story ? "story" : "read", lv: t.lvl, title: t.title, emo: t.emo, done: v != null && v >= 4, started: v != null,
        info: v != null ? `Правильно ${v} з ${n}${v < 4 ? " · треба 4" : ""}` : "Відкрито, завдання ще не зроблені", pct: v != null ? Math.min(1, v / 4) : .08, go: `reading~${m}~${t.id}` });
    }));
    // library books (done = every chapter read and checked)
    const LB = (S.lib || {}).b || {};
    (window.LIB_BOOKS || []).forEach(b => {
      const s = LB[b.id] || {}, d = Object.keys(s.ch || {}).length, n = b.ch.length;
      add({ k: "bk:" + b.id, kind: "book", lv: b.lvl, title: b.title, emo: b.emo, done: d >= n, started: d > 0 || (s.at || 0) > 0, info: `Розділів: ${d} з ${n}`, pct: d / n || .08,
        go: d > 0 && d < n ? `library~${b.id}~${[...Array(n).keys()].find(i => (s.ch || {})[i] == null) || 0}` : "library~" + b.id });
    });
    // scenes + role-plays (done = 70%+)
    const SC = S.scenes || {};
    ((A.SCENES && A.SCENES.list) || []).forEach(s => { const b = (SC[s.id] || {}).best;
      add({ k: "sc:" + s.id, kind: "scene", lv: s.lv, title: s.title, done: (b || 0) >= 70, started: b != null, when: dayTs((SC[s.id] || {}).at), info: b != null ? `Завдання: ${b}%${b < 70 ? " · треба 70%" : ""}` : "Відкрито, ще не пройдено", pct: b != null ? Math.min(1, b / 70) : .08, go: "scenes~" + s.id }); });
    const RP = S.roleplay || {};
    ((A.ROLEPLAY && A.ROLEPLAY.list) || []).forEach(m => { const b = (RP[m.id] || {}).best;
      add({ k: "rp:" + m.id, kind: "role", lv: m.lv, title: m.title, done: (b || 0) >= 70, started: b != null, info: b != null ? `Оцінка розмови: ${b}%${b < 70 ? " · треба 70%" : ""}` : "Розмову почато, не завершено", pct: b != null ? Math.min(1, b / 70) : .08, go: "roleplay~" + m.id }); });
    // detective cases (done = culprit found)
    const CS = (S.cases || {}).solved || {};
    ((A.FUN && A.FUN.CASES) || []).forEach(c => add({ k: "cs:" + c.id, kind: "case", lv: c.lvl, title: c.title_uk || c.title, emo: c.emoji, done: !!CS[c.id], started: false, when: dayTs(CS[c.id]),
      info: CS[c.id] ? "Винного знайдено" : "Справу відкрито, винного ще не знайдено", pct: .3, go: "cases~" + c.id }));
    // «Фрази цілком»: one card per level (a phrase counts after 2 right answers)
    try { const PH = A.PHR; if (PH) Object.keys(PH.DATA).forEach(lv => { const n = PH.levelN(lv), d = PH.levelDone(lv), seen = PH.DATA[lv].some(p => (S.phr || {})[p.en]);
      if (seen) add({ k: "ph:" + lv, kind: "phrase", lv, title: "Фрази цілком " + lv, emo: "🧩", done: d >= n, started: true, info: `Засвоєно фраз: ${d} з ${n}`, pct: d / n || .08, go: "phrases~" + lv + (d < n ? "~train" : "") }); }); } catch (e) {}
    // city game: one card per district + every task for the timeline
    try {
      const G = A.GAME, T = G && G.tasks ? G.tasks() : {};
      LVS.forEach(lv => { const ts = T[lv] || []; if (!ts.length) return; let d = 0;
        ts.forEach(t => { const s = G.unitStars(t) || 0; if (s >= 1) d++; if (withCityTasks) ct.push({ k: "ct:" + t.id, kind: "city", lv, title: `№${t.n} ${t.kind || ""}: ${t.title || ""}`.trim(), done: s >= 1, stars: s }); });
        const next = ts.find(t => (G.unitStars(t) || 0) < 1 && G.taskOpen(t));
        if (d) add({ k: "city:" + lv, kind: "city", lv, title: "Район " + lv, done: d >= ts.length, started: d > 0, info: `Завдань: ${d} з ${ts.length}` + (next && d < ts.length ? ` · далі №${next.n}` : ""), pct: d / ts.length, go: "play", task: next && next.id });
      });
    } catch (e) {}
    return withCityTasks ? { list: out, city: ct } : out;
  }

  /* ---------- stamps: when was it opened / finished ---------- */
  let syncing = false;
  function sync() {
    if (syncing) return; syncing = true;
    try {
      const h = H(), now = Date.now(), { list, city } = collect(true), first = !h.base;
      [...list, ...city].forEach(it => { if (it.done && h.d[it.k] == null) h.d[it.k] = first ? 0 : now; if (!it.done && h.d[it.k] != null && !it.k.startsWith("city:")) delete h.d[it.k]; });
      if (first) h.base = now;
    } catch (e) { console.warn(e); }
    syncing = false;
  }
  function touch(k) { try { const h = H(); h.o[k] = Date.now(); A.persist(); } catch (e) {} }
  // opening something through the menu = «почала»
  const keyOf = hsh => {
    const [v, a, b] = decodeURIComponent(hsh.replace(/^#/, "")).split("~"), m = v.match(/^u-(.+?)(?:--\w+)?$/), t = v.match(/^test-(\w+)$/);
    if (m) return "u:" + m[1]; if (t) return "t:" + t[1];
    if (!a) return null;
    return ({ scenes: "sc:", roleplay: "rp:", cases: "cs:", library: "bk:" })[v] ? ({ scenes: "sc:", roleplay: "rp:", cases: "cs:", library: "bk:" })[v] + a
      : v === "reading" && b ? `rd:${b}:${a === "listen" ? "listen" : "read"}` : null;
  };
  addEventListener("hashchange", () => { const k = keyOf(location.hash); if (k) touch(k); });

  /* ---------- page ---------- */
  const fmt = ts => { if (!ts) return "раніше"; const d = new Date(ts), now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1);
    const hm = d.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
    return d.toDateString() === now.toDateString() ? "сьогодні, " + hm : d.toDateString() === y.toDateString() ? "учора, " + hm : d.toLocaleDateString("uk-UA", { day: "numeric", month: "long" }); };
  const dayKey = ts => { const d = new Date(ts); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dayName = ts => { const d = new Date(ts), now = new Date(), y = new Date(now); y.setDate(now.getDate() - 1); return d.toDateString() === now.toDateString() ? "Сьогодні" : d.toDateString() === y.toDateString() ? "Учора" : d.toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }); };
  let tab = null, grp = "all", spoke = 0;

  function open(it) {
    if (it.kind === "city" && it.task && A.GAME && A.GAME.openTask) { A.go("play"); setTimeout(() => { try { A.GAME.openTask(it.task); } catch (e) {} }, 450); return; }
    A.go(it.go);
  }
  const card = (it, h) => { const [ico, kn] = KIND[it.kind] || ["•", ""], when = it.done ? (h.d[it.k] || it.when || 0) : it.opened, pct = Math.round(Math.max(.06, Math.min(1, it.pct || 0)) * 100);
    return `<div class="hs-card ${it.done ? "ok" : "half"}" style="--c:${LCOL[it.lv] || "#a78bfa"}">
      <div class="hs-top"><span class="hs-ico">${it.emo || ico}</span><span class="hs-kind">${kn}</span>${it.lv ? `<span class="hs-lv">${it.lv}</span>` : ""}</div>
      <b class="hs-t">${esc(it.title)}</b>${it.sub ? `<small class="hs-sub">${esc(it.sub)}</small>` : ""}
      <span class="hs-info">${it.done ? "✓ " : ""}${esc(it.info || "")}</span>
      ${it.done ? "" : `<span class="hs-bar"><i style="width:${pct}%"></i></span>`}
      <div class="hs-foot"><small>${it.done ? "Пройдено" : "Відкрито"}: ${fmt(when)}</small><button class="hs-go ${it.done ? "ghost" : ""}" data-k="${esc(it.k)}">${it.done ? "Повторити" : "Продовжити →"}</button></div></div>`; };

  function draw(host) {
    const h = H(); sync(); const all = collect(false), byK = {}; all.forEach(i => byK[i.k] = i);
    const inG = it => grp === "all" || (GROUPS.find(g => g[0] === grp)[2] || []).includes(it.kind);
    const todo = all.filter(i => !i.done).sort((a, b) => (b.opened || 0) - (a.opened || 0));
    const done = all.filter(i => i.done).sort((a, b) => ((h.d[b.k] || b.when || 0) - (h.d[a.k] || a.when || 0)));
    if (!tab) tab = todo.length ? "todo" : "done";
    const wk = Date.now() - 7 * 864e5, doneWeek = Object.entries(h.d).filter(([k, t]) => t > wk && !k.startsWith("city:")).length;
    const top = todo[0];
    const cnt = list => GROUPS.map(g => [g, list.filter(i => g[0] === "all" || (g[2] || []).includes(i.kind)).length]);
    let body = "";
    if (tab === "time") {
      const { city } = collect(true), ev = [];
      Object.entries(h.d).forEach(([k, t]) => { if (!t || k.startsWith("city:")) return; const it = byK[k] || city.find(c => c.k === k); if (it && inG(it)) ev.push({ t, it, done: true }); });
      Object.entries(h.o).forEach(([k, t]) => { const it = byK[k]; if (it && !it.done && inG(it)) ev.push({ t, it, done: false }); });
      ev.sort((a, b) => b.t - a.t);
      const days = []; ev.forEach(e => { const d = dayKey(e.t); let g = days.find(x => x.d === d); if (!g) days.push(g = { d, t: e.t, l: [] }); g.l.push(e); });
      body = days.length ? `<div class="hs-tl">${days.map(g => `<section class="hs-day"><h3>${esc(dayName(g.t))} <small>${g.l.filter(e => e.done).length} пройдено${g.l.some(e => !e.done) ? ` · ${g.l.filter(e => !e.done).length} почато` : ""}</small></h3>
        <ul>${g.l.map(e => { const [ico, kn] = KIND[e.it.kind] || ["•", ""]; return `<li class="${e.done ? "ok" : "half"}" style="--c:${LCOL[e.it.lv] || "#a78bfa"}"><time>${new Date(e.t).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })}</time><span class="hs-dot">${e.done ? "✓" : "…"}</span><span class="hs-ev"><b>${e.it.emo || ico} ${esc(e.it.title)}</b><small>${kn}${e.it.lv ? " · " + e.it.lv : ""} · ${e.done ? "пройдено" : "почато, не доробила"}</small></span>${!e.done && byK[e.it.k] ? `<button class="hs-go" data-k="${esc(e.it.k)}">Продовжити</button>` : ""}</li>`; }).join("")}</ul></section>`).join("")}</div>
        <p class="hs-note">Хронологія ведеться з ${h.base ? new Date(h.base).toLocaleDateString("uk-UA", { day: "numeric", month: "long" }) : "сьогодні"}. Те, що ти пройшла раніше, є у вкладці «Пройдено» з позначкою «раніше».</p>`
        : `<div class="hs-empty">Тут з'являться твої дні: що пройдено і що почато. Відкрий будь-який урок, текст чи сцену, і запис додасться сам.</div>`;
    } else {
      const list = (tab === "todo" ? todo : done).filter(inG);
      body = list.length ? `<div class="hs-grid">${list.map(i => card(i, h)).join("")}</div>`
        : `<div class="hs-empty">${tab === "todo" ? "Нічого недоробленого тут немає. Усе, що ти почала, пройдено ✓" : "Тут поки порожньо. Пройди урок, текст, сцену чи справу, і вони з'являться тут."}</div>`;
    }
    host.innerHTML = `<div class="hs-wrap">
      <h1 class="page-h">🕘 Моя історія</h1>
      <p class="hs-lead">Що ти вже пройшла і що почала, але не доробила. «Пройдено» ставиться тільки після перевірки: тест уроку від 70%, текст 4 з 6, сцена чи розмова від 70%, усі розділи книжки, розкрита справа, завдання в місті хоча б на 1 ★.</p>
      <div class="hs-kpi"><button data-t="todo" class="k-todo"><b>${todo.length}</b><span>не доробила</span></button><button data-t="done" class="k-done"><b>${done.length}</b><span>пройдено</span></button><button data-t="time" class="k-week"><b>${doneWeek}</b><span>пройдено за 7 днів</span></button></div>
      ${top ? `<button class="hs-cont" data-k="${esc(top.k)}"><span class="hs-play">▶</span><span><b>Продовжити, де зупинилась</b><small>${(KIND[top.kind] || [""])[0]} ${esc((KIND[top.kind] || ["", ""])[1])}${top.lv ? " " + top.lv : ""} · ${esc(top.title)}</small></span></button>` : ""}
      <div class="hs-tabs" role="tablist">${[["todo", "⏳ Не доробила", todo.length], ["done", "✅ Пройдено", done.length], ["time", "🗓️ Хронологія", null]].map(([id, t, n]) => `<button role="tab" data-t="${id}" aria-pressed="${tab === id}">${t}${n != null ? ` <small>${n}</small>` : ""}</button>`).join("")}</div>
      <div class="hs-chips">${cnt(tab === "done" ? done : tab === "todo" ? todo : all).filter(([g, n]) => g[0] === "all" || n).map(([g, n]) => `<button data-g="${g[0]}" aria-pressed="${grp === g[0]}">${g[1]}${tab !== "time" ? ` <small>${n}</small>` : ""}</button>`).join("")}</div>
      ${body}</div>`;
    host.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; draw(host); });
    host.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { grp = b.dataset.g; draw(host); });
    host.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const it = byK[b.dataset.k]; if (it) open(it); });
    return { todo, done };
  }

  EXTRA.history = host => {
    const r = draw(host);
    if (Date.now() - spoke > 60000) { spoke = Date.now(); const n = r.todo.length, d = r.done.length;
      const line = n ? [`You have finished ${d} ${d === 1 ? "thing" : "things"}, and ${n} ${n === 1 ? "is" : "are"} waiting for you. Let's finish one today!`, `Ти пройшла ${d}, а ${n} чекають на тебе. Давай сьогодні доробимо одне!`]
        : d ? [`Wow, everything you started is finished. Great job!`, `Ого, усе, що ти почала, пройдено. Чудова робота!`] : [`Your story starts today. Open a lesson and let's go!`, `Твоя історія починається сьогодні. Відкрий урок, і вперед!`];
      try { A.BUDDY && A.BUDDY.say(line[0], line); } catch (e) {} }
  };
  A.HIST = { sync, touch, collect: () => collect(false) };

  /* ---------- entry points: rail «Прогрес курсу» tile + Home quick button ---------- */
  try { const sl = document.querySelector(".rail .streak-line"); if (sl && !document.querySelector(".hs-rail")) { const b = document.createElement("button"); b.className = "hs-rail"; b.dataset.go = "history"; b.type = "button"; b.innerHTML = "🕘 Моя історія <span>›</span>"; b.title = "Що пройдено і що не доробила"; sl.parentNode.insertBefore(b, sl.nextSibling); } } catch (e) {}
  const prevHome = A.onHome;
  A.onHome = () => { try { prevHome && prevHome(); } catch (e) { console.warn(e); }
    try { const q = document.querySelector("#view .home .hp-quick"); if (q && !q.querySelector("[data-go=history]")) { const b = document.createElement("button"); b.dataset.go = "history"; b.textContent = "🕘 Моя історія"; b.onclick = () => A.go("history"); q.appendChild(b); } } catch (e) {} };

  const css = document.createElement("style"); css.textContent = `
  .hs-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 1100px; }
  .hs-lead { margin: 0; font-size: 13.5px; line-height: 1.5; opacity: .85; max-width: 760px; }
  .hs-kpi { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .hs-kpi button { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 12px 16px; border-radius: 18px; border: 1px solid rgba(255,255,255,.16); background: rgba(20,16,40,.66); color: inherit; font: inherit; cursor: pointer; text-align: left; }
  .hs-kpi b { font-size: 30px; line-height: 1; } .hs-kpi span { font-size: 12.5px; opacity: .8; }
  .hs-kpi .k-todo b { color: #fdba74; } .hs-kpi .k-done b { color: #5eead4; } .hs-kpi .k-week b { color: #c4b5fd; }
  .hs-cont { display: flex; align-items: center; gap: 14px; width: 100%; border: 0; border-radius: 22px; padding: 14px 18px; min-height: 64px; background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; font: inherit; text-align: left; cursor: pointer; box-shadow: 0 10px 24px #f43f5e44; }
  .hs-cont b { display: block; font-size: 17px; } .hs-cont small { opacity: .95; font-size: 13px; } .hs-play { width: 42px; height: 42px; border-radius: 50%; background: #fff; color: #f43f5e; display: grid; place-items: center; flex: none; }
  .hs-tabs { display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); align-self: flex-start; }
  .hs-tabs button { min-height: 40px; padding: 0 16px; border-radius: 999px; border: 0; background: none; color: inherit; font: 600 14px Inter, sans-serif; cursor: pointer; }
  .hs-tabs button small { opacity: .7; margin-left: 2px; } .hs-tabs button[aria-pressed="true"] { background: linear-gradient(135deg, #a78bfa, #f472b6); color: #fff; }
  .hs-chips { display: flex; gap: 6px; flex-wrap: wrap; }
  .hs-chips button { min-height: 36px; padding: 0 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: inherit; font: 600 13px Inter, sans-serif; cursor: pointer; }
  .hs-chips button small { opacity: .65; } .hs-chips button[aria-pressed="true"] { background: linear-gradient(135deg, #a78bfa, #5eead4); color: #1a1530; border-color: transparent; }
  .hs-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  @media (max-width: 1100px) { .hs-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .hs-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-self: stretch; border-radius: 18px; } .hs-tabs button { padding: 0 6px; font-size: 12.5px; } .hs-grid { grid-template-columns: 1fr; } .hs-kpi b { font-size: 24px; } .hs-kpi button { padding: 10px 12px; } }
  .hs-card { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 14px 16px 12px; border-radius: 18px; background: rgba(20,16,40,.72); border: 1px solid rgba(255,255,255,.14); border-top: 4px solid var(--c); box-shadow: 0 10px 24px rgba(0,0,0,.28); min-width: 0; }
  .hs-card.ok { background: linear-gradient(180deg, rgba(94,234,212,.12), rgba(20,16,40,.72) 60%); }
  .hs-top { display: flex; align-items: center; gap: 8px; } .hs-ico { font-size: 22px; } .hs-kind { font-size: 12px; opacity: .75; flex: 1; }
  .hs-lv { padding: 2px 9px; border-radius: 999px; background: var(--c); color: #1a1530; font: 800 11.5px Inter, sans-serif; }
  .hs-t { font-size: 15.5px; line-height: 1.3; overflow-wrap: anywhere; } .hs-sub { font-size: 12px; opacity: .7; }
  .hs-info { font-size: 13px; opacity: .9; } .hs-card.ok .hs-info { color: #5eead4; }
  .hs-bar { height: 7px; border-radius: 99px; background: rgba(255,255,255,.14); overflow: hidden; } .hs-bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--c), #f43f5e); }
  .hs-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 4px; } .hs-foot small { font-size: 11.5px; opacity: .7; }
  .hs-go { border: 0; border-radius: 12px; min-height: 38px; padding: 0 14px; background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; font: 700 13px Inter, sans-serif; cursor: pointer; white-space: nowrap; }
  .hs-go.ghost { background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.22); color: inherit; }
  .hs-tl { display: flex; flex-direction: column; gap: 16px; }
  .hs-day h3 { margin: 0 0 8px; font-size: 15px; text-transform: capitalize; } .hs-day h3 small { text-transform: none; font-weight: 500; opacity: .65; margin-left: 6px; font-size: 12.5px; }
  .hs-day ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .hs-day li { display: grid; grid-template-columns: 46px 28px minmax(0, 1fr) auto; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 14px; background: rgba(20,16,40,.66); border: 1px solid rgba(255,255,255,.12); border-left: 4px solid var(--c); }
  .hs-day time { font-size: 12px; opacity: .7; font-variant-numeric: tabular-nums; }
  .hs-dot { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 13px; background: rgba(255,255,255,.12); }
  .hs-day li.ok .hs-dot { background: #14b8a6; color: #fff; } .hs-day li.half .hs-dot { background: #fb923c; color: #fff; }
  .hs-ev b { display: block; font-size: 14px; overflow-wrap: anywhere; } .hs-ev small { font-size: 12px; opacity: .7; }
  @media (max-width: 640px) { .hs-day li { grid-template-columns: 26px minmax(0, 1fr); } .hs-day time { display: none; } .hs-day li .hs-go { grid-column: 2; justify-self: start; } }
  .hs-empty { padding: 18px 20px; border-radius: 18px; background: rgba(20,16,40,.66); border: 1px dashed rgba(255,255,255,.25); line-height: 1.5; }
  .hs-note { font-size: 12.5px; opacity: .7; margin: 0; }
  .hs-rail { display: flex; align-items: center; justify-content: space-between; width: 100%; margin-top: 10px; padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: inherit; font: 600 12.5px Inter, sans-serif; cursor: pointer; }
  .hs-rail:hover { background: rgba(255,255,255,.16); }`;
  document.head.appendChild(css);
  setTimeout(sync, 1500);
  if (location.hash.replace(/^#/, "").split("~")[0] === "history") A.reroute && A.reroute();
})();
