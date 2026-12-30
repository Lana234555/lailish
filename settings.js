/* settings.js — own "Налаштування" page (#settings), the "Мій профіль" tile at the bottom of the rail (account / settings / sign out),
   and the sign-out screen (progress stays saved, "Увійти" brings it back). */
(() => {
  const A = window.APP; if (!A) return; const { esc, EXTRA, persist, toast } = A;
  const $ = (s, r = document) => r.querySelector(s);
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const name = () => ((A.S.profile || {}).name || (localStorage.getItem("lana-owner") === "1" ? "Лана" : ""));
  const seg = (key, cur, opts) => `<div class="ac-seg" data-seg="${key}">${opts.map(([k, t]) => `<button data-v="${k}" class="${cur === k ? "on" : ""}">${t}</button>`).join("")}</div>`;

  EXTRA.settings = host => {
    const S = A.S, prof = S.profile = S.profile || {}, q = (() => { try { return JSON.parse(get("lana-q")) || {}; } catch (e) { return {}; } })();
    const mode = A.City && A.City.getMode ? A.City.getMode() : "auto", say = get("lana-autosay") !== "0";
    host.innerHTML = `<div class="unit-head"><div><span class="badge">усе під контролем</span><h1 class="page-h" style="margin-top:12px">Налаштування</h1><p class="lead" style="max-width:60ch">Профіль, місто, звук і допомога. Усе зберігається саме.</p></div></div>
    <div class="st-wrap">
      <section class="ac-card"><h3>👤 Профіль</h3>
        <div class="ac-set"><span>Ім'я<small>Так тебе вітатиме додаток.</small></span><input class="st-in" id="stName" maxlength="24" value="${esc(prof.name || (localStorage.getItem("lana-owner") === "1" ? "Лана" : ""))}"></div>
        <div class="ac-set"><span>Мета на день<small>Скільки слів повторювати щодня.</small></span><input class="st-in st-num" id="stGoal" type="number" min="5" max="200" value="${S.goal}"></div>
        <div class="ac-set"><span>Мій рівень<small>Зараз ${esc(A.gLevel ? A.gLevel() : "A1")}. Змінюється тільки тут, після тесту рівня (з твоїм «Так») або коли ти пройдеш 80% уроків рівня з тестом від 70%.</small></span><button class="btn ghost small" data-go="placement">🧭 Тест рівня</button></div>
        <div class="ac-set st-lv"><span>Обрати рівень самій<small>Натисни рівень і підтвердь.</small></span><div class="st-lvrow" id="stLv">${["A1", "A2", "B1", "B2", "C1", "C2"].map(l => `<button class="lvt lvc-${l} ${l === (A.gLevel ? A.gLevel() : "A1") ? "on" : ""}" data-lv="${l}">${l}</button>`).join("")}</div></div>
        <div id="stLvAsk" class="st-lvask" hidden></div>
        <div class="row" style="gap:8px;margin-top:6px"><button class="btn accent small" data-go="account">Мій акаунт: зірки, монети, медалі ›</button></div></section>
      <section class="ac-card"><h3>🏙️ Місто</h3>
        <div class="ac-set"><span>Якість міста<small>«Авто» саме полегшує місто на слабкому телефоні.</small></span>${seg("q", q.mode || "auto", [["auto", "Авто"], ["high", "Висока"], ["low", "Економна"]])}</div>
        <div class="ac-set"><span>День і ніч<small>За твоїм годинником або завжди однаково.</small></span>${seg("mode", mode, [["auto", "Як надворі"], ["day", "День"], ["night", "Ніч"]])}</div></section>
      <section class="ac-card"><h3>🔊 Звук</h3>
        <div class="ac-set"><span>Увесь звук<small>Один вимикач для всього: голос персонажа, його коментарі, озвучка слів, місто й музика.</small></span>${seg("mute", window.isMuted && window.isMuted() ? "off" : "on", [["on", "🔊 Увімк."], ["off", "🔇 Вимк."]])}</div>
        <div class="ac-set"><span>Автовимова слів<small>Слово звучить саме, коли з'являється в повторенні.</small></span>${seg("say", say ? "on" : "off", [["on", "Увімк."], ["off", "Вимк."]])}</div>
        <div class="ac-set"><span>Ігрові звуки<small>Кнопки, правильно чи помилка, монети, зірки, заставка.</small></span>${seg("sfx", window.LailishSFX && LailishSFX.on() ? "on" : "off", [["on", "Увімк."], ["off", "Вимк."]])}</div>
        <div class="ac-set" id="stSfx"><span>Набір звуків<small>Натисни, щоб почути й обрати.</small></span>${seg("sfxp", window.LailishSFX ? LailishSFX.pack() : "crystal", [["crystal", "Кристали"], ["arcade", "Неон-аркада"], ["piano", "Піаніно"]])}</div>
        <div class="ac-set"><span>Голоси в беззвучному режимі<small>Зазвичай Lailish грає разом із твоєю музикою і не зупиняє її. «Завжди» = герої говорять навіть при вимкненому звуку на iPhone, але тоді твоя музика ставиться на паузу.</small></span>${seg("vsil", get("lana-vsilent") === "1" ? "on" : "off", [["off", "Не зупиняти музику"], ["on", "Завжди"]])}</div>
        <div class="ac-set"><span>Клавіатура Lailish для імені<small>Англійська клавіатура Lailish відкривається тільки в полі для імені. Усюди інде звичайна клавіатура телефона.</small></span>${seg("enkb", get("lana-enkb") === "sys" ? "sys" : "own", [["own", "Lailish"], ["sys", "Телефона"]])}</div>
        <div class="ac-set"><span>Звуки міста й музика<small>Окремо: шум міста і 7 мелодій.</small></span><button class="btn ghost small" id="stSnd">🎵 Відкрити звук</button></div></section>
      <section class="ac-card"><h3>📖 Допомога</h3>
        <div class="ac-set"><span>Довідковий центр<small>Як грати, значки, монети, повторення, що нового.</small></span><button class="btn accent small" data-go="help">Відкрити</button></div>
        <div class="ac-set"><span>Екскурсія по додатку<small>Коротко покаже, що де.</small></span><button class="btn ghost small" id="stTour2">▶ Показати</button></div></section>
      <section class="ac-card" id="stSync"><h3>☁️ Синхронізація</h3>
        <div class="ac-set"><span id="stSyncTx">Перевіряю…<small></small></span><button class="btn accent small" id="stSyncNow">🔄 Синхронізувати зараз</button></div>
        <div class="ac-set" id="stSyncOutRow" hidden><span><small>Вийти з акаунта на цьому пристрої. Прогрес лишиться в базі.</small></span><button class="btn ghost small" id="stSyncOut">Вийти з акаунта</button></div></section>
      <section class="ac-card"><h3>📦 Перенести прогрес</h3>
        <div class="ac-set"><span>Забрати прогрес звідси<small>Слова, уроки, зірки, монети, персонаж і налаштування в одному коді. Скопіюй його й встав у іншій версії додатка (наприклад, на твоєму сайті).</small></span><button class="btn ghost small" id="stExp">📤 Отримати код</button></div>
        <div class="ac-set"><span>Вставити прогрес сюди<small>Встав код з іншої версії. Поточний прогрес на цьому пристрої заміниться.</small></span><button class="btn ghost small" id="stImp">📥 Вставити код</button></div>
        <div id="stXfer"></div></section>
      <section class="ac-card"><h3>🚪 Вихід і акаунт</h3>
        <div class="ac-set"><span>Вийти з акаунта<small>Прогрес збережеться. Увійти можна будь-коли однією кнопкою.</small></span><button class="btn ghost small st-out" id="stOut">Вийти</button></div>
        <div class="ac-set"><span>Видалити акаунт<small>Стирає весь прогрес, слова, зірки й монети назавжди. Скасувати не можна.</small></span><button class="btn ghost small st-out" data-del-acc>🗑 Видалити</button></div></section>
    </div>`;
    const syncTx = () => { const el = $("#stSyncTx", host); if (!el || !A.SYNC) return; const i = A.SYNC.info(), u = i.user;
      el.innerHTML = i.mode === "cloud" ? `✅ Синхронізація увімкнена<small>${u ? "Акаунт: " + esc(u.email || u.name) + ". " : ""}Прогрес зберігається в базі, тож комп'ютер і телефон бачать одне й те саме. Остання синхронізація: ${esc(i.when)}.</small>`
        : i.mode === "off" ? `Підключаюсь…<small>Зачекай кілька секунд.</small>`
        : i.mode === "signin" ? `📱 Прогрес поки лише в цьому браузері<small>Увійди поштою й паролем: прогрес з цього браузера сам завантажиться в базу, і далі буде на всіх пристроях, де ти увійдеш.</small>`
        : `📱 Прогрес лише на цьому пристрої<small>${i.mode === "site" ? "У цій копії вхід ще не налаштований. Скористайся «Перенести прогрес» нижче." : "Увійди в Claude під своїм акаунтом (на телефоні теж), і прогрес почне синхронізуватися сам."}</small>`;
      const b = $("#stSyncNow", host); if (b) { b.hidden = i.mode !== "cloud" && i.mode !== "signin"; b.textContent = i.mode === "signin" ? "Увійти" : "🔄 Синхронізувати зараз"; }
      const o = $("#stSyncOutRow", host); if (o) o.hidden = !(i.mode === "cloud" && u); };
    syncTx(); const onSync = () => { if (!host.isConnected) { document.removeEventListener("lailish-sync", onSync); return; } syncTx(); }; document.addEventListener("lailish-sync", onSync);
    { const b = $("#stSyncNow", host); if (b) b.onclick = async () => { if (A.SYNC.mode() === "signin") { A.SYNC.signIn(); return; } b.disabled = true; await A.SYNC.now(); b.disabled = false; syncTx(); toast("Синхронізовано ✓"); }; }
    { const o = $("#stSyncOut", host); if (o) o.onclick = async () => { await A.SYNC.signOut(); syncTx(); toast("Ти вийшла з акаунта. Прогрес лишився в базі"); }; }
    { const row = $("#stLv", host), ask = $("#stLvAsk", host); if (row) row.onclick = e => { const b = e.target.closest("[data-lv]"); if (!b) return; const to = b.dataset.lv, cur = A.gLevel ? A.gLevel() : "A1";
        if (to === cur) { ask.hidden = false; ask.innerHTML = `Твій рівень і так ${cur} ✓`; return; }
        ask.hidden = false; ask.innerHTML = `Зробити <b>${to}</b> твоїм рівнем замість ${cur}? <button class="btn accent small" id="stLvY">✓ Так</button> <button class="btn ghost small" id="stLvN">Ні</button>`;
        $("#stLvN", ask).onclick = () => { ask.hidden = true; };
        $("#stLvY", ask).onclick = () => { put("lana-glevel", JSON.stringify(to)); A.S.placement = { level: to, date: A.today(), manual: 1, detail: [] }; persist(); A.refreshChrome && A.refreshChrome(); EXTRA.settings(host); }; }; }
    const XB = $("#stXfer", host);
    $("#stExp", host).onclick = () => { const ls = {}; try { Object.keys(localStorage).filter(k => /^lana/.test(k) && k !== "lana-english-v1" && k !== "lana-out").forEach(k => { const v = localStorage.getItem(k); if (v && v.length < 200000) ls[k] = v; }); } catch (e) {}
      const code = "LANA1:" + btoa(unescape(encodeURIComponent(JSON.stringify({ S: A.S, ls }))));
      XB.innerHTML = `<textarea class="st-in" id="stCode" readonly style="width:100%;height:110px;margin-top:10px;font:12px monospace">${esc(code)}</textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn accent small" id="stCopy">Скопіювати</button><small class="muted">${Math.round(code.length / 1024)} КБ</small></div>`;
      const ta = $("#stCode", XB); ta.focus(); ta.select();
      $("#stCopy", XB).onclick = async () => { ta.select(); let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { try { ok = document.execCommand("copy"); } catch (e2) {} } toast(ok ? "Код скопійовано" : "Виділи текст і скопіюй вручну"); }; };
    $("#stImp", host).onclick = () => {
      XB.innerHTML = `<textarea class="st-in" id="stIn" placeholder="Встав сюди код, що починається з LANA1:" style="width:100%;height:110px;margin-top:10px;font:12px monospace"></textarea><div class="row" style="gap:8px;margin-top:8px"><button class="btn accent small" id="stLoad">Завантажити прогрес</button></div>`;
      $("#stLoad", XB).onclick = () => { const raw = $("#stIn", XB).value.trim();
        try { if (!raw.startsWith("LANA1:")) throw 0; const o = JSON.parse(decodeURIComponent(escape(atob(raw.slice(6))))); if (!o || !o.S || !o.S.words) throw 0;
          o.S.updatedAt = Date.now(); o.S.epoch = Date.now(); localStorage.setItem("lana-english-v1", JSON.stringify(o.S)); for (const k in (o.ls || {})) if (/^lana/.test(k)) localStorage.setItem(k, o.ls[k]);
          A.persist && (Object.assign(A.S, o.S), A.persist()); toast("Прогрес перенесено! Перезавантажую…"); setTimeout(() => location.reload(), 900);
        } catch (e) { toast("Код не підходить. Скопіюй його ще раз повністю."); } }; };
    $("#stName", host).onchange = e => { prof.name = e.target.value.trim().slice(0, 24); persist(); A.refreshChrome && A.refreshChrome(); toast("Ім'я збережено"); };
    $("#stGoal", host).onchange = e => { S.goal = Math.max(5, Math.min(200, +e.target.value || 15)); persist(); A.refreshChrome && A.refreshChrome(); toast("Мета: " + S.goal + " слів на день"); };
    host.querySelectorAll("[data-seg]").forEach(g => g.onclick = e => {
      const b = e.target.closest("button[data-v]"); if (!b) return; const v = b.dataset.v, k = g.dataset.seg;
      if (k === "q" && A.City && A.City.setQuality) A.City.setQuality(v);
      if (k === "mute" && window.setMuted) { window.setMuted(v === "off"); g.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); toast(v === "off" ? "Увесь звук вимкнено 🔇" : "Звук увімкнено 🔊"); return; }
      if (k === "sfx" && window.LailishSFX) { LailishSFX.on(v === "on"); if (v === "on") LailishSFX.play("ok"); }
      if (k === "sfxp" && window.LailishSFX) { LailishSFX.pack(v); LailishSFX.play("star", v); }
      if (k === "vsil") put("lana-vsilent", v === "on" ? "1" : "0");
      if (k === "enkb") { if (window.LailishKB) LailishKB.set(v === "own"); else put("lana-enkb", v); }
      if (k === "mode" && A.City && A.City.setMode) { A.City.setMode(v); put("lana-citymode", v); }
      if (k === "say" && (get("lana-autosay") !== "0") !== (v === "on")) { const s = $("#icoSound"); if (s) s.click(); else put("lana-autosay", v === "on" ? "1" : "0"); }
      g.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); A.refreshChrome && A.refreshChrome(); if (k !== "say") toast("Збережено: " + b.textContent);
    });
    $("#stSnd", host).onclick = () => { const s = $("#sndIco"); if (s) s.click(); };
    $("#stTour2", host).onclick = () => A.tour && A.tour();
    $("#stOut", host).onclick = signOut;
  };

  /* ---------- sign out / sign in ---------- */
  function signOut() { persist(); put("lana-out", "1"); lock(); }
  function lock() {
    if ($("#outOv")) return; const nm = name(), ov = document.createElement("div"); ov.id = "outOv";
    ov.innerHTML = `<div class="out-card" role="dialog" aria-modal="true" aria-label="Вхід">
      <div class="logo out-logo"><svg viewBox="0 0 26 26" aria-hidden="true" fill="currentColor"><circle cx="7" cy="7" r="4.4"/><circle cx="19" cy="7" r="4.4"/><circle cx="7" cy="19" r="4.4"/><circle cx="19" cy="19" r="4.4"/><rect x="9" y="9" width="8" height="8" rx="1"/></svg><span>Lailish 1.0</span></div>
      <h2>Ти вийшла з акаунта</h2><p>Увесь прогрес, слова, зірки й монети збережені і чекають на тебе.</p>
      <button class="out-me" id="outIn"><span class="acc-ava">${esc(nm[0].toUpperCase())}</span><span><b>${esc(nm)}</b><small>Увійти ›</small></span></button>
      <small class="out-note">Місто живе далі, поки тебе немає 🌆</small></div>`;
    document.body.appendChild(ov); document.documentElement.classList.add("signed-out");
    $("#outIn", ov).onclick = signIn; setTimeout(() => $("#outIn", ov).focus(), 50);
  }
  function signIn() { put("lana-out", null); const ov = $("#outOv"); if (ov) ov.remove(); document.documentElement.classList.remove("signed-out"); A.go("home"); toast(`З поверненням, ${name()}! 👋`); }
  A.signOut = signOut; A.signIn = signIn;
  /* ---------- delete account: wipes everything after typing ВИДАЛИТИ ---------- */
  function deleteAccount() {
    const ov = document.createElement("div"); ov.id = "delOv";
    ov.innerHTML = `<div class="out-card" role="dialog" aria-modal="true" aria-label="Видалити акаунт"><div style="font-size:40px">⚠️</div><h2>Видалити акаунт?</h2>
      <p>Зникне все: прогрес уроків, слова в повторенні, зірки, монети, гардероб, уроки з тічером і налаштування. <b>Повернути це неможливо.</b></p>
      <label style="align-self:stretch;text-align:left;font-size:13px;opacity:.85">Щоб підтвердити, напиши <b>ВИДАЛИТИ</b><input id="delIn" autocomplete="off" class="st-in" style="width:100%;margin-top:6px;box-sizing:border-box"></label>
      <div class="row" style="gap:8px;justify-content:center;margin-top:6px"><button class="btn ghost" id="delNo">Скасувати</button><button class="btn st-out" id="delYes" disabled>🗑 Видалити назавжди</button></div></div>`;
    document.body.appendChild(ov);
    const inp = $("#delIn", ov), yes = $("#delYes", ov); setTimeout(() => inp.focus(), 50);
    inp.oninput = () => { yes.disabled = inp.value.trim().toUpperCase() !== "ВИДАЛИТИ"; };
    $("#delNo", ov).onclick = () => ov.remove(); ov.onclick = e => { if (e.target === ov) ov.remove(); };
    yes.onclick = () => { yes.disabled = true; yes.textContent = "Видаляю…"; A.wipeAll && A.wipeAll(); };
  }
  A.deleteAccount = deleteAccount;
  document.addEventListener("click", e => { if (e.target.closest("[data-del-acc]")) deleteAccount(); });
  if (get("lana-out") === "1") lock();

  /* ---------- "Мій профіль" tile at the bottom of the rail ---------- */
  function tile() {
    const r = $(".rail"); if (!r) return; let t = r.querySelector(".me-tile");
    if (!t) { t = document.createElement("div"); t.className = "tile me-tile"; t.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.act === "out") signOut(); else A.go(b.dataset.to); }; }
    if (r.lastElementChild !== t) r.appendChild(t);
    t.innerHTML = `<div class="cap" style="margin-bottom:10px">Мій профіль</div><div class="me-grid">
      <button data-to="account" title="Мій акаунт" aria-label="Мій акаунт"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg></button><button data-to="settings" title="Налаштування" aria-label="Налаштування"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
      <button data-to="help" title="Довідковий центр" aria-label="Довідковий центр"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/></svg></button><button data-act="out" class="me-out" title="Вийти" aria-label="Вийти з акаунта"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="M10 8l-4 4 4 4M6 12h9"/></svg></button></div>`;
  }
  addEventListener("hashchange", () => setTimeout(tile, 20)); setTimeout(tile, 30);

  const css = document.createElement("style");
  css.textContent = `
  .st-wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; align-items: start; max-width: 1100px; } .st-wrap .ac-card { min-width: 0; } .st-wrap .ac-set > span { flex: 1 1 200px; min-width: 0; }
  .st-wrap .ac-set { flex-wrap: wrap; }
  .st-lvrow { display: flex; flex-wrap: wrap; gap: 6px; } .st-lvrow button { border: 2px solid transparent; cursor: pointer; padding: 5px 12px; border-radius: 999px; font: 700 13px Inter, sans-serif; } .st-lvrow button.on { border-color: #fff; box-shadow: 0 0 0 3px rgba(255,255,255,.25); }
  .st-lvask { padding: 10px 12px; border-radius: 14px; background: rgba(255,255,255,.08); display: flex; flex-wrap: wrap; align-items: center; gap: 8px; } .st-lvask[hidden] { display: none; }
  .st-in { min-width: 0; width: 170px; padding: 9px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: inherit; font: inherit; font-size: 16px; } .st-in.st-num { width: 90px; font-size: 16px; line-height: 1.2; height: auto; letter-spacing: 0; }
  .st-out { border-color: rgba(248,113,113,.5) !important; color: #fecaca !important; }
  .me-tile { padding: 14px 16px; } .me-grid { display: flex; justify-content: space-between; gap: 6px; }
  .me-grid button { width: 42px; height: 42px; flex: 0 0 42px; display: grid; place-items: center; padding: 0; border-radius: 50%; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.08); color: inherit; cursor: pointer; transition: background .2s, transform .2s; }
  .me-grid button:hover { background: rgba(255,255,255,.18); transform: translateY(-1px); } .me-grid svg { width: 20px; height: 20px; }
  .me-grid button[data-to="settings"] { background: var(--grad); color: var(--acc-ink); border-color: transparent; }
  .me-grid .me-out { border-color: rgba(248,113,113,.45); color: #fecaca; }
  #delOv, #outOv { position: fixed; inset: 0; z-index: 600; display: grid; place-items: center; padding: 16px; background: rgba(8,9,20,.35); }
  .out-card { width: min(400px, 100%); padding: 26px 22px 20px; border-radius: 28px; text-align: center; color: #fff; background: rgba(24,24,40,.78); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,.2); box-shadow: 0 40px 80px -30px rgba(0,0,0,.7); display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .out-logo { justify-content: center; } .out-card h2 { margin: 6px 0 0; font-size: 22px; } .out-card p { margin: 0; opacity: .8; line-height: 1.5; }
  .out-me { display: flex; align-items: center; gap: 12px; width: 100%; margin-top: 8px; padding: 12px 14px; border-radius: 18px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.1); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .out-me:hover { background: rgba(255,255,255,.18); } .out-me b { display: block; font-size: 16px; } .out-me small { opacity: .75; } .out-note { opacity: .6; }
  .signed-out .frame { visibility: hidden; }
  @media (max-width: 980px) { .rail .me-tile { grid-column: 1 / -1; } .me-grid { justify-content: space-around; } .me-grid button { width: 48px; height: 48px; flex-basis: 48px; } }
  @media (max-width: 640px) { .st-wrap { grid-template-columns: minmax(0,1fr); } .st-wrap .ac-seg { width: 100%; } }`;
  document.head.appendChild(css);
})();
