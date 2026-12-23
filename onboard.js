/* First visit: a short guided tour of the app, then a placement test that finds the real level (A1–C2).
   Also the "one step at a time" plan on the home screen: the current step is big, the next ones open after it. */
(function () {
  const A = window.APP; if (!A) return;
  const { C, $, esc, shuffle, today, persist, toast, EXTRA } = A;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- placement test ---------- */
  EXTRA.placement = host => {
    const per = 6, need = 5; let li = 0, i = 0, right = 0, qs = [], hist = [];
    const pool = lv => { const us = (C.levels.find(l => l.id === lv) || { units: [] }).units, all = shuffle(us.flatMap(u => (u.test || []).map(q => ({ q: q[0], o: q[1], a: q[2] }))));
      // newbie test 12-18: the very first A1 question comes from the first topic (the easiest), not a random one
      if (lv === "A1" && us[0] && (us[0].test || [])[0]) { const f = us[0].test[0], i = all.findIndex(x => x.q === f[0]); if (i > 0) all.unshift(all.splice(i, 1)[0]); }
      return all.slice(0, per); };
    const intro = () => {
      host.innerHTML = `<div class="pl-box"><div class="pl-big">🧭</div><h1 class="page-h">Тест рівня</h1>
        <p class="lead">Почнемо з легких питань A1. Якщо відповідаєш правильно, питання стають складнішими: A2, B1, B2… Тест зупиниться сам на твоєму рівні. Це 5–15 хвилин.</p>
        <div class="pl-rules"><div>✅ Не вгадуй: якщо не знаєш, натисни <b>«🤷 Не знаю»</b>. Так рівень буде чесним.</div><div>🔁 Відповідь можна змінити, поки не натиснеш «Далі».</div><div>📈 Після тесту план на кожен день підлаштується під твій рівень.</div></div>
        <button class="btn accent" id="plGo" style="margin-top:16px">Почати тест</button></div>`;
      $("#plGo").onclick = () => { qs = pool(LV[li]); draw(); };
    };
    const finish = () => {
      // level = first level not passed (or C2 if everything passed)
      const passed = hist.filter(h => h.ok).map(h => h.lv), lvl = hist.length && !hist[hist.length - 1].ok ? hist[hist.length - 1].lv : (LV[li] || "C2");
      // Lana 12-17: the test only SUGGESTS a level. It becomes hers only when she taps «Так» (no silent level changes).
      let had = null; try { had = (A.S.placement && A.S.placement.level) || JSON.parse(get("lana-glevel") || "null"); } catch (e) {}
      const keep = () => { put("lana-glevel", JSON.stringify(lvl)); A.S.placement = { level: lvl, date: today(), detail: hist }; persist(); A.refreshChrome && A.refreshChrome(); };
      if (!had) keep();
      host.innerHTML = `<div class="pl-box"><div class="pl-big">🎉</div><h1 class="page-h">${had && had !== lvl ? "Тест показав рівень" : "Твій рівень"}: <span class="lvt lvc-${lvl}" style="font-size:.8em;padding:4px 14px">${lvl}</span></h1>
        ${had && had !== lvl ? `<div class="pl-ask"><p class="lead">Зараз твій рівень <b>${had}</b>. Зробити <b>${lvl}</b> твоїм рівнем? Без твого «Так» нічого не зміниться.</p><div class="row" style="justify-content:center;gap:10px"><button class="btn accent" id="plYes">✓ Так, мій рівень ${lvl}</button><button class="btn ghost" id="plNo">Залишити ${had}</button></div></div>` : ""}
        <div class="pl-res">${hist.map(h => `<div><span class="lvt lvc-${h.lv}">${h.lv}</span> ${h.r}/${per} ${h.ok ? "✓ пройдено" : "← твій рівень"}</div>`).join("")}</div>
        <p class="lead">${passed.length ? `Рівні ${passed.join(", ")} ти вже знаєш добре. ` : ""}Навчання почнеться з рівня ${lvl}: план на головній, граматика дня і слова дня тепер саме для нього. ${(() => { const L = C.levels.find(l => l.id === lvl), u = L && L.units.find(x => ((A.S.units[x.id] || {}).best || 0) < 70); return u ? `Перша тема: <b>${esc(u.title)}</b> (${L.units.indexOf(u) + 1}/${L.units.length}). ` : ""; })()}Тест можна пройти знову будь-коли у «Вчитися».</p>
        <div class="row" style="justify-content:center;gap:10px"><button class="btn accent" data-go="home">До мого плану →</button><button class="btn ghost" data-go="${lvl}">Уроки рівня ${lvl}</button></div></div>`;
      const y = $("#plYes"), n = $("#plNo");
      if (y) y.onclick = () => { keep(); y.closest(".pl-ask").innerHTML = `<p class="lead">Готово: твій рівень тепер <b>${lvl}</b> ✓</p>`; };
      if (n) n.onclick = () => { n.closest(".pl-ask").innerHTML = `<p class="lead">Залишаємо твій рівень <b>${had}</b>. Нічого не змінено ✓</p>`; };
    };
    const draw = () => {
      if (i >= qs.length) { const ok = right >= need || (qs.length < per && right >= qs.length - 1 && qs.length > 0); hist.push({ lv: LV[li], r: right, ok }); if (ok && li < LV.length - 1) { li++; i = 0; right = 0; qs = pool(LV[li]); if (!qs.length) return finish(); toast(`Чудово! Переходимо до ${LV[li]}`); } else { if (ok) li++; return finish(); } }
      const it = qs[i], idx = shuffle(it.o.map((_, j) => j)), opts = idx.map(j => it.o[j]), a = idx.indexOf(it.a);
      host.innerHTML = `<div class="pl-box"><div class="pl-top"><span class="lvt lvc-${LV[li]}">${LV[li]}</span><span class="muted">Питання ${i + 1} з ${qs.length}</span><div class="pl-lv">${LV.map((l, k) => `<i class="${k < li ? "ok" : k === li ? "cur" : ""}"></i>`).join("")}</div></div>
        <div class="pl-q">${esc(it.q)}</div><div class="pl-opts">${opts.map((t, j) => `<button class="pl-opt" data-j="${j}">${esc(t)}</button>`).join("")}<button class="pl-opt idk" data-j="-1">🤷 Не знаю</button></div>
        <button class="btn accent" id="plNext" disabled>Далі →</button></div>`;
      let pick = null;
      host.querySelectorAll(".pl-opt").forEach(b => b.onclick = () => { pick = +b.dataset.j; host.querySelectorAll(".pl-opt").forEach(x => x.classList.toggle("sel", x === b)); $("#plNext").disabled = false; });
      $("#plNext").onclick = () => { if (pick === a) right++; i++; draw(); };
    };
    intro();
  };

  /* ---------- guided tour ---------- */
  const TOUR = [
    [null, "👋 Привіт! Це Lailish", "Тут англійська вчиться як гра: уроки, місто з завданнями, детективи, жарти й живі голоси. Покажу, що де, за 1 хвилину."],
    [".hp", "☀️ Мій план на сьогодні", "Головне місце. Щодня тут 5 кроків. Роби їх по черзі: зробила один, відкривається наступний. Великий крок зверху означає «зараз роби це»."],
    [".hp-play", "🏙️ Гра в місті", "Місто, де будинки = уроки. Заходиш, виконуєш завдання, отримуєш зірки й монети. Номер на будинку означає номер завдання."],
    ["#nav", "🧭 Меню", "Уроки A1–C2 (уся програма), Мій день (граматика й слова дня), Слова (банк з 10 000 слів), Практика (чат, детективи, комедія), Слухати (діалоги, кіно, пісні), Як почати (інструкція)."],
    [".rail", "📈 Твій прогрес", "Скільки слів збережено, ціль на день, прогрес курсу і що лишилось на сьогодні."],
    ["#nav [data-go=review]", "🔁 Повторення", "Число показує, скільки слів чекає. Кожне слово повертається 8 разів: завтра, через 3 дні, 5, тиждень, 2 тижні, 3 тижні, місяць, а потім раз на місяць. Так вони не забуваються."],
    ["#robotHost", "🤖 Твій помічник", "Натисни, щоб почути привітання, натисни ще раз, щоб поговорити англійською. Його можна тягнути по екрану й змінити."],
    [null, "🧭 Останній крок: тест рівня", "Визначимо твій справжній рівень, щоб не було ні занудно легко, ні занадто складно."]
  ];
  function tour(k = 0) {
    let ov = $("#tourOv"); if (!ov) { ov = document.createElement("div"); ov.id = "tourOv"; document.body.appendChild(ov); }
    const [sel, h, p] = TOUR[k], last = k === TOUR.length - 1;
    let el = sel ? document.querySelector(sel) : null; if (el && !el.getClientRects().length) el = null;
    const r = el && el.getBoundingClientRect(); const vis = r && r.width && r.height && r.bottom > 0 && r.top < innerHeight;
    if (el && !vis) el.scrollIntoView({ block: "center" });
    const rr = el ? el.getBoundingClientRect() : null;
    ov.innerHTML = `${rr ? `<div class="tour-hole" style="left:${rr.left - 6}px;top:${rr.top - 6}px;width:${rr.width + 12}px;height:${rr.height + 12}px"></div>` : `<div class="tour-dim"></div>`}
      <div class="tour-card" role="dialog" aria-modal="true"><div class="tour-n">${k + 1} / ${TOUR.length}</div><h3>${esc(h)}</h3><p>${esc(p)}</p>
      <div class="row" style="gap:8px;justify-content:flex-end;flex-wrap:wrap">${last ? `<button class="btn ghost" id="tSkipT">Я початківець, почати з A1</button><button class="btn accent" id="tTest">Пройти тест рівня</button>` : `<button class="btn ghost" id="tSkip">Пропустити</button><button class="btn accent" id="tNext">Далі →</button>`}</div></div>`;
    const card = ov.querySelector(".tour-card");
    if (rr) { const below = rr.bottom + 16 + 220 < innerHeight; card.style.top = (below ? rr.bottom + 16 : Math.max(12, rr.top - 16 - card.offsetHeight)) + "px"; card.style.left = Math.max(12, Math.min(innerWidth - card.offsetWidth - 12, rr.left)) + "px"; }
    else { card.style.top = "50%"; card.style.left = "50%"; card.style.transform = "translate(-50%,-50%)"; }
    const end = () => { ov.remove(); put("lana-onb", "1"); };
    if (last) { $("#tTest").onclick = () => { end(); A.go("placement"); }; $("#tSkipT").onclick = () => { end(); put("lana-glevel", JSON.stringify("A1")); A.go("home"); toast("Починаємо з A1. Тест рівня є в «Як почати»."); }; }
    else { $("#tNext").onclick = () => tour(k + 1); $("#tSkip").onclick = () => { end(); toast("Інструкцію завжди можна відкрити в «Як почати»"); }; }
  }
  A.tour = () => { if (location.hash && location.hash !== "#home") { A.go("home"); setTimeout(() => tour(0), 900); } else tour(0); };
  const fresh = () => !get("lana-onb") && !Object.keys(A.S.units || {}).length && !Object.keys(A.S.words || {}).length;
  setTimeout(() => { if (fresh() && (!location.hash || location.hash === "#home")) tour(0); else if (!get("lana-onb") && !A.S.placement) { /* returning user: just offer the test once */ put("lana-onb", "1"); setTimeout(() => toast("Новинка: тест рівня в «Як почати» 🧭"), 1500); } }, 1600);

  // "Як почати": add the tour and the test on top
  const prevStart = EXTRA.start;
  EXTRA.start = host => { prevStart(host); host.insertAdjacentHTML("afterbegin", `<div class="st-top"><button class="btn accent" id="stTour">▶ Показати екскурсію по додатку</button><button class="btn ghost" data-go="help">📖 Довідковий центр</button><button class="btn ghost" data-go="placement">🧭 Тест рівня${A.S.placement ? ` (зараз ${A.S.placement.level})` : ""}</button></div>`); $("#stTour").onclick = () => A.tour(); };

  const css = document.createElement("style"); css.textContent = `
  .pl-box { max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; text-align: center; align-items: center; }
  .pl-big { font-size: 56px; } .pl-rules { display: flex; flex-direction: column; gap: 6px; text-align: left; } .pl-rules div { padding: 10px 14px; border-radius: 14px; background: rgba(255,255,255,.05); }
  .pl-top { display: flex; align-items: center; gap: 10px; align-self: stretch; } .pl-lv { margin-left: auto; display: flex; gap: 4px; } .pl-lv i { width: 26px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.15); } .pl-lv i.ok { background: #34d399; } .pl-lv i.cur { background: #fff; }
  .pl-q { font: 500 22px/1.4 Montserrat, sans-serif; margin: 14px 0 6px; } .pl-opts { display: flex; flex-direction: column; gap: 8px; align-self: stretch; }
  .pl-opt { padding: 13px 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 16px; text-align: left; cursor: pointer; } .pl-opt.sel { border-color: #facc15; background: rgba(250,204,21,.16); } .pl-opt.idk { opacity: .8; font-size: 14px; }
  .pl-res { display: flex; flex-direction: column; gap: 4px; } .pl-res div { display: flex; gap: 8px; align-items: center; }
  #tourOv { position: fixed; inset: 0; z-index: 400; } .tour-dim { position: absolute; inset: 0; background: rgba(6,6,16,.72); }
  .tour-hole { position: absolute; border-radius: 22px; box-shadow: 0 0 0 9999px rgba(6,6,16,.72), 0 0 0 3px #facc15; transition: all .3s; pointer-events: none; }
  .tour-card { position: absolute; width: min(380px, calc(100vw - 24px)); padding: 18px 18px 14px; border-radius: 22px; background: #17162a; color: #fff; border: 1px solid rgba(255,255,255,.16); box-shadow: 0 30px 70px rgba(0,0,0,.6); }
  .tour-card h3 { margin: 4px 0 6px; font-size: 18px; } .tour-card p { margin: 0 0 12px; opacity: .85; line-height: 1.5; font-size: 14.5px; } .tour-n { font-size: 12px; opacity: .6; }
  .st-top { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
  `; document.head.appendChild(css);
})();

/* ---------- «Перші кроки» tips (Lana 12-18): while a user hasn't seen everything yet, the first time a feature appears on screen
   the chosen character points at it and says what you can do there. Each tip shows ONCE (lana-tips + S.tipsSeen, synced).
   Tips never block: the target stays tappable, tapping it or «Зрозуміло» closes the tip. Help Center → «Підказки» resets them.
   RULE: a new feature that a newbie might miss gets a line in TIPS below. ---------- */
(function () {
  const A = window.APP; if (!A) return;
  const esc = A.esc || (s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]));
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  /* [id, selector, title, text, opts]  opts: chain = next tip ids that may follow at once (same screen), act = label of a «try it» button that taps the target */
  const TIPS = [
    ["word", ".sent .w, .cs-story .w, .rd-text .w, #view .w", "Не знаєш слово? Торкнись його", "Будь-яке англійське слово в тексті можна натиснути. Відкриється картка: звук, переклад і кнопка «Вчити».", { act: "Показати", say: "Не знаєш слово? Просто торкнись його." }],
    ["pop-say", ".pop [data-a=say]", "Послухай слово", "«Послухати» вимовить слово голосом твого героя. «Повільно» скаже його по складах, щоб легко повторити.", { chain: 1, say: "Натисни, і я скажу це слово. А тут можна повільніше." }],
    ["pop-uk", ".pop #wcUk", "Переклад", "Тут переклад саме для цього речення. Якщо перекладу немає, можна вписати свій.", { chain: 1, say: "Ось тут переклад." }],
    ["pop-phr", ".pop .wc-phr", "Це частина фрази", "Слово стоїть у стійкій фразі. Краще вчити фразу цілком: натисни «＋ фраза».", { chain: 1, say: "Це слово з фрази. Вчи її цілком." }],
    ["pop-add", ".pop [data-a=add], .pop [data-a=noop]", "Додай до вивчення", "«Вчити» відправить слово в «Повторення». Воно повернеться саме тоді, коли починаєш забувати: завтра, через 3 дні, тиждень… «Я знаю» прибере його зі списку нових.", { chain: 1, say: "Додай слово до вивчення, і я нагадаю його вчасно." }],
    ["tr", ".tr-line, .tuk:not(.on)", "Переклад схований", "Спершу спробуй зрозуміти без перекладу, так англійська запамʼятовується краще. Торкнись розмитого рядка, і переклад зʼявиться.", { say: "Переклад схований. Торкнись, щоб його побачити." }],
    ["swipe", "#lsn .ls-wcard.sw", "Свайп-картка", "Торкнись картки: вона перевернеться на переклад, торкнись ще раз, і повернеться назад. Посунь вліво, щоб вчити, вправо, якщо знаєш. Помилилась? «Назад» поверне картку.", { say: "Посунь картку: вліво вчити, вправо знаю." }],
    ["lhelp", ".ls-help", "Не памʼятаєш тему?", "Кнопка «?» нагадає коротке правило і поверне до завдання. А якщо тему ще не вчила, відкриє урок.", { say: "Забула правило? Натисни знак питання." }],
    // home, menu, review, city (Lana 12-18 «Ок»: the same bubbles for the rest of the app)
    ["start", "#mHome .mh-btn3d, #view .cd-cont", "Почни звідси", "«Почати» відкриває наступний крок твого плану на сьогодні. Кроки можна робити в будь-якому порядку.", { say: "Почни звідси. Я покажу наступний крок." }],
    ["menu", "#mBar", "Нижнє меню", "Головна, Уроки, Практика і Я. Кнопка з чотирма кружечками посередині відкриває всі сторінки.", { say: "Тут усі розділи. А посередині всі сторінки." }],
    ["review", "#mHome .e-mini, #nav .rev-btn", "Повторення", "Сюди йдуть усі слова й фрази, які ти додаєш. Lailish сам нагадає їх, коли саме час повторити.", { say: "Тут живуть твої слова. Я нагадаю їх вчасно." }],
    ["hero", "#robotHost", "Твій герой", "Торкнись героя, щоб поговорити англійською. Перетягни, якщо заважає. «Змінити персонажа» обирає іншого.", { say: "Це я! Торкнись мене, і поговоримо англійською." }],
    ["rc", "#rv .rc-mode", "Як повторювати", "«Живе пригадування» повертає слова в реченнях. «Розминка» просто для тренування і розклад не змінює.", { say: "Обери, як повторювати слова." }],
    ["mission", "#slChips button", "Місія дня", "Три справи в різних місцях міста, а в кінці скриня з монетами. Торкнись, щоб побачити, куди йти.", { say: "Сьогодні є місія! Три справи і скриня." }],
    ["star", ".sl-star", "Фраза-зірка", "Торкнись зірки і вгадай, що насправді означає фраза. За правильну відповідь +2 монети.", { say: "Бачиш зірку? Там фраза." }],
    ["gate", ".sl-gate", "Бос рівня", "Перевірка рівня: 10 питань, 3 життя і 90 секунд. Приходь, коли пройдеш кілька етапів.", { say: "Це бос рівня. Спершу пройди кілька етапів." }]
  ];
  let seen = {}; try { seen = Object.assign({}, JSON.parse(get("lana-tips") || "{}"), (A.S && A.S.tipsSeen) || {}); } catch (e) {}
  const save = () => { put("lana-tips", JSON.stringify(seen)); try { A.S.tipsSeen = seen; A.persist && A.persist(); } catch (e) {} };
  const off = () => get("lana-tips-off") === "1";
  let open = null, nextAt = Date.now() + 2500;
  const busy = () => document.getElementById("tourOv") || document.querySelector("#gPanel.on, .gh-content.on, #nbHint:not([hidden])") || document.querySelector(".m-name, .nm-ov, #mName, .ce-ov, .cl-ov, .award-ov") || /placement/.test(location.hash);
  const visible = el => { const r = el.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 40 || r.top > innerHeight - 30 || r.right < 0 || r.left > innerWidth) return null;
    const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity === 0) return null;
    const x = Math.min(innerWidth - 2, Math.max(1, r.left + Math.min(r.width / 2, 20))), y = Math.min(innerHeight - 2, Math.max(1, r.top + r.height / 2)), top = document.elementFromPoint(x, y);
    return top && (el === top || el.contains(top) || top.closest("#tipOv")) ? r : null; };
  const find = sel => { for (const el of document.querySelectorAll(sel)) { const r = visible(el); if (r) return [el, r]; } return null; };
  function close(mark) { if (!open) return; if (mark) { seen[open.id] = 1; save(); } const o = open; open = null; o.ov.remove(); removeEventListener("scroll", o.re, true); removeEventListener("resize", o.re);
    document.removeEventListener("click", o.tap, true); nextAt = Date.now() + (o.chain ? 350 : 2200); setTimeout(scan, o.chain ? 400 : 2300); }
  /* LOOKS (Lana 12-18 disliked the big card that covered dialogs): a = small bubble with an arrow, b = strip at the screen edge, c = tiny label that opens on tap.
     The card never sits on the dialog/sheet the target lives in: it goes beside that box. lana-tips-look picks the look. */
  const look = () => window.TIPS_LOOK || get("lana-tips-look") || "a";
  const BOX = ".pop, .gq, [role=dialog]:not(.tip-card), .ls-ov, .lsn-sheet";
  function show(t, el) {
    const [id, sel, h, p, o] = t, L = look(); const ov = document.createElement("div"); ov.id = "tipOv"; ov.dataset.look = L; document.body.appendChild(ov);
    const short = String(p).split(/(?<=[.!?])\s/)[0];
    ov.innerHTML = `<div class="tip-ring"></div><div class="tip-card${L === "c" ? " shut" : ""}" role="note" aria-live="polite"><i class="tip-arr"></i>
      <div class="tip-body"><b>${esc(h)}</b><p>${esc(L === "b" ? p : short)}</p>
      <div class="tip-btns">${o.act ? `<button class="tip-b ac" data-t="act">${esc(o.act)}</button>` : ""}<button class="tip-b ${o.act ? "" : "ac"}" data-t="ok">Ок</button><button class="tip-off" data-t="off" aria-label="Вимкнути підказки">Вимкнути</button></div></div></div>`;
    const ring = ov.querySelector(".tip-ring"), card = ov.querySelector(".tip-card"), arr = ov.querySelector(".tip-arr");
    const place = () => { if (!el.isConnected) return close(false); const r0 = el.getBoundingClientRect(), pad = 5;
      Object.assign(ring.style, { left: r0.left - pad + "px", top: r0.top - pad + "px", width: r0.width + pad * 2 + "px", height: r0.height + pad * 2 + "px" });
      const bx = el.closest(BOX), r = bx ? bx.getBoundingClientRect() : r0, ch = card.offsetHeight, cw = card.offsetWidth, g = 12;
      const bar = document.getElementById("mBar"), bot = innerHeight - (bar && bar.getBoundingClientRect().height ? innerHeight - bar.getBoundingClientRect().top + 8 : 12);
      const cx = Math.max(g, Math.min(innerWidth - cw - g, r0.left + r0.width / 2 - cw / 2));
      if (L === "b") { const up = (r.top + r.bottom) / 2 > innerHeight / 2; card.style.left = Math.max(g, (innerWidth - cw) / 2) + "px"; card.style.top = (up ? Math.max(g, 10 + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--m-top")) || 0)) : bot - ch) + "px"; arr.style.display = "none"; return; }
      // try: under the box, above the box, right of it, left of it; else under the target
      const opts = [[cx, r.bottom + g, "up"], [cx, r.top - g - ch, "down"], [r.right + g, Math.max(g, r0.top + r0.height / 2 - ch / 2), "left"], [r.left - g - cw, Math.max(g, r0.top + r0.height / 2 - ch / 2), "right"]];
      let pick = opts.find(([x, y]) => x >= g - 1 && y >= g - 1 && x + cw <= innerWidth - g + 1 && y + ch <= bot + 1) || (r0.top - g - ch >= g ? [cx, r0.top - g - ch, "down"] : [cx, Math.min(bot - ch, r0.bottom + g), "up"]); // no room by the box: above the target if it fits, never on it
      card.style.left = pick[0] + "px"; card.style.top = pick[1] + "px"; card.dataset.side = pick[2];
      const ax = Math.max(16, Math.min(cw - 16, r0.left + r0.width / 2 - pick[0])), ay = Math.max(14, Math.min(ch - 14, r0.top + r0.height / 2 - pick[1]));
      arr.style.display = bx && (pick[2] === "up" || pick[2] === "down") ? "none" : "";
      if (pick[2] === "up" || pick[2] === "down") { arr.style.left = ax + "px"; arr.style.top = ""; } else { arr.style.top = ay + "px"; arr.style.left = ""; } };
    const re = () => requestAnimationFrame(place);
    // a tap on the highlighted thing does what it always does and closes the tip; a tap elsewhere just closes it
    const tap = e => { if (e.target.closest(".tip-card")) return; close(true); };
    card.addEventListener("click", e => { e.stopPropagation(); if (card.classList.contains("shut")) { card.classList.remove("shut"); place(); return; }
      const b = e.target.closest("[data-t]"); if (!b) return; const a = b.dataset.t;
      if (a === "off") { put("lana-tips-off", "1"); close(false); A.toast && A.toast("Підказки вимкнено. Увімкнути знову: Довідковий центр → Підказки"); return; }
      const tgt = el; close(true); if (a === "act") setTimeout(() => tgt.isConnected && tgt.click(), 60); });
    open = { id, ov, re, tap, chain: !!o.chain }; place(); requestAnimationFrame(() => { place(); ov.classList.add("on"); });
    // the page can still move after the tip opens (late blocks, the sign-in strip, fonts): follow the target so ring and card never drift (daily test 12-23)
    { let k = ""; const tk = setInterval(() => { if (!open || open.ov !== ov) return clearInterval(tk); const q = el.getBoundingClientRect(), nk = [q.left, q.top, q.width, q.height].map(Math.round).join(); if (nk !== k) { k = nk; place(); } }, 200); }
    addEventListener("scroll", re, true); addEventListener("resize", re); setTimeout(() => document.addEventListener("click", tap, true), 50);
    if (o.say && get("lana-tips-mute") !== "1") try { A.BUDDY && A.BUDDY.say ? A.BUDDY.say(o.say, false) : A.speak && A.speak(o.say); } catch (e) {}
  }
  function scan() {
    if (open || off() || busy()) return; const chainOK = Date.now() >= nextAt - 2000 && document.querySelector(".pop");
    if (Date.now() < nextAt && !chainOK) return;
    for (const t of TIPS) { if (seen[t[0]]) continue; if (t[4].chain && !document.querySelector(".pop")) continue; const f = find(t[1]); if (f) { show(t, f[0]); return; } }
  }
  let pend = false; const later = () => { if (pend) return; pend = true; setTimeout(() => { pend = false; scan(); }, 600); };
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
  addEventListener("hashchange", () => { close(false); nextAt = Date.now() + 1500; setTimeout(scan, 1600); }); addEventListener("scroll", later, { passive: true, capture: true });
  // when the word card closes, the chain tips close with it
  setInterval(() => { if (open && open.chain && !document.querySelector(".pop")) close(false); }, 500);
  A.TIPS = { list: TIPS, reset: () => { seen = {}; save(); put("lana-tips-off", "0"); nextAt = Date.now() + 1500; }, left: () => TIPS.filter(t => !seen[t[0]]).length };
  A.EXTRA.tipsreset = host => { A.TIPS.reset(); host.innerHTML = `<div class="pl-box"><div class="pl-big">💡</div><h1 class="page-h">Підказки знову ввімкнено</h1><p class="lead">Коли щось зʼявиться на екрані вперше, твій герой покаже, що там можна зробити. Кожна підказка лише один раз.</p><button class="btn accent" data-go="home">На головну →</button></div>`; };
  const css = document.createElement("style"); css.textContent = `
  #tipOv { position: fixed; inset: 0; z-index: 2147483450; pointer-events: none; opacity: 0; transition: opacity .2s; } #tipOv.on { opacity: 1; }
  .tip-ring { position: fixed; border-radius: 14px; box-shadow: 0 0 0 2.5px #fde047; animation: tipPulse 1.5s ease-in-out infinite; transition: all .2s; }
  @keyframes tipPulse { 50% { box-shadow: 0 0 0 5px rgba(253,224,71,.55); } }
  .tip-card { position: fixed; pointer-events: auto; width: min(270px, calc(100vw - 24px)); padding: 11px 13px 10px; border-radius: 18px; color: #fff; font-family: Inter, sans-serif;
    background: rgba(24,21,46,.88); border: 1px solid rgba(255,255,255,.22); backdrop-filter: blur(14px) saturate(140%); -webkit-backdrop-filter: blur(14px) saturate(140%);
    box-shadow: 0 10px 30px -10px rgba(0,0,0,.6); text-shadow: 0 1px 2px rgba(0,0,0,.4); animation: tipIn .22s ease; }
  @keyframes tipIn { from { transform: scale(.94); opacity: 0; } }
  .tip-arr { position: absolute; width: 12px; height: 12px; background: inherit; border: inherit; transform: rotate(45deg); pointer-events: none; backdrop-filter: none; -webkit-backdrop-filter: none; background: rgba(36,32,64,.95); }
  .tip-card[data-side=up] .tip-arr { top: -7px; margin-left: -6px; border-right: 0; border-bottom: 0; }
  .tip-card[data-side=down] .tip-arr { bottom: -7px; margin-left: -6px; border-left: 0; border-top: 0; }
  .tip-card[data-side=left] .tip-arr { left: -7px; margin-top: -6px; border-right: 0; border-top: 0; }
  .tip-card[data-side=right] .tip-arr { right: -7px; margin-top: -6px; border-left: 0; border-bottom: 0; }
  .tip-body b { display: block; font-size: 14.5px; line-height: 1.3; margin-bottom: 3px; color: #fde047; } .tip-body p { margin: 0 0 9px; font-size: 13.5px; line-height: 1.42; opacity: .95; }
  .tip-btns { display: flex; gap: 6px; align-items: center; } .tip-b { white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; line-height: 1; height: 32px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.28); background: rgba(255,255,255,.1); color: #fff; font: 600 13px Inter, sans-serif; cursor: pointer; }
  .tip-b.ac { background: #fde047; border-color: #fde047; color: #1d1a3a; text-shadow: none; } .tip-off { margin-left: auto; border: 0; background: none; color: rgba(255,255,255,.6); font: 12px Inter, sans-serif; cursor: pointer; padding: 4px 2px; }
  /* b: strip along the screen edge */
  #tipOv[data-look=b] .tip-card { width: min(520px, calc(100vw - 24px)); border-radius: 20px; padding: 12px 14px; }
  #tipOv[data-look=b] .tip-body { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; align-items: center; } #tipOv[data-look=b] .tip-body b, #tipOv[data-look=b] .tip-body p { grid-column: 1; } #tipOv[data-look=b] .tip-body p { margin: 0; }
  #tipOv[data-look=b] .tip-btns { grid-column: 2; grid-row: 1 / span 2; flex-direction: column; align-items: stretch; } #tipOv[data-look=b] .tip-off { margin: 0; text-align: center; }
  /* c: small label, opens on tap */
  .tip-card.shut { width: auto; max-width: calc(100vw - 24px); padding: 7px 13px; border-radius: 999px; cursor: pointer; } .tip-card.shut p, .tip-card.shut .tip-btns { display: none; } .tip-card.shut b { margin: 0; font-size: 13.5px; white-space: nowrap; }
  `; document.head.appendChild(css);
})();

/* ---------- LEVEL TEST 2.0 (Lana 12-22: «рівень на рівні Гарварду», a test on the very first visit, and a menu button «Мій рівень» based on what she has learned)
   Multistage CEFR test like the big placement exams: every level is one block of 11 items in four skills
   (4 grammar, 3 vocabulary, 1 reading text with 2 questions, 2 listening). A block is passed with 8/11 (≥73%); the first block
   not passed is the level to study. A block stops early once it can no longer be passed. Skill profile = right/total per skill.
   Items: the correct option is always written first and shuffled on screen. Seen items are remembered (lana-pl-seen) so a re-check gets fresh ones. ---------- */
(function () {
  const A = window.APP; if (!A) return;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const B = {
    A1: { g: ["She ___ a teacher.|is|are|am|be", "I ___ coffee every morning.|drink|drinks|drinking|am drink", "___ you like music?|Do|Does|Are|Is", "There ___ two cats in the garden.|are|is|be|has", "He ___ got a brother.|has|have|is|does", "This is ___ book. (мій)|my|me|I|mine", "We ___ in Warsaw now.|live|lives|living|are live", "I can ___ the guitar.|play|plays|to play|playing"],
      v: ["The opposite of «hot» is…|cold|warm|wet|old", "Which word is food?|bread|chair|shirt|window", "Monday, Tuesday, ___|Wednesday|Friday|Sunday|Thursday", "You sleep in a…|bed|kitchen|bus|shop", "How do you write 15?|fifteen|fifty|five|fiveteen", "At 8 a.m. I have ___.|breakfast|dinner|lunch|supper"],
      r: [["Hi! I'm Tom. I'm 25 and I live in Kraków with my sister Anna. I work in a café. Every Saturday I play football with my friends.", "Where does Tom work?|in a café|in a school|in a shop|at home", "Who does Tom live with?|his sister|his friends|his parents|alone"],
          ["Lisa gets up at seven. She has tea and toast. She goes to work by bus. In the evening she reads or watches TV.", "How does Lisa go to work?|by bus|by car|on foot|by train", "What does Lisa drink in the morning?|tea|coffee|juice|milk"]],
      l: ["My name is Sarah and I'm from Canada.|Where is Sarah from?|Canada|Spain|China|England", "The shop opens at nine o'clock.|When does the shop open?|9:00|5:00|9:30|19:00", "I have two dogs and a cat.|How many dogs?|2|1|3|0", "Can I have a cup of tea, please?|What does the person want?|tea|coffee|water|juice"] },
    A2: { g: ["Yesterday I ___ to the cinema.|went|go|have gone|was go", "She is ___ than her sister.|taller|more tall|tallest|the taller", "I ___ TV when you called.|was watching|watched|am watching|watch", "We ___ to Paris next summer. (вже план)|are going to travel|travel|travelled|have travelled", "Did you ___ my message?|get|got|gets|getting", "There isn't ___ milk in the fridge.|any|some|a|many", "You ___ wear a seatbelt in a car. (обов'язково)|must|can|might|would", "This is the ___ film I've ever seen.|best|better|good|most good"],
      v: ["I'm ___ in history; I read about it a lot.|interested|interesting|boring|bored", "Can you ___ me your pen? I'll give it back.|lend|borrow|take|keep", "The train was ___, so we waited an hour.|delayed|early|fast|empty", "Let's ___ a table for two at 8.|book|order|make|take", "I need to ___ my keys. I can't find them.|look for|look after|look up|look like", "He ___ a lot of money on clothes.|spends|pays|costs|buys"],
      r: [["Dear Kate, thanks for your email! Sorry I didn't reply earlier: I was in Spain for a week with my cousins. The weather was great, but the hotel was noisy, so we didn't sleep well. Next month I'm starting a new job in a design studio, and I'm a bit nervous. Write soon! Mia", "Why didn't Mia reply earlier?|She was away|She was ill|She forgot|She was busy at work", "What was the problem on the trip?|the noisy hotel|the bad weather|her cousins|the food"],
          ["NOTICE. The swimming pool will be closed on Monday and Tuesday for cleaning. On Wednesday it opens at 10 a.m. instead of 7 a.m. Members can use the gym as usual.", "What can members do on Monday?|use the gym|swim|nothing|swim after 10", "On Wednesday the pool opens…|later than usual|earlier than usual|at 7 a.m.|in the evening only"]],
      l: ["Sorry I'm late. I missed the bus, so I had to walk.|Why was the speaker late?|missed the bus|overslept|the car broke down|got lost", "The tickets are twelve pounds each, but children go free.|How much is a ticket for a child?|nothing|£12|£2|£6", "Turn left at the bank, and the post office is next to the bakery.|Where is the post office?|next to the bakery|opposite the bank|behind the bakery|inside the bank", "I'd love to come, but I'm working on Saturday. How about Sunday?|What does the speaker suggest?|meeting on Sunday|meeting on Saturday|not meeting at all|meeting after work"] },
    B1: { g: ["If it rains tomorrow, we ___ at home.|will stay|stay|would stay|stayed", "I ___ here since 2020.|have lived|live|am living|lived", "The museum ___ in 1890.|was built|built|is building|has built", "She asked me where ___.|I lived|did I live|do I live|I do live", "I'm used to ___ up early.|getting|get|got|have got", "You ___ have told me! I would have helped.|should|must|can|will", "The man ___ car was stolen called the police.|whose|who|which|who's", "I've known her ___ ten years.|for|since|during|from"],
      v: ["I can't ___ with the noise any more.|put up|get on|take off|look out", "The meeting was ___ until next week.|postponed|prevented|pretended|proposed", "She ___ her driving test on the first try.|passed|past|succeeded|won", "Could you ___ this form and sign it?|fill in|make up|get in|put off", "He's very ___: he never shares anything.|selfish|generous|shy|confident", "Prices keep ___; everything is more expensive.|rising|raising|growing up|lifting"],
      r: [["When Jana started working from home, she loved it: no commute, no office noise. After a few months, though, she noticed she was talking to almost nobody all day. Now she works from a café two mornings a week and goes to the office on Fridays. «I'm more productive at home,» she says, «but I need people around me sometimes.»", "Why did Jana change her routine?|She felt lonely|She was less productive|Her boss asked her to|Her home was noisy", "What does Jana think about working at home?|It helps her get more done|It is too noisy|It is boring|It is expensive"],
          ["The new app promises to teach you a language in ten minutes a day. The lessons are fun and short, and the pronunciation tool is surprisingly accurate. However, after two weeks I could order a coffee but still couldn't hold a simple conversation. Good for beginners, but don't expect miracles.", "The writer's overall opinion is…|useful but limited|excellent|useless|too difficult", "What does the writer praise?|the pronunciation tool|the conversations|the price|the long lessons"]],
      l: ["I was going to call you, but my phone died and I didn't have a charger.|Why didn't the speaker call?|the phone battery was dead|forgot|had no number|was too busy", "If I were you, I'd take the job in Berlin. The salary's better and you've always wanted to live abroad.|What is the speaker doing?|giving advice|complaining|apologising|asking permission", "The flight to Rome has been delayed by forty minutes. Passengers are asked to stay near gate twelve.|What should passengers do?|stay near gate 12|go to gate 40|board now|leave the airport", "Honestly, the film wasn't as good as the book, but the music was amazing.|What did the speaker like?|the music|the story|the acting|the ending"] },
    B2: { g: ["By the time we arrived, the film ___.|had already started|already started|has already started|was already starting", "I wish I ___ more time to travel.|had|have|would have|will have", "If I had known, I ___ you.|would have told|would tell|told|had told", "Not only ___ late, but he also forgot the tickets.|was he|he was|he is|did he be", "She denied ___ the money.|taking|to take|take|that take", "The report needs ___ before Friday.|to be finished|to finish|be finished|finish", "He might ___ the train; he's not answering.|have missed|missed|be missed|had missed", "It's high time we ___ home.|went|go|will go|going"],
      v: ["I'm not ___ to working at weekends.|accustomed|familiar|common|habitual", "Her argument was so ___ that everyone agreed.|convincing|convinced|confusing|confused", "We need to ___ a solution before Monday.|come up with|come across|come down with|come off", "The new law will come into ___ next year.|force|strength|power|order", "He's a ___ smoker: a pack a day.|heavy|strong|big|hard", "Can you keep an ___ on my bag for a minute?|eye|look|watch|view"],
      r: [["Most people believe that multitasking makes them more efficient. Research suggests the opposite: when we switch between tasks, the brain needs time to refocus, and small delays add up. Students who checked messages while studying took longer to finish and remembered less. The researchers conclude that the feeling of being busy is often mistaken for being productive.", "What is the main idea?|Multitasking reduces efficiency|Students study too little|Messages help learning|The brain is faster with more tasks", "«mistaken for» means…|confused with|better than|caused by|replaced by"],
          ["Although the city council promised that the new tram line would be finished by spring, residents are sceptical. Similar projects have run months over schedule, and the contractor has already asked for more funding. Officials insist the delays were caused by «unforeseen ground conditions» and that the problem has now been solved.", "How do residents feel?|doubtful|enthusiastic|relieved|indifferent", "What do officials claim?|the cause of the delays is fixed|the line is finished|no more money is needed|residents caused the delays"]],
      l: ["I'd have gone to the party if I hadn't had to finish that report.|Did the speaker go to the party?|No, because of the report|Yes, after the report|Yes, but late|The party was cancelled", "Frankly, I couldn't care less who wins. I only watch for the adverts.|How interested is the speaker in the result?|not at all|very|a little|it depends on the team", "It's not that I don't trust him, it's just that he's let us down before.|What does the speaker mean?|past experience makes her doubt him|she trusts him completely|she has never met him|he has never failed them", "Hardly had we sat down when the fire alarm went off.|When did the alarm go off?|right after they sat down|before they arrived|an hour later|after dinner"] },
    C1: { g: ["___ the weather been better, we would have gone hiking.|Had|If|Should|Were", "Little ___ that she was being watched.|did she know|she knew|she did know|knew she", "I'd rather you ___ smoke in here.|didn't|don't|won't|not", "Were he ___ the truth, he would lose his job.|to tell|telling|tell|told", "The project, funding ___ was approved last year, has stalled.|for which|which|whose|that", "Only after the meeting ___ how serious the problem was.|did I realise|I realised|I did realise|realised I", "She is said ___ a fortune in tech.|to have made|having made|to make it|that made", "No sooner ___ than it started to rain.|had we left|we had left|we left|did we left"],
      v: ["The minister's speech was deliberately ___, avoiding any clear commitment.|vague|vivid|blunt|concise", "Her research ___ new light on the problem.|sheds|makes|gives|turns", "Sooner or later we'll have to ___ the consequences.|face up to|face off|face down|face in", "The evidence is ___; we can't draw firm conclusions.|inconclusive|inconsiderate|inconvenient|incomparable", "He tends to ___ the truth when it suits him.|bend|fold|crack|turn", "She was ___ by the news and couldn't speak.|taken aback|taken up|taken in|taken over"],
      r: [["Proponents of the four-day week argue that it boosts wellbeing without harming output, citing trials in which productivity held steady. Critics counter that such trials are self-selecting: the companies that volunteer are likely those already suited to the model. Moreover, gains measured over six months may fade once the novelty wears off.", "What is the critics' main objection?|the results may not apply to most companies|productivity fell|workers disliked it|the trials were too long", "«once the novelty wears off» means…|when it stops being new|when workers get tired|when salaries fall|when the trial ends early"],
          ["Few novelists have been as ambivalent about fame as Harper. She granted interviews reluctantly, yet curated her public image with remarkable care; she claimed to despise literary prizes, yet never declined one.", "The writer suggests Harper was…|contradictory about fame|indifferent to fame|openly hungry for fame|unknown to the public", "«curated her public image» means she…|carefully controlled how people saw her|ignored the media|painted portraits|avoided photographs"]],
      l: ["I'm not saying the plan's flawed as such, but I'd want to see the figures before we commit.|What is the speaker's attitude?|cautious|enthusiastic|hostile|indifferent", "Had it not been for her quick thinking, things could have turned out far worse.|What does the speaker mean?|her quick reaction prevented a worse result|she made things worse|she reacted too slowly|things turned out badly", "The talk was pitched at experts, so most of the audience came away none the wiser.|How did most of the audience feel afterwards?|they understood no more than before|they learned a lot|they found it too easy|they left early", "Let's not get ahead of ourselves. One good quarter doesn't make a trend.|What is the speaker warning against?|drawing conclusions too early|being pessimistic|spending too much|working too slowly"] },
    C2: { g: ["So ___ was the storm that the ferry was cancelled.|severe|severely|severity|much severe", "Try as she ___, she couldn't open the jar.|might|could|would|should", "___ it not for your help, I'd still be lost.|Were|Was|Had|If", "The more I think about it, ___.|the less sure I am|less sure I am|I am less sure|the less I am sure", "Such ___ his anger that he left without a word.|was|is being|had|did", "Not until the results were published ___ the scale of the error.|did anyone grasp|anyone grasped|grasped anyone|anyone did grasp", "Under no circumstances ___ to leave the building.|are visitors allowed|visitors are allowed|visitors allowed|allowed are visitors", "It's not so much the cost ___ the time that worries me.|as|than|but|that"],
      v: ["His apology sounded ___; nobody believed him.|disingenuous|ingenious|ingenuous|genuine", "The scandal ___ his reputation beyond repair.|tarnished|polished|varnished|furnished", "She has a real ___ for languages.|flair|flare|flavour|fluency", "After weeks of talks the negotiations reached an ___.|impasse|impulse|impact|impetus", "The plan was ___ from the start; it never had a chance.|doomed|deemed|doled|dimmed", "He was ___ with praise, which made it all the more meaningful when it came.|sparing|spare|spared|sparse"],
      r: [["The claim that technology isolates us is seductive precisely because it flatters our nostalgia. Yet the historical record is less obliging: the telephone, the novel and even the newspaper were each denounced in their day as corrosive of genuine community. What changes is not our appetite for connection but the forms through which we pursue it.", "The writer's main point is that…|fears about technology and isolation are old and overstated|technology clearly isolates people|newspapers destroyed communities|people no longer want connection", "«the historical record is less obliging» means history…|does not support the claim|confirms the claim|is hard to find|is too old to matter"],
          ["Her prose is economical to the point of austerity: not a word wasted, not a feeling named outright. Some readers find this chilly; others discover, on a second reading, a warmth that is all the more affecting for being withheld.", "How does the writer see the style?|its restraint can make it more moving|it is simply cold|it is wordy|it names feelings directly", "«economical» here means…|using few words|cheap|about money|easy to read"]],
      l: ["Far be it from me to tell you how to run your department, but that decision seems a tad hasty.|What is the speaker really doing?|politely criticising|praising the decision|refusing to comment|apologising", "The proposal was damned with faint praise: nobody actually opposed it, but nobody backed it either.|How was the proposal received?|with lukewarm support|with strong opposition|with enthusiasm|it wasn't discussed", "I wouldn't put it past him to claim the credit for himself.|What does the speaker think?|he is capable of taking the credit unfairly|he never takes credit|he deserves the credit|he gave the credit away", "That's all well and good in theory, but it won't wash with the board.|What does the speaker mean?|the board won't accept it|the theory is wrong|the board loves it|it needs to be cleaned"] }
  };
  A.PL_BANK = B;
})();
(function () {
  const A = window.APP; if (!A || !A.PL_BANK) return;
  const { C, $, esc, shuffle, today, persist, toast, EXTRA } = A, B = A.PL_BANK;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"], SK = { g: "Граматика", v: "Слова", r: "Читання", l: "Слухання" };
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const seen = (() => { try { return new Set(JSON.parse(get("lana-pl-seen") || "[]")); } catch (e) { return new Set(); } })();
  const saveSeen = () => put("lana-pl-seen", JSON.stringify([...seen].slice(-400)));
  const fresh = s => s.filter(x => !seen.has(x)).length >= 1 ? shuffle(s.filter(x => !seen.has(x))).concat(shuffle(s.filter(x => seen.has(x)))) : shuffle(s.slice());
  const parse = (s, sk, lv, extra) => { const p = s.split("|"), lis = sk === "l"; return Object.assign({ key: s, sk, lv, say: lis ? p[0] : null, q: lis ? p[1] : p[0], opts: (lis ? p.slice(2) : p.slice(1)) }, extra || {}); };
  // one block = 4 grammar, 3 vocabulary, 1 text with 2 questions, 2 listening (11 items), mixed so skills alternate
  const block = lv => { const b = B[lv], g = fresh(b.g).slice(0, 4).map(s => parse(s, "g", lv)), v = fresh(b.v).slice(0, 3).map(s => parse(s, "v", lv)),
      t = fresh(b.r.map(r => r.join("¦"))).slice(0, 1)[0].split("¦"), r = t.slice(1).map(s => parse(s, "r", lv, { text: t[0], tkey: t.join("¦") })), l = fresh(b.l).slice(0, 2).map(s => parse(s, "l", lv));
    return [g[0], v[0], g[1], l[0], g[2], v[1], r[0], r[1], g[3], l[1], v[2]]; };
  const NEED = 8, PER = 11;
  const myLevel = () => (A.gLevel ? A.gLevel() : "A1");
  const hadLevel = () => { try { return (A.S.placement && A.S.placement.level) || JSON.parse(get("lana-glevel") || "null"); } catch (e) { return null; } };
  const unitsOf = lv => ((C.levels.find(l => l.id === lv) || { units: [] }).units);
  const doneIn = lv => unitsOf(lv).filter(u => ((A.S.units[u.id] || {}).best || 0) >= 70).length;
  const firstTodo = lv => unitsOf(lv).find(u => ((A.S.units[u.id] || {}).best || 0) < 70);
  const bars = sk => Object.keys(SK).map(k => { const s = sk[k] || [0, 0], p = s[1] ? Math.round(s[0] / s[1] * 100) : 0; return `<div class="pl2-sk"><span>${SK[k]}</span><i><b style="width:${p}%"></b></i><em>${s[1] ? p + "%" : "—"}</em></div>`; }).join("");

  /* «Мій рівень» for someone who already learns: level from finished lessons + last check, and a re-check that starts at her level */
  const overview = host => {
    const lv = myLevel(), i = LV.indexOf(lv), n = unitsOf(lv).length, d = doneIn(lv), need = Math.max(0, Math.ceil(n * .8) - d), pl = A.S.placement || {}, nx = LV[i + 1];
    host.innerHTML = `<div class="pl2"><h1 class="page-h">Мій рівень</h1>
      <div class="pl2-card pl2-me"><span class="lvt lvc-${lv}">${lv}</span><div><b>Зараз ти на рівні ${lv}</b><small>${pl.date ? `Перевірено ${esc(String(pl.date).split("-").reverse().join("."))}${pl.manual ? " (обрано вручну)" : ""}` : "Рівень з пройдених уроків"}</small></div></div>
      <div class="pl2-card"><div class="pl2-h">Уроки ${lv}</div><div class="pl2-bar"><b style="width:${n ? Math.round(d / n * 100) : 0}%"></b></div>
        <p class="pl2-p">${d} з ${n} уроків пройдено (тест від 70%). ${nx ? (need ? `Ще ${need}, і Lailish сам переведе тебе на ${nx}.` : `Готова до ${nx}: зроби перевірку нижче.`) : "Це найвищий рівень."}</p>
        ${firstTodo(lv) ? `<button class="btn ghost pl2-wide" data-go="${lv}">Продовжити уроки ${lv} →</button>` : ""}</div>
      ${pl.skills ? `<div class="pl2-card"><div class="pl2-h">Останній тест: сильні й слабкі сторони</div>${bars(pl.skills)}</div>` : ""}
      <div class="pl2-card"><div class="pl2-h">Перевірка рівня</div><p class="pl2-p">Почнемо з ${lv}, а якщо впораєшся, піднімемося вище. Чотири навички: граматика, слова, читання, слухання. 11 питань на рівень, 5–12 хвилин. Рівень може тільки піднятися: якщо щось вийде слабше, Lailish просто підкаже, що підтягнути.</p>
        <button class="btn accent pl2-wide" id="pl2Go">Перевірити рівень</button></div></div>`;
    $("#pl2Go").onclick = () => run(host, i, "check");
  };

  /* first visit (or never tested): the full test from A1 */
  const intro = host => {
    host.innerHTML = `<div class="pl2"><h1 class="page-h">Тест рівня</h1>
      <div class="pl2-card"><div class="pl2-h">Знайдемо, з чого почати</div><p class="pl2-p">Тест побудований як справжні міжнародні тести: рівні від A1 до C2, на кожному чотири навички (граматика, слова, читання, слухання). Почнемо з простого, і питання ставатимуть складнішими, поки не знайдемо твій рівень. Зазвичай 5–15 хвилин.</p></div>
      <div class="pl2-card pl2-rules"><div><b>Не вгадуй.</b> Не знаєш: натисни «Не знаю». Так рівень буде чесним.</div><div><b>Слухання</b> можна ввімкнути двічі, як на справжньому іспиті.</div><div><b>Після тесту</b> уроки, план дня і повторення підлаштуються під твій рівень.</div></div>
      <button class="btn accent pl2-wide" id="pl2Go">Почати тест</button></div>`;
    $("#pl2Go").onclick = () => run(host, 0, "first");
  };

  function run(host, li, mode) {
    const hist = [], skills = {}; let qs = block(LV[li]), i = 0, right = 0, wrong = 0;
    const end = () => finish(host, hist, skills, mode, li);
    const next = () => {
      if (i >= qs.length || wrong > PER - NEED) { const ok = right >= NEED; hist.push({ lv: LV[li], r: right, n: PER, ok });
        if (ok && li < LV.length - 1) { li++; qs = block(LV[li]); i = 0; right = 0; wrong = 0; toast(`Чудово! Далі ${LV[li]}`); } else return end(); }
      draw();
    };
    const draw = () => {
      const it = qs[i], idx = shuffle(it.opts.map((_, j) => j)), a = idx.indexOf(0); let plays = 0, pick = null;
      host.innerHTML = `<div class="pl2"><h1 class="page-h pl2-hid">${mode === "check" ? "Перевірка рівня" : "Тест рівня"}</h1><div class="pl2-top"><span class="lvt lvc-${LV[li]}">${LV[li]}</span><span class="pl2-n">${SK[it.sk]} · ${i + 1}/${PER}</span><div class="pl-lv">${LV.map((l, k) => `<i class="${k < li ? "ok" : k === li ? "cur" : ""}"></i>`).join("")}</div></div>
        ${it.text ? `<div class="pl2-card pl2-text">${esc(it.text)}</div>` : ""}
        ${it.say ? `<button class="pl2-hear" data-hear="1" id="pl2Hear"><span>▶</span>Послухати<small id="pl2Left">ще 2 рази</small></button>` : ""}
        <div class="pl2-q">${esc(it.q)}</div>
        <div class="pl-opts">${idx.map((j, k) => `<button class="pl-opt" data-k="${k}">${esc(it.opts[j])}</button>`).join("")}<button class="pl-opt idk" data-k="-1">Не знаю</button></div>
        <button class="btn accent pl2-wide" id="pl2Next" disabled>Далі →</button></div>`;
      const h = $("#pl2Hear"); if (h) h.onclick = () => { if (plays >= 2) return; plays++; try { A.speak ? A.speak(it.say, false) : speechSynthesis.speak(new SpeechSynthesisUtterance(it.say)); } catch (e) {} $("#pl2Left").textContent = plays >= 2 ? "більше не можна" : "ще 1 раз"; if (plays >= 2) h.disabled = true; };
      host.querySelectorAll(".pl-opt").forEach(b => b.onclick = () => { pick = +b.dataset.k; host.querySelectorAll(".pl-opt").forEach(x => x.classList.toggle("sel", x === b)); $("#pl2Next").disabled = false; });
      $("#pl2Next").onclick = () => { const ok = pick === a, s = skills[it.sk] = skills[it.sk] || [0, 0]; s[1]++; if (ok) { s[0]++; right++; } else wrong++;
        seen.add(it.sk === "r" ? it.tkey : it.key); saveSeen(); i++; next(); };
      scrollTo(0, 0);
    };
    draw();
  }

  function finish(host, hist, skills, mode, li) {
    const last = hist[hist.length - 1], lvl = last && !last.ok ? last.lv : LV[Math.min(li + (last && last.ok ? 1 : 0), LV.length - 1)];
    const had = hadLevel(), cur = myLevel(), up = LV.indexOf(lvl) > LV.indexOf(cur);
    const sk = {}; Object.keys(skills).forEach(k => sk[k] = skills[k]);
    const weak = Object.keys(sk).filter(k => sk[k][1] >= 2).sort((x, y) => sk[x][0] / sk[x][1] - sk[y][0] / sk[y][1])[0];
    const save = () => { put("lana-glevel", JSON.stringify(lvl)); A.S.placement = { level: lvl, date: today(), detail: hist, skills: sk, v: 2 }; persist(); A.refreshChrome && A.refreshChrome(); };
    const isFirst = mode === "first" || !had;
    if (isFirst || up) save(); else { A.S.placement = Object.assign({}, A.S.placement || { level: cur }, { checked: today(), skills: sk }); persist(); }
    const shown = isFirst || up ? lvl : cur, u = firstTodo(shown);
    host.innerHTML = `<div class="pl2"><h1 class="page-h">${isFirst ? "Твій рівень" : up ? "Новий рівень!" : "Перевірка рівня"}</h1>
      <div class="pl2-card pl2-me"><span class="lvt lvc-${shown}">${shown}</span><div><b>${isFirst ? `Починаємо з ${shown}` : up ? `Ти перейшла на ${shown}` : `Залишаємося на ${cur}`}</b><small>${isFirst ? "Уроки, план дня і повторення тепер під цей рівень." : up ? `Тест показав ${lvl}, тож Lailish одразу підняв рівень.` : `Тест показав ${lvl}. Рівень не знижується: пройдене не зникає.`}</small></div></div>
      <div class="pl2-card"><div class="pl2-h">Навички</div>${bars(sk)}${weak && sk[weak][0] / sk[weak][1] < .75 ? `<p class="pl2-p">Найбільше варто підтягнути: <b>${SK[weak].toLowerCase()}</b>.</p>` : ""}</div>
      <div class="pl2-card"><div class="pl2-h">Рівні в тесті</div><div class="pl-res">${hist.map(h => `<div><span class="lvt lvc-${h.lv}">${h.lv}</span> ${h.r}/${h.n} ${h.ok ? "✓ пройдено" : "← тут твій рівень"}</div>`).join("")}</div></div>
      <button class="btn accent pl2-wide" data-go="${u ? shown : "home"}">${u ? `Почати уроки ${shown} →` : "До мого плану →"}</button>
      ${mode === "first" ? `<button class="btn ghost pl2-wide" id="pl2Tour">Показати, що де в Lailish</button>` : `<button class="btn ghost pl2-wide" data-go="placement">Мій рівень</button>`}</div>`;
    const t = $("#pl2Tour"); if (t) t.onclick = () => A.tour && A.tour();
    scrollTo(0, 0);
  }

  EXTRA.placement = (host, arg) => { const had = hadLevel(), started = Object.keys(A.S.units || {}).length || Object.keys(A.S.words || {}).length;
    if (arg === "first" || (!had && !started)) intro(host); else overview(host); };

  /* first visit: name card → straight to the test (the short tour comes after it, from the result screen) */
  const newbie = () => !get("lana-pl-first") && !A.S.placement && !Object.keys(A.S.units || {}).length && !Object.keys(A.S.words || {}).length;
  if (newbie()) {
    let named = false, n = 0;
    const go = () => { clearInterval(tm); put("lana-onb", "1"); put("lana-pl-first", "1"); A.go("placement~first"); };
    const tm = setInterval(() => { if (++n > 200 || !newbie()) return clearInterval(tm);
      if (document.getElementById("mName")) { named = true; return; }
      const ov = document.getElementById("tourOv"); if (ov) { ov.remove(); return go(); }
      if (named || n > 6) go(); }, 600);
  }
  // the tour's last step offers the test again: once the level is known it just says «Готово»
  new MutationObserver(() => { const ov = document.getElementById("tourOv"); if (!ov) return;
    if (!A.S.placement) { if (/^#placement/.test(location.hash)) ov.remove(); return; } // no tour on top of the first test
    const t = ov.querySelector('[data-t="test"], #tTest'); if (!t || ov.dataset.pl2) return; ov.dataset.pl2 = 1;
    const h = ov.querySelector(".tour-card h3"), p = ov.querySelector(".tour-card p"); if (h) h.textContent = "Готово!"; if (p) p.textContent = `Твій рівень ${myLevel()}. Кольорова кнопка посередині меню веде просто до твоїх уроків.`;
    const row = t.parentNode; row.innerHTML = t.id === "tTest" ? `<button class="btn accent" id="tSkip">Почати</button>` : `<button class="m-tb on" data-t="skip">Почати</button>`;
    const s = ov.querySelector("#tSkip"); if (s) s.onclick = () => { ov.remove(); put("lana-onb", "1"); }; }).observe(document.body, { childList: true, subtree: true });

  // menu: «Тест рівня» → «Мій рівень» (the same place in «Вчитися»)
  const rename = () => { try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => g[1].forEach(r => { if (r[0] === "placement") { r[2] = "Мій рівень"; r[3] = "за пройденими уроками й тестом"; } }))); } catch (e) {}
    try { Object.values(A.HUBS || {}).forEach(l => l.forEach(r => { if (String(r[0]) === "placement") r[1] = "🧭 Мій рівень"; })); } catch (e) {} };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rename); else setTimeout(rename, 0);
  // the level page has no sub-menu tags in its header (Lana 12-22: «Забери теги»)
  const mark = () => document.documentElement.classList.toggle("pl-on", /^#placement/.test(location.hash));
  addEventListener("hashchange", mark); mark();

  const css = document.createElement("style"); css.textContent = `
  html.pl-on #view .m-head .subnav, html.pl-on #view > .subnav, html.pl-on .hub2 > .subnav { display: none !important; }
  html.pl-on .hub2 { grid-template-columns: minmax(0, 1fr) !important; }
  .pl2 { width: 100%; box-sizing: border-box; max-width: 640px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
  .pl2 > .page-h { margin: 0 0 4px; } .pl2 > .page-h.pl2-hid { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; margin: 0; }
  .pl2-card { padding: 16px; border-radius: 20px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.13); -webkit-backdrop-filter: blur(6px) saturate(140%); backdrop-filter: blur(6px) saturate(140%); }
  .pl2-card { display: flex; flex-direction: column; gap: 12px; } /* Lana 12-23: every block inside a card gets the same 12px gap (text, bar, button) */
  .pl2-card > * { margin-top: 0 !important; margin-bottom: 0 !important; } .pl2-card > .pl2-wide { margin-top: 4px !important; }
  .pl2-h { font-weight: 700; font-size: 15px; } .pl2-p { line-height: 1.5; opacity: .88; font-size: 14.5px; }
  .pl2-sk { margin: 0 !important; }
  .pl2-card.pl2-me { flex-direction: row; align-items: center; gap: 14px; } .pl2-me .lvt { font-size: 20px; padding: 8px 14px; } .pl2-me b { display: block; font-size: 17px; } .pl2-me small { display: block; opacity: .75; margin-top: 3px; line-height: 1.4; }
  .pl2-bar, .pl2-sk i { display: block; height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } .pl2-bar b, .pl2-sk i b { display: block; height: 100%; border-radius: 4px; background: #5eead4; }
  .pl2-sk { display: grid; grid-template-columns: 92px minmax(0,1fr) 42px; align-items: center; gap: 10px; margin: 8px 0; font-size: 14px; } .pl2-sk em { font-style: normal; text-align: right; opacity: .8; font-variant-numeric: tabular-nums; }
  .pl2-rules { display: flex; flex-direction: column; gap: 10px; line-height: 1.45; font-size: 14.5px; }
  .pl2-wide { width: 100%; min-height: 48px; justify-content: center; }
  .pl2-top { display: flex; align-items: center; gap: 10px; } .pl2-n { font-size: 13.5px; opacity: .8; }
  .pl2-text { line-height: 1.6; font-size: 15.5px; }
  .pl2-q { font: 600 19px/1.4 Montserrat, Inter, sans-serif; margin: 6px 0 2px; }
  .pl2-hear { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 18px; border: 1px solid rgba(94,234,212,.45); background: rgba(94,234,212,.12); color: inherit; font: 600 16px Inter, sans-serif; cursor: pointer; }
  .pl2-hear span { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: #5eead4; color: #10223a; font-size: 16px; }
  .pl2-hear small { margin-left: auto; font-weight: 500; opacity: .7; font-size: 13px; } .pl2-hear:disabled { opacity: .5; }
  .pl2 .pl-opts { display: flex; flex-direction: column; gap: 8px; } .pl2 .pl-opt.idk { opacity: .75; }
  .pl2 .pl-res { display: flex; flex-direction: column; gap: 6px; }`;
  document.head.appendChild(css);
})();
