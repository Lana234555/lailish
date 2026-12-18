/* account.js — "Мій акаунт": profile, level, progress numbers, daily goal (and what it gives),
   stars → rank, chests and medals, coins → what to spend them on, settings, and plain answers to "how does it work". */
(function () {
  const A = window.APP; if (!A) return;
  const { C, $, esc, today, dayAdd, persist, toast, EXTRA, plural } = A;
  const G = () => { const S = A.S; S.game = S.game || { coins: 0, stars: {}, seen: {}, pos: null, gifts: {} }; S.game.stars = S.game.stars || {}; return S.game; };
  const RANKS = [[0, "🌱 Новачок"], [25, "📗 Учениця"], [75, "🎓 Знавиця"], [150, "🏅 Майстриня"], [300, "👑 Легенда"]];
  const CHEST = 25, CHEST_COINS = 30, GOAL_COINS = 5;
  const totalStars = () => Object.values(G().stars).reduce((a, b) => a + (b || 0), 0);
  const rankOf = s => { let r = RANKS[0], nx = null; for (let i = 0; i < RANKS.length; i++) if (s >= RANKS[i][0]) { r = RANKS[i]; nx = RANKS[i + 1] || null; } return { r, nx }; };
  function streak() { const act = d => { const x = A.S.days[d]; return x && ((x.rev || 0) + (x.added || 0) + (x.test || 0) + (x.ex || 0)) > 0; }; let d = today(), n = 0; if (!act(d)) d = dayAdd(d, -1); while (act(d)) { n++; d = dayAdd(d, -1); } return n; }
  function goalDays() { let n = 0; for (const [d, x] of Object.entries(A.S.days || {})) if ((x.rev || 0) >= A.S.goal) n++; return n; }

  // daily goal reward: +10 coins the first time today's review count reaches the goal
  function checkGoal() { try { const d = A.S.days[today()]; if (!d || d.goalPaid || (d.rev || 0) < A.S.goal) return; d.goalPaid = 1; G().coins += GOAL_COINS; persist(); toast(`🎯 Мету на день виконано! +${GOAL_COINS} 🪙`); } catch (e) {} }
  addEventListener("hashchange", checkGoal); setInterval(checkGoal, 15000);

  const FAQ = [
    ["👋 Як працює перший вхід?", "Коли людина відкриває додаток уперше, з'являється екскурсія з 8 кроків: план на сьогодні, гра в місті, меню, прогрес, повторення й помічник. Останній крок пропонує тест рівня або старт з A1. Екскурсію можна запустити знову кнопкою нижче."],
    ["🧭 Як працює тест рівня?", "Тест починає з 6 легких питань A1. Якщо правильних 5 або більше, переходить до A2, потім B1 і так далі. Де людина набрала менше 5, там і її рівень. Кнопка «🤷 Не знаю» не дає вгадувати, тому рівень чесний. Після тесту план, граматика дня й слова дня підлаштовуються під цей рівень."],
    ["🎯 Що дає мета на день?", `Мета — скільки слів повторити за день (зараз ${"{goal}"}). Виконала: +${GOAL_COINS} 🪙 і день зараховується в серію 🔥. Не виконала: нічого не забирається, але слова для повторення накопичуються на завтра, а серія днів зупиниться, якщо за день не було жодного заняття.`],
    ["★ Що дають зірки?", `Зірки показують якість: 1★ завдання пройдено, 2★ майже без помилок, 3★ ідеально. За кожні ${CHEST} ★ відкривається скриня з ${CHEST_COINS} 🪙. Зірки підвищують звання (Новачок → Учениця → Знавиця → Майстриня → Легенда), а 3★ на всіх завданнях рівня дають медаль рівня.`],
    ["🪙 Навіщо монети?", "Монети даються за кожне завдання, справи, ігри в парку й мету на день. Їх можна витратити: відкрити закритий етап одразу (150 🪙), купити героєві речі (окуляри, навушники, шапку Санти, корону) і грати в парку на бонуси."],
    ["🔒 Що означає замочок?", "Етапи відкриваються по черзі. Щоб відкрити наступний номер, кожне завдання попереднього етапу має отримати хоча б 1 ★. Або натисни на замочок і відкрий етап за монети."],
    ["? Хто такі жителі зі знаком питання?", "Це люди міста: пекар, художниця, робітник… Підійди до них: вони говорять англійською й дають коротке завдання за монети."],
    ["❗ А знак оклику?", "Знак оклику на табличці означає, що на тебе чекає нове: наступний етап, подарунок чи свято в парку."],
    ["🎄 Що є в центральному парку?", "Біля великої ялинки в парку стоїть значок свята. Там 4 ігри: «Збери подарунки», «Лови слова», «Прикрась…» (повторення твоїх слів) і «Розслідування» — коротка історія англійською з підказками. Тема змінюється сама: Миколай, Різдво й Новий рік, День закоханих, Гелловін, День Незалежності, а між святами — зима, весна, літо чи осінь. За кожну гру даються монети."]
  ];

  EXTRA.account = host => {
    checkGoal();
    const S = A.S, g = G(), prof = S.profile = S.profile || {}, name = prof.name || "Лана", lv = A.gLevel ? A.gLevel() : "A1";
    const words = Object.values(S.words || {}), mastered = words.filter(w => w.box >= A.MASTER).length, stars = totalStars(), { r, nx } = rankOf(stars);
    const tasksDone = Object.values(g.stars).filter(x => x >= 1).length, cases = A.FUN ? Object.keys(A.FUN.CS().solved).length : 0;
    const chests = Math.floor(stars / CHEST), opened = g.chests || 0, ready = chests - opened, dd = S.days[today()] || {};
    const medals = C.levels.map(l => { const units = l.units.map(u => u.id); const done = units.length && units.every(id => ((S.units[id] || {}).best || 0) >= 70); return [l.id, done]; });
    const q = (A.City && A.City.quality) ? A.City.quality() : { mode: "auto", q: 0 };
    host.innerHTML = `<div class="ac">
      <section class="ac-card ac-me"><div class="ac-ava">${esc(name[0] || "L")}</div><div class="ac-who"><input id="acName" value="${esc(name)}" aria-label="Ім'я" maxlength="24"><div class="ac-tags"><span class="lvt lvc-${lv}">${lv}</span><span>${r[1]}</span>${S.placement ? `<span class="muted">тест рівня: ${S.placement.level}, ${S.placement.date.split("-").reverse().join(".")}</span>` : `<span class="muted">тест рівня ще не пройдено</span>`}</div></div>
        <div class="ac-btns"><button class="btn ghost" data-go="placement">🧭 Тест рівня</button><button class="btn ghost" id="acTour">▶ Екскурсія</button><button class="btn ghost" data-go="mascot">🎭 Помічник</button></div></section>

      <section class="ac-grid">
        ${[["🪙", g.coins || 0, "монет"], ["★", stars, "зірок"], ["✅", tasksDone, "завдань у місті"], ["🔥", streak(), "днів поспіль"], ["📚", words.length, "слів у списку"], ["🏆", mastered, "слів вивчено"], ["🎯", goalDays(), "днів з метою"], ["🕵️", cases, "справ розкрито"]].map(([i, v, t]) => `<div class="ac-kpi"><i>${i}</i><b>${v}</b><small>${t}</small></div>`).join("")}
      </section>

      <section class="ac-card"><h3>🎯 Мета на день</h3>
        <div class="ac-goal"><div class="ac-ring" style="--p:${Math.min(100, (dd.rev || 0) / S.goal * 100)}"><b>${dd.rev || 0}</b><small>з ${S.goal}</small></div>
        <div><p>Повтори <b>${S.goal}</b> ${plural(S.goal, "слово", "слова", "слів")} за день. ${dd.goalPaid ? "Сьогодні мету виконано ✓" : `Ще ${Math.max(0, S.goal - (dd.rev || 0))} до мети.`}</p>
        <ul class="ac-ul"><li><b>Виконала:</b> +${GOAL_COINS} 🪙 і день іде в серію 🔥.</li><li><b>Не виконала:</b> нічого не забирається. Слова просто чекають на завтра, а серія 🔥 зупиниться, якщо за день не було жодного заняття.</li></ul>
        <label class="muted">Моя мета: <select id="acGoal">${[5, 10, 15, 20, 30, 50].map(n => `<option ${n === S.goal ? "selected" : ""}>${n}</option>`).join("")}</select> слів на день</label>
        <div class="row" style="margin-top:10px"><button class="btn accent" data-go="review">🔁 Повторити слова</button></div></div></div></section>

      <section class="ac-card"><h3>★ Зірки, звання і нагороди</h3>
        <p>Звання: <b>${r[1]}</b>${nx ? ` · до «${nx[1]}» ще ${nx[0] - stars} ★` : " · найвище!"}</p>
        <div class="ac-bar"><i style="width:${nx ? (stars - r[0]) / (nx[0] - r[0]) * 100 : 100}%"></i></div>
        <div class="ac-chest"><span class="ac-ch-ico">${ready > 0 ? "🎁" : "📦"}</span><div><b>${ready > 0 ? `${ready} ${plural(ready, "скриня чекає", "скрині чекають", "скринь чекають")}!` : "Наступна скриня"}</b><small>Кожні ${CHEST} ★ = скриня з ${CHEST_COINS} 🪙. ${ready > 0 ? "" : `Ще ${CHEST - stars % CHEST} ★.`}</small></div>${ready > 0 ? `<button class="btn accent" id="acChest">Відкрити</button>` : ""}</div>
        <div class="ac-medals">${medals.map(([id, ok]) => `<div class="ac-medal ${ok ? "on" : ""} lvc-${id}"><i>${ok ? "🏅" : "○"}</i><b>${id}</b><small>${ok ? "медаль" : "ще в дорозі"}</small></div>`).join("")}</div></section>

      <section class="ac-card"><h3>📊 Аналіз знань</h3><p class="muted" style="margin:0 0 10px;font-size:14px;line-height:1.5">Після кожного завдання я рахую, що в тебе виходить: слова, граматика, слухання, говоріння, письмо. Тут видно, чого забагато, чого замало, і що робити далі. Можна отримати короткий звіт від AI.</p><button class="btn accent small" data-go="analysis">Відкрити аналіз</button> <button class="btn ghost small" data-go="gramrev">Повторення граматики</button></section>
      <section class="ac-card"><h3>🪙 Монети: на що витратити</h3>
        <div class="ac-shop">
          <div><i>🔓</i><b>Відкрити етап одразу</b><small>150 🪙. Натисни на замочок у місті.</small></div>
          <div><i>👕</i><b>Гардероб героя</b><small>Одяг, шапки, окуляри, речі. Приміряй безкоштовно, плати при збереженні. Деякі речі відкриваються зірками ★.</small><button class="btn accent small" id="acWd" style="margin-top:6px">Відкрити гардероб</button></div>
          <div><i>🎄</i><b>Ігри в парку</b><small>Сезонні й святкові ігри в центральному парку дають ще монети.</small></div>
        </div>
        <p class="muted" style="margin-top:8px">Як заробити: кожне завдання в місті (+1 за правильну відповідь, +4 за нову ★), справа дня, мета на день (+${GOAL_COINS}), скрині за зірки (+${CHEST_COINS}), рівень повністю (+100).</p>
        <div class="row"><button class="btn accent" data-go="play">🏙️ До міста</button></div></section>

      <section class="ac-card"><h3>⚙️ Налаштування</h3><p class="muted" style="margin:0 0 10px;font-size:14px">Ім'я, мета, якість міста, день і ніч, звук, довідка, вихід з акаунта.</p><button class="btn accent small" data-go="settings">Відкрити налаштування</button> <button class="btn ghost small" data-go="help">📖 Довідковий центр</button></section>

      <section class="ac-card"><h3>🗑 Видалити акаунт</h3><p class="muted" style="margin:0 0 10px;font-size:14px">Стирає весь прогрес, слова, зірки, монети й налаштування назавжди. Перед видаленням треба буде підтвердити.</p><button class="btn ghost small st-out" data-del-acc>Видалити акаунт</button></section>
      <section class="ac-card"><h3>❓ Як це працює</h3><div class="ac-faq">${FAQ.map(([qq, a]) => `<details><summary>${esc(qq)}</summary><p>${esc(a.replace("{goal}", S.goal))}</p></details>`).join("")}</div></section>
    </div>`;
    { const w = $("#acWd"); if (w) w.onclick = () => A.WARDROBE && A.WARDROBE.open(); }
    $("#acName").onchange = e => { prof.name = e.target.value.trim().slice(0, 24) || "Лана"; persist(); toast("Ім'я збережено"); };
    $("#acGoal").onchange = e => { S.goal = +e.target.value; persist(); A.refreshChrome && A.refreshChrome(); EXTRA.account(host); };
    $("#acTour").onclick = () => A.tour && A.tour();
    const ch = $("#acChest"); if (ch) ch.onclick = () => { g.chests = (g.chests || 0) + 1; g.coins = (g.coins || 0) + CHEST_COINS; persist(); toast(`🎁 Скриня: +${CHEST_COINS} 🪙`); EXTRA.account(host); };
    host.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { if (A.City && A.City.setQuality) A.City.setQuality(b.dataset.q); toast("Якість міста: " + b.textContent); EXTRA.account(host); });
  };

  const css = document.createElement("style"); css.textContent = `
  .ac { display: flex; flex-direction: column; gap: 14px; max-width: 920px; }
  .ac-card { padding: 18px 20px; border-radius: 24px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); } .ac-card h3 { margin: 0 0 10px; font-size: 17px; } .ac-card p { margin: 0 0 8px; line-height: 1.5; }
  .ac-me { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; } .ac-ava { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; font: 700 28px Unbounded, sans-serif; background: linear-gradient(135deg,#facc15,#f472b6,#a78bfa); color: #1b1530; }
  .ac-who { flex: 1; min-width: 200px; } .ac-who input { font: 600 22px Montserrat, sans-serif; background: none; border: 0; border-bottom: 1px dashed rgba(255,255,255,.3); color: inherit; width: 100%; max-width: 280px; padding: 2px 0; }
  .ac-tags { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 6px; font-size: 13px; } .ac-btns { display: flex; gap: 6px; flex-wrap: wrap; }
  .ac-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; } .ac-kpi { padding: 12px 14px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); display: grid; grid-template-columns: auto 1fr; column-gap: 8px; align-items: center; }
  .ac-kpi i { font-style: normal; font-size: 22px; grid-row: span 2; } .ac-kpi b { font-size: 20px; } .ac-kpi small { opacity: .7; font-size: 12px; }
  .ac-goal { display: flex; gap: 18px; align-items: flex-start; flex-wrap: wrap; } .ac-ring { width: 110px; height: 110px; border-radius: 50%; display: grid; place-items: center; align-content: center; background: conic-gradient(#5eead4 calc(var(--p) * 1%), rgba(255,255,255,.1) 0); position: relative; flex: none; }
  .ac-ring::before { content: ""; position: absolute; inset: 10px; border-radius: 50%; background: #17162a; } .ac-ring b, .ac-ring small { position: relative; } .ac-ring b { font-size: 26px; } .ac-ring small { opacity: .7; font-size: 12px; }
  .ac-goal > div:last-child { flex: 1; min-width: 220px; } .ac-ul { margin: 0 0 10px; padding-left: 18px; line-height: 1.55; font-size: 14px; } .ac-goal select { background: rgba(255,255,255,.08); color: inherit; border: 1px solid rgba(255,255,255,.2); border-radius: 8px; padding: 3px 6px; font: inherit; }
  .ac-bar { height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; margin: 4px 0 12px; } .ac-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#f472b6); }
  .ac-chest { display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 16px; background: rgba(250,204,21,.1); border: 1px solid rgba(250,204,21,.3); } .ac-chest > div { flex: 1; display: flex; flex-direction: column; } .ac-chest small { opacity: .75; } .ac-ch-ico { font-size: 34px; }
  .ac-medals { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; margin-top: 12px; } .ac-medal { text-align: center; padding: 8px 4px; border-radius: 14px; background: rgba(255,255,255,.04); opacity: .55; display: flex; flex-direction: column; } .ac-medal.on { opacity: 1; background: var(--li, rgba(255,255,255,.1)); } .ac-medal i { font-style: normal; font-size: 22px; } .ac-medal small { font-size: 11px; opacity: .75; }
  .ac-shop { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px; } .ac-shop div { padding: 12px; border-radius: 16px; background: rgba(255,255,255,.05); display: flex; flex-direction: column; gap: 3px; } .ac-shop i { font-style: normal; font-size: 24px; } .ac-shop small { opacity: .75; line-height: 1.4; }
  .ac-set { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,.08); flex-wrap: wrap; } .ac-set small { display: block; opacity: .65; font-size: 12.5px; }
  .ac-seg { display: flex; border-radius: 999px; overflow: hidden; border: 1px solid rgba(255,255,255,.2); } .ac-seg button { padding: 7px 14px; background: none; border: 0; color: inherit; font: inherit; font-size: 13px; cursor: pointer; } .ac-seg button.on { background: #facc15; color: #1b1530; }
  .ac-faq details { padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,.08); } .ac-faq summary { cursor: pointer; font-weight: 600; } .ac-faq p { margin: 8px 0 0; opacity: .85; font-size: 14px; }
  @media (max-width: 640px) { .ac-medals { grid-template-columns: repeat(3, 1fr); } .ac-card { padding: 14px; } }
  `; document.head.appendChild(css);
  if (/^#account/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0); // the page was opened directly on #account before this file loaded
})();
