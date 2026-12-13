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
      task: { q: "Порада «Тобі не варто їсти морозиво»:", o: ["You shouldn't eat ice cream.", "You don't should eat ice cream.", "You shouldn't to eat ice cream.", "You not should eat ice cream."], a: 0, why: "Після should / shouldn't дієслово без to: You shouldn't eat …" } }
  ];

  (window.SCENES_MORE || []).forEach(s => { if (!SC.some(x => x.id === s.id)) SC.push(s); });
  const LVS = ["A1", "A2", "B1", "B2", "C1", "C2"]; SC.sort((a, b) => LVS.indexOf(a.lv) - LVS.indexOf(b.lv));

  /* ---------- places (flat drawn backdrops) ---------- */
  const BG = {
    cafe: `<rect width="640" height="300" fill="#ffd9b8"/><rect y="210" width="640" height="90" fill="#c97a4a"/><rect x="40" y="40" width="150" height="100" rx="12" fill="#9fd8ff"/><path d="M40 115l50-35 40 25 60-40v75H40z" fill="#7cc58f"/><rect x="420" y="34" width="180" height="64" rx="12" fill="#3b2414"/><text x="510" y="62" fill="#ffc52e" font-size="18" font-weight="800" text-anchor="middle" font-family="sans-serif">MENU</text><text x="510" y="86" fill="#fff" font-size="13" text-anchor="middle" font-family="sans-serif">cocoa · tea · coffee</text><rect x="0" y="190" width="640" height="24" fill="#8a4b2a"/><circle cx="250" cy="70" r="16" fill="#fff3"/><circle cx="330" cy="50" r="10" fill="#fff3"/>`,
    park: `<rect width="640" height="300" fill="#bfe7ff"/><circle cx="560" cy="60" r="34" fill="#ffd54a"/><rect y="200" width="640" height="100" fill="#79c96b"/><ellipse cx="110" cy="150" rx="70" ry="60" fill="#3fa65a"/><rect x="102" y="170" width="16" height="50" fill="#7a4a2a"/><ellipse cx="520" cy="160" rx="60" ry="50" fill="#4dbb68"/><rect x="512" y="180" width="16" height="40" fill="#7a4a2a"/><rect x="250" y="196" width="140" height="12" rx="6" fill="#a0522d"/><path d="M0 250q160-30 320 0t320 0v50H0z" fill="#e8d29a"/>`,
    shop: `<rect width="640" height="300" fill="#ffe1ef"/><rect y="215" width="640" height="85" fill="#f4b6d0"/><rect x="40" y="30" width="560" height="22" fill="#ff7ab0"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${70 + i * 110} 110 q30-40 60 0z" fill="${["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#a855f7"][i]}"/><rect x="${66 + i * 110}" y="108" width="68" height="8" rx="4" fill="${["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#a855f7"][i]}"/>`).join("")}<rect x="40" y="130" width="560" height="10" fill="#c26a8f"/><text x="320" y="190" fill="#c2185b" font-size="22" font-weight="800" text-anchor="middle" font-family="sans-serif">SALE · HATS $10</text>`,
    studio: `<rect width="640" height="300" fill="#2b1d4f"/><rect y="215" width="640" height="85" fill="#3e2a6e"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${30 + i * 76}" y="40" width="50" height="50" rx="6" fill="#4b3787"/>`).join("")}<rect x="250" y="120" width="140" height="70" rx="10" fill="#1b1233"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${270 + i * 20}" cy="140" r="5" fill="${i % 2 ? "#f472b6" : "#22d3ee"}"/>`).join("")}<rect x="262" y="160" width="116" height="16" rx="4" fill="#fff"/><path d="M80 200v-70M80 130l26 12" stroke="#ddd" stroke-width="4"/><circle cx="80" cy="124" r="12" fill="#9ca3af"/><text x="560" y="120" fill="#f472b6" font-size="20" font-weight="800" text-anchor="middle" font-family="sans-serif">ON AIR</text>`,
    office: `<rect width="640" height="300" fill="#e0f2fe"/><rect y="215" width="640" height="85" fill="#94a3b8"/><rect x="200" y="40" width="240" height="140" rx="12" fill="#0f172a"/><rect x="214" y="54" width="212" height="112" rx="6" fill="#fff"/><rect x="230" y="66" width="120" height="14" rx="4" fill="#0ea5e9"/><rect x="230" y="90" width="180" height="8" rx="4" fill="#cbd5e1"/><rect x="230" y="104" width="150" height="8" rx="4" fill="#cbd5e1"/><rect x="230" y="128" width="70" height="26" rx="13" fill="#f97316"/><rect x="300" y="180" width="40" height="26" fill="#334155"/><circle cx="560" cy="120" r="28" fill="#22c55e"/><rect x="548" y="140" width="24" height="40" rx="6" fill="#b45309"/><rect x="40" y="60" width="100" height="70" rx="8" fill="#fde68a"/>`,
    clinic: `<rect width="640" height="300" fill="#ecfeff"/><rect y="215" width="640" height="85" fill="#a5f3fc"/><rect x="270" y="40" width="100" height="100" rx="16" fill="#fff" stroke="#67e8f9" stroke-width="4"/><path d="M305 90h30M320 75v30" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/><rect x="40" y="70" width="120" height="120" rx="10" fill="#cffafe"/><text x="100" y="110" fill="#0e7490" font-size="16" font-weight="800" text-anchor="middle" font-family="sans-serif">E</text><text x="100" y="135" fill="#0e7490" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">F P</text><text x="100" y="155" fill="#0e7490" font-size="9" font-weight="800" text-anchor="middle" font-family="sans-serif">T O Z</text><rect x="470" y="150" width="140" height="50" rx="10" fill="#fff"/>`,
    school: `<rect width="640" height="300" fill="#fef3c7"/><rect y="215" width="640" height="85" fill="#d6b27a"/><rect x="170" y="30" width="300" height="130" rx="8" fill="#14532d" stroke="#a16207" stroke-width="8"/><text x="320" y="85" fill="#fff" font-size="22" font-family="sans-serif" text-anchor="middle">Hello, class!</text><text x="320" y="120" fill="#fde68a" font-size="16" font-family="sans-serif" text-anchor="middle">A B C · 1 2 3</text><rect x="30" y="50" width="100" height="120" rx="6" fill="#bae6fd" stroke="#fff" stroke-width="6"/><rect x="520" y="40" width="80" height="80" rx="40" fill="#fff" stroke="#334155" stroke-width="5"/><path d="M560 80V56M560 80l16 8" stroke="#334155" stroke-width="4"/>`,
    kitchen: `<rect width="640" height="300" fill="#fff7ed"/><rect y="205" width="640" height="95" fill="#fdba74"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 80}" y="0" width="40" height="300" fill="#ffedd5" opacity=".6"/>`).join("")}<rect x="40" y="40" width="200" height="80" rx="10" fill="#fdf2f8" stroke="#f472b6" stroke-width="4"/><rect x="400" y="120" width="200" height="90" rx="8" fill="#e5e7eb"/><circle cx="450" cy="140" r="14" fill="#1f2937"/><circle cx="550" cy="140" r="14" fill="#1f2937"/><rect x="420" y="170" width="160" height="30" rx="6" fill="#9ca3af"/><circle cx="300" cy="80" r="26" fill="#fff" stroke="#fb923c" stroke-width="5"/>`,
    station: `<rect width="640" height="300" fill="#dbeafe"/><rect y="200" width="640" height="100" fill="#64748b"/><rect y="236" width="640" height="8" fill="#cbd5e1"/><rect x="0" y="120" width="640" height="80" fill="#1e3a8a"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${20 + i * 92}" y="135" width="60" height="34" rx="6" fill="#bfdbfe"/>`).join("")}<rect x="230" y="20" width="180" height="60" rx="8" fill="#0f172a"/><text x="320" y="48" fill="#facc15" font-size="16" font-weight="800" font-family="monospace" text-anchor="middle">LONDON 10:15</text><text x="320" y="70" fill="#4ade80" font-size="13" font-family="monospace" text-anchor="middle">PLATFORM 4</text>`,
    cinema: `<rect width="640" height="300" fill="#450a0a"/><rect x="60" y="20" width="520" height="160" rx="6" fill="#f8fafc"/><rect x="60" y="20" width="520" height="160" rx="6" fill="#fde68a" opacity=".35"/><path d="M0 0h70v300H0zM570 0h70v300h-70z" fill="#991b1b"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${40 + i * 64}" y="230" width="48" height="40" rx="10" fill="#b91c1c"/>`).join("")}<rect y="270" width="640" height="30" fill="#7f1d1d"/>`,
    airport: `<rect width="640" height="300" fill="#e0f2fe"/><rect y="210" width="640" height="90" fill="#cbd5e1"/><rect x="0" y="30" width="640" height="140" fill="#bae6fd"/>${[0, 1, 2, 3].map(i => `<rect x="${i * 160}" y="30" width="6" height="140" fill="#fff"/>`).join("")}<path d="M380 100l120-30 20 6-70 30 40 22-10 6-50-16-50 18z" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="40" y="185" width="140" height="22" rx="6" fill="#0f172a"/><text x="110" y="201" fill="#facc15" font-size="12" font-family="monospace" text-anchor="middle">GATE 7 · BOARDING</text>`,
    gym: `<rect width="640" height="300" fill="#ecfccb"/><rect y="215" width="640" height="85" fill="#65a30d"/><rect x="40" y="60" width="16" height="120" fill="#475569"/><rect x="20" y="70" width="56" height="10" rx="5" fill="#1f2937"/><rect x="420" y="150" width="160" height="12" rx="6" fill="#1f2937"/><rect x="408" y="130" width="22" height="52" rx="6" fill="#ef4444"/><rect x="570" y="130" width="22" height="52" rx="6" fill="#ef4444"/><circle cx="300" cy="80" r="40" fill="#fde047" opacity=".7"/><text x="300" y="88" fill="#3f6212" font-size="20" font-weight="800" text-anchor="middle" font-family="sans-serif">GO!</text>`,
    museum: `<rect width="640" height="300" fill="#f5f5f4"/><rect y="220" width="640" height="80" fill="#a8a29e"/><rect x="60" y="40" width="160" height="120" fill="#1e40af" stroke="#ca8a04" stroke-width="10"/><path d="M70 140q40-60 80-20t60-30v60H70z" fill="#60a5fa"/><rect x="420" y="50" width="160" height="110" fill="#fef3c7" stroke="#ca8a04" stroke-width="10"/><circle cx="500" cy="100" r="28" fill="#fb7185"/><rect x="280" y="150" width="80" height="70" fill="#e7e5e4"/><circle cx="320" cy="130" r="22" fill="#d6d3d1"/>`,
    street: `<rect width="640" height="300" fill="#c7d2fe"/><rect y="210" width="640" height="90" fill="#6b7280"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 130}" y="${60 + (i % 2) * 30}" width="120" height="${150 - (i % 2) * 30}" fill="${["#f472b6", "#fb923c", "#facc15", "#34d399", "#60a5fa"][i]}"/><rect x="${20 + i * 130}" y="${90 + (i % 2) * 30}" width="30" height="30" fill="#fff8"/><rect x="${70 + i * 130}" y="${90 + (i % 2) * 30}" width="30" height="30" fill="#fff8"/>`).join("")}<path d="M0 255h640" stroke="#fff" stroke-width="6" stroke-dasharray="30 24"/>`,
    hotel: `<rect width="640" height="300" fill="#fdf4ff"/><rect y="215" width="640" height="85" fill="#a21caf" opacity=".35"/><rect x="380" y="130" width="240" height="85" rx="10" fill="#7e22ce"/><rect x="380" y="122" width="240" height="14" rx="6" fill="#c084fc"/><rect x="60" y="30" width="200" height="50" rx="8" fill="#581c87"/><text x="160" y="62" fill="#f5d0fe" font-size="20" font-weight="800" text-anchor="middle" font-family="serif">GRAND HOTEL</text><circle cx="320" cy="60" r="24" fill="#fde68a"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${400 + i * 44}" y="40" width="30" height="40" rx="4" fill="#e9d5ff"/>`).join("")}`,
    stage: `<rect width="640" height="300" fill="#1e1b4b"/><path d="M120 0l60 220h-80zM320 0l50 220h-100zM520 0l20 220h-80z" fill="#fde68a" opacity=".18"/><rect y="210" width="640" height="90" fill="#312e81"/><rect y="200" width="640" height="14" fill="#6366f1"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${30 + i * 66}" cy="280" r="16" fill="#0f0d2e"/>`).join("")}<path d="M0 0h80v200H0zM560 0h80v200h-80z" fill="#be123c"/>`,
    library: `<rect width="640" height="300" fill="#fef9c3"/><rect y="220" width="640" height="80" fill="#92400e"/>${[0, 1, 2].map(r => `<rect x="20" y="${30 + r * 60}" width="600" height="8" fill="#78350f"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => `<rect x="${30 + i * 42}" y="${38 + r * 60 - 0}" width="${26 + (i * 7 % 10)}" height="${44 - (i * 3 % 8)}" fill="${["#ef4444", "#3b82f6", "#22c55e", "#a855f7", "#f97316", "#0ea5e9"][(i + r) % 6]}" transform="translate(0 ${(i * 3 % 8)})"/>`).join("")).join("")}`
  };

  /* ---------- helpers ---------- */
  const H = id => (A.HERO3D && A.HERO3D.get(id)) || { id, name: id, voice: ["buttery", 1] };
  const heroSVG = id => { const h = H(id); return `<svg class="robot sc-svg" viewBox="0 0 220 260" aria-label="${esc(h.name)}">${A.HERO3D ? A.HERO3D.flat(h) : ""}</svg>`; };
  const st = () => { const S = A.S; S.scenes = S.scenes || {}; return S.scenes; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const L = () => A.L || {};
  const stop = () => { try { L().stopVoice && L().stopVoice(); } catch (e) {} };
  const say1 = (who, text, slow) => { const v = H(who).voice || ["buttery", 1]; const r = (v[1] || 1) * (slow ? .7 : 1); return L().sayOne ? L().sayOne(text, v[0], r, true) : Promise.resolve(A.speak && A.speak(text, false)); };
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

  /* ---------- views ---------- */
  let curLv = null;
  function list(host) {
    const S = st(); if (!curLv) { try { curLv = (A.gLevel && A.gLevel()) || "A1"; } catch (e) { curLv = "A1"; } if (!LVS.includes(curLv)) curLv = "A1"; }
    const of = lv => SC.filter(s => s.lv === lv), done = lv => of(lv).filter(s => ((S[s.id] || {}).best || 0) >= 70).length;
    host.innerHTML = `<div class="sc-wrap"><h1 class="page-h">🎬 Сцени</h1>
      <p class="sc-lead">Короткі мультсцени з живими героями Lailish. Дивись, слухай голоси героїв, натискай на слова, повторюй за героєм. Після сцени 5 завдань.</p>
      <div class="sc-tabs" role="tablist">${LVS.filter(lv => of(lv).length).map(lv => `<button role="tab" class="sc-tab" data-lv="${lv}" aria-selected="${lv === curLv}" style="--lc:${LCOL[lv]}"><b>${lv}</b><small>${done(lv)}/${of(lv).length}</small></button>`).join("")}</div>
      <div class="sc-grid">${of(curLv).map(s => { const b = (S[s.id] || {}).best; return `<button class="sc-card" data-sc="${s.id}">
        <svg viewBox="0 0 640 300" class="sc-thumb" aria-hidden="true">${BG[s.place] || BG.cafe}</svg>
        <span class="sc-cast">${s.cast.map(heroSVG).join("")}</span>
        <b>${esc(s.title)}</b><small>${esc(s.cast.map(c => H(c).name).join(" і "))} · ${s.lines.length} реплік</small><small class="sc-f">${esc(s.focus)}</small>
        <em class="${b >= 70 ? "ok" : ""}">${b != null ? (b >= 70 ? "✓ Пройдено " : "Спробувати ще · ") + b + "%" : "Нова"}</em></button>`; }).join("")}</div>
      <p class="sc-soon">Усі герої й сценарії власні, Lailish. Сцена зараховується від 70% у завданнях.</p></div>`;
    host.querySelectorAll(".sc-tab").forEach(b => b.onclick = () => { curLv = b.dataset.lv; list(host); });
    host.querySelectorAll(".sc-card").forEach(b => b.onclick = () => A.go ? A.go("scenes~" + b.dataset.sc) : (location.hash = "scenes~" + b.dataset.sc));
  }

  function play(host, s) {
    curLv = s.lv;
    let i = 0, tr = false, run = 0;
    host.innerHTML = `<div class="sc-wrap"><button class="sc-back" data-b>‹ Усі сцени</button>
      <div class="sc-head"><span class="sc-badge" style="background:${LCOL[s.lv]}">${s.lv}</span><h1 class="page-h">${esc(s.title)}</h1></div>
      <p class="sc-focus">🎯 ${esc(s.focus)}</p>
      <div class="sc-stage"><svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" class="sc-bg" aria-hidden="true">${BG[s.place]}</svg>
        ${s.cast.map((c, k) => `<div class="sc-actor ${k ? "r" : "l"}" data-a="${c}">${heroSVG(c)}<span class="sc-name">${esc(H(c).name)}</span></div>`).join("")}
        <div class="sc-bubble" id="scB"></div></div>
      <div class="sc-sub"><div class="sc-num" id="scN"></div><div class="sc-en sent" id="scEn"></div><div class="sc-uk" id="scUk" hidden></div></div>
      <div class="sc-ctr">
        <button class="sc-btn main" id="scPlay">▶ Уся сцена</button>
        <button class="sc-btn" id="scPrev" aria-label="Попередня репліка">‹</button>
        <button class="sc-btn" id="scOne">🔊 Репліка</button>
        <button class="sc-btn" id="scNext" aria-label="Наступна репліка">›</button>
        <button class="sc-btn" id="scSlow">🐢 Повільно</button>
        <button class="sc-btn" id="scShadow">🎙️ Повтори за героєм</button>
        <button class="sc-btn" id="scTr" aria-pressed="false">👁 Переклад</button>
      </div>
      <details class="sc-words"><summary>📒 Слова й фрази сцени</summary><div>${s.lines.map(l => `<div class="sc-wl"><span class="sent" data-s="${esc(l[1])}">${A.tokenize(l[1])}</span><small>${esc(l[2])}</small><button class="sc-add" data-en="${esc(l[1])}" data-uk="${esc(l[2])}">＋ Вчити</button></div>`).join("")}</div></details>
      <button class="sc-btn main wide" id="scTasks">✏️ Завдання до сцени (5)</button>
      <div id="scQ"></div></div>`;
    const show = () => {
      const l = s.lines[i]; $("#scN", host).textContent = `${i + 1}/${s.lines.length} · ${H(l[0]).name}`;
      const en = $("#scEn", host); en.innerHTML = A.tokenize(l[1]); en.dataset.s = l[1];
      const uk = $("#scUk", host); uk.textContent = l[2]; uk.hidden = !tr;
      const b = $("#scB", host); b.textContent = l[1]; b.className = "sc-bubble on " + (s.cast.indexOf(l[0]) ? "r" : "l");
      host.querySelectorAll(".sc-actor").forEach(a => a.classList.toggle("act", a.dataset.a === l[0]));
    };
    const talk = (who, on) => host.querySelectorAll(".sc-actor").forEach(a => a.classList.toggle("talking", on && a.dataset.a === who));
    const one = async (slow) => { const my = ++run; const l = s.lines[i]; show(); talk(l[0], true); try { await say1(l[0], l[1], slow); } finally { if (my === run) talk(l[0], false); } };
    const all = async () => { stop(); const my = ++run; $("#scPlay", host).textContent = "⏹ Стоп"; for (i = 0; i < s.lines.length; i++) { if (my !== run) return; const l = s.lines[i]; show(); talk(l[0], true); await say1(l[0], l[1]); talk(l[0], false); if (my !== run) return; await new Promise(r => setTimeout(r, 350)); } i = s.lines.length - 1; if (my === run) { $("#scPlay", host).textContent = "▶ Уся сцена"; run++; } };
    $("[data-b]", host).onclick = () => { stop(); run++; A.go ? A.go("scenes") : (location.hash = "scenes"); };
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
    $("#scTasks", host).onclick = () => { stop(); run++; tasks(host, s); };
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

  EXTRA.scenes = (host, arg) => { stop(); const s = SC.find(x => x.id === (arg || "").split("~")[0]); s ? play(host, s) : list(host); };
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
  .sc-stage { position: relative; aspect-ratio: 16 / 8; min-height: 230px; border-radius: 24px; overflow: hidden; background: #ffd9b8; }
  .sc-bg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .sc-actor { position: absolute; bottom: 4%; width: 26%; max-width: 230px; transition: transform .3s; } .sc-actor.l { left: 8%; } .sc-actor.r { right: 8%; }
  .sc-actor svg.robot { width: 100%; height: auto; cursor: default; } .sc-actor.act { transform: translateY(-4px) scale(1.04); }
  .sc-name { position: absolute; left: 50%; bottom: -2px; transform: translateX(-50%); background: #1d1410cc; color: #fff; font-weight: 800; font-size: 12px; border-radius: 99px; padding: 2px 10px; white-space: nowrap; z-index: 2; }
  .sc-bubble { position: absolute; top: 6%; max-width: 46%; background: #fff; color: #1d1410; border-radius: 18px; padding: 10px 14px; font-weight: 800; font-size: clamp(13px, 2vw, 17px); box-shadow: 0 8px 20px #0003; opacity: 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; transition: opacity .2s; z-index: 3; }
  .sc-bubble.on { opacity: 1; } .sc-bubble.l { left: 4%; } .sc-bubble.r { right: 4%; }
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
  @media (max-width: 560px) { .sc-ctr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); } .sc-ctr .sc-btn { padding: 10px 6px; font-size: 13px; } .sc-ctr .sc-btn.main, #scShadow, #scTr { grid-column: span 3; } #scSlow { grid-column: span 3; } .sc-stage { aspect-ratio: auto; height: 250px; } .sc-actor { width: 36%; } .sc-actor.l { left: 2%; } .sc-actor.r { right: 2%; } .sc-bubble { max-width: 70%; left: 15% !important; right: auto !important; } .sc-en { font-size: 18px; } }`;
  document.head.appendChild(css);
  if (location.hash.replace(/^#/, "").split("~")[0] === "scenes") A.reroute && A.reroute();
})();
