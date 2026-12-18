/* roleplay.js — roadmap step 06: «Розмова з героєм» (#roleplay). A short role-play with a mission: the hero plays a role
   (barista, doctor, interviewer…), speaks in its own voice, Lana answers by voice (dictation) or text. After each answer AI
   gently fixes mistakes (in Ukrainian), and checks whether the mission goal is reached. Result 0–100 saved in
   S.roleplay[id] = { best, done }; ≥70 counts for «Я вмію». Original heroes, scripts and prompts. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const M = [
    ["A1", "bea", "Замов сніданок", "the barista in a small café", "Order a drink and something to eat, and ask how much it costs.", "Hi there! Welcome to the café. What would you like?"],
    ["A1", "tom", "Познайомся з мандрівником", "a friendly traveller in a park", "Tell him your name, where you are from and one thing you like.", "Hello! I'm Tom. I'm new in this city. What's your name?"],
    ["A1", "lumi", "Купи шапку", "a shop assistant in a clothes shop", "Find a hat in your favourite colour and ask the price.", "Hello! Can I help you today?"],
    ["A2", "pip", "У лікаря", "a kind doctor", "Explain what hurts and since when, and understand the doctor's advice.", "Good morning! Please sit down. What's the problem today?"],
    ["A2", "zara", "Плани на вихідні", "a sporty friend", "Agree on a plan for the weekend: what, where and what time.", "Hey! Are you free this weekend? Let's do something fun!"],
    ["A2", "kai", "Що ти робила вчора", "a curious colleague", "Tell him about yesterday: at least three things you did (Past Simple).", "Morning! You look happy. What did you do yesterday?"],
    ["B1", "pip", "Співбесіда", "an interviewer at a design studio", "Talk about your experience and skills and why you want this job.", "Thank you for coming. So, tell me a little about yourself."],
    ["B1", "tom", "Проблема в готелі", "a hotel receptionist", "Complain politely about a problem in your room and get a solution.", "Good evening. How can I help you?"],
    ["B1", "nova", "Порада подрузі", "a friend who can't decide whether to move to another city", "Give her advice using should, if and your own experience.", "I got a job offer in another city, but I'm scared to move. What would you do?"],
    ["B2", "mira", "Дебати: телефони в школі", "a friend who thinks phones should be banned in schools", "Defend the opposite opinion with at least two arguments and a compromise.", "Honestly, I think phones should be completely banned in schools. Don't you agree?"],
    ["B2", "leo", "Повернути гроші за гру", "a support agent of a game shop", "Get a refund for a broken game: explain what happened and what you expect.", "Hi, thanks for contacting support. What seems to be the problem?"],
    ["B2", "kai", "Розбір проєкту", "a teammate after a project went wrong", "Discuss what went wrong and what you should have done differently.", "So… the launch didn't go well. What do you think happened?"],
    ["C1", "pip", "Переговори про зарплату", "a manager offering you a job", "Negotiate a better salary or conditions politely and reach an agreement.", "We'd love to have you on the team. Our offer is the standard junior salary. How does that sound?"],
    ["C1", "lumi", "Презентація ідеї", "an investor who is sceptical", "Pitch your app idea persuasively and answer her doubts.", "You have two minutes. Why should I invest in your idea?"],
    ["C1", "sol", "Місто без машин", "a journalist interviewing you", "Give a balanced opinion on car-free city centres, with examples.", "Thanks for joining. Should city centres become completely car-free?"],
    ["C2", "mira", "Критика без образ", "a colleague who asks for honest feedback on a weak design", "Give honest but diplomatic feedback and suggest improvements.", "Be honest with me. What do you really think of my new design?"],
    ["C2", "nova", "Подкаст про творчість", "a podcast host", "Discuss whether AI helps or harms artists, using nuanced language.", "Welcome to the show! Let's dive in: is AI a friend or a threat to artists?"],
    ["C2", "leo", "Дипломатична відмова", "a friend asking you to join his risky startup", "Decline tactfully, keep the friendship and suggest another way to help.", "So, are you in? I really need you as my co-founder!"]
  ].map(([lv, hero, title, role, goal, open], i, arr) => ({ id: "rp-" + lv + "-" + (arr.slice(0, i).filter(x => x[0] === lv).length + 1), lv, hero, title, role, goal, open }));

  const H = id => (A.HERO3D && A.HERO3D.get(id)) || { id, name: id, voice: ["buttery", 1] };
  const heroSVG = id => `<svg class="robot rp-svg" viewBox="0 0 220 260" aria-label="${esc(H(id).name)}">${A.HERO3D ? A.HERO3D.flat(H(id)) : ""}</svg>`;
  const st = () => { const S = A.S; S.roleplay = S.roleplay || {}; return S.roleplay; };
  const L = () => A.L || {};
  const say = (hero, text) => { const v = H(hero).voice || ["buttery", 1]; return L().sayOne ? L().sayOne(text, v[0], v[1] || 1, true, hero) : Promise.resolve(); };
  const myLv = () => { try { const l = A.gLevel && A.gLevel(); return LVS.includes(l) ? l : "A1"; } catch (e) { return "A1"; } };
  let curLv = null;

  function list(host) {
    if (!curLv) curLv = myLv(); const S = st();
    host.innerHTML = `<div class="rp-wrap"><h1 class="page-h">🗣️ Розмова з героєм</h1>
      <p class="rp-lead">Рольова гра з місією. Герой грає роль і говорить своїм голосом, ти відповідаєш голосом або текстом. Після кожної відповіді м'який розбір помилок українською. Мета досягнута = розмова зарахована.</p>
      <div class="rp-lvls">${LVS.map(lv => `<button data-lv="${lv}" aria-pressed="${lv === curLv}" style="--lc:${LCOL[lv]}"><b>${lv}</b><small>${M.filter(m => m.lv === lv && (S[m.id] || {}).best >= 70).length}/${M.filter(m => m.lv === lv).length}</small></button>`).join("")}</div>
      <div class="rp-grid">${M.filter(m => m.lv === curLv).map(m => { const b = (S[m.id] || {}).best; return `<button class="rp-card" data-m="${m.id}"><span class="rp-av">${heroSVG(m.hero)}</span><span><b>${esc(m.title)}</b><small>${esc(H(m.hero).name)} · ${esc(m.lv)}</small><em class="${b >= 70 ? "ok" : ""}">${b != null ? (b >= 70 ? "✓ " : "") + b + "%" : "Нова"}</em></span></button>`; }).join("")}</div></div>`;
    host.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => { curLv = b.dataset.lv; list(host); });
    host.querySelectorAll("[data-m]").forEach(b => b.onclick = () => A.go("roleplay~" + b.dataset.m));
  }

  function run(host, m) {
    curLv = m.lv;
    const msgs = [{ r: "hero", t: m.open, uk: "" }]; let turns = 0, busy = false, fixesAll = [], doneGoal = false;
    host.innerHTML = `<div class="rp-wrap"><button class="rp-back" data-b>‹ Усі розмови</button>
      <div class="rp-call"><div class="rp-cam">${heroSVG(m.hero)}<span class="rp-live">● на зв'язку</span><span class="rp-nm">${esc(H(m.hero).name)}</span></div>
        <div class="rp-mission"><span class="rp-lv" style="background:${LCOL[m.lv]}">${m.lv}</span><b>${esc(m.title)}</b><p>🎯 Місія: ${esc(m.goal)}</p><small>Порада: відповідай повними реченнями. Можна натиснути на будь-яке слово героя.</small></div></div>
      <div class="rp-msgs" id="rpM" aria-live="polite"></div>
      <form class="rp-form" id="rpF"><button type="button" class="rp-mic" id="rpMic" aria-label="Говорити" ${L().hasMic && L().hasMic() ? "" : "hidden"}>🎙️</button><textarea id="rpT" rows="2" placeholder="Напиши або скажи відповідь англійською…"></textarea><button class="rp-send" aria-label="Надіслати">➤</button></form>
      <div class="rp-row"><button class="rp-btn" id="rpEnd">Завершити розмову</button></div><div id="rpRes"></div></div>`;
    const box = $("#rpM", host), T = $("#rpT", host), cam = $(".rp-cam", host);
    const draw = () => { box.innerHTML = msgs.map(x => x.r === "me" ? `<div class="rp-me">${esc(x.t)}${x.fix && x.fix.length ? `<div class="rp-fix">${x.fix.map(f => `<div><s>${esc(f.wrong)}</s> → <ins>${esc(f.right)}</ins>${f.note ? ` <small>${esc(f.note)}</small>` : ""}</div>`).join("")}</div>` : x.ok ? `<div class="rp-good">✓ Чудово сказано</div>` : ""}</div>`
      : `<div class="rp-hero"><div class="sent" data-s="${esc(x.t)}">${A.tokenize(x.t)}</div>${x.uk ? `<details><summary>переклад</summary>${esc(x.uk)}</details>` : ""}<button class="rp-say" data-say="${esc(x.t)}">🔊</button></div>`).join(""); box.scrollTop = box.scrollHeight;
      box.querySelectorAll("[data-say]").forEach(b => b.onclick = () => talk(b.dataset.say)); };
    const talk = async t => { cam.classList.add("talking"); try { await say(m.hero, t); } finally { cam.classList.remove("talking"); } };
    draw(); talk(m.open);
    if (L().bindMic) try { L().bindMic($("#rpMic", host), { partial: t => { T.value = t; }, done: t => { T.value = t; T.focus(); } }); } catch (e) {}
    $("[data-b]", host).onclick = () => { try { L().stopVoice && L().stopVoice(); } catch (e) {} A.go("roleplay"); };
    const finish = async () => {
      if (busy) return; busy = true; $("#rpF", host).hidden = true; $("#rpEnd", host).hidden = true;
      const res = $("#rpRes", host); res.innerHTML = `<div class="rp-card2">Підбиваю підсумки…</div>`;
      const mine = msgs.filter(x => x.r === "me").length;
      let score = 0, summary = "", tips = [];
      try {
        const r = await L().ai(`You evaluate a short English role-play of a Ukrainian learner (CEFR ${m.lv}). Mission: "${m.goal}". Dialogue:\n${msgs.map(x => (x.r === "me" ? "Learner: " : "Partner: ") + x.t).join("\n")}\nReturn JSON only: {"score": 0-100 (mission achieved + accuracy for level ${m.lv}; 0 if the learner wrote almost nothing), "goal": true/false, "summary_uk": "2 short sentences in Ukrainian: what was good", "tips_uk": ["up to 3 short tips in Ukrainian"]}`);
        score = Math.max(0, Math.min(100, Math.round(+r.score || 0))); summary = r.summary_uk || ""; tips = Array.isArray(r.tips_uk) ? r.tips_uk.slice(0, 3) : []; if (mine < 2) score = Math.min(score, 40);
      } catch (e) { score = doneGoal && mine >= 2 ? 70 : Math.min(60, mine * 15); summary = "AI зараз недоступний, тому оцінка приблизна."; }
      const S = st(), prev = S[m.id] || {}; S[m.id] = { best: Math.max(prev.best || 0, score), done: (prev.done || 0) + 1 };
      try { A.bump && A.bump("role"); A.GAME && A.GAME.addCoins && A.GAME.addCoins(Math.round(score / 20)); A.ANALYSIS && A.ANALYSIS.skill && A.ANALYSIS.skill("speak", Math.round(score / 10), 10); } catch (e) {}
      A.persist(); A.refreshChrome && A.refreshChrome(); try { A.CANDO && A.CANDO.checkCerts(); } catch (e) {}
      res.innerHTML = `<div class="rp-card2"><div class="rp-big">${score >= 70 ? "🎉" : "💪"} ${score}%</div><p>${esc(summary)}</p>${tips.length ? `<ul>${tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        ${fixesAll.length ? `<details><summary>Усі виправлення (${fixesAll.length})</summary>${fixesAll.map(f => `<div><s>${esc(f.wrong)}</s> → <ins>${esc(f.right)}</ins></div>`).join("")}</details>` : ""}
        <div class="rp-row"><button class="rp-btn main" id="rpAgain">↻ Ще раз</button><button class="rp-btn" id="rpAll">Інші розмови</button><button class="rp-btn" id="rpCan">🎓 Я вмію</button></div></div>`;
      talk(score >= 70 ? "Great job! You did it!" : "Nice try! Let's practise again.");
      $("#rpAgain", host).onclick = () => run(host, m); $("#rpAll", host).onclick = () => A.go("roleplay"); $("#rpCan", host).onclick = () => A.go("cando");
    };
    $("#rpEnd", host).onclick = finish;
    $("#rpF", host).onsubmit = async e => {
      e.preventDefault(); const text = T.value.trim(); if (!text || busy) return; T.value = "";
      msgs.push({ r: "me", t: text }); draw(); busy = true; turns++;
      const wait = document.createElement("div"); wait.className = "rp-wait"; wait.textContent = H(m.hero).name + " думає…"; box.appendChild(wait);
      try {
        const r = await L().ai(`You are ${H(m.hero).name}, ${m.role}${((A.PERSONA && A.PERSONA.char && A.PERSONA.char(m.hero)) || {}).ai ? `. Your personality and way of talking: ${A.PERSONA.char(m.hero).ai}` : ""}, in a role-play with Lana, a Ukrainian learner of English (CEFR ${m.lv}). Her mission: "${m.goal}". Stay in character, keep replies short (1–3 sentences), use vocabulary and grammar suitable for ${m.lv}, and gently move the conversation towards the mission. Never break character.\nConversation:\n${msgs.map(x => (x.r === "me" ? "Lana: " : H(m.hero).name + ": ") + x.t).join("\n")}\nReply to Lana's last message and check it for mistakes. Return JSON only: {"reply": "...", "reply_uk": "Ukrainian translation", "fixes": [{"wrong": "exact fragment", "right": "correction", "note": "very short explanation in Ukrainian"}], "goal_done": true/false}`);
        wait.remove();
        const me = msgs[msgs.length - 1]; me.fix = Array.isArray(r.fixes) ? r.fixes.filter(f => f && f.wrong && f.right).slice(0, 3) : []; me.ok = !me.fix.length; fixesAll.push(...me.fix);
        msgs.push({ r: "hero", t: String(r.reply || "…"), uk: r.reply_uk || "" }); if (r.goal_done) doneGoal = true; busy = false; draw(); talk(String(r.reply || ""));
        if (doneGoal || turns >= 8) { const n = document.createElement("div"); n.className = "rp-done"; n.innerHTML = doneGoal ? "🎯 Місію виконано! Натисни «Завершити розмову», щоб побачити результат." : "Розмова вже довга. Можна завершувати."; box.appendChild(n); box.scrollTop = box.scrollHeight; }
      } catch (e2) { wait.textContent = e2 && e2.code === "unavailable" ? "AI тут недоступний. Відкрий Lailish у claude.ai." : "Не вдалося отримати відповідь. Спробуй ще раз."; busy = false; }
    };
    T.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#rpF", host).requestSubmit(); } });
  }

  EXTRA.roleplay = (host, arg) => { try { L().stopVoice && L().stopVoice(); } catch (e) {} const m = M.find(x => x.id === arg); m ? run(host, m) : list(host); };
  A.ROLEPLAY = { list: M };
  try { const P = A.HUBS && A.HUBS.practice; if (P && !P.some(x => x[0] === "roleplay")) { const i = P.findIndex(x => x[0] === "scenes"); P.splice(i >= 0 ? i + 1 : 0, 0, ["roleplay", "🗣️ Розмова з героєм"]); } } catch (e) {}
  try {
    const HP = A.HELP; if (HP && !HP.news.some(n => /Розмова з героєм/.test(n[1]))) {
      const line = ["12 грудня", "🗣️ Нове: «Розмова з героєм» (Практика). Рольова гра з місією: замовити сніданок, співбесіда, переговори… Герой говорить своїм голосом, ти відповідаєш голосом або текстом, після кожної відповіді розбір помилок українською. 18 розмов від A1 до C2."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const pr = HP.sections.find(x => x[0] === "practice"); if (pr) { pr[3].unshift(["Що таке «Розмова з героєм»?", "Практика → 🗣️ Розмова з героєм. Обери рівень і місію. Герой починає розмову, ти відповідаєш англійською (кнопка 🎙️ або текст). Під твоєю відповіддю з'являються виправлення. Коли місію виконано, натисни «Завершити розмову» і побачиш оцінку. Від 70% розмова зараховується в «Я вмію»."]); pr[4] && pr[4].unshift(["roleplay", "🗣️ Розмова з героєм"]); }
    }
  } catch (e) {}

  const css = document.createElement("style"); css.textContent = `
  .rp-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 980px; } .rp-lead { margin: 0; opacity: .9; }
  .rp-lvls { display: flex; gap: 8px; flex-wrap: wrap; } .rp-lvls button { display: flex; flex-direction: column; align-items: center; min-width: 64px; min-height: 52px; border: 2px solid var(--lc); background: rgba(255,255,255,.12); color: inherit; border-radius: 16px; padding: 6px 12px; cursor: pointer; font: inherit; } .rp-lvls button[aria-pressed=true] { background: var(--lc); color: #1d1410; } .rp-lvls small { font-size: 12px; }
  .rp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; } @media (max-width: 860px) { .rp-grid { grid-template-columns: 1fr; } }
  .rp-card { display: flex; gap: 12px; align-items: center; text-align: left; background: rgba(255,255,255,.95); color: #1d1410; border: 0; border-radius: 18px; padding: 12px; cursor: pointer; font: inherit; min-height: 96px; } .rp-card:focus-visible, .rp-card:hover { outline: 3px solid #fb923c; }
  .rp-av { width: 76px; height: 76px; border-radius: 18px; background: linear-gradient(160deg, #e0f2fe, #fce7f3); overflow: hidden; flex: none; position: relative; } .rp-av svg.robot { width: 100%; height: auto; animation: none; cursor: default; }
  .rp-card b { display: block; font-size: 16px; } .rp-card small { display: block; color: #57534e; } .rp-card em { font-style: normal; font-weight: 800; font-size: 13px; color: #c2410c; } .rp-card em.ok { color: #047857; }
  .rp-back { align-self: flex-start; border: 0; background: rgba(255,255,255,.85); color: #1d1410; border-radius: 99px; padding: 10px 16px; min-height: 44px; font: 700 14px inherit; cursor: pointer; }
  .rp-call { display: grid; grid-template-columns: minmax(0, 220px) minmax(0, 1fr); gap: 14px; } @media (max-width: 600px) { .rp-call { grid-template-columns: 1fr; } .rp-cam { width: 100%; max-width: 220px; justify-self: center; } }
  .rp-cam { position: relative; aspect-ratio: 4 / 5; border-radius: 24px; overflow: hidden; background: linear-gradient(160deg, #bae6fd, #fbcfe8); border: 3px solid #fff; box-shadow: 0 10px 30px #0004; } .rp-cam svg.robot { position: absolute; bottom: -6%; left: 5%; width: 90%; height: auto; cursor: default; }
  .rp-live { position: absolute; top: 10px; left: 10px; background: #0008; color: #4ade80; font-size: 12px; font-weight: 800; border-radius: 99px; padding: 3px 9px; z-index: 2; } .rp-nm { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); background: #0009; color: #fff; font-weight: 800; border-radius: 99px; padding: 3px 12px; z-index: 2; }
  .rp-mission { background: rgba(255,255,255,.95); color: #1d1410; border-radius: 20px; padding: 16px; display: flex; flex-direction: column; gap: 6px; } .rp-mission p { margin: 0; font-weight: 700; } .rp-mission small { color: #57534e; } .rp-lv { align-self: flex-start; font-weight: 800; border-radius: 99px; padding: 2px 10px; color: #1d1410; }
  .rp-msgs { display: flex; flex-direction: column; gap: 10px; max-height: 50vh; overflow: auto; padding: 4px; }
  .rp-hero, .rp-me { max-width: 85%; border-radius: 18px; padding: 10px 14px; position: relative; } .rp-hero { align-self: flex-start; background: #fff; color: #1d1410; padding-right: 44px; } .rp-me { align-self: flex-end; background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; }
  .rp-hero details { font-size: 13px; color: #57534e; margin-top: 4px; } .rp-say { position: absolute; top: 6px; right: 6px; border: 0; background: #fff1e6; border-radius: 99px; width: 32px; height: 32px; cursor: pointer; }
  .rp-fix { margin-top: 8px; background: #fff; color: #1d1410; border-radius: 12px; padding: 8px 10px; font-size: 13.5px; } .rp-fix s { color: #b91c1c; } .rp-fix ins { color: #047857; text-decoration: none; font-weight: 800; } .rp-good { margin-top: 6px; font-size: 13px; font-weight: 800; }
  .rp-wait, .rp-done { align-self: center; background: rgba(255,255,255,.9); color: #1d1410; border-radius: 99px; padding: 6px 14px; font-size: 13.5px; font-weight: 700; }
  .rp-form { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 8px; align-items: end; } .rp-form textarea { width: 100%; border: 0; border-radius: 16px; padding: 12px 14px; font: 16px inherit; resize: vertical; min-height: 48px; }
  .rp-mic, .rp-send { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #fff; cursor: pointer; font-size: 20px; } .rp-send { background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; }
  .rp-row { display: flex; gap: 8px; flex-wrap: wrap; } .rp-btn { border: 0; border-radius: 14px; padding: 10px 14px; min-height: 44px; font: 800 14px inherit; cursor: pointer; background: rgba(255,255,255,.9); color: #1d1410; } .rp-btn.main { background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; }
  .rp-card2 { background: rgba(255,255,255,.96); color: #1d1410; border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 8px; } .rp-big { font-size: 36px; font-weight: 800; } .rp-card2 s { color: #b91c1c; } .rp-card2 ins { color: #047857; text-decoration: none; font-weight: 800; }`;
  document.head.appendChild(css);
  if (location.hash.replace(/^#/, "").split("~")[0] === "roleplay") A.reroute && A.reroute();
})();
