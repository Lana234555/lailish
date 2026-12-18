/* companion.js — the chosen character is the voice and the companion of the whole game.
   · every speak() in the app uses the chosen character's voice (no more default robot voice)
   · in the city and inside houses the character walks with Lana: talks (moving mouth), comments the tasks
   · after each answer the words of the task get 🔊 and ＋ (add to study)
   · brighter, animated characters; star characters shine silver and dance */
(() => {
  const A = window.APP; if (!A || !A.MASCOT) return;
  const $ = (s, r = document) => r.querySelector(s), esc = A.esc;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const MOUTH = { bip: 116, cat: 128, fox: 134, panda: 130, owl: 126, penguin: 126, artist: 136, music: 132, cloud: 142, dino: 130, classic: 102 };
  // look classes: live heroes draw their own animation (no extra fx); the former star trio keeps its premium dance look
  const tierOf = id => { if (/^3d-/.test(id)) return "free"; if (["owl", "artist", "dino"].includes(id)) return "star"; const t = A.MASCOT.tier(id); return t ? "coin" : "free"; };
  const nameOf = () => { try { return (A.S.profile && A.S.profile.name) || "Lana"; } catch (e) { return "Lana"; } };

  /* ---------- voice ---------- */
  let ttsP; const tts = () => ttsP || (ttsP = (window.claude && claude.use ? claude.use("tts").catch(() => null) : Promise.resolve(null)));
  tts();
  let run = 0, lastSpeak = 0;
  function browserSay(text, voice, rate) {
    return new Promise(res => {
      try {
        // Lana 12-18: English and Ukrainian parts each in a natural voice of their own language, no pitch tricks (voice.js)
        const idx = Math.max(0, ["buttery", "airy", "glassy", "rounded"].indexOf(voice));
        if (!window.browserVoiceOK || !window.browserVoiceOK()) { window.noVoiceHint && window.noVoiceHint(); res(); return; } // never a robot voice
        window.LVOICE.browserSay(text, idx, rate).then(res, res);
      } catch (e) { res(); }
    });
  }
  async function say(text, bub, keep) {
    text = String(text || "").replace(/\s+/g, " ").trim(); if (!text || (window.isMuted && window.isMuted())) return;
    const my = ++run; lastSpeak = Date.now(); if (!keep) queue.length = 0;
    const [voice, rate0] = A.MASCOT.voice(), rate = Math.min(1.4, Math.max(.75, (rate0 || 1) * .95));
    talk(true); if (bub !== false) bubble(bub || [text, ""]);
    if (A.L && A.L.sayOne && window.KOKORO) { try { await A.L.sayOne(text, voice, rate, true, A.MASCOT.id()); } catch (e) {} if (my === run) talk(false); return; } // Lana 12-18: the hero's own live voice (live.js sayHero)
    const t = await (window.isPhone && window.isPhone() ? Promise.race([tts(), new Promise(r => setTimeout(() => r(null), 2500))]) : tts()); let done = false;
    if (t) { try { const parts = A.chunks ? A.chunks(text) : [text]; await t.speak(window.LVOICE ? window.LVOICE.lines(text, voice, rate) : parts.map(p => ({ text: p, voice, language: "en", rate })), { voice, rate }); done = true; } catch (e) { done = !!(e && /stop|interrupt|replac|cancel|busy/i.test(e.code || "")); } }
    if (!done && my === run) await browserSay(text, voice, rate);
    if (my === run) talk(false);
  }
  A.speak = say; window.speak = say;
  // Lana 12-18: with the character muted, its own lines (greetings, cheers, comments) only show as text; words she taps still sound
  const buddySay = (text, bub, keep) => { if (get("lana-bdmute") === "1") { if (bub !== false) bubble(bub || [String(text || ""), ""]); return Promise.resolve(); } return say(text, bub, keep); };
  A.BUDDY = { say: buddySay, talk: on => talk(on) };

  /* auto comments: queued, each one can go stale */
  const queue = []; let busy = false;
  const muted = () => get("lana-bdmute") === "1";
  function comment(en, uk, opts = {}) {
    if (opts.voice === false || muted()) { bubble([en, uk]); if (!muted()) { talk(true); setTimeout(() => talk(false), 900 + en.length * 40); } return; }
    queue.push({ en, uk, ok: opts.ok || (() => true) }); pump();
  }
  async function pump() {
    if (busy) return; busy = true;
    while (queue.length) { const c = queue.shift(); if (!c.ok()) continue; const my = run + 1; await say(c.en, [c.en, c.uk], true); if (run !== my) break; }
    busy = false;
  }

  /* ---------- the buddy ---------- */
  let bd, fig, bub, bubT;
  function build() {
    bd = document.createElement("div"); bd.id = "buddy"; bd.hidden = true;
    bd.innerHTML = `<div class="bd-bub" hidden><b></b><small></small></div><div class="bd-fig" role="button" tabindex="0" aria-label="Мій персонаж: що робити?"></div>
      <div class="bd-tools"><button type="button" data-a="mute" aria-label="Вимкнути голос персонажа"></button><button type="button" data-a="hide" aria-label="Сховати персонажа">—</button></div>
      <button class="bd-show" type="button" aria-label="Показати персонажа" hidden></button>`;
    document.body.appendChild(bd); fig = $(".bd-fig", bd); bub = $(".bd-bub", bd);
    bd.addEventListener("click", e => {
      const b = e.target.closest("button[data-a]");
      if (b && b.dataset.a === "mute") { put("lana-bdmute", muted() ? "0" : "1"); if (muted()) { run++; queue.length = 0; talk(false); try { A.L && A.L.stopVoice && A.L.stopVoice(); } catch (x) {} try { window.KOKORO && KOKORO.stop(); } catch (x) {} try { speechSynthesis.cancel(); } catch (x) {} } /* Lana 12-18: mute stops the voice at once */ tools(); A.toast(muted() ? "Персонаж мовчить (лише підказки текстом)" : "Персонаж знову говорить"); return; }
      if (b && b.dataset.a === "hide") { put("lana-bdhide", "1"); paint(); A.toast("Персонаж сховався. Натисни 👋 знизу зліва, щоб повернути"); return; }
      if (e.target.closest(".bd-show")) { put("lana-bdhide", "0"); paint(); say(`I'm back, ${nameOf()}!`, [`I'm back, ${nameOf()}!`, "Я повернувся!"]); return; }
      if (e.target.closest(".bd-fig")) tipNow();
    });
    tools();
  }
  function tools() { const m = $("[data-a=mute]", bd); if (m) { m.textContent = muted() ? "🔇" : "🔊"; m.title = muted() ? "Увімкнути голос" : "Вимкнути голос"; } }
  let figId = "";
  function paintFig() {
    const id = A.MASCOT.id(); if (id === figId && fig.firstChild) return; figId = id;
    fig.innerHTML = A.MASCOT.svg("robot bd-svg") || "";
    const svg = $("svg", fig); if (svg) { svg.removeAttribute("role"); svg.removeAttribute("tabindex");
      const y = MOUTH[id] || 124; svg.insertAdjacentHTML("beforeend", `<g class="bd-mouth" transform="translate(110 ${y})"><ellipse class="mo" rx="10" ry="5" fill="#4a0d24" stroke="#1f0612" stroke-width="2"/><ellipse class="tg" cx="0" cy="2.5" rx="5.5" ry="2" fill="#fb7185"/></g>`); }
    bd.className = "t-" + tierOf(id);
  }
  function bubble([en, uk]) {
    if (!bd) return; $("b", bub).textContent = en; { const sm = $("small", bub); sm.textContent = uk || ""; sm.classList.add("tuk"); sm.classList.remove("on"); } /* Lana: translation hidden until tapped */ bub.hidden = false;
    clearTimeout(bubT); bubT = setTimeout(() => { if (!bd.classList.contains("talking")) bub.hidden = true; else bubT = setTimeout(() => bub.hidden = true, 4000); }, 6500 + en.length * 45);
  }
  function talk(on) { if (bd) bd.classList.toggle("talking", !!on); document.querySelectorAll("#robotHost").forEach(h => h.classList.toggle("talking", !!on)); }

  /* ---------- watching the game ---------- */
  const inCity = () => document.body.classList.contains("playing");
  let hudObs, lastQ = "", lastAns = "", lastRes = "", wasHouse = false, wasCity = false, idleT = 0, idleN = 0;
  const activePanel = () => { const h = $("#gHud"); if (!h) return null; const p = h.classList.contains("in-house") ? $("#ghBox", h) : $("#gPanel", h); return p && p.classList.contains("on") ? p : null; };
  const latin = s => { const m = String(s).match(/[A-Za-z][A-Za-z'’.,!?\- …_]*[A-Za-z.!?…_]/g); return m ? m.join(" ").trim() : ""; };
  const sayable = s => String(s).replace(/_{2,}|…{1,}|\.{3,}/g, " blank ").replace(/[«»"“”()\[\]/]/g, " ").replace(/\s+/g, " ").trim();
  const PRAISE = [["Great job!", "Чудово!"], ["Yes! That's right!", "Так! Правильно!"], ["Super, you got it!", "Супер, вийшло!"], ["Well done!", "Молодець!"], ["Perfect!", "Ідеально!"]];
  const OOPS = [["Not quite. Look at the green answer.", "Не зовсім. Подивись на зелену відповідь."], ["Almost! Remember this one.", "Майже! Запам'ятай цю."], ["No worries, we learn from mistakes.", "Нічого, на помилках вчимося."]];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const ROOM = { school: ["Welcome to school! Let's learn together.", "Ласкаво просимо до школи! Вчимося разом."], library: ["Shh, this is the library. Let's read and learn!", "Тсс, це бібліотека. Читаймо й вчимося!"], music: ["The music room! Let's learn with a song in our heads.", "Музичний клас! Вчимося з музикою в голові."], cafe: ["A cosy café! Let's chat in English.", "Затишне кафе! Поговорімо англійською."], shop: ["Welcome to the shop! Let's practise words.", "Це магазин! Тренуємо слова."], gallery: ["An art gallery! You love drawing, right?", "Галерея! Ти ж любиш малювати?"], radio: ["The radio studio. Listen carefully!", "Радіостудія. Слухай уважно!"], stage: ["The stage is yours! Speak up!", "Сцена твоя! Говори сміливо!"], sport: ["The gym! Let's train your weak words.", "Спортзал! Тренуємо слабкі слова."] };
  const TIPS = [["Tap a number on a house to open a task.", "Натисни на номер на будинку — відкриється завдання."], ["Each right answer gives 1 coin. New stars give more!", "Кожна правильна відповідь — 1 🪙. Нові зірки дають більше!"], ["Stars raise your rank and open special characters.", "Зірки піднімають твій ранг і відкривають особливих персонажів."], ["Tap any English word to see what it means.", "Натисни на будь-яке англійське слово, щоб побачити переклад."], ["Tap me any time for a hint!", "Натисни на мене, щоб отримати підказку!"]];
  function tipNow() { const p = activePanel(); if (p && p.querySelector(".gq-opt") && !p.querySelector(".gq-opt.ok")) return say("Read the question, choose an answer and press Check.", ["Read the question, choose an answer and press Check.", "Прочитай питання, обери відповідь і натисни «Перевірити»."]);
    const t = pick(TIPS); say(t[0], t); }

  function onGame() {
    const p = activePanel(), h = $("#gHud"), house = !!(h && h.classList.contains("in-house"));
    if (house && !wasHouse) { const room = $("#gHouse .gh-room"), sc = room ? ([...room.classList].find(c => c.startsWith("sc-")) || "sc-school").slice(3) : "school"; const r = ROOM[sc] || ROOM.school; lastQ = ""; comment(r[0], r[1]); }
    wasHouse = house; place(p);
    if (!p) return;
    p.querySelectorAll(".gq-say").forEach(x => wrapIn(x, x.dataset.s));
    const q = p.querySelector(".gq-q");
    if (q) {
      const key = q.textContent + "|" + p.querySelectorAll(".gq-dots i.ok,.gq-dots i.no").length;
      if (key !== lastQ) { lastQ = key; lastAns = ""; const qt = q.textContent, en = latin(qt), ukish = /[а-яіїєґ]/i.test(qt.replace(/«[^»]*»/g, ""));
        if (en && en.split(" ").length >= 2 && !ukish) comment(sayable(en), "Прочитай і обери відповідь", { ok: () => document.body.contains(q) && !p.querySelector(".gq-opt.ok") });
        else comment(pick([["Choose the right answer!", "Обери правильну відповідь!"], ["You can do it!", "У тебе вийде!"], ["Think and choose.", "Подумай і обери."]])[0], "Обери відповідь", { voice: false });
        chips(p, q, false); }
      const ok = p.querySelector(".gq-opt.ok");
      if (ok && lastAns !== lastQ) { lastAns = lastQ; const wrong = !!p.querySelector(".gq-opt.no"), line = (A.PERSONA && A.PERSONA.line(A.MASCOT.id(), !wrong)) || (wrong ? pick(OOPS) : pick(PRAISE));
        const fresh = Date.now() - lastSpeak < 500; comment(line[0], line[1], { voice: !fresh }); chips(p, q, true); }
    }
    const res = p.querySelector(".gq-result");
    if (res && !res.classList.contains("gq-talk") && lastRes !== res.textContent) { lastRes = res.textContent; lastQ = ""; const big = (res.querySelector(".gq-big") || {}).textContent || "", m = big.match(/(\d+)\s*\/\s*(\d+)/);
      if (m) { const r = +m[1], n = +m[2]; const en = r === n ? `Amazing! ${r} out of ${n}!` : r / n >= .6 ? `Well done! ${r} out of ${n}.` : `Good try! ${r} out of ${n}. Let's practise again.`; comment(en, r === n ? "Неймовірно! Усе правильно!" : r / n >= .6 ? "Молодець!" : "Гарна спроба! Потренуймося ще."); } }
    if (!res) lastRes = "";
  }
  function place(p) {
    if (!bd || bd.hidden) return; let b = 12;
    let room = true; if (p && innerWidth < 700) { const r = p.getBoundingClientRect(); if (r.height) { b = Math.max(12, innerHeight - r.top + 6); room = r.top > 150; } } bd.style.visibility = room ? "" : "hidden";
    bd.style.bottom = b + "px"; bd.classList.toggle("over", !!p && innerWidth < 700);
  }

  /* ---------- every English word in a city task is tappable → word card (🔊, Вчити, Знаю) ---------- */
  function wrapIn(el, ctx) {
    if (!el || el.dataset.bdw) return; el.dataset.bdw = 1;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(".w, .gq-tr, .tr-line, .gq-uk, .gq-ava, .gq-name") ? NodeFilter.FILTER_REJECT : /[A-Za-z]{2}/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
    ns.forEach(n => { const t = document.createElement("template"); t.innerHTML = A.tokenize(n.nodeValue); n.replaceWith(t.content); });
    if (ctx) { el.classList.add("sent"); el.dataset.s = ctx; }
  }
  function chips(p, q, after) {
    const en = latin(q.textContent); wrapIn(q, en);
    if (after) p.querySelectorAll(".gq-opt").forEach(o => { if (/[A-Za-z]{2}/.test(o.textContent)) { wrapIn(o, en.replace(/_{2,}|…/, o.textContent.trim())); o.classList.add("bd-tapable"); } });
    if (!p.querySelector(".bd-hint") && p.querySelector(".w")) { const h = document.createElement("div"); h.className = "bd-hint"; h.textContent = "👆 Натисни на будь-яке англійське слово: переклад, вимова, «Вчити»."; (p.querySelector(".gq-next") || q).insertAdjacentElement("afterend", h); }
  }
  /* ---------- loop: show in the city, greet, idle tips ---------- */
  function paint() {
    if (!bd) build(); const city = inCity(), hidden = get("lana-bdhide") === "1";
    bd.hidden = !city; if (!city) { bd.classList.remove("hid"); return; }
    paintFig(); bd.classList.toggle("hid", hidden); $(".bd-show", bd).hidden = !hidden; $(".bd-show", bd).textContent = "👋";
  }
  function tick() {
    const city = inCity(); paint();
    if (city && !wasCity) { lastQ = ""; idleN = 0; idleT = Date.now();
      const h = $("#gHud"); if (h && !hudObs) { hudObs = new MutationObserver(() => { clearTimeout(tick.t); tick.t = setTimeout(onGame, 60); }); hudObs.observe(h, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }); }
      setTimeout(() => { if (inCity() && !activePanel()) comment(`Hi ${nameOf()}! I'm with you in the city. Let's do a task!`, "Привіт! Я з тобою в місті. Зробимо завдання!"); }, 1400); }
    if (!city && wasCity) { queue.length = 0; if (bd) bub.hidden = true; }
    wasCity = city;
    if (city && get("lana-bdhide") !== "1") { place(activePanel()); if (activePanel()) idleT = Date.now(); else if (Date.now() - idleT > 50000 && idleN < 4) { idleT = Date.now(); idleN++; const t = pick(TIPS); comment(t[0], t[1], { voice: idleN === 1 }); } }
  }
  setInterval(tick, 500); addEventListener("resize", () => place(activePanel()));

  /* home mascot: tier glow + talking mouth class */
  const origHome = A.onHome;
  A.onHome = () => { try { origHome && origHome(); } catch (e) {} const h = $("#robotHost"); if (h) { ["t-free", "t-coin", "t-star"].forEach(c => h.classList.remove(c)); h.classList.add("t-" + tierOf(A.MASCOT.id())); } };

  const addMouth = (svg, id) => { if (!svg || svg.querySelector(".bd-mouth")) return; const y = MOUTH[id] || 124; svg.insertAdjacentHTML("beforeend", `<g class="bd-mouth" transform="translate(110 ${y})"><ellipse class="mo" rx="10" ry="5" fill="#4a0d24" stroke="#1f0612" stroke-width="2"/><ellipse class="tg" cx="0" cy="2.5" rx="5.5" ry="2" fill="#fb7185"/></g>`); };
  let mq = 0; new MutationObserver(() => { if (mq) return; mq = requestAnimationFrame(() => { mq = 0; document.querySelectorAll(".m-card[data-m] svg.robot").forEach(s => addMouth(s, s.closest(".m-card").dataset.m)); const h = document.querySelector("#robotHost svg.robot"); if (h) addMouth(h, A.MASCOT.id()); }); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", e => { const b = e.target.closest(".m-say"); if (!b) return; const card = b.closest(".m-card"); document.querySelectorAll(".m-card.talking").forEach(x => x.classList.remove("talking")); if (!card) return; card.classList.add("talking"); clearTimeout(card._t); card._t = setTimeout(() => card.classList.remove("talking"), 3800); }, true);
  /* mascot page: animate only the cards on screen (weak phones) */
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("m-off", !e.isIntersecting)), { rootMargin: "80px" });
    new MutationObserver(() => document.querySelectorAll(".m-card:not([data-io])").forEach(c => { c.dataset.io = 1; io.observe(c); })).observe(document.getElementById("view") || document.body, { childList: true, subtree: true }); }
  /* ---------- styles ---------- */
  const STAR = ["owl", "artist", "dino"], COIN = ["fox", "panda", "penguin", "music"];
  const css = document.createElement("style"); css.textContent = `
  .robot { filter: saturate(1.35) brightness(1.08) contrast(1.04) drop-shadow(0 26px 26px rgba(0,0,0,.4)); }
  .t-coin .robot, ${COIN.map(i => `.m-card[data-m=${i}] .robot`).join(",")} { filter: saturate(1.45) brightness(1.1) drop-shadow(0 0 10px rgba(253,224,71,.7)); }
  .t-star .robot, ${STAR.map(i => `.m-card[data-m=${i}] .robot`).join(",")} { animation: bdDance 3.2s ease-in-out infinite; transform-origin: 50% 90%; filter: saturate(1.55) brightness(1.16) drop-shadow(0 0 8px #fff) drop-shadow(0 0 22px rgba(199,210,254,.95)); }
  ${[...STAR, ...COIN].map(i => `.m-card[data-m=${i}] .m-pic`).join(",")}, .t-star .bd-fig, .t-coin .bd-fig { position: relative; }
  ${[...STAR, ...COIN].map(i => `.m-card[data-m=${i}] .m-pic::after`).join(",")}, .t-star .bd-fig::after, .t-coin .bd-fig::after, #robotHost.t-star::after, #robotHost.t-coin::after { content: ""; position: absolute; inset: 4% 8%; border-radius: 50%; background: radial-gradient(circle, rgba(253,224,71,.4), transparent 65%); pointer-events: none; z-index: -1; animation: bdPulse 2.6s ease-in-out infinite; will-change: opacity, transform; }
  ${STAR.map(i => `.m-card[data-m=${i}] .m-pic::after`).join(",")}, .t-star .bd-fig::after, #robotHost.t-star::after { background: radial-gradient(circle, rgba(255,255,255,.55), rgba(199,210,254,.35) 40%, transparent 68%); }
  ${STAR.map(i => `.m-card[data-m=${i}]`).join(",")} { background-image: linear-gradient(135deg, rgba(226,232,240,.22), rgba(148,163,184,.08) 40%, rgba(241,245,249,.25) 60%, rgba(148,163,184,.08)); border-color: rgba(226,232,240,.55) !important; }
  .m-card.m-off *, .m-card.m-off *::before, .m-card.m-off *::after { animation-play-state: paused !important; }
  .m-card.locked .m-pic { filter: none !important; opacity: 1 !important; }
  ${[...STAR, ...COIN].map(i => `.m-card[data-m=${i}] .robot`).join(",")} { filter: saturate(1.6) brightness(1.18) contrast(1.05) drop-shadow(0 0 10px rgba(255,255,255,.55)); }
  .robot .arm { transform-box: fill-box; }
  .robot .arm.l { transform-origin: 90% 10%; } .robot .arm.r { transform-origin: 10% 10%; }
  .t-star .robot .arm.l, ${STAR.map(i => `.m-card[data-m=${i}] .robot .arm.l`).join(",")} { animation: bdWaveL 1.4s ease-in-out infinite alternate; }
  .t-star .robot .arm.r, ${STAR.map(i => `.m-card[data-m=${i}] .robot .arm.r`).join(",")} { animation: bdWaveR 1.7s ease-in-out infinite alternate; }
  .talking .robot .arm.l, #buddy.talking .arm.l { animation: bdWaveL .5s ease-in-out infinite alternate !important; } .talking .robot .arm.r, #buddy.talking .arm.r { animation: bdWaveR .6s ease-in-out infinite alternate !important; }
  @keyframes bdWaveL { from { transform: rotate(8deg); } to { transform: rotate(-26deg); } }
  @keyframes bdWaveR { from { transform: rotate(-8deg); } to { transform: rotate(26deg); } }
  .bd-mouth { opacity: 0; } .bd-mouth .mo, .bd-mouth .tg { transform-box: fill-box; transform-origin: center; }
  .t-star .bd-mouth, ${STAR.map(i => `.m-card[data-m=${i}] .bd-mouth`).join(",")} { animation: bdChat 4.2s steps(1) infinite; }
  .t-star .bd-mouth .mo, .t-star .bd-mouth .tg, ${STAR.map(i => `.m-card[data-m=${i}] .bd-mouth .mo, .m-card[data-m=${i}] .bd-mouth .tg`).join(",")} { animation: bdTalk .2s ease-in-out infinite alternate; }
  .talking .bd-mouth { opacity: 1 !important; animation: none !important; } .talking .bd-mouth .mo, .talking .bd-mouth .tg { animation: bdTalk .2s ease-in-out infinite alternate !important; }
  @keyframes bdChat { 0% { opacity: 1; } 45% { opacity: 0; } 70% { opacity: 1; } 85% { opacity: 0; } }
  .m-card.m-off .robot .arm, .m-card.m-off .bd-mouth, .m-card.m-off .bd-mouth * { animation-play-state: paused !important; }
  @keyframes bdPulse { 0%,100% { opacity: .55; transform: scale(.92); } 50% { opacity: 1; transform: scale(1.06); } }
  @keyframes bdDance { 0%,100% { transform: translateY(0) rotate(0); } 15% { transform: translateY(-14px) rotate(-5deg) scale(1.03); } 30% { transform: translateY(0) rotate(0); } 45% { transform: translateY(-8px) rotate(5deg); } 60% { transform: translateY(0) rotate(0); } 80% { transform: translateY(-4px) rotate(-2deg); } }
  @keyframes bdSpark { 0%,100% { opacity: .35; transform: scale(.94) rotate(0); } 50% { opacity: 1; transform: scale(1.05) rotate(4deg); } }
  .lowfx .robot { filter: none !important; } 
  #buddy { position: fixed; left: 12px; bottom: 12px; z-index: 40; width: 108px; pointer-events: none; transition: bottom .35s ease; font-family: Inter, system-ui, sans-serif; }
  #buddy[hidden] { display: none; }
  #buddy .bd-fig { pointer-events: auto; cursor: pointer; position: relative; }
  #buddy .bd-svg { width: 100%; height: auto; display: block; cursor: pointer; }
  #buddy .bd-mouth { opacity: 0; transition: opacity .15s; }
  #buddy.talking .bd-mouth { opacity: 1; } #buddy.talking .bd-mouth .mo, #buddy.talking .bd-mouth .tg { animation: bdTalk .22s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
  #buddy.talking .bd-svg { animation: bdNod .5s ease-in-out infinite alternate !important; }
  @keyframes bdTalk { from { transform: scaleY(.25); } to { transform: scaleY(1.25); } }
  @keyframes bdNod { from { transform: translateY(0) rotate(-1.5deg); } to { transform: translateY(-4px) rotate(1.5deg); } }
  #buddy .bd-bub { position: absolute; left: 92%; bottom: 62%; width: max-content; max-width: min(300px, calc(100vw - 140px)); padding: 9px 13px; border-radius: 16px 16px 16px 4px; background: rgba(255,255,255,.95); color: #1e1b4b; box-shadow: 0 10px 30px rgba(0,0,0,.35); pointer-events: auto; animation: bdPop .25s ease; }
  #buddy .bd-bub b { display: block; font: 700 14px/1.3 Inter, sans-serif; } #buddy .bd-bub small { display: block; margin-top: 3px; font-size: 12px; color: #6d28d9; } #buddy .bd-bub small:empty { display: none; }
  @keyframes bdPop { from { transform: scale(.7) translateY(8px); opacity: 0; } }
  #buddy .bd-tools { position: absolute; left: 0; bottom: -4px; display: flex; gap: 4px; pointer-events: auto; opacity: .85; }
  #buddy .bd-tools button, #buddy .bd-show { width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(255,255,255,.3); background: rgba(18,16,34,.8); color: #fff; font-size: 13px; cursor: pointer; display: grid; place-items: center; padding: 0; }
  #buddy .bd-show[hidden] { display: none !important; }
  #buddy.hid .bd-fig, #buddy.hid .bd-bub, #buddy.hid .bd-tools { display: none !important; } #buddy .bd-show { pointer-events: auto; width: 44px; height: 44px; font-size: 20px; }
  #buddy.t-star .bd-svg { filter: drop-shadow(0 0 8px #fff) drop-shadow(0 0 22px rgba(199,210,254,.95)); }
  #buddy.t-coin .bd-svg { filter: drop-shadow(0 0 10px rgba(253,224,71,.8)); }
  #robotHost.talking .robot .eyes { animation: none; }
  .bd-hint { margin-top: 10px; font-size: 12px; opacity: .7; } .gq .w { cursor: pointer; border-bottom: 1.5px dotted rgba(255,255,255,.45); } .gq .w:hover { background: rgba(255,255,255,.16); } .gq-opt.bd-tapable .w { border-bottom-color: rgba(255,255,255,.7); }
  .bd-words { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 10px 0 4px; }
  .bd-words .bd-wl { width: 100%; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; opacity: .7; }
  .bd-w { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 999px; background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.18); }
  .bd-w button { width: 30px; height: 30px; border-radius: 50%; border: 0; background: rgba(255,255,255,.14); color: #fff; font-size: 14px; cursor: pointer; padding: 0; flex: none; }
  .bd-w button:hover { background: rgba(167,139,250,.5); } .bd-w .bd-wa.on { background: rgba(94,234,212,.35); }
  .bd-wt { padding: 0 6px; font-weight: 600; font-size: 14px; line-height: 1.15; } .bd-wt small { display: block; font-weight: 400; font-size: 11px; opacity: .75; }
  @media (max-width: 700px) { #buddy { width: 78px; left: 6px; } #buddy .bd-bub { bottom: 70%; } #buddy.over .bd-tools { display: none; } }
  @media (prefers-reduced-motion: reduce) { .robot, #buddy .bd-svg, #buddy .bd-mouth * { animation: none !important; } }`;
  document.head.appendChild(css);
})();
