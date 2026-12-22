/* Fun practice: detective cases (read clues in English and find who did it), comedy (funny mistakes, jokes, absurd stories)
   and movie phrases. Everything works inside the app; AI makes new cases and stories. */
(function () {
  const A = window.APP; if (!A || !A.L) return;
  const { $, esc, norm, shuffle, today, persist, toast, EXTRA } = A, L = A.L;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const say = (t, v = "buttery", r = 1) => L.sayOne(t, v, r);
  const lvTag = l => `<span class="lvt lvc-${l}">${l}</span>`;
  const CS = () => { const S = A.S; S.cases = S.cases || {}; const c = S.cases; c.solved = c.solved || {}; c.days = c.days || {}; c.ai = c.ai || []; c.fun = c.fun || {}; return c; };

  /* ================= Detective cases ================= */
  const CASES = [
  { id: "cake", lvl: "A1", emoji: "🎂", title: "The Missing Cake", title_uk: "Зниклий торт",
    intro_uk: "Бабуся спекла шоколадний торт, а за годину він зник. Прочитай історію, вислухай підозрюваних і знайди винного.",
    story: ["It is Sunday. Grandma makes a big chocolate cake. She puts it on the table in the kitchen at three o'clock.", "At four o'clock the cake is not there! There is chocolate on the floor. There are very small footprints with four toes. The window is closed."],
    words: ["cake|торт", "floor|підлога", "footprints|сліди", "toes|пальці (на нозі/лапі)", "closed|зачинений", "garden|сад"],
    suspects: [
      { name: "Tom", emoji: "👦", voice: "airy", en: "I was in the garden. I played football all afternoon. Look, my shoes are big and dirty!", uk: "Я був у саду. Я грав у футбол увесь день. Подивіться, у мене великі брудні кросівки!" },
      { name: "Mrs Brown", emoji: "👵", voice: "rounded", en: "I was at home. I don't like chocolate. I like apples!", uk: "Я була вдома. Я не люблю шоколад. Я люблю яблука!" },
      { name: "Biscuit", emoji: "🐶", voice: "glassy", en: "Woof! Woof! (Biscuit is a small dog. His nose is brown. Very brown. Chocolate brown.)", uk: "Гав! Гав! (Біскіт маленький пес. Його ніс коричневий. Дуже коричневий. Шоколадно-коричневий.)" }],
    qs: [["What time does Grandma put the cake on the table?", ["at two o'clock", "at three o'clock", "at four o'clock"], 1], ["Is the window open?", ["Yes, it is.", "No, it isn't."], 1], ["The footprints are…", ["very big", "very small", "red"], 1]],
    culprit: 2, why_uk: "Сліди маленькі й з чотирма пальцями, тобто це лапи. Вікно зачинене, отже чужий не заліз. А ніс Біскіта «шоколадно-коричневий» 🐶🍫 (Не хвилюйся, ветеринар сказав, що з ним усе гаразд!)" },
  { id: "vase", lvl: "A2", emoji: "🏺", title: "Who Broke the Vase?", title_uk: "Хто розбив вазу?",
    intro_uk: "Учора ввечері хтось розбив улюблену вазу тітки Роуз. Тут багато Past Simple: was, did, went.",
    story: ["Last night someone broke Aunt Rose's blue vase in the living room. It happened at about nine o'clock.", "When Aunt Rose came in, the TV was still on and a film was playing. There was water on the carpet, and next to the vase there was a long red hair."],
    words: ["broke|розбив (break)", "happened|сталося", "carpet|килим", "still|досі", "hair|волосина", "crash|гуркіт"],
    suspects: [
      { name: "Jack", emoji: "🧒", voice: "airy", en: "I was in my room. I was doing my homework all evening. I didn't leave my room.", uk: "Я був у своїй кімнаті. Увесь вечір робив домашку. Я не виходив з кімнати." },
      { name: "Lily", emoji: "👧", voice: "glassy", en: "I watched a film in the living room, but I went to bed at half past eight. I didn't see anything!", uk: "Я дивилася фільм у вітальні, але пішла спати о пів на дев'яту. Я нічого не бачила!" },
      { name: "Max", emoji: "🧑", voice: "rounded", en: "I was in the kitchen. I made a sandwich at nine and I heard a big crash!", uk: "Я був на кухні. О дев'ятій робив бутерброд і почув гучний гуркіт!" }],
    qs: [["When did it happen?", ["at half past eight", "at about nine o'clock", "in the morning"], 1], ["What did Max hear?", ["music", "a big crash", "a dog"], 1], ["What was on the carpet?", ["water", "juice", "paint"], 0]],
    culprit: 1, why_uk: "Ліля каже, що пішла спати о 8:30, але о дев'ятій фільм у вітальні ще йшов. А біля вази знайшли довгу руду волосину. Ліля заснула б, але ж ні: вона махнула рукою на страшному моменті фільму й зачепила вазу 😅" },
  { id: "phone", lvl: "A2", emoji: "📱", title: "The Café Phone Thief", title_uk: "Крадій телефона в кав'ярні",
    intro_uk: "Анна відійшла на дві хвилини, а її телефон зник. Хто з трьох людей біля столика його взяв?",
    story: ["On Saturday morning Anna was sitting in a café. She put her phone on the table and went to the toilet. When she came back two minutes later, her phone wasn't there.", "The waiter said three people were near her table: a man with an umbrella, a woman with a big bag and a student with headphones. It was a sunny day, and it wasn't raining at all. The waiter also said: \"The man with the umbrella opened it for a second inside the café. Strange!\""],
    words: ["waiter|офіціант", "umbrella|парасолька", "headphones|навушники", "sunny|сонячний", "raining|іде дощ", "strange|дивно"],
    suspects: [
      { name: "Mr Grey", emoji: "🧔", voice: "rounded", en: "I always carry an umbrella. I was reading my newspaper. I didn't move at all.", uk: "Я завжди ношу парасольку. Я читав газету. Я взагалі не рухався." },
      { name: "Ms Fox", emoji: "👩", voice: "airy", en: "I was paying for my coffee at the counter. Ask the waiter!", uk: "Я платила за каву біля стійки. Спитайте офіціанта!" },
      { name: "Ben", emoji: "🧑‍🎓", voice: "glassy", en: "I was listening to music. I didn't hear anything, sorry.", uk: "Я слухав музику. Я нічого не чув, вибачте." }],
    qs: [["Where did Anna go?", ["to the toilet", "home", "to the counter"], 0], ["How long was she away?", ["two minutes", "ten minutes", "an hour"], 0], ["Was it raining that day?", ["Yes, it was.", "No, it wasn't."], 1]],
    culprit: 0, why_uk: "Дощу не було, а містер Грей відкрив парасольку просто в кав'ярні. Він змахнув телефон у складену парасольку. «Не рухався» він, звісно 🙃" },
  { id: "email", lvl: "B1", emoji: "💻", title: "The Midnight Email", title_uk: "Лист опівночі",
    intro_uk: "Хтось надіслав грубий лист усім клієнтам веб-студії з комп'ютера менеджерки. Тут Past Perfect: had left, had locked.",
    story: ["At 11:58 pm on Friday, someone sent a rude email to all the clients of a small web studio. It was sent from the manager's computer. The manager, Ms Hart, had left the office at 6 pm and had locked her computer.", "On Monday the IT specialist checked the logs: the email had been sent from inside the office. The night guard remembered that a woman with a green laptop bag had come in at about 11:40 pm. Ms Hart's password was written on a sticky note under her keyboard, and last week she had refused to give someone a pay rise."],
    words: ["rude|грубий", "logs|журнали подій", "guard|охоронець", "sticky note|стікер", "pay rise|підвищення зарплати", "refused|відмовила"],
    suspects: [
      { name: "Oliver", emoji: "👨‍🎨", voice: "rounded", en: "I've never been to the office at night. On Friday I was at a concert from ten till one. I've still got the ticket.", uk: "Я ніколи не був в офісі вночі. У п'ятницю я був на концерті з десятої до першої. У мене досі є квиток." },
      { name: "Priya", emoji: "👩‍💻", voice: "glassy", en: "I was working from home all weekend. I don't even know Ms Hart's password. And I really deserved that pay rise, by the way.", uk: "Я працювала з дому всі вихідні. Я навіть не знаю пароля пані Гарт. І, до речі, я справді заслужила те підвищення." },
      { name: "Sam", emoji: "🧑", voice: "airy", en: "I stayed late on Friday because I had to finish a layout, but I left at nine. The guard saw me leave.", uk: "У п'ятницю я затримався, бо мав доробити макет, але пішов о дев'ятій. Охоронець бачив, як я виходив." }],
    qs: [["What time was the email sent?", ["at 6 pm", "at 11:40 pm", "at 11:58 pm"], 2], ["Where was it sent from?", ["from someone's home", "from inside the office", "from a café"], 1], ["Who did the guard see at 11:40?", ["a man with a ticket", "a woman with a green bag", "the IT specialist"], 1]],
    culprit: 1, why_uk: "Лист надіслали з офісу, а охоронець бачив жінку з зеленою сумкою для ноутбука. З трьох підозрюваних жінка лише Пріа. Вона ж і проговорилася про підвищення, якого їй не дали. Пароль на стікері під клавіатурою: класика 🤦‍♀️" },
  { id: "painting", lvl: "B1", emoji: "🖼️", title: "The Fresh Fake", title_uk: "Свіжа підробка",
    intro_uk: "Галерея мала продати знамениту картину, але експерт помітив підробку. Хто підмінив оригінал?",
    story: ["A small gallery was going to sell a famous painting of sunflowers for a million euros. The day before the sale, an expert noticed that the painting was a fake: the paint was still slightly soft, which means it had been painted very recently.", "Only three people had a key to the storeroom. Behind the fake, the detective found a receipt from an art shop for oil paints and a large canvas, paid by card in the name of R. Lane. The painting was insured for two million euros."],
    words: ["fake|підробка", "sale|продаж", "slightly|трохи", "storeroom|комора", "receipt|чек", "insured|застрахований"],
    suspects: [
      { name: "Mr Robert Lane", emoji: "🤵", voice: "rounded", en: "Why would I steal from my own gallery? I'll lose everything if the sale is cancelled!", uk: "Навіщо мені красти у власної галереї? Я все втрачу, якщо продаж скасують!" },
      { name: "Mia", emoji: "👩‍🎨", voice: "airy", en: "I do paint copies for tourists, but I sign every copy on the back. Check it!", uk: "Я справді малюю копії для туристів, але підписую кожну копію ззаду. Перевірте!" },
      { name: "Victor", emoji: "💂", voice: "glassy", en: "I was on duty every night this week. Nobody came in. Although… I did sleep a little on Tuesday.", uk: "Я чергував щоночі цього тижня. Ніхто не заходив. Хоча… у вівторок я трохи поспав." }],
    qs: [["Why did the expert think it was a fake?", ["the colours were wrong", "the paint was still soft", "it was too small"], 1], ["How many people had a key?", ["two", "three", "five"], 1], ["What did Victor admit?", ["he slept a little", "he painted a copy", "he lost his key"], 0]],
    culprit: 0, why_uk: "Чек оплачено карткою R. Lane, а власника звуть Robert Lane. Підпису Мії на підробці немає. А головне: картина застрахована на 2 млн, удвічі більше за ціну продажу. «Втратити» оригінал йому вигідніше 💰" },
  { id: "podcast", lvl: "B2", emoji: "🎙️", title: "The Silent Podcast", title_uk: "Подкаст, що замовк",
    intro_uk: "Перед 100-м випуском подкасту хтось перерізав кабель. Уважно читай деталі: тут умовні речення й непрямі натяки.",
    story: ["Popular podcaster Jade Moss was about to record her 100th episode live when the microphones suddenly went silent. The sound engineer discovered that someone had deliberately cut a cable behind the mixing desk.", "The cut was clean, as if made with very sharp scissors, and a tiny piece of gold glitter was stuck to the tape. The show had to be cancelled, and Jade's rival, whose show is broadcast at the same time, gained thousands of listeners that night. Later Jade remembered that, during make-up, someone had left the room for about ten minutes \"to find a better brush\"."],
    words: ["deliberately|навмисно", "mixing desk|мікшерний пульт", "glitter|блискітки", "stuck|прилип", "rival|суперник", "gained|здобув"],
    suspects: [
      { name: "Leo", emoji: "🎧", voice: "rounded", en: "If I'd wanted to ruin the show, I wouldn't have found the problem in five minutes, would I?", uk: "Якби я хотів зіпсувати шоу, я б не знайшов проблему за п'ять хвилин, правда ж?" },
      { name: "Coco", emoji: "💄", voice: "airy", en: "I was doing Jade's make-up the whole time, she can confirm it. And I never go near the cables, darling.", uk: "Я весь час робила Джейд макіяж, вона підтвердить. І я ніколи не підходжу до кабелів, люба." },
      { name: "Danny", emoji: "🧑‍💼", voice: "glassy", en: "Yes, I work part-time for both shows, but that's just business. I was getting coffee for everyone.", uk: "Так, я працюю на обидва шоу, але це просто бізнес. Я ходив по каву для всіх." }],
    qs: [["What happened to the microphones?", ["they went silent", "they were stolen", "they caught fire"], 0], ["What was stuck to the tape?", ["a hair", "gold glitter", "coffee"], 1], ["Why might people suspect Danny?", ["he also works for the rival", "he carries scissors", "he hates podcasts"], 0]],
    culprit: 1, why_uk: "Золоті блискітки й гострі ножиці є саме в косметичці візажистки. Коко каже, що була з Джейд «увесь час», але Джейд пригадала, що та виходила на 10 хвилин «по кращий пензлик». Денні підозрілий, але це відволікаючий маневр 😉" }].concat(window.MORE_CASES || []);

  const caseView = (host, c, back) => {
    const st = CS(), solved = st.solved[c.id];
    host.innerHTML = `<button class="back" data-go="${back}">← Усі справи</button>
      <div class="cs-head"><span class="cs-emo">${c.emoji || "🕵️"}</span><div><span class="badge">Справа · ${c.lvl}</span><h1 class="page-h" style="margin-top:8px">${esc(c.title)}</h1><p class="muted" style="margin:2px 0 0">${esc(c.title_uk || "")}</p></div></div>
      <p class="lead">${esc(c.intro_uk || "")}</p>
      <div class="cs-steps"><b>Як розслідувати:</b> 1 · прочитай і послухай історію → 2 · вислухай підозрюваних → 3 · дай відповіді на питання → 4 · назви винного.</div>
      <h2 class="sec-h">1 · Історія <small>натисни 🔊, щоб послухати</small></h2>
      <div class="cs-story">${c.story.map((p, i) => `<p><button class="cs-say" data-st="${i}" aria-label="Послухати">🔊</button> <span class="sent" data-s="${esc(p)}">${A.tokenize(p)}</span></p>`).join("")}</div>
      ${c.words && c.words.length ? `<div class="cs-words">${c.words.map(w => { const [en, uk] = w.split("|"); return `<button data-sheet="${esc(en)}" data-uk="${esc(uk || "")}"><b>${esc(en)}</b> ${esc(uk || "")}</button>`; }).join("")}</div>` : ""}
      <h2 class="sec-h">2 · Підозрювані <small>натисни на картку, щоб почути, і на сірий текст, щоб побачити переклад</small></h2>
      <div class="cs-sus">${c.suspects.map((s, i) => `<div class="cs-s" data-s="${i}"><span class="cs-se">${s.emoji || "🙂"}</span><b>${esc(s.name)}</b><p>“${esc(s.en)}”</p><button class="cs-uk hidden">${esc(s.uk || "")}</button></div>`).join("")}</div>
      <h2 class="sec-h">3 · Перевір, чи уважно читала</h2><div class="ex" id="csQ"></div>
      <h2 class="sec-h">4 · Хто це зробив?</h2>
      <div class="cs-acc">${c.suspects.map((s, i) => `<button data-acc="${i}">${s.emoji || "🙂"} ${esc(s.name)}</button>`).join("")}</div>
      <div id="csRes">${solved ? `<div class="cs-win">✓ Цю справу ти вже розкрила.<br>${esc(c.why_uk)}</div>` : ""}</div>`;
    A.mountEx($("#csQ"), { t: "choice", q: "Обери правильну відповідь", items: c.qs }, 0);
    host.querySelectorAll("[data-st]").forEach(b => b.onclick = () => say(c.story[+b.dataset.st], "buttery", .95));
    host.querySelectorAll(".cs-s").forEach(el => el.onclick = e => { const s = c.suspects[+el.dataset.s]; if (e.target.closest(".cs-uk")) { e.target.closest(".cs-uk").classList.toggle("hidden"); return; } say(s.en, s.voice || "airy", 1); });
    let tries = 0;
    host.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => {
      const i = +b.dataset.acc, R = $("#csRes"); tries++;
      if (i === c.culprit) { b.classList.add("ok"); st.solved[c.id] = today(); st.days[today()] = 1; persist(); try { A.learned(); } catch (e) {} A.refreshChrome && A.refreshChrome();
        R.innerHTML = `<div class="cs-win"><div style="font-size:44px">🕵️‍♀️🎉</div><b>Справу розкрито${tries === 1 ? " з першої спроби" : ""}!</b><p>${esc(c.why_uk)}</p><button class="btn accent" data-go="cases">Наступна справа →</button></div>`; say("Case closed! Great job, detective!", "airy", 1); }
      else { b.classList.add("no"); b.disabled = true; R.innerHTML = `<div class="cs-lose">Хм, у ${esc(c.suspects[i].name)} є пояснення. Перечитай історію ще раз і подумай, яка деталь не сходиться 🔍</div>`; }
    });
  };

  EXTRA.cases = (host, arg) => {
    const st = CS(), all = [...CASES, ...st.ai];
    const c = all.find(x => x.id === arg); if (c) { caseView(host, c, "cases"); return; }
    const myL = A.gLevel ? A.gLevel() : "A1", fl = LV.includes(String(arg).replace(/^lv-/, "")) ? String(arg).replace(/^lv-/, "") : myL;
    const today_ = CASES.find(x => x.lvl === fl && !st.solved[x.id]) || CASES.find(x => !st.solved[x.id]);
    host.innerHTML = `<div class="unit-head"><div><span class="badge">Читання · логіка · гумор</span><h1 class="page-h" style="margin-top:12px">🕵️ Розслідування</h1><p class="lead">Ти детектив. Читаєш історію англійською, слухаєш підозрюваних, шукаєш деталь, яка не сходиться, і називаєш винного. На кожному рівні від A1 до C2 щонайменше 10 справ. Обери рівень нижче.</p></div>
      <div class="lvl-stat"><div><div class="lbl">Розкрито</div><div class="num">${Object.keys(st.solved).length}</div></div></div></div>
      <h2 class="sec-h cs-new-h">🆕 Нова справа від AI <small>обери рівень, і AI за 10–20 секунд напише нову справу</small></h2>
      <div class="panel cs-new"><div class="row"><div class="lv-pick" id="csLv">${LV.map(l => `<button data-lv="${l}" class="lvc-${l}" aria-pressed="${l === (A.gLevel ? A.gLevel() : "A2")}">${l}</button>`).join("")}</div>

      <button class="btn accent" id="csNew">Створити справу</button></div><div id="csOut" style="margin-top:10px"></div></div>
      <h2 class="sec-h">📚 Готові справи</h2>
      <div class="lv-pick" id="csF" style="margin:6px 0 12px">${LV.map(l => { const n = all.filter(x => x.lvl === l), d = n.filter(x => st.solved[x.id]).length; return `<button data-f="${l}" class="lvc-${l}" aria-pressed="${l === fl}">${l} <small style="opacity:.75">${d}/${n.length}</small></button>`; }).join("")}</div>
      <div class="cs-list">${all.filter(x => x.lvl === fl).map(x => `<button class="cs-card ${st.solved[x.id] ? "done" : ""} ${x === today_ ? "next" : ""}" data-go="cases~${esc(x.id)}"><span class="cs-emo">${x.emoji || "🕵️"}</span><span>${lvTag(x.lvl)} ${x.ai ? `<span class="lvt" style="background:#334155;color:#fff">AI</span>` : ""}</span><b>${esc(x.title)}</b><small>${esc(x.title_uk || "")}</small><em>${st.solved[x.id] ? "✓ розкрито" : x === today_ ? "▶ почати" : "розслідувати"}</em></button>`).join("")}</div>
`;
    $("#csF").onclick = e => { const b = e.target.closest("[data-f]"); if (b) EXTRA.cases(host, "lv-" + b.dataset.f); };
    $("#csLv").onclick = e => { const b = e.target.closest("[data-lv]"); if (b) $("#csLv").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
    $("#csNew").onclick = async e => {
      const b = e.currentTarget, lv = ($("#csLv [aria-pressed=true]") || {}).dataset?.lv || "A2", g = ["a theft in an office", "a mystery at a hotel", "a puzzle at a museum", "a disappearance on a train", "a sabotage at a concert", "a fraud in a small company", "a mystery at a university", "a crime at a restaurant", "a mystery in a city park", "a secret at a film set"][Math.floor(Math.random() * 10)]; b.disabled = true; b.textContent = "Вигадую справу…";
      try {
        const r = await L.ai(`Create an ORIGINAL short whodunit for a Ukrainian learner of English at CEFR level ${lv}: ${g}, serious and logical, not silly. Exactly 3 suspects, one is guilty. The story must contain 2-3 concrete clues that logically point to the culprit, and one suspect's statement must contradict a clue. Language strictly at level ${lv}. Return JSON {"title":"English title","title_uk":"Ukrainian title","emoji":"one emoji","intro_uk":"1-2 sentences in Ukrainian","story":["2-3 short paragraphs in English"],"words":["6 key words as english|українською"],"suspects":[{"name":"","emoji":"","en":"what they say, 1-3 sentences","uk":"translation"}],"qs":[["comprehension question in English",["option","option","option"],correct_index_number]],"culprit":index_number,"why_uk":"short funny explanation in Ukrainian of how the clues prove it"}. Give 3 questions.`, { modelTier: "default" });
        if (!r || !Array.isArray(r.story) || !Array.isArray(r.suspects) || r.suspects.length < 2 || typeof r.culprit !== "number") throw 0;
        const voices = ["airy", "rounded", "glassy"];
        const nc = { id: "ai" + Date.now().toString(36), ai: 1, lvl: lv, emoji: r.emoji || "🕵️", title: String(r.title || "Mystery"), title_uk: String(r.title_uk || ""), intro_uk: String(r.intro_uk || ""), story: r.story.map(String).slice(0, 4), words: (r.words || []).map(String).filter(w => w.includes("|")).slice(0, 8),
          suspects: r.suspects.slice(0, 4).map((s, i) => ({ name: String(s.name || "?"), emoji: s.emoji || "🙂", voice: voices[i % 3], en: String(s.en || ""), uk: String(s.uk || "") })),
          qs: (r.qs || []).filter(q => Array.isArray(q) && Array.isArray(q[1]) && q[2] < q[1].length).slice(0, 4), culprit: Math.max(0, Math.min(r.suspects.length - 1, r.culprit)), why_uk: String(r.why_uk || "") };
        st.ai.unshift(nc); st.ai = st.ai.slice(0, 20); persist(); A.go("cases~" + nc.id);
      } catch (er) { L.aiErr($("#csOut"), er); b.disabled = false; b.textContent = "Спробувати ще"; }
    };
  };

  /* ================= Comedy ================= */
  const MIST = [
    ["I am boring at work.", "«Я нудна людина на роботі» 😴", ["I am bored at work.", "I am boring at work."], 0, "boring = нудний (про того, хто нудить інших), bored = мені нудно."],
    ["Can I become a coffee?", "«Можна мені стати кавою?» ☕🪄", ["Can I get a coffee?", "Can I become a coffee?"], 0, "become = ставати кимось. У кав'ярні кажуть get або have."],
    ["Nice to eat you!", "«Приємно тебе з'їсти!» 🧛", ["Nice to meet you!", "Nice to eat you!"], 0, "meet = знайомитися. Одна буква, і ти вже канібал."],
    ["My teacher is very sympathetic.", "«Мій вчитель дуже співчутливий» (а ти хотіла «симпатичний») 🥲", ["My teacher is very nice.", "My teacher is very sympathetic."], 0, "sympathetic = співчутливий. «Симпатичний» = nice, cute, good-looking."],
    ["I'm going to the magazine to buy bread.", "«Іду в журнал купити хліба» 📰🍞", ["I'm going to the shop to buy bread.", "I'm going to the magazine to buy bread."], 0, "magazine = журнал. Магазин = shop / store."],
    ["I have 25 years.", "«У мене є 25 років» (зберігаю в шафі) 📦", ["I'm 25.", "I have 25 years."], 0, "Вік в англійській через be: I'm 25 (years old)."],
    ["Can you borrow me your pen?", "«Можеш позичити в мене свою ручку?» 🤯", ["Can you lend me your pen?", "Can you borrow me your pen?"], 0, "lend = дати в борг, borrow = взяти в борг."],
    ["My sister is very accurate.", "«Моя сестра дуже точна» (як снайпер) 🎯", ["My sister is very tidy.", "My sister is very accurate."], 0, "accurate = точний. Акуратна = tidy, neat."],
    ["This topic is very actual.", "«Ця тема дуже фактична» 🤔", ["This topic is very relevant.", "This topic is very actual."], 0, "actual = справжній, фактичний. Актуальний = relevant, topical."],
    ["I'm so exciting about the concert!", "«Я така захоплива щодо концерту!» 💃 (ну, можливо)", ["I'm so excited about the concert!", "I'm so exciting about the concert!"], 0, "-ed = як ти почуваєшся, -ing = яке щось/хтось для інших."],
    ["Let's make a photo!", "Зрозуміють, але звучить як «виготовимо фото на заводі» 🏭", ["Let's take a photo!", "Let's make a photo!"], 0, "Фото в англійській беруть: take a photo."],
    ["I will kill two flies with one hit.", "«Уб'ю двох мух одним ударом» 🪰🪰", ["I'll kill two birds with one stone.", "I will kill two flies with one hit."], 0, "Ідіоми не перекладаються дослівно. Англійською б'ють двох пташок одним каменем."],
    ["I'm hungry, I could eat a horse.", "Це ПРАВИЛЬНО! Англійці справді так кажуть 🐴", ["I'm hungry, I could eat a horse.", "I'm hungry, I could eat an elephant."], 0, "Ідіома: I could eat a horse = я голодна як вовк."],
    ["Shut up! Really?", "Між друзями «Shut up!» може означати «Та ну! Не може бути!» 😲", ["Both are OK between friends", "Never say it"], 0, "Тон вирішує: Shut up! з усмішкою = «Та не може бути!»"]
  ];
  const JOKES = [
    ["Why did the scarecrow win an award?", "Because he was outstanding in his field.", "outstanding = видатний, а out standing in his field = «стояв посеред свого поля» 🌾"],
    ["Why don't skeletons fight each other?", "They don't have the guts.", "guts = кишки і водночас сміливість 💀"],
    ["What do you call a fake noodle?", "An impasta.", "impostor (самозванець) + pasta 🍝"],
    ["Why was the maths book sad?", "Because it had too many problems.", "problems = задачі і проблеми 📘"],
    ["Why can't you trust atoms?", "Because they make up everything.", "make up = складати (з атомів) і вигадувати ⚛️"],
    ["What do you call a bear with no teeth?", "A gummy bear.", "gummy = беззубий (ясна, gums) і жувальний ведмедик 🐻"],
    ["Why was the musician arrested?", "Because he got into treble.", "treble (високі ноти) звучить як trouble (проблеми) 🎻"],
    ["What's an astronaut's favourite key on a computer?", "The space bar.", "space = космос і пробіл 🚀"],
    ["Why did the web developer go broke?", "Because he used up all his cache.", "cache (кеш) звучить як cash (готівка) 💸"],
    ["What do you call a dog that does magic tricks?", "A labracadabrador.", "Labrador + abracadabra 🐕✨"],
    ["Why did the cookie go to the doctor?", "Because it felt crummy.", "crummy = паскудно, а crumbs = крихти 🍪"],
    ["Why did the painter go to jail?", "Because he was framed.", "framed = поставили в рамку і підставили 🖼️"]
  ];
  EXTRA.fun = (host, arg) => {
    const tab = ["mist", "jokes", "story"].includes(arg) ? arg : "mist", st = CS();
    host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">😂 Комедія</h1><p class="lead">Сміємося й запам'ятовуємо: смішні помилки, які роблять українці, англійські жарти-каламбури й абсурдні історії від AI.</p></div></div>
      <div class="bk-tabs"><button data-go="fun~mist" aria-pressed="${tab === "mist"}">🙈 Що почують англійці?</button><button data-go="fun~jokes" aria-pressed="${tab === "jokes"}">🎭 Жарти-каламбури</button><button data-go="fun~story" aria-pressed="${tab === "story"}">🦄 Абсурдна історія</button></div><div id="fnB" style="margin-top:14px"></div>`;
    const B = $("#fnB");
    if (tab === "mist") {
      let i = 0, right = 0; const order = shuffle(MIST.map((_, k) => k));
      const draw = () => { if (i >= order.length) { B.innerHTML = `<div class="dl-done"><div class="dl-big">😂</div><h2>${right} з ${order.length}</h2><p class="muted">Тепер ці помилки точно не зробиш!</p><button class="btn accent" data-go="fun~jokes">До жартів →</button></div>`; return; }
        const [w, heard, opts, a, note] = MIST[order[i]], sh = shuffle(opts.map((o, k) => [o, k]));
        B.innerHTML = `<div class="dl-card"><span class="muted">${i + 1} / ${order.length} · Хтось сказав:</span><div class="fn-q">“${esc(w)}”</div><button class="btn small ghost" id="fnH">🙈 Що почують англійці?</button><div class="fn-heard" id="fnHd" hidden>${esc(heard)}</div><div class="muted" style="margin-top:6px">Як правильно?</div><div class="dl-opts">${sh.map(([o, k]) => `<button class="dl-opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><div class="dl-fb" id="fnF"></div><button class="btn accent" id="fnN" hidden>Далі →</button></div>`;
        $("#fnH").onclick = () => { $("#fnHd").hidden = false; };
        B.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const good = +b.dataset.k === a; if (good) right++; b.classList.add(good ? "ok" : "no"); B.querySelectorAll("[data-k]").forEach(x => { x.disabled = true; if (+x.dataset.k === a) x.classList.add("ok"); }); $("#fnHd").hidden = false; $("#fnF").innerHTML = `<span class="${good ? "good" : "bad"}">${good ? "Так! ✓" : "Майже 🙂"}</span> ${esc(note)}`; say(opts[a], "airy", 1); $("#fnN").hidden = false; });
        $("#fnN").onclick = () => { i++; draw(); }; };
      draw();
    } else if (tab === "jokes") {
      let i = 0; const order = shuffle(JOKES.map((_, k) => k));
      const draw = () => { const [q, a, ex] = JOKES[order[i % order.length]], wrong = shuffle(JOKES.filter(j => j[1] !== a)).slice(0, 2).map(j => j[1]), opts = shuffle([a, ...wrong]);
        B.innerHTML = `<div class="dl-card"><span class="muted">Жарт ${i % order.length + 1} / ${order.length} · обери смішну відповідь</span><div class="fn-q">${esc(q)} <button class="cs-say" id="fnSay">🔊</button></div><div class="dl-opts" style="grid-template-columns:1fr">${opts.map(o => `<button class="dl-opt">${esc(o)}</button>`).join("")}</div><div class="dl-fb" id="fnF"></div><button class="btn accent" id="fnN" hidden>Ще жарт →</button></div>`;
        $("#fnSay").onclick = () => say(q, "rounded", 1);
        B.querySelectorAll(".dl-opt").forEach(b => b.onclick = () => { const good = b.textContent === a; b.classList.add(good ? "ok" : "no"); B.querySelectorAll(".dl-opt").forEach(x => { x.disabled = true; if (x.textContent === a) x.classList.add("ok"); }); $("#fnF").innerHTML = `<span class="${good ? "good" : "bad"}">${good ? "Ха-ха, так! 😂" : "Ні, але ось панчлайн 👇"}</span><br>${esc(ex)}`; L.sayLines([{ text: q, voice: "rounded" }, { text: a, voice: "airy" }], 1); $("#fnN").hidden = false; });
        $("#fnN").onclick = () => { i++; draw(); }; };
      draw();
    } else {
      B.innerHTML = `<div class="panel"><p class="muted" style="margin-top:0">AI напише коротку абсурдну історію на твоєму рівні з пропусками. Впиши слова, потім послухай історію.</p><div class="row"><div class="lv-pick" id="fnLv">${LV.map(l => `<button data-lv="${l}" class="lvc-${l}" aria-pressed="${l === (A.gLevel ? A.gLevel() : "A2")}">${l}</button>`).join("")}</div>
        <input class="field" id="fnT" placeholder="Герой: напр. кіт-програміст, бабуся-рокерка" style="flex:1;min-width:200px"><button class="btn accent" id="fnGo">Написати історію</button></div><div id="fnS" style="margin-top:12px"></div></div>`;
      $("#fnLv").onclick = e => { const b = e.target.closest("[data-lv]"); if (b) $("#fnLv").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); };
      $("#fnGo").onclick = async e => { const b = e.currentTarget, lv = ($("#fnLv [aria-pressed=true]") || {}).dataset?.lv || "A2", hero = $("#fnT").value.trim() || "a cat who wants to be a pop star"; b.disabled = true; b.textContent = "Пишу…";
        try { const r = await L.ai(`Write a short ABSURD and funny original story (8 sentences) for a learner of English at CEFR level ${lv}. Main character: ${hero}. Use vocabulary and grammar of level ${lv}. Return JSON {"title":"...","items":["8 sentences, in each mark one key word or verb form in curly braces with a hint in brackets at the end, e.g. 'The cat {wanted} to sing. (want)'"],"punchline_uk":"one funny sentence in Ukrainian about the ending"}`, { modelTier: "quick" });
          const items = (r.items || []).filter(x => typeof x === "string" && /\{[^}]+\}/.test(x)).slice(0, 10); if (!items.length) throw 0;
          const full = items.map(x => x.replace(/\{([^}]+)\}/g, "$1").replace(/\s*\([^)]*\)\s*$/, "")).join(" ");
          $("#fnS").innerHTML = `<h3 style="margin:6px 0">${esc(r.title || "")}</h3><div class="ex" id="fnEx"></div><div class="row" style="margin-top:10px"><button class="btn ghost" id="fnPl">🔊 Послухати всю історію</button></div>${r.punchline_uk ? `<p class="muted">😂 ${esc(r.punchline_uk)}</p>` : ""}`;
          A.mountEx($("#fnEx"), { t: "gap", q: "Впиши слова", items }, 0); $("#fnPl").onclick = () => say(full, "airy", .95);
        } catch (er) { L.aiErr($("#fnS"), er); }
        b.disabled = false; b.textContent = "Ще історію"; };
    }
  };

  /* ================= Movie phrases ================= */
  const FILMS = [
    ["We need to talk.", "Нам треба поговорити.", "Драма: зараз буде серйозна розмова 😬"], ["It's not what it looks like!", "Це не те, що ти думаєш!", "Комедія: героя застали в дивній ситуації"],
    ["I'll be right back.", "Я зараз повернуся.", "Жахи: після цих слів герой зазвичай не повертається 👻"], ["Are you kidding me?", "Ти знущаєшся? / Серйозно?", "Коли щось неймовірне або дратує"],
    ["Trust me.", "Довірся мені.", "Перед ризикованим планом"], ["Let's get out of here!", "Тікаймо звідси!", "Бойовик: усе вибухає"],
    ["You scared me!", "Ти мене налякала!", "Хтось тихо підкрався"], ["Don't move!", "Не рухайся!", "Детектив або бойовик"],
    ["It's a long story.", "Це довга історія.", "Коли не хочеш пояснювати"], ["What are you doing here?", "Що ти тут робиш?", "Несподівана зустріч"],
    ["I can explain!", "Я можу все пояснити!", "Комедія: пояснення буде гірше за ситуацію"], ["Keep the change.", "Решти не треба.", "Платиш таксисту в поспіху"],
    ["I'm on my way.", "Я вже їду.", "Коли запізнюєшся (а насправді ще вдома)"], ["Cover me!", "Прикрий мене!", "Бойовик"],
    ["Leave me alone!", "Дай мені спокій!", "Сварка"], ["Long time no see!", "Сто років не бачились!", "Зустріч старих друзів"],
    ["Make yourself at home.", "Почувайся як удома.", "Гість прийшов"], ["Over my dead body!", "Тільки через мій труп!", "Категорично ні"],
    ["Mind your own business.", "Не лізь не в свою справу.", "Хтось занадто цікавий"], ["I knew it!", "Я так і знала!", "Підозра підтвердилася"],
    ["You did it!", "Ти змогла!", "Фінал, усі радіють"], ["Not again!", "Тільки не знову!", "Та сама біда вдруге"],
    ["Who's there?", "Хто там?", "Жахи: скрип у темряві"], ["Wait for me!", "Зачекайте мене!", "Біжиш за друзями"],
    ["Can you keep a secret?", "Вмієш зберігати таємниці?", "Зараз буде плітка"], ["Something's wrong.", "Щось не так.", "Детектив: героїня відчуває підступ"],
    ["Follow that car!", "Їдьте за тією машиною!", "Детектив сідає в таксі"], ["It's not over yet.", "Це ще не кінець.", "Перед другою частиною 😉"],
    ["Here we go again.", "Ну от, знову.", "Знову те саме"], ["Break a leg!", "Ні пуху ні пера!", "Перед виступом (дослівно «зламай ногу»)"],
    ["Say cheese!", "Скажи «сир»! (усміхнись)", "Фотографуємося"], ["Better late than never.", "Краще пізно, ніж ніколи.", "Хтось нарешті прийшов"],
    ["I've got this.", "Я впораюся.", "Героїня береться за складне"], ["Calm down!", "Заспокойся!", "Хтось панікує"],
    ["What's going on?", "Що відбувається?", "Заходиш у хаос"], ["You're fired!", "Ви звільнені!", "Офісна комедія"]
  ];
  EXTRA.films = (host, arg) => {
    const quiz = arg === "quiz";
    host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">🎬 Фрази з кіно</h1><p class="lead">Фрази, які постійно звучать у фільмах і серіалах. Слухай різними голосами, натискай 🎬, щоб AI написав і програв сцену з цією фразою.</p></div></div>
      <div class="bk-tabs"><button data-go="films" aria-pressed="${!quiz}">📜 Усі фрази</button><button data-go="films~quiz" aria-pressed="${quiz}">🎯 Що скаже герой?</button></div><div id="flB" style="margin-top:14px"></div>`;
    const B = $("#flB");
    if (!quiz) {
      B.innerHTML = `<div class="fl-grid">${FILMS.map(([en, uk, s], i) => `<div class="fl-card"><button class="fl-en" data-i="${i}">🔊 ${esc(en)}</button><span class="tuk">${esc(uk)}</span><small>${esc(s)}</small><div class="row" style="gap:6px"><button class="btn small ghost" data-voices="${i}">👥 Голоси</button><button class="btn small ghost" data-sheet="${esc(en)}" data-uk="${esc(uk)}">🎬 Сцена</button></div></div>`).join("")}</div>`;
      B.onclick = e => { const a = e.target.closest("[data-i]"); if (a) say(FILMS[+a.dataset.i][0], "airy", 1); const v = e.target.closest("[data-voices]"); if (v) { const t = FILMS[+v.dataset.voices][0]; L.sayLines(["glassy", "rounded", "airy", "buttery"].map(voice => ({ text: t, voice })), 1); } };
    } else {
      let i = 0, right = 0; const order = shuffle(FILMS.map((_, k) => k)).slice(0, 10);
      const draw = () => { if (i >= order.length) { B.innerHTML = `<div class="dl-done"><div class="dl-big">🎬</div><h2>${right} з ${order.length}</h2><button class="btn accent" data-go="films~quiz">Ще раз</button></div>`; return; }
        const [en, uk, s] = FILMS[order[i]], opts = shuffle([en, ...shuffle(FILMS.filter(f => f[0] !== en)).slice(0, 2).map(f => f[0])]);
        B.innerHTML = `<div class="dl-card"><span class="muted">${i + 1} / ${order.length}</span><div class="fn-q">${esc(s)}</div><div class="muted">Що скаже герой? («${esc(uk)}»)</div><div class="dl-opts" style="grid-template-columns:1fr">${opts.map(o => `<button class="dl-opt">${esc(o)}</button>`).join("")}</div><button class="btn accent" id="flN" hidden>Далі →</button></div>`;
        B.querySelectorAll(".dl-opt").forEach(b => b.onclick = () => { const good = b.textContent === en; if (good) right++; b.classList.add(good ? "ok" : "no"); B.querySelectorAll(".dl-opt").forEach(x => { x.disabled = true; if (x.textContent === en) x.classList.add("ok"); }); say(en, "airy", 1); $("#flN").hidden = false; });
        $("#flN").onclick = () => { i++; draw(); }; };
      draw();
    }
  };

  A.FUN = { CASES, todayCase: () => CASES.find(x => !CS().solved[x.id]), CS };

  const css = document.createElement("style"); css.textContent = `
  .cs-head { display: flex; align-items: center; gap: 16px; margin-top: 6px; } .cs-emo { font-size: 46px; line-height: 1; }
  .cs-steps { padding: 12px 14px; border-radius: 14px; background: rgba(250,204,21,.12); border: 1px solid rgba(250,204,21,.35); font-size: 14px; margin: 10px 0; }
  .cs-story { padding: 16px 18px; border-radius: 18px; background: #fdf6e3; color: #2a2118; font-family: Georgia, serif; font-size: 17px; line-height: 1.6; } .cs-story p { margin: 6px 0; }
  .cs-say { border: 0; background: none; cursor: pointer; font-size: 16px; padding: 0 4px; }
  .cs-words { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; } .cs-words button { padding: 6px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13px; cursor: pointer; } .cs-words b { font-weight: 600; }
  .cs-sus { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px; }
  .cs-s { padding: 14px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); cursor: pointer; display: flex; flex-direction: column; gap: 6px; } .cs-s:hover { border-color: #facc15; } .cs-se { font-size: 36px; } .cs-s p { margin: 0; font-style: italic; }
  .cs-uk { text-align: left; border: 0; background: none; color: inherit; font: inherit; font-size: 13px; opacity: .75; padding: 0; cursor: pointer; } .cs-uk.hidden { color: transparent; text-shadow: 0 0 8px rgba(255,255,255,.6); }
  .cs-acc { display: flex; flex-wrap: wrap; gap: 8px; } .cs-acc button { padding: 12px 18px; border-radius: 16px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: inherit; font: inherit; font-size: 15px; cursor: pointer; } .cs-acc .ok { background: rgba(52,211,153,.3); border-color: #34d399; } .cs-acc .no { background: rgba(248,113,113,.2); border-color: #f87171; opacity: .7; }
  .cs-win, .cs-lose { margin-top: 12px; padding: 16px; border-radius: 18px; text-align: center; } .cs-win { background: rgba(52,211,153,.14); border: 1px solid rgba(52,211,153,.5); } .cs-lose { background: rgba(248,113,113,.12); border: 1px solid rgba(248,113,113,.4); }
  .cs-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; margin-top: 14px; }
  .cs-card { display: flex; flex-direction: column; align-items: flex-start; gap: 5px; padding: 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: inherit; font: inherit; text-align: left; cursor: pointer; } .cs-card b { font-size: 15.5px; } .cs-card small { opacity: .7; } .cs-card em { font-style: normal; font-size: 12.5px; margin-top: auto; opacity: .85; }
  .cs-card.done { border-color: rgba(52,211,153,.5); } .cs-card.next { border-color: #facc15; box-shadow: 0 0 0 3px rgba(250,204,21,.2); }
  .fn-q { font: 500 21px Montserrat, sans-serif; margin: 6px 0; } .fn-heard { padding: 10px 14px; border-radius: 14px; background: rgba(244,114,182,.15); font-size: 15px; }
  .fl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; } .fl-card { padding: 14px; border-radius: 18px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); display: flex; flex-direction: column; gap: 5px; }
  .fl-en { text-align: left; border: 0; background: none; color: inherit; font: 600 16px Montserrat, sans-serif; padding: 0; cursor: pointer; } .fl-card small { opacity: .65; font-size: 12.5px; }
  `; document.head.appendChild(css);
})();
