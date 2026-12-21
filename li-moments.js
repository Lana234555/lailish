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
    big: [["party", "This is a big day!", "Це великий день!"]],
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
  // Lana 12-21: Лі never sits on the keyboard: while the Lailish keyboard (#enKb) is open he floats above it
  const kbTop = () => { const k = document.getElementById("enKb"); if (!k || !k.offsetHeight) return 0; const r = k.getBoundingClientRect(); return r.top > 0 && r.top < innerHeight - 20 ? r.top : 0; };
  const place = () => { if (!box) return; const t = kbTop(); box.style.bottom = t ? `${Math.round(innerHeight - t + 12)}px` : ""; };
  setInterval(() => { if (box && box.classList.contains("on")) place(); }, 250);
  const off = () => { try { return localStorage.getItem("lana-limute") === "1"; } catch (e) { return false; } };

  const css = document.createElement("style");
  css.textContent = `
#liPeek{position:fixed;right:max(10px,env(safe-area-inset-right));bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:2147483647;display:flex;align-items:flex-end;gap:6px;pointer-events:none;transform:translateX(130%);transition:transform .45s cubic-bezier(.3,1.4,.5,1)}
#liPeek{transition-property:transform,bottom}
#liPeek.on{transform:none;pointer-events:auto}
#liPeek .li-b{max-width:min(230px,62vw);padding:10px 12px;border-radius:18px 18px 4px 18px;background:rgba(30,24,60,.93);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);border:1px solid rgba(255,255,255,.18);color:#fff;font:600 14px/1.35 Manrope,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);margin-bottom:34px}
#liPeek .li-b small{display:block;margin-top:3px;font-weight:500;font-size:12.5px;color:#d8d4ff}
#liPeek img{width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,.35));animation:liHop 1.2s ease-in-out infinite}
#liPeek.big img{width:120px;height:120px}
@keyframes liHop{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(-3deg)}}
@media (min-width:721px){#liPeek{bottom:24px;right:24px}}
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
  function say(kind, opt = {}) {
    if (off() || !LINES[kind]) return;
    const now = Date.now(); if (!opt.force && now - last < 1200) return; last = now;
    const [st, en, uk] = pick(LINES[kind]), b = el();
    b.className = kind === "end" || kind === "big" ? "big" : "";
    b.innerHTML = `<div class="li-b">${esc(en.replace("{n}", name(true)))}<small class="tuk">${esc(uk.replace("{n}", name(false)))}</small></div><img src="stickers/li-${st}.webp" alt="Лі" data-raw-emoji>`;
    place(); requestAnimationFrame(() => b.classList.add("on"));
    clearTimeout(hideT); hideT = setTimeout(hide, opt.ms || (kind === "end" || kind === "hello" ? 4200 : 2400));
  }
  A.LI = { say, hide };

  /* lesson player: the Next button turns good/bad after Check; count a combo of first-try right answers */
  let combo = 0;
  const mo = new MutationObserver(ms => {
    for (const m of ms) for (const nd of m.addedNodes) {
      if (nd.nodeType !== 1) continue;
      const nx = nd.matches && nd.matches(".ls-next") ? nd : nd.querySelector && nd.querySelector(".ls-next");
      if (nx) { if (nx.classList.contains("good")) { combo++; say(combo >= 3 && combo % 3 === 0 ? "combo" : "good"); } else if (nx.classList.contains("bad")) { combo = 0; say("bad"); } }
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

  /* hello once a day on Home */
  function hello() {
    try {
      const d = new Date().toDateString(); if (localStorage.getItem("lana-lihi") === d) return;
      const h = location.hash.replace(/^#/, ""); if (h && h !== "home") return;
      let tries = 0; const go = () => { if ((document.getElementById("lSplash") || document.querySelector("#mName, #tourOv")) && tries++ < 240) return setTimeout(go, 500); localStorage.setItem("lana-lihi", d); say("hello", { force: true }); };
      setTimeout(go, 1500);
    } catch (e) {}
  }
  const start = () => { mo.observe(document.body, { childList: true, subtree: true }); hello(); window.addEventListener("hashchange", hello); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
