/* wordhub.js — «Слова й фрази»: one clear menu for everything about words (Lana 12-17: the word pages were a confusing row of chips).
   Route #wordhub, first item of the vocab hub. Sections: remember now → learn new → mine → reference. Glass cards in the lesson-street style. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const esc = A.esc, S = () => A.S;
  const n = f => { try { return f(); } catch (e) { return 0; } };
  const plural = (k, a, b, c) => (A.plural ? A.plural(k, a, b, c) : c);
  function page(host) {
    const W = Object.values(S().words || {}), due = n(() => A.dueWords().length), weak = W.filter(w => w.weak).length, known = Object.keys(S().known || {}).length;
    const bank = n(() => (A.BANK.BANK || []).length) || 10000, mine = W.filter(w => !w.auto).length;
    const card = (go, ic, col, t, d, badge) => `<button class="wh-c" data-go="${go}" style="--c:${col}"><i>${ic}</i><span><b>${t}</b><small>${d}</small></span>${badge ? `<em>${badge}</em>` : ""}</button>`;
    host.innerHTML = `<div class="wh">
      <div class="wh-head"><h1>Слова й фрази</h1><p>Усе про слова в одному місці. Почни з того, що пора пригадати.</p></div>
      <div class="wh-stats"><div><b>${mine}</b><span>мої слова</span></div><div><b>${due}</b><span>пора пригадати</span></div><div><b>${known}</b><span>уже знаю</span></div><div><b>${weak}</b><span>підтягнути</span></div></div>
      <button class="wh-hero" data-go="review"><span class="wh-mas">${A.MASCOT ? A.MASCOT.svg("robot") : ""}</span><span><small>Зараз найкорисніше</small><b>${due ? `Пригадай ${due} ${plural(due, "слово", "слова", "слів")}` : "Розминка зі словами"}</b><span>Слова в реченнях і ситуаціях, без зубріння</span></span><i>→</i></button>
      <h2 class="wh-h">Вчити нове</h2>
      <div class="wh-g">${card("daily", "☀️", "#facc15", "Слова дня", "Кілька нових слів щодня під твій рівень")}${card("phrases", "🧩", "#5eead4", "Фрази цілком", "Живі фрази й сленг, як справді говорять")}${card("bank", "📚", "#a78bfa", "Банк слів", `${bank.toLocaleString("uk-UA")} слів за рівнями й темами`)}${card("notes", "📝", "#fb923c", "З дошки й курсу", "Слова з твоїх уроків з тічером")}</div>
      <h2 class="wh-h">Моє</h2>
      <div class="wh-g">${card("words", "⭐", "#f472b6", "Слова на вивчення", "Усі слова, які ти вирішила вчити", mine || "")}${card("weak", "🎯", "#fb7185", "Підтягнути", "Слова, де були помилки", weak || "")}${card("notebook", "✍️", "#7dd3fc", "Мій зошит", "Твої нотатки й речення")}${card("cards", "🃏", "#4ade80", "Картки", "Швидко перегорнути слова")}</div>
      <h2 class="wh-h">Довідники</h2>
      <div class="wh-g">${card("verbs", "🔁", "#60a5fa", "Неправильні дієслова", "go – went – gone і всі інші")}${card("recent", "🕘", "#c4b5fd", "Слова з останніх уроків", "Що було на останніх заняттях")}</div></div>`;
  }
  A.EXTRA.wordhub = host => page(host);
  if (location.hash === "#wordhub") setTimeout(() => { try { if ((A.route() || {}).view !== "wordhub") { history.replaceState(null, "", "#"); A.go("wordhub"); } } catch (e) {} }, 0); // opened by link before this file loaded
  try { const V = A.HUBS && A.HUBS.vocab; if (V && !V.some(x => x[0] === "wordhub")) V.unshift(["wordhub", "🗂 Усе про слова"]); } catch (e) {}
  const css = document.createElement("style"); css.id = "wordhubCss"; css.textContent = `
  .wh { max-width: 820px; color: #fff; display: flex; flex-direction: column; gap: 14px; padding-bottom: 24px; }
  .wh-head h1 { font-size: 28px; font-weight: 500; margin: 0; } .wh-head p { margin: 4px 0 0; color: rgba(255,255,255,.65); font-size: 14px; }
  .wh-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
  .wh-stats div { padding: 10px 6px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); text-align: center; display: flex; flex-direction: column; }
  .wh-stats b { font-family: var(--f-head, inherit); font-size: 22px; font-weight: 600; } .wh-stats span { font-size: 11px; color: rgba(255,255,255,.6); line-height: 1.2; }
  .wh-hero { display: flex; align-items: center; gap: 12px; padding: 12px 16px 12px 8px; border-radius: 26px; border: 1px solid rgba(125,211,252,.4); cursor: pointer; color: #fff; font: inherit; text-align: left;
    background: linear-gradient(135deg, rgba(167,139,250,.3), rgba(94,234,212,.16)); box-shadow: 0 0 26px rgba(125,211,252,.18); }
  .wh-mas { flex: none; width: 74px; height: 74px; } .wh-mas svg { width: 100%; height: 100%; }
  .wh-hero > span:nth-child(2) { flex: 1; display: flex; flex-direction: column; gap: 2px; } .wh-hero small { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #7dd3fc; }
  .wh-hero b { font-family: var(--f-head, inherit); font-size: 19px; font-weight: 600; } .wh-hero span span { font-size: 13px; color: rgba(255,255,255,.7); }
  .wh-hero > i { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 800; color: #17142b; background: linear-gradient(135deg, #a78bfa, #7dd3fc 55%, #5eead4); }
  .wh-h { font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.55); margin: 6px 0 -4px; }
  .wh-g { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  @media (min-width: 900px) { .wh-g { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  .wh-c { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 14px; border-radius: 22px; cursor: pointer; text-align: left; color: #fff; font: inherit;
    background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, rgba(255,255,255,.04)), rgba(255,255,255,.03)); border: 1px solid color-mix(in srgb, var(--c) 35%, rgba(255,255,255,.08)); backdrop-filter: blur(12px); transition: transform .12s; }
  .wh-c:active { transform: scale(.97); }
  .wh-c > i { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; font-style: normal; font-size: 21px; background: color-mix(in srgb, var(--c) 22%, transparent); box-shadow: 0 0 16px color-mix(in srgb, var(--c) 25%, transparent); }
  .wh-c span { display: flex; flex-direction: column; gap: 2px; } .wh-c b { font-size: 15px; line-height: 1.2; } .wh-c small { font-size: 12px; color: rgba(255,255,255,.62); line-height: 1.3; }
  .wh-c em { position: absolute; top: 12px; right: 12px; min-width: 24px; height: 24px; padding: 0 7px; border-radius: 99px; display: grid; place-items: center; font-style: normal; font-size: 12px; font-weight: 800; background: var(--c); color: #17142b; }
  `;
  document.head.appendChild(css);
})();
