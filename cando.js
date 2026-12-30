/* cando.js — roadmap steps 07 + 08 + 09.
   07: «Я вмію…» (#cando): CEFR can-do list per level. Every line is ticked ONLY by real work (Lana: progress counts only
       verified completed work): a scene passed ≥70%, a text read / listened with ≥4 of 6 right, a role-play passed ≥70%,
       the level test ≥70%. All lines of a level done → certificate of the level (S.certs[lv] = date).
   08: «Мій тиждень» tab: last 7 days from S.days + one research-based tip (retrieval, spacing, speaking with feedback).
   09: Home gets one big «Продовжити» button that opens the first unfinished step of today's plan. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const LNAME = { A1: "Початковий", A2: "Елементарний", B1: "Середній", B2: "Вище середнього", C1: "Просунутий", C2: "Вільний" };

  /* can-do line per scene (what you can DO after it) */
  const SC_CAN = {
    cafe: "Можу замовити напій у кафе і спитати ціну", meet: "Можу познайомитися: ім'я, звідки я, що люблю", hat: "Можу купити річ у магазині: колір, ціна, «я шукаю…»",
    "a1-school": "Можу описати, що є в кімнаті: There is / There are", "a1-kitchen": "Можу сказати, що хочу на сніданок, і спитати, чи щось є", "a1-station": "Можу купити квиток і спитати час та платформу",
    "a1-pet": "Можу описати тварину чи людину: has got, кольори, розмір", "a1-weather": "Можу розповісти про погоду сьогодні", "a1-family": "Можу представити свою родину", "a1-birthday": "Можу сказати свій вік і дату дня народження",
    song: "Можу розповісти, що я зробила вчора (Past Simple)", web: "Можу порівнювати речі: bigger, better, the best", doctor: "Можу пояснити лікарю, що болить, і зрозуміти пораду",
    "a2-cinema": "Можу запропонувати план і домовитися про зустріч", "a2-airport": "Можу пояснити проблему в аеропорту й описати річ", "a2-gym": "Можу сказати, як часто я щось роблю",
    "a2-museum": "Можу описати, що відбувається на картинці зараз", "a2-way": "Можу спитати дорогу і зрозуміти пояснення", "a2-hotel": "Можу заселитися в готель і спитати про послуги", "a2-concert": "Можу розповісти про свої почуття: excited, nervous, bored",
    "b1-interview": "Можу розповісти про свій досвід на співбесіді", "b1-trip": "Можу розповісти про плани й домовленості на майбутнє", "b1-past": "Можу порівняти, як було раніше і як тепер (used to)",
    "b1-if": "Можу говорити про реальні й уявні ситуації (якщо… то…)", "b1-recipe": "Можу пояснити, як щось робиться (пасив)", "b1-news": "Можу переказати, що сказала інша людина",
    "b1-shopping": "Можу ввічливо поскаржитися й повернути товар", "b1-game": "Можу розповісти, що люблю робити і що вирішила зробити", "b1-who": "Можу уточнювати, про кого чи про що мова (who, which, where)", "b1-doctor": "Можу робити припущення: must, might, can't",
    "b2-regret": "Можу говорити про минулі помилки й уроки з них", "b2-wish": "Можу висловити жаль і бажання змін", "b2-phrasal": "Розумію й вживаю поширені фразові дієслова",
    "b2-hotel": "Можу вирішити проблему в сервісі ввічливо і впевнено", "b2-debate": "Можу аргументувати думку «за» і «проти»", "b2-asked": "Можу переказати питання, які мені ставили",
    "b2-future": "Можу говорити про майбутнє в подробицях", "b2-should": "Можу оцінювати минулі рішення (should have)", "b2-art": "Можу описувати процеси й зміни (пасив у різних часах)", "b2-link": "Можу будувати складні речення з although, despite",
    "c1-pitch": "Можу переконливо презентувати ідею", "c1-cleft": "Можу наголошувати головне в розмові", "c1-hedge": "Можу обережно формулювати висновки",
    "c1-idioms": "Розумію й вживаю поширені ідіоми", "c1-participle": "Можу стисло описувати послідовність подій", "c1-negotiate": "Можу вести переговори і шукати компроміс",
    "c1-climate": "Можу вести дискусію з дискурсивними маркерами", "c1-emph": "Можу емоційно підсилювати свою думку", "c1-review": "Можу написати чи сказати рецензію з сильними оцінками", "c1-subj": "Розумію офіційні правила і рекомендації",
    "c2-irony": "Розумію іронію і недомовленість", "c2-speech": "Можу виголосити промову з риторичними прийомами", "c2-register": "Можу переходити між офіційним і розмовним стилем",
    "c2-ellipsis": "Говорю коротко й природно, як носії", "c2-nuance": "Розрізняю тонкі відтінки значень", "c2-science": "Можу вести академічну дискусію",
    "c2-humour": "Розумію гру слів і жарти", "c2-diplomacy": "Можу делікатно критикувати і давати поради", "c2-literary": "Розумію художні прийоми в літературі", "c2-podcast": "Можу обговорювати складні абстрактні теми"
  };
  const EXTRA_CAN = lv => [
    { k: "read", t: lv <= "A2" ? "Можу прочитати короткий текст і знайти головне" : "Можу прочитати текст рівня " + lv + " і зрозуміти деталі", go: "reading" },
    { k: "listen", t: "Можу на слух зрозуміти текст рівня " + lv, go: "reading~listen" },
    { k: "role", t: "Можу провести розмову з героєм і досягти мети розмови", go: "roleplay" },
    { k: "test", t: "Пройшла тест рівня " + lv + " на 70% і більше", go: "test-" + lv }
  ];

  const S = () => A.S;
  const scenesOf = lv => ((A.SCENES && A.SCENES.list) || []).filter(s => s.lv === lv);
  const texts = lv => ((A.READ && A.READ.texts) || window.READ_TEXTS || []).filter(t => t.lvl === lv);
  const hasTest = lv => { try { return !!(A.C && A.C.levels && A.C.levels.some(l => l.id === lv)); } catch (e) { return false; } };
  function items(lv) {
    const s = S(), out = [];
    scenesOf(lv).forEach(sc => out.push({ t: SC_CAN[sc.id] || sc.focus, ok: (((s.scenes || {})[sc.id] || {}).best || 0) >= 70, go: "scenes~" + sc.id, how: "Сцена «" + sc.title + "»" }));
    EXTRA_CAN(lv).forEach(x => {
      let ok = false, how = "";
      if (x.k === "read" || x.k === "listen") { const r = s.reading || {}; ok = texts(lv).some(t => ((r[t.id] || {})[x.k] || 0) >= 4); how = (x.k === "read" ? "Будь-який текст " : "Будь-яке аудіо ") + lv + ": 4 з 6"; }
      if (x.k === "role") { const r = s.roleplay || {}; ok = Object.keys(r).some(id => id.startsWith("rp-" + lv) && (r[id].best || 0) >= 70); how = "Розмова з героєм рівня " + lv; }
      if (x.k === "test") { if (!hasTest(lv)) return; ok = ((s.tests || {})["level-" + lv] || 0) >= 70; how = "Тест рівня " + lv; }
      out.push({ t: x.t, ok, go: x.go, how });
    });
    return out;
  }
  const certName = () => ((S().profile || {}).name || (localStorage.getItem("lana-owner") === "1" ? "Лана" : ""));
  function checkCerts() {
    const s = S(); s.certs = s.certs || {}; let changed = false;
    LVS.forEach(lv => { const it = items(lv); if (it.length && it.every(x => x.ok) && !s.certs[lv]) { s.certs[lv] = A.today ? A.today() : new Date().toISOString().slice(0, 10); changed = true; try { A.toast && A.toast("🎓 Новий сертифікат Lailish: рівень " + lv + "!"); } catch (e) {} } });
    if (changed) A.persist();
  }

  /* ---------- certificate (drawn SVG) ---------- */
  function cert(lv) {
    const d = S().certs[lv], c = LCOL[lv], skills = items(lv).slice(0, 6).map(x => x.t);
    return `<svg class="cd-cert" viewBox="0 0 900 620" role="img" aria-label="Сертифікат Lailish, рівень ${lv}">
      <rect width="900" height="620" rx="28" fill="#fffaf3"/><rect x="18" y="18" width="864" height="584" rx="20" fill="none" stroke="${c}" stroke-width="10"/><rect x="34" y="34" width="832" height="552" rx="14" fill="none" stroke="#1d1410" stroke-width="1.5" stroke-dasharray="6 6"/>
      <text x="450" y="104" text-anchor="middle" font-size="22" font-weight="800" fill="#7c2d12" font-family="sans-serif" letter-spacing="2">LAILISH · СЕРТИФІКАТ</text>
      <text x="450" y="170" text-anchor="middle" font-size="40" font-weight="800" fill="#1d1410" font-family="Georgia, serif">${esc(certName())}</text>
      <text x="450" y="212" text-anchor="middle" font-size="19" fill="#44403c" font-family="sans-serif">успішно виконала всі вміння рівня</text>
      <circle cx="450" cy="290" r="56" fill="${c}"/><text x="450" y="306" text-anchor="middle" font-size="44" font-weight="800" fill="#1d1410" font-family="sans-serif">${lv}</text>
      <text x="450" y="378" text-anchor="middle" font-size="18" font-weight="700" fill="#1d1410" font-family="sans-serif">${esc(LNAME[lv])} рівень за шкалою CEFR</text>
      ${skills.map((t, i) => `<text x="${i < 3 ? 90 : 470}" y="${428 + (i % 3) * 30}" font-size="15" fill="#292524" font-family="sans-serif">✓ ${esc(t.length > 46 ? t.slice(0, 45) + "…" : t)}</text>`).join("")}
      <text x="90" y="550" font-size="15" fill="#57534e" font-family="sans-serif">Дата: ${esc(d)}</text><text x="810" y="550" text-anchor="end" font-size="15" fill="#57534e" font-family="sans-serif">Сертифікат вмінь у застосунку Lailish</text>
    </svg>`;
  }

  /* ---------- 08: week report ---------- */
  function week() {
    const s = S(), days = []; const t0 = new Date(); for (let i = 6; i >= 0; i--) { const d = new Date(t0); d.setDate(t0.getDate() - i); const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); days.push([k, (s.days || {})[k] || {}]); }
    const sum = f => days.reduce((a, [, v]) => a + (+v[f] || 0), 0);
    const active = days.filter(([k]) => A.dayActive(k)).length;
    const rows = [["🎬", "Сцени", sum("scenes")], ["📖", "Читання", sum("read")], ["🎧", "Слухання", sum("listen")], ["💬", "Чат і розмови", sum("chat") + sum("role") + sum("speak")], ["✏️", "Вправи й тести", sum("ex") + sum("test")], ["🔁", "Повторення слів", sum("rev")], ["🪙", "Монетки", sum("coins")]];
    const max = Math.max(1, ...rows.map(r => r[2]));
    const weakest = rows.slice(0, 4).sort((a, b) => a[2] - b[2])[0];
    const TIPS = { "Сцени": "Подивись одну сцену і повтори 3 репліки вголос за героєм (shadowing). Так тренуються вимова й інтонація.", "Читання": "Прочитай один текст свого рівня. Читання дає найбільше нових слів у контексті.", "Слухання": "Послухай один текст без перекладу, а потім перевір себе. Розуміння на слух росте тільки від практики.", "Чат і розмови": "Поговори 3 хвилини з героєм. Дослідження Гарварду і Стенфорду: говоріння зі зворотним зв'язком найсильніше прокачує мову." };
    return `<div class="cd-week"><div class="cd-wk-top"><div><b>${active}/7</b><span>активних днів</span></div><div><b>${rows.reduce((a, r) => a + (r[0] === "🪙" ? 0 : r[2]), 0)}</b><span>занять за тиждень</span></div></div>
      <div class="cd-days">${days.map(([k, v]) => { const n = Object.keys(v).reduce((a, x) => a + (x === "coins" ? 0 : (+v[x] || 0)), 0); return `<div class="${n ? "on" : ""}" title="${esc(k)}"><i style="height:${Math.min(100, n * 12) + 8}%"></i><small>${["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"][new Date(k + "T12:00").getDay()]}</small></div>`; }).join("")}</div>
      <div class="cd-bars">${rows.map(([e, t, n]) => `<div><span>${e} ${t}</span><div class="cd-bar"><i style="width:${n / max * 100}%"></i></div><b>${n}</b></div>`).join("")}</div>
      <div class="cd-tip"><b>💡 Порада на наступний тиждень</b><p>${esc(TIPS[weakest[1]] || TIPS["Чат і розмови"])}</p><p class="cd-sci">Принципи з досліджень: інтервальне повторення (повертайся до слів через 1, 3, 7, 14 днів), згадування з пам'яті замість перечитування, і трохи складніші за твій рівень тексти (i+1).</p></div></div>`;
  }

  /* ---------- page ---------- */
  let cur = null, tab = "can";
  EXTRA.cando = (host, arg) => {
    checkCerts();
    if (arg === "week") tab = "week"; else if (LVS.includes(arg)) { cur = arg; tab = "can"; }
    if (!cur) { try { cur = (A.gLevel && A.gLevel()) || "A1"; } catch (e) { cur = "A1"; } if (!LVS.includes(cur)) cur = "A1"; }
    const it = items(cur), done = it.filter(x => x.ok).length, s = S(), cert0 = (s.certs || {})[cur];
    host.innerHTML = `<div class="cd-wrap"><h1 class="page-h">🎓 Я вмію…</h1>
      <p class="cd-lead">Що ти вже реально вмієш англійською за шкалою CEFR. Галочка ставиться сама, тільки коли ти справді виконала завдання. Усі вміння рівня = сертифікат Lailish.</p>
      <div class="cd-tabs"><button data-t="can" aria-pressed="${tab === "can"}">✅ Вміння</button><button data-t="week" aria-pressed="${tab === "week"}">📊 Мій тиждень</button><button data-t="certs" aria-pressed="${tab === "certs"}">🎓 Сертифікати ${Object.keys(s.certs || {}).length}</button></div>
      ${tab === "week" ? week() : tab === "certs" ? (Object.keys(s.certs || {}).length ? `<div class="cd-certs">${LVS.filter(l => (s.certs || {})[l]).map(cert).join("")}</div><p class="cd-note">Збережи сертифікат знімком екрана. Це сертифікат вмінь у Lailish, а не міжнародний іспит.</p>` : `<div class="cd-empty">Поки немає сертифікатів. Виконай усі вміння рівня, і тут з'явиться твій перший сертифікат 🎓</div>`) : `
      <div class="cd-lvls">${LVS.map(lv => { const a = items(lv), d = a.filter(x => x.ok).length; return `<button data-lv="${lv}" aria-pressed="${lv === cur}" style="--lc:${LCOL[lv]}"><b>${lv}${(s.certs || {})[lv] ? " 🎓" : ""}</b><small>${d}/${a.length}</small></button>`; }).join("")}</div>
      <div class="cd-prog"><div class="cd-bar big"><i style="width:${it.length ? done / it.length * 100 : 0}%;background:${LCOL[cur]}"></i></div><span>${done} з ${it.length} вмінь рівня ${cur}${cert0 ? " · сертифікат отримано " + esc(cert0) : ""}</span></div>
      <ul class="cd-list">${it.map(x => `<li class="${x.ok ? "ok" : ""}"><span class="cd-chk">${x.ok ? "✓" : ""}</span><span class="cd-t"><b>${esc(x.t)}</b><small>${x.ok ? "Підтверджено" : "Як отримати: " + esc(x.how)}</small></span>${x.ok ? "" : `<button data-go="${esc(x.go)}">Почати ›</button>`}</li>`).join("")}</ul>
      ${cert0 ? cert(cur) : ""}`}</div>`;
    host.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; EXTRA.cando(host, ""); });
    host.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { cur = b.dataset.lv; EXTRA.cando(host, ""); });
    host.querySelectorAll(".cd-list [data-go]").forEach(b => b.onclick = () => A.go(b.dataset.go));
  };
  A.CANDO = { items, checkCerts };

  /* ---------- 09: big «Продовжити» on Home + quick button ---------- */
  const prevHome = A.onHome;
  A.onHome = () => {
    try { prevHome && prevHome(); } catch (e) { console.warn(e); }
    try {
      if (A.SCENES && A.READ) checkCerts(); // certificates only with all scenes and texts loaded (sections load on demand)
      const home = document.querySelector("#view .home"); if (!home || home.querySelector(".cd-cont")) return;
      const next = home.querySelector(".hp-steps li button[data-go]:not(.ok)");
      const label = next ? (next.querySelector(".hp-t b") || next).textContent.trim() : "Сцени";
      const go = next ? next.dataset.go : "scenes";
      const box = document.createElement("button"); box.className = "cd-cont"; box.dataset.go = go;
      box.innerHTML = `<span class="cd-play">▶</span><span><b>Продовжити</b><small>${esc(label)}</small></span>`;
      box.onclick = () => A.go(go);
      const ol = home.querySelector(".hp-steps"); if (ol) ol.parentNode.insertBefore(box, ol); else home.insertBefore(box, home.firstChild);
      const q = home.querySelector(".hp-quick"); if (q && !q.querySelector("[data-go=cando]")) { const b = document.createElement("button"); b.dataset.go = "cando"; b.textContent = "🎓 Я вмію"; b.onclick = () => A.go("cando"); q.appendChild(b); }
    } catch (e) {}
  };

  /* Help center */
  try {
    const HP = A.HELP; if (HP && !HP.news.some(n => /Я вмію/.test(n[1]))) {
      const line = ["12 грудня", "🎓 Нове: «Я вмію…» за шкалою CEFR. Для кожного рівня список реальних вмінь, галочки ставляться самі після сцен, текстів, розмов і тесту. Усі вміння рівня = сертифікат Lailish. Там же «📊 Мій тиждень» і велика кнопка «Продовжити» на Головній."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const fs = HP.sections.find(x => x[0] === "first");
      if (fs) { fs[3].push(["Що таке «Я вмію» і сертифікат?", "Головна → «🎓 Я вмію». Список того, що ти вмієш на кожному рівні: замовити каву, розповісти про вчора, аргументувати думку… Галочка ставиться тільки після реального завдання (сцена від 70%, текст 4 з 6, розмова з героєм, тест рівня). Коли всі вміння рівня виконані, з'являється сертифікат Lailish. Це сертифікат вмінь у застосунку, не міжнародний іспит."], ["Що показує «Мій тиждень»?", "Скільки днів ти займалася за 7 днів, що робила (сцени, читання, слухання, розмови, повторення) і пораду, що підтягнути далі."], ["Що робить кнопка «Продовжити»?", "Відкриває перший незроблений крок плану на сьогодні. Можна нічого не шукати, просто натискати «Продовжити»."]); fs[4] && fs[4].push(["cando", "🎓 Я вмію"]); }
    }
  } catch (e) {}

  const css = document.createElement("style"); css.textContent = `
  .cd-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 1000px; } .cd-lead { margin: 0; opacity: .9; }
  .cd-tabs, .cd-lvls { display: flex; gap: 8px; flex-wrap: wrap; }
  .cd-tabs button { border: 0; border-radius: 99px; padding: 10px 16px; min-height: 44px; font: 700 14px inherit; cursor: pointer; background: rgba(255,255,255,.9); color: #1d1410; } .cd-tabs button[aria-pressed=true] { background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; }
  .cd-lvls button { display: flex; flex-direction: column; align-items: center; min-width: 64px; min-height: 52px; border: 2px solid var(--lc); background: rgba(255,255,255,.12); color: inherit; border-radius: 16px; padding: 6px 12px; cursor: pointer; font: inherit; } .cd-lvls button[aria-pressed=true] { background: var(--lc); color: #1d1410; } .cd-lvls small { font-size: 12px; }
  .cd-prog { display: flex; flex-direction: column; gap: 6px; font-weight: 700; }
  .cd-bar { height: 10px; background: rgba(255,255,255,.25); border-radius: 99px; overflow: hidden; } .cd-bar.big { height: 16px; } .cd-bar i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #fb923c, #f43f5e); }
  .cd-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } @media (max-width: 760px) { .cd-list { grid-template-columns: 1fr; } }
  .cd-list li { display: grid; grid-template-columns: 34px minmax(0, 1fr) auto; gap: 10px; align-items: center; background: rgba(255,255,255,.95); color: #1d1410; border-radius: 16px; padding: 12px 14px; }
  .cd-list li.ok { background: #dcfce7; } .cd-chk { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #d6d3d1; display: grid; place-items: center; font-weight: 800; color: #fff; } li.ok .cd-chk { background: #16a34a; border-color: #16a34a; }
  .cd-t b { display: block; font-size: 15px; line-height: 1.35; } .cd-t small { color: #57534e; font-size: 12.5px; }
  .cd-list button { border: 0; border-radius: 12px; padding: 8px 12px; min-height: 40px; background: #fff1e6; color: #c2410c; font-weight: 800; cursor: pointer; white-space: nowrap; }
  .cd-cert { width: 100%; max-width: 760px; height: auto; border-radius: 20px; box-shadow: 0 16px 40px #0004; } .cd-certs { display: grid; gap: 16px; } .cd-note, .cd-empty { opacity: .9; } .cd-empty { background: rgba(255,255,255,.9); color: #1d1410; border-radius: 18px; padding: 18px; }
  .cd-week { display: flex; flex-direction: column; gap: 14px; } .cd-wk-top { display: flex; gap: 12px; flex-wrap: wrap; } .cd-wk-top div { flex: 1 1 160px; background: rgba(255,255,255,.95); color: #1d1410; border-radius: 18px; padding: 14px 18px; } .cd-wk-top b { display: block; font-size: 30px; } .cd-wk-top span { color: #57534e; }
  .cd-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; height: 130px; background: rgba(255,255,255,.95); border-radius: 18px; padding: 12px; } .cd-days div { display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 4px; color: #57534e; } .cd-days i { width: 70%; background: #e7e5e4; border-radius: 8px; } .cd-days .on i { background: linear-gradient(180deg, #fb923c, #f43f5e); }
  .cd-bars { display: flex; flex-direction: column; gap: 8px; background: rgba(255,255,255,.95); color: #1d1410; border-radius: 18px; padding: 14px 16px; } .cd-bars > div { display: grid; grid-template-columns: minmax(0, 150px) minmax(0, 1fr) 40px; gap: 10px; align-items: center; } .cd-bars .cd-bar { background: #f5f5f4; } .cd-bars b { text-align: right; }
  .cd-tip { background: #fef9c3; color: #422006; border-radius: 18px; padding: 14px 18px; } .cd-tip p { margin: 6px 0 0; } .cd-sci { font-size: 13.5px; opacity: .85; }
  .cd-cont { display: flex; align-items: center; gap: 14px; width: 100%; border: 0; border-radius: 22px; padding: 14px 18px; min-height: 64px; margin-bottom: 12px; background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; font: inherit; text-align: left; cursor: pointer; box-shadow: 0 10px 24px #f43f5e55; }
  .cd-cont:focus-visible { outline: 3px solid #facc15; } .cd-play { width: 44px; height: 44px; border-radius: 50%; background: #fff; color: #f43f5e; display: grid; place-items: center; font-size: 18px; flex: none; } .cd-cont b { display: block; font-size: 19px; } .cd-cont small { opacity: .95; font-size: 13.5px; }`;
  document.head.appendChild(css);
  if (location.hash.replace(/^#/, "").split("~")[0] === "cando") A.reroute && A.reroute();
})();
