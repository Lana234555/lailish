/* privacy.js — roadmap step 13: «Конфіденційність» and «Умови користування» inside Lailish (#privacy, #privacy~terms).
   Lana's rule: private data stays only within the Lailish platform and is never sold or shared. Texts are plain, honest
   and describe how the app really works (device storage + the platform's own storage; AI answers are produced by the
   language model Lailish runs on). Linked from Settings, the Help Center and the account page. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { esc, EXTRA } = A;
  const UPD = "12 грудня 2026";
  const PRIV = [
    ["Коротко", ["Твої дані належать тобі. Lailish зберігає їх лише всередині платформи Lailish: на твоєму пристрої і в захищеному сховищі твого акаунта.", "Ми не продаємо, не здаємо в оренду і не передаємо твої дані рекламодавцям, брокерам даних чи іншим компаніям.", "Ти можеш будь-коли переглянути, перенести або повністю видалити свої дані."]],
    ["Які дані ми зберігаємо", ["Профіль: ім'я, яке ти вписала, мету на день, рівень англійської.", "Навчання: вивчені слова, результати вправ, тестів, сцен, текстів і розмов, серії днів, монетки, зірки, обраний персонаж і одяг.", "Налаштування: звук, якість графіки, режими додатка.", "Повідомлення в чаті та розмовах з героями, щоб ти могла продовжити розмову."]],
    ["Чого ми НЕ збираємо", ["Ми не збираємо геолокацію, контакти, фото з твого пристрою, платіжні дані чи рекламні ідентифікатори.", "Голос: коли ти говориш у мікрофон, мова перетворюється на текст для перевірки. Аудіозаписи Lailish не зберігає.", "Ми не стежимо за тобою на інших сайтах і не вбудовуємо рекламні трекери."]],
    ["Де зберігаються дані", ["На твоєму пристрої (локальне сховище браузера).", "У сховищі твого акаунта на платформі, де працює Lailish, щоб прогрес був однаковий на телефоні й комп'ютері.", "Дані не виходять за межі платформи Lailish, окрім випадків, описаних нижче."]],
    ["Штучний інтелект", ["Деякі функції (чат, розмова з героєм, розбір помилок, нові справи й тексти) створює мовна модель, на якій працює Lailish.", "Для відповіді модель отримує лише текст поточного запиту: твоє повідомлення, рівень і тему. Ми не передаємо їй твою пошту чи інші контактні дані.", "Ці запити не використовуються для реклами."]],
    ["Діти й підлітки", ["Lailish можна користуватися дітям разом з батьками. Для дітей молодших 16 років потрібна згода батьків або опікунів.", "Батьківський режим дозволяє закрити налаштування PIN-кодом і дивитися тижневий звіт."]],
    ["Твої права", ["Переглянути: усі твої дані видно в розділах Акаунт, Аналіз і Мої слова.", "Перенести: Налаштування → «📦 Перенести прогрес» дає код з усіма даними.", "Видалити: Налаштування → «Видалити акаунт» назавжди стирає дані з пристрою і зі сховища акаунта.", "Виправити: ім'я, мету і рівень можна змінити в Налаштуваннях."]],
    ["Безпека", ["Дані передаються захищеним з'єднанням (HTTPS).", "Доступ до сховища акаунта має лише власник акаунта.", "Якщо станеться інцидент з даними, ми повідомимо тебе в додатку якнайшвидше."]],
    ["Зміни і контакти", ["Про зміни в цих правилах ми повідомимо в «Що нового» Довідкового центру.", "Питання щодо даних: пошта для звернень ______ (буде додана перед запуском продажу)."]]
  ];
  const TERMS = [
    ["Що таке Lailish", ["Lailish це освітній застосунок для вивчення англійської від A1 до C2: уроки, слова, сцени, тексти, розмови і гра-місто."]],
    ["Чесне навчання", ["Рівень і прогрес зараховуються тільки за реально виконані завдання.", "Сертифікати Lailish показують вміння в застосунку. Вони не є державним чи міжнародним іспитом (наприклад, IELTS чи Cambridge)."]],
    ["Контент", ["Усі герої, сцени, історії, тексти й картинки створені для Lailish або використовуються за відкритими ліцензіями з зазначенням авторів.", "Ми не використовуємо кадри з фільмів, ігор чи тексти пісень без ліцензії.", "Копіювати й продавати контент Lailish без дозволу заборонено."]],
    ["Поведінка", ["Не використовуй чат і розмови для образ, погроз чи незаконного контенту.", "AI може помилятися. Якщо пояснення здається дивним, перевір його в уроці або спитай тічера."]],
    ["Акаунт", ["Ти відповідаєш за доступ до свого пристрою й акаунта.", "Ти можеш будь-коли припинити користування і видалити акаунт."]],
    ["Оплата", ["Зараз Lailish безкоштовний. Якщо з'являться платні плани, ціни й умови будуть показані заздалегідь, і нічого не спишеться без твоєї згоди."]],
    ["Відповідальність", ["Ми стараємося, щоб Lailish працював стабільно, але не гарантуємо безперервної роботи.", "Ці умови можуть оновлюватися. Про зміни повідомимо в «Що нового»."]]
  ];
  const page = (host, which) => {
    const terms = which === "terms", D = terms ? TERMS : PRIV;
    host.innerHTML = `<div class="pv-wrap"><h1 class="page-h">${terms ? "📄 Умови користування" : "🔒 Конфіденційність"}</h1>
      <p class="pv-upd">Оновлено: ${UPD}</p>
      <div class="pv-tabs"><button data-pv="" aria-pressed="${!terms}">🔒 Конфіденційність</button><button data-pv="terms" aria-pressed="${terms}">📄 Умови</button></div>
      ${terms ? "" : `<div class="pv-promise">🛡️ Головне правило Lailish: твої приватні дані зберігаються тільки в межах платформи Lailish і нікому не продаються й не передаються.</div>`}
      <div class="pv-grid">${D.map(([h, ps]) => `<section class="pv-card"><h2>${esc(h)}</h2><ul>${ps.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>`).join("")}</div>
      <div class="pv-act"><button data-go="settings">⚙️ Налаштування даних</button><button data-go="help">📖 Довідка</button></div></div>`;
    host.querySelectorAll("[data-pv]").forEach(b => b.onclick = () => A.go("privacy" + (b.dataset.pv ? "~" + b.dataset.pv : "")));
    host.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.go(b.dataset.go));
  };
  EXTRA.privacy = (host, arg) => page(host, arg);
  A.PRIVACY = { PRIV, TERMS };

  /* links: Settings page gets a card; Help Center gets a section */
  const prevSet = EXTRA.settings;
  if (prevSet) EXTRA.settings = (host, arg) => {
    prevSet(host, arg);
    try { const box = document.createElement("div"); box.className = "pv-link"; box.innerHTML = `<b>🔒 Дані й конфіденційність</b><span>Твої дані зберігаються тільки в Lailish і нікому не передаються.</span><div><button data-pv="">Конфіденційність</button><button data-pv="terms">Умови</button></div>`;
      (host.querySelector(".st-wrap, .settings, .ac-wrap") || host.firstElementChild || host).appendChild(box);
      box.querySelectorAll("[data-pv]").forEach(b => b.onclick = () => A.go("privacy" + (b.dataset.pv ? "~" + b.dataset.pv : ""))); } catch (e) {}
  };
  try {
    const HP = A.HELP; if (HP && !HP.sections.some(s => s[0] === "privacy")) {
      HP.sections.push(["privacy", "🔒", "Конфіденційність і дані", [
        ["Де зберігаються мої дані?", "Тільки в Lailish: на твоєму пристрої і в сховищі твого акаунта. Ми нікому їх не продаємо і не передаємо."],
        ["Чи записується мій голос?", "Ні. Мова з мікрофона перетворюється на текст для перевірки, аудіо не зберігається."],
        ["Як видалити всі дані?", "Налаштування → «Видалити акаунт». Це стирає дані з пристрою і зі сховища акаунта."],
        ["Хто бачить мої розмови з AI?", "Лише ти. Для відповіді мовна модель отримує тільки текст поточного запиту, без твоїх контактів."]
      ], [["privacy", "🔒 Конфіденційність"], ["privacy~terms", "📄 Умови"]]]);
      const line = ["12 грудня", "🔒 Нові сторінки «Конфіденційність» і «Умови користування». Головне правило: твої дані зберігаються тільки в Lailish і нікому не передаються. Знайти: Налаштування або Довідка."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
    }
  } catch (e) {}

  const css = document.createElement("style"); css.textContent = `
  .pv-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 1000px; } .pv-upd { margin: -6px 0 0; opacity: .8; font-size: 14px; }
  .pv-tabs { display: flex; gap: 8px; flex-wrap: wrap; } .pv-tabs button, .pv-act button, .pv-link button { border: 0; border-radius: 99px; padding: 10px 16px; min-height: 44px; font: 700 14px inherit; cursor: pointer; background: rgba(255,255,255,.9); color: #1d1410; }
  .pv-tabs button[aria-pressed=true] { background: linear-gradient(135deg, #38bdf8, #6366f1); color: #fff; }
  .pv-promise { background: #dcfce7; color: #064e3b; border-radius: 18px; padding: 14px 18px; font-weight: 800; }
  .pv-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; } @media (max-width: 700px) { .pv-grid { grid-template-columns: 1fr; } }
  .pv-card { background: rgba(255,255,255,.95); color: #1d1410; border-radius: 18px; padding: 16px 18px; } .pv-card h2 { font-size: 17px; margin: 0 0 8px; } .pv-card ul { margin: 0; padding-left: 18px; } .pv-card li { margin-bottom: 6px; line-height: 1.45; }
  .pv-act { display: flex; gap: 8px; flex-wrap: wrap; }
  .pv-link { display: flex; flex-direction: column; gap: 6px; background: rgba(255,255,255,.92); color: #1d1410; border-radius: 18px; padding: 14px 16px; margin-top: 14px; } .pv-link div { display: flex; gap: 8px; flex-wrap: wrap; } .pv-link span { font-size: 14px; color: #44403c; }`;
  document.head.appendChild(css);
  if (location.hash.replace(/^#/, "").split("~")[0] === "privacy") A.reroute && A.reroute();
})();
