/* scenes.js — «Сцени» (roadmap step 02). Short cartoon scenes, 15–30 s, played by the live 3D heroes (hero3d.js).
   Every line is voiced in the speaking hero's own voice, subtitles are tappable (word card), buttons: play, slow,
   repeat after the hero (shadowing), translation. After a scene: 5 tasks (who said it, meaning, gap, build, grammar).
   Page #scenes (Практика → Сцени). Progress: S.scenes[id] = { best, done }. Original heroes and scripts only. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };

  /* ---------- scripts ---------- */
  const SC = [
    { id: "cafe", lv: "A1", title: "Какао, будь ласка", place: "cafe", cast: ["bea", "mira"], focus: "Ввічливе прохання: Can I have …, please?",
      lines: [["bea", "Hi! What can I get for you?", "Привіт! Що тобі принести?"], ["mira", "Hi! Can I have a hot chocolate, please?", "Привіт! Можна мені гаряче какао, будь ласка?"], ["bea", "Sure. Small or large?", "Звісно. Маленьке чи велике?"], ["mira", "Large, please. How much is it?", "Велике, будь ласка. Скільки воно коштує?"], ["bea", "It's three dollars.", "Три долари."], ["mira", "Here you are. Thank you!", "Ось, тримай. Дякую!"], ["bea", "You're welcome. Have a nice day!", "Будь ласка. Гарного дня!"]],
      task: { q: "Як ввічливо попросити каву?", o: ["Can I have a coffee, please?", "Give coffee.", "I coffee want.", "Coffee me, please."], a: 0, why: "Can I have … , please? це найпростіше ввічливе прохання в кафе чи магазині." } },
    { id: "meet", lv: "A1", title: "Привіт, я Нова", place: "park", cast: ["nova", "tom"], focus: "Знайомство: to be і Do you like …?",
      lines: [["nova", "Hi! I'm Nova. What's your name?", "Привіт! Я Нова. Як тебе звати?"], ["tom", "Hi, Nova! My name is Tom.", "Привіт, Ново! Мене звати Том."], ["nova", "Nice to meet you, Tom. Where are you from?", "Приємно познайомитись, Томе. Звідки ти?"], ["tom", "I'm from Kyiv. And you?", "Я з Києва. А ти?"], ["nova", "I'm from Lviv. I love music. Do you like music?", "Я зі Львова. Я люблю музику. Ти любиш музику?"], ["tom", "Yes, I do! I like rock and jazz.", "Так! Я люблю рок і джаз."], ["nova", "Cool! Let's listen together.", "Круто! Давай послухаємо разом."]],
      task: { q: "Короткa відповідь «так» на Do you like music?", o: ["Yes, I do.", "Yes, I like.", "Yes, I am.", "Yes, I does."], a: 0, why: "На питання з do відповідаємо коротко: Yes, I do. / No, I don't." } },
    { id: "hat", lv: "A1", title: "Червона шапка", place: "shop", cast: ["lumi", "zara"], focus: "Кольори, ціни, I'm looking for …",
      lines: [["lumi", "Hello! Can I help you?", "Вітаю! Чим можу допомогти?"], ["zara", "Yes, please. I'm looking for a hat.", "Так, будь ласка. Я шукаю шапку."], ["lumi", "What colour do you like?", "Який колір тобі подобається?"], ["zara", "I like red. Do you have a red hat?", "Мені подобається червоний. У вас є червона шапка?"], ["lumi", "Yes, we do. Here it is.", "Так, є. Ось вона."], ["zara", "It's very nice! How much is it?", "Вона дуже гарна! Скільки вона коштує?"], ["lumi", "It's ten dollars.", "Десять доларів."], ["zara", "Great, I'll take it!", "Чудово, я її беру!"]],
      task: { q: "Як сказати «Я шукаю шапку»?", o: ["I'm looking for a hat.", "I look a hat.", "I'm looking a hat.", "I search for hat."], a: 0, why: "Шукати щось: look for. Зараз, у моменті: I'm looking for …" } },
    { id: "song", lv: "A2", title: "Пісня за одну ніч", place: "studio", cast: ["leo", "nova"], focus: "Past Simple: wrote, finished, Did you …? I didn't.",
      lines: [["leo", "Nova, you look tired. What happened?", "Ново, ти виглядаєш втомленою. Що сталося?"], ["nova", "I wrote a new song last night.", "Я написала нову пісню вчора вночі."], ["leo", "Really? When did you finish it?", "Справді? Коли ти її закінчила?"], ["nova", "I finished it at three in the morning!", "Я закінчила о третій ночі!"], ["leo", "Wow. Did you record it too?", "Ого. Ти її ще й записала?"], ["nova", "No, I didn't. Can you help me today?", "Ні. Допоможеш мені сьогодні?"], ["leo", "Of course! Let's start after lunch.", "Звісно! Почнімо після обіду."]],
      task: { q: "Минулий час від write:", o: ["wrote", "writed", "written", "writes"], a: 0, why: "write неправильне дієслово: write → wrote → written. У Past Simple: I wrote." } },
    { id: "web", lv: "A2", title: "Кнопка має бути більшою", place: "office", cast: ["kai", "mira"], focus: "Порівняння: bigger, better, brighter, the best, easier",
      lines: [["kai", "Mira, I like your new website!", "Міро, мені подобається твій новий сайт!"], ["mira", "Thanks! But the button looks too small.", "Дякую! Але кнопка виглядає замалою."], ["kai", "Make it bigger than the title.", "Зроби її більшою за заголовок."], ["mira", "Is this one better?", "Ця краща?"], ["kai", "Yes, it's much better. And the colour is brighter now.", "Так, набагато краща. І колір тепер яскравіший."], ["mira", "This is the best version so far!", "Це найкраща версія на цей момент!"], ["kai", "I agree. It's faster and easier to use.", "Згоден. Вона швидша і простіша у користуванні."]],
      task: { q: "Оберіть правильне порівняння:", o: ["The button is bigger than the title.", "The button is more big than the title.", "The button is biger then the title.", "The button is big than the title."], a: 0, why: "Короткі прикметники: big → bigger (подвоюємо g) + than. good → better → the best." } },
    { id: "doctor", lv: "A2", title: "У лікаря", place: "clinic", cast: ["pip", "tom"], focus: "Здоров'я: should / shouldn't",
      lines: [["pip", "Good morning, Tom. What's the matter?", "Доброго ранку, Томе. Що сталося?"], ["tom", "I have a headache and a sore throat.", "У мене болить голова і горло."], ["pip", "When did it start?", "Коли це почалося?"], ["tom", "It started yesterday evening.", "Почалося вчора ввечері."], ["pip", "You should drink warm tea and rest.", "Тобі варто пити теплий чай і відпочивати."], ["tom", "Should I stay at home tomorrow?", "Мені варто залишитися вдома завтра?"], ["pip", "Yes, you should. And you shouldn't eat ice cream!", "Так, варто. І не їж морозива!"]],
      task: { q: "Порада «Тобі не варто їсти морозиво»:", o: ["You shouldn't eat ice cream.", "You don't should eat ice cream.", "You shouldn't to eat ice cream.", "You not should eat ice cream."], a: 0, why: "Після should / shouldn't дієслово без to: You shouldn't eat …" } },
    { id: "call", lv: "A2", title: "Дзвінок у вихідні", place: "park", cast: ["tom", "zara"], focus: "Плани: be going to, Are you free …?",
      lines: [["tom", "Hello? Oh, hi Zara!", "Алло? О, привіт, Заро!", "phone"], ["zara", "Hi Tom! Are you free on Saturday?", "Привіт, Томе! Ти вільний у суботу?", "phone"], ["tom", "Yes, I am. Why?", "Так. А що?", "phone"], ["zara", "I'm going to play basketball in the park. Do you want to come?", "Я збираюся грати в баскетбол у парку. Хочеш прийти?", "phone"], ["tom", "Sure! What time are you going to start?", "Звісно! О котрій ви збираєтесь почати?", "phone"], ["zara", "At ten o'clock. Don't be late!", "О десятій. Не спізнюйся!", "phone"], ["tom", "I won't. See you on Saturday!", "Не спізнюсь. До суботи!", "wave"]],
      task: { q: "Як сказати «Я збираюся грати в баскетбол»?", o: ["I'm going to play basketball.", "I going to play basketball.", "I'm go to play basketball.", "I'm going play basketball."], a: 0, why: "Плани: am / is / are + going to + дієслово. I'm going to play." } },
  ];

  (window.SCENES_MORE || []).forEach(s => { if (!SC.some(x => x.id === s.id)) SC.push(s); });
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"]; SC.sort((a, b) => LVS.indexOf(a.lv) - LVS.indexOf(b.lv));

  /* ---------- places: minimal soft backdrops (Lana 12-17: «не too much, мінімалістично, гарно, зрозуміло») ---------- */
  const P = {
    cafe:    ["#fde8d7", "#f8d3b8", "#d9a27c", "#b45309", "#7c2d12"],
    park:    ["#e0f2fe", "#cfeefa", "#a7d9a0", "#16a34a", "#166534"],
    shop:    ["#fce7f3", "#f9d4e7", "#efc0d6", "#db2777", "#831843"],
    studio:  ["#2e2557", "#221b44", "#3b3170", "#a78bfa", "#ede9fe"],
    office:  ["#eef2ff", "#e0e7ff", "#c7cbe0", "#4f46e5", "#1e1b4b"],
    clinic:  ["#ecfeff", "#d9f6f8", "#bfe4e8", "#0891b2", "#164e63"],
    school:  ["#fef6e4", "#fbeccb", "#dcc29a", "#15803d", "#713f12"],
    kitchen: ["#fff7ed", "#ffedd5", "#f2c79c", "#ea580c", "#7c2d12"],
    station: ["#e5edf8", "#d5e1f2", "#9aa8bd", "#1d4ed8", "#1e293b"],
    cinema:  ["#3b0d14", "#2a0a10", "#4a1219", "#fbbf24", "#fde68a"],
    airport: ["#eaf5fd", "#d7ebf8", "#c9d3df", "#0284c7", "#0c4a6e"],
    gym:     ["#f0f9e8", "#e2f2d3", "#b9d79a", "#65a30d", "#365314"],
    museum:  ["#f6f4f1", "#ebe7e1", "#cfc8bd", "#b45309", "#44403c"],
    street:  ["#e3e8fb", "#d3dbf6", "#a6adbb", "#f97316", "#334155"],
    hotel:   ["#faf0fb", "#f1e1f5", "#d9c2df", "#9333ea", "#3b0764"],
    stage:   ["#1f1b4d", "#16133a", "#2b2667", "#f472b6", "#fde68a"],
    library: ["#fdf7e7", "#f8ecc9", "#d7b98d", "#92400e", "#451a03"],
  };
  const r = (x, y, w, h, rx, f, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" opacity="${o}"/>`;
  const c = (x, y, rr, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}" opacity="${o}"/>`;
  const PROP = {
    cafe: ([, , , a, d]) => r(60, 52, 150, 96, 18, "#fff", .7) + r(74, 66, 122, 68, 10, "#bfe3f5", .8) + r(430, 46, 160, 84, 16, d, .9) + `<text x="510" y="82" fill="#fde68a" font-size="17" font-weight="700" text-anchor="middle" font-family="Montserrat,sans-serif">MENU</text><text x="510" y="108" fill="#fff" font-size="13" text-anchor="middle" font-family="Inter,sans-serif" opacity=".85">cocoa · tea · coffee</text>` + c(320, 30, 7, a, .5) + `<path d="M320 37v26" stroke="${a}" stroke-width="2" opacity=".5"/>` + `<path d="M298 63h44l-6 18h-32z" fill="${a}" opacity=".55"/>`,
    park: ([, , , a, d]) => c(560, 62, 30, "#fde68a", .9) + `<ellipse cx="110" cy="150" rx="64" ry="60" fill="${a}" opacity=".55"/>` + r(104, 170, 12, 50, 4, d, .6) + `<ellipse cx="520" cy="165" rx="46" ry="42" fill="${a}" opacity=".45"/>` + r(515, 180, 10, 40, 4, d, .5) + r(250, 196, 140, 10, 5, d, .35),
    shop: ([, , , a, d]) => r(40, 30, 560, 18, 9, a, .55) + [0, 1, 2, 3].map(i => `<path d="M${90 + i * 130} 112 q34 -44 68 0z" fill="${["#f87171", "#60a5fa", "#facc15", "#34d399"][i]}" opacity=".75"/>` + r(84 + i * 130, 112, 80, 8, 4, d, .25)).join("") + r(40, 150, 560, 6, 3, d, .2),
    studio: ([, , , a, d]) => [0, 1, 2, 3, 4, 5].map(i => r(40 + i * 96, 44, 64, 64, 14, "#fff", .06)).join("") + r(250, 128, 140, 64, 14, "#0f0c29", .8) + [0, 1, 2, 3, 4].map(i => r(266 + i * 24, 150 - (i % 3) * 8, 12, 30 + (i % 3) * 8, 4, a, .8)).join("") + c(320, 40, 8, a, .7),
    office: ([, , , a, d]) => r(210, 44, 220, 132, 16, d, .9) + r(222, 56, 196, 108, 8, "#fff") + r(236, 70, 110, 12, 6, a, .7) + r(236, 92, 160, 8, 4, "#cbd5e1") + r(236, 108, 130, 8, 4, "#cbd5e1") + r(336, 134, 64, 20, 10, a) + r(300, 176, 40, 26, 4, d, .6) + `<ellipse cx="560" cy="150" rx="22" ry="40" fill="#22c55e" opacity=".5"/>` + r(548, 182, 24, 34, 6, d, .4),
    clinic: ([, , , a, d]) => r(272, 44, 96, 96, 24, "#fff") + `<path d="M302 92h36M320 74v36" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>` + r(70, 60, 120, 140, 14, "#fff", .6) + r(470, 70, 110, 70, 14, a, .25),
    school: ([, , , a, d]) => r(170, 36, 300, 128, 14, a, .95) + `<text x="320" y="96" fill="#fff" font-size="20" text-anchor="middle" font-family="Inter,sans-serif" opacity=".9">Hello, class!</text><text x="320" y="124" fill="#fff" font-size="13" text-anchor="middle" font-family="Inter,sans-serif" opacity=".6">A B C · 1 2 3</text>` + c(548, 70, 26, "#fff") + `<path d="M548 70v-14M548 70l10 6" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`,
    kitchen: ([, , , a, d]) => r(40, 46, 190, 70, 14, "#fff", .75) + r(410, 46, 190, 70, 14, "#fff", .75) + r(40, 150, 560, 64, 12, a, .35) + c(330, 140, 20, d, .5) + r(300, 134, 60, 10, 5, d, .5),
    station: ([, , , a, d]) => r(0, 120, 640, 80, 0, a, .75) + [0, 1, 2, 3, 4, 5].map(i => r(28 + i * 104, 136, 72, 36, 8, "#fff", .7)).join("") + r(240, 34, 160, 50, 10, d) + `<text x="320" y="65" fill="#fde047" font-size="15" text-anchor="middle" font-family="monospace">LONDON 10:15</text>`,
    cinema: ([, , , a, d]) => r(70, 24, 500, 150, 10, "#fff", .92) + r(70, 24, 500, 150, 10, d, .25) + `<path d="M0 0h56v300H0zM584 0h56v300h-56z" fill="#7f1d1d" opacity=".9"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => c(90 + i * 66, 200, 14, "#1c0508", .8)).join(""),
    airport: ([, , , a, d]) => r(0, 34, 640, 136, 0, "#fff", .45) + [1, 2, 3].map(i => r(i * 160, 34, 4, 136, 2, "#fff")).join("") + `<path d="M390 104l110 -28l18 8l-72 32z" fill="${a}" opacity=".7"/>` + r(60, 54, 150, 44, 10, d) + `<text x="135" y="82" fill="#fde047" font-size="13" text-anchor="middle" font-family="monospace">GATE 12 · ON TIME</text>`,
    gym: ([, , , a, d]) => r(60, 70, 14, 130, 6, d, .55) + r(40, 80, 54, 10, 5, d, .7) + r(410, 160, 170, 12, 6, d, .55) + c(420, 166, 20, d, .7) + c(570, 166, 20, d, .7) + c(260, 80, 30, a, .25),
    museum: ([, , , a, d]) => r(70, 46, 150, 110, 6, "#1e40af", .85) + r(70, 46, 150, 110, 6, "none") + `<rect x="70" y="46" width="150" height="110" fill="none" stroke="${a}" stroke-width="8" rx="6"/>` + `<path d="M80 140q40 -50 78 -14t52 -24v50H80z" fill="#93c5fd" opacity=".8"/>` + r(430, 56, 140, 100, 6, "#fff", .9) + `<rect x="430" y="56" width="140" height="100" fill="none" stroke="${a}" stroke-width="8" rx="6"/>` + c(500, 106, 24, "#f472b6", .7) + r(300, 120, 40, 96, 6, "#fff", .6),
    street: ([, , , a, d]) => [0, 1, 2, 3, 4].map(i => r(i * 132, 50 + (i % 2) * 30, 118, 170 - (i % 2) * 30, 10, ["#f9a8d4", "#fdba74", "#fde68a", "#86efac", "#93c5fd"][i], .75) + r(i * 132 + 26, 80 + (i % 2) * 30, 24, 30, 5, "#fff", .7) + r(i * 132 + 68, 80 + (i % 2) * 30, 24, 30, 5, "#fff", .7)).join(""),
    hotel: ([, , , a, d]) => r(380, 132, 230, 84, 14, a, .6) + r(380, 124, 230, 14, 7, a, .85) + r(60, 40, 190, 120, 14, "#fff", .7) + c(155, 100, 30, "#fde68a", .7) + c(495, 60, 18, "#fde68a", .9),
    stage: ([, , , a, d]) => `<path d="M120 0l60 216h-90zM320 0l46 216h-92zM520 0l24 216h-86z" fill="${d}" opacity=".14"/>` + r(0, 200, 640, 14, 0, a, .6) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => c(40 + i * 70, 20, 7, d, .8)).join(""),
    library: ([, , , a, d]) => [0, 1, 2].map(k => r(30, 50 + k * 56, 580, 6, 3, d, .5) + [...Array(14)].map((_, i) => r(40 + i * 40, 14 + k * 56, 26, 36, 3, ["#f87171", "#60a5fa", "#facc15", "#34d399", "#a78bfa", "#fb923c"][(i + k) % 6], .7)).join("")).join(""),
  };
  const bgOf = place => { const p = P[place] || P.cafe, f = PROP[place] || PROP.cafe, g = "g" + place;
    return `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[2]}"/><stop offset="1" stop-color="${p[2]}" stop-opacity=".75"/></linearGradient><radialGradient id="${g}l" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <rect width="640" height="300" fill="url(#${g}w)"/>${f(p)}<rect y="214" width="640" height="86" fill="url(#${g}f)"/><rect y="214" width="640" height="3" fill="#000" opacity=".06"/><rect width="640" height="300" fill="url(#${g}l)"/>`; };
  const BG = new Proxy({}, { get: (_, k) => typeof k === "string" ? bgOf(k) : undefined });

  /* ---------- helpers ---------- */
  const H = id => (A.HERO3D && A.HERO3D.get(id)) || { id, name: id, voice: ["buttery", 1] };
  const heroSVG = id => { const h = H(id); return `<svg class="robot sc-svg" viewBox="0 0 220 260" aria-label="${esc(h.name)}">${A.HERO3D ? A.HERO3D.flat(h) : ""}</svg>`; };
  const st = () => { const S = A.S; S.scenes = S.scenes || {}; return S.scenes; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const L = () => A.L || {};
  const stop = () => { try { L().stopVoice && L().stopVoice(); } catch (e) {} };
  // each hero speaks in its own voice; if both heroes of a scene share a voice, the second one talks a bit slower/deeper so they never sound the same
  let CAST = null;
  const vOf = who => { const v = (H(who).voice || ["buttery", 1]).slice(); if (CAST && CAST[1] === who && CAST[0] !== who && (H(CAST[0]).voice || [])[0] === v[0]) v[1] = (v[1] || 1) * ((H(CAST[0]).voice[1] || 1) >= 1 ? .88 : 1.12); return v; };
  const say1 = (who, text, slow) => { const v = vOf(who); const r = Math.min(1.4, Math.max(.7, (v[1] || 1) * (slow ? .72 : 1))); return L().sayOne ? L().sayOne(text, v[0], r, true, who) : Promise.resolve(A.speak && A.speak(text, false)); };
  /* mouth = voice: the hero's mouth moves only while the voice is really sounding (tts "speaking" state), not while it loads */
  let TT = null, LIVE = false, SPK = null; const SYNC = new Set();
  const sync = () => SYNC.forEach(f => f());
  try { (window.claude && claude.use ? claude.use("tts") : Promise.resolve(null)).then(t => { TT = t; if (t && t.onState) t.onState(({ state }) => { LIVE = state === "speaking"; sync(); }); }).catch(() => {}); } catch (e) {}
  const words = s => (s.match(/[A-Za-z][A-Za-z'’]*/g) || []);

  /* ---------- tasks ---------- */
  function makeTasks(s) {
    const T = [], ls = s.lines, names = s.cast.map(c => H(c).name);
    const others = ((A.HERO3D && A.HERO3D.list) || []).map(h => h.name).filter(n => !names.includes(n));
    { const l = pick(ls); const opts = shuffle([...names, pick(others) || "Сол"]); T.push({ k: "Хто це сказав?", q: l[1], say: [l[0], l[1]], o: opts, a: opts.indexOf(H(l[0]).name), why: `Цю репліку каже ${H(l[0]).name}.` }); }
    { const l = pick(ls), wrong = shuffle(ls.filter(x => x !== l)).slice(0, 3).map(x => x[2]); const opts = shuffle([l[2], ...wrong]); T.push({ k: "Що це означає?", q: l[1], say: [l[0], l[1]], o: opts, a: opts.indexOf(l[2]), why: `${l[1]} — ${l[2]}` }); }
    { const cand = ls.filter(l => words(l[1]).some(w => w.length > 3)); const l = pick(cand.length ? cand : ls); const ws = words(l[1]); const w = ws.filter(x => x.length > 3).sort((a, b) => b.length - a.length)[0] || ws[0];
      const pool = [...new Set(ls.flatMap(x => words(x[1])).filter(x => x.length > 3 && x.toLowerCase() !== w.toLowerCase()))];
      const opts = shuffle([w, ...shuffle(pool).slice(0, 3)]); T.push({ k: "Впиши пропущене слово", q: l[1].replace(new RegExp("\\b" + w + "\\b"), "____"), hint: l[2], say: [l[0], l[1]], o: opts, a: opts.indexOf(w), why: `Правильно: ${l[1]}` }); }
    { const cand = ls.filter(l => { const n = l[1].split(/\s+/).length; return n >= 4 && n <= 8; }); const l = pick(cand.length ? cand : ls); T.push({ k: "Збери фразу", build: l[1].split(/\s+/), hint: l[2], say: [l[0], l[1]], why: l[1] }); }
    { const t = s.task, opts = shuffle(t.o); T.push({ k: "Граматика сцени", q: t.q, o: opts, a: opts.indexOf(t.o[t.a]), why: t.why }); }
    return T;
  }

  /* ---------- Сцени 2.0: actions, chat bubbles, background sounds (Lana 12-17) ---------- */
  // what a hero DOES while saying a line: a prop in the hand (or at the ear), a small motion and a sound. Picked from the words of the line;
  // a scene can also set it per line: line[3] = "phone" | "coffee" | …
  const ACTS = [
    ["phone", /\b(phone|call(ing)?|ring(ing)?|text me|message)\b/i, "📱", "ear", "ring"],
    ["coffee", /\b(coffee|tea|cocoa|hot chocolate|latte|cappuccino|drink)\b/i, "☕", "hand", "clink"],
    ["food", /\b(cake|pizza|sandwich|breakfast|lunch|dinner|eat|eggs|pancakes?|soup|salad|apple)\b/i, "🍽️", "hand", "clink"],
    ["ticket", /\b(ticket|train|platform|boarding|passport|flight|gate)\b/i, "🎫", "hand", "beep"],
    ["book", /\b(book|read(ing)?|library|novel|story)\b/i, "📖", "hand", "page"],
    ["music", /\b(song|guitar|music|sing|band|concert|melody)\b/i, "🎸", "hand", "notes"],
    ["photo", /\b(camera|photo|picture|selfie)\b/i, "📷", "face", "shutter"],
    ["pay", /\b(pay|price|cost|euros?|dollars?|pounds?|card|cash|how much)\b/i, "💳", "hand", "beep"],
    ["map", /\b(map|travel|where is|directions?|turn left|turn right|street)\b/i, "🗺️", "hand", "page"],
    ["laptop", /\b(laptop|website|code|computer|email|button|app|online)\b/i, "💻", "hand", "keys"],
    ["sport", /\b(ball|match|goal|training|run(ning)?|gym|team|game)\b/i, "⚽", "hand", "bounce"],
    ["doctor", /\b(medicine|headache|doctor|sore|pills?|temperature|ill|sick)\b/i, "💊", "hand", ""],
    ["gift", /\b(gift|present|birthday|surprise)\b/i, "🎁", "hand", "ding"],
    ["wave", /^(hi|hello|hey|good (morning|afternoon|evening)|bye|goodbye|see you)\b/i, "👋", "wave", ""],
    ["laugh", /\b(haha|funny|joke|laugh)\b/i, "😂", "face", ""],
    ["surprised", /\b(wow|really\?|no way|seriously|oh my|what\?!|amazing|I can't believe)/i, "😮", "face", ""],
    ["think", /\b(hmm+|let me think|I'm not sure|not sure|I wonder|maybe|perhaps|I guess)\b/i, "🤔", "face", ""],
  ];
  // drawn action poses (actions/<id>-<pose>-0|1.webp) for these acts; other acts keep the emoji prop
  const POSE = { phone: "phone", wave: "wave", coffee: "drink", laugh: "laugh", surprised: "surprised", think: "think" };
  const actOf = l => { if (l[3]) { const a = ACTS.find(x => x[0] === l[3]); if (a) return a; } return ACTS.find(a => a[1].test(l[1])) || null; };

  /* sounds: everything synthesised with Web Audio (no files, works offline), quiet, respects the global mute */
  const SND = (() => {
    let ac = null, bed = null, timer = 0, place = "", on = true;
    try { on = localStorage.getItem("lana-scamb") !== "0"; } catch (e) {}
    const muted = () => !!(window.isMuted && window.isMuted());
    const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === "suspended") ac.resume().catch(() => {}); return ac; };
    const noise = (c, sec = 2) => { const b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate), d = b.getChannelData(0); let last = 0; for (let i = 0; i < d.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; } return b; };
    const tone = (f, t0, dur, vol = .05, type = "sine", f2) => { const c = ctx(); if (!c || muted()) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, c.currentTime + t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, c.currentTime + t0 + dur); g.gain.setValueAtTime(0, c.currentTime + t0); g.gain.linearRampToValueAtTime(vol, c.currentTime + t0 + .01); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + dur); o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + .05); };
    const burst = (t0, dur, vol, freq) => { const c = ctx(); if (!c || muted()) return; const s = c.createBufferSource(); s.buffer = noise(c, dur + .1); const f = c.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = freq; const g = c.createGain(); g.gain.setValueAtTime(vol, c.currentTime + t0); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + dur); s.connect(f).connect(g).connect(c.destination); s.start(c.currentTime + t0); };
    const FX = {
      ring: () => { for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) { tone(1320, r * .9 + k * .05, .045, .035, "square"); tone(1760, r * .9 + k * .05 + .025, .045, .03, "square"); } },
      clink: () => { tone(2600, 0, .25, .03, "sine"); tone(3400, .02, .2, .02, "sine"); },
      beep: () => tone(1046, 0, .12, .03, "sine"),
      page: () => burst(0, .18, .05, 2500),
      notes: () => [523, 659, 784].forEach((f, k) => tone(f, k * .14, .3, .03, "triangle")),
      shutter: () => { burst(0, .05, .08, 3000); burst(.07, .05, .06, 2500); },
      keys: () => { for (let k = 0; k < 5; k++) burst(k * .09 + Math.random() * .03, .03, .05, 3500); },
      bounce: () => [0, .35, .62].forEach((t, k) => tone(110 - k * 10, t, .12, .06, "sine", 60)),
      ding: () => { tone(1568, 0, .6, .03); tone(2093, .05, .5, .02); },
      door: () => { tone(1318, 0, .5, .03); tone(1046, .25, .6, .03); },
      chime: () => [659, 523, 587, 392].forEach((f, k) => tone(f, k * .35, .5, .035, "sine")),
      bell: () => { for (let k = 0; k < 10; k++) tone(1800, k * .06, .05, .02, "square"); },
      applause: () => { for (let k = 0; k < 40; k++) burst(Math.random() * 1.8, .04, .04, 1500 + Math.random() * 2000); },
      bird: () => { const f = 2400 + Math.random() * 1400; tone(f, 0, .09, .018, "sine", f * 1.4); tone(f * 1.1, .12, .08, .015, "sine", f * .8); },
    };
    // background bed per place: [noise colour (filter Hz), volume, occasional event, how often (s), opening sound]
    const BED = { cafe: [700, .022, "clink", 7, ""], park: [400, .012, "bird", 3, ""], shop: [800, .018, "beep", 9, "door"], studio: [250, .01, "", 0, ""], office: [600, .012, "keys", 6, ""],
      clinic: [500, .01, "beep", 10, ""], school: [900, .018, "", 0, "bell"], kitchen: [1500, .012, "clink", 6, ""], station: [180, .03, "", 0, "chime"], cinema: [300, .01, "", 0, ""],
      airport: [220, .025, "", 0, "chime"], gym: [500, .012, "bounce", 6, ""], museum: [350, .008, "", 0, ""], street: [160, .03, "", 0, ""], hotel: [600, .014, "ding", 12, "ding"],
      stage: [900, .025, "", 0, "applause"], library: [300, .006, "page", 9, ""] };
    function start(p) {
      stop(); place = p; if (!on || muted()) return; const c = ctx(); if (!c) return; const b = BED[p] || BED.cafe;
      const s = c.createBufferSource(); s.buffer = noise(c, 4); s.loop = true; const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = b[0]; const g = c.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(b[1], c.currentTime + 1.2);
      s.connect(f).connect(g).connect(c.destination); s.start(); bed = { s, g };
      if (b[4]) FX[b[4]] && FX[b[4]]();
      if (b[2] && FX[b[2]]) { const tick = () => { if (!bed) return; if (!muted() && !document.hidden) FX[b[2]](); timer = setTimeout(tick, (b[3] * (.6 + Math.random() * .8)) * 1000); }; timer = setTimeout(tick, 1500); }
    }
    function stop() { clearTimeout(timer); if (bed) { const { s, g } = bed; bed = null; try { g.gain.cancelScheduledValues(ac.currentTime); g.gain.setValueAtTime(g.gain.value, ac.currentTime); g.gain.linearRampToValueAtTime(0, ac.currentTime + .4); s.stop(ac.currentTime + .5); } catch (e) {} } }
    const fx = n => { if (n && FX[n] && !muted()) FX[n](); };
    const toggle = () => { on = !on; try { localStorage.setItem("lana-scamb", on ? "1" : "0"); } catch (e) {} if (on) start(place); else stop(); return on; };
    addEventListener("pagehide", stop); document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
    return { start, stop, fx, toggle, isOn: () => on };
  })();

  /* ---------- views ---------- */
  let curLv = null;
  function list(host) {
    const S = st(); if (!curLv) { try { curLv = (A.gLevel && A.gLevel()) || "A1"; } catch (e) { curLv = "A1"; } if (!LVS.includes(curLv)) curLv = "A1"; }
    const of = lv => SC.filter(s => s.lv === lv), done = lv => of(lv).filter(s => ((S[s.id] || {}).best || 0) >= 70).length;
    host.innerHTML = `<div class="sc-wrap"><h1 class="page-h">🎬 Сцени</h1>
      <p class="sc-lead">Короткі мультсцени з живими героями Lailish. Дивись, слухай голоси героїв, натискай на слова, повторюй за героєм. Після сцени 5 завдань.</p>
      <div class="sc-tabs" role="tablist">${LVS.filter(lv => of(lv).length).map(lv => `<button role="tab" class="sc-tab" data-lv="${lv}" aria-selected="${lv === curLv}" style="--lc:${LCOL[lv]}"><b>${lv}</b><small>${done(lv)}/${of(lv).length}</small></button>`).join("")}</div>
      <div class="sc-grid">${of(curLv).map(s => { const b = (S[s.id] || {}).best; return `<button class="sc-card" data-sc="${s.id}">
        <span class="sc-thumbw"><svg viewBox="0 0 640 300" class="sc-thumb" aria-hidden="true">${BG[s.place] || BG.cafe}</svg><img class="sc-pic" src="scenes-bg/bg-${s.place}.webp" alt="" aria-hidden="true" loading="lazy" onload="this.classList.add('on')" onerror="this.remove()"></span>
        <span class="sc-cast">${s.cast.map(heroSVG).join("")}</span>
        <b>${esc(s.title)}</b><small>${esc(s.cast.map(c => H(c).name).join(" і "))} · ${s.lines.length} реплік</small><small class="sc-f">${esc(s.focus)}</small>
        <em class="${b >= 70 ? "ok" : ""}">${b != null ? (b >= 70 ? "✓ Пройдено " : "Спробувати ще · ") + b + "%" : "Нова"}</em></button>`; }).join("")}</div>
      <p class="sc-soon">Усі герої й сценарії власні, Lailish. Сцена зараховується від 70% у завданнях.</p></div>`;
    host.querySelectorAll(".sc-tab").forEach(b => b.onclick = () => { curLv = b.dataset.lv; list(host); });
    host.querySelectorAll(".sc-card").forEach(b => b.onclick = () => A.go ? A.go("scenes~" + b.dataset.sc) : (location.hash = "scenes~" + b.dataset.sc));
  }

  function play(host, s) {
    curLv = s.lv; CAST = s.cast;
    let i = 0, tr = false, run = 0;
    host.innerHTML = `<div class="sc-wrap"><button class="sc-back" data-b>‹ Усі сцени</button>
      <div class="sc-head"><span class="sc-badge" style="background:${LCOL[s.lv]}">${s.lv}</span><h1 class="page-h">${esc(s.title)}</h1></div>
      <p class="sc-focus">🎯 ${esc(s.focus)}</p>
      <div class="sc-stage" id="scSt"><div class="sc-cam"><svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" class="sc-bg" aria-hidden="true">${BG[s.place]}</svg><img class="sc-pic" src="scenes-bg/bg-${s.place}.webp" alt="" aria-hidden="true" onload="this.classList.add('on')" onerror="this.remove()">
        ${s.cast.map((c, k) => `<div class="sc-actor ${k ? "r" : "l"} in" data-a="${c}" data-look="${k ? -.5 : .5}" title="Натисни, щоб почути голос"><div class="sc-body">${heroSVG(c)}</div><span class="sc-name">${esc(H(c).name)}</span><span class="sc-emo"></span><span class="sc-prop" aria-hidden="true"></span></div>`).join("")}</div>
        <div class="sc-chat" id="scB" aria-live="polite"></div></div>
      <div class="sc-sub"><div class="sc-num" id="scN"></div><div class="sc-en sent" id="scEn"></div><div class="sc-uk" id="scUk" hidden></div></div>
      <div class="sc-ctr">
        <button class="sc-btn main" id="scPlay">▶ Уся сцена</button>
        <button class="sc-btn" id="scPrev" aria-label="Попередня репліка">‹</button>
        <button class="sc-btn" id="scOne">🔊 Репліка</button>
        <button class="sc-btn" id="scNext" aria-label="Наступна репліка">›</button>
        <button class="sc-btn" id="scSlow">🐢 Повільно</button>
        <button class="sc-btn" id="scShadow">🎙️ Повтори за героєм</button>
        <button class="sc-btn" id="scTr" aria-pressed="false">👁 Переклад</button>
        <button class="sc-btn" id="scAmb" aria-pressed="${SND.isOn()}">${SND.isOn() ? "🔊" : "🔈"} Звуки місця</button>
      </div>
      <details class="sc-words"><summary>📒 Слова й фрази сцени</summary><div>${s.lines.map(l => `<div class="sc-wl"><span class="sent" data-s="${esc(l[1])}">${A.tokenize(l[1])}</span><small>${esc(l[2])}</small><button class="sc-add" data-en="${esc(l[1])}" data-uk="${esc(l[2])}">＋ Вчити</button></div>`).join("")}</div></details>
      <button class="sc-btn main wide" id="scTasks">✏️ Завдання до сцени (5)</button>
      <div id="scQ"></div></div>`;
    const show = () => {
      const l = s.lines[i]; $("#scN", host).textContent = `${i + 1}/${s.lines.length} · ${H(l[0]).name}`;
      const en = $("#scEn", host); en.innerHTML = A.tokenize(l[1]); en.dataset.s = l[1];
      const uk = $("#scUk", host); uk.textContent = l[2]; uk.hidden = !tr;
      chat();
      const side = s.cast.indexOf(l[0]) ? "r" : "l", stg = $("#scSt", host); if (stg) stg.dataset.sp = side;
      host.querySelectorAll(".sc-actor").forEach(a => { const me = a.dataset.a === l[0], r = a.classList.contains("r"); a.classList.toggle("act", me); a.dataset.look = (r ? -1 : 1) * (me ? .3 : .7); });
    };
    // the conversation as chat bubbles (like a messenger): the newest at the bottom, the last 3 lines stay visible
    let shownUpTo = -1;
    const bub = (k, fresh) => { const l = s.lines[k], side = s.cast.indexOf(l[0]) ? "r" : "l"; return `<div class="sc-msg ${side}${fresh ? " new" : ""}"><b>${esc(H(l[0]).name)}</b>${esc(l[1])}</div>`; };
    const chat = () => { const box = $("#scB", host); if (!box) return;
      if (i === shownUpTo + 1 && box.children.length) { box.insertAdjacentHTML("beforeend", bub(i, true)); while (box.children.length > 2) box.firstElementChild.remove(); }
      else if (i !== shownUpTo) { box.innerHTML = s.lines.slice(Math.max(0, i - 1), i + 1).map((_, k, arr) => bub(i - arr.length + 1 + k, k === arr.length - 1)).join(""); }
      [...box.children].forEach((m, k, a) => m.classList.toggle("old", k < a.length - 1)); shownUpTo = i; };
    // what the speaker does: a prop in the hand or at the ear, a motion and a sound (phone: it rings first, then the hero lifts it)
    const act = async (l, my) => { const a = actOf(l), el = host.querySelector(`.sc-actor[data-a="${l[0]}"]`); if (!a || !el) return;
      const p = el.querySelector(".sc-prop"); p.textContent = a[2]; p.className = "sc-prop at-" + a[3]; el.dataset.act = a[0];
      const inCall = a[0] === "phone" && i > 0 && (actOf(s.lines[i - 1]) || [])[0] === "phone";
      if (a[0] === "phone" && !inCall) { p.classList.add("ringing"); SND.fx("ring"); await new Promise(r => setTimeout(r, 1500)); if (my !== run) return; p.classList.remove("ringing"); }
      else SND.fx(a[4]);
      // drawn action poses (phone at the ear, waving) for every hero: hero3d shows actions/<id>-<pose>-0|1.webp instead of the emoji
      if (POSE[a[0]]) el.dataset.pose = POSE[a[0]];
      requestAnimationFrame(() => p.classList.add("on")); };
    const unact = who => { const nx = s.lines[i + 1]; if (nx && (actOf(nx) || [])[0] === "phone" && (actOf(s.lines[i]) || [])[0] === "phone") return; const el = host.querySelector(`.sc-actor[data-a="${who}"]`); if (!el) return; const p = el.querySelector(".sc-prop"); p.classList.remove("on"); delete el.dataset.act; delete el.dataset.pose; };
    const amb = () => { if (!SND.started) { SND.started = true; } SND.start(s.place); };
    // the listener reacts after a line: a nod, sometimes a small emoji (question → 🤔, joke/excited → 😄, thanks → 😊, sorry → 😟)
    const react = l => { const other = host.querySelector(`.sc-actor:not([data-a="${l[0]}"])`); if (!other) return;
      const t = l[1], e = /sorry|afraid|bad|terrible|worried|sad|ill|hurt/i.test(t) ? "😟" : /thank/i.test(t) ? "😊" : /\?\s*$/.test(t) ? "🤔" : /!\s*$/.test(t) ? "😄" : "";
      other.classList.remove("nod"); void other.offsetWidth; other.classList.add("nod"); const em = other.querySelector(".sc-emo"); if (em && e && Math.random() < .7) { em.textContent = e; em.classList.remove("scpop"); void em.offsetWidth; em.classList.add("scpop"); } };
    const paint = () => { if (!host.isConnected || !host.querySelector("#scSt")) { SYNC.delete(paint); SND.stop(); return; } host.querySelectorAll(".sc-actor").forEach(a => a.classList.toggle("talking", !!SPK && a.dataset.a === SPK && (LIVE || !TT))); };
    SYNC.forEach(f => { if (f.host === host || !f.host || !f.host.isConnected) SYNC.delete(f); }); paint.host = host; SYNC.add(paint);
    const talk = (who, on) => { SPK = on ? who : null; paint(); };
    const one = async (slow) => { const my = ++run; const l = s.lines[i]; show(); if (!SND.playing) { SND.playing = 1; amb(); } await act(l, my); if (my !== run) return; talk(l[0], true); try { await say1(l[0], l[1], slow); } finally { if (my === run) { talk(l[0], false); react(l); setTimeout(() => unact(l[0]), 700); } } };
    host.querySelectorAll(".sc-actor").forEach(a => a.onclick = () => { if (SPK) return; stop(); run++; const c = a.dataset.a; talk(c, true); say1(c, H(c).hello || `Hi, I'm ${H(c).name}!`).finally(() => talk(c, false)); });
    setTimeout(() => host.querySelectorAll(".sc-actor.in").forEach(a => a.classList.remove("in")), 60);
    const all = async () => { stop(); const my = ++run; SND.playing = 1; amb(); shownUpTo = -1; $("#scB", host).innerHTML = ""; $("#scPlay", host).textContent = "⏹ Стоп"; for (i = 0; i < s.lines.length; i++) { if (my !== run) return; const l = s.lines[i]; show(); await act(l, my); if (my !== run) return; talk(l[0], true); await say1(l[0], l[1]); talk(l[0], false); if (my !== run) return; react(l); setTimeout(() => unact(l[0]), 500); await new Promise(r => setTimeout(r, 650)); } i = s.lines.length - 1; if (my === run) { $("#scPlay", host).textContent = "▶ Уся сцена"; run++; } };
    $("#scAmb", host).onclick = e => { const on = SND.toggle(); e.currentTarget.setAttribute("aria-pressed", on); e.currentTarget.textContent = (on ? "🔊" : "🔈") + " Звуки місця"; if (on) SND.start(s.place); };
    $("[data-b]", host).onclick = () => { stop(); run++; SND.stop(); A.go ? A.go("scenes") : (location.hash = "scenes"); };
    $("#scPlay", host).onclick = () => { if ($("#scPlay", host).textContent.includes("Стоп")) { run++; stop(); talk("", false); $("#scPlay", host).textContent = "▶ Уся сцена"; } else all(); };
    $("#scOne", host).onclick = () => { stop(); one(false); };
    $("#scSlow", host).onclick = () => { stop(); one(true); };
    $("#scPrev", host).onclick = () => { stop(); run++; i = Math.max(0, i - 1); show(); one(false); };
    $("#scNext", host).onclick = () => { stop(); run++; i = Math.min(s.lines.length - 1, i + 1); show(); one(false); };
    $("#scTr", host).onclick = e => { tr = !tr; e.currentTarget.setAttribute("aria-pressed", tr); $("#scUk", host).hidden = !tr; };
    $("#scShadow", host).onclick = async e => {
      const b = e.currentTarget; if (b.disabled) return; b.disabled = true; stop(); await one(true);
      const sub = $(".sc-sub", host); sub.classList.add("you"); $("#scN", host).textContent = "Тепер ти! Скажи вголос з тією ж інтонацією…";
      await new Promise(r => setTimeout(r, Math.max(2500, s.lines[i][1].length * 110)));
      sub.classList.remove("you"); b.disabled = false; show();
    };
    host.querySelectorAll(".sc-add").forEach(b => b.onclick = () => { A.addWord(b.dataset.en, b.dataset.uk, b.dataset.en); A.persist(); b.textContent = "✓ У повторенні"; b.disabled = true; });
    $("#scTasks", host).onclick = () => { stop(); run++; SND.stop(); tasks(host, s); };
    SND.playing = 0;
    show();
  }

  function tasks(host, s) {
    const T = makeTasks(s), box = $("#scQ", host); let n = 0, right = 0;
    $("#scTasks", host).hidden = true;
    const draw = () => {
      if (n >= T.length) return finish();
      const t = T[n]; let sel = null, built = [];
      box.innerHTML = `<div class="sc-q"><div class="sc-qk">${n + 1}/${T.length} · ${esc(t.k)}</div>
        ${t.q ? `<div class="sc-qq sent" data-s="${esc(t.q)}">${/[a-z]/i.test(t.q) ? A.tokenize(t.q) : esc(t.q)}${t.say ? ` <button class="sc-mini" data-say>🔊</button>` : ""}</div>` : ""}
        ${t.hint ? `<div class="sc-hint">${esc(t.hint)}</div>` : ""}
        ${t.build ? `<div class="sc-built" id="scBuilt"></div><div class="sc-opts">${shuffle(t.build.map((w, j) => [w, j])).map(([w, j]) => `<button class="sc-chip" data-j="${j}">${esc(w)}</button>`).join("")}</div>`
          : `<div class="sc-opts col">${t.o.map((o, j) => `<button class="sc-opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`}
        <div class="sc-fb" id="scFb"></div><button class="sc-btn main wide" id="scChk" disabled>Перевірити</button></div>`;
      const chk = $("#scChk", box), sayB = $("[data-say]", box);
      if (sayB) sayB.onclick = () => say1(t.say[0], t.say[1]);
      if (t.build) {
        const out = $("#scBuilt", box);
        box.querySelectorAll(".sc-chip").forEach(c => c.onclick = () => { if (chk.dataset.done) return; if (c.classList.toggle("used")) built.push(c); else built = built.filter(x => x !== c); out.textContent = built.map(x => x.textContent).join(" "); chk.disabled = built.length !== t.build.length; });
      } else box.querySelectorAll(".sc-opt").forEach(b => b.onclick = () => { if (chk.dataset.done) return; sel = +b.dataset.j; box.querySelectorAll(".sc-opt").forEach(x => x.classList.toggle("sel", x === b)); chk.disabled = false; if (/[a-z]/i.test(b.textContent) && !/[а-яіїєґ]/i.test(b.textContent) && t.k !== "Хто це сказав?") A.speak && A.speak(b.textContent, false); });
      chk.onclick = () => {
        if (chk.dataset.done) { n++; draw(); return; }
        const ok = t.build ? built.map(x => x.textContent).join(" ") === t.build.join(" ") : sel === t.a;
        if (ok) right++;
        if (!t.build) box.querySelectorAll(".sc-opt").forEach((b, j) => { if (j === t.a) b.classList.add("yes"); else if (j === sel) b.classList.add("no"); });
        const fb = $("#scFb", box); fb.className = "sc-fb " + (ok ? "ok" : "bad"); fb.textContent = (ok ? "Правильно! " : "Не зовсім. ") + t.why;
        if (t.say) say1(t.say[0], t.say[1]);
        chk.dataset.done = 1; chk.textContent = n + 1 < T.length ? "Далі ›" : "Результат";
      };
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    const finish = () => {
      const pct = Math.round(right / T.length * 100), S = st(), prev = S[s.id] || {};
      S[s.id] = { best: Math.max(prev.best || 0, pct), done: (prev.done || 0) + 1, at: A.today ? A.today() : "" };
      try { A.bump && A.bump("scenes"); } catch (e) {}
      A.persist(); A.refreshChrome && A.refreshChrome();
      const nx = SC[SC.indexOf(s) + 1];
      box.innerHTML = `<div class="sc-q sc-res"><div class="sc-big">${pct >= 70 ? "🎉" : "💪"} ${right}/${T.length}</div><p>${pct >= 70 ? "Сцену пройдено! Фрази зі сцени можна додати в повторення кнопкою ＋ Вчити." : "Ще раз подивись сцену з перекладом і спробуй знову. Сцена зараховується від 70%."}</p>
        <div class="sc-ctr"><button class="sc-btn" id="scAgain">↻ Ще раз</button>${nx ? `<button class="sc-btn main" id="scNx">Наступна: ${esc(nx.title)} ›</button>` : ""}<button class="sc-btn" id="scAll">Усі сцени</button></div></div>`;
      const sp = s.cast[1]; say1(sp, pct >= 70 ? "Great job! You did it!" : "Nice try! Let's watch it again.");
      $("#scAgain", box).onclick = () => play(host, s);
      if (nx) $("#scNx", box).onclick = () => A.go ? A.go("scenes~" + nx.id) : (location.hash = "scenes~" + nx.id);
      $("#scAll", box).onclick = () => A.go ? A.go("scenes") : (location.hash = "scenes");
    };
    draw();
  }

  EXTRA.scenes = (host, arg) => { stop(); SND.stop(); const s = SC.find(x => x.id === (arg || "").split("~")[0]); s ? play(host, s) : list(host); };
  A.SCENES = { list: SC, bg: BG };

  /* menu: Практика → Сцени (first) */
  try { const P = A.HUBS && A.HUBS.practice; if (P && !P.some(x => x[0] === "scenes")) P.unshift(["scenes", "🎬 Сцени"]); } catch (e) {}

  /* Help center: news line + answer (Lana's rule) */
  try {
    const HP = A.HELP; if (HP && !HP.news.some(n => /Сцени/.test(n[1]))) {
      const line = ["12 грудня", "🎬 Нове: «Сцени» як у кіно. Практика → Сцени: 60 коротких мультсцен з живими 3D-героями, по 10 на кожен рівень від A1 до C2. Кожен герой говорить своїм голосом, слова в субтитрах натискаються, є «Повільно», «Повтори за героєм», переклад і 5 завдань після сцени."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const pr = HP.sections.find(x => x[0] === "practice");
      if (pr) { pr[3].unshift(["Що таке «Сцени»?", "Практика → 🎬 Сцени. Короткі мультсцени (15–30 секунд), де живі герої Lailish розмовляють. По 10 сцен на кожен рівень, вгорі вкладки A1–C2. «▶ Уся сцена» програє всі репліки голосами героїв. «🔊 Репліка» і стрілки ‹ › по одній. «🐢 Повільно» читає повільніше. «🎙️ Повтори за героєм»: герой каже фразу, а ти повторюєш уголос з тією ж інтонацією. «👁 Переклад» показує українською. Слово в субтитрах можна натиснути. Після сцени 5 завдань, сцена зараховується від 70%."]); pr[4] && pr[4].unshift(["scenes", "🎬 Сцени"]); }
    }
  } catch (e) {}

  /* styles */
  const css = document.createElement("style"); css.textContent = `
  .sc-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 980px; }
  .sc-lead, .sc-focus, .sc-soon { margin: 0; opacity: .9; } .sc-focus { font-weight: 700; }
  .sc-lv { display: flex; gap: 10px; align-items: center; font-size: 18px; margin: 8px 0 0; } .sc-lv span, .sc-badge { color: #1d1410; font-weight: 800; border-radius: 99px; padding: 3px 10px; font-size: 14px; }
  .sc-tabs { display: flex; gap: 8px; flex-wrap: wrap; } .sc-tab { display: flex; flex-direction: column; align-items: center; min-width: 64px; min-height: 52px; border: 2px solid var(--lc); background: rgba(255,255,255,.12); color: inherit; border-radius: 16px; padding: 6px 12px; cursor: pointer; font: inherit; } .sc-tab b { font-size: 16px; } .sc-tab small { font-size: 12px; opacity: .85; } .sc-tab[aria-selected=true] { background: var(--lc); color: #1d1410; } .sc-tab:focus-visible { outline: 3px solid #fff; }
  .sc-card .sc-f { font-size: 12.5px; color: #7c2d12; }
  .sc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  @media (max-width: 900px) { .sc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (max-width: 560px) { .sc-grid { grid-template-columns: 1fr; } }
  .sc-card { position: relative; display: flex; flex-direction: column; gap: 4px; text-align: left; padding: 0 0 14px; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,.35); background: rgba(255,255,255,.92); color: #1d1410; cursor: pointer; font: inherit; }
  .sc-card:hover, .sc-card:focus-visible { outline: 3px solid #fb923c; }
  .sc-thumb { width: 100%; height: 130px; display: block; } .sc-card b, .sc-card small, .sc-card em { padding: 0 14px; } .sc-card b { font-size: 17px; margin-top: 6px; } .sc-card small { color: #5e4f46; }
  .sc-card em { font-style: normal; font-weight: 800; font-size: 13px; color: #c2410c; } .sc-card em.ok { color: #047857; }
  .sc-cast { position: absolute; top: 34px; left: 0; right: 0; display: flex; justify-content: space-around; pointer-events: none; }
  .sc-cast svg.robot { width: 84px; height: auto; animation: none; filter: none; cursor: default; }
  .sc-back { align-self: flex-start; border: 0; background: rgba(255,255,255,.85); color: #1d1410; border-radius: 99px; padding: 10px 16px; font: 700 14px inherit; cursor: pointer; min-height: 44px; }
  .sc-head { display: flex; gap: 10px; align-items: center; } .sc-head h1 { margin: 0; }
  /* Сцени 2.0 (Lana 12-17): minimal stage, camera follows the speaker, heroes enter, turn to each other, nod and react */
  .sc-stage { position: relative; aspect-ratio: 16 / 8; min-height: 240px; border-radius: 24px; overflow: hidden; background: #f3ece6; box-shadow: 0 18px 40px -18px #0008, inset 0 0 0 1px #ffffff40; }
  .sc-cam { position: absolute; inset: 0; transition: transform 1.1s cubic-bezier(.3,.7,.2,1); transform-origin: 50% 70%; }
  .sc-stage[data-sp=l] .sc-cam { transform: scale(1.07); transform-origin: 28% 72%; } .sc-stage[data-sp=r] .sc-cam { transform: scale(1.07); transform-origin: 72% 72%; }
  .sc-bg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .sc-actor { position: absolute; bottom: 5%; width: 25%; max-width: 220px; cursor: pointer; transition: transform .7s cubic-bezier(.3,.7,.2,1), opacity .7s, filter .5s; }
  .sc-actor.l { left: 12%; } .sc-actor.r { right: 12%; }
  .sc-actor.in.l { transform: translateX(-140%); opacity: 0; } .sc-actor.in.r { transform: translateX(140%); opacity: 0; }
  .sc-actor::after { content: ""; position: absolute; left: 12%; right: 12%; bottom: -6px; height: 14px; border-radius: 50%; background: #0000002e; filter: blur(4px); z-index: -1; }
  .sc-body { transition: transform .5s cubic-bezier(.3,.7,.2,1); transform-origin: 50% 100%; }
  .sc-actor svg.robot { width: 100%; height: auto; cursor: pointer; }
  .sc-actor.act .sc-body { transform: translateY(-6px) scale(1.05); } .sc-actor.l.act .sc-body { transform: translateY(-6px) scale(1.05) rotate(1.2deg); } .sc-actor.r.act .sc-body { transform: translateY(-6px) scale(1.05) rotate(-1.2deg); }
  .sc-stage[data-sp] .sc-actor:not(.act) { filter: saturate(.9) brightness(.97); }
  .sc-actor.nod .sc-body { animation: scNod .7s ease; } @keyframes scNod { 30% { transform: translateY(3px) rotate(0) scaleY(.98); } 60% { transform: translateY(-2px); } }
  .sc-emo { position: absolute; top: -4%; right: 4%; font-size: clamp(22px, 3.4vw, 34px); opacity: 0; transform: scale(.4); pointer-events: none; }
  .sc-emo.scpop { animation: scPop 1.6s ease forwards; } @keyframes scPop { 15% { opacity: 1; transform: scale(1.15) translateY(-6px); } 30% { transform: scale(1) translateY(-8px); } 80% { opacity: 1; } 100% { opacity: 0; transform: translateY(-18px); } }
  .sc-name { position: absolute; left: 50%; bottom: -2px; transform: translateX(-50%); background: #1d1410cc; color: #fff; font-weight: 700; font-size: 12px; border-radius: 99px; padding: 2px 10px; white-space: nowrap; z-index: 2; }
  .sc-chat { position: absolute; top: 4%; left: 4%; right: 4%; display: flex; flex-direction: column; gap: 6px; z-index: 3; pointer-events: none; }
  .sc-msg { max-width: 46%; padding: 8px 12px 9px; border-radius: 18px; background: #fff; color: #1d1410; font-weight: 600; font-size: clamp(12.5px, 1.7vw, 16px); line-height: 1.3; box-shadow: 0 8px 20px -10px #0006; transition: opacity .4s, transform .4s; }
  .sc-msg b { display: block; font-size: 11px; font-weight: 800; opacity: .55; margin-bottom: 1px; }
  .sc-msg.l { align-self: flex-start; border-bottom-left-radius: 6px; } .sc-msg.r { align-self: flex-end; border-bottom-right-radius: 6px; background: #e8f0ff; }
  .sc-msg.old { opacity: .62; transform: scale(.96); } .sc-msg.new { animation: scMsg .35s ease; } @keyframes scMsg { from { opacity: 0; transform: translateY(10px) scale(.95); } }
  .sc-prop { position: absolute; z-index: 4; font-size: clamp(26px, 4.6vw, 52px); opacity: 0; transform: scale(.3); transition: opacity .35s, transform .5s cubic-bezier(.3,1.5,.5,1), left .6s, top .6s; pointer-events: none; filter: drop-shadow(0 6px 8px #0004); }
  .sc-prop.on, .sc-prop.ringing { opacity: 1; transform: none; }
  .sc-actor.l .sc-prop.at-hand { left: 64%; top: 64%; } .sc-actor.r .sc-prop.at-hand { left: 4%; top: 64%; }
  .sc-actor.l .sc-prop.at-ear, .sc-actor.l .sc-prop.at-face { left: 62%; top: 24%; } .sc-actor.r .sc-prop.at-ear, .sc-actor.r .sc-prop.at-face { left: 6%; top: 24%; }
  .sc-actor .sc-prop.ringing { top: 74%; animation: scRing .12s linear infinite; } @keyframes scRing { 50% { transform: rotate(14deg) translateX(2px); } }
  .sc-actor.l .sc-prop.at-wave { left: 70%; top: 34%; } .sc-actor.r .sc-prop.at-wave { left: -2%; top: 34%; } .sc-prop.at-wave.on { animation: scWave .5s ease-in-out 3; transform-origin: 70% 90%; } @keyframes scWave { 50% { transform: rotate(-22deg); } }
  .sc-actor:has(.h3photo.posed) .sc-prop:not(.ringing) { display: none; }
  .sc-actor[data-act="phone"] .sc-body { transform: translateY(-6px) scale(1.05) rotate(-3deg); }
  .sc-actor[data-act="music"] .sc-body, .sc-actor[data-act="sport"] .sc-body { animation: scBob .45s ease-in-out infinite; } @keyframes scBob { 50% { transform: translateY(-8px) scale(1.04); } }
  .sc-bubble { position: absolute; top: 5%; max-width: 44%; background: #fff; color: #1d1410; border-radius: 18px; padding: 10px 14px; font-weight: 700; font-size: clamp(13px, 1.9vw, 17px); line-height: 1.3; box-shadow: 0 10px 24px -8px #0004; opacity: 0; transform: translateY(6px) scale(.96); transition: opacity .35s, transform .35s, left .5s, right .5s; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; z-index: 3; }
  .sc-bubble.on { opacity: 1; transform: none; } .sc-bubble.l { left: 6%; } .sc-bubble.r { right: 6%; }
  .sc-pic { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%; opacity: 0; transition: opacity .4s; } .sc-pic.on { opacity: 1; }
  .sc-thumbw { position: relative; display: block; height: 130px; overflow: hidden; } .sc-thumbw .sc-thumb { height: 130px; }
  /* cut-out heroes: no own frame or background, they stand right in the place */
  .h3photo.cut .hp-in { border: 0 !important; border-radius: 0; background: none !important; box-shadow: none !important; overflow: visible; }
  .h3photo.cut img { object-fit: contain; object-position: 50% 100%; filter: drop-shadow(0 10px 14px #0004); }
  .h3photo.cut::after { display: none; }
  .sc-stage .h3photo.cut { transform: translateY(9%); } .sc-actor:has(.h3photo.cut)::after { display: none; }
  .sc-stage .sc-actor.act .h3photo.cut img { filter: drop-shadow(0 0 10px #fff9) drop-shadow(0 10px 14px #0004); }
  .sc-stage .h3photo::after { display: none; } .sc-stage .h3photo .hp-in { border: 3px solid #fff; box-shadow: 0 12px 26px -12px #0007; transition: box-shadow .4s; }
  .sc-stage .sc-actor.act .h3photo .hp-in { box-shadow: 0 0 0 4px color-mix(in srgb, var(--hc) 75%, transparent), 0 16px 30px -12px #0008; }
  @media (prefers-reduced-motion: reduce) { .sc-cam, .sc-actor, .sc-body { transition: none; } .sc-actor.nod .sc-body, .sc-emo.scpop { animation: none; } }
  @media (max-width: 560px) { .sc-stage { min-height: 0; aspect-ratio: 4 / 3; } .sc-actor { width: 34%; } .sc-actor.l { left: 7%; } .sc-actor.r { right: 7%; } .sc-msg { max-width: 82%; font-size: 12.5px; padding: 6px 10px; } .sc-chat { gap: 4px; } .sc-msg.old { display: none; } #scAmb { grid-column: span 3; } .sc-stage[data-sp] .sc-cam { transform: scale(1.03); } }
  .sc-sub { background: rgba(255,255,255,.95); color: #1d1410; border-radius: 18px; padding: 14px 16px; transition: box-shadow .2s; } .sc-sub.you { box-shadow: 0 0 0 4px #22c55e; }
  .sc-num { font-size: 13px; font-weight: 800; color: #6b5a50; } .sc-en { font-size: 20px; font-weight: 800; line-height: 1.4; } .sc-uk { color: #5e4f46; margin-top: 4px; }
  .sc-ctr { display: flex; flex-wrap: wrap; gap: 8px; }
  .sc-btn { border: 0; border-radius: 14px; padding: 10px 14px; min-height: 44px; font: 800 14px inherit; cursor: pointer; background: rgba(255,255,255,.9); color: #1d1410; }
  .sc-btn.main { background: linear-gradient(135deg, #fb923c, #f43f5e); color: #fff; } .sc-btn.wide { width: 100%; } .sc-btn[aria-pressed=true] { background: #1d1410; color: #fff; } .sc-btn:disabled { opacity: .5; cursor: default; }
  .sc-btn:focus-visible, .sc-opt:focus-visible, .sc-chip:focus-visible { outline: 3px solid #facc15; }
  .sc-words { background: rgba(255,255,255,.9); color: #1d1410; border-radius: 18px; padding: 10px 16px; } .sc-words summary { font-weight: 800; cursor: pointer; min-height: 32px; }
  .sc-wl { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 10px; padding: 8px 0; border-top: 1px solid #0001; } .sc-wl small { grid-column: 1; color: #5e4f46; } .sc-add { grid-row: 1 / 3; grid-column: 2; align-self: center; border: 0; border-radius: 99px; padding: 8px 12px; background: #fff1e6; color: #c2410c; font-weight: 800; cursor: pointer; min-height: 40px; }
  .sc-q { background: rgba(255,255,255,.96); color: #1d1410; border-radius: 20px; padding: 18px; display: flex; flex-direction: column; gap: 12px; }
  .sc-qk { font-weight: 800; font-size: 13px; color: #c2410c; } .sc-qq { font-size: 19px; font-weight: 800; } .sc-hint { color: #5e4f46; }
  .sc-mini { border: 0; background: #fff1e6; border-radius: 99px; padding: 4px 10px; cursor: pointer; }
  .sc-opts { display: flex; flex-wrap: wrap; gap: 8px; } .sc-opts.col { flex-direction: column; }
  .sc-opt, .sc-chip { border: 2px solid #eadfd6; background: #fff; color: #1d1410; border-radius: 14px; padding: 10px 14px; text-align: left; font: 700 15px inherit; cursor: pointer; min-height: 44px; }
  .sc-opt.sel, .sc-chip.used { border-color: #fb923c; background: #fff4ea; } .sc-chip.used { opacity: .45; } .sc-opt.yes { border-color: #16a34a; background: #dcfce7; } .sc-opt.no { border-color: #dc2626; background: #fee2e2; }
  .sc-built { min-height: 48px; border: 2px dashed #fb923c; border-radius: 14px; padding: 10px 14px; font-weight: 800; font-size: 17px; }
  .sc-fb { font-weight: 700; } .sc-fb.ok { color: #047857; } .sc-fb.bad { color: #b91c1c; }
  .sc-res { text-align: center; align-items: center; } .sc-big { font-size: 40px; font-weight: 800; }
  @media (max-width: 560px) { .sc-ctr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); } .sc-ctr .sc-btn { padding: 10px 6px; font-size: 13px; } .sc-ctr .sc-btn.main, #scShadow, #scTr { grid-column: span 3; } #scSlow { grid-column: span 3; } .sc-en { font-size: 18px; } }`;
  document.head.appendChild(css);
  if (location.hash.replace(/^#/, "").split("~")[0] === "scenes") A.reroute && A.reroute();
})();
