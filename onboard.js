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
    const pool = lv => shuffle((C.levels.find(l => l.id === lv) || { units: [] }).units.flatMap(u => (u.test || []).map(q => ({ q: q[0], o: q[1], a: q[2] })))).slice(0, per);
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
        <div class="pl-res">${hist.map(h => `<div><span class="lvt lvc-${h.lv}">${h.lv}</span> ${h.r} з ${per} ${h.ok ? "✓ пройдено" : "← тут продовжимо"}</div>`).join("")}</div>
        <p class="lead">${passed.length ? `Рівні ${passed.join(", ")} ти вже знаєш добре. ` : ""}Навчання почнеться з рівня ${lvl}: план на головній, граматика дня і слова дня тепер саме для нього. Тест можна пройти знову будь-коли в «Як почати».</p>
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
