/* li-moments.js — Лі shows up at the right moments (Lana 12-19): greets once a day, cheers a right answer,
   helps after a mistake, fires up on a combo, celebrates the end of a lesson, stars, goals and new levels.
   A small sticker (stickers/li-*.webp) slides in at the bottom corner with a short English line; the Ukrainian
   line is hidden until tapped (class tuk). Loaded after lesson.js, celebrate.js and icons.js.
   A.LI.say(kind) shows a moment by hand; localStorage lana-limute = "1" turns Лі off. */
(() => {
  const A = window.APP; if (!A) return;
  const LINES = {
    hello: [["wave", "Hi, {n}! Ready for a little English?", "Привіт, {n}! Трохи англійської?"], ["wave", "Hey {n}! I missed you!", "Хей, {n}! Нарешті ти тут!"], ["love", "Good to see you, {n}!", "Як добре, що ти тут, {n}!"]],
    good: [["thumbs", "Yes! That's right!", "Так! Правильно!"], ["laugh", "Nailed it!", "Влучно!"], ["love", "Love it!", "Обожнюю!"], ["cool", "Easy for you!", "Для тебе це легко!"]],
    bad: [["think", "Almost! Look at the right answer.", "Майже! Глянь на правильну відповідь."], ["oops", "Oops! It happens.", "Ой! Буває."], ["hug", "No worries, it will come back later.", "Нічого, воно ще повернеться."]],
    combo: [["fire", "You're on fire!", "Ти в ударі!"], ["strong", "So strong!", "Ось це сила!"], ["wow", "Wow, no mistakes!", "Вау, без помилок!"]],
    end: [["party", "Lesson done! Let's celebrate!", "Урок пройдено! Святкуємо!"], ["strong", "Great work today!", "Чудова робота сьогодні!"]],
    star: [["wow", "A new star!", "Нова зірка!"], ["thumbs", "Star collected!", "Зірку зібрано!"]],
    big: [["trophy", "This is a big day!", "Це великий день!"], ["trophy", "You did it! I'm so proud!", "Вийшло! Я так пишаюся!"]],
    /* Lana 12-21 (report «Де в Lailish потрібен Лі», priority 1): Li pops up on Home, Мій день, Повторення, level test result, after the tour */
    nudge: [["clock", "Hi, {n}! Only 5 minutes today and your streak grows!", "Привіт, {n}! Лише 5 хвилин сьогодні, і серія росте!"], ["clock", "One short lesson today, {n}?", "Один короткий урок сьогодні, {n}?"]],
    risk: [["sleep", "Your streak is sleepy… one lesson saves it!", "Серія засинає… один урок її врятує!"]],
    day: [["clock", "Here is your plan for today. Let's go!", "Ось твій план на сьогодні. Почнемо!"], ["clock", "Step by step. Start with the first one!", "Крок за кроком. Почни з першого!"]],
    dayDone: [["party", "Your day is done! Amazing!", "День виконано! Неймовірно!"]],
    revDue: [["clock", "{k} words are waiting for you!", "На тебе чекають слова: {k}!"]],
    revDone: [["cool", "All done! New words come tomorrow.", "Усе повторила! Нові слова прийдуть завтра."]],
    revEmpty: [["point", "Words from your lessons will land here.", "Слова з уроків з'являться тут."]],
    place: [["trophy", "Your level is {k}! Great start!", "Твій рівень {k}! Чудовий старт!"]],
    tour: [["point", "Now tap «Почати» and start your first lesson!", "Тепер натисни «Почати» і пройди перший урок!"]],
    idle: [["sleep", "Zzz… one quick lesson?", "Хр-р… один швидкий урок?"]]
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // 12-21 newbie test: a new user has no name yet → «friend / друже», never «Лана»; English lines get the name in Latin letters
  const TR = { а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z", и: "y", і: "i", ї: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ь: "", ю: "iu", я: "ia", "'": "", "’": "" };
  const latin = n => n.split("").map(c => { const l = c.toLowerCase(), t = TR[l]; return t == null ? c : c === l ? t : t.charAt(0).toUpperCase() + t.slice(1); }).join("");
  const name = en => { let n = ""; try { n = String(((A.S && A.S.profile) || {}).name || "").trim(); } catch (e) {}
    if (!n) { let old = false; try { old = Object.keys((A.S && A.S.days) || {}).length > 2; } catch (e) {} n = old ? "Лана" : ""; }
    if (!n) return en ? "friend" : "друже"; return en ? latin(n) : n; };
  /* Lana 12-21: Лі NEVER covers cards, buttons, text, the keyboard, the menu or the hero. Before he shows (and while he is on)
     we collect everything visible on screen and look for an empty spot, bottom-right first, then bottom-left, moving up.
     No room for the bubble → only the small sticker; no room at all → he stays hidden this time. */
  const VIS = el => { const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth ? r : null; };
  const TAGS = /^(BUTTON|A|INPUT|TEXTAREA|SELECT|LABEL|IMG|SVG|VIDEO|H1|H2|H3|H4|P|LI)$/;
  function obstacles() {
    const out = [], VA = innerWidth * innerHeight, all = document.body.getElementsByTagName("*");
    for (const el of all) {
      if (el === box || (box && box.contains(el)) || el.tagName === "CANVAS" || el.tagName === "SCRIPT" || el.tagName === "STYLE") continue;
      const r = VIS(el); if (!r || r.width * r.height > VA * .45) continue;
      let ok = TAGS.test(el.tagName.toUpperCase()) || el.getAttribute("role") === "button";
      if (!ok) { for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) { ok = true; break; } }
      if (!ok) { const cs = getComputedStyle(el); ok = parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0 || (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent") || cs.backgroundImage !== "none"; if (ok && (cs.visibility === "hidden" || +cs.opacity === 0)) ok = false; }
      else { const cs = getComputedStyle(el); if (cs.visibility === "hidden" || +cs.opacity === 0) ok = false; }
      if (ok) { // skip things hidden under another layer (e.g. Home under the open lesson)
        const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2));
        const t = document.elementsFromPoint(cx, cy).find(x => x !== box && !(box && box.contains(x)));
        if (t && (t === el || el.contains(t) || t.contains(el))) out.push(r); }
    }
    return out;
  }
  const hit = (obs, x, y, w, h) => { const g = 6; for (const r of obs) if (x - g < r.right && x + w + g > r.left && y - g < r.bottom && y + h + g > r.top) return true; return false; };
  function spot(w, h, obs) {
    const pad = 10, xs = []; for (let x = innerWidth - w - pad; x >= pad; x -= 20) xs.push(x); if (!xs.length) return null;
    for (let y = innerHeight - h - pad; y >= pad; y -= 10) for (const x of xs) if (!hit(obs, x, y, w, h)) return { x, y };
    return null;
  }
  const place = () => {
    if (!box) return false;
    const obs = obstacles(), bb = box.querySelector(".li-b"), im = box.querySelector("img"); let s = null;
    // full size first, then a narrower bubble and a smaller sticker, so Лі fits into the free gaps
    for (const [bw, iw] of [[230, 0], [180, 0], [150, 72], [120, 64]]) {
      if (bb) bb.style.maxWidth = `min(${bw}px,62vw)`; if (im) { im.style.width = im.style.height = iw ? iw + "px" : ""; }
      s = spot(box.offsetWidth, box.offsetHeight, obs); if (s) break; }
    if (!s) { box.classList.remove("on"); return false; }
    box.style.left = s.x + "px"; box.style.top = s.y + "px"; return true;
  };
  /* test 12-29: Li's bubble covered «Почати», the «Урок» row and «✎ Змінити». Li never sits over something tappable: after placing,
     look under the bubble and the sticker; anything clickable there (or she scrolls the page) → Li hides instead of moving around. */
  const covers = () => { if (!box) return false; const r = box.getBoundingClientRect(); const pts = [];
    /* test 12-30: the «Збережи прогрес · Увійти» banner overlapped Li: any overlap with it counts */
    for (const q of document.querySelectorAll("#sbNudge, .wd-msg, #mName")) { if (!q.offsetParent && getComputedStyle(q).position !== "fixed") continue; const k = q.getBoundingClientRect(); if (k.width && k.height && k.left < r.right && k.right > r.left && k.top < r.bottom && k.bottom > r.top) return true; }
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 3; j++) pts.push([r.left + 4 + (r.width - 8) * i / 4, r.top + 4 + (r.height - 8) * j / 3]);
    for (const [x, y] of pts) { const st = document.elementsFromPoint(x, y); for (const e of st) { if (e === box || box.contains(e)) continue; if (e.closest("button, a, input, select, textarea, [role=button], [data-go], .mh-btn3d, #lsn .ls-card, #lsn .ls-who, #lsn .ls-opts, #lsn .ls-rhint, #lsn .ls-fb, #lsn .ls-ans, #lsn h2, #lsn p")) return true; break; } }
    return false; };
  setInterval(() => { if (box && box.classList.contains("on") && covers()) hide(); }, 400);
  addEventListener("scroll", () => { if (box && box.classList.contains("on")) hide(); }, { passive: true, capture: true });
  const off = () => { try { return localStorage.getItem("lana-limute") === "1"; } catch (e) { return false; } };

  const css = document.createElement("style");
  css.textContent = `
#liPeek{position:fixed;left:0;top:0;z-index:2147483647;display:flex;align-items:flex-end;gap:6px;pointer-events:none;opacity:0;transform:scale(.6);transform-origin:100% 100%;transition:opacity .3s ease,transform .45s cubic-bezier(.3,1.4,.5,1)}
#liPeek.on{opacity:1;transform:none;pointer-events:auto}
#liPeek .li-b{max-width:min(230px,62vw);padding:10px 12px;border-radius:18px 18px 4px 18px;background:rgba(30,24,60,.93);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);border:1px solid rgba(255,255,255,.18);color:#fff;font:600 14px/1.35 Manrope,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);margin-bottom:22px}
#liPeek .li-b small{display:block;margin-top:3px;font-weight:500;font-size:12.5px;color:#d8d4ff}
#liPeek img{width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,.35));animation:liHop 1.2s ease-in-out infinite}
#liPeek.big img{width:120px;height:120px}
@keyframes liHop{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(-3deg)}}
@media (prefers-reduced-motion:reduce){#liPeek{transition:none}#liPeek img{animation:none}}`;
  document.head.appendChild(css);

  let box = null, hideT = 0, last = 0;
  function el() {
    if (box) return box;
    box = document.createElement("div"); box.id = "liPeek"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite");
    box.addEventListener("click", e => { if (!e.target.closest(".tuk")) hide(); });
    document.body.appendChild(box); return box;
  }
  function hide() { if (box) box.classList.remove("on"); }
  // 12-23: Li stays quiet while the level test is on screen (intro or questions); only the result line «place» may speak there
  const inTest = () => /^#placement/.test(location.hash) && document.querySelector("#pl2Next, #pl2Go");
  addEventListener("click", e => { if (e.target.closest && e.target.closest("#pl2Go")) { pend = null; try { hide(); } catch (x) {} } }, true);
  addEventListener("hashchange", () => { if (/^#placement/.test(location.hash)) { pend = null; try { hide(); } catch (x) {} } });
  function say(kind, opt = {}) {
    if (off() || !LINES[kind]) return;
    if (kind !== "place" && (inTest() || /^#placement/.test(location.hash) && !document.querySelector(".pl-res"))) { pend = null; return; }
    const now = Date.now(); if (!opt.force && now - last < 1200) return; last = now;
    const [st, en, uk] = pick(LINES[kind]), b = el();
    b.className = kind === "end" || kind === "big" ? "big" : "";
    const k = opt.k == null ? "" : String(opt.k);
    b.innerHTML = `<div class="li-b">${esc(en.replace("{n}", name(true)).replace("{k}", k))}<small class="tuk">${esc(uk.replace("{n}", name(false)).replace("{k}", k))}</small></div><img src="stickers/li-${st}.webp" alt="Лі" data-raw-emoji>`;
    if (!place()) { // no free room now: try again when she scrolls or the screen changes (up to 25 s), never over cards
      if (LONG[kind] && !opt.retry) { pend = { kind, opt: Object.assign({}, opt, { force: true, retry: 1 }), until: Date.now() + 25000, html: b.innerHTML, cls: b.className }; } return; }
    if (covers()) { b.classList.remove("on"); return; }
    pend = null; requestAnimationFrame(() => b.classList.add("on"));
    clearTimeout(hideT); hideT = setTimeout(hide, opt.ms || (LONG[kind] ? 4600 : 2400));
  }
  const LONG = { end: 1, hello: 1, nudge: 1, risk: 1, day: 1, dayDone: 1, revDue: 1, revDone: 1, revEmpty: 1, place: 1, tour: 1, big: 1 };
  let pend = null, pendT = 0;
  const retry = () => { clearTimeout(pendT); pendT = setTimeout(() => { if (!pend || !box || box.classList.contains("on")) return; if (Date.now() > pend.until) { pend = null; return; }
    box.className = pend.cls; box.innerHTML = pend.html; if (place()) { pend = null; requestAnimationFrame(() => box.classList.add("on")); clearTimeout(hideT); hideT = setTimeout(hide, 4600); } }, 450); };
  addEventListener("scroll", retry, { passive: true, capture: true }); addEventListener("resize", retry);
  addEventListener("hashchange", () => { pend = null; });
  A.LI = { say, hide };

  /* lesson player: the Next button turns good/bad after Check; count a combo of first-try right answers */
  let combo = 0;
  const mo = new MutationObserver(ms => {
    for (const m of ms) for (const nd of m.addedNodes) {
      if (nd.nodeType !== 1) continue;
      const nx = nd.matches && nd.matches(".ls-next") ? nd : nd.querySelector && nd.querySelector(".ls-next");
      // test 12-30: praise covered the task and the rule card. In lessons the hero's bubble already says «right», so Li only cheers a combo of 3, and leaves as soon as the next step appears
      if (nx) { if (nx.classList.contains("good")) { combo++; if (combo >= 3 && combo % 3 === 0) say("combo"); } else if (nx.classList.contains("bad")) { combo = 0; } }
      else if (nd.closest && nd.closest("#lsn") && !document.querySelector("#lsn .ls-next.good, #lsn .ls-next.bad")) hide();
      if ((nd.matches && nd.matches(".ls-end")) || (nd.querySelector && nd.querySelector(".ls-end"))) { combo = 0; hide(); } // Lana 12-19: Li already cheers inside the result screen, no second bubble over the buttons
    }
  });

  /* stars, goals, levels: ride on celebrate.js */
  const C = A.CELEBRATE;
  if (C) {
    const s0 = C.small, b0 = C.big;
    C.small = (...a) => { const r = s0.apply(C, a); setTimeout(() => say("star"), 900); return r; };
    C.big = (...a) => { const r = b0.apply(C, a); setTimeout(() => say("big", { force: true }), 1600); return r; };
  }

  /* once a day on Home: hello, or a nudge if nothing done today, or «streak is sleepy» in the evening */
  const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const tday = () => { try { return A.today ? A.today() : dayKey(); } catch (e) { return dayKey(); } };
  const act = d => !!(A.dayActive && A.dayActive(d));
  const streakN = () => { if (!A.dayAdd) return 0; let n = 0, d = A.dayAdd(tday(), -1); for (let i = 0; i < 400 && act(d); i++) { n++; d = A.dayAdd(d, -1); } return n; };
  const busy = () => document.getElementById("lSplash") || document.querySelector("#mName, #tourOv, .tour-card, body.lsn-open, [aria-modal=true]");
  const once = (key, fn) => { try { const d = new Date().toDateString(); if (localStorage.getItem(key) === d) return; let tries = 0; const go = () => { if (busy() && tries++ < 240) return setTimeout(go, 500); if (fn() !== false) localStorage.setItem(key, d); }; setTimeout(go, 1200); } catch (e) {} };
  const view = () => location.hash.replace(/^#/, "").split(/[~\/]/)[0] || "home";
  function moments() {
    const v = view();
    if (v === "home") once("lana-lihi", () => { if (view() !== "home") return false;
      if (act(tday())) say("hello", { force: true }); else if (new Date().getHours() >= 18 && streakN() > 0) say("risk", { force: true }); else say("nudge", { force: true }); });
    if (v === "today") once("lana-li-today", () => { if (view() !== "today") return false;
      const done = !!((((A.S || {}).bank || {}).days || {})[tday()] || {}).done; say(done ? "dayDone" : "day", { force: true }); });
    if (v === "review") { const w = Object.values((A.S && A.S.words) || {}), t = tday(), n = w.filter(x => x && x.due && x.due <= t).length, st = !w.length ? "revEmpty" : n ? "revDue" : "revDone";
      once("lana-li-" + st, () => { if (view() !== "review") return false; say(st, { force: true, k: n }); }); }
  }
  /* the level test result and the end of the first-visit tour */
  const mo2 = new MutationObserver(ms => {
    for (const m of ms) {
      for (const nd of m.addedNodes) { if (nd.nodeType !== 1) continue; const r = nd.matches && nd.matches(".pl-res") ? nd : nd.querySelector && nd.querySelector(".pl-res");
        if (r) { const lv = [...r.querySelectorAll("div")].find(x => /твій рівень/.test(x.textContent)), k = lv && lv.querySelector(".lvt") ? lv.querySelector(".lvt").textContent.trim() : ""; setTimeout(() => say("place", { force: true, k: k || "A1" }), 900); } }
      for (const nd of m.removedNodes) if (nd.id === "tourOv") setTimeout(() => { if (!document.getElementById("tourOv") && !/^#placement/.test(location.hash) && window.APP && APP.S && APP.S.placement) say("tour", { force: true, ms: 5200 }); }, 900); // 12-22: not while the first level test is still running
    }
  });
  const start = () => { mo.observe(document.body, { childList: true, subtree: true }); mo2.observe(document.body, { childList: true, subtree: true }); moments(); window.addEventListener("hashchange", moments); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
