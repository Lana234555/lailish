/* Newbie fixes (first-time-user phone test, 12-18). Loaded last.
   1. Personal texts: everything written for Lana («Hi Lana!», «Привіт, Лано», «Готова?») is shown and spoken with the
      user's own name and the chosen form («він» / «вона» from the first-visit card, S.profile.g). Lana herself
      (no name, or a name starting with «Лан»/«Lan») sees nothing change.
   2. Phone home (#mHome only: mobile.js reads the hidden .hp steps, so those keep data-go): the lesson step of a topic that was never started opens the lesson player (house with tasks), not the
      topic page with 8 tabs. A topic already in progress still resumes exactly where it stopped.
   3. Home stats row gets small captions (серія · монети · зірки · мета дня). */
(function () {
  const A = window.APP; if (!A) return;
  const S = () => A.S || {};
  /* test 12-30: a user WITHOUT a name saw «Привіт, Лано», «You're amazing, Lana!», «Hi Lana!». Only Lana herself (her name, or her own
     device: lana-owner) keeps «Lana»; for everyone else with no name the name is simply left out. */
  const isOwner = () => { try { return localStorage.getItem("lana-owner") === "1"; } catch (e) { return false; } };
  const who = () => { const p = S().profile || {}, n = String(p.name || "").trim(), anon = !n && !isOwner(); return { n, anon, g: p.g === "m" ? "m" : "f", own: n ? /^(лан|lan)/i.test(n) : !anon }; };
  const up1 = c => c.toUpperCase();
  function noName(t) {
    if (/^\s*Lana\s*$/.test(t)) return t.replace("Lana", "You");
    if (/^\s*Лана\s*$/.test(t)) return t.replace("Лана", "Ти");
    return t.replace(/\b(Hi|Hey|Hello|Yo|Good (?:day|morning|evening|night)|Bye|Thanks|Thank you|Welcome back|Welcome)[,]? Lana\b/g, "$1")
      .replace(/,\s*Lana(?![\w'’])/g, "")
      .replace(/(^|[.!?…]\s+|["«“]\s*)Lana,\s*([a-z])/g, (m, a, c) => a + up1(c))
      .replace(/\bLana's\b/g, "your").replace(/\bLana\b/g, "you")
      .replace(/,\s*Лан[оа](?![а-яіїєґ'’])/g, "")
      .replace(/(^|[.!?…]\s+|["«“]\s*)Лано,\s*([а-яіїєґ])/g, (m, a, c) => a + up1(c))
      .replace(/(?<![а-яіїєґ'’])Лан(?:а|о)(?![а-яіїєґ'’])/g, "ти");
  }
  const TR = { а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z", и: "y", і: "i", ї: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ь: "", ю: "iu", я: "ia", "'": "", "’": "" };
  const latin = n => /[а-яіїєґ]/i.test(n) ? n.split("").map(c => { const l = c.toLowerCase(), t = TR[l]; return t == null ? c : c === l ? t : t.charAt(0).toUpperCase() + t.slice(1); }).join("") : n;

  /* feminine → masculine, only for words addressed to the user */
  const FIX = [["Готова", "Готовий"], ["готова", "готовий"], ["неймовірна", "неймовірний"], ["Молодчинка", "Молодець"], ["молодчинка", "молодець"],
    ["Учениця тічера", "Учень тічера"], ["Учениця", "Учень"], ["Читачка", "Читач"], ["Детективка", "Детектив"], ["Знавиця", "Знавець"], ["Майстриня", "Майстер"],
    ["Зробила крок", "Зробив крок"], ["Ти перша", "Ти перший"], ["ти перша", "ти перший"], ["Ти готова", "Ти готовий"], ["Сама", "Сам"], ["бачила", "бачив"], ["доробила", "доробив"], ["почала", "почав"], ["пройшла", "пройшов"], ["зустріла", "зустрів"], ["вирішила", "вирішив"], ["вивчила", "вивчив"], ["ти сама", "ти сам"], ["Ти сама", "Ти сам"]].map(([a, b]) => [new RegExp(`(?<![а-яіїєґ'’])${a}(?![а-яіїєґ'’])`, "g"), b]);
  const verbM = w => /йшла$/.test(w) ? w.replace(/йшла$/, "йшов") : /(м|зм|доп[оа]м)огла$/.test(w) ? w.replace(/огла$/, "іг") : /лась$/.test(w) ? w.replace(/лась$/, "вся") : w.replace(/ла$/, "в");
  const TI = /((?:^|[^а-яіїєґ'’])[Тт]и(?:\s+(?:вже|це|все|так|справді|сьогодні|нарешті|чудово|класно|точно|теж|знову|щойно|сама))?\s+)([а-яіїєґ'’]{2,}(?:ла|лась))(?![а-яіїєґ'’])/g;
  const SAMA = /((?:^|[^А-ЯІЇЄҐа-яіїєґ'’])[А-ЯІЇЄҐа-яіїєґ'’]{2,}(?:й|и)(?:\s+(?:це|все|його|її|їх|слово|переклад))?\s+)сама(?![а-яіїєґ'’])/g;
  function conv(s, w, eng) {
    if (w.own || !s) return s;
    if (w.anon) return noName(s);
    let t = s.replace(/\bLana\b/g, latin(w.n)).replace(/(?<![а-яіїєґ'’])Лан(?:а|о|и|і|у|ою)(?![а-яіїєґ'’])/g, w.n);
    if (w.g === "m" && !eng) { for (const [re, b] of FIX) t = t.replace(re, b); t = t.replace(TI, (m, a, v) => a + verbM(v));
      /* 12-30: lowercase «сама» after a command («Згадай сама», «Спробуй це сама»), never «та сама» / «така сама» */
      t = t.replace(SAMA, "$1сам"); }
    return t;
  }
  const HIT = /Lana|Лан[аоиіу]|Готова|готова|неймовірна|олодчинка|Учениця|Читачка|Детективка|Знавиця|Майстриня|Зробила|перша|Сама|бачила|доробила|почала|пройшла|зустріла|вирішила|вивчила|сама|[Тт]и\s/;
  const SKIP = "script,style,textarea,input,[contenteditable],#mName,[data-g],.no-pers";
  function walk(root) {
    const w = who(); if (w.own) return;
    if (root.nodeType === 3) { fixNode(root, w); return; }
    if (!root.querySelectorAll || (root.closest && root.closest(SKIP))) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
    while ((n = tw.nextNode())) list.push(n);
    list.forEach(x => fixNode(x, w));
    root.querySelectorAll("[aria-label],[title],[placeholder]").forEach(el => ["aria-label", "title", "placeholder"].forEach(a => { const v = el.getAttribute(a); if (v && HIT.test(v)) { const c = conv(v, w); if (c !== v) el.setAttribute(a, c); } }));
  }
  function fixNode(x, w) { const v = x.nodeValue; if (!v || !HIT.test(v)) return; const p = x.parentElement; if (!p || p.closest(SKIP)) return; const c = conv(v, w, !/[а-яіїєґ]/i.test(v)); if (c !== v) x.nodeValue = c; }

  /* speech: the buddy and the lesson voices say the user's name too */
  const wrap = (o, k) => { const f = o && o[k]; if (typeof f !== "function" || f.__nb) return; const g = function (text, ...r) { const w = who(); return f.call(this, typeof text === "string" ? conv(text, w, !/[а-яіїєґ]/i.test(text)) : text, ...r); }; g.__nb = 1; o[k] = g; };
  const hookSpeech = () => { wrap(A, "speak"); wrap(window, "speak"); wrap(A.BUDDY, "say"); wrap(A.L, "sayOne"); };

  /* home: a never-started topic opens the lesson player */
  const started = id => { const u = (S().units || {})[id]; return !!u && (u.best != null || (u.exs && Object.keys(u.exs).length)); };
  function homeLesson(root) {
    (root.querySelectorAll ? root : document).querySelectorAll('#mHome [data-go^="u-"]').forEach(b => {
      const m = /^u-(.+)--text$/.exec(b.dataset.go || ""); if (!m || started(m[1]) || !(A.findUnit ? A.findUnit(m[1]) : true)) return;
      b.dataset.lesson = m[1]; b.removeAttribute("data-go");
    });
  }

  let q = new Set(), sched = false;
  const flush = () => { sched = false; hookSpeech(); const items = [...q]; q.clear(); items.forEach(n => { if (n.isConnected) walk(n); }); homeLesson(document); };
  new MutationObserver(ms => { for (const m of ms) { if (m.type === "characterData") q.add(m.target); else m.addedNodes.forEach(n => q.add(n)); } if (!sched) { sched = true; requestAnimationFrame(flush); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  setTimeout(() => { hookSpeech(); walk(document.body); homeLesson(document); }, 0);

  /* city: a brand-new player (0 stars) sees «Торкнись: тут перше завдання» over the glowing current-stage pin until the first tap */
  let CG = null, tapped = false, hint = null;
  if (A.City && A.City.setGame && !A.City.setGame.__nb) { const sg = A.City.setGame; A.City.setGame = function (g) { CG = g; return sg.apply(this, arguments); }; A.City.setGame.__nb = 1; }
  document.addEventListener("click", e => { if (CG && e.target && e.target.closest && e.target.closest("canvas, #gHud")) tapped = true; }, true);
  setInterval(() => {
    if (!CG && !hint || window.appPaused) return;
    const stars = (() => { try { return A.wallet ? A.wallet().stars : 1; } catch (e) { return 1; } })();
    const hb = (() => { const e = document.querySelector(".g-stats"); return e ? e.getBoundingClientRect().bottom : 0; })();
    const m = CG && !tapped && !stars && !document.querySelector("#gHud.in-house") ? (CG.markers || []).find(x => x.kind === "unit" && x.glow && x.sx > 10 && x.sx < innerWidth - 10 && x.sy > 0 && x.sy < innerHeight - 120) : null;
    if (!m) { if (hint) hint.hidden = true; return; }
    if (!hint) { hint = document.createElement("div"); hint.id = "nbHint"; document.body.appendChild(hint); }
    const under = m.sy - 40 < hb + 8, right = m.sx > innerWidth / 2, tx = !under ? "Торкнись: тут перше завдання" : right ? "Перше завдання: жовте «1» ↗" : "↖ Перше завдання: жовте «1»";
    if (hint.textContent !== tx) hint.textContent = tx;
    hint.classList.toggle("up", under); hint.hidden = false; const hw = hint.offsetWidth / 2 + 8, x0 = !under ? m.sx : right ? m.sx - 22 - hw : m.sx + 22 + hw, x = Math.max(hw, Math.min(innerWidth - hw, x0)); hint.style.left = x + "px"; hint.style.top = (under ? hb + 10 : m.sy - 58) + "px";
  }, 120);

  const css = document.createElement("style"); css.textContent = `
  .mh-stats button { flex-wrap: wrap; row-gap: 0; }
  .mh-stats button::after { content: attr(aria-label); flex-basis: 100%; text-align: center; font: 600 10px/1.2 Inter, system-ui, sans-serif; opacity: .62; text-transform: lowercase; }
  #nbHint { position: fixed; z-index: 60; transform: translate(-50%, -100%); padding: 7px 12px; border-radius: 999px; background: rgba(24,21,46,.82); border: 1px solid rgba(250,204,21,.7); color: #fff; font: 600 13px Inter, system-ui, sans-serif; white-space: nowrap; pointer-events: none; animation: nbPulse 1.4s ease-in-out infinite; }
  #nbHint[hidden] { display: none; } #nbHint.up { transform: translate(-50%, 0); }
  @keyframes nbPulse { 50% { box-shadow: 0 0 0 6px rgba(250,204,21,.18); } }
  @media (prefers-reduced-motion: reduce) { #nbHint { animation: none; } }`;
  document.head.appendChild(css);
  A.NEWBIE = { conv: (s, eng) => conv(s, who(), eng), who };
})();

/* 12-21 newbie test: on the first-visit name card the Lailish keyboard is open; a tap on «Він»/«Вона» closes it, the card jumps
   and the finger lifts somewhere else, so the choice was lost. The choice is made on pointerdown instead. */
(function () {
  document.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest("#mName [data-g]"); if (b) b.click(); }, true);
})();
