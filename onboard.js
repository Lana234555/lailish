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
    ["menu", "#mBar", "Нижнє меню", "Головна, Вчитися, Практика і Я. Кнопка з чотирма кружечками посередині відкриває всі сторінки.", { say: "Тут усі розділи. А посередині всі сторінки." }],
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
      let pick = opts.find(([x, y]) => x >= g - 1 && y >= g - 1 && x + cw <= innerWidth - g + 1 && y + ch <= bot + 1) || [cx, Math.min(bot - ch, r0.bottom + g), "up"];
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
