/* parent.js — roadmap step 10: «Батьківський режим». A 4-digit PIN closes Settings (and with it: name, level, delete
   account, data transfer) so a child can't change them; parents get a weekly report (#cando~week).
   PIN is kept on this device only (localStorage "lana-pin", hashed). It's a family lock, not bank-level security. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const KEY = "lana-pin";
  const hash = s => { let h = 5381; for (const c of "lailish:" + s) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const set = v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch (e) {} };
  let unlockedUntil = 0;
  const pad = (host, title, sub, onOk) => {
    host.innerHTML = `<div class="pm-gate"><div class="pm-lock">🔒</div><h1 class="page-h">${title}</h1><p>${sub}</p>
      <form id="pmF"><input id="pmI" inputmode="numeric" autocomplete="off" maxlength="4" pattern="[0-9]{4}" aria-label="PIN" placeholder="••••"><button>OK</button></form><p class="pm-err" id="pmE" aria-live="polite"></p>
      <button class="pm-back" data-go="home">‹ На головну</button></div>`;
    const I = $("#pmI", host); I.focus();
    $("#pmF", host).onsubmit = e => { e.preventDefault(); const v = I.value.trim(); if (!/^\d{4}$/.test(v)) { $("#pmE", host).textContent = "Потрібно 4 цифри"; return; } onOk(v, msg => { $("#pmE", host).textContent = msg; I.value = ""; I.focus(); }); };
    $("[data-go]", host).onclick = () => A.go("home");
  };

  const prevSet = EXTRA.settings;
  if (prevSet) EXTRA.settings = (host, arg) => {
    if (get() && Date.now() > unlockedUntil) return pad(host, "Батьківський режим", "Налаштування закриті PIN-кодом. Введи 4 цифри.", (v, err) => { if (hash(v) === get()) { unlockedUntil = Date.now() + 10 * 60 * 1000; EXTRA.settings(host, arg); } else err("Неправильний PIN"); });
    prevSet(host, arg);
    try {
      const on = !!get(), box = document.createElement("div"); box.className = "pm-card";
      box.innerHTML = `<b>👪 Батьківський режим ${on ? "<span class='pm-on'>увімкнено</span>" : ""}</b><span>PIN-код закриває налаштування (ім'я, рівень, видалення акаунта), щоб дитина випадково нічого не змінила. Звіт за тиждень показує, як іде навчання.</span>
        <div>${on ? `<button data-pm="off">Вимкнути</button><button data-pm="new">Змінити PIN</button>` : `<button data-pm="new">Увімкнути з PIN</button>`}<button data-pm="report">📊 Звіт за тиждень</button></div>`;
      (host.querySelector(".st-wrap, .settings, .ac-wrap") || host.firstElementChild || host).appendChild(box);
      box.onclick = e => { const b = e.target.closest("[data-pm]"); if (!b) return; const k = b.dataset.pm;
        if (k === "report") return A.go("cando~week");
        if (k === "off") { set(null); A.toast && A.toast("Батьківський режим вимкнено"); return EXTRA.settings(host, arg); }
        let first = null;
        pad(host, "Новий PIN", "Придумай 4 цифри, яких дитина не знає.", function step(v, err) {
          if (!first) { first = v; $(".page-h", host).textContent = "Повтори PIN"; $("#pmI", host).value = ""; $("#pmE", host).textContent = ""; return; }
          if (v !== first) { first = null; $(".page-h", host).textContent = "Новий PIN"; return err("PIN не збігся, спробуй ще раз"); }
          set(hash(v)); unlockedUntil = Date.now() + 10 * 60 * 1000; A.toast && A.toast("🔒 Батьківський режим увімкнено"); EXTRA.settings(host, arg);
        });
      };
    } catch (e) {}
  };
  A.PARENT = { on: () => !!get() };
  try {
    const HP = A.HELP; if (HP && !HP.news.some(n => /Батьківський режим/.test(n[1]))) {
      const line = ["12 грудня", "👪 Нове: «Батьківський режим» у Налаштуваннях. PIN-код закриває налаштування від дітей, а «Звіт за тиждень» показує, як іде навчання."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const pv = HP.sections.find(x => x[0] === "privacy"); const q = ["Як увімкнути батьківський режим?", "Налаштування → «👪 Батьківський режим» → «Увімкнути з PIN». Введи 4 цифри двічі. Після цього Налаштування відкриваються лише з PIN (на 10 хвилин). Якщо PIN забули, його можна скинути, очистивши дані сайту в браузері (прогрес у хмарі акаунта залишиться)."];
      if (pv) pv[3].push(q); else { const fs = HP.sections.find(x => x[0] === "first"); fs && fs[3].push(q); }
    }
  } catch (e) {}
  const css = document.createElement("style"); css.textContent = `
  .pm-gate { max-width: 420px; margin: 30px auto; text-align: center; display: flex; flex-direction: column; gap: 10px; align-items: center; } .pm-lock { font-size: 48px; }
  .pm-gate form { display: flex; gap: 8px; } .pm-gate input { width: 150px; text-align: center; font: 800 28px inherit; letter-spacing: 10px; border: 0; border-radius: 16px; padding: 10px; } .pm-gate form button, .pm-back { border: 0; border-radius: 16px; padding: 0 18px; min-height: 52px; font: 800 16px inherit; cursor: pointer; background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; } .pm-back { background: rgba(255,255,255,.85); color: #1d1410; min-height: 44px; }
  .pm-err { color: #fecaca; font-weight: 700; min-height: 20px; margin: 0; }
  .pm-card { display: flex; flex-direction: column; gap: 6px; background: rgba(255,255,255,.92); color: #1d1410; border-radius: 18px; padding: 14px 16px; margin-top: 14px; } .pm-card span { font-size: 14px; color: #44403c; } .pm-card div { display: flex; gap: 8px; flex-wrap: wrap; } .pm-card button { border: 0; border-radius: 99px; padding: 10px 16px; min-height: 44px; font: 700 14px inherit; cursor: pointer; background: #fff1e6; color: #c2410c; } .pm-on { background: #16a34a; color: #fff; border-radius: 99px; padding: 2px 8px; font-size: 12px; }`;
  document.head.appendChild(css);
})();
