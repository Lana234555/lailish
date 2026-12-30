/* Navigation and the home screen: clear step-by-step plan, sections grouped, "how to start" page,
   "Слухати" section (everything inside the app), the "Сьогодні" tile in the left rail, phone layout. Loads last. */
(function () {
  const A = window.APP; if (!A) return;
  const { C, $, esc, today, plural, EXTRA, HUBS } = A;

  /* ---------- sections ---------- */
  const set = (k, v) => { HUBS[k] = v; };
  set("day", [["today", "✍️ Граматика дня"], ["daily", "🔤 Слова дня"]]);
  set("vocab", [["bank", "📚 Банк слів"], ["words", "Слова на вивчення"], ["cards", "Картки"], ["weak", "Підтягнути"], ["recent", "Останні уроки"], ["verbs", "Неправильні дієслова"]]);
  set("practice", [["chat", "💬 Чат з AI"], ["reading", "📖 Книжки й тексти"], ["reading~games", "🎮 Світи ігор"], ["homework", "📎 Домашка з вчителем"], ["cases", "🕵️ Розслідування"], ["fun", "😂 Комедія"], ["games", "🎲 Ігри"]]);
  set("guide", [["start", "❓ Як почати"], ["help", "📖 Довідковий центр"], ["placement", "🧭 Тест рівня"]]);
  set("hear", [["hear", "🎧 Усе для слуху"], ["listen", "Діалоги"], ["films", "🎬 Фрази з кіно"], ["speak", "🗣 Вимова"], ["songs", "🎵 Пісні"], ["reading~listen", "📝 Тексти на слух"]]);
  EXTRA.courses = () => A.go("hear");

  /* ---------- helpers ---------- */
  const unitDone = id => ((A.S.units[id] || {}).best || 0) >= 70;
  const nextUnit = () => { const want = A.gLevel ? A.gLevel() : null, ls = C.levels, start = Math.max(0, ls.findIndex(l => l.id === want));
    for (const l of ls.slice(start).concat(ls.slice(0, start))) for (const u of l.units) if (!unitDone(u.id)) return { l, u }; return null; };
  const state = () => { const dd = A.S.days[today()] || {}, bank = (A.S.bank || {}).days || {}, cs = A.FUN ? A.FUN.CS() : { days: {} };
    return { gram: !!dd.daily, words: !!(bank[today()] || {}).done, due: A.dueWords().length, rev: dd.rev || 0, cas: !!cs.days[today()], wk: A.weakCount() }; };

  /* ---------- home ---------- */
  function homeHTML() {
    const n = (A.resumeLesson && A.resumeLesson()) || nextUnit(), st = state(), lv = A.gLevel ? A.gLevel() : (n ? n.l.id : "A1"), tc = A.FUN && A.FUN.todayCase();
    const steps = [
      // Lana 12-17: the lesson step opens the lesson exactly where she stopped, and counts only after a lesson test passed today (≥70%)
      [n ? `u-${n.u.id}--${n.tab || "text"}` : "levels", "📖", "Урок", n ? `${n.l.id} · ${n.u.title}${n.tab && n.tab !== "text" ? ` · далі: ${({ vocab: "слова", phrases: "фрази", grammar: "граматика", ex: "вправи", games: "ігри", speak: "вимова", test: "тест" })[n.tab] || n.tab}` : ""}` : "Усі уроки пройдено 🎉", !n || !!(A.S.days[today()] || {}).lesson],
      ["today", "✍️", "Граматика дня", `рівень ${lv} · 5 хвилин`, st.gram],
      ["daily", "🔤", "Слова дня", "10 слів з картинками + 5 дієслів", st.words],
      (() => { const gd = A.ANALYSIS ? A.ANALYSIS.gramDue().length : 0, sub = [st.due ? `${st.due} ${plural(st.due, "слово", "слова", "слів")}` : "", gd ? `${gd} ${plural(gd, "тема", "теми", "тем")} граматики` : ""].filter(Boolean).join(" + "); const has = Object.keys(A.S.words || {}).length || Object.keys(A.S.phr || {}).length || Object.keys(A.S.gram || {}).length; /* newbie test 12-18: nothing learned yet = nothing to call «done» */ return [st.due || !gd ? "review" : "gramrev", "🔁", "Повторення", sub ? sub + " чекають" : has ? "на сьогодні все" : "з'явиться після першого уроку", !!has && !st.due && !gd]; })(),
      [tc ? `cases~${tc.id}` : "cases", "🕵️", "Справа дня", tc ? `${tc.title_uk} · ${tc.lvl}` : "розслідування від AI", st.cas]];
    const doneN = steps.filter(s => s[4]).length;
    const nm0 = (A.S.profile && A.S.profile.name) || (localStorage.getItem("lana-owner") === "1" ? "Лано" : ""), hello = `${A.City.isNight() ? "Добрий вечір" : "Привіт"}${nm0 ? ", " + nm0 : ""} · ${new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" })}`;
    return `<button class="play-btn hp-play" data-go="play"><span class="pb-ico">▶</span><span><b>Грати в місті</b><small>Райони A1–C2, жителі з завданнями, зірки й монети</small></span></button>
    <button class="play-btn home-tc" data-go="teacher"><span class="pb-ico">👩‍🏫</span><span><b>Уроки з тічером</b><small>Наші теми і слова · ➕ додати новий урок</small></span></button>
    <section class="hp" aria-label="План на сьогодні">
      <div class="hp-hello">${esc(hello)}</div>
      <h1 class="hp-title">Smart English <span>for a Digital Life</span></h1>
      ${(() => { const w = A.wallet ? A.wallet() : { coins: 0, stars: 0, today: 0 }; return `<button class="hp-wallet" data-go="shop" title="Що таке монети і зірки, на що їх витратити"><span>🪙 <b>${w.coins}</b> <small>монет</small></span><span>★ <b>${w.stars}</b> <small>зірок</small></span>${w.today ? `<span class="hw-today" title="Зароблено сьогодні">+${w.today}</span>` : ""}<em>Витратити ›</em></button>`; })()}
      <div class="hp-sub"><b>Мій план на сьогодні</b><span>виконано ${doneN}/${steps.length}</span></div>
      <div class="hp-bar"><i style="width:${doneN / steps.length * 100}%"></i></div>
      <ol class="hp-steps">${(() => { const cur = steps.findIndex(s => !s[4]); return steps.map(([go, ico, t, sub, ok], i) => {
        if (i === cur) return `<li class="hp-cur"><button data-go="${esc(go)}"><span class="hp-n">${i + 1}</span><span class="hp-ico">${ico}</span><span class="hp-t"><small>Зараз · крок ${i + 1} з ${steps.length}</small><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="hp-start">Почати ›</span></button></li>`;
        // Lana 12-18: no locks in «Мій план»: every step is open, a done step just gets a tick
        return `<li><button data-go="${esc(go)}" class="${ok ? "ok" : ""}"><span class="hp-n">${ok ? "✓" : i + 1}</span><span class="hp-ico">${ico}</span><span class="hp-t"><b>${esc(t)}</b><small>${esc(sub)}</small></span><span class="hp-go">›</span></button></li>`; }).join(""); })()}</ol>
      ${doneN === steps.length ? `<div class="hp-done">🎉 План на сьогодні виконано! Можна грати в місті або відпочити.</div>` : ""}
      <div class="hp-quick"><button data-go="chat">💬 Чат</button><button data-go="bank">📚 Банк слів</button><button data-go="hear">🎧 Слухати</button><button data-go="fun">😂 Комедія</button><button data-go="start">❓ Як почати</button><button data-go="teacher">👩‍🏫 Уроки з тічером</button><button data-go="help">📖 Довідка</button></div>
    </section>
`;
  }
  const prevHome = A.onHome;
  A.onHome = () => {
    const home = document.querySelector("#view .home");
    if (home) { home.className = "home home2"; home.innerHTML = homeHTML(); }
    // the mascot floats over the whole screen, so it lives on <body>
    document.querySelectorAll("body > #robotHost").forEach(x => x.remove());
    const h = document.createElement("div"); h.id = "robotHost"; h.className = "robot-host floating"; document.body.appendChild(h);
    try { prevHome && prevHome(); } catch (e) { console.warn(e); }
    rail();
  };
  addEventListener("hashchange", () => { const hh = location.hash.replace("#", ""); if (hh && hh !== "home") document.querySelectorAll("body > #robotHost").forEach(x => x.remove()); setTimeout(rail, 0); });

  /* ---------- "Сьогодні" tile in the rail, under Course progress ---------- */
  function rail() {
    const r = document.querySelector(".rail"); if (!r) return; let t = r.querySelector(".today-tile");
    if (!t) { t = document.createElement("div"); t.className = "tile today-tile"; r.appendChild(t); t.onclick = e => { const b = e.target.closest("[data-go]"); if (b) A.go(b.dataset.go); }; }
    const s = state();
    t.innerHTML = `<div class="cap" style="margin-bottom:8px">Сьогодні</div><div class="tt-grid">
      <button data-go="review"><b>${s.due}</b><span>на повторення</span></button><button data-go="today"><b>${s.gram ? "✓" : "○"}</b><span>граматика</span></button>
      <button data-go="daily"><b>${s.words ? "✓" : "○"}</b><span>слова дня</span></button><button data-go="weak"><b>${s.wk}</b><span>підтягнути</span></button></div>`;
  }
  setTimeout(rail, 0);

  /* ---------- how to start ---------- */
  EXTRA.start = host => {
    const n = nextUnit();
    const S = [
      ["🧭", "Обери рівень", "Відкрий «Уроки A1–C2». Не знаєш свій рівень? Почни з A1 і пройди «Тест рівня»: якщо легко, переходь вище.", "levels", "Уроки A1–C2"],
      ["📖", "Проходь уроки по черзі", "Кожен урок: текст → слова → граматика → вправи → тест. Після тесту від 70% відкривається наступне завдання з номером.", n ? `u-${n.u.id}` : "levels", "Мій наступний урок"],
      ["☀️", "Щодня план на головній", "П'ять кроків на 15–20 хвилин: урок, граматика дня, слова дня, повторення і детективна справа. Виконані кроки отримують ✓.", "home", "На головну"],
      ["🔤", "Слова й картинки", "«Слова» → «Банк слів»: 10 000 слів у 44 темах від A1 до C2 з готовими фразами. Натисни на картинку слова: AI намалює значення й покаже сцену з кіно.", "bank", "Банк слів"],
      ["🔁", "Повторення", "Слова, які ти додаєш або в яких помиляєшся, повертаються в потрібний день. Червоне число вгорі означає, скільки слів чекає.", "review", "Повторити"],
      ["💬", "Практика", "Чат з AI-співрозмовником, тексти із завданнями, домашка від вчителя (фото чи файл), детективні справи, комедія з жартами й ігри.", "chat", "Практика"],
      ["🎧", "Слухати", "Діалоги різними голосами, фрази з кіно, вимова з мікрофоном і пісні. Усе тут, без переходів на інші сайти.", "hear", "Слухати"],
      ["🏙️", "Гра в місті", "Ходи містом, заходь у будинки рівнів, розмовляй з жителями й заробляй зірки. Керування: стрілки або тап по дорозі.", "play", "Грати"],
      ["🤖", "Персонаж", "Обери свого помічника. Його можна тягнути по екрану, а натиснувши, почути привітання його голосом.", "mascot", "Обрати персонажа"]];
    host.innerHTML = `<div class="unit-head"><div><span class="badge">Інструкція</span><h1 class="page-h" style="margin-top:12px">Як почати</h1><p class="lead">Lailish працює як навчальний маршрут. Іди по кроках, і за 15–20 хвилин на день англійська рухатиметься вперед. Усе всередині, нічого шукати й купувати не треба.</p></div></div>
      <div class="st-list">${S.map(([e, t, d, go, b], i) => `<div class="st-item"><span class="st-n">${i + 1}</span><span class="st-e">${e}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div><button class="btn small ghost" data-go="${esc(go)}">${esc(b)} →</button></div>`).join("")}</div>
      <h2 class="sec-h">Корисно знати</h2><div class="st-tips">
      <div>👆 <b>Натисни на будь-яке англійське слово</b> у тексті уроку, щоб побачити переклад. Подвійний тап додає його в «Мої слова».</div>
      <div>🔊 <b>Кнопки 🔊</b> озвучують слова й фрази. «Повільно» допомагає розчути вимову.</div>
      <div>🎤 <b>Мікрофон</b> у вимові й чаті: говори, і AI перевірить.</div>
      <div>💾 <b>Прогрес зберігається сам</b>. Іконка Wi‑Fi справа показує стан збереження.</div></div>`;
  };

  /* ---------- listening hub (instead of outside courses) ---------- */
  EXTRA.hear = host => {
    const C2 = [["listen", "🎙️", "Діалоги", "Живі розмови різними голосами на твоєму рівні: впиши пропущені слова, дай відповіді, подивись переклад."],
      ["films", "🎬", "Фрази з кіно", "36 фраз, які звучать у кожному серіалі, гра «Що скаже герой?» і сцени від AI з будь-якою фразою."],
      ["speak", "🗣", "Вимова", "Скажи речення в мікрофон, і AI покаже, які звуки вдалися, а які треба підтягнути."],
      ["songs", "🎵", "Пісні", "Мова пісень (gonna, wanna, ain't), переклад твоїх улюблених пісень рядок за рядком і нові пісеньки від AI."],
      ["cases", "🕵️", "Детективи на слух", "Підозрювані говорять різними голосами. Слухай уважно, хто бреше."],
      ["chat", "💬", "Розмова", "Поговори з AI голосом: він відповідає вголос, ти відповідаєш у мікрофон."]];
    host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">🎧 Слухати й розуміти</h1><p class="lead">Жива мова, вимова, фрази з фільмів і музика: усе тут, у додатку. Слова озвучують чотири різні голоси, можна сповільнити.</p></div></div>
      <div class="hr-grid">${C2.map(([go, e, t, d]) => `<button class="hr-card" data-go="${go}"><span class="hr-e">${e}</span><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join("")}</div>
      <h2 class="sec-h">Будь-яке слово чи фраза <small>картинка, пояснення, голоси і сцена з кіно</small></h2>
      <form class="panel row" id="hrF"><input class="field" id="hrQ" placeholder="Напр.: break the ice, awkward, I can't stand it" style="flex:1;min-width:200px" autocapitalize="off"><button class="btn accent">Показати</button></form>`;
    $("#hrF").onsubmit = e => { e.preventDefault(); const q = $("#hrQ").value.trim(); if (q && A.PIC) A.PIC.open(q, (A.lookup(q) || {}).uk || ""); };
  };

  /* ---------- styles ---------- */
  const css = document.createElement("style"); css.textContent = `
  .lvc-A1 { --lc: #facc15; --li: #3a2c00; } .lvc-A2 { --lc: #fb923c; --li: #3b1600; } .lvc-B1 { --lc: #f43f5e; --li: #fff; } .lvc-B2 { --lc: #ec4899; --li: #fff; } .lvc-C1 { --lc: #a855f7; --li: #fff; } .lvc-C2 { --lc: #3b82f6; --li: #fff; }
  .lvt[class*="lvc-"] { background: var(--lc); color: var(--li); }
  .lv-pick { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0; } .lv-pick button { min-width: 44px; padding: 7px 12px; border-radius: 999px; border: 2px solid var(--lc, rgba(255,255,255,.3)); background: transparent; color: inherit; font: inherit; font-weight: 600; font-size: 13px; cursor: pointer; }
  .lv-pick button[aria-pressed="true"] { background: var(--lc, #fff); color: var(--li, #17162a); }
  /* home */
  .home.home2 { display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-end; flex-wrap: nowrap; gap: 12px; padding: 84px 18px 18px 28px; pointer-events: none; } .home2 .hp { max-width: 430px; }
  .home2 > * { pointer-events: auto; }
  .hp { width: 100%; padding: 22px 22px 18px; border-radius: 28px; background: var(--mat, rgba(22,24,34,.6)); border: 1px solid rgba(255,255,255,.2); backdrop-filter: blur(24px) saturate(150%); -webkit-backdrop-filter: blur(24px) saturate(150%); box-shadow: 0 30px 60px -20px rgba(0,0,0,.6); color: #fff; }
  .hp-hello { font-size: 12.5px; opacity: .75; } .home2 .hp-title { max-width: none; margin: 6px 0 12px; font: 400 25px/1.15 Unbounded, Montserrat, sans-serif; letter-spacing: -.01em; } .home2 .hp-title span { display: block; font-size: .62em; opacity: .8; margin-top: 4px; background: linear-gradient(90deg,#fde68a,#f9a8d4,#c4b5fd); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .hp-sub { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; } .hp-sub span { opacity: .7; font-size: 12.5px; }
  .hp-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,.12); margin: 8px 0 10px; overflow: hidden; } .hp-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#f472b6,#a78bfa); }
  .hp-steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .hp-steps button { width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 12px 9px 9px; border-radius: 16px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.05); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .hp-steps button:hover { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.25); }
  .hp-n { flex: none; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 13px; background: #fff; color: #17162a; }
  .hp-cur button { padding: 14px 14px 14px 12px; background: linear-gradient(135deg, rgba(250,204,21,.22), rgba(244,114,182,.2)); border-color: rgba(250,204,21,.6); } .hp-cur .hp-ico { font-size: 28px; } .hp-cur .hp-t b { font-size: 17px; } .hp-cur .hp-n { background: #facc15; }
  .hp-start { flex: none; padding: 8px 14px; border-radius: 999px; background: #facc15; color: #1b1530; font-weight: 700; font-size: 13.5px; }
  .hp-steps .lock { opacity: .45; } .hp-steps .lock .hp-n { background: rgba(255,255,255,.15); font-size: 12px; }
  .hp-done { margin-top: 10px; padding: 10px 12px; border-radius: 14px; background: rgba(52,211,153,.15); font-size: 13.5px; }
  .hp-steps .ok .hp-n { background: #34d399; color: #053b2a; } .hp-steps .ok .hp-t b { text-decoration: line-through; opacity: .7; }
  .hp-ico { font-size: 20px; flex: none; } .hp-t { flex: 1; min-width: 0; display: flex; flex-direction: column; } .hp-t b { font-weight: 600; font-size: 14.5px; } .hp-t small { opacity: .7; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .hp-go { opacity: .5; font-size: 20px; }
  .hp-quick { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; } .hp-quick button { padding: 7px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: 12.5px; cursor: pointer; }
  .hp-play { margin: 0; width: 100%; max-width: 430px; animation: none; }
  .home2 > .play-btn { margin: 0 !important; } /* Lana 12-16: same gap between «Грати в місті», «Уроки з тічером» and the Smart English card */
  .robot-host.floating { position: fixed; z-index: 60; right: auto; left: 272px; bottom: calc(3vh + 44px); top: auto; transform: none; width: clamp(110px, 11vw, 190px); }
  .robot-host.floating .robot { touch-action: none; }
  @media (max-width: 980px) { .robot-host.floating { position: absolute; width: 92px; top: 290px; bottom: auto; left: 7vw; right: auto; } }
  @media (max-width: 720px) { .robot-host.floating { width: 76px; top: 200px; left: 8vw; } .robot-host.floating .m-tools .m-swap { width: 32px; height: 32px; } .robot-host.floating .m-tools .m-swap::after { display: none; } }
  /* rail */
  .rail { overflow: auto; } .today-tile { padding: 14px 16px; } .tt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .tt-grid button { display: flex; flex-direction: column; gap: 1px; padding: 8px 10px; border-radius: 12px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: inherit; font: inherit; text-align: left; cursor: pointer; } .tt-grid b { font-size: 18px; font-weight: 400; } .tt-grid span { font-size: 11px; opacity: .75; }
  /* start + hear */
  .st-list { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; } .st-item { display: grid; grid-template-columns: auto auto 1fr auto; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); }
  .st-item p { margin: 3px 0 0; font-size: 13.5px; opacity: .8; line-height: 1.45; } .st-n { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; background: linear-gradient(135deg,#facc15,#f472b6); color: #1b1530; } .st-e { font-size: 26px; }
  .st-tips { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 8px; } .st-tips div { padding: 12px 14px; border-radius: 14px; background: rgba(255,255,255,.04); font-size: 13.5px; line-height: 1.45; }
  .hr-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; margin-top: 14px; } .hr-card { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; padding: 18px; border-radius: 22px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: inherit; font: inherit; text-align: left; cursor: pointer; } .hr-card:hover { border-color: #5eead4; } .hr-e { font-size: 32px; } .hr-card b { font-size: 16px; } .hr-card span:last-child { font-size: 13px; opacity: .75; line-height: 1.45; }
  /* songs */
  .sl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 8px; } .sl-card { padding: 12px; border-radius: 16px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); display: flex; flex-direction: column; gap: 3px; font-size: 13px; } .sl-card i { opacity: .7; }
  .sl-w { text-align: left; border: 0; background: none; color: inherit; font: inherit; font-size: 15px; padding: 0; cursor: pointer; } .lyr.playing { background: rgba(167,139,250,.18); }
  .media-links { display: flex; justify-content: center; margin-top: 10px; }
  /* phone */
  @media (max-width: 980px) {
    .home.home2 { position: static; display: flex; flex-direction: column; align-items: stretch; padding: 14px 12px 18px; gap: 12px; }
    .stage:not(.inner) { min-height: 0; } .stage:not(.inner) #view { position: relative; inset: auto; padding: 0; overflow: visible; }
    .home.home2 { padding-top: 34vh; }
    .stage.inner { min-height: 70vh; } .stage.inner #view { position: relative; inset: auto; overflow: visible; }
    .frame:has(.stage.inner) .rail { display: none; }
    .hp-play { align-self: stretch; justify-self: stretch; }
    .rail { overflow: visible; }
  }
  .hub2 { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 22px; align-items: start; }
  .subnav.side { position: sticky; top: 0; flex-direction: column; flex-wrap: nowrap; gap: 6px; margin: 0; padding: 10px; border-radius: 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(14px); }
  .subnav.side button { text-align: left; padding: 11px 14px; border-radius: 12px; font-size: 14px; border-color: transparent; background: none; }
  .subnav.side button:hover { background: rgba(255,255,255,.08); }
  .subnav.side button[aria-current="true"] { background: var(--grad); }
  .hub2 > #xv0 { min-width: 0; }
  .hub2:has(.chatbox) { height: 100%; } .hub2:has(.chatbox) > #xv0, .hub2:has(.chatbox) #xv { height: 100%; } .hub2 .chatbox { height: 100%; min-height: 0; grid-template-rows: auto minmax(0, 1fr) auto auto; gap: 8px; } #view:has(.hub2 .chatbox) { padding-bottom: 14px; } .hub2 .chatbox > label.muted { line-height: 1; }
  .cs-new { border: 1.5px solid rgba(251,191,36,.55); background: linear-gradient(135deg, rgba(251,191,36,.14), rgba(244,114,182,.12)); }
  @media (max-width: 900px) {
    .hub2 { grid-template-columns: 1fr; gap: 12px; } .hub2:has(.chatbox) { height: auto; } .hub2 .chatbox { height: calc(100dvh - 150px); min-height: 360px; grid-template-rows: auto minmax(90px, 1fr) auto; gap: 6px; } .hub2 .chatbox .muted[style*="12.5px"] { display: none; } .hub2 .chatbox .page-h { font-size: 22px !important; margin: 0; } .hub2 .chatbox #chS { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-top: 6px !important; } .hub2 .chatbox #chS .wchip { flex: none; } .hub2 .chatbox .row { gap: 6px; } .hub2 #xv0, .hub2 #xv, .hub2 .chatbox, .hub2 .chatbox > * { min-width: 0; max-width: 100%; } .hub2 .chatbox { grid-template-columns: minmax(0, 1fr); } .hub2 .chatbox .composer { grid-template-columns: auto minmax(0,1fr) auto; } .hub2 .chatbox #chT::placeholder { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .subnav.side { position: static; flex-direction: row; overflow-x: auto; scrollbar-width: none; padding: 6px; margin-right: 40px; } .subnav.side button { flex: none; padding: 8px 13px; font-size: 13px; }
  }
  @media (max-width: 720px) {
    .hp { padding: 18px 14px 14px; border-radius: 22px; } .home2 .hp-title { font-size: 21px; }
    .navcap { overflow-x: auto; flex-wrap: nowrap; scrollbar-width: none; -webkit-overflow-scrolling: touch; } .navcap::-webkit-scrollbar { display: none; } .navcap button { flex: none; }
    .st-item { grid-template-columns: auto 1fr; } .st-item .st-e { display: none; } .st-item .btn { grid-column: 1 / -1; justify-self: start; }
    .unit-head { flex-direction: column; align-items: stretch !important; gap: 12px; }
    .page-h { font-size: 26px !important; }
    .subnav { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-left: -4px; margin-right: 40px; } /* keep the last tab out from under the ✕ */ .subnav::-webkit-scrollbar { display: none; } .subnav button { flex: none; }
    .robot-host.floating .robot-bubble { display: none; }
    .rail .today-tile { grid-column: 1 / -1; }
  }
  `; document.head.appendChild(css);
  /* phone: chat composer sits at the bottom of the screen, no empty gap */
  const fitChat = () => { const c = document.querySelector(".hub2 .chatbox"), v = document.getElementById("view"); if (!c || !v) return; const vb = v.getBoundingClientRect().bottom - parseFloat(getComputedStyle(v).paddingBottom || 0), top = c.getBoundingClientRect().top; const h = Math.max(innerWidth > 900 ? 420 : 340, Math.floor(vb - top)); c.style.setProperty("height", h + "px", "important"); c.style.setProperty("min-height", "0", "important"); c.dataset.fit = "1"; };
  let fitQ = 0; const fitSoon = () => { if (fitQ) return; fitQ = requestAnimationFrame(() => { fitQ = 0; fitChat(); }); };
  addEventListener("hashchange", () => setTimeout(fitChat, 60)); addEventListener("resize", fitSoon); setTimeout(fitChat, 400);
  { const v = document.getElementById("view"); if (v) new MutationObserver(() => { const c = document.querySelector(".hub2 .chatbox"); if (c && !c.dataset.fit) fitSoon(); }).observe(v, { childList: true, subtree: true }); }
  /* phone: keep the open practice section's chip in view */
  addEventListener("hashchange", () => setTimeout(() => { const n = document.querySelector(".subnav.side"), b = n && n.querySelector('[aria-current="true"]'); if (n && b && n.scrollWidth > n.clientWidth) n.scrollLeft = b.offsetLeft - (n.clientWidth - b.offsetWidth) / 2; }, 30));
  if (!location.hash || location.hash === "#home" || /^#(start|hear|cases|fun|films)/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
