/* shop.js — "Монети і зірки": balance, what to spend on, how to earn (with real buttons), what opens next by stars */
(() => {
  const A = window.APP; if (!A) return; const { esc, EXTRA } = A;
  const g = () => { const S = A.S; S.game = S.game || { coins: 0, stars: {}, seen: {}, pos: null, gifts: {} }; S.game.stars = S.game.stars || {}; return S.game; };
  const starsN = () => Object.values(g().stars).reduce((a, b) => a + (+b || 0), 0);
  const todayCoins = () => ((A.S.days || {})[A.today()] || {}).coins || 0;
  A.wallet = () => ({ coins: g().coins || 0, stars: Math.max(0, starsN() - (+g().starSpent || 0)), earned: starsN(), today: todayCoins() }); // Lana 12-22: stars spent on live heroes leave the balance
  EXTRA.shop = host => {
    const w = A.wallet();
    const SPEND = [["👕", "Гардероб героя", "Одяг, зачіски, шапки, окуляри, речі. Від 20 до 120 🪙, найкращі речі за зірки.", "Відкрити гардероб", () => A.WARDROBE && A.WARDROBE.open()],
      ["🎭", "Персонажі-помічники", "11 персонажів: безкоштовні, за монети (150–500 🪙) і за зірки (50–240 ★).", "Обрати персонажа", () => A.go("mascot")],
      ["🔓", "Відкрити етап одразу", "150 🪙. Не треба чекати, поки пройдеш попередній етап. Натисни на замочок у місті.", "До міста", () => A.go("play")]];
    const EARN = [["🏠", "Завдання в місті", "+1 🪙 за кожну правильну відповідь і +4 🪙 за кожну нову зірку", () => A.go("play")],
      ["🎯", "Мета на день", "+5 🪙, коли повториш потрібну кількість слів", () => A.go("review")],
      ["🎁", "Скриня за зірки", "кожні 25 ★ = +40 🪙 (забрати в «Акаунті»)", () => A.go("account")],
      ["🎄", "Ігри в центральному парку", "до 12 🪙 за гру, тема змінюється зі святами", () => A.PARK ? A.PARK.play("hunt") : A.go("play")],
      ["❓", "Жителі міста зі знаком «?»", "до 20 🪙 за 5 питань", () => A.go("play")],
      ["🏆", "Весь рівень пройдено", "+100 🪙 за кожен рівень A1–C2", () => A.go("levels")]];
    const NEXT = [["Смокінг", 60], ["Професор Ух", 50], ["Зіркові окуляри", 40], ["Капелюх чарівника", 100], ["Софі-художниця", 120], ["Скафандр", 150], ["Дракончик Дінкі", 240], ["Костюм супергероя", 300]].sort((a, b) => a[1] - b[1]);
    host.innerHTML = `<div class="unit-head"><div><span class="badge">твої бали</span><h1 class="page-h" style="margin-top:12px">Монети і зірки</h1><p class="muted" style="margin:6px 0 0;max-width:64ch"><b>🪙 Монети</b> ти отримуєш за кожне завдання і витрачаєш на речі. <b>★ Зірки</b> показують якість (1–3 за завдання). Вони не витрачаються, а відкривають особливі речі й персонажів.</p></div></div>
      <div class="sh-bal"><div><i>🪙</i><b>${w.coins}</b><small>монет є зараз</small></div><div><i>➕</i><b>${w.today}</b><small>монет отримано сьогодні</small></div><div><i>★</i><b>${w.stars}</b><small>зірок усього</small></div></div>
      <h2 class="sh-h">На що витратити</h2><div class="sh-grid">${SPEND.map((x, i) => `<div class="sh-card"><i>${x[0]}</i><b>${x[1]}</b><small>${x[2]}</small><button class="btn accent small" data-sp="${i}">${x[3]}</button></div>`).join("")}</div>
      <h2 class="sh-h">Як заробити монети</h2><div class="sh-list">${EARN.map((x, i) => `<button data-er="${i}"><i>${x[0]}</i><span><b>${x[1]}</b><small>${x[2]}</small></span><em>›</em></button>`).join("")}</div>
      <h2 class="sh-h">Що відкриють зірки</h2><div class="sh-next">${NEXT.map(([t, n]) => `<div class="${w.stars >= n ? "ok" : ""}"><span>${w.stars >= n ? "✓" : "🔒"} ${esc(t)}</span><span class="sh-bar"><i style="width:${Math.min(100, w.stars / n * 100)}%"></i></span><small>${Math.min(w.stars, n)}/${n} ★</small></div>`).join("")}</div>`;
    host.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => SPEND[+b.dataset.sp][4]());
    host.querySelectorAll("[data-er]").forEach(b => b.onclick = () => EARN[+b.dataset.er][3]());
  };
  const css = document.createElement("style"); css.textContent = `
  .sh-bal { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 18px 0 6px; } .sh-bal div { display: flex; flex-direction: column; gap: 2px; padding: 14px; border-radius: 18px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); }
  .sh-bal i { font-style: normal; font-size: 20px; color: #fde68a; } .sh-bal b { font-size: 28px; font-weight: 600; } .sh-bal small { font-size: 12px; opacity: .75; }
  .sh-h { font-size: 18px; margin: 22px 0 10px; } .sh-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
  .sh-card { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; padding: 14px; border-radius: 18px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); } .sh-card i { font-style: normal; font-size: 30px; } .sh-card small { opacity: .8; font-size: 13px; flex: 1; }
  .sh-list { display: flex; flex-direction: column; gap: 8px; max-width: 720px; } .sh-list button { display: flex; align-items: center; gap: 12px; text-align: left; padding: 11px 14px; border-radius: 16px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06); color: inherit; font: inherit; cursor: pointer; }
  .sh-list button:hover { background: rgba(255,255,255,.12); } .sh-list i { font-style: normal; font-size: 22px; width: 30px; text-align: center; } .sh-list span { flex: 1; display: flex; flex-direction: column; } .sh-list small { opacity: .75; font-size: 12.5px; } .sh-list em { font-style: normal; opacity: .6; font-size: 20px; }
  .sh-next { display: flex; flex-direction: column; gap: 8px; max-width: 720px; } .sh-next div { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto; gap: 10px; align-items: center; font-size: 14px; } .sh-next div.ok { color: #86efac; }
  .sh-bar { height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } .sh-bar i { display: block; height: 100%; background: linear-gradient(90deg, #f472b6, #fde68a); } .sh-next small { opacity: .75; font-size: 12px; }
  .hp-wallet { display: flex; flex-wrap: nowrap; align-items: center; gap: 10px; width: 100%; max-width: 100%; box-sizing: border-box; min-width: 0; overflow: hidden; margin: 10px 0 4px; padding: 9px 12px; border-radius: 16px; border: 1px solid rgba(253,230,138,.35); background: rgba(253,230,138,.08); color: inherit; font: inherit; cursor: pointer; text-align: left; }
  .hp-wallet .hw-today { font-size: 11.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; background: rgba(74,222,128,.18); color: #86efac; }
  @media (max-width: 420px) { .hp-wallet small { display: none; } }
  .hp-wallet:hover { background: rgba(253,230,138,.16); } .hp-wallet b { color: #fde68a; font-size: 15px; } .hp-wallet span { white-space: nowrap; } .hp-wallet small { opacity: .75; font-size: 12px; } .hp-wallet em { margin-left: auto; font-style: normal; font-weight: 700; font-size: 12.5px; color: #fde68a; white-space: nowrap; }
  @media (max-width: 600px) { .sh-bal b { font-size: 22px; } .sh-bal div { padding: 10px; } .sh-next div { grid-template-columns: 1fr auto; } .sh-next .sh-bar { grid-column: 1 / -1; grid-row: 2; } }
  `; document.head.appendChild(css);
})();
