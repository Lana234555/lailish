/* analysis.js — grammar spaced repetition (8 meetings like words) + knowledge analysis after every lesson/test
   S.gram[unitId] = { box, next, last, hist[] }   S.skillLog = [{ d, k, ok, n }]   */
(() => {
  const A = window.APP; if (!A) return; const { C, esc, EXTRA, today, dayAdd } = A;
  const INT = [0, 1, 3, 5, 7, 14, 21, 30], SK = { vocab: "Слова", grammar: "Граматика", listen: "Аудіювання", speak: "Говоріння", write: "Письмо", read: "Читання", test: "Тести" };
  const S = () => { const s = A.S; s.gram = s.gram || {}; s.skillLog = s.skillLog || []; return s; };
  const units = () => C.levels.flatMap(l => l.units.map(u => Object.assign({ lvl: l.id }, u)));
  const unitById = id => units().find(u => u.id === id);

  /* ---- skill log: every result lands here ---- */
  function skill(k, ok, n) { if (!n) return; const s = S(); s.skillLog.push({ d: today(), k, ok, n }); if (s.skillLog.length > 600) s.skillLog = s.skillLog.slice(-600); }
  /* ---- grammar repetition ---- */
  function gramLearned(id, pct) { if (!id) return; if (pct < 70) return weak(id, pct); const g = S().gram; if (!g[id]) { g[id] = { box: 1, next: dayAdd(today(), 1), last: today(), hist: [pct] }; } else if (g[id].w) { delete g[id].w; g[id].hist = (g[id].hist || []).concat(pct).slice(-10); } }
  /* Lana 12-18: a weak result (<70%) = weak knowledge → the topic is due TODAY in «Повторення граматики», box back to 1, marked w:1 until a good result */
  function weak(id, pct) { if (!id || !unitById(id)) return false; const g = S().gram, x = g[id] || (g[id] = { box: 1, hist: [] }); x.box = 1; x.w = 1; x.next = today(); x.last = today(); x.hist = (x.hist || []).concat(pct).slice(-10); return true; }
  const isWeak = id => !!(S().gram[id] || {}).w;
  function gramDue() { const g = S().gram, t = today(); return Object.keys(g).filter(id => g[id].next <= t && unitById(id)).sort((a, b) => (g[b].w ? 1 : 0) - (g[a].w ? 1 : 0) || g[a].next.localeCompare(g[b].next)); }
  function gramResult(id, pct) { const g = S().gram[id]; if (!g) return; g.hist = (g.hist || []).concat(pct).slice(-10); g.last = today();
    if (pct >= 75) { delete g.w; g.box = Math.min(8, g.box + 1); g.next = dayAdd(today(), g.box >= 8 ? 30 : INT[g.box]); } else { g.box = Math.max(1, g.box - 1); g.next = dayAdd(today(), 1); if (pct < 60) g.w = 1; } }

  /* ---- analysis ---- */
  function stats(days = 14) {
    const s = S(), from = dayAdd(today(), -days + 1), log = s.skillLog.filter(x => x.d >= from), out = {};
    for (const k in SK) out[k] = { n: 0, ok: 0, q: 0 };
    for (const x of log) { const o = out[x.k] || (out[x.k] = { n: 0, ok: 0, q: 0 }); o.n++; o.ok += x.ok; o.q += x.n; }
    const dd = Object.entries(s.days || {}).filter(([d]) => d >= from).map(([, v]) => v);
    const add = (k, f) => { out[k].n += dd.reduce((a, v) => a + (v[f] || 0), 0); };
    add("listen", "listen"); add("speak", "speak"); add("write", "chat"); add("vocab", "rev");
    out.test.n += dd.reduce((a, v) => a + (v.test || 0), 0) - out.grammar.n - out.vocab.n - out.write.n > 0 ? 0 : 0;
    out.test.n = Math.max(out.test.n, dd.reduce((a, v) => a + (v.test || 0), 0));
    return out;
  }
  const TARGET = { vocab: 10, grammar: 6, listen: 5, speak: 5, write: 5, read: 4, test: 6 };
  const GO = { vocab: ["Повторити слова", "review"], grammar: ["Повторити граматику", "gramrev"], listen: ["Слухати", "hear"], speak: ["Говорити", "speak"], write: ["Чат англійською", "chat"], read: ["Уроки з текстами", "levels"], test: ["Завдання в місті", "play"] };
  function report() {
    const st = stats(), lv = (A.gLevel && A.gLevel()) || "A1", s = S(), lines = [], strong = [], weak = [];
    for (const k in SK) { const o = st[k], amt = Math.min(1, o.n / TARGET[k]), acc = o.q ? o.ok / o.q : null; o.amt = amt; o.acc = acc;
      if (amt < .4) weak.push([k, `Мало: ${SK[k].toLowerCase()} — лише ${o.n} за 2 тижні (варто хоча б ${TARGET[k]}).`]);
      else if (acc != null && acc < .6) weak.push([k, `${SK[k]}: багато помилок (${Math.round(acc * 100)}% правильно). Треба закріпити.`]);
      else if (acc != null && acc >= .85 && o.q >= 8) strong.push([k, `${SK[k]}: ${Math.round(acc * 100)}% правильно — сильна сторона.`]); }
    const lvUnits = (C.levels.find(l => l.id === lv) || { units: [] }).units, tried = lvUnits.filter(u => (s.units[u.id] || {}).best != null), low = tried.filter(u => s.units[u.id].best < 70).sort((a, b) => s.units[a.id].best - s.units[b.id].best);
    const accAll = Object.values(st).reduce((a, o) => [a[0] + o.ok, a[1] + o.q], [0, 0]), pct = accAll[1] ? accAll[0] / accAll[1] : null;
    let verdict;
    if (pct == null) verdict = "Даних ще мало. Пройди кілька завдань у місті й урок, і тут з'явиться аналіз.";
    else if (pct >= .85 && tried.length >= Math.min(6, lvUnits.length)) verdict = `Рівень ${lv} іде дуже добре (${Math.round(pct * 100)}%). Час брати складніші вправи: наступні завдання або тест рівня, щоб перейти вище.`;
    else if (pct >= .65) verdict = `Рівень ${lv} закріплюється (${Math.round(pct * 100)}% правильно). Продовжуй нові теми і не пропускай повторення.`;
    else verdict = `Рівень ${lv} поки хиткий (${Math.round(pct * 100)}% правильно). Краще менше нового і більше повторення: правила, слова, слабкі теми.`;
    return { st, lv, strong, weak, low, verdict, pct, due: gramDue().length };
  }
  /* short line right after a task/test */
  function tipAfter(kind, r, n, unitId) { const p = n ? r / n : 0, due = gramDue().length;
    if (p >= .9) return `💪 Сильно! ${kind === "grammar" ? "Тема піде в повторення граматики (8 разів), щоб не забулась. " : ""}Наступного разу бери складніше завдання.`;
    if (p >= .6) return `👍 Добре. ${unitId ? "Тему додано в повторення граматики: вона повернеться завтра, потім через 3, 5, 7 днів…" : "Повтори помилки нижче."}`;
    return `🔁 Ця тема поки слабка, її треба допрацювати. ${unitId ? "Її позначено як слабку: вона вже чекає сьогодні в «Повторенні граматики» і повертатиметься, доки не вийде добре. " : ""}Відкрий урок з правилом і спробуй ще раз.`; }

  /* ---- page: grammar repetition ---- */
  EXTRA.gramrev = host => {
    const due = gramDue(), g = S().gram, all = Object.keys(g).filter(unitById);
    if (!due.length) { host.innerHTML = `<div class="unit-head"><div><span class="badge">граматика · 8 повторень</span><h1 class="page-h" style="margin-top:12px">Повторення граматики</h1><p class="muted" style="max-width:64ch">Як і слова, кожна пройдена тема граматики повертається 8 разів: завтра, через 3, 5, 7, 14, 21 і 30 днів, а потім раз на місяць. Так правила не забуваються.</p></div></div>
      <div class="an-empty">${all.length ? `✅ На сьогодні все повторено. У системі ${all.length} ${all.length === 1 ? "тема" : "тем"}.` : "Тут з'являться теми, коли пройдеш перший урок або завдання «Граматика» в місті."}</div>${list(all)}`; return; }
    run(host, due.slice(0, 3));
  };
  function list(ids) { const g = S().gram; if (!ids.length) return ""; return `<h2 class="sh-h">Мої теми граматики</h2><div class="an-gl">${ids.map(id => { const u = unitById(id), x = g[id]; return `<div><b>${esc(u.gram || u.title)}${x.w ? ` <span class="an-weak">слабка тема</span>` : ""}</b><small>${u.lvl} · ${esc(u.title)}</small><span class="an-dots">${[1, 2, 3, 4, 5, 6, 7, 8].map(i => `<i class="${i <= x.box ? "on" : ""}"></i>`).join("")}</span><em>${x.box >= 8 ? "вивчено, раз на місяць" : "наступне: " + x.next.split("-").reverse().slice(0, 2).join(".")}</em></div>`; }).join("")}</div>`; }
  function qsOf(u) { const items = [...(u.test || []).map(t => ({ q: t[0], o: t[1], a: t[2] }))]; for (const x of u.ex || []) if (x.t === "choice") for (const [q, o, a] of x.items) if (q) items.push({ q, o, a }); return A.shuffle(items).slice(0, 4); }
  function run(host, ids) {
    let ti = 0;
    const topic = () => {
      if (ti >= ids.length) { host.innerHTML = `<div class="an-end"><div style="font-size:54px">🧠</div><h2>Граматику повторено!</h2><p class="muted">Теми повернуться пізніше, коли саме час освіжити.</p><div class="row" style="gap:8px;justify-content:center"><button class="btn accent" data-go="analysis">📊 Аналіз знань</button><button class="btn ghost" data-go="home">На головну</button></div></div>`; host.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.go(b.dataset.go)); return; }
      const u = unitById(ids[ti]), x = S().gram[ids[ti]], qs = qsOf(u); let i = 0, right = 0;
      host.innerHTML = `<div class="unit-head"><div><span class="badge">тема ${ti + 1}/${ids.length} · повтор ${x.box}/8</span>${x.w ? ` <span class="an-weak">слабка тема · допрацюємо</span>` : ""}<h1 class="page-h" style="margin-top:12px">${esc(u.gram || u.title)}</h1><p class="muted">${u.lvl} · ${esc(u.title)}</p></div></div>
        <div class="an-rule">${(u.grammar || []).slice(0, 5).map(([h, t]) => `<div><b>${esc(h)}</b><span>${String(t).replace(/<br>/g, " · ").replace(/</g, "&lt;")}</span></div>`).join("")}</div>
        <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn accent" id="anGo">Я згадала правило → 4 питання</button>${x.w ? `<button class="btn ghost" data-wk="${u.id}">📘 Урок теми</button><button class="btn ghost" data-wk="${u.id}--ex">✍️ Вправи теми</button>` : ""}</div><div id="anQ"></div>`;
      host.querySelectorAll("[data-wk]").forEach(b => b.onclick = () => A.go("u-" + b.dataset.wk));
      host.querySelector("#anGo").onclick = () => { host.querySelector(".an-rule").classList.add("small"); host.querySelector("#anGo").remove(); ask(); };
      const ask = () => { const Q = host.querySelector("#anQ");
        if (i >= qs.length) { const pct = Math.round(right / Math.max(1, qs.length) * 100); gramResult(ids[ti], pct); skill("grammar", right, qs.length); A.persist(); A.refreshChrome && A.refreshChrome();
          Q.innerHTML = `<div class="an-res ${pct >= 75 ? "ok" : ""}"><b>${right} з ${qs.length}</b> · ${pct >= 75 ? "тема закріплена, наступна зустріч пізніше" : "тема повернеться завтра, щоб закріпити"}</div><button class="btn accent" id="anNx">${ti + 1 < ids.length ? "Наступна тема →" : "Готово"}</button>`;
          Q.querySelector("#anNx").onclick = () => { ti++; topic(); }; return; }
        const q = qs[i]; Q.innerHTML = `<div class="an-q"><div class="muted">${i + 1} / ${qs.length}</div><p>${esc(q.q)}</p><div class="an-opts">${q.o.map((o, j) => `<button class="btn ghost" data-j="${j}">${esc(o)}</button>`).join("")}</div></div>`;
        Q.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { const ok = +b.dataset.j === q.a; if (ok) right++; Q.querySelectorAll("[data-j]").forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("an-ok"); }); if (!ok) b.classList.add("an-no"); setTimeout(() => { i++; ask(); }, ok ? 700 : 1500); }); };
    };
    topic();
  }

  /* ---- page: knowledge analysis ---- */
  EXTRA.analysis = host => {
    const R = report();
    host.innerHTML = `<div class="unit-head"><div><span class="badge">останні 2 тижні</span><h1 class="page-h" style="margin-top:12px">Аналіз знань</h1><p class="muted" style="max-width:66ch">Оновлюється після кожного уроку, тесту й завдання. Показує, чого багато, чого мало, де помилки, і що зробити, щоб знання стали міцнішими.</p></div></div>
      <div class="an-verdict"><b>Рівень ${R.lv}</b><p>${esc(R.verdict)}</p></div>
      <h2 class="sh-h">Баланс навичок</h2><div class="an-bars">${Object.keys(SK).map(k => { const o = R.st[k]; return `<div class="an-row"><span>${SK[k]}</span><span class="an-bar"><i style="width:${Math.round(o.amt * 100)}%;background:${o.amt < .4 ? "#f87171" : o.amt < .8 ? "#fbbf24" : "#4ade80"}"></i></span><small>${o.n} ${A.plural(o.n, "раз", "рази", "разів")}${o.acc != null ? ` · ${Math.round(o.acc * 100)}% правильно` : ""}</small></div>`; }).join("")}</div>
      <h2 class="sh-h">Що допрацювати</h2><div class="sh-list">${R.weak.length ? R.weak.map(([k, t]) => `<button data-go="${GO[k][1]}"><i>⚠️</i><span><b>${esc(t)}</b><small>${esc(GO[k][0])} →</small></span><em>›</em></button>`).join("") : `<div class="an-empty">Усе збалансовано. Так тримати!</div>`}
        ${R.due ? `<button data-go="gramrev"><i>🧠</i><span><b>Граматика: ${R.due} ${R.due === 1 ? "тема чекає" : "тем чекають"} повторення</b><small>8 повторень, щоб правило не забулось →</small></span><em>›</em></button>` : ""}
        ${R.low.slice(0, 3).map(u => `<button data-go="u-${u.id}"><i>📘</i><span><b>Слабка тема: ${esc(u.title)} (${A.S.units[u.id].best}%)</b><small>${esc(u.gram || "")} · відкрити урок і пройти тест ще раз →</small></span><em>›</em></button>`).join("")}</div>
      ${R.strong.length ? `<h2 class="sh-h">Сильні сторони</h2><div class="an-strong">${R.strong.map(([, t]) => `<div>💪 ${esc(t)}</div>`).join("")}</div>` : ""}
      <h2 class="sh-h">Звіт від AI</h2><div class="an-ai" id="anAi"><p class="muted">AI подивиться на цифри вище й напише короткий план: що підтягнути цього тижня і які вправи брати — сильніші чи на повторення.</p><button class="btn accent" id="anAsk">✨ Отримати звіт</button></div>`;
    host.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.go(b.dataset.go));
    host.querySelector("#anAsk").onclick = async () => { const box = host.querySelector("#anAi"); box.innerHTML = `<p class="muted">AI аналізує…</p>`;
      try { const sample = await A.getSample(); if (!sample) throw 0;
        const data = { level: R.lv, accuracy: R.pct == null ? null : Math.round(R.pct * 100), skills: Object.fromEntries(Object.keys(SK).map(k => [SK[k], { times: R.st[k].n, correct: R.st[k].acc == null ? null : Math.round(R.st[k].acc * 100) }])), weakTopics: R.low.slice(0, 5).map(u => `${u.title} (${u.gram}) ${A.S.units[u.id].best}%`), grammarDue: R.due };
        const r = await sample(`Ти — доброзичливий викладач англійської для дорослої учениці (українська мова). Ось її статистика за 2 тижні у JSON:\n${JSON.stringify(data)}\nНапиши короткий звіт українською (до 120 слів), простими словами: 1) що добре; 2) чого мало або де помилки (назви конкретно, напр. «дуже мало аудіювання»); 3) план на тиждень з 3 пунктів: які вправи робити — сильніші, щоб підвищити рівень, чи на повторення, щоб закріпити. Без markdown-заголовків, можна маркери «•».`, { modelTier: "quick" });
        box.innerHTML = `<div class="an-aitext">${esc(r.text || "").replace(/\n/g, "<br>")}</div><button class="btn ghost small" id="anAsk2" style="margin-top:8px">Оновити</button>`; box.querySelector("#anAsk2").onclick = () => EXTRA.analysis(host);
      } catch (e) { box.innerHTML = `<p class="muted">AI-звіт зараз недоступний. Цифри й поради вище все одно актуальні.</p>`; } };
  };

  A.ANALYSIS = { skill, gramLearned, gramDue, tipAfter, report, weak, isWeak };
  const css = document.createElement("style"); css.textContent = `
  .an-verdict { margin: 16px 0 4px; padding: 14px 16px; border-radius: 18px; background: linear-gradient(135deg, rgba(167,139,250,.2), rgba(94,234,212,.12)); border: 1px solid rgba(255,255,255,.16); } .an-verdict p { margin: 4px 0 0; }
  .an-bars { display: flex; flex-direction: column; gap: 9px; max-width: 720px; } .an-row { display: grid; grid-template-columns: 110px minmax(0, 1fr) 120px; gap: 10px; align-items: center; font-size: 14px; }
  .an-bar { height: 10px; border-radius: 5px; background: rgba(255,255,255,.12); overflow: hidden; } .an-bar i { display: block; height: 100%; border-radius: 5px; } .an-row small { opacity: .75; font-size: 12px; }
  .an-strong div { padding: 6px 0; } .an-empty { padding: 14px; border-radius: 16px; background: rgba(255,255,255,.06); }
  .an-ai { max-width: 720px; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); } .an-aitext { line-height: 1.55; }
  .an-rule { display: grid; gap: 8px; margin-top: 16px; max-width: 760px; } .an-rule div { display: flex; flex-direction: column; gap: 2px; padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,.07); } .an-rule b { color: #c4b5fd; font-size: 13px; } .an-rule.small div { padding: 6px 12px; font-size: 13px; }
  .an-q { margin-top: 16px; max-width: 680px; } .an-q p { font-size: 19px; margin: 6px 0 12px; } .an-opts { display: flex; flex-wrap: wrap; gap: 8px; } .an-ok { background: #22c55e !important; color: #fff !important; } .an-no { background: #ef4444 !important; color: #fff !important; }
  .an-res { margin: 16px 0 10px; padding: 12px 14px; border-radius: 14px; background: rgba(251,191,36,.15); } .an-res.ok { background: rgba(74,222,128,.15); }
  .an-weak { display: inline-block; margin-left: 6px; padding: 2px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; letter-spacing: .02em; color: #fff; background: rgba(255,79,184,.28); border: 1px solid rgba(255,79,184,.55); vertical-align: middle; }
  .an-end { text-align: center; padding: 40px 10px; } .an-gl { display: flex; flex-direction: column; gap: 8px; max-width: 760px; } .an-gl div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 10px; padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,.06); }
  .an-gl small { opacity: .7; font-size: 12px; } .an-gl em { font-style: normal; font-size: 12px; opacity: .8; grid-column: 2; grid-row: 2; } .an-dots { display: flex; gap: 3px; align-items: center; grid-column: 2; grid-row: 1; } .an-dots i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.18); } .an-dots i.on { background: #a78bfa; }
  .gq-tip { margin: 8px 0 4px; padding: 9px 12px; border-radius: 12px; background: rgba(167,139,250,.16); font-size: 13.5px; line-height: 1.4; } .gq-tip a { color: #c4b5fd; cursor: pointer; text-decoration: underline; }
  @media (max-width: 600px) { .an-row { grid-template-columns: 92px minmax(0, 1fr); } .an-row small { grid-column: 1 / -1; margin-top: -4px; } }
  `; document.head.appendChild(css);
})();
