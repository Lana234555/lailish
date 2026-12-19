/* Live features, part 2: AI chat, speaking with word-by-word check, listening situations, songs. */
(() => {
"use strict";
const A = window.APP; if (!A || !A.L) return;
const { C, $, esc, norm, shuffle, today, persist, bump, addWord, wordKey, speak, toast, ICON, go, EXTRA, UNIT_TABS } = A;
const { ai, aiErr, sayOne, sayLines, stopVoice, bindMic, hasMic, MIC, load, save, split } = A.L;
const STOP = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`;
const SEND = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2-7z"/></svg>`;
const lvlPick = (id, cur) => `<div class="seg" id="${id}">${["A2", "B1", "B2", "C1"].map(l => `<button data-l="${l}" aria-pressed="${l === cur}">${l}</button>`).join("")}</div>`;
/* Lana 12-17: practice follows HER level (A2–C1 here). Another level picked here is only for this visit: not saved, so nothing jumps to C1 later. */
const myPLv = () => { let g = "A2"; try { g = (A.gLevel && A.gLevel()) || "A2"; } catch (e) {} return g === "A1" ? "A2" : g === "C2" ? "C1" : g; };
let LV = myPLv(), lvPicked = false;
addEventListener("hashchange", () => { if (!lvPicked) LV = myPLv(); });
const bindLvl = (el, cb) => { el.onclick = e => { const b = e.target.closest("[data-l]"); if (!b) return; LV = b.dataset.l; lvPicked = LV !== myPLv(); el.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); cb && cb(); }; };

/* ================= AI chat ================= */
const PERSONAS = {
  mia: { name: "Mia", who: "26, фронтенд-розробниця з Лондона, грає на синтезаторі", voice: "airy", desc: "a 26-year-old front-end developer from London who plays synths in a small indie band" },
  jay: { name: "Jay", who: "29, музичний продюсер з Манчестера", voice: "rounded", desc: "a 29-year-old music producer from Manchester, chill and funny, loves vinyl and football" },
  sam: { name: "Sam", who: "24, ілюстраторка з Нью-Йорка", voice: "glassy", desc: "a 24-year-old illustrator from New York who draws comics and posts on Instagram" }
};
const SCEN = [["🎧", "Улюблена музика", "Chat about our favourite music, songs and concerts"], ["💻", "Мій сайт", "I am building a website and want feedback on it"], ["✏️", "Малювання", "Talk about drawing, sketchbooks and art"],
  ["☕", "Кав'ярня", "Small talk at a café, ordering and chatting"], ["✈️", "Подорож", "Planning a trip together"], ["🗓", "Мій день", "Just chatting about my day, like friends texting"]];
let chat = load("lana-chat", { p: "mia", msgs: [] });
EXTRA.chat = host => {
  const P = PERSONAS[chat.p] || PERSONAS.mia;
  host.innerHTML = `<div class="chatbox">
   <div><div class="row" style="justify-content:space-between"><div><h1 class="page-h" style="font-size:clamp(22px,2.6vw,32px)">Чат з <span class="gtxt">${P.name}</span></h1><p class="muted" style="margin:2px 0 0;font-size:12.5px">${esc(P.who)}. Пише як жива людина: коротко, зі сленгом. Твої помилки виправляються під повідомленням.</p></div>
   <div class="row"><div class="seg" id="chP">${Object.entries(PERSONAS).map(([k, p]) => `<button data-p="${k}" aria-pressed="${k === chat.p}">${p.name}</button>`).join("")}</div>${lvlPick("chL", LV)}<button class="btn small ghost" id="chNew">Нова розмова</button></div></div>
   <div class="row" style="margin-top:10px" id="chS">${SCEN.map(([e, t], k) => `<button class="wchip" data-s="${k}">${e} ${t}</button>`).join("")}</div></div>
   <div class="msgs" id="msgs" aria-live="polite"></div>
   <form class="composer" id="chF"><button type="button" class="micbtn" id="chMic" aria-label="Говорити" ${hasMic() ? "" : "hidden"}>${MIC}</button><textarea id="chT" rows="1" placeholder="Write in English… (Enter — надіслати)"></textarea><button class="micbtn" style="background:var(--grad);color:var(--acc-ink);border:0" aria-label="Надіслати">${SEND}</button></form>
   <label class="muted" style="font-size:12px"><input type="checkbox" id="chAuto" ${load("lana-chatsay", true) ? "checked" : ""}> Озвучувати відповіді</label></div>`;
  const M = $("#msgs"), T = $("#chT");
  const draw = () => {
    M.innerHTML = chat.msgs.length ? chat.msgs.map((m, k) => m.r === "me"
      ? `<div class="msg me">${esc(m.t)}</div>${m.fix && m.fix.length ? `<div class="fixes">${m.fix.map(f => `<div><s>${esc(f.wrong)}</s> → <ins>${esc(f.right)}</ins>${f.note ? ` <span class="muted">· ${esc(f.note)}</span>` : ""}</div>`).join("")}</div>` : ""}`
      : `<div class="msg ai"><div class="sent" data-s="${esc(m.t)}" style="font-size:14.5px;line-height:1.5;font-family:var(--f-ui)">${A.tokenize(m.t)}</div><div class="ua" hidden>${esc(m.uk || "")}</div>${m.w && m.w.length ? `<div class="chiplist" style="margin-top:8px">${m.w.map(w => `<button class="wchip" data-add="${esc(w.en)}" data-uk="${esc(w.uk)}">+ ${esc(w.en)} <small>${esc(w.uk)}</small></button>`).join("")}</div>` : ""}<div class="tools"><button data-say="${k}">🔊 Озвучити</button><button data-tr="${k}">Переклад</button></div></div>`).join("")
      : `<div class="empty-state"><p>Обери тему вгорі або просто напиши «Hi!». ${P.name} відповідає так, як пишуть у месенджерах.</p></div>`;
    M.scrollTop = M.scrollHeight;
  };
  draw();
  const send = async text => {
    text = text.trim(); if (!text) return;
    chat.msgs.push({ r: "me", t: text }); save("lana-chat", chat); draw();
    const wait = document.createElement("div"); wait.className = "typing"; wait.textContent = `${P.name} друкує…`; M.appendChild(wait); M.scrollTop = M.scrollHeight;
    const hist = chat.msgs.slice(-14).map(m => (m.r === "me" ? "Lana: " : P.name + ": ") + m.t).join("\n");
    try {
      const r = await ai(`You are ${P.name}, ${P.desc}. You are texting with Lana, a Ukrainian woman learning English (level ${LV}) who loves music, building websites and drawing. Talk like a real person texting a friend: modern casual English, contractions, natural slang and idioms where they fit (but keep it understandable for ${LV}), short messages (1-3 sentences), ask follow-up questions, show personality. Never lecture, never mention you are an AI or a teacher.
Conversation so far:
${hist}

Now reply to Lana's last message. Also check Lana's LAST message for English mistakes (grammar, word choice, unnatural phrasing). Return JSON only:
{"reply": "your text message", "reply_uk": "Ukrainian translation of your reply", "fixes": [{"wrong": "exact wrong fragment from Lana's message", "right": "corrected fragment", "note": "very short explanation in Ukrainian"}], "words": [{"en": "useful word or slang from YOUR reply", "uk": "Ukrainian"}]}
"fixes" is [] if her message is fine. "words": 0-3 items.`, { modelTier: "default" });
      wait.remove();
      const me = chat.msgs[chat.msgs.length - 1]; me.fix = Array.isArray(r.fixes) ? r.fixes.filter(f => f && f.wrong && f.right).slice(0, 4) : [];
      chat.msgs.push({ r: "ai", t: String(r.reply || "…"), uk: r.reply_uk || "", w: Array.isArray(r.words) ? r.words.filter(w => w && w.en).slice(0, 3) : [] });
      chat.msgs = chat.msgs.slice(-60); save("lana-chat", chat); bump("chat"); persist(); draw();
      if ($("#chAuto") && $("#chAuto").checked) sayOne(chat.msgs[chat.msgs.length - 1].t, P.voice);
    } catch (e) { wait.textContent = e && e.code === "unavailable" ? "AI тут недоступний." : "Не вдалося отримати відповідь. Спробуй ще раз."; }
  };
  $("#chF").onsubmit = e => { e.preventDefault(); const t = T.value; T.value = ""; send(t); };
  T.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#chF").requestSubmit(); } };
  M.onclick = e => {
    const s = e.target.closest("[data-say]"); if (s) sayOne(chat.msgs[s.dataset.say].t, P.voice);
    const t = e.target.closest("[data-tr]"); if (t) { const ua = t.closest(".msg").querySelector(".ua"); ua.hidden = !ua.hidden; }
    const a = e.target.closest("[data-add]"); if (a) { addWord(a.dataset.add, a.dataset.uk); a.classList.add("on"); }
  };
  $("#chP").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; chat = { p: b.dataset.p, msgs: [] }; save("lana-chat", chat); EXTRA.chat(host); };
  bindLvl($("#chL"));
  $("#chNew").onclick = () => { chat.msgs = []; save("lana-chat", chat); draw(); };
  $("#chS").onclick = e => { const b = e.target.closest("[data-s]"); if (!b) return; const s = SCEN[b.dataset.s]; send(`(Topic: ${s[2]}) Hi ${P.name}!`); };
  $("#chAuto").onchange = e => save("lana-chatsay", e.target.checked);
  bindMic($("#chMic"), { partial: t => { T.value = t; }, done: t => { T.value = t; T.focus(); } });
};

/* ================= Speaking: read aloud, get word-by-word check ================= */
const CONTR = { "i'm": "i am", "you're": "you are", "it's": "it is", "that's": "that is", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not", "i've": "i have", "i'll": "i will", "isn't": "is not", "aren't": "are not", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "let's": "let us", "i'd": "i would", "wasn't": "was not", "there's": "there is", "what's": "what is" };
const NUM = { "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten" };
const toks = s => norm(s).replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || NUM[w] || w).split(" "));
function compare(target, heard) {
  const words = target.split(/\s+/).filter(Boolean), per = words.map(w => toks(w)), flat = [], owner = [];
  per.forEach((ts, i) => ts.forEach(t => { flat.push(t); owner.push(i); }));
  const h = toks(heard), m = flat.length, n = h.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = flat[i] === h[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const okT = new Array(m).fill(false), okH = new Array(n).fill(false);
  for (let i = 0, j = 0; i < m && j < n;) { if (flat[i] === h[j]) { okT[i] = okH[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  const wordOk = words.map((_, i) => per[i].length === 0 || per[i].every((_, k) => okT[owner.indexOf(i) + k]));
  const missed = words.filter((w, i) => !wordOk[i]);
  return { html: words.map((w, i) => `<span class="${per[i].length ? (wordOk[i] ? "ok" : "miss") : ""}">${esc(w)}</span>`).join(" "), heardHtml: h.map((w, j) => okH[j] ? esc(w) : `<span class="extra">${esc(w)}</span>`).join(" "), pct: m ? Math.round(okT.filter(Boolean).length / m * 100) : 0, missed };
}
A.SPEAK_CMP = compare;
function mountSpeak(P, sentences, opts = {}) {
  if (!sentences.length) { P.innerHTML = `<p class="muted">Немає речень для читання.</p>`; return; }
  let i = 0, tries = 0;
  const draw = () => {
    const s = sentences[i];
    P.innerHTML = `<div style="max-width:820px"><div class="row" style="justify-content:space-between"><span class="lbl">Речення ${i + 1}/${sentences.length}</span><span class="row"><button class="btn small ghost" id="spPrev">←</button><button class="btn small ghost" id="spNext">→</button></span></div>
      <div class="say-target" id="spT" style="margin-top:12px">${esc(s)}</div>
      <div class="row" style="margin-top:16px"><button class="btn ghost" id="spPlay">${ICON.speak.replace("<svg", '<svg width="16" height="16"')} Послухати</button><button class="btn ghost" id="spSlow">Повільно</button>
      <button class="btn accent" id="spMic" ${hasMic() ? "" : "hidden"}>${MIC.replace("<svg", '<svg width="16" height="16"')} Прочитати вголос</button></div>
      <form class="vd-form" id="spF" style="margin-top:12px" ${hasMic() ? "hidden" : ""}><input placeholder="Впиши речення" autocomplete="off" autocapitalize="off" lang="en"><button class="btn accent">Перевірити</button></form>
      <div class="heard" id="spH"></div><div id="spR" style="margin-top:12px"></div>
      ${hasMic() ? `<button class="btn small ghost" id="spType" style="margin-top:10px">Ввести текстом</button>` : ""}</div>`;
    $("#spPlay", P).onclick = () => sayOne(s, "buttery", 1); $("#spSlow", P).onclick = () => sayOne(s, "buttery", .72);
    $("#spPrev", P).onclick = () => { i = (i - 1 + sentences.length) % sentences.length; tries = 0; draw(); };
    $("#spNext", P).onclick = () => { i = (i + 1) % sentences.length; tries = 0; draw(); };
    const t = $("#spType", P); if (t) t.onclick = () => { $("#spF", P).hidden = false; t.hidden = true; };
    const check = heard => {
      const r = compare(s, heard); tries++;
      $("#spT", P).innerHTML = r.html; $("#spH", P).innerHTML = `Почуто: ${r.heardHtml || "—"}`;
      bump("speak"); persist();
      $("#spR", P).innerHTML = r.pct >= 95
        ? `<div class="rulebox" style="background:rgba(94,234,212,.1);border-color:rgba(94,234,212,.4)"><b>${r.pct}% · Чудово звучить!</b><div class="row"><button class="btn small accent" id="spGo">Наступне речення →</button></div></div>`
        : `<div class="rulebox"><b>${r.pct}% · Завдання: повтори ще раз</b><div>Попрацюй над: ${r.missed.map(w => `<button class="wchip" data-w="${esc(w)}">🔊 ${esc(w)}</button>`).join(" ")}</div><div class="muted" style="font-size:12.5px">Послухай ці слова, потім натисни «Прочитати вголос» і скажи все речення повільно й чітко.${tries >= 3 ? " Можна перейти далі, повернешся пізніше." : ""}</div>
          <div class="row"><button class="btn small ghost" id="spMiss">Послухати проблемні слова</button>${tries >= 2 ? `<button class="btn small ghost" id="spGo">Далі →</button>` : ""}</div></div>`;
      const g = $("#spGo", P); if (g) g.onclick = () => { i = (i + 1) % sentences.length; tries = 0; draw(); };
      const mm = $("#spMiss", P); if (mm) mm.onclick = () => sayLines(r.missed.map(w => ({ text: w.replace(/[^A-Za-z' -]/g, ""), voice: "buttery" })), .8);
      $("#spR", P).onclick = e => { const w = e.target.closest("[data-w]"); if (w) sayOne(w.dataset.w.replace(/[^A-Za-z' -]/g, ""), "buttery", .8); };
    };
    $("#spF", P).onsubmit = e => { e.preventDefault(); check(e.currentTarget.querySelector("input").value); };
    const mb = $("#spMic", P);
    bindMic(mb, { partial: t => { $("#spH", P).textContent = "Слухаю: " + t; }, done: check });
  };
  draw();
}
const FREE_TOPICS = ["Describe your favourite song and why you love it.", "Tell me about a website you would like to build.", "Describe a picture you drew recently.", "What did you do last weekend?", "What will your life be like in five years?", "Compare Kyiv with another city you know.", "Talk about your morning routine.", "Which app could you not live without and why?"];
EXTRA.speak = host => {
  LV = myPLv(); lvPicked = false; /* Lana 12-19: no level picker, the platform knows her level from progress */
  const sent = () => C.levels.filter(l => l.id === LV || (LV === "A2" && l.id === "A1")).flatMap(l => l.units.flatMap(u => u.text.paras.flatMap(p => p[0].split(/(?<=[.!?])\s+/)))).filter(s => s.split(" ").length >= 5 && s.split(" ").length <= 18);
  host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Говоріння</h1><p class="lead">Читай речення вголос: кожне слово перевіряється, проблемні підсвічуються, і ти отримуєш завдання повторити. Або говори вільно на тему, і AI виправить помилки.</p></div></div>
  <div class="seg" id="spMode" style="margin-top:16px"><button data-m="plan" aria-pressed="true">Тема дня</button><button data-m="read">Вголос</button><button data-m="free">Розмова</button><button data-m="own">Своє</button></div>
  <div class="panel" id="spP" style="margin-top:12px"></div>`;
  let mode = "plan";
  const P = $("#spP");
  const run = () => {
    if (mode === "plan") { /* Lana 12-19: «Тема дня» = ready-made plan of 5 steps (speakplan.js, loader bundle "speakplan") */
      P.innerHTML = `<div class="ld-wait" role="status"><i></i><span>Завантажую тему…</span></div>`;
      (function w(k) { return A.need ? A.need("speakplan") : k > 100 ? Promise.resolve() : new Promise(r => setTimeout(r, 60)).then(() => w(k + 1)); })(0).then(() => { if (mode === "plan" && P.isConnected && A.SPEAKPLAN) A.SPEAKPLAN.mount(P); }); return; }
    if (mode === "read" && A.LESSON && A.LESSON.openSet) { // Lana 12-19: speaking = the same cards as the game, level from her progress
      const n = 10, start = () => { const list = shuffle(sent()).slice(0, n);
        A.LESSON.openSet({ items: list.map(t => ({ raw: { k: "speak", say: t } })), lvl: LV, title: "Говоріння · " + LV, seed: 11,
          next: () => ({ label: "Ще 10 речень", go: () => start() }),
          done: (r, k) => { bump("speak"); persist(); const pc = Math.round(r / Math.max(1, k) * 100); return { msg: pc >= 80 ? "Звучить чудово!" : "Повтори червоні слова ще раз", stars: pc >= 95 ? 3 : pc >= 80 ? 2 : pc >= 60 ? 1 : 0, earn: r }; } }); };
      P.innerHTML = `<div class="sp-start" style="text-align:center;padding:24px 8px"><div class="sp-big" style="font-size:52px;line-height:1">🎤</div><h2 style="margin:12px 0 6px">Читання вголос · ${LV}</h2><p class="muted">${n} речень твого рівня. Послухай, натисни на мікрофон і скажи речення. Слова, які вийшли, стануть зеленими.</p><button class="btn accent" id="spGo1">Почати</button></div>`;
      $("#spGo1", P).onclick = start; return; }
    if (mode === "read") mountSpeak(P, shuffle(sent()).slice(0, 15));
    if (mode === "own") ownSentence(P);
    if (mode === "free") freeTalk(P);
  };
  $("#spMode").onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; mode = b.dataset.m; $("#spMode").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); run(); };
  run();
};
const FREE_HINTS = [["My favourite song is…", "I love it because…", "It makes me feel…"], ["I would like to build…", "It would help people…", "First, I would…"], ["Recently I drew…", "I used…", "I'm proud of…"], ["Last weekend I…", "Then I…", "The best part was…"], ["In five years I will…", "I hope to…", "I'm going to…"], ["Kyiv is bigger than…", "I think … is more beautiful", "The best thing about it is…"], ["Every morning I…", "After that I…", "I never…"], ["I can't live without…", "I use it to…", "It's better than…"]];
const FREE_UK = ["Розкажи про улюблену пісню і чому вона тобі подобається", "Розкажи про сайт, який хотіла б зробити", "Опиши малюнок, який ти нещодавно намалювала", "Що ти робила минулих вихідних?", "Яким буде твоє життя через п'ять років?", "Порівняй Київ з іншим містом, яке знаєш", "Розкажи про свій ранок", "Без якого застосунку ти не можеш жити і чому?"];
function freeTalk(P) { // Lana 12-19 picked «А · картка-тема з таймером»
  let ti = A.L.dayNum() % FREE_TOPICS.length, topic = FREE_TOPICS[ti];
  const mic = hasMic();
  P.innerHTML = `<div class="ft2"><div class="ft2-who"><div class="ft2-av">🎤</div><div class="ft2-bub"><b id="ftT">${esc(topic)}</b><span class="tuk" id="ftU">${esc(FREE_UK[ti] || "")}</span></div></div>
   <div class="ft2-card"><div class="ft2-lbl">Підказки</div><div class="ft2-chips" id="ftH"></div><button class="ft2-link" id="ftN" type="button">↻ Інша тема</button></div>
   <div class="ft2-ring" id="ftRing" style="--p:0"><div><b id="ftTime">0:00</b><small>говори 30–60 с</small></div></div>
   ${mic ? `<button class="ls-mic ft2-mic" id="ftMic" type="button"><i>${MIC.replace("<svg", '<svg width="30" height="30"')}</i><span>Натисни і говори</span></button>` : ""}
   <textarea class="ft2-x" id="ftX" ${mic ? "hidden" : ""} placeholder="${mic ? "Тут з'явиться, що ти сказала" : "Мікрофона немає: напиши 3–5 речень"}"></textarea>
   ${mic ? `<button class="ft2-link" id="ftW" type="button">✎ Написати замість цього</button>` : ""}
   <button class="btn accent ft2-go" id="ftC">Готово, перевір</button><div id="ftR"></div></div>`;
  const hints = () => { $("#ftH", P).innerHTML = (FREE_HINTS[ti] || []).map(h => `<button class="ft2-chip" type="button">${esc(h)}</button>`).join(""); };
  hints(); $("#ftH", P).onclick = e => { const b = e.target.closest(".ft2-chip"); if (b) sayOne(b.textContent.replace(/…/g, ""), "buttery", .9); };
  $("#ftN", P).onclick = () => { ti = (ti + 1 + Math.floor(Math.random() * (FREE_TOPICS.length - 1))) % FREE_TOPICS.length; topic = FREE_TOPICS[ti]; $("#ftT", P).textContent = topic; $("#ftU", P).textContent = FREE_UK[ti] || ""; $("#ftU", P).classList.remove("on"); hints(); };
  const w = $("#ftW", P); if (w) w.onclick = () => { $("#ftX", P).hidden = false; w.hidden = true; $("#ftX", P).focus(); };
  const mb = $("#ftMic", P); let sec = 0;
  if (mb) { const t = setInterval(() => { if (!mb.isConnected) { clearInterval(t); return; } if (!mb.classList.contains("rec")) return; sec++; const r = $("#ftRing", P); r.style.setProperty("--p", Math.min(1, sec / 60)); r.classList.toggle("ok", sec >= 30); $("#ftTime", P).textContent = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }, 1000); }
  mb && mb.addEventListener("click", () => { $("#ftX", P).hidden = false; });
  const X = $("#ftX", P);
  if (mb) bindMic(mb, { partial: t => { X.value = t; }, done: t => { X.value = t; } });
  $("#ftC", P).onclick = async e => {
    const txt = X.value.trim(); if (!txt) { toast("Спершу скажи або напиши щось"); return; }
    const b = e.currentTarget, R = $("#ftR", P); b.disabled = true; R.innerHTML = `<p class="typing">Перевіряю…</p>`;
    try {
      const r = await ai(`A Ukrainian learner of English (level ${LV}) spoke about the topic "${topic}". This is the transcript of what she said (from speech recognition, so ignore punctuation and capitalisation):\n"""${txt.slice(0, 2000)}"""\nReturn JSON: {"score": 0-100 for accuracy, "mistakes": [{"wrong": "fragment", "right": "correction", "why": "short explanation in Ukrainian"}], "better": "a natural, slightly improved version of the whole answer at level ${LV}", "praise_uk": "one short encouraging sentence in Ukrainian about what was good", "task_uk": "one concrete task in Ukrainian: what to say again and which construction to use"}`);
      R.innerHTML = `<div class="rulebox"><b>${esc(String(r.score ?? ""))}${r.score != null ? "% · " : ""}${esc(r.praise_uk || "")}</b>
        ${(r.mistakes || []).length ? `<div class="fixes" style="max-width:100%;align-self:auto">${r.mistakes.map(m => `<div><s>${esc(m.wrong)}</s> → <ins>${esc(m.right)}</ins> <span class="muted">· ${esc(m.why || "")}</span></div>`).join("")}</div>` : `<div>Помилок не знайдено.</div>`}
        <div><span class="lbl">Краща версія</span><div class="sent" style="font-size:15px;margin-top:4px" data-s="">${A.tokenize(r.better || "")}</div><button class="btn small ghost" id="ftSay" style="margin-top:6px">🔊 Послухати</button></div>
        <div><b>Завдання:</b> ${esc(r.task_uk || "Скажи ще раз, використовуючи виправлення.")}</div>
        <div class="row"><button class="btn small accent" id="ftAgain">Сказати ще раз</button><button class="btn small ghost" id="ftRead">Прочитати кращу версію вголос</button></div></div>`;
      $("#ftSay", P).onclick = () => sayOne(r.better || "", "buttery", .95);
      $("#ftAgain", P).onclick = () => { X.value = ""; X.focus(); };
      $("#ftRead", P).onclick = () => mountSpeak(P, String(r.better || "").split(/(?<=[.!?])\s+/).filter(Boolean));
      bump("speak"); persist();
    } catch (er) { aiErr(R, er); }
    b.disabled = false;
  };
}
function ownSentence(P) { // Lana 12-19 picked «А · речення стає уроком»: the sentence becomes 4 lesson cards, then goes to «Повторення»
  const mic = hasMic();
  P.innerHTML = `<div class="ft2"><div class="ft2-card"><div class="ft2-lbl">Встав або скажи речення</div><textarea class="ft2-x" id="owX" rows="2" lang="en" autocapitalize="off" placeholder="Наприклад, рядок з пісні або фраза для роботи"></textarea>
    <div class="ft2-chips">${mic ? `<button class="ft2-chip" id="owMic" type="button">🎙 Сказати</button>` : ""}<button class="ft2-chip" id="owPaste" type="button">📋 Вставити</button></div></div>
    <div class="ft2-lbl" style="margin:16px 4px 8px">Що буде далі</div>
    <div class="ft2-steps"><div><i>🔊</i><span><b>Послухай</b><small>герой прочитає звичайно і повільно</small></span></div><div><i>🧩</i><span><b>Збери з плиток</b><small>щоб запам'ятати порядок слів</small></span></div><div><i>🎙</i><span><b>Скажи вголос</b><small>зелені слова вийшли</small></span></div><div><i>🔁</i><span><b>У Повторення</b><small>повернеться саме, без зубріння</small></span></div></div>
    <button class="btn accent ft2-go" id="owGo">Тренувати як урок</button></div>`;
  const X = $("#owX", P), m = $("#owMic", P);
  if (m) bindMic(m, { partial: t => { X.value = t; }, done: t => { X.value = t; } });
  $("#owPaste", P).onclick = async () => { try { const t = await navigator.clipboard.readText(); if (t) X.value = t.trim(); } catch (e) { X.focus(); toast("Встав текст у поле"); } };
  $("#owGo", P).onclick = async () => {
    const list = X.value.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(x => /[a-z]/i.test(x) && x.split(" ").length >= 2).slice(0, 3);
    if (!list.length) { toast("Спершу встав або скажи речення англійською"); return; }
    if (!A.LESSON || !A.LESSON.openSet) { mountSpeak(P, list); return; }
    const b = $("#owGo", P); b.disabled = true; let uk = [];
    try { const r = await Promise.race([ai(`Translate each English sentence into natural Ukrainian. Return JSON {"uk": [..]} in the same order.\n${JSON.stringify(list)}`), new Promise((_, no) => setTimeout(() => no("t"), 5000))]); uk = (r && r.uk) || []; } catch (e) {}
    b.disabled = false;
    const items = [];
    list.forEach((t, k) => { const clean = t.replace(/[.!?]+$/, "");
      items.push({ raw: { k: "card", intro: 1, en: t, uk: uk[k] || "", say: t } });
      if (clean.split(/\s+/).length <= 12) items.push({ raw: { k: "order", hear: 1, tiles: shuffle(clean.split(/\s+/)), a: clean, say: t } });
      items.push({ raw: { k: "speak", say: t } }); });
    A.LESSON.openSet({ items, lvl: LV, title: "Своє речення", seed: 13,
      done: (r, n) => { list.forEach((t, k) => addWord(t, uk[k] || "", "своє речення", true)); bump("speak"); persist(); const pc = Math.round(r / Math.max(1, n) * 100);
        return { msg: "Речення вже в «Повторенні»", stars: pc >= 95 ? 3 : pc >= 80 ? 2 : pc >= 60 ? 1 : 0, earn: r }; } });
  };
}
UNIT_TABS.speak = (P, unit) => mountSpeak(P, unit.text.paras.flatMap(p => p[0].split(/(?<=[.!?])\s+/)).filter(Boolean));

/* ================= Listening situations ================= */
const SITS = [
 ["🎚", "У студії звукозапису", "Recording a song in a studio with a sound engineer"], ["🎫", "Квитки на концерт", "Buying concert tickets and choosing seats on the phone"], ["🎸", "Музичний магазин", "Buying a guitar and asking for advice in a music shop"],
 ["💻", "Стендап у команді", "A daily stand-up meeting of a web development team"], ["📞", "Дзвінок клієнта", "A client calls a web designer to discuss a new website"], ["🐞", "Баг на сайті", "Two developers fix an urgent bug on a website before launch"],
 ["🎨", "Урок малювання", "An art teacher gives feedback on a student's drawing"], ["🖼", "Відкриття виставки", "Small talk at a gallery opening"], ["🖌", "Художній магазин", "Buying art supplies: brushes, paper, markers"],
 ["☕", "Кав'ярня", "Ordering coffee and chatting with a barista"], ["✈️", "Аеропорт", "Check-in at the airport with a problem with luggage"], ["🏥", "У лікаря", "Visiting a doctor with a cold"],
 ["🏨", "Готель", "Checking in to a hotel and asking about the area"], ["💼", "Співбесіда", "A job interview for a junior web developer position"], ["🏠", "Оренда квартири", "Viewing a flat to rent"], ["🛍", "Повернення покупки", "Returning damaged headphones to a shop"]
];
const OFFLINE = {
  0: { title: "In the studio", lines: [["Engineer", "Okay, Lana, can you hear me through the headphones?", "Лано, ти мене чуєш у навушниках?"], ["Lana", "Yes, loud and clear. Should I start from the chorus?", "Так, гучно й чітко. Почати з приспіву?"], ["Engineer", "Let's start from the second verse. Your voice was a bit quiet last time.", "Почнімо з другого куплету. Минулого разу твій голос був трохи тихий."], ["Lana", "Got it. I'll sing louder and closer to the mic.", "Зрозуміло. Співатиму гучніше й ближче до мікрофона."], ["Engineer", "Perfect. Three, two, one, go!", "Ідеально. Три, два, один, поїхали!"]], words: ["headphones", "chorus", "verse", "quiet", "louder", "mic"], q: [["What does the engineer want to record first?", ["The chorus", "The second verse", "The intro"], 1], ["What was the problem last time?", ["The voice was too quiet", "The guitar was out of tune", "The mic was broken"], 0]] },
  3: { title: "Daily stand-up", lines: [["Tom", "Morning, everyone. Let's keep it short. Lana, you go first.", "Всім привіт. Коротко. Лано, ти перша."], ["Lana", "Yesterday I finished the new contact form. Today I'm working on the mobile menu.", "Вчора я закінчила нову форму контактів. Сьогодні працюю над мобільним меню."], ["Tom", "Any blockers?", "Є щось, що заважає?"], ["Lana", "Yes, the API for the form doesn't work yet, so I can't test it.", "Так, API для форми ще не працює, тому я не можу її протестувати."], ["Tom", "Okay, I'll talk to the backend team after the meeting.", "Добре, я поговорю з бекенд-командою після зустрічі."]], words: ["finished", "contact form", "mobile menu", "blockers", "test", "backend"], q: [["What is Lana working on today?", ["The contact form", "The mobile menu", "The backend"], 1], ["Why can't she test the form?", ["The API doesn't work yet", "She is ill", "The design isn't ready"], 0]] },
  6: { title: "Art class feedback", lines: [["Teacher", "I really like the colours in your painting. They're much brighter than last week.", "Мені дуже подобаються кольори. Вони набагато яскравіші, ніж минулого тижня."], ["Lana", "Thanks! But I'm not happy with the hands. They look strange.", "Дякую! Але мені не подобаються руки. Вони виглядають дивно."], ["Teacher", "Hands are the hardest thing to draw. Try simple shapes first: a box for the palm.", "Руки малювати найважче. Спершу прості форми: коробка для долоні."], ["Lana", "Should I use a softer pencil for the sketch?", "Мені взяти м'якший олівець для ескізу?"], ["Teacher", "Yes, a 2B is better than an HB for loose lines.", "Так, 2B краще за HB для вільних ліній."]], words: ["colours", "brighter", "hardest", "shapes", "palm", "softer"], q: [["What does the teacher like?", ["The hands", "The colours", "The frame"], 1], ["Which pencil is better for loose lines?", ["HB", "2B", "A pen"], 1]] }
};
const VOICES = ["airy", "rounded", "glassy", "buttery"];
let curSit = null;
EXTRA.listen = host => {
  host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Аудіювання</h1><p class="lead">Як це працює: обери рівень і ситуацію, наприклад «Кав'ярня». Після натискання AI за 5–15 секунд пише для тебе новий діалог на цю тему й готує завдання. Потім ти слухаєш без тексту, вписуєш пропущені слова, відповідаєш на питання і звіряєш із текстом.</p><div class="ls-how"><span>1 · Обери ситуацію</span><span>2 · AI готує діалог</span><span>3 · Слухай</span><span>4 · Завдання</span><span>5 · Текст і переклад</span></div></div><div class="row">${lvlPick("lsL", LV)}</div></div>
  <div class="sit-grid" style="margin-top:18px" id="sits">${SITS.map(([e, t], k) => `<button class="sit" data-k="${k}"><span class="e">${e}</span><b style="font-weight:500">${t}</b><small>${OFFLINE[k] ? "є готовий діалог · " : ""}новий від AI</small></button>`).join("")}</div>
  <div id="lsP" style="margin-top:18px"></div>`;
  bindLvl($("#lsL"));
  $("#sits").onclick = async e => {
    const b = e.target.closest("[data-k]"); if (!b) return; const k = +b.dataset.k; $("#sits").querySelectorAll(".sit").forEach(x => x.setAttribute("aria-pressed", x === b));
    const P = $("#lsP"); P.innerHTML = `<div class="ls-prep"><div class="ls-prep-h"><span class="ls-spin"></span><b>AI готує аудіювання: ${esc(SITS[k][1])} · рівень ${esc(LV)}</b></div><ol><li class="on">Пише новий діалог на цю тему</li><li>Обирає ключові слова для пропусків</li><li>Складає питання на розуміння</li><li>Підбирає голоси для персонажів</li></ol><small>Зазвичай 5–15 секунд. Потім натисни «Слухати».</small></div>`; P.scrollIntoView({ behavior: "smooth", block: "start" });
    { let st = 0; const li = P.querySelectorAll(".ls-prep li"), tm = setInterval(() => { if (!document.body.contains(P) || !P.querySelector(".ls-prep")) return clearInterval(tm); st = Math.min(li.length - 1, st + 1); li.forEach((x, i) => { x.classList.toggle("on", i === st); x.classList.toggle("ok", i < st); }); }, 2500); }
    try {
      const r = await ai(`Write a short natural spoken English dialogue for a listening exercise for a Ukrainian learner at level ${LV}. Situation: ${SITS[k][2]}. 2-3 speakers, 8-12 lines, realistic modern spoken English (fillers like "well", "you know", contractions), useful phrases for this situation. Return JSON: {"title": "short English title", "lines": [{"who": "name", "text": "line", "uk": "Ukrainian translation"}], "words": ["6-8 key words or short phrases that appear EXACTLY in the lines"], "questions": [{"q": "comprehension question in English", "options": ["a", "b", "c"], "a": index of the correct option}]} with 3 questions.`);
      curSit = { title: r.title, lines: (r.lines || []).map(l => [l.who, l.text, l.uk]), words: r.words || [], q: (r.questions || []).map(q => [q.q, q.options, q.a]) };
      if (!curSit.lines.length) throw 0;
    } catch (er) {
      if (!OFFLINE[k]) { aiErr(P, er); return; }
      curSit = OFFLINE[k];
    }
    mountListen(P, curSit);
  };
};
function mountListen(P, sit) {
  const who = [...new Set(sit.lines.map(l => l[0]))], voice = w => VOICES[who.indexOf(w) % VOICES.length];
  let rate = 1;
  const keys = sit.words.filter(w => sit.lines.some(l => l[1].toLowerCase().includes(String(w).toLowerCase())));
  const gapLine = t => { let out = esc(t); keys.forEach((w, k) => { const re = new RegExp(`\\b(${String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})\\b`, "i"); out = out.replace(re, `<input class="gap-in" data-ans="${esc(w)}" size="${Math.max(4, String(w).length)}" aria-label="Пропуск">`); }); return out; };
  P.innerHTML = `<div class="panel"><div class="row" style="justify-content:space-between"><h2 style="font-size:20px;font-weight:400">${esc(sit.title || "")}</h2>
   <div class="row"><button class="btn accent" id="lsPlay">${ICON.speak.replace("<svg", '<svg width="16" height="16"')} Слухати</button><button class="btn ghost" id="lsStop">Стоп</button><div class="seg" id="lsR"><button data-r=".8">0.8×</button><button data-r="1" aria-pressed="true">1×</button><button data-r="1.15">1.15×</button></div></div></div>
   <div class="seg" id="lsMode" style="margin-top:14px"><button data-m="gaps" aria-pressed="true">1 · Впиши слова</button><button data-m="q">2 · Питання</button><button data-m="text">3 · Текст і переклад</button></div>
   <div id="lsB" style="margin-top:14px"></div></div>`;
  const B = $("#lsB", P);
  const modes = {
    gaps() {
      B.innerHTML = `<p class="hint">Слухай і впиши пропущені слова. Можна слухати скільки завгодно разів.</p><div class="dlg">${sit.lines.map(([w, t]) => `<div class="dline"><b>${esc(w)}</b><div class="tx">${gapLine(t)}</div></div>`).join("")}</div>
      <div class="row" style="margin-top:12px"><button class="btn small" id="lsC">Перевірити</button><button class="btn small ghost" id="lsS">Показати відповіді</button><span class="score" id="lsSc"></span></div>`;
      const ins = [...B.querySelectorAll(".gap-in")];
      $("#lsC", B).onclick = () => { let r = 0; ins.forEach(i => { const ok = (window.ansEq ? ansEq(i.value, i.dataset.ans) : norm(i.value) === norm(i.dataset.ans)); i.classList.toggle("ok", ok); i.classList.toggle("no", !ok); if (ok) r++; }); $("#lsSc", B).textContent = `${r} з ${ins.length}`; bump("listen"); A.ANALYSIS && A.ANALYSIS.skill("listen", r, ins.length); persist(); };
      $("#lsS", B).onclick = () => ins.forEach(i => { if (!i.classList.contains("ok")) { i.value = i.dataset.ans; i.classList.remove("no"); } });
    },
    q() { B.innerHTML = `<div class="ex" id="lsQ"></div>`; A.mountEx($("#lsQ", B), { t: "choice", q: "Обери правильну відповідь", items: sit.q.filter(q => q && q[1] && q[2] < q[1].length) }, 0); },
    text() {
      B.innerHTML = `<p class="hint">Клік по слову — переклад, подвійний клік — додати до вивчення. Клік на ім'я — послухати репліку.</p><div class="dlg">${sit.lines.map(([w, t, u], k) => `<div class="dline"><b data-line="${k}" style="cursor:pointer">${esc(w)} 🔊</b><div><div class="tx sent" data-s="${esc(t)}">${A.tokenize(t)}</div><div class="tu">${esc(u || "")}</div></div></div>`).join("")}</div>
      <div class="chiplist" style="margin-top:14px">${keys.map(w => `<button class="wchip" data-add="${esc(w)}">+ ${esc(w)}</button>`).join("")}</div>`;
      B.onclick = e => { const l = e.target.closest("[data-line]"); if (l) { const x = sit.lines[l.dataset.line]; sayOne(x[1], voice(x[0]), rate, true); } const a = e.target.closest("[data-add]"); if (a) { addWord(a.dataset.add, (A.lookup(a.dataset.add) || {}).uk || ""); a.classList.add("on"); } };
    }
  };
  $("#lsMode", P).onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; $("#lsMode", P).querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); B.onclick = null; modes[b.dataset.m](); };
  $("#lsR", P).onclick = e => { const b = e.target.closest("[data-r]"); if (!b) return; rate = +b.dataset.r; $("#lsR", P).querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
  let playing = false; const pb = $("#lsPlay", P), pbHTML = pb.innerHTML;
  const setPlay = on => { playing = on; pb.innerHTML = on ? "⏹ Стоп" : pbHTML; };
  pb.onclick = () => { if (playing) { stopVoice(); setPlay(false); B.querySelectorAll(".dline").forEach(d => d.classList.remove("playing")); return; } setPlay(true);
    sayLines(sit.lines.map(([w, t]) => ({ text: t, voice: voice(w) })), rate, k => { B.querySelectorAll(".dline").forEach((d, j) => d.classList.toggle("playing", j === k)); if (k < 0) setPlay(false); }); };
  $("#lsStop", P).onclick = () => { stopVoice(); setPlay(false); B.querySelectorAll(".dline").forEach(d => d.classList.remove("playing")); };
  modes.gaps();
}

/* ================= Songs ================= */
const PICKS = [
 ["Bruno Mars — Count on Me", "A2", "First conditional: if you…, I'll…; дружба"], ["The Beatles — Yesterday", "A2", "Past Simple, повільно й чітко"], ["Ed Sheeran — Perfect", "A2", "Past Simple, романтична лексика"],
 ["Queen — Don't Stop Me Now", "B1", "Present Continuous, яскраві порівняння"], ["Coldplay — Viva la Vida", "B1", "used to: I used to rule the world"], ["Beyoncé — If I Were a Boy", "B1", "Second conditional: If I were…, I would…"],
 ["Adele — Someone Like You", "B1", "Past Simple, Present Perfect, емоції"], ["Lewis Capaldi — Someone You Loved", "B1", "Present Continuous, фразові дієслова"], ["Katy Perry — Firework", "B1", "Питання Do you ever feel…?, порівняння like a…"],
 ["Billie Eilish — What Was I Made For?", "B2", "Пасив: was made for, рефлексія"], ["Imagine Dragons — Believer", "B2", "Живий ритм, сленг, First things first"], ["Arctic Monkeys — Do I Wanna Know?", "B2", "Розмовні скорочення: wanna, crawlin'"]
];
const SLANG = [["gonna", "going to", "збираюся", "I'm gonna dance all night."], ["wanna", "want to", "хочу", "I just wanna be with you."], ["gotta", "have got to", "мушу", "I gotta go now."], ["ain't", "am not / isn't / haven't", "не (розмовне)", "It ain't over yet."], ["'cause", "because", "бо", "'Cause I love you."], ["ya", "you", "ти", "I miss ya."], ["lemme", "let me", "дай мені", "Lemme hear you say it!"], ["gimme", "give me", "дай мені", "Gimme one more chance."], ["kinda", "kind of", "якось, трохи", "I kinda like it."], ["outta", "out of", "з, геть з", "Get outta my head!"], ["tryna", "trying to", "намагаюся", "I'm tryna find my way."], ["dunno", "don't know", "не знаю", "I dunno what to say."], ["y'all", "you all", "ви всі", "Y'all ready?"], ["'til", "until", "аж до", "Dance 'til the morning."], ["nothin'", "nothing", "нічого", "Nothin' can stop me."], ["baby", "darling", "кохана, люба", "Baby, don't cry."], ["tonight", "this night", "сьогодні ввечері", "We're free tonight."], ["forever", "for all time", "назавжди", "Stay forever young."], ["heartbreak", "deep sadness from love", "розбите серце", "Another heartbreak song."], ["vibe", "feeling, mood", "настрій, атмосфера", "I love this vibe."]];
EXTRA.songs = (host, arg) => {
  const S = A.S; S.songs = S.songs || [];
  if (arg) { const s = S.songs.find(x => x.id === arg); if (s) { songView(host, s); return; } }
  host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Пісні</h1><p class="lead">Встав текст пісні, яку любиш, і отримай переклад рядок за рядком, пояснення сленгу та слова на вивчення. Або попроси AI написати нову пісеньку на твою тему. Внизу мова пісень: gonna, wanna, ain't.</p></div></div>
  <div class="panel" style="margin-top:16px"><div class="row"><input class="field" id="sgA" placeholder="Виконавець" style="flex:1"><input class="field" id="sgT" placeholder="Назва пісні" style="flex:1"></div>
  <textarea class="big" id="sgL" style="margin-top:10px" placeholder="Встав текст пісні англійською (до 3000 символів)"></textarea>
  <div class="row" style="margin-top:10px"><button class="btn accent" id="sgGo">Перекласти рядок за рядком</button><span class="muted" style="font-size:12px">Тексти зберігаються лише у твоєму акаунті.</span></div><div id="sgR"></div></div>
  ${S.songs.length ? `<h2 class="sec-h">Мої пісні</h2><div class="hgrid">${S.songs.map(s => `<button class="hcard" data-go="songs~${esc(s.id)}"><span style="font-size:26px">🎵</span><h3>${esc(s.title)}</h3><span class="muted">${esc(s.artist)} · ${s.lines.length} рядків</span></button>`).join("")}</div>` : ""}
  <h2 class="sec-h">Мова пісень <small>так співають, але так не пишуть у підручниках</small></h2>
  <div class="sl-grid">${SLANG.map(([w, f, uk, ex]) => `<div class="sl-card"><button class="sl-w" data-sl="${esc(ex)}">🔊 <b>${esc(w)}</b> <span class="muted">= ${esc(f)}</span></button><span class="tuk">${esc(uk)}</span><i>${esc(ex)}</i></div>`).join("")}</div>
  <h2 class="sec-h">Пісенька від AI <small>своя, нова, на твою тему й рівень</small></h2>
  <div class="panel"><div class="row"><input class="field" id="mkT" placeholder="Про що? Напр.: кава вранці, мій кіт, дедлайн" style="flex:1"><select class="field" id="mkG"><option value="present simple">Present Simple</option><option value="past simple">Past Simple</option><option value="present perfect">Present Perfect</option><option value="going to and will">going to / will</option><option value="first conditional">If … will</option><option value="comparatives">Порівняння</option></select><button class="btn accent" id="mkGo">Написати</button></div><div id="mkR" style="margin-top:12px"></div></div>`;
  host.querySelectorAll("[data-sl]").forEach(b => b.onclick = () => sayOne(b.dataset.sl, "airy", .95));
  $("#mkGo").onclick = async e => {
    const b = e.currentTarget, R = $("#mkR"), topic = $("#mkT").value.trim() || "a rainy day in the city", gram = $("#mkG").value; b.disabled = true; b.textContent = "Пишу…";
    try {
      const r = await ai(`Write a short ORIGINAL funny song for a Ukrainian learner of English (level A2-B1) about "${topic}". It must practise ${gram}. 2 verses of 4 lines and a chorus of 2-4 lines, simple rhymes, everyday words. Do not copy or imitate any existing song. Return JSON {"title":"...","lines":[{"en":"line or empty string between parts","uk":"Ukrainian translation"}],"grammar_uk":"one sentence in Ukrainian on where the grammar is"}`, { modelTier: "quick" });
      const song = { id: "s" + Date.now().toString(36), title: r.title || "Моя пісенька", artist: "AI · " + topic, lines: (r.lines || []).filter(l => l && typeof l.en === "string").map(l => ({ en: l.en, uk: l.uk || "" })), notes: r.grammar_uk ? [{ en: gram, uk: r.grammar_uk }] : [], added: today() };
      if (!song.lines.length) throw 0;
      A.S.songs.unshift(song); A.S.songs = A.S.songs.slice(0, 40); persist(); go("songs~" + song.id);
    } catch (er) { aiErr(R, er); b.disabled = false; b.textContent = "Спробувати ще"; }
  };
  $("#sgGo").onclick = async e => {
    const lyr = $("#sgL").value.trim(), artist = $("#sgA").value.trim(), title = $("#sgT").value.trim() || "Моя пісня";
    if (!lyr) { toast("Встав текст пісні"); return; }
    const b = e.currentTarget, R = $("#sgR"); b.disabled = true; b.textContent = "Перекладаю…"; R.innerHTML = "";
    try {
      const r = await ai(`The user pasted song lyrics they own a copy of and want to study for learning English. Translate each line into natural Ukrainian (keep line order, keep empty lines as section breaks with "en":""), and list slang, idioms and phrasal verbs with explanations. Return JSON: {"lines": [{"en": "original line", "uk": "Ukrainian"}], "notes": [{"en": "phrase", "uk": "translation", "note": "short explanation in Ukrainian of meaning or grammar"}]} with up to 12 notes.\nLyrics:\n"""${lyr.slice(0, 3000)}"""`);
      const song = { id: "s" + Date.now().toString(36), title, artist, lines: (r.lines || []).filter(l => l && typeof l.en === "string").map(l => ({ en: l.en, uk: l.uk || "" })), notes: (r.notes || []).filter(n => n && n.en).slice(0, 12), added: today() };
      if (!song.lines.length) throw 0;
      S.songs.unshift(song); S.songs = S.songs.slice(0, 40); persist(); go("songs~" + song.id);
    } catch (er) { aiErr(R, er); b.disabled = false; b.textContent = "Спробувати ще"; }
  };
};
function songView(host, s) {
  const q = encodeURIComponent(`${s.artist} ${s.title}`.trim());
  host.innerHTML = `<button class="back" data-go="songs">← Пісні</button><div class="unit-head"><div><h1 class="page-h">${esc(s.title)}</h1><p class="muted" style="margin:4px 0 0">${esc(s.artist)}</p></div>
  <div class="row"><button class="btn accent" id="sgPlay">▶ Прочитати голосом</button><button class="btn ghost" id="sgStop">Стоп</button><button class="btn ghost" data-tuk-all>👁 Показати переклад</button><button class="btn ghost" id="sgGap">Гра: пропущені слова</button><button class="btn ghost" id="sgDel">Видалити</button></div></div>
  <p class="hint" style="margin-top:14px">Клік по слову — переклад, подвійний клік — у мої слова. Кнопка 🔊 читає рядок, щоб почути вимову.</p>
  <div class="lyrics" id="lyr">${s.lines.map((l, k) => l.en.trim() ? `<div class="lyr"><div class="l1"><button class="mini" data-say="${k}" aria-label="Прочитати рядок" style="width:24px;height:24px;display:inline-grid;vertical-align:middle;margin-right:6px">${ICON.speak}</button><span class="sent" data-s="${esc(l.en)}" style="font-size:15.5px">${A.tokenize(l.en)}</span></div><div class="l2 tuk">${esc(l.uk)}</div></div>` : `<div class="lyr sec"><span></span></div>`).join("")}</div>
  ${s.notes.length ? `<h2 class="sec-h">Сленг, ідіоми, граматика</h2><div class="notes-list">${s.notes.map(n => `<div><b>${esc(n.en)}</b> — <span class="tuk">${esc(n.uk)}</span>${n.note ? `<div class="muted" style="font-size:12.5px">${esc(n.note)}</div>` : ""}<button class="btn small ghost" data-add="${esc(n.en)}" data-uk="${esc(n.uk)}" style="margin-top:6px">+ До вивчення</button></div>`).join("")}</div>` : ""}`;
  const L = $("#lyr");
  host.onclick = e => {
    const sb = e.target.closest("[data-say]"); if (sb) sayOne(s.lines[sb.dataset.say].en, "buttery", .9);
    const a = e.target.closest("[data-add]"); if (a) { addWord(a.dataset.add, a.dataset.uk); a.textContent = "✓ Додано"; }
  };
  $("#sgPlay").onclick = () => { const ls = s.lines.filter(l => l.en.trim()); sayLines(ls.map(l => ({ text: l.en, voice: "airy" })), .95, k => L.querySelectorAll(".lyr").forEach((d, j) => d.classList.toggle("playing", j === k))); };
  $("#sgStop").onclick = stopVoice;

  $("#sgDel").onclick = e => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Точно видалити?"; return; } A.S.songs = A.S.songs.filter(x => x.id !== s.id); persist(); go("songs"); };
  $("#sgGap").onclick = () => {
    let k = 0; const items = s.lines.filter(l => l.en.trim().split(/\s+/).length >= 4).map(l => { const ws = l.en.split(/\s+/); const idx = ws.map((w, i) => [w, i]).filter(([w]) => /^[A-Za-z']{4,}[,.!?]?$/.test(w)); if (!idx.length) return null; const [w, i] = idx[(k++ * 7) % idx.length]; const clean = w.replace(/[,.!?]$/, ""); ws[i] = `{${clean}}` + w.slice(clean.length); return ws.join(" "); }).filter(Boolean).slice(0, 25);
    L.innerHTML = `<div class="ex" id="sgEx"></div>`; A.mountEx($("#sgEx"), { t: "gap", q: "Послухай рядок (🔊 у тексті вище або «Прочитати голосом») і впиши слова", items }, 0);
  };
}

/* re-render now that every view is registered */
A.reroute();
})();
(() => { const c = document.createElement("style"); c.textContent = `
.ls-how { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; } .ls-how span { font-size: 12.5px; padding: 5px 10px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); }
.ls-prep { padding: 16px 18px; border-radius: 20px; background: linear-gradient(135deg, rgba(167,139,250,.2), rgba(94,234,212,.12)); border: 1px solid rgba(255,255,255,.16); }
.ls-prep-h { display: flex; align-items: center; gap: 10px; font-size: 15px; } .ls-spin { width: 18px; height: 18px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,.25); border-top-color: #5eead4; animation: lsSpin .8s linear infinite; flex: none; }
@keyframes lsSpin { to { transform: rotate(360deg); } }
.ls-prep ol { margin: 12px 0 8px; padding-left: 22px; display: grid; gap: 6px; font-size: 13.5px; opacity: .9; } .ls-prep li { opacity: .5; } .ls-prep li.on { opacity: 1; font-weight: 600; } .ls-prep li.ok { opacity: .8; } .ls-prep li.ok::marker { content: "✓ "; color: #5eead4; }
.ls-prep small { opacity: .7; font-size: 12px; }`; document.head.appendChild(c); })();
