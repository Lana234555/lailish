/* game.js — "Місто англійської": play the course inside the living city.
   Districts = levels (A1…C2), buildings = topics, people at work = mini-quests.
   Walk on sidewalks and zebra crossings (grid path-finding), talk to residents, earn stars and coins.
   The normal platform stays as it is: every quest can open the full lesson. */
(function () {
  const A = window.APP; if (!A || !A.City || !A.City.setGame) return;
  const { C, $, esc, shuffle, persist, bump, toast, go, City } = A, L = A.L || {};
  const Wd = City.world, { WS, RC, RH, ZO, BR, PARK } = Wd;
  const R = Math.random, pick = a => a[Math.floor(R() * a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const st = () => { const S = A.S; S.game = S.game || { coins: 0, stars: {}, seen: {}, pos: null, gifts: {} }; return S.game; };

  /* ---------- districts ---------- */
  const DIST = { "2,2": "A1", "1,2": "A2", "2,1": "B1", "0,2": "B2", "1,1": "C1", "2,0": "C2", "0,1": "words", "0,0": "talk", "1,0": "park" };
  const LINK = { A1: "#3a2a00", A2: "#3b1700" }, LCOL2 = { A1: "#fde68a", A2: "#fdba74", B1: "#fb7185", B2: "#f9a8d4", C1: "#c084fc", C2: "#60a5fa" };
  /* Lana 12-21: main lessons (stages) done = blue; extra tasks (residents, hero) coloured by score: red / yellow / green */
  const MAINC = "#25c4ff", MAINI = "#06263a";
  const TONE = r => r == null || r >= .8 ? ["#4ade80", "#052e16"] : r >= .4 ? ["#facc15", "#3a2a00"] : ["#ef4444", "#ffffff"];
  /* Lana 12-22: results must be honest. tier 3 = 3★ or ≥90% (party), 2 = «Добре!», 1 = passed but practise more (thinking, no confetti), 0 = a hug */
  const TIER = (r, n, s) => s != null ? Math.max(0, Math.min(3, s)) : !n ? 0 : r / n >= .9 ? 3 : r / n >= .7 ? 2 : r / n >= .4 ? 1 : 0;
  const STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" fill="currentColor"/></svg>';
  const starRow = s => `<div class="gq-stars" data-raw-emoji role="img" aria-label="${s} з 3 зірок">${[0, 1, 2].map(k => `<span class="${k < s ? "on" : ""}" style="animation-delay:${k * .15}s">${STAR_SVG}</span>`).join("")}</div>`;
  const MOOD = ["🤗", "🤔", "", ""];
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f43f5e", B2: "#ec4899", C1: "#a855f7", C2: "#3b82f6", words: "#86efac", talk: "#c4b5fd", park: "#bbf7d0" };
  const blockOf = (x, y) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const [x0, x1] = BR[i], [y0, y1] = BR[j]; if (x >= x0 - .3 && x <= x1 + .3 && y >= y0 - .3 && y <= y1 + .3) return i + "," + j; } return null; };
  const distName = k => { const d = DIST[k]; if (!d) return "Дорога"; if (d === "words") return "Ринок слів"; if (d === "talk") return "Квартал розмов"; if (d === "park") return "Центральний парк"; const l = C.levels.find(l => l.id === d); return l ? "Рівень " + d : d; };

  /* ---------- quests: topics on buildings ---------- */
  const TASKS = window.buildTasks ? window.buildTasks(C) : {}; // numbered tasks per level (units[] of a quest now holds tasks)
  const quests = []; // {id, kind, b, x, y, z, units[], label, act}
  const doorOf = b => b.front ? [(b.x0 + b.x1) / 2, b.y1 + .55] : [(b.x0 + b.x1) / 2, b.y0 - .55];
  const byBlock = {}; for (const b of Wd.buildings) { const k = b.blk.join(","); (byBlock[k] = byBlock[k] || []).push(b); }
  for (const k in byBlock) byBlock[k].sort((a, b) => (b.front - a.front) || (a.x0 - b.x0));
  for (const [k, d] of Object.entries(DIST)) {
    const bs = byBlock[k] || []; if (!bs.length) continue;
    const lvl = C.levels.find(l => l.id === d);
    if (lvl) { const ts = TASKS[d] || [], n = Math.min(bs.length, ts.length); const groups = bs.slice(0, n).map((_, i) => ts.slice(Math.floor(i * ts.length / n), Math.floor((i + 1) * ts.length / n)));
      groups.forEach((g, i) => { const b = bs[i], [x, y] = doorOf(b); quests.push({ id: "q" + b.id, kind: "unit", lvl: d, b, wx: x, wy: y, x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, z: b.h + (b.roof === "flat" ? .6 : 1.6), units: g }); }); }
    else if (d === "words") [["review", "Повторення слів", "Слова на сьогодні"], ["wordquiz", "Крамниця слів", "Вікторина з твоїх слів"], ["verbs", "Неправильні дієслова", "Irregular verbs"], ["cards", "Картки", "Слова з картинками"], ["weak", "Підтягнути", "Слабкі слова"]]
      .forEach(([a, label, sub], i) => { const b = bs[i]; if (!b) return; const [x, y] = doorOf(b); quests.push({ id: "w" + i, kind: "link", act: a, label, sub, b, wx: x, wy: y, x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, z: b.h + 1.4 }); });
    else if (d === "talk") [["chat", "Кав'ярня розмов", "Чат англійською з AI"], ["listen", "Радіо-студія", "Аудіювання"], ["speak", "Сцена", "Читання вголос"], ["songs", "Музичний магазин", "Пісні з перекладом"], ["courses", "Бібліотека", "Курси й ресурси"]]
      .forEach(([a, label, sub], i) => { const b = bs[i]; if (!b) return; const [x, y] = doorOf(b); quests.push({ id: "t" + i, kind: "link", act: a, label, sub, b, wx: x, wy: y, x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, z: b.h + 1.4 }); });
  }
  { const cnt = {}; for (const q of quests) if (q.kind === "unit") { cnt[q.lvl] = (cnt[q.lvl] || 0) + 1; q.n = cnt[q.lvl]; } for (const q of quests) if (q.kind === "unit") q.of = cnt[q.lvl]; }
  const unitStars = u => st().stars[u.id] || (u.key === "gram" && u.unit ? st().stars[u.unit.id] : 0) || 0;
  const qDone = q => q.units.every(u => unitStars(u) >= 1);
  const qOpen = q => q.n === 1 || taskOpen(q.units[0]);
  const trails = {}; function trailOf(lvl) { if (trails[lvl]) return trails[lvl]; const qs = quests.filter(q => q.kind === "unit" && q.lvl === lvl).sort((a, b) => a.n - b.n), segs = [];
    for (let i = 1; i < qs.length; i++) { const p = findPath([qs[i - 1].wx, qs[i - 1].wy], [qs[i].wx, qs[i].wy]); if (p) segs.push({ pts: p, done: qDone(qs[i - 1]) }); } return (trails[lvl] = segs); }
  const questStars = q => q.units.reduce((a, u) => a + unitStars(u), 0);
  let wantTask = null;
  const taskPrev = t => (TASKS[t.lvl] || [])[t.n - 2];
  const taskOpen = t => t.n === 1 || unitStars(t) >= 1 || unitStars(taskPrev(t)) >= 1 || !!(st().unl || {})[t.id];
  const UNLOCK_PRICE = 150;
  const nextTask = lvl => (TASKS[lvl] || []).find(t => unitStars(t) < 1 && taskOpen(t));
  const nextUnit = q => (wantTask && q.units.find(u => u.id === wantTask && taskOpen(u))) || q.units.find(u => unitStars(u) < 1 && taskOpen(u)) || q.units.find(u => unitStars(u) < 3 && taskOpen(u)) || q.units[0];
  const allUnitQuests = () => quests.filter(q => q.kind === "unit");
  const totalStars = () => Object.values(TASKS).flat().reduce((a, t) => a + unitStars(t), 0);

  /* ---------- people at work ---------- */
  const JOBTXT = {
    cook: ["Chef Marco", "Hi! I'm cooking pancakes. Can you help me with some words?", "Привіт! Я печу млинці. Допоможеш зі словами?", "words"],
    barista: ["Barista Ella", "Coffee and a chat? Let's talk in English!", "Кава й розмова? Поговорімо англійською!", "chat"],
    florist: ["Florist Rose", "Which bouquet is nicer? Help me compare!", "Який букет гарніший? Допоможи порівняти!", "comp"],
    baker: ["Baker Tom", "Fresh bread! Do you know these words?", "Свіжий хліб! Знаєш ці слова?", "words"],
    musician: ["Street musician Leo", "Do you like music? Let's learn a song together!", "Любиш музику? Вивчімо пісню разом!", "songs"],
    painter: ["Artist Mia", "My mural is bigger than yesterday! Finish my sentences.", "Мій мурал більший, ніж учора! Закінчи речення.", "compgap"],
    garden: ["Gardener Sam", "Here is today's grammar task for you.", "Ось твоє завдання з граматики на сьогодні.", "today"],
    roadwork: ["Worker Dan", "Careful! Road works. Quick quiz before you pass?", "Обережно, ремонт! Швидка вікторина?", "mixed"],
    sweep: ["Street cleaner Ann", "Good morning! Let's sweep away some mistakes.", "Доброго ранку! Виметемо кілька помилок.", "weakquiz"],
    post: ["Postman Bob", "A letter for you! Read the words and choose.", "Тобі лист! Прочитай слова й обери.", "words"]
  };
  /* heroes of the week: a new hero every Monday (after St Nicholas), 3 tasks each, the week runs Monday to Sunday */
  const HERO_T = {
    ava: { say: ["Hi, I'm Ava! I travel around the world. Will you help me pack for my next trip?", "Привіт, я Ава! Я мандрую світом. Допоможеш зібратися в наступну подорож?"],
      words: [["suitcase", "валіза"], ["map", "карта"], ["ticket", "квиток"], ["passport", "паспорт"], ["journey", "подорож"], ["mountain", "гора"], ["island", "острів"], ["compass", "компас"]],
      sents: [["I ___ to Italy last summer.", ["went", "go", "goes"], 0], ["Is this your passport? Yes, it ___.", ["is", "are", "am"], 0], ["The mountain is ___ than the hill.", ["higher", "high", "highest"], 0], ["We ___ going to visit Paris next week.", ["are", "is", "be"], 0], ["Have you ever ___ to an island?", ["been", "go", "went"], 0]] },
    otto: { say: ["Hello! I'm Otto, an inventor. I build websites and robots. Let's learn some tech words!", "Привіт! Я Отто, винахідник. Я роблю сайти й роботів. Вивчімо технічні слова!"],
      words: [["website", "вебсайт"], ["button", "кнопка"], ["screen", "екран"], ["keyboard", "клавіатура"], ["invention", "винахід"], ["code", "код"], ["battery", "батарейка"], ["update", "оновлення"]],
      sents: [["My new laptop is ___ than the old one.", ["faster", "fast", "fastest"], 0], ["Click ___ the button to start.", ["on", "in", "at"], 0], ["I ___ a website yesterday.", ["built", "build", "builds"], 0], ["Can you ___ me with this code?", ["help", "helps", "helping"], 0], ["This is the ___ robot in the city!", ["smartest", "smarter", "smart"], 0]] },
    nova: { say: ["Yo! I'm DJ Nova. Music makes everything better. Ready for some music words?", "Йо! Я діджей Нова. З музикою все краще. Готова до музичних слів?"],
      words: [["song", "пісня"], ["drum", "барабан"], ["guitar", "гітара"], ["beat", "ритм"], ["concert", "концерт"], ["singer", "співак"], ["loud", "гучний"], ["quiet", "тихий"]],
      sents: [["She ___ the guitar every day.", ["plays", "play", "playing"], 0], ["This song is ___ than that one.", ["louder", "loud", "loudest"], 0], ["We ___ to a concert last night.", ["went", "go", "gone"], 0], ["I'm ___ to music right now.", ["listening", "listen", "listens"], 0], ["Do you like ___? Yes, I love it!", ["dancing", "dance", "danced"], 0]] },
    iris: { say: ["Hi! I'm Iris, a painter. Colours are my friends. Let's paint with English words!", "Привіт! Я Айріс, художниця. Кольори мої друзі. Малюймо англійськими словами!"],
      words: [["brush", "пензлик"], ["paint", "фарба"], ["picture", "картина"], ["pencil", "олівець"], ["colour", "колір"], ["draw", "малювати"], ["artist", "художник"], ["sketch", "ескіз"]],
      sents: [["I ___ drawing a cat now.", ["am", "is", "are"], 0], ["Her picture is ___ than mine.", ["more colourful", "colourfuller", "most colourful"], 0], ["He ___ a beautiful portrait last week.", ["painted", "paints", "paint"], 0], ["Can you pass me the ___, please? I want to draw.", ["pencil", "spoon", "ticket"], 0], ["Mix blue and yellow, and you ___ green.", ["get", "gets", "got"], 0]] },
    max: { say: ["Good evening. I'm Detective Max. A cake has disappeared from the bakery! Help me ask the right questions.", "Добрий вечір. Я детектив Макс. З пекарні зник торт! Допоможи поставити правильні питання."],
      words: [["clue", "доказ, підказка"], ["thief", "злодій"], ["witness", "свідок"], ["question", "питання"], ["footprint", "слід"], ["secret", "таємниця"], ["truth", "правда"], ["mystery", "загадка"]],
      sents: [["Where ___ you at 8 o'clock yesterday?", ["were", "was", "are"], 0], ["___ did you see? I saw a man in a red hat.", ["What", "Where", "When"], 0], ["The thief ___ through the window.", ["ran", "run", "runs"], 0], ["Did you ___ the cake? No, I didn't!", ["take", "took", "taken"], 0], ["This is the ___ case of my life!", ["strangest", "stranger", "strange"], 0]] },
    zoe: { say: ["Hello from space! I'm Zoe, an astronaut. Let's fly to the stars with English!", "Привіт із космосу! Я Зої, астронавтка. Полетімо до зірок з англійською!"],
      words: [["planet", "планета"], ["star", "зірка"], ["moon", "місяць"], ["rocket", "ракета"], ["space", "космос"], ["Earth", "Земля"], ["gravity", "гравітація"], ["sun", "сонце"]],
      sents: [["Jupiter is ___ than Earth.", ["bigger", "big", "biggest"], 0], ["The rocket ___ off at 9 am tomorrow.", ["will take", "took", "takes off"], 0], ["There ___ many stars in the sky.", ["are", "is", "be"], 0], ["The Sun is the ___ star to us.", ["closest", "closer", "close"], 0], ["I have ___ been to the Moon. Not yet!", ["never", "ever", "already"], 0]] },
    kofi: { say: ["Hi! I'm Kofi from the city zoo. The animals are hungry. Can you help me feed them?", "Привіт! Я Кофі з міського зоопарку. Тварини голодні. Допоможеш їх нагодувати?"],
      words: [["giraffe", "жираф"], ["monkey", "мавпа"], ["elephant", "слон"], ["lion", "лев"], ["parrot", "папуга"], ["tail", "хвіст"], ["feed", "годувати"], ["cage", "клітка"]],
      sents: [["The giraffe is ___ animal in the zoo.", ["the tallest", "taller", "tall"], 0], ["Monkeys ___ bananas.", ["love", "loves", "loving"], 0], ["Look! The lion ___ now.", ["is sleeping", "sleeps", "sleep"], 0], ["An elephant is ___ than a mouse.", ["heavier", "heavy", "heaviest"], 0], ["The parrot can ___ English!", ["speak", "speaks", "spoke"], 0]] },
    wren: { say: ["Greetings! I'm Wren, the weather wizard. Rain, sun or snow? Let's talk about the weather!", "Вітаю! Я Рен, чарівник погоди. Дощ, сонце чи сніг? Поговорімо про погоду!"],
      words: [["rain", "дощ"], ["cloud", "хмара"], ["wind", "вітер"], ["storm", "гроза, буря"], ["rainbow", "веселка"], ["umbrella", "парасолька"], ["sunny", "сонячний"], ["foggy", "туманний"]],
      sents: [["It's ___ today. Take an umbrella!", ["raining", "rain", "rains"], 0], ["Today is ___ than yesterday.", ["colder", "cold", "coldest"], 0], ["It ___ a lot last winter.", ["snowed", "snows", "snow"], 0], ["Tomorrow it ___ be sunny.", ["will", "is", "was"], 0], ["What's the weather ___ today?", ["like", "likes", "liking"], 0]] },
    bella: { say: ["Come on, champion! I'm Coach Bella. A healthy body loves English too. Let's train!", "Ну ж бо, чемпіонко! Я тренерка Белла. Здорове тіло теж любить англійську. Тренуймося!"],
      words: [["ball", "м'яч"], ["team", "команда"], ["run", "бігати"], ["jump", "стрибати"], ["win", "перемагати"], ["goal", "гол, мета"], ["coach", "тренер"], ["match", "матч"]],
      sents: [["Our team ___ the match yesterday!", ["won", "win", "wins"], 0], ["She runs ___ than me.", ["faster", "fast", "fastest"], 0], ["I go ___ every Saturday.", ["swimming", "swim", "swam"], 0], ["You ___ drink water after training.", ["should", "shouldn't", "aren't"], 0], ["How often ___ you play football?", ["do", "does", "are"], 0]] },
    hana: { say: ["Hello, I'm Doctor Hana. Let's learn how to say what hurts and how to stay healthy.", "Привіт, я лікарка Хана. Вчімося казати, що болить, і як бути здоровою."],
      words: [["headache", "головний біль"], ["medicine", "ліки"], ["healthy", "здоровий"], ["fever", "температура"], ["cough", "кашель"], ["rest", "відпочинок"], ["hospital", "лікарня"], ["tooth", "зуб"]],
      sents: [["I have ___ headache.", ["a", "an", "the"], 0], ["You should ___ more water.", ["drink", "drinks", "drank"], 0], ["My throat ___ .", ["hurts", "hurt", "hurting"], 0], ["Vegetables are ___ than chips.", ["healthier", "healthy", "healthiest"], 0], ["When did you ___ ill? Two days ago.", ["get", "got", "gets"], 0]] },
    theo: { say: ["Shh... Hello! I'm Theo from the library. Every book is a door to a new world. Let's open some!", "Тс-с... Привіт! Я Тео з бібліотеки. Кожна книжка це двері в новий світ. Відчинімо кілька!"],
      words: [["book", "книжка"], ["page", "сторінка"], ["story", "історія"], ["author", "автор"], ["chapter", "розділ"], ["library", "бібліотека"], ["borrow", "позичати"], ["fairy tale", "казка"]],
      sents: [["I'm ___ a very good book now.", ["reading", "read", "reads"], 0], ["This book is ___ than that one.", ["more interesting", "interestinger", "most interesting"], 0], ["Can I ___ this book for a week?", ["borrow", "lend", "borrowed"], 0], ["She ___ three books last month.", ["read", "reads", "reading"], 0], ["Who ___ this story? Mark Twain.", ["wrote", "write", "written"], 0]] },
    rosa: { say: ["Good morning! I'm Rosa from the farm. My apples are the sweetest! Let's go to the market.", "Доброго ранку! Я Роза з ферми. Мої яблука найсолодші! Ходімо на ринок."],
      words: [["apple", "яблуко"], ["carrot", "морква"], ["milk", "молоко"], ["cheese", "сир"], ["market", "ринок"], ["fresh", "свіжий"], ["basket", "кошик"], ["honey", "мед"]],
      sents: [["How ___ apples do you want? Five, please.", ["many", "much", "more"], 0], ["How ___ milk is there? Just a little.", ["much", "many", "lot"], 0], ["These apples are ___ than those.", ["sweeter", "sweet", "sweetest"], 0], ["There ___ some cheese in the fridge.", ["is", "are", "be"], 0], ["I'd like ___ honey, please.", ["some", "any", "many"], 0]] },
    jack: { say: ["Ladies and gentlemen, this is your pilot Jack! Fasten your seat belts. We are flying into English!", "Пані та панове, говорить ваш пілот Джек! Пристебніть паски. Ми летимо в англійську!"],
      words: [["airport", "аеропорт"], ["flight", "рейс, політ"], ["gate", "вихід на посадку"], ["luggage", "багаж"], ["seat", "місце"], ["pilot", "пілот"], ["delay", "затримка"], ["boarding pass", "посадковий талон"]],
      sents: [["The flight ___ at 10:30.", ["leaves", "leave", "leaving"], 0], ["Where ___ gate 5, please?", ["is", "are", "am"], 0], ["Our plane is late. There is a ___.", ["delay", "seat", "gate"], 0], ["I have ___ checked in.", ["already", "yet", "ever"], 0], ["This is the ___ flight I have ever taken!", ["longest", "longer", "long"], 0]] },
    pearl: { say: ["Ahoy! I'm Captain Pearl. My ship needs a brave crew. Can you sail with me?", "Агов! Я капітанка Перл. Моєму кораблю потрібна смілива команда. Попливеш зі мною?"],
      words: [["ship", "корабель"], ["sea", "море"], ["wave", "хвиля"], ["treasure", "скарб"], ["sail", "вітрило, пливти"], ["anchor", "якір"], ["shore", "берег"], ["captain", "капітан"]],
      sents: [["We ___ the treasure yesterday!", ["found", "find", "finds"], 0], ["The waves are ___ today than yesterday.", ["bigger", "big", "biggest"], 0], ["Look! A ship ___ towards us.", ["is sailing", "sails", "sail"], 0], ["If the sea is calm, we ___ sail.", ["will", "would", "are"], 0], ["Pearl is the ___ captain on the sea.", ["bravest", "braver", "brave"], 0]] },
    bolt: { say: ["Beep! I am Robot Bolt. I like a perfect daily routine. Let's talk about time and days!", "Біп! Я робот Болт. Я люблю ідеальний розпорядок дня. Поговорімо про час і дні!"],
      words: [["morning", "ранок"], ["evening", "вечір"], ["always", "завжди"], ["never", "ніколи"], ["breakfast", "сніданок"], ["wake up", "прокидатися"], ["early", "рано"], ["late", "пізно"]],
      sents: [["I ___ up at 7 o'clock every day.", ["get", "gets", "getting"], 0], ["She ___ has breakfast at 8.", ["usually", "yesterday", "tomorrow"], 0], ["What time ___ you go to bed?", ["do", "does", "are"], 0], ["He ___ late for work. Never!", ["is never", "never is", "never"], 0], ["On Sundays I get up ___ than on Mondays.", ["later", "late", "latest"], 0]] },
    lia: { say: ["Hello, darling! I'm Lia, a fashion designer. Let's choose the perfect outfit in English!", "Привіт, люба! Я Лія, дизайнерка одягу. Оберімо ідеальне вбрання англійською!"],
      words: [["dress", "сукня"], ["jacket", "куртка"], ["scarf", "шарф"], ["boots", "чоботи"], ["skirt", "спідниця"], ["shirt", "сорочка"], ["fashion", "мода"], ["try on", "приміряти"]],
      sents: [["Can I ___ this dress?", ["try on", "try", "trying"], 0], ["This jacket is ___ than that one.", ["cheaper", "cheap", "cheapest"], 0], ["She ___ a red scarf today.", ["is wearing", "wears", "wear"], 0], ["These boots ___ too small for me.", ["are", "is", "am"], 0], ["Which dress is ___ beautiful?", ["the most", "more", "most the"], 0]] },
    jingle: { say: ["Ho-ho! I'm Elf Jingle. Christmas is coming and the gifts are not ready! Help me, please!", "Хо-хо! Я ельф Джингл. Наближається Різдво, а подарунки не готові! Допоможи, будь ласка!"],
      words: [["gift", "подарунок"], ["ribbon", "стрічка"], ["candle", "свічка"], ["sleigh", "сани"], ["reindeer", "північний олень"], ["wish", "бажання"], ["chimney", "димар"], ["wrap", "загортати"]],
      sents: [["We ___ wrapping gifts all day!", ["are", "is", "am"], 0], ["This gift is ___ than that one.", ["bigger", "big", "biggest"], 0], ["Santa's reindeer ___ fly!", ["can", "cans", "is"], 0], ["Last year I ___ a red sweater.", ["got", "get", "gets"], 0], ["What do you ___ for Christmas?", ["want", "wants", "wanting"], 0]] },
    yuki: { say: ["Hello! I'm Yuki. I make the most beautiful snowflakes. Let's make the winter magical!", "Привіт! Я Юкі. Я роблю найгарніші сніжинки. Зробімо зиму чарівною!"],
      words: [["snowflake", "сніжинка"], ["ice", "лід"], ["frost", "мороз"], ["snowman", "сніговик"], ["skate", "кататися на ковзанах"], ["sledge", "санки"], ["gloves", "рукавички"], ["freezing", "морозний"]],
      sents: [["Let's ___ a snowman!", ["build", "builds", "built"], 0], ["It's ___ cold. Wear your gloves!", ["very", "many", "much"], 0], ["Children ___ on the ice rink now.", ["are skating", "skate", "skated"], 0], ["Today is the ___ day of the year!", ["coldest", "colder", "cold"], 0], ["Have you ever ___ on a sledge?", ["been", "go", "went"], 0]] },
    nora: { say: ["Happy New Year! I'm Nora. New year, new goals! What will you learn this year?", "З Новим роком! Я Нора. Новий рік, нові цілі! Що ти вивчиш цього року?"],
      words: [["goal", "ціль"], ["promise", "обіцянка"], ["fireworks", "феєрверк"], ["midnight", "північ"], ["celebrate", "святкувати"], ["future", "майбутнє"], ["plan", "план"], ["cheers", "будьмо"]],
      sents: [["This year I ___ learn 1000 new words.", ["will", "am", "did"], 0], ["I'm ___ to read more books.", ["going", "go", "went"], 0], ["We ___ the New Year with our family.", ["celebrated", "celebrate", "celebrates"], 0], ["My English is ___ than last year!", ["better", "good", "best"], 0], ["At midnight everyone ___ «Happy New Year!»", ["shouts", "shout", "shouting"], 0]] }
  };
  const npcs = Wd.jobs.filter(j => JOBTXT[j.k]).map((j, i) => ({ id: "n" + i, kind: "npc", j, follow: j, x: j.x, y: j.y, z: 1.6 }));
  const parkQ = Wd.bigTree ? { id: "park", kind: "park", x: Wd.bigTree.x - .6, y: Wd.bigTree.y + 2.4, z: 3.4 } : null;
  const nickQ = { id: "nick", kind: "nick", follow: Wd.nick, x: 20, y: 30, z: 2 }, heroQ = { id: "hero", kind: "hero", follow: Wd.nick, x: 20, y: 30, z: 2.6 };

  /* ---------- walkable grid & path-finding ---------- */
  const CS = .5, GN = Math.round(WS / CS);
  const walk = new Uint8Array(GN * GN);
  const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
  for (let gx = 0; gx < GN; gx++) for (let gy = 0; gy < GN; gy++) {
    const x = (gx + .5) * CS, y = (gy + .5) * CS; let ok = false;
    for (let i = 0; i < 3 && !ok; i++) for (let j = 0; j < 3 && !ok; j++) { const [bx0, bx1] = BR[i], [by0, by1] = BR[j];
      if (!inRect(x, y, bx0, by0, bx1, by1)) continue;
      const lot = inRect(x, y, bx0 + 1.05, by0 + 1.05, bx1 - 1.05, by1 - 1.05);
      if (!lot) ok = true; else if (i === PARK[0] && j === PARK[1]) { const p = Wd.pond; const rk = Wd.rink; ok = rk ? !(Math.abs(x - rk.x) < rk.rx + .5 && Math.abs(y - rk.y) < rk.ry + .5) : !(p && Math.hypot(x - p.x, y - p.y) < p.r + .3); } }
    for (const ix of RC) for (const iy of RC) for (const s of [-1, 1]) {
      if (Math.abs(x - (ix + s * ZO)) < .5 && Math.abs(y - iy) < RH + 1) ok = true;
      if (Math.abs(y - (iy + s * ZO)) < .5 && Math.abs(x - ix) < RH + 1) ok = true; }
    for (const c of RC) for (const X of (Wd.XW || [])) { if (Math.abs(x - X) < .5 && Math.abs(y - c) < RH + 1) ok = true; if (Math.abs(y - X) < .5 && Math.abs(x - c) < RH + 1) ok = true; }
    walk[gx * GN + gy] = ok ? 1 : 0;
  }
  const cell = (x, y) => [clamp(Math.floor(x / CS), 0, GN - 1), clamp(Math.floor(y / CS), 0, GN - 1)];
  function nearestWalk(x, y) { const [cx0, cy0] = cell(x, y); for (let r = 0; r < 14; r++) { let best = null, bd = 1e9; for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const gx = cx0 + dx, gy = cy0 + dy; if (gx < 0 || gy < 0 || gx >= GN || gy >= GN || !walk[gx * GN + gy]) continue; const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = [gx, gy]; } } if (best) return best; } return null; }
  function findPath(from, to) {
    const s = nearestWalk(from[0], from[1]), e = nearestWalk(to[0], to[1]); if (!s || !e) return null;
    const N = GN * GN, prev = new Int32Array(N).fill(-1), dist = new Float32Array(N).fill(1e9), si = s[0] * GN + s[1], ei = e[0] * GN + e[1];
    const open = [si]; dist[si] = 0; const h = i => Math.hypot(((i / GN) | 0) - e[0], (i % GN) - e[1]);
    const seen = new Uint8Array(N);
    while (open.length) { let bi = 0, bv = 1e9; for (let k = 0; k < open.length; k++) { const v = dist[open[k]] + h(open[k]); if (v < bv) { bv = v; bi = k; } }
      const c = open.splice(bi, 1)[0]; if (c === ei) break; if (seen[c]) continue; seen[c] = 1; const cx0 = (c / GN) | 0, cy0 = c % GN;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { if (!dx && !dy) continue; const nx = cx0 + dx, ny = cy0 + dy; if (nx < 0 || ny < 0 || nx >= GN || ny >= GN) continue; const ni = nx * GN + ny; if (!walk[ni] || seen[ni]) continue;
        if (dx && dy && (!walk[(cx0 + dx) * GN + cy0] || !walk[cx0 * GN + cy0 + dy])) continue; const nd = dist[c] + (dx && dy ? 1.414 : 1); if (nd < dist[ni]) { dist[ni] = nd; prev[ni] = c; open.push(ni); } } }
    if (prev[ei] < 0 && ei !== si) return null;
    const out = []; for (let c = ei; c >= 0; c = prev[c]) { out.push([((c / GN) | 0) * CS + CS / 2, (c % GN) * CS + CS / 2]); if (c === si) break; }
    out.reverse(); out.push(to.slice());
    // drop collinear points
    const simp = [out[0]]; for (let k = 1; k < out.length - 1; k++) { const a = simp[simp.length - 1], b = out[k], c = out[k + 1]; if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > .01) simp.push(b); } simp.push(out[out.length - 1]);
    return simp;
  }

  /* ---------- game state ---------- */
  const player = { x: 0, y: 0, walk: false, p: 0 };
  let G = null, path = null, onArrive = null, follow = true, zoom = 2.2, focus = [20, 20], curBlock = null, raf = 0, last = 0, hud = null, panel = null, hover = null;
  const startPos = () => { const q = allUnitQuests().find(q => q.lvl === "A1"); return q ? [q.wx + 1.2, q.wy] : [26, 38]; };

  function markers() {
    const out = [];
    const recommended = (() => { for (const q of allUnitQuests()) if (q.units.some(u => unitStars(u) < 1)) return q; return null; })();
    for (const q of quests) {
      if (q.kind === "unit") { const s = questStars(q), max = q.units.length * 3, done = qDone(q), open = qOpen(q), next = open && !done;
        q.icon = done ? (s === max ? "★" : "✓") : open ? String(q.n) : "🔒"; if (next && zoom <= .75) q.icon = q.lvl; /* zoomed out: one centred pin per level, it carries the level code */ const lv = DIST[q.b.blk.join(",")]; q.color = done ? MAINC : next ? (LCOL[lv] || "#f472b6") : "#6b7280"; q.lc = LCOL[lv] || null; q.ink = next ? (LINK[lv] || "#fff") : done ? MAINI : "#e5e7eb"; q.glow = next; q.big = next; { const SU = (A.S && A.S.units) || {}; q.lit = new Set(q.units.filter(t => t.unit && (SU[t.unit.id] || {}).best >= 70).map(t => t.unit.id)).size; } // lesson.js: a passed lesson lights its stage
        q.label = `Етап ${q.n} · ${q.units.filter(u => unitStars(u) >= 1).length}/${q.units.length}` + (done ? " ✓" : open ? "" : " 🔒"); }
      else { q.icon = { review: "↻", wordquiz: "Aa", verbs: "V", cards: "▦", weak: "↑", chat: "💬", listen: "🎧", speak: "🎤", songs: "♪", courses: "📚" }[q.act] || "•"; q.color = LCOL[DIST[q.b.blk.join(",")]]; q.label = q.label0 || (q.label0 = q.label); }
      q.hover = hover === q; out.push(q);
    }
    for (const n of npcs) { const [name] = JOBTXT[n.j.k], dn = helpedToday(name), sc = dn && helpedScore(name), tn = TONE(sc ? sc[0] / sc[1] : null); n.icon = dn ? "✓" : "?"; n.color = dn ? tn[0] : "#ffffff"; n.ink = dn ? tn[1] : null; n.label = dn ? name + (sc ? ` · ${sc[0]}/${sc[1]}` : " · зроблено ✓") : name; n.hover = hover === n; out.push(n); }
    { const h = A.City.info().hero, T = h && HERO_T[h.id]; if (T) { const p = heroProg(h), k = [1, 2, 3].filter(i => p[i] != null).length; const hn = { 1: Math.min(5, T.words.length), 2: T.sents.length, 3: Math.min(5, T.words.length) }, hr = k === 3 ? [1, 2, 3].reduce((a, i) => a + Math.min(p[i], hn[i]), 0) / (hn[1] + hn[2] + hn[3]) : null, ht = TONE(hr); heroQ.icon = k === 3 ? "✓" : h.emo; heroQ.color = k === 3 ? ht[0] : "#fde047"; heroQ.ink = k === 3 ? ht[1] : "#1b1530"; heroQ.label = `${h.name} · герой тижня · ${k}/3` + (k === 3 ? " ✓" : ""); heroQ.glow = k < 3; heroQ.big = false; /* Lana: smaller plane */ heroQ.hover = hover === heroQ; out.push(heroQ); } }
    if (parkQ && A.PARK) { const T = A.PARK.theme(); parkQ.icon = [...T.emo][0]; parkQ.color = "#fde68a"; parkQ.ink = "#422006"; parkQ.label = `Парк: ${T.name} · 4 ігри`; parkQ.glow = true; parkQ.hover = hover === parkQ; out.push(parkQ); }
    if (A.City.info().nik) { nickQ.icon = "🎁"; nickQ.color = "#ef4444"; nickQ.ink = "#fff"; nickQ.label = "St Nicholas"; nickQ.hover = hover === nickQ; nickQ.glow = true; out.push(nickQ); }
    return out;
  }
  function labels() {
    return Object.entries(DIST).map(([k, d]) => { const [i, j] = k.split(",").map(Number), x = (BR[i][0] + BR[i][1]) / 2, y = (BR[j][0] + BR[j][1]) / 2; const l = C.levels.find(l => l.id === d);
      let sub = ""; if (l) { const qs = TASKS[d] || [], s = qs.filter(u => unitStars(u) >= 1).length; sub = `${s}/${qs.length} завдань · ${qs.reduce((a, u) => a + unitStars(u), 0)}★`; }
      const pct = l ? (TASKS[d] || []).filter(u => unitStars(u) >= 1).length / Math.max(1, (TASKS[d] || []).length) : null;
      const nDone = l ? (TASKS[d] || []).filter(u => unitStars(u) >= 1).length : 0, far = zoom <= .75;
      return { x, y, z: 6.5, text: l ? d : distName(k), code: d, short: l ? (far ? "" : `${nDone}/${(TASKS[d] || []).length}`) : "", compact: far, sub, color: LCOL[d], color2: LCOL2[d], ink: LINK[d], level: !!l, pct }; }).filter(L => zoom < 1.6 && (L.level || zoom > .75) && !(zoom <= .75 && L.level && ((G && G.markers) || []).some(m => m.kind === "unit" && m.glow && m.lvl === L.code))); // zoomed out: one pin per level (the current stage carries the level code); a level without an open stage keeps its badge
  }
  function sync() { if (!G) return; G.player = player; G.route = path ? [[player.x, player.y], ...path] : null; G.markers = markers(); G.labels = labels(); G.zoom = zoom; const dl = DIST[curBlock]; G.trails = C.levels.some(l => l.id === dl) ? trailOf(dl).map(t => ({ pts: t.pts, color: t.done ? "#fbbf24" : (LCOL[dl] || "#f472b6") })) : null; G.jz = player.jz; { const f0 = follow ? [player.x, player.y] : focus, zm = zMin(), k = zoom < .9 && zm < .9 ? clamp((.9 - zoom) / (.9 - zm), 0, 1) : 0; G.focus = k ? [f0[0] + (WS / 2 - f0[0]) * k, f0[1] + (WS / 2 - f0[1]) * k] : f0; } }

  const keys = new Set(); let jumpT = -1;
  function loop(now) {
    if (!G) return; raf = requestAnimationFrame(loop); if (window.appPaused) { last = now; return; } const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    let kx = 0, ky = 0; for (const k of keys) { const v = KEYDIR[k]; if (v) { kx += v[0]; ky += v[1]; } }
    if (kx || ky) { path = null; onArrive = null; follow = true; const l = Math.hypot(kx, ky), sp = 3.6 * dt, nx = player.x + kx / l * sp, ny = player.y + ky / l * sp, ok = (x, y) => { const c = cell(x, y); return walk[c[0] * GN + c[1]]; };
      if (ok(nx, ny)) { player.x = nx; player.y = ny; } else if (kx && ok(nx, player.y)) player.x = nx; else if (ky && ok(player.x, ny)) player.y = ny;
      else { // blocked (e.g. at a kerb): slide along the sidewalk towards the nearest crossing in that direction
        const ux = kx / l, uy = ky / l; let best = null;
        for (let r = .5; r <= 6 && !best; r += .5) for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { if (Math.abs(ax * ux + ay * uy) > .75) continue; let clear = true; for (let q = .5; q <= r; q += .5) if (!ok(player.x + ax * q, player.y + ay * q)) { clear = false; break; }
          if (clear && ok(player.x + ax * r + ux * .8, player.y + ay * r + uy * .8) && ok(player.x + ax * r + ux * 1.6, player.y + ay * r + uy * 1.6)) { best = [ax, ay]; break; } }
        if (best) { player.x += best[0] * sp; player.y += best[1] * sp; } }
      player.walk = true; }
    else if (!path) player.walk = false;
    if (jumpT >= 0) { jumpT += dt; const k = jumpT / .55; player.jz = k < 1 ? Math.sin(k * Math.PI) * .9 : 0; if (k >= 1) jumpT = -1; } else player.jz = 0;
    if (path && path.length) { let left = 3.4 * dt; player.walk = true;
      while (left > 0 && path.length) { const [tx, ty] = path[0], dx = tx - player.x, dy = ty - player.y, d = Math.hypot(dx, dy); if (d <= left) { player.x = tx; player.y = ty; path.shift(); left -= d; } else { player.x += dx / d * left; player.y += dy / d * left; left = 0; } }
      if (!path.length) { path = null; player.walk = false; st().pos = [player.x, player.y]; persist(); const f = onArrive; onArrive = null; if (f) f(); } }
    const k = blockOf(player.x, player.y); if (k && k !== curBlock) { curBlock = k; enterBlock(k); }
    sync();
  }
  function enterBlock(k) {
    const g = st(); $("#gDist", hud).textContent = distName(k); $("#gDist", hud).style.color = LCOL[DIST[k]] || "#fff";
    if (!g.seen[k]) { g.seen[k] = 1; addCoins(3, "Новий район: " + distName(k)); } stageHud();
  }
  function addCoins(n, why) { const g = st(); g.coins += n; persist(); hudStats(); if (why) toast(`${why} · +${n} 🪙`); }
  function stageHud() { const el = hud && $("#gStage", hud); if (!el) return; el.hidden = true; /* Lana 12-17: ONE card, no repeated level: the level badge + stages live in the stats card */
    const card = $(".g-stats", hud), me = $(".g-me", card), dist = $("#gDist", hud); let bar = $(".gst-bar", card); if (!bar) { card.insertAdjacentHTML("beforeend", '<div class="gst-bar"><i></i></div>'); bar = $(".gst-bar", card); card.onclick = () => { const dd = DIST[curBlock]; if (C.levels.some(x => x.id === dd)) levelPanel(dd); }; }
    const d = DIST[curBlock], l = C.levels.find(x => x.id === d);
    if (!l) { card.classList.remove("lv"); me.textContent = "L"; me.style.background = ""; me.style.color = ""; dist.textContent = curBlock ? distName(curBlock) : "Місто"; dist.style.color = "#fff"; bar.hidden = true; return; }
    const qs = quests.filter(q => q.kind === "unit" && q.lvl === d), done = qs.filter(qDone).length, ts = TASKS[d] || [];
    card.classList.add("lv"); card.style.setProperty("--lc", LCOL[d]); me.textContent = d; me.style.background = LCOL[d]; me.style.color = LINK[d] || "#fff";
    dist.innerHTML = `етапи <b>${done}/${qs.length}</b> · завдання <b>${ts.filter(u => unitStars(u) >= 1).length}/${ts.length}</b>${done === qs.length ? " ✓" : ""} <span class="gs-go">›</span>`; dist.style.color = "#fff";
    bar.hidden = false; $("i", bar).style.width = (done / Math.max(1, qs.length) * 100) + "%"; }
  function hudStats() { stageHud(); if (!hud) return; const tot = Object.values(TASKS).reduce((a, l) => a + l.length, 0) * 3; $("#gCoins", hud).textContent = st().coins; $("#gStars", hud).textContent = `${totalStars()}/${tot}`; }

  function walkTo(x, y, then) { const p = findPath([player.x, player.y], [x, y]); if (!p) { toast("Туди не пройти, спробуй інше місце"); return; } path = p.slice(1); onArrive = then || null; follow = true; closePanel(); }

  /* ---------- input ---------- */
  let down = null;
  function hit(sx, sy, tap) {
    for (const L of (G && G.labels) || []) { if (!L.level) continue; const lp = City.project(L.x, L.y, L.z || 9); if (!lp || Math.abs(lp[0] - sx) > 42 || Math.abs(lp[1] - sy) > 16) continue; /* a level badge is drawn on top and is tappable: it opens that level's current stage */
      const q = ((G && G.markers) || []).find(m => m.kind === "unit" && m.glow && m.lvl === L.code) || quests.filter(q => q.kind === "unit" && q.lvl === L.code && qOpen(q) && !qDone(q)).sort((a, b) => a.n - b.n)[0]; if (q) return q; if (tap) levelPanel(L.code); return null; }
    let best = null, bd = 26 * 26; for (const m of (G && G.markers) || []) { if (m.sx == null) continue; const d = (m.sx - sx) ** 2 + (m.sy - sy) ** 2; if (d < bd) { bd = d; best = m; } }
    return best; }
  function onDown(e) { if (e.target.id !== "city" || pts.size >= 2 || pinch) return; down = { x: e.clientX, y: e.clientY, f: follow ? [player.x, player.y] : focus.slice(), moved: false }; }
  function onMove(e) {
    if (!G) return;
    if (pinch || pts.size >= 2) { down = null; return; } // Lana 12-18: no pan jumps while two fingers zoom
    if (down) { const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 6) down.moved = true;
      if (down.moved) { const s = (City.project(1, 0)[0] - City.project(0, 0)[0]) / .866; const a = -dx / (s * .866), b = -dy / (s * .5); focus = [down.f[0] + (a + b) / 2, down.f[1] + (b - a) / 2]; follow = false; } return; }
    if (e.target.id === "city") { const m = hit(e.clientX, e.clientY); hover = m; document.getElementById("city").style.cursor = m ? "pointer" : "crosshair"; }
  }
  function onUp(e) {
    if (!down) return; const d = down; down = null; if (d.moved) return;
    const m = hit(e.clientX, e.clientY, true);
    if (m) { const tgt = m.follow ? [m.follow.cx ?? m.x, (m.follow.cy ?? m.y) + .6] : [m.wx ?? m.x, m.wy ?? m.y]; const p = findPath([player.x, player.y], tgt); if (p) { path = p.slice(1); onArrive = null; } openQuest(m); return; }
    const [wx, wy] = City.toWorld(e.clientX, e.clientY); if (wx < 0 || wy < 0 || wx > WS || wy > WS) return; walkTo(wx, wy);
  }
  const zMin = () => Math.min(.9, (City.fitZoom && City.fitZoom()) || .9); // phone: zoom out until the whole city is visible
  const Z = z => clamp(z, zMin(), 4);
  function onWheel(e) { if (!G || e.target.id !== "city") return; e.preventDefault(); zoom = Z(zoom * (e.deltaY > 0 ? .88 : 1.12)); }
  const pts = new Map(); let pinch = null; // two-finger pinch to zoom on phone and trackpad touch
  addEventListener("pointerdown", e => { if (!G || e.target.id !== "city") return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, z: zoom, m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], f: follow ? [player.x, player.y] : focus.slice() }; try { pinch.fs = City.project(pinch.f[0], pinch.f[1]); pinch.sc = (City.project(1, 0)[0] - City.project(0, 0)[0]) / .866; } catch (er) {} down = null; } });
  addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoom = Z(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d);
    // the city follows the middle of the two fingers smoothly (no jumps)
    // Lana 12-18: zoom around the point between the fingers, so the city never jumps aside
    if (pinch.fs && pinch.sc) { const k = zoom / pinch.z, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, fs = pinch.fs;
      const dx = -((pinch.m[0] - fs[0]) * k - (mx - fs[0])), dy = -((pinch.m[1] - fs[1]) * k - (my - fs[1])), sc = pinch.sc * k;
      const p = -dx / (sc * .866), q = -dy / (sc * .5); focus = [pinch.f[0] + (p + q) / 2, pinch.f[1] + (q - p) / 2]; follow = false; } } });
  const unp = e => { const was = pts.size >= 2; pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (was) down = null; }; addEventListener("pointerup", unp); addEventListener("pointercancel", unp);
  const KEYDIR = { ArrowUp: [-1, -1], ArrowDown: [1, 1], ArrowLeft: [-1, 1], ArrowRight: [1, -1], w: [-1, -1], s: [1, 1], a: [-1, 1], d: [1, -1], W: [-1, -1], S: [1, 1], A: [-1, 1], D: [1, -1], "ц": [-1, -1], "і": [1, 1], "ф": [-1, 1], "в": [1, -1] };
  function nearest() { let best = null, bd = 3.2; for (const m of (G && G.markers) || []) { const x = m.follow ? (m.follow.cx ?? m.x) : (m.wx ?? m.x), y = m.follow ? (m.follow.cy ?? m.y) : (m.wy ?? m.y), d = Math.hypot(x - player.x, y - player.y); if (d < bd) { bd = d; best = m; } } return best; }
  function onKeyUp(e) { keys.delete(e.key); }
  function onKey(e) { if (!G) return; const inPanel = panel?.classList.contains("on") || house?.classList.contains("on"); if (e.target.closest && e.target.closest("input,textarea")) return;
    if (e.key === "Escape" && inPanel) { closePanel(); return; } if (inPanel) return;
    if (KEYDIR[e.key]) { e.preventDefault(); keys.add(e.key); return; }
    if (e.key === " ") { e.preventDefault(); if (jumpT < 0) { jumpT = 0; A.L?.ping?.(); } return; }
    if (e.key === "Enter" || e.key === "e" || e.key === "у") { e.preventDefault(); const m = nearest(); if (m) openQuest(m); else { const any = (G.markers || []).filter(q => q.glow)[0]; if (any) { walkTo(any.wx ?? any.x, any.wy ?? any.y, () => openQuest(any)); toast("Йду до наступного етапу"); } } return; }
    if (true) return; const k = e.key; const step = { ArrowUp: [-1, -1], ArrowDown: [1, 1], ArrowLeft: [-1, 1], ArrowRight: [1, -1], w: [-1, -1], s: [1, 1], a: [-1, 1], d: [1, -1] }[k];
    if (step) { e.preventDefault(); const nx = player.x + step[0] * 1.2, ny = player.y + step[1] * 1.2, c = cell(nx, ny); if (walk[c[0] * GN + c[1]]) walkTo(nx, ny); }
    if (k === "+" || k === "=") zoom = Z(zoom * 1.15); if (k === "-") zoom = Z(zoom / 1.15); }

  /* ---------- quest panel ---------- */
  let side = null, house = null, houseOpen = false;
  function closePanel() { if (houseOpen) { houseOpen = false; hud.classList.remove("in-house"); house.classList.add("closing"); setTimeout(() => { house.classList.remove("on", "open", "closing"); }, 450); panel = side; zoom = Math.min(zoom, 2.6); }
    if (side) side.classList.remove("on"); }
  const ACT_SCENE = { review: "shop", wordquiz: "shop", verbs: "library", courses: "library", cards: "gallery", weak: "sport", chat: "cafe", listen: "radio", speak: "stage", songs: "music" };
  const ROOMS = { unit: ["Клас", "#f5e6d3"], review: ["Крамниця", "#e6f4e1"], wordquiz: ["Крамниця", "#e6f4e1"], verbs: ["Бібліотека", "#ece4f7"], cards: ["Галерея", "#fdeaf2"], weak: ["Спортзал", "#e2eef8"], chat: ["Кав'ярня", "#f8e7d6"], listen: ["Радіо", "#e4e9f6"], speak: ["Сцена", "#f6e3ea"], songs: ["Музика", "#efe3f8"], courses: ["Бібліотека", "#ece4f7"] };
  /* every place has its own room: library shelves, music class with a piano, café counter, radio studio… (CSS + emoji art) */
  const rep2 = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  function decor(sc) {
    const D = {
      school: `<div class="dc dc-abc">${"ABCDEFGHIJ".split("").map(c => `<i>${c}</i>`).join("")}</div><div class="dc dc-globe">🌍</div><div class="dc dc-desks">${rep2(3, () => "<i></i>")}</div><div class="dc dc-clock">🕰️</div>`,
      library: `<div class="dc dc-books"><div>${rep2(4, () => `<p>${rep2(14, () => "<i></i>")}</p>`)}</div></div><div class="dc dc-ladder"></div><div class="dc dc-rlamp"><i></i></div><div class="dc dc-read">📖</div><div class="dc dc-sign">LIBRARY</div><div class="dc dc-pile">📚</div>`,
      music: `<div class="dc dc-acoustic"></div><div class="dc dc-piano"><div class="k"></div></div><div class="dc dc-guitar">🎸</div><div class="dc dc-violin">🎻</div><div class="dc dc-drum">🥁</div><div class="dc dc-stand"><b>♪ ♫ ♪</b></div><div class="dc dc-notes"><i>♪</i><i>♫</i><i>♬</i></div><div class="dc dc-sign">MUSIC CLASS</div>`,
      cafe: `<div class="dc dc-tiles"></div><div class="dc dc-menu"><b>MENU</b><span>coffee · tea · cake</span><span>latte · juice</span></div><div class="dc dc-counter"><i>☕</i><i>🥐</i><i>🍰</i><i>🧁</i></div><div class="dc dc-machine"></div><div class="dc dc-pend">${rep2(3, () => "<i></i>")}</div><div class="dc dc-table"><i>☕</i></div>`,
      travel: `<div class="dc dc-map"><i>📍</i><i>📍</i><i>📍</i></div><div class="dc dc-board2"><b>DEPARTURES</b><span>LONDON 10:20</span><span>NEW YORK 12:45</span><span>PARIS 15:05</span></div><div class="dc dc-globe">🌍</div><div class="dc dc-bag">🧳</div><div class="dc dc-post">🗼🗽🏖️</div>`,
      home: `<div class="dc dc-paper"></div><div class="dc dc-frames"><i>🖼️</i><i>👨‍👩‍👧</i></div><div class="dc dc-fire"><i></i></div><div class="dc dc-sofa"></div><div class="dc dc-rug"></div><div class="dc dc-cat">🐈</div><div class="dc dc-flamp"><i></i></div>`,
      office: `<div class="dc dc-wb"><b>Q4 ↗</b><i></i></div><div class="dc dc-pcs">${rep2(2, () => `<div><i></i></div>`)}</div><div class="dc dc-cooler"></div><div class="dc dc-plant2">🪴</div><div class="dc dc-sign">OFFICE</div>`,
      sport: `<div class="dc dc-bars"></div><div class="dc dc-score"><b>HOME 3 : 2 GUEST</b></div><div class="dc dc-mat"></div><div class="dc dc-gear"><i>🏋️</i><i>⚽</i><i>🏀</i><i>🎾</i></div><div class="dc dc-sign">GYM</div>`,
      art: `<div class="dc dc-splash"></div><div class="dc dc-easel"><div></div></div><div class="dc dc-easel e2"><div></div></div><div class="dc dc-frames2">${rep2(3, () => "<i></i>")}</div><div class="dc dc-palette">🎨</div><div class="dc dc-sign">ART STUDIO</div>`,
      eco: `<div class="dc dc-green"></div><div class="dc dc-plants"><i>🪴</i><i>🌻</i><i>🌵</i><i>🌿</i></div><div class="dc dc-fly"><i>🦋</i><i>🐝</i></div><div class="dc dc-sign">ECO LAB</div>`,
      radio: `<div class="dc dc-foam"></div><div class="dc dc-onair">ON AIR</div><div class="dc dc-mic">🎙️</div><div class="dc dc-mixer">${rep2(8, () => "<i></i>")}</div><div class="dc dc-wave">${rep2(16, () => "<i></i>")}</div>`,
      stage: `<div class="dc dc-curtain l"></div><div class="dc dc-curtain r"></div><div class="dc dc-spot"></div><div class="dc dc-stagefloor"></div><div class="dc dc-micstand">🎤</div><div class="dc dc-sign">STAGE</div>`,
      shop: `<div class="dc dc-shelves">${rep2(3, () => `<p>${rep2(7, () => "<i></i>")}</p>`)}</div><div class="dc dc-till">🧾</div><div class="dc dc-basket">🧺</div><div class="dc dc-sign">WORD SHOP</div>`,
      gallery: `<div class="dc dc-frames2 big">${rep2(3, () => "<i></i>")}</div><div class="dc dc-bench"></div><div class="dc dc-sign">GALLERY</div>`
    };
    return D[sc] || D.school;
  }
  // every stage building is a themed place picked from its topic: school, music school, café, travel agency…
  const THEMES = [
    [/music|song|sing|concert|instrument|радіо/i, "🎵 Музична школа", "#efe3f8", "🎸🎹🎻🎤🎧🎶🥁🎷", "music"],
    [/food|eat|cook|restaurant|kitchen|meal|drink|cafe|café|recipe|shop|shopping|buy|money|price/i, "☕ Кафе-крамниця", "#f8e7d6", "☕🥐🍰🍎🧀🥗🍕🍫🛒", "cafe"],
    [/travel|holiday|trip|transport|city|town|direction|hotel|airport|weather|country/i, "✈️ Бюро подорожей", "#e2eef8", "🗺️✈️🧳🏖️🚆🧭🏔️📸🌍", "travel"],
    [/family|home|house|room|friend|people|describ|appearance|person|daily|routine|time|day/i, "🏠 Затишний дім", "#fdf0e0", "🛋️🖼️🪴🕰️📚🧸🫖🕯️🐈", "home"],
    [/work|job|office|career|business|email|meeting|interview/i, "💼 Офіс", "#e8eef4", "💼💻📊🖇️📅☎️🗂️✉️🖊️", "office"],
    [/health|body|sport|doctor|feel|ill|fitness/i, "🏥 Спорт і здоров'я", "#e4f4ec", "⚽🏃🍏🩺💪🚴🧘🏊💊", "sport"],
    [/art|draw|paint|film|movie|book|story|read|web|internet|tech|computer|phone|digital|media/i, "🎨 Студія мистецтв", "#fdeaf2", "🎨🖌️🖼️🎬📷💻📱✏️📖", "art"],
    [/nature|animal|environment|planet|climate|garden/i, "🌿 Еко-центр", "#e6f4e1", "🌿🌻🐝🦋🌍🌳🐦♻️🍃", "eco"],
    [/./, "🏫 Школа англійської", "#f5e6d3", "📘✏️📐🍎🌍📝🔤🧮📚", "school"]];
  const themeOf = u => { const s = `${u.title || ""} ${u.kind || ""}`; return THEMES.find(t => t[0].test(s)); };
  function enterHouse(m, then) {
    const b = m.b, col = `rgb(${b.col.join(",")})`, roof = `rgb(${b.roofC.join(",")})`, night = City.info().night, festive = City.info().festive, kind = m.kind === "unit" ? "unit" : m.act;
    const sp = City.project((b.x0 + b.x1) / 2, b.y1, 1); follow = false; focus = [m.wx ?? m.x, m.wy ?? m.y]; zoom = 3.6;
    const th = m.kind === "unit" ? themeOf(nextUnit(m)) : null, scene = th ? th[4] : (ACT_SCENE[m.act] || "school"), sign = m.kind === "unit" ? `${th[1]} · ${m.lvl} · ${m.n}` : (m.label || ""), title = m.kind === "unit" ? `${nextUnit(m).n}. ${nextUnit(m).kind}: ${nextUnit(m).title}` : (m.sub || "");
    house.style.setProperty("--wall", col); house.style.setProperty("--roof", roof); house.style.setProperty("--ox", sp[0] + "px"); house.style.setProperty("--oy", sp[1] + "px");
    house.innerHTML = `<div class="gh-scene ${night ? "night" : ""}">
      <div class="gh-room sc-${scene}" data-kind="${esc(kind)}"${th ? ` style="--room:${th[2]}"` : ""}>${decor(scene)}
        <div class="gh-win"><i></i><i></i>${festive ? "<b>★</b>" : ""}</div>${festive ? `<div class="gh-garland">${"<i></i>".repeat(18)}</div>` : ""}
        <div class="gh-lamp"><i></i></div><div class="gh-board"><span>${esc(sign)}</span><b>${esc(title)}</b></div>
        <div class="gh-shelf ${th ? "emo" : ""}">${th ? [...th[3]].filter(c => c.trim() && c !== "\ufe0f").slice(0, 9).map(e => `<span>${e}</span>`).join("") : "<i></i>".repeat(9)}</div>${festive ? `<div class="gh-tree"><i></i><i></i><i></i><b>★</b></div>` : `<div class="gh-plant"><i></i></div>`}
        <div class="gh-floor"></div><div class="gh-desk"></div>
        <div class="gh-npc" style="--c:${esc(m.color || "#f472b6")}"><div class="h"></div><div class="b"></div></div>
        <div class="gh-me"><div class="h"></div><div class="b"></div></div>
      </div>
      <div class="gh-door l"><i></i></div><div class="gh-door r"><i></i></div><div class="gh-arch"><span>${esc(sign)}</span></div>
      <div class="gh-content gq" id="ghBox"></div>
    </div>`;
    house.classList.remove("open", "closing"); house.classList.add("on"); hud.classList.add("in-house"); houseOpen = true; panel = $("#ghBox", house); if (side) side.classList.remove("on");
    requestAnimationFrame(() => setTimeout(() => house.classList.add("open"), 260));
    setTimeout(() => { if (houseOpen) { then(); panel.classList.add("on"); } }, 900);
    try { A.L?.door?.(); } catch (e) {}
  }
  function npcHead(name, en, uk, col) { return `<div class="gq-npc"><div class="gq-ava" style="background:${col}">${esc(name[0])}</div><div><div class="gq-name">${esc(name)}</div><div class="gq-say sent" data-s="${esc(en)}">${esc(en)}</div><button class="gq-tr" type="button">Переклад</button><div class="gq-uk" hidden>${esc(uk)}</div></div></div>`; }
  function showPanel(html) { panel.innerHTML = `<button class="gq-x" aria-label="Закрити">✕</button>` + html; panel.classList.add("on");
    panel.querySelector(".gq-x").onclick = closePanel; const tr = panel.querySelector(".gq-tr"); if (tr) tr.onclick = () => { const u = panel.querySelector(".gq-uk"); u.hidden = !u.hidden; };
    const say = panel.querySelector(".gq-say"); if (say && A.speak) say.onclick = e => { if (!e.target.closest(".w")) A.speak(say.dataset.s); }; }

  /* QA 12-29: greet by the profile name (same rule as lesson.js), neutral when there is none; never a hard-coded «Lana» */
  const myNm = () => { try { return String((A.S.profile && A.S.profile.name) || "").trim(); } catch (e) { return ""; } };
  const nmEn = () => { const n = myNm(); return n ? ", " + n : ""; }, nmUk = () => { const n = myNm(); return !n ? "" : /^(lana|лана)$/i.test(n) ? ", Лано" : ", " + n; };
  const GREET_ = () => ({ A1: [`Hello${nmEn()}! Come in, please. Ready for a little practice?`, `Привіт${nmUk()}! Заходь, будь ласка. Готова трохи потренуватися?`],
    A2: [`Hi${nmEn()}! I've got a task for you. It won't take long!`, `Привіт${nmUk()}! У мене є для тебе завдання. Це недовго!`],
    B1: [myNm() ? `${myNm()}! I've been waiting for you. Could you help me with something?` : "I've been waiting for you! Could you help me with something?", myNm() ? `${nmUk().slice(2)}! Я на тебе чекав. Допоможеш мені з дечим?` : "Я на тебе чекав! Допоможеш мені з дечим?"],
    B2: ["If you help me with this, I'll give you a reward!", "Якщо допоможеш мені з цим, я дам тобі нагороду!"],
    C1: ["Rarely do I meet someone so keen on English. Shall we begin?", "Нечасто я зустрічаю когось, хто так любить англійську. Почнемо?"],
    C2: ["Were you to master this, you'd be practically fluent. Care to try?", "Якби ти це опанувала, ти б говорила майже вільно. Спробуєш?"] });
  const NAMES = ["Mrs Brown", "Mr Green", "Olivia", "Jack", "Grace", "Henry", "Chloe", "Oscar", "Ruby", "Leo", "Ivy", "Noah"];

  function openQuest(m) {
    if (m.kind === "unit" && !qOpen(m)) { const cur = quests.filter(q => q.kind === "unit" && q.lvl === m.lvl && qOpen(q) && !qDone(q)).sort((a, b) => a.n - b.n)[0], g = st(), price = UNLOCK_PRICE, can = g.coins >= price;
      showPanel(`<div class="gq-name">🔒 Етап ${m.n} поки закритий</div><p class="gq-p">Є два способи його відкрити:</p>
        <div class="lk-way"><b>1. Пройти етапи по черзі</b><small>${cur ? `Зараз відкритий етап <b>${cur.n}</b>. Коли всі його завдання матимуть хоча б 1 ★, відкриється наступний номер.` : "Пройди попередні етапи цього рівня."}</small>${cur ? `<button class="btn accent" id="gCur">Йти на етап ${cur.n}</button>` : ""}</div>
        <div class="lk-way"><b>2. Відкрити одразу за монети</b><small>Коштує ${price} 🪙, у тебе ${g.coins} 🪙. Монети даються за кожне виконане завдання.</small><button class="btn ${can ? "accent" : "ghost"}" id="gBuy" ${can ? "" : "disabled"}>${can ? `Відкрити за ${price} 🪙` : `Бракує ${price - g.coins} 🪙`}</button></div>
        <div class="gq-row"><button class="btn ghost" id="gNo">Закрити</button></div>`);
      if (cur) $("#gCur", panel).onclick = () => { closePanel(); openQuest(cur); };
      $("#gBuy", panel).onclick = () => { if (!can) return; g.coins -= price; g.unl = g.unl || {}; g.unl[m.units[0].id] = 1; persist(); hudStats(); for (const k in trails) delete trails[k]; toast(`Етап ${m.n} відкрито! −${price} 🪙`); openQuest(m); };
      $("#gNo", panel).onclick = closePanel; return; }
    // Lana 12-17 evening: house cards with tasks stay only for «?» residents; a lesson stage opens its house on the lessons street
    if (m.kind === "unit" && A.LESSON && A.LESSON.focus) { const t = nextUnit(m); return A.LESSON.focus(m.lvl, t && t.unit && t.unit.id, t && t.id); }
    if (m.kind === "unit") return enterHouse(m, () => unitQuest(m));
    if (m.kind === "link" && m.act !== "wordquiz") return enterHouse(m, () => openLink(m));
    if (m.kind === "link") return enterHouse(m, () => openLink(m));
    return openStreet(m);
  }
  function openLink(m) {
    { const go2 = { review: "review", wordquiz: null, verbs: "verbs", cards: "cards", weak: "weak", chat: "chat", listen: "listen", speak: "speak", songs: "songs", courses: "courses" }[m.act];
      if ((m.act === "courses" || m.act === "listen") && A.READ) { const rd = m.act === "courses";
        showPanel(npcHead(rd ? "Librarian Rosa" : "DJ Max", rd ? "Welcome to the library! Choose a text, read it and answer the questions." : "Welcome to the radio studio! Listen to a text and answer the questions.", rd ? "Ласкаво просимо до бібліотеки! Обери текст, прочитай і дай відповіді." : "Ласкаво просимо на радіо! Послухай текст і дай відповіді.", rd ? "#a78bfa" : "#5eead4") + `<div id="rdCity"></div><div class="gq-row"><button class="btn ghost" id="gGo">${rd ? "Курси й ресурси" : "Розділ «Аудіювання»"}</button></div>`);
        A.READ.list($("#rdCity", panel), rd ? "read" : "listen", { city: true }); $("#gGo", panel).onclick = () => leaveTo(go2); return; }
      if (m.act === "wordquiz") return wordQuiz({ name: "Shopkeeper Kate", en: "Welcome to the word shop! Let's see how many words you know.", uk: "Ласкаво просимо до крамниці слів! Подивімося, скільки слів ти знаєш.", col: LCOL.words });
      showPanel(npcHead(m.label, "Come in! Everything is ready for you.", "Заходь! Усе готово для тебе.", m.color) + `<p class="gq-p">${esc(m.sub)}. Відкриється звичайний розділ платформи, а кнопка «Назад у місто» поверне тебе сюди.</p><div class="gq-row"><button class="btn accent" id="gGo">Зайти</button><button class="btn ghost" id="gNo">Пізніше</button></div>`);
      $("#gGo", panel).onclick = () => leaveTo(go2); $("#gNo", panel).onclick = closePanel; return; }
  }
  function openStreet(m) {
    if (m.kind === "npc") { const [name, en, uk, type] = JOBTXT[m.j.k], col = "#fde68a";
      if (helpedToday(name) && !m.again) { showPanel(npcHead(name, "Thank you! You've already helped me today. Come back tomorrow for a new task!", "Дякую! Ти вже допомогла мені сьогодні. Приходь завтра по нове завдання!", "#4ade80") + `<div class="gq-done">✓ Завдання від цього жителя на сьогодні виконано. Значок «?» над ним став зеленою галочкою ✓, а завтра знову з'явиться «?» з новим завданням.</div><div class="gq-row"><button class="btn accent" id="gNo">Далі по місту</button><button class="btn ghost" id="gAg">Пройти ще раз</button></div>`);
        $("#gNo", panel).onclick = closePanel; $("#gAg", panel).onclick = () => openStreet(Object.assign({}, m, { again: true })); return; }
      if (type === "words" || type === "weakquiz") return wordQuiz({ name, en, uk, col, weak: type === "weakquiz" });
      if (type === "comp") return compQuiz({ name, en, uk, col });
      if (type === "compgap") return compGap({ name, en, uk, col });
      if (type === "mixed") return mixedQuiz({ name, en, uk, col });
      const to = { chat: "chat", songs: "songs", today: "today" }[type];
      showPanel(npcHead(name, en, uk, col) + `<div class="gq-row"><button class="btn accent" id="gGo">Так, ходімо!</button><button class="btn ghost" id="gNo">Не зараз</button></div>`); $("#gGo", panel).onclick = () => { markHelped(name); leaveTo(to); }; $("#gNo", panel).onclick = closePanel; return; }
    if (m.kind === "park") { const T = A.PARK.theme();
      showPanel(npcHead("Park keeper Holly", "Welcome to the park! We have holiday games today. Choose one!", "Ласкаво просимо в парк! Сьогодні у нас святкові ігри. Обирай!", "#f59e0b")
        + `<div class="gq-tag">${T.emo} ${esc(T.name)} · ігри змінюються зі святами й порами року</div><div class="pk-list">${A.PARK.games().map(g => `<button class="pk-li" data-k="${g.k}"><i>${g.icon}</i><span><b>${esc(g.title)}</b><small>${esc(g.sub)}</small></span></button>`).join("")}</div>`);
      panel.querySelectorAll(".pk-li").forEach(b => b.onclick = () => { closePanel(); A.PARK.play(b.dataset.k); }); return; }
    if (m.kind === "hero") { const h = A.City.info().hero; if (h && HERO_T[h.id]) heroPanel(h); return; }
    if (m.kind === "nick") { const g = st(), d = A.today(); const got = g.gifts[d];
      const w = pick(allWords()); showPanel(npcHead("St Nicholas", got ? "I've already left a gift for you today. See you tomorrow!" : `Happy St Nicholas Day${nmEn()}! You've been learning so well. Here is a gift for you!`, got ? "Я вже залишив тобі подарунок сьогодні. До завтра!" : `Щасливого Миколая${nmUk()}! Ти так гарно вчишся. Ось тобі подарунок!`, "#ef4444")
        + (got ? "" : `<div class="gq-gift">🎁 +25 🪙<br><span>Слово дня: <b>${esc(w[0])}</b> — ${esc(w[1])}</span></div>`) + `<div class="gq-row"><button class="btn accent" id="gNo">Thank you!</button></div>`);
      if (!got) { g.gifts[d] = 1; addCoins(10); } $("#gNo", panel).onclick = closePanel; }
  }
  function leaveTo(view) { try { sessionStorage.setItem("lana-fromcity", "1"); } catch (e) {} closePanel(); go(view); }

  function unitQuest(q) {
    const u = nextUnit(q), lvl = q.lvl, name = NAMES[q.b.id % NAMES.length], [en, uk] = (GREET_()[lvl] || GREET_().A2);
    const list = q.units.map(x => { const ok = taskOpen(x), dn = unitStars(x) >= 1; return `<button class="gq-unit ${x === u ? "cur" : ""} ${ok ? "" : "lock"} ${dn ? "done" : ""}" data-u="${esc(x.id)}"><i class="gq-n" style="background:${dn ? MAINC : ok ? LCOL[lvl] : "#4b5563"};color:${dn ? MAINI : ok ? (LINK[lvl] || "#fff") : "#d1d5db"}">${dn ? "✓ " + x.n : x.n}</i><span><small>${esc(x.kind)}</small>${esc(x.title)}</span><b>${ok ? "★".repeat(unitStars(x)) + "☆".repeat(3 - unitStars(x)) : "🔒"}</b></button>`; }).join("");
    showPanel(npcHead(name, en, uk, LCOL[lvl]) + `<div class="gq-tag">${esc(lvl)} · етап ${q.n} · завдання ${q.units[0].n}–${q.units[q.units.length - 1].n} з ${(TASKS[lvl] || []).length}</div><div class="gq-units">${list}</div>
      <div class="gq-row"><button class="btn accent" id="gPlay">Почати завдання ${u.n}</button><button class="btn ghost" id="gLesson">💡 Урок цієї теми</button></div>`);
    wantTask = null; setTimeout(() => panel.querySelector(".gq-unit.cur")?.scrollIntoView({ block: "nearest" }), 50);
    let cur = u; panel.querySelectorAll(".gq-unit").forEach(b => b.onclick = () => { const t = q.units.find(x => x.id === b.dataset.u); if (!taskOpen(t)) { toast(`Завдання ${t.n} відкриється, коли пройдеш ${t.n - 1}`); return; } panel.querySelectorAll(".gq-unit").forEach(x => x.classList.remove("cur")); b.classList.add("cur"); cur = q.units.find(x => x.id === b.dataset.u); $("#gPlay", panel).textContent = `Почати завдання ${cur.n}`; $("#gLesson", panel).style.display = cur.unit ? "" : "none"; });
    $("#gLesson", panel).style.display = cur.unit ? "" : "none";
    $("#gPlay", panel).onclick = () => runQuiz(cur.items(), (r, n) => finishUnit(q, cur, r, n), { name, col: LCOL[lvl], title: `${cur.n}. ${cur.kind}: ${cur.title}`, unit: cur.unit });
    $("#gLesson", panel).onclick = () => cur.unit && leaveTo("u-" + cur.unit.id);
  }
  function unitItems(u) { const items = [...(u.test || []).map(t => ({ q: t[0], o: t[1], a: t[2] }))]; for (const x of u.ex || []) if (x.t === "choice") for (const [q, o, a] of x.items) if (q) items.push({ q, o, a }); return shuffle(items).slice(0, 5); }
  function finishUnit(q, u, r, n) {
    const stars = r === n ? 3 : r >= n - 1 ? 2 : r >= Math.ceil(n * .6) ? 1 : 0, g = st(), was = g.stars[u.id] || 0;
    if (stars > was) g.stars[u.id] = stars; const S = A.S; /* Lana 12-22 «рахує те що ми не проходили»: a grammar task no longer marks the whole topic lesson as passed (only the lesson itself does) */
    for (const k in trails) delete trails[k]; if (stars && !was) { const qs = quests.filter(o => o.kind === "unit" && o.lvl === q.lvl); if (qs.every(qDone)) { g.coins += 100; setTimeout(() => toast(`Рівень ${q.lvl} пройдено! +100 🪙`), 600); } }
    bump("test"); const earn = r * 1 + (stars > was ? (stars - was) * 4 : 0); g.coins += earn;
    const AN = A.ANALYSIS, SK = { voc: "vocab", voc2: "vocab", rev: "vocab", match: "vocab", gram: "grammar", gap: "grammar", ord: "write" }; if (/^d-/.test(u.key || "")) Object.assign(SK, { [u.key]: /tr|mean/.test(u.key) ? "read" : /ord/.test(u.key) ? "write" : "grammar" }); let tip = "";
    if (AN) { AN.skill(SK[u.key] || "vocab", r, n); if (u.unit && (u.key === "gram" || r / n < .7)) AN.gramLearned(u.unit.id, Math.round(r / n * 100)); tip = AN.tipAfter(SK[u.key] || "vocab", r, n, u.unit && u.unit.id); }
    persist(); hudStats(); A.refreshChrome?.();
    return { earn, tip, stars, msg: stars ? (stars === 3 ? "Ідеально!" : stars === 2 ? "Добре! Ще трохи до 3★." : "Пройдено. Варто потренуватися.") : "Не страшно! Спробуй ще раз." , retry: () => runQuiz(u.items(), (a, b) => finishUnit(q, u, a, b), { name: NAMES[q.b.id % NAMES.length], col: LCOL[q.lvl], title: `${u.n}. ${u.kind}: ${u.title}`, unit: u.unit }), lesson: u.unit ? "u-" + u.unit.id : null, next: (() => { const nt = stars ? (TASKS[u.lvl] || [])[u.n] : null; if (!nt) return null; const nq = quests.find(o => o.kind === "unit" && o.units.includes(nt)); return { n: nt.n, go: () => { if (nq === q) { wantTask = nt.id; unitQuest(q); } else { closePanel(); toast(`Завдання ${nt.n} відкрито в етапі ${nq.n}: світиться на мапі`); } } }; })() };
  }

  /* side quests from city people: count them, explain what happened, show the next step */
  const nextStage = () => ((G && G.markers) || []).find(q => q.glow && q.kind === "unit") || quests.filter(q => q.kind === "unit" && qOpen(q) && !qDone(q)).sort((a, b) => (a.lvl > b.lvl ? 1 : a.lvl < b.lvl ? -1 : a.n - b.n))[0];
  const helpedToday = name => { const g = st(); return !!(g.helped && g.helped.d === A.today() && g.helped.who && g.helped.who[name]); };
  const helpedScore = name => { const g = st(), h = g.helped; return h && h.d === A.today() && h.sc && h.sc[name] ? h.sc[name] : null; };
  const scoreHelped = (name, right, n) => { if (!n) return; const g = st(), h = g.helped; if (!h) return; h.sc = h.sc || {}; const old = h.sc[name]; if (!old || right / n >= old[0] / old[1]) h.sc[name] = [right, n]; };
  const markHelped = name => { const g = st(), d = A.today(); g.helped = g.helped || {}; if (g.helped.d !== d) g.helped = { d, n: 0, who: {} }; if (!g.helped.who[name]) { g.helped.who[name] = 1; g.helped.n++; } persist(); };
  const heroKey = h => h.week + "-" + h.id, heroProg = h => { const g = st(); g.heroes = g.heroes || {}; return g.heroes[heroKey(h)] || (g.heroes[heroKey(h)] = {}); };
  const fmtD = d => d.toLocaleDateString("uk-UA", { day: "numeric", month: "long" });
  function heroPanel(h) { const T = HERO_T[h.id], p = heroProg(h), col = "#" + h.coat.map(v => v.toString(16).padStart(2, "0")).join("");
    const TS = [[1, "📝 Слова героя", "Обери англійське слово · 5 питань"], [2, "🧩 Речення", "Встав правильне слово · 5 речень"], [3, "💬 Що це означає?", "Послухай слово й обери переклад · 5 питань"]], k = TS.filter(([i]) => p[i] != null).length;
    showPanel(npcHead(h.name, T.say[0], T.say[1], col) + `<div class="gq-tag">${h.emo} Герой тижня · до ${fmtD(h.to)} · виконано ${k}/3${k === 3 ? " · ти подружилась з героєм! 🏅" : ""}</div>
      <div class="gq-units">${TS.map(([i, t, d]) => `<button class="gq-unit ${p[i] != null ? "done" : ""}" data-h="${i}"><i class="gq-n" style="background:${p[i] != null ? "#4ade80" : "#fde047"};color:#1b1530">${p[i] != null ? "✓" : i}</i><span><small>${esc(d)}</small>${esc(t)}</span><b>${p[i] != null ? p[i] + "/5" : ""}</b></button>`).join("")}</div>
      <p class="gq-p">За кожну правильну відповідь +2 🪙, за всі три завдання ще +30 🪙. Наступного понеділка прийде новий герой з новими завданнями.</p>`);
    panel.querySelectorAll("[data-h]").forEach(b => b.onclick = () => heroTask(h, +b.dataset.h, col)); }
  function heroTask(h, i, col) { const T = HERO_T[h.id], W = T.words;
    const items = i === 1 ? shuffle(W.slice()).slice(0, 5).map(([en, uk]) => ({ q: `«${uk}» англійською:`, o: [en, ...(window.lookAlike ? window.lookAlike(en, W.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[0]) : shuffle(W.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[0])], a: 0, say: en }))
      : i === 2 ? T.sents.map(([q, o, a]) => ({ q, o, a, say: q.replace("___", o[a]) }))
      : shuffle(W.slice()).slice(0, 5).map(([en, uk]) => ({ q: `Що означає «${en}»?`, o: [uk, ...(window.lookAlike ? window.lookAlike(uk, W.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[1]) : shuffle(W.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[1])], a: 0, say: en }));
    if (i === 3 && A.speak) setTimeout(() => A.speak(items[0].say), 400);
    runQuiz(items, (r, n) => { try { A.learned(); } catch (e) {} const p = heroProg(h), first = p[i] == null; p[i] = Math.max(p[i] || 0, r); const all = [1, 2, 3].every(k => p[k] != null); let earn = r * 2; if (first && all) earn += 30; addCoins(earn); markHelped(h.name); persist();
      return Object.assign(sideDone(h.name, r, n, earn), { msg: all ? (first ? `Ти виконала всі три завдання героя! ${h.name} тепер твій друг 🏅 (+30 🪙 бонус)` : `${h.name} радіє, що ти повернулась!`) : `${h.name} дякує! Завдання ${i} з 3 виконано ✓` }); }, { name: h.name, col, title: `${h.emo} ${h.name} · завдання ${i}/3` }); }
  function sideDone(name, right, n, coins) { try { A.learned(); } catch (e) {}
    const g = st(), d = A.today(); g.helped = g.helped || {}; if (g.helped.d !== d) g.helped = { d, n: 0, who: {} }; if (!g.helped.who[name]) { g.helped.who[name] = 1; g.helped.n++; } scoreHelped(name, right, n); persist();
    const nx = nextStage();
    return { earn: coins, side: true, helped: g.helped.n, nextStage: nx,
      msg: right === n ? `${name} дуже вдячний! Усе правильно.` : TIER(right, n) >= 2 ? `${name} дякує! Добре вийшло.` : TIER(right, n) === 1 ? `${name} дякує, але варто ще потренуватися. Спробуй ще раз.` : `Не страшно! ${name} зачекає, спробуй ще раз.` };
  }
  /* the character talks during tasks: says the chosen word, cheers every 5 answers, explains the next step */
  const buddy = (en, uk) => { try { A.BUDDY && A.BUDDY.say(en, [en, uk]); } catch (e) {} };
  let streak5 = 0;

  /* generic multiple-choice runner */
  function runQuiz(items, done, o) {
    if (!items.length) { toast("Тут поки немає питань"); return; }
    let i = 0, right = 0; const res = [];
    const draw = () => {
      if (i < items.length && items[i].nw && !items[i]._c && items[i].say && !seenW(items[i].say)) { items[i]._c = 1; return wordCard(items[i], draw); }
      if (i >= items.length) { const out = done(right, items.length) || {}; const s = out.stars;
        // Lana 12-18: a poor score always offers «Ще раз» (same task again) and never jumps on by itself
        const low = right < items.length * .7; if (low && !out.retry) out.retry = () => { i = 0; right = 0; res.length = 0; streak5 = 0; delete panel.dataset.lock; draw(); }; if (low) out.lowScore = 1;
        showPanel(`<div class="gq-result gq-talk tier-${TIER(right, items.length, s)}">${s != null ? starRow(s) : `<div class="gq-stars">🪙</div>`}${MOOD[TIER(right, items.length, s)] ? `<div class="gq-mood">${MOOD[TIER(right, items.length, s)]}</div>` : ""}<div class="gq-big">${right} / ${items.length}</div><p class="gq-p">${esc(out.msg || ["Не страшно, спробуй ще раз!", "Пройдено, але варто потренуватися.", "Добре!", "Чудово!"][TIER(right, items.length, s)])} +${out.earn ?? right} 🪙</p>
          ${out.side ? `<div class="gq-side"><b>Що сталося?</b><span>Це було додаткове завдання від жителя міста, не етап. Воно зараховане: ти отримала +${out.earn} 🪙 (тепер у тебе ${st().coins} 🪙). Сьогодні ти допомогла жителям: <b>${out.helped}</b>.</span><b>Що далі?</b><span>${out.nextStage ? `Твій наступний крок: етап <b>${out.nextStage.n}</b> у районі <b>${esc(out.nextStage.lvl)}</b>. Натисни кнопку нижче, і я відведу тебе туди.` : "Усі відкриті етапи пройдено! Можна допомагати жителям або пройти етапи ще раз на 3★."}</span></div>` : ""}
          ${out.tip ? `<div class="gq-tip">${out.tip}</div>` : ""}${res.some(r => !r.ok) ? `<div class="gq-miss">${res.filter(r => !r.ok).map(r => `<div>${esc(r.q)}<b>${esc(r.right)}</b></div>`).join("")}</div>` : ""}
          <div class="gq-row">${out.next ? `<button class="btn accent" id="gNx">Завдання ${out.next.n} →</button>` : ""}${out.side && out.nextStage ? `<button class="btn accent" id="gSt">Йти до етапу ${out.nextStage.n} →</button>` : ""}<button class="btn ${out.next || (out.side && out.nextStage) ? "ghost" : "accent"}" id="gOk">Далі по місту</button>${out.retry ? `<button class="btn ${out.lowScore ? "accent" : "ghost"}" id="gRe">${out.lowScore ? "↻ Спробувати ще раз" : "Ще раз"}</button>` : ""}${out.lesson ? `<button class="btn ghost" id="gLes">Урок</button>` : ""}</div></div>`);
        $("#gOk", panel).onclick = () => { clearInterval(window.__gAuto); closePanel(); };
        if (out.side && out.nextStage) $("#gSt", panel).onclick = () => { closePanel(); openQuest(out.nextStage); };
        { const r = right, n = items.length, tr = TIER(r, n, s), good = tr >= 3 ? (r === n ? [`Amazing! ${r} out of ${n}, all correct!`, "Чудово! Усе правильно!"] : [`Excellent! ${r} out of ${n}!`, `Чудово! ${r} з ${n}!`]) : tr === 2 ? [`Good job! ${r} out of ${n}. Just a few slips.`, `Добре! ${r} з ${n}. Лише кілька помилок.`] : tr === 1 ? [`${r} out of ${n}. Done, but let's practise a bit more.`, `${r} з ${n}. Пройдено, але варто ще потренуватися.`] : [`${r} out of ${n}. Don't worry, let's try again together.`, `${r} з ${n}. Не страшно, спробуймо ще раз разом.`];
          const step = out.next ? [` Let's go on to task ${out.next.n}!`, ` Далі завдання ${out.next.n}!`] : out.side && out.nextStage ? [` Now let's go to stage ${out.nextStage.n}!`, ` Тепер ходімо на етап ${out.nextStage.n}!`] : [" Let's explore the city!", " Ходімо далі містом!"];
          setTimeout(() => out.lowScore ? buddy(`${r} out of ${n}. Let's try this task once more, you can do it!`, `${r} з ${n}. Давай пройдемо це завдання ще раз, у тебе вийде!`) : buddy(good[0] + step[0], good[1] + step[1]), 350); } if (out.next && !out.lowScore) { const nb = $("#gNx", panel); nb.onclick = () => { clearInterval(window.__gAuto); out.next.go(); }; let t = 4; nb.textContent = `Завдання ${out.next.n} → (${t})`; clearInterval(window.__gAuto); window.__gAuto = setInterval(() => { if (!document.body.contains(nb)) { clearInterval(window.__gAuto); return; } t--; nb.textContent = `Завдання ${out.next.n} → (${t})`; if (t <= 0) { clearInterval(window.__gAuto); out.next.go(); } }, 1000); panel.addEventListener("pointerdown", e => { if (!e.target.closest("#gNx")) { clearInterval(window.__gAuto); nb.textContent = `Завдання ${out.next.n} →`; } }, { once: true }); } if (out.next && out.lowScore) $("#gNx", panel).onclick = () => out.next.go(); if (out.retry) $("#gRe", panel).onclick = out.retry; if (out.lesson) $("#gLes", panel).onclick = () => leaveTo(out.lesson); return; }
      const it = items[i], idx = shuffle(it.o.map((_, j) => j)), opts = idx.map(j => it.o[j]), a = idx.indexOf(it.a);
      showPanel(`<div class="gq-top"><span class="gq-who" style="color:${o.col}">${esc(o.name)}</span><span class="gq-dots">${items.map((_, k) => `<i class="${k < i ? (res[k].ok ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</span></div>
        ${o.title ? `<div class="gq-tag">${esc(o.title)}</div>` : ""}${o.unit && o.unit.grammar && o.unit.grammar.length ? `<button class="btn small ghost" data-rule="${esc(o.unit.id)}" style="margin-bottom:8px">📘 Подивитися правило</button>` : ""}<div class="gq-q">${esc(it.q)}</div><div class="gq-opts">${opts.map((t, j) => `<button class="gq-opt" data-j="${j}">${esc(t)}</button>`).join("")}</div><div class="gq-next"></div>`);
      panel.querySelector(".gq-opts").onclick = e => { const b = e.target.closest(".gq-opt"); if (!b || panel.dataset.lock) return;
        panel.querySelectorAll(".gq-opt").forEach(x => x.classList.toggle("sel", x === b));
        { const tx = b.textContent.trim(); if (/[a-z]/i.test(tx) && !/[а-яіїєґ]/i.test(tx) && A.speak) A.speak(tx, false); }
        panel.querySelector(".gq-next").innerHTML = `<button class="btn accent">Перевірити</button>`;
        panel.querySelector(".gq-next button").onclick = () => { panel.dataset.lock = 1; const j = +b.dataset.j, ok = j === a; if (ok) right++; res.push({ ok, q: it.q, right: opts[a] });
          b.classList.remove("sel"); b.classList.add(ok ? "ok" : "no"); if (!ok) panel.querySelectorAll(".gq-opt")[a].classList.add("ok"); /* Lana 12-18: no repeat of the answer here: the character only praises or cheers (companion.js) */
          if (++streak5 % 5 === 0 && i + 1 < items.length) setTimeout(() => buddy(...[["Five more done! Keep going!", "Ще п'ять готово! Продовжуй!"], ["Great rhythm! Let's continue!", "Чудовий темп! Далі!"], ["You're doing great, five in a row!", "Ти молодець, ще п'ять!"]][(streak5 / 5) % 3 | 0]), 900);
          panel.querySelector(".gq-next").innerHTML = `<span style="font-weight:600;margin-right:12px;color:${ok ? "#5eead4" : "#fda4af"}">${ok ? "Правильно ✓" : "Неправильно"}</span><button class="btn accent">${i + 1 < items.length ? "Далі →" : "Результат"}</button>`; panel.querySelector(".gq-next button").onclick = () => { delete panel.dataset.lock; i++; draw(); }; }; };
    };
    delete panel.dataset.lock; draw();
  }

  /* word pools */
  /* Lana 12-22: never quiz a word she hasn't met. Seen = shown on a card or asked in a lesson word step (S.wl, same rule as lesson.js).
     Seen words come first; if there are too few, the rest get a «Нове слово» card before their question (runQuiz). */
  const wlKey = en => String(en || "").toLowerCase().trim();
  const seenW = en => !!((A.S || {}).wl && wlKey(en) in A.S.wl);
  const markSeen = en => { const S = A.S; S.wl = S.wl || {}; const k = wlKey(en); if (!(k in S.wl)) { S.wl[k] = 0; persist(); } };
  function allWords() {
    const S = A.S, mine = Object.values(S.words || {}).filter(w => w.en && w.uk).map(w => [w.en, w.uk, w]);
    const pool = []; for (const l of C.levels.slice(0, 2)) for (const u of l.units) for (const v of u.vocab || []) { const [en, uk] = v.split("|"); if (en && uk && en.length < 24) pool.push([en, uk]); }
    const have = new Set(), all = mine.concat(pool).filter(w => { const k = wlKey(w[0]); return !have.has(k) && have.add(k); });
    const seen = all.filter(w => seenW(w[0]));
    if (seen.length >= 12) return seen;
    return seen.concat(all.filter(w => !seenW(w[0])).slice(0, Math.max(0, 12 - seen.length) + 12));
  }
  /* quiz picks: seen words first, then (only if needed) unseen ones, which get a card first */
  const pickWords = (ws, n) => { const s = shuffle(ws.filter(w => seenW(w[0]))), u = shuffle(ws.filter(w => !seenW(w[0]))); return s.concat(u).slice(0, n); };
  function wordCard(it, next) {
    markSeen(it.say);
    showPanel(`<div class="gq-top"><span class="gq-who">Нове слово</span></div><div class="gq-new"><div class="gq-nw">${esc(it.say)}</div><button class="btn small ghost" id="gNwSay">🔊 Послухати</button><div class="gq-nuk tuk">${esc(it.uk || "")}</div><p class="gq-p">Спершу подивись і послухай, потім буде питання.</p></div><div class="gq-next"><button class="btn accent" id="gNwGo">Зрозуміло, далі →</button></div>`);
    const say = () => { try { A.speak && A.speak(it.say, false); } catch (e) {} };
    $("#gNwSay", panel).onclick = say; $("#gNwGo", panel).onclick = next; setTimeout(say, 250);
  }
  function wordQuiz(o) {
    let ws = allWords(); if (o.weak) { const weak = ws.filter(w => w[2] && (w[2].weak || w[2].miss)); if (weak.length >= 4) ws = weak; }
    const picks = pickWords(ws, 5), items = picks.map(([en, uk]) => { const wrong = (window.lookAlike ? window.lookAlike(en, ws.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[0]) : shuffle(ws.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[0]); return { q: `«${uk}» англійською:`, o: [en, ...wrong], a: 0, say: en, uk, nw: 1 }; });
    showPanel(npcHead(o.name, o.en, o.uk, o.col) + `<div class="gq-row"><button class="btn accent" id="gPlay">Почати · 5 слів</button><button class="btn ghost" id="gNo">Пізніше</button></div>`);
    $("#gNo", panel).onclick = closePanel; $("#gPlay", panel).onclick = () => runQuiz(items, (r, n) => { addCoins(r * 1); return sideDone(o.name, r, n, r); }, { name: o.name, col: o.col });
  }
  // QA 12-21: residents never ask grammar she hasn't met: only topics she opened, each question through A.LESSON.testMet (its own small rule)
  const metTests = () => { const LS = A.LESSON, U = (A.S || {}).units || {}; if (!window.GRAM_MAX || !LS || !LS.testMet) return []; return C.levels.flatMap(l => l.units).filter(u => U[u.id]).flatMap(u => LS.testMet(u)).map(t => ({ q: t[0], o: t[1], a: t[2] })); };
  const compMet = () => { const LS = A.LESSON; return !!(window.GRAM_MAX && LS && LS.gmMet && ((A.S || {}).gm || {})["a2-compare"] && LS.gmMet("a2-compare")); };
  const wordItems = n => { const ws = allWords(); return pickWords(ws, n).map(([en, uk]) => ({ q: `«${uk}» англійською:`, o: [en, ...(window.lookAlike ? window.lookAlike(en, ws.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[0]) : shuffle(ws.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[0])], a: 0, say: en, uk, nw: 1 })); };
  const mixedItems = () => { const t = shuffle(metTests()).slice(0, 5); return t.length >= 5 ? t : [...t, ...wordItems(5 - t.length)]; };
  function compQuiz(o) {
    if (!compMet()) { const has = A.findUnit && A.findUnit("a2-compare"); showPanel(npcHead(o.name, "I need help with comparing things, but first learn how to compare!", "Мені треба допомогти з порівнянням, але спершу дізнайся, як порівнювати!", o.col) + `<div class="gq-tag">Comparatives · порівняння ще попереду</div><div class="gq-row">${has ? `<button class="btn accent" id="gLrn">Урок: порівняння</button>` : ""}<button class="btn ghost" id="gWq">Допомогти зі словами</button></div>`);
      const l = $("#gLrn", panel); if (l) l.onclick = () => { closePanel(); if (A.LESSON) A.LESSON.open("a2-compare"); }; $("#gWq", panel).onclick = () => wordQuiz(o); return; }
    const bank = L.COMP_CHOICE || [], items = shuffle(bank.slice()).slice(0, 5).map(([q, op, a]) => ({ q, o: op, a }));
    showPanel(npcHead(o.name, o.en, o.uk, o.col) + `<div class="gq-tag">Comparatives · порівняння</div><div class="gq-row"><button class="btn accent" id="gPlay">Допомогти · 5 речень</button><button class="btn ghost" id="gNo">Пізніше</button></div>`);
    $("#gNo", panel).onclick = closePanel; $("#gPlay", panel).onclick = () => runQuiz(items, (r, n) => { addCoins(r * 1); return sideDone(o.name, r, n, r); }, { name: o.name, col: o.col, unit: (A.findUnit && (A.findUnit("a2-compare") || {}).unit) || null, title: "Comparatives" });
  }
  function mixedQuiz(o) { const items = mixedItems();
    showPanel(npcHead(o.name, o.en, o.uk, o.col) + `<div class="gq-row"><button class="btn accent" id="gPlay">Вікторина · 5 питань</button><button class="btn ghost" id="gNo">Обійти</button></div>`);
    $("#gNo", panel).onclick = closePanel; $("#gPlay", panel).onclick = () => runQuiz(items, (r, n) => { addCoins(r * 1); return sideDone(o.name, r, n, r); }, { name: o.name, col: o.col }); }
  // Lana 12-18: «Знаю, нагадай» = the rule over the task; «Не знаю цю тему» = go to the lesson first
  function topicHelp(uid) { if (!(A.findUnit && A.findUnit(uid))) return ""; setTimeout(() => { const b = panel.querySelector("[data-learn-topic]"); if (b) b.onclick = () => leaveTo("u-" + b.dataset.learnTopic); }, 0);
    return `<div class="gq-row" style="margin:0 0 8px;gap:6px"><button class="btn small ghost" data-rule="${esc(uid)}">📘 Знаю, нагадай правило</button><button class="btn small ghost" data-learn-topic="${esc(uid)}">🤔 Не знаю цю тему</button></div>`; }
  function compGap(o) {
    const bank = shuffle((L.COMP || []).slice()).slice(0, 4); let i = 0, right = 0;
    const draw = () => {
      if (i >= bank.length) { addCoins(right * 2); const out = sideDone(o.name, right, bank.length, right * 2), nx = out.nextStage;
        showPanel(`<div class="gq-result gq-talk"><div class="gq-stars">🎨</div>${MOOD[TIER(right, bank.length)] ? `<div class="gq-mood">${MOOD[TIER(right, bank.length)]}</div>` : ""}<div class="gq-big">${right} / ${bank.length}</div><p class="gq-p">${["Не страшно, спробуй ще раз!", "Мурал трохи яскравіший, але варто потренуватися.", "Добре! Мурал став яскравішим.", "Чудово! Мурал сяє!"][TIER(right, bank.length)]} +${right * 2} 🪙</p>
          <div class="gq-side"><b>Що сталося?</b><span>Це було додаткове завдання від жителя міста, не етап. Воно зараховане: +${right * 2} 🪙 (тепер у тебе ${st().coins} 🪙). Сьогодні ти допомогла жителям: <b>${out.helped}</b>.</span><b>Що далі?</b><span>${nx ? `Твій наступний крок: етап <b>${nx.n}</b> у районі <b>${esc(nx.lvl)}</b>.` : "Усі відкриті етапи пройдено!"}</span></div>
          <div class="gq-row">${right < bank.length * .7 ? `<button class="btn accent" id="gRe">↻ Спробувати ще раз</button>` : ""}${nx ? `<button class="btn ${right < bank.length * .7 ? "ghost" : "accent"}" id="gSt">Йти до етапу ${nx.n} →</button>` : ""}<button class="btn ghost" id="gOk">Далі по місту</button></div></div>`);
        $("#gOk", panel).onclick = closePanel; if (nx) $("#gSt", panel).onclick = () => { closePanel(); openQuest(nx); }; { const re = $("#gRe", panel); if (re) re.onclick = () => { i = 0; right = 0; delete panel.dataset.lock; draw(); }; }
        setTimeout(() => buddy(`${right} out of ${bank.length}! The mural is brighter now.${nx ? ` Let's go to stage ${nx.n}!` : ""}`, `${right} з ${bank.length}! Мурал став яскравішим.${nx ? ` Ходімо на етап ${nx.n}!` : ""}`), 350); return; }
      const [s, base] = bank[i], ans = (s.match(/\{([^}]*)\}/) || [, ""])[1], shown = s.replace(/\{[^}]*\}/, "_____");
      showPanel(`<div class="gq-top"><span class="gq-who" style="color:${o.col}">${esc(o.name)}</span><span class="gq-dots">${bank.map((_, k) => `<i class="${k < i ? "ok" : k === i ? "cur" : ""}"></i>`).join("")}</span></div><div class="gq-tag">Встав порівняльну форму: ${esc(base)}</div>${topicHelp("a2-compare")}<div class="gq-q">${esc(shown)}</div>
        <form class="gq-form"><input id="gIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(base)} → ?"><button class="btn accent">Перевірити</button></form><div class="gq-next"></div>`);
      const inp = $("#gIn", panel); inp.focus();
      panel.querySelector(".gq-form").onsubmit = e => { e.preventDefault(); if (panel.dataset.lock) return; panel.dataset.lock = 1; const ok = window.ansEq ? window.ansEq(inp.value, ans) : A.norm(inp.value) === A.norm(ans); if (ok) right++; inp.classList.add(ok ? "ok" : "no"); if (A.speak) A.speak(s.replace(/\{([^}]*)\}/, "$1"), false);
        panel.querySelector(".gq-next").innerHTML = `<p class="gq-p">${ok ? "Правильно!" : "Правильно: <b>" + esc(ans) + "</b>"}</p><button class="btn accent">${i + 1 < bank.length ? "Далі →" : "Результат"}</button>`; panel.querySelector(".gq-next button").onclick = () => { delete panel.dataset.lock; i++; draw(); }; };
    };
    showPanel(npcHead(o.name, o.en, o.uk, o.col) + `<div class="gq-row"><button class="btn accent" id="gPlay">Допомогти · 4 речення</button><button class="btn ghost" id="gNo">Пізніше</button></div>`);
    $("#gNo", panel).onclick = closePanel; $("#gPlay", panel).onclick = () => { delete panel.dataset.lock; draw(); };
  }

  /* ---------- settings inside the city: all sound, city sounds, day / night ---------- */
  function setPanel() {
    const Snd = window.lailishSnd, muted = window.isMuted ? window.isMuted() : false, mode = City.getMode(), sOn = Snd && Snd.isOn();
    const seg = (k, opts, cur) => `<div class="gs-seg" data-k="${k}">${opts.map(([v, t]) => `<button data-v="${v}" class="${v === cur ? "on" : ""}">${t}</button>`).join("")}</div>`;
    showPanel(`<div class="gq-name">⚙️ Налаштування</div><div class="gs-set">
      <div class="gs-row"><b>Увесь звук</b><small>Голос персонажа, озвучка слів, місто й музика</small>${seg("mute", [["on", "🔊 Увімкнено"], ["off", "🔇 Вимкнено"]], muted ? "off" : "on")}</div>
      <div class="gs-row"><b>Звуки міста і музика</b><small>Машини, люди, ковзанка, мелодії</small>${seg("city", [["on", "🎵 Грають"], ["off", "Тиша"]], sOn ? "on" : "off")}</div>
      <div class="gs-row"><b>День / ніч</b><small>Авто = як у тебе за вікном</small>${seg("day", [["auto", "🕒 Авто"], ["day", "☀️ День"], ["night", "🌙 Ніч"]], mode)}</div>
      <button class="gs-all">Усі налаштування →</button></div>`);
    panel.querySelectorAll(".gs-seg button").forEach(b => b.onclick = () => { const k = b.parentNode.dataset.k, v = b.dataset.v;
      if (k === "mute" && window.setMuted) { window.setMuted(v === "off"); toast(v === "off" ? "Увесь звук вимкнено 🔇" : "Звук увімкнено 🔊"); }
      if (k === "city" && Snd) { if (v === "on") { if (window.isMuted && window.isMuted()) window.setMuted(false); if (!Snd.isOn()) Snd.start(); } else if (Snd.isOn()) Snd.stop(); try { localStorage.setItem("lana-sound", v); } catch (e) {} const ic = document.getElementById("sndIco"); if (ic) { ic.setAttribute("aria-pressed", v === "on" ? "true" : "false"); ic.classList.toggle("muted", v !== "on"); } }
      if (k === "day") { City.setMode(v); try { localStorage.setItem("lana-citymode", v); } catch (e) {} toast("Місто: " + ({ auto: "день і ніч за твоїм часом", day: "завжди день", night: "завжди ніч" })[v]); }
      setPanel(); });
    panel.querySelector(".gs-all").onclick = () => { closePanel(); go("settings"); };
  }
  function legend() {
    const row = (ico, bg, ink, t, d) => `<div class="lg-r"><span class="lg-i" style="background:${bg};color:${ink}">${ico}</span><div><b>${t}</b><small>${d}</small></div></div>`, tot = allUnitQuests().length, done = allUnitQuests().filter(qDone).length;
    showPanel(`<div class="gq-name">🗺️ Як грати в місті</div><p class="gq-p">Місто поділене на райони: кожен район це рівень (A1, A2, B1…). Будинки з номерами це етапи. Ти пройшла <b>${done} з ${tot}</b> етапів.</p><div class="lg">
      ${row("1", "#facc15", "#1b1530", "Номер, що світиться", "Наступний етап. Натисни, і завдання відкриється одразу.")}
      ${row("✓", MAINC, MAINI, "Синя галочка", "Головний урок (етап) пройдено. Можна пройти ще раз, щоб отримати більше ★.")}
      ${row("★", MAINC, MAINI, "Синя зірка", "Головний урок (етап) пройдено на всі зірки.")}
      ${row("🔒", "#6b7280", "#fff", "Замочок", "Етап закритий. Відкриється, коли пройдеш попередній номер.")}
      ${row("?", "#fff", "#1b1530", "Знак питання", "Житель міста (пекар, художниця…). Поговори з ним: він дасть коротке завдання й монети.")}
      ${row("✓", "#4ade80", "#052e16", "Зелена галочка", "Додаткове завдання жителя чи героя зроблено добре: 80% і більше.")}
      ${row("✓", "#facc15", "#3a2a00", "Жовта галочка", "Додаткове завдання зроблено середньо: 40–79%. Натисни на жителя й пройди ще раз.")}
      ${row("✓", "#ef4444", "#fff", "Червона галочка", "Додаткове завдання зроблено слабко: менше 40%. Варто пройти ще раз. Завтра житель дасть нове завдання.")}
      ${row("🧭", "#fde047", "#1b1530", "Герой тижня", "Особливий гість на тиждень (з понеділка до неділі): 3 завдання, монети й бонус. Щопонеділка приходить новий герой.")}
      ${row("↻", "#5eead4", "#1b1530", "Інші значки", "↻ повторення слів, Aa слова, V дієслова, ▦ картки, 💬 чат, 🎧 слухання, 🎤 вимова, ♪ пісні.")}
      ${row("🪙", "rgba(255,255,255,.1)", "#fff", "Монети й зірки", "Монети за кожне завдання, ★ за якість: 1–3 зірки за етап.")}
      ${row("👤", "rgba(255,255,255,.1)", "#fff", "Мій герой", "Кнопка 👤 вгорі: зміни одяг, зачіску, шапку й кольори.")}</div>
      <div class="gq-row"><button class="btn accent" id="lgGo">Йти до наступного етапу</button><button class="btn ghost" id="lgHelp">📖 Довідка</button><button class="btn ghost" id="lgOk">Зрозуміло</button></div>`);
    $("#lgOk", panel).onclick = closePanel; $("#lgHelp", panel).onclick = () => { closePanel(); go("help"); }; $("#lgGo", panel).onclick = () => { closePanel(); const any = (G.markers || []).find(q => q.glow && q.kind === "unit"); if (any) openQuest(any); };
    const g = st(); if (!g.legend) { g.legend = 1; persist(); }
  }

  function levelPanel(d) {
    const l = C.levels.find(x => x.id === d); if (!l) return; const qs = quests.filter(q => q.kind === "unit" && q.lvl === d).sort((a, b) => a.n - b.n), ts = TASKS[d] || [];
    const doneT = ts.filter(u => unitStars(u) >= 1).length, starsT = ts.reduce((a, u) => a + unitStars(u), 0), three = ts.filter(u => unitStars(u) === 3).length;
    showPanel(`<div class="gq-name">Рівень ${esc(d)}</div><button class="btn accent lv-street" data-lstreet="${esc(d)}">🛣 Вулиця уроків ${esc(d)}: усі уроки й завдання</button>
      <div class="lv-sum"><div><b>${qs.filter(qDone).length}/${qs.length}</b><small>етапів</small></div><div><b>${doneT}/${ts.length}</b><small>завдань</small></div><div><b>${starsT}/${ts.length * 3}</b><small>★ зірок</small></div><div><b>${three}</b><small>на 3★</small></div></div>
      <div class="gs-bar big"><i style="width:${ts.length ? doneT / ts.length * 100 : 0}%;background:${LCOL[d]}"></i></div>
      <div class="lv-list">${qs.map(q => { const dn = q.units.filter(u => unitStars(u) >= 1).length, sx = questStars(q), op = qOpen(q), ok = qDone(q);
        return `<button class="lv-row ${op ? "" : "lock"}" data-q="${q.id}"><i class="gq-n" style="background:${ok ? MAINC : op ? LCOL[d] : "#4b5563"};color:${ok ? MAINI : op ? (LINK[d] || "#fff") : "#d1d5db"}">${ok ? "✓" : op ? q.n : "🔒"}</i><span><b>Етап ${q.n}</b><small>завдання ${q.units[0].n}–${q.units[q.units.length - 1].n} · ${dn}/${q.units.length} зроблено</small></span><em>${sx}/${q.units.length * 3} ★</em></button>`; }).join("")}</div>
      <p class="gq-p" style="margin-top:8px">★ Зірки показують, наскільки добре виконано завдання: 1★ пройдено, 3★ без помилок. За кожні 25 ★ у «Акаунті» відкривається скриня з монетами, а за 3★ на всіх завданнях рівня дається медаль.</p>`);
    panel.querySelectorAll(".lv-row").forEach(b => b.onclick = () => { const q = quests.find(x => x.id === b.dataset.q); closePanel(); setTimeout(() => openQuest(q), 50); });
  }
  /* ---------- my hero: outfit, face, hair, colours ---------- */
  const LOOK_OPT = {
    skin: ["Шкіра", [[255, 224, 196], [244, 208, 178], [224, 172, 130], [176, 120, 84], [120, 80, 56]]],
    hair: ["Колір волосся", [[30, 30, 36], [92, 58, 36], [170, 110, 60], [226, 190, 120], [150, 60, 40], [244, 114, 182], [125, 211, 252]]],
    style: ["Зачіска", [["long", "довге"], ["short", "коротке"], ["bun", "гулька"], ["curly", "кучері"], ["pony", "хвіст"]]],
    hat: ["Шапка", [["beanie", "шапка"], ["cap", "кепка"], ["earmuff", "навушники"], ["none", "без шапки"], ["headphones", "🎧 великі навушники", 40], ["santa", "🎅 шапка Санти", 60], ["crown", "👑 корона", 120]]],
    glasses: ["Окуляри", [["none", "без окулярів"], ["yes", "👓 окуляри", 30]]],
    hatC: ["Колір шапки", [[244, 114, 182], [250, 204, 21], [94, 234, 212], [248, 113, 113], [255, 255, 255], [30, 30, 36]]],
    coat: ["Куртка", [[167, 139, 250], [244, 114, 182], [248, 113, 113], [250, 204, 21], [52, 211, 153], [59, 130, 246], [30, 30, 36], [255, 255, 255]]],
    pants: ["Штани", [[44, 40, 80], [30, 30, 36], [96, 64, 48], [70, 110, 170], [190, 160, 120]]],
    scarf: ["Шарф", [[94, 234, 212], [250, 204, 21], [248, 113, 113], [244, 114, 182], [255, 255, 255]]],
    acc: ["Річ у руках", [["backpack", "рюкзак"], ["bag", "сумка"], ["shop", "покупки"], ["none", "нічого"]]],
    ring: ["Колір кола під ногами", [[250, 204, 21], [94, 234, 212], [244, 114, 182], [167, 139, 250], [255, 255, 255]]]
  };
  function applyLook() { if (A.WARDROBE) return A.WARDROBE.apply(); const L = Object.assign({}, st().look || {}); if (L.hat === "none") L.hat = null; if (L.acc === "none") L.acc = null; L.glasses = L.glasses === "yes"; window.PLAYER_LOOK = L; }
  function lookPanel() {
    const L = st().look || {}, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    showPanel(`<div class="gq-name">👤 Мій герой</div><p class="gq-p">Обирай, як виглядаєш у місті. Зміни видно одразу.</p><div class="lk">${Object.entries(LOOK_OPT).map(([k, [t, opts]]) => `<div class="lk-g"><div class="lk-t">${t}</div><div class="lk-o">${opts.map((v, i) => Array.isArray(v) && typeof v[0] === "number"
      ? `<button class="lk-c ${same(L[k], v) ? "sel" : ""}" data-k="${k}" data-i="${i}" style="background:rgb(${v.join(",")})" aria-label="${t} ${i + 1}"></button>`
      : `<button class="lk-w ${L[k] === v[0] ? "sel" : ""} ${v[2] && !(st().owned || {})[v[0]] ? "buy" : ""}" data-k="${k}" data-i="${i}">${v[1]}${v[2] && !(st().owned || {})[v[0]] ? ` · ${v[2]} 🪙` : ""}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="gq-row"><button class="btn accent" id="lkOk">Готово</button><button class="btn ghost" id="lkRnd">🎲 Випадково</button></div>`);
    follow = true; zoom = Math.max(zoom, 3);
    panel.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = b.dataset.k, v = LOOK_OPT[k][1][+b.dataset.i]; const g = st();
      if (typeof v[0] === "string" && v[2] && !(g.owned || {})[v[0]]) { if (g.coins < v[2]) { toast(`Бракує ${v[2] - g.coins} 🪙. Монети даються за завдання.`); return; } g.coins -= v[2]; g.owned = Object.assign({}, g.owned, { [v[0]]: 1 }); hudStats(); toast(`Куплено: ${v[1]} · −${v[2]} 🪙`); } g.look = Object.assign({}, g.look, { [k]: Array.isArray(v) && typeof v[0] === "string" ? v[0] : v }); persist(); applyLook(); lookPanel(); });
    $("#lkOk", panel).onclick = closePanel;
    $("#lkRnd", panel).onclick = () => { const g = st(); g.look = {}; for (const [k, [, opts0]] of Object.entries(LOOK_OPT)) { const opts = opts0.filter(v => typeof v[0] !== "string" || !v[2] || (g.owned || {})[v[0]]), v = opts[Math.floor(Math.random() * opts.length)]; g.look[k] = typeof v[0] === "string" ? v[0] : v; } persist(); applyLook(); lookPanel(); };
  }

  /* ---------- enter / leave ---------- */
  function buildHud() {
    hud = document.createElement("div"); hud.id = "gHud"; hud.innerHTML = `
      <div class="g-card g-stats"><div class="g-me">L</div><div><div id="gDist" class="g-dist">Місто</div><div class="g-nums"><span>🪙 <b id="gCoins">0</b></span><span>★ <b id="gStars">0</b></span></div></div></div>
      <div class="g-card g-tools"><button id="gZin" aria-label="Наблизити">＋</button><button id="gZout" aria-label="Віддалити">－</button><button id="gMap" aria-label="Огляд міста" title="Огляд міста">◎</button><button id="gMe" aria-label="До мене" title="До мене">⌖</button><button id="gSet" aria-label="Налаштування: звук, день і ніч" title="Налаштування: звук, день і ніч"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button><button id="gHelp" aria-label="Що означають значки" title="Що означають значки">?</button><button id="gExit" class="g-exit">Вийти</button></div>
      <button id="gMore" class="g-card" aria-label="Меню міста" aria-expanded="false"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>
      <div id="gMenu" class="g-card" role="menu" hidden><button data-m="map" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg><span>Огляд міста</span></button><button data-m="set" role="menuitem"><i class="gm-gear"></i><span>Звук і день/ніч</span></button><button data-m="help" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg><span>Що означають значки</span></button><button data-m="exit" class="gm-exit" role="menuitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>Вийти з міста</span></button></div>
      <div class="g-hint" id="gHint">Стрілки / WASD — ходити · Пробіл — стрибок · Enter — зайти в будинок · ＋/－ — масштаб. <b>Натисни на номер</b> — завдання відкриється одразу. Кнопка <b>⋯</b> вгорі → «Що означають значки».</div>
      <div id="gPanel" class="gq" role="dialog" aria-label="Завдання"></div>`;
    document.body.appendChild(hud); panel = side = $("#gPanel", hud);
    house = document.createElement("div"); house.id = "gHouse"; hud.appendChild(house);
    hud.insertAdjacentHTML("beforeend", `<button class="g-card g-stage" id="gStage" hidden title="Мій прогрес на цьому рівні"><div class="gs-t" id="gStageT"></div><div class="gs-bar"><i id="gStageBar"></i></div></button>`);
    $("#gStage", hud).onclick = () => levelPanel(DIST[curBlock]);
    $("#gZin", hud).onclick = () => zoom = Z(zoom * 1.25); $("#gZout", hud).onclick = () => zoom = Z(zoom / 1.25);
    $("#gMap", hud).onclick = () => { zoom = 1; follow = false; focus = [WS / 2, WS / 2]; }; $("#gMe", hud).onclick = () => { follow = true; zoom = Math.max(zoom, 2.2); };
    $("#gExit", hud).onclick = () => go("home"); const gL = $("#gLook", hud); if (gL) gL.onclick = () => A.WARDROBE ? A.WARDROBE.open() : lookPanel(); $("#gHelp", hud).onclick = legend; $("#gSet", hud).onclick = setPanel;
    { /* phone top bar = one ⋯ button + menu (Lana 12-19, variant A) */
      const mb = $("#gMore", hud), mn = $("#gMenu", hud); const gs = $("#gSet svg", hud), gi = $(".gm-gear", mn); if (gs && gi) gi.replaceWith(gs.cloneNode(true));
      const shut = () => { mn.hidden = true; mb.setAttribute("aria-expanded", "false"); };
      mb.onclick = e => { e.stopPropagation(); mn.hidden = !mn.hidden; mb.setAttribute("aria-expanded", String(!mn.hidden)); };
      mn.onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; e.stopPropagation(); shut(); const t = $({ map: "#gMap", set: "#gSet", help: "#gHelp", exit: "#gExit" }[b.dataset.m] || "#none", hud); if (t) t.click(); };
      document.addEventListener("pointerdown", e => { if (!mn.hidden && !mn.contains(e.target) && e.target !== mb && !mb.contains(e.target)) shut(); }, true);
      window.addEventListener("hashchange", shut);
    }
    setTimeout(() => { const h = $("#gHint", hud); if (h) h.classList.add("fade"); }, 9000);
  }
  function enter() {
    if (G) return; const g = st(); const p = g.pos || startPos(); player.x = p[0]; player.y = p[1]; path = null; follow = true; zoom = innerWidth < 700 ? 1.8 : 2.3;
    if (!hud) buildHud(); hud.hidden = false; document.body.classList.add("playing"); curBlock = null;
    applyLook(); G = { player, markers: [], labels: [], focus: [player.x, player.y], zoom }; City.setGame(G); if (!st().legend && innerWidth > 720) setTimeout(() => { if (G && !panel.classList.contains("on")) legend(); }, 1200); sync(); hudStats();
    addEventListener("pointerdown", onDown); addEventListener("pointermove", onMove); addEventListener("pointerup", onUp); addEventListener("wheel", onWheel, { passive: false }); addEventListener("keydown", onKey); addEventListener("keyup", onKeyUp); addEventListener("blur", () => keys.clear());
    last = performance.now(); raf = requestAnimationFrame(loop);
  }
  function leave() {
    if (!G) return; G = null; cancelAnimationFrame(raf); City.setGame(null); document.body.classList.remove("playing"); if (hud) { hud.hidden = true; closePanel(); }
    removeEventListener("pointerdown", onDown); removeEventListener("pointermove", onMove); removeEventListener("pointerup", onUp); removeEventListener("wheel", onWheel); removeEventListener("keydown", onKey); removeEventListener("keyup", onKeyUp); keys.clear();
    document.getElementById("city").style.cursor = "";
  }
  A.EXTRA.play = host => { host.innerHTML = ""; enter(); };
  function openTask(id) { const q = quests.find(o => o.kind === "unit" && o.units.some(t => t.id === id)); if (!q) return; if (A.LESSON && A.LESSON.focus) { const t = q.units.find(x => x.id === id); return A.LESSON.focus(q.lvl, t && t.unit && t.unit.id, id); } if (!G) enter(); wantTask = id; player.x = q.wx; player.y = q.wy; path = null; follow = true; sync(); enterHouse(q, () => unitQuest(q)); }
  function taskList(lvl) { const ts = TASKS[lvl] || []; if (!ts.length) return ""; const done = ts.filter(t => unitStars(t) >= 1).length;
    return `<section class="ggroup"><header><span class="gn">★</span><h2>Завдання рівня</h2><span class="gd">${done} з ${ts.length} пройдено · кожне відкривається в місті, у будинку свого етапу</span></header>
      <div class="tk-grid">${ts.map(t => { const s = unitStars(t), ok = taskOpen(t), nx = ok && !s; return `<button class="tk ${s ? "done" : ""} ${ok ? "" : "lock"} ${nx && t === nextTask(lvl) ? "next" : ""}" data-task="${esc(t.id)}" style="--c:${s ? MAINC : ok ? LCOL[lvl] : "#4b5563"};--ink:${s ? MAINI : ok ? (LINK[lvl] || "#fff") : "#d1d5db"}"><i>${s ? "✓ " + t.n : t.n}</i><span><small>${esc(t.kind)}</small>${esc(t.title)}</span><b>${s ? "★".repeat(s) : ok ? "" : "🔒"}</b></button>`; }).join("")}</div></section>`; }
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-task]"); if (!b) return; e.preventDefault(); const id = b.dataset.task, t = Object.values(TASKS).flat().find(x => x.id === id); if (t && !taskOpen(t)) { toast(`Завдання ${t.n} відкриється, коли пройдеш ${t.n - 1}`); return; } go("play"); setTimeout(() => openTask(id), 350); });
  // lesson.js: play the city's numbered tasks, residents' «?» tasks and the week hero inside the app, same rewards
  const RES_T = /^(words|weakquiz|comp|mixed)$/;
  const EXT = {
    finishTask(id, r, n) { const q = quests.find(o => o.kind === "unit" && o.units.some(t => t.id === id)), t = q && q.units.find(x => x.id === id); return t ? finishUnit(q, t, r, n) : null; },
    residents() { const seen = new Set(); return Object.values(JOBTXT).filter(v => RES_T.test(v[3]) && !seen.has(v[0]) && seen.add(v[0])).map(([name, en, uk, type]) => ({ name, en, uk, type, done: helpedToday(name) })); },
    residentItems(type) { if (type === "comp" && !compMet()) type = "words"; if (type === "mixed") return mixedItems(); if (type === "comp") return shuffle((L.COMP_CHOICE || []).slice()).slice(0, 5).map(([q, op, a]) => ({ q, o: op, a }));
      if (type === "mixed") return shuffle(C.levels.flatMap(l => l.units).flatMap(u => (u.test || []).map(t => ({ q: t[0], o: t[1], a: t[2] })))).slice(0, 5);
      let ws = allWords(); if (type === "weakquiz") { const weak = ws.filter(w => w[2] && (w[2].weak || w[2].miss)); if (weak.length >= 4) ws = weak; }
      return pickWords(ws, 5).map(([en, uk]) => ({ q: `«${uk}» англійською:`, o: [en, ...(window.lookAlike ? window.lookAlike(en, ws.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[0]) : shuffle(ws.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[0])], a: 0, say: en, uk, nw: 1 })); },
    residentDone(name, r, n) { addCoins(r); return sideDone(name, r, n, r); },
    hero() { const h = A.City.info().hero, T = h && HERO_T[h.id]; return T ? { id: h.id, name: h.name, emo: h.emo, say: T.say, to: h.to, prog: Object.assign({}, heroProg(h)) } : null; },
    heroItems(i) { const h = A.City.info().hero, T = h && HERO_T[h.id]; if (!T) return []; const W = T.words;
      return i === 1 ? shuffle(W.slice()).slice(0, 5).map(([en, uk]) => ({ q: `«${uk}» англійською:`, o: [en, ...(window.lookAlike ? window.lookAlike(en, W.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[0]) : shuffle(W.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[0])], a: 0, say: en }))
        : i === 2 ? T.sents.map(([q, o, a]) => ({ q, o, a, say: q.replace("___", o[a]) }))
        : shuffle(W.slice()).slice(0, 5).map(([en, uk]) => ({ q: `Що означає «${en}»?`, o: [uk, ...(window.lookAlike ? window.lookAlike(uk, W.filter(w => w[0] !== en && w[1] !== uk), 2, w => w[1]) : shuffle(W.filter(w => w[0] !== en)).slice(0, 2)).map(w => w[1])], a: 0, say: en })); },
    // Lana 12-17: from the lesson street the «?» residents and the week hero open in their own place in the city, as before
    openRes(name) { if (!G) enter(); const m = ((G && G.markers) || []).find(o => o.kind === "npc" && JOBTXT[o.j.k] && JOBTXT[o.j.k][0] === name); if (!m) return false; player.x = m.x + .6; player.y = m.y + .6; path = null; follow = true; zoom = Math.max(zoom, 2.2); sync(); setTimeout(() => openQuest(m), 300); return true; },
    openHero() { if (!G) enter(); const m = ((G && G.markers) || []).find(o => o.kind === "hero"); if (!m) return false; player.x = m.x + .6; player.y = m.y + .6; path = null; follow = true; zoom = Math.max(zoom, 2.2); sync(); setTimeout(() => openQuest(m), 300); return true; },
    heroDone(i, r, n) { const h = A.City.info().hero; if (!h) return null; try { A.learned(); } catch (e) {} const p = heroProg(h), first = p[i] == null; p[i] = Math.max(p[i] || 0, r); const all = [1, 2, 3].every(k => p[k] != null); let earn = r * 2; if (first && all) earn += 30; addCoins(earn); markHelped(h.name); persist(); return { earn, all }; }
  };
  /* streetlife.js (street events, missions of the day, phrase stars, level boss) plugs into the game through this */
  const UI = { showPanel, closePanel, npcHead, walkTo, buddy, toast: t => toast(t), esc, LCOL, persist: () => persist(), st, panelOn: () => houseOpen || !!(panel && panel.classList.contains("on")), dist: () => DIST[curBlock], walking: () => !!player.walk, hud: () => hud, panel: () => panel,
    distCenter: d => { const k = Object.keys(DIST).find(k => DIST[k] === d); if (!k) return null; const [i, j] = k.split(",").map(Number); return [(BR[i][0] + BR[i][1]) / 2, (BR[j][0] + BR[j][1]) / 2]; }, zoom: () => zoom };
  A.GAME = { ui: UI, ext: EXT, tasks: () => TASKS, unitStars, taskOpen, applyLook, hudStats: () => hudStats(), addCoins, allWords, seenWord: seenW, markSeen, levelPanel: d => levelPanel(d), coins: () => st().coins, taskList, openTask, enter, leave, active: () => !!G, markers: () => (G && G.markers) || [], openQuest, pos: () => [player.x, player.y], walkAt: (x, y) => { const c = cell(x, y); return walk[c[0] * GN + c[1]]; } };
  if (C.levels.some(l => "#" + l.id === location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
  A.L = Object.assign(A.L || {}, {});

  /* styles */
  const css = document.createElement("style"); css.textContent = `
  body.playing .frame { opacity: 0; pointer-events: none; }
  body.playing #city { pointer-events: auto; cursor: crosshair; touch-action: none; }
  #gHud { position: fixed; inset: 0; pointer-events: none; z-index: 20; font-family: Inter, system-ui, sans-serif; color: #fff; }
  #gHud.in-house .g-stage { display: none; }
  #gHud .g-tools .g-wd { width: auto !important; padding: 0 12px !important; display: inline-flex; align-items: center; gap: 6px; font: 600 13px Inter, sans-serif; } #gHud .g-wd svg { width: 18px; height: 18px; }
  .pk-list { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; } .pk-li { display: flex; align-items: center; gap: 12px; text-align: left; padding: 10px 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.07); color: #fff; cursor: pointer; font: inherit; }
  .pk-li:hover { background: rgba(255,255,255,.14); } .pk-li i { font-style: normal; font-size: 26px; } .pk-li span { display: flex; flex-direction: column; } .pk-li small { opacity: .75; font-size: 12.5px; }
  .lk { display: flex; flex-direction: column; gap: 9px; max-height: 46vh; overflow: auto; margin: 8px 0; } .lk-t { font-size: 12.5px; opacity: .75; margin-bottom: 4px; } .lk-o { display: flex; flex-wrap: wrap; gap: 6px; }
  .lk-c { width: 30px; height: 30px; border-radius: 50%; border: 2px solid rgba(255,255,255,.3); cursor: pointer; } .lk-c.sel { border-color: #fff; box-shadow: 0 0 0 3px #facc15; }
  .lk-w { padding: 6px 11px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: 13px; cursor: pointer; } .lk-w.sel { background: #facc15; color: #1b1530; border-color: #facc15; }
  .lg { display: flex; flex-direction: column; gap: 7px; margin: 8px 0 4px; max-height: 50vh; overflow: auto; } .lg-r { display: flex; gap: 10px; align-items: center; } .lg-r small { display: block; opacity: .75; font-size: 12.5px; line-height: 1.4; } .lg-r b { font-size: 14px; }
  .lg-i { flex: none; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 15px; border: 2px solid rgba(255,255,255,.8); }
  .gh-shelf.emo { align-content: center; justify-content: center; gap: 2px; } .gh-shelf.emo span { font-size: clamp(16px, 2.4vw, 30px); width: 30%; text-align: center; }
  .gh-room[style*="--room"] { background: linear-gradient(180deg, color-mix(in srgb, var(--room) 70%, #fff) 0%, var(--room) 62%); }
  #gHelp { font-weight: 800; }
  .lk-way { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; padding: 12px; border-radius: 16px; background: rgba(255,255,255,.06); margin: 8px 0; } .lk-way small { opacity: .8; font-size: 13px; line-height: 1.45; }
  .lk-w.buy { border-style: dashed; opacity: .85; }
  button.g-stage { text-align: left; color: inherit; font: inherit; cursor: pointer; } .gs-more { display: block; margin-top: 5px; font-size: 11.5px; opacity: .8; }
  .lv-sum { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 10px 0 8px; } .lv-sum div { padding: 8px; border-radius: 12px; background: rgba(255,255,255,.07); text-align: center; } .lv-sum b { display: block; font-size: 16px; } .lv-sum small { font-size: 11.5px; opacity: .75; }
  .gs-bar.big { height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } .gs-bar.big i { display: block; height: 100%; }
  .lv-list { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; max-height: 38vh; overflow: auto; } .lv-row { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 14px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: #fff; font: inherit; text-align: left; cursor: pointer; } .lv-row span { flex: 1; display: flex; flex-direction: column; } .lv-row small { opacity: .7; font-size: 12px; } .lv-row em { font-style: normal; font-size: 12.5px; color: #fde68a; } .lv-row.lock { opacity: .6; }
  /* ---- themed rooms ---- */
  .dc { position: absolute; pointer-events: none; } .gh-room:not(.sc-school) .gh-shelf, .gh-room:not(.sc-school):not(.sc-home) .gh-win, .gh-room:not(.sc-school) .gh-plant { display: none; }
  .gh-room:not(.sc-school) .gh-board { left: 4%; top: 6%; width: 30%; height: auto; padding: 8px 10px; z-index: 3; border-width: 5px; } .gh-room:not(.sc-school) .gh-board b { font-size: clamp(12px, 1.6vw, 16px); }
  .gh-room:not(.sc-school):not(.sc-home):not(.sc-office) .gh-desk { display: none; }
  .dc-sign { left: 36%; top: 7%; padding: 6px 14px; border-radius: 10px; background: #1b1530; color: #fde68a; font: 700 13px Unbounded, sans-serif; letter-spacing: .1em; box-shadow: 0 0 18px rgba(253,230,138,.4); }
  .dc-abc { left: 30%; top: 3%; display: flex; gap: 6px; } .dc-abc i { font: 700 14px Unbounded, sans-serif; font-style: normal; padding: 4px 7px; border-radius: 6px; background: #fff; color: #e11d48; } .dc-abc i:nth-child(2n) { color: #2563eb; } .dc-abc i:nth-child(3n) { color: #16a34a; }
  .dc-globe { left: 8%; bottom: 31%; font-size: 52px; } .dc-clock { left: 31%; top: 46%; font-size: 34px; }
  .dc-desks { left: 4%; right: 50%; bottom: 6%; display: flex; gap: 6%; } .dc-desks i { flex: 1; height: 26px; border-radius: 6px; background: #c08457; box-shadow: 0 8px 0 #8a5a3a; }
  .dc-books { left: 3%; top: 22%; width: 50%; height: 50%; border: 10px solid #6b4429; background: #4a2f1d; border-radius: 6px; } .dc-books > div { display: flex; flex-direction: column; height: 100%; }
  .dc-books p { flex: 1; margin: 0; display: flex; align-items: flex-end; gap: 2px; padding: 0 4px; border-bottom: 8px solid #6b4429; } .dc-books i { flex: 1; height: 80%; border-radius: 2px 2px 0 0; background: #b91c1c; } .dc-books i:nth-child(3n) { background: #1d4ed8; height: 92%; } .dc-books i:nth-child(4n) { background: #15803d; height: 70%; } .dc-books i:nth-child(5n) { background: #ca8a04; height: 86%; } .dc-books i:nth-child(7n) { background: #7c3aed; height: 64%; transform: rotate(-12deg); transform-origin: bottom left; }
  .dc-ladder { left: 40%; top: 20%; width: 34px; height: 58%; background: repeating-linear-gradient(180deg, transparent 0 22px, #a0703f 22px 27px); border-left: 5px solid #a0703f; border-right: 5px solid #a0703f; transform: rotate(8deg); }
  .dc-rlamp { left: 8%; bottom: 24%; width: 60px; height: 70px; } .dc-rlamp i { position: absolute; left: 10px; top: 0; width: 40px; height: 22px; border-radius: 20px 20px 4px 4px; background: #15803d; box-shadow: 0 16px 30px rgba(253,230,138,.6); } .dc-rlamp::after { content: ""; position: absolute; left: 28px; top: 20px; width: 4px; height: 50px; background: #b8860b; }
  .dc-read { left: 22%; bottom: 23%; font-size: 40px; } .dc-pile { left: 46%; bottom: 23%; font-size: 40px; }
  .dc-acoustic { left: 0; right: 0; top: 0; height: 70%; background: repeating-linear-gradient(90deg, rgba(0,0,0,.06) 0 40px, transparent 40px 80px), repeating-linear-gradient(0deg, rgba(0,0,0,.05) 0 40px, transparent 40px 80px); }
  .dc-piano { left: 4%; bottom: 22%; width: 34%; height: 26%; background: #111; border-radius: 10px 10px 4px 4px; box-shadow: 0 10px 0 #000; } .dc-piano .k { position: absolute; left: 6%; right: 6%; bottom: 18%; height: 30%; background: repeating-linear-gradient(90deg, #fafafa 0 12px, #ccc 12px 13px); } .dc-piano .k::after { content: ""; position: absolute; inset: 0 0 45% 0; background: repeating-linear-gradient(90deg, transparent 0 8px, #111 8px 14px, transparent 14px 26px, #111 26px 32px, transparent 32px 39px); }
  .dc-guitar { left: 40%; top: 26%; font-size: 64px; transform: rotate(-18deg); } .dc-violin { left: 6%; top: 24%; font-size: 48px; transform: rotate(20deg); } .dc-drum { left: 41%; bottom: 20%; font-size: 56px; }
  .dc-stand { left: 26%; top: 28%; width: 70px; height: 50px; background: #fff; border: 3px solid #333; border-radius: 4px; display: grid; place-items: center; color: #111; } .dc-stand::after { content: ""; position: absolute; left: 33px; top: 50px; width: 3px; height: 90px; background: #333; }
  .dc-notes { left: 10%; top: 8%; display: flex; gap: 30px; font-size: 30px; color: #7c3aed; } .dc-notes i { font-style: normal; animation: ghNote 3s ease-in-out infinite; } .dc-notes i:nth-child(2) { animation-delay: 1s; color: #db2777; } .dc-notes i:nth-child(3) { animation-delay: 2s; color: #0891b2; } @keyframes ghNote { 50% { transform: translateY(-12px) rotate(10deg); } }
  .dc-tiles { left: 0; right: 0; top: 30%; height: 40%; background: repeating-conic-gradient(#fff 0 25%, #e8d6c3 0 50%) 0 0 / 34px 34px; opacity: .8; }
  .dc-menu { left: 6%; top: 18%; width: 22%; padding: 10px; border-radius: 8px; background: #1f2a26; border: 6px solid #8a5a3a; color: #fff; display: flex; flex-direction: column; gap: 4px; font-size: 12px; } .dc-menu b { color: #fde68a; letter-spacing: .1em; }
  .dc-counter { left: 3%; bottom: 20%; width: 52%; height: 18%; background: linear-gradient(#8a5a3a, #6b4429); border-radius: 8px 8px 0 0; display: flex; justify-content: space-around; align-items: flex-start; } .dc-counter i { font-style: normal; font-size: 30px; transform: translateY(-80%); }
  .dc-machine { left: 34%; bottom: 38%; width: 70px; height: 76px; border-radius: 10px; background: linear-gradient(#cbd5e1, #64748b); box-shadow: inset 0 -20px 0 #334155; } .dc-machine::after { content: "☕"; position: absolute; left: 20px; bottom: 6px; font-size: 26px; }
  .dc-pend { left: 8%; top: 0; width: 44%; display: flex; justify-content: space-around; } .dc-pend i { width: 2px; height: 70px; background: #333; position: relative; } .dc-pend i::after { content: ""; position: absolute; left: -18px; bottom: -14px; width: 38px; height: 20px; border-radius: 20px 20px 4px 4px; background: #f59e0b; box-shadow: 0 14px 30px rgba(253,224,71,.7); }
  .dc-table { left: 14%; bottom: 4%; width: 90px; height: 16px; border-radius: 50%; background: #f2ede4; box-shadow: 0 30px 0 -6px #333; } .dc-table i { position: absolute; left: 30px; top: -24px; font-style: normal; font-size: 24px; }
  .dc-map { left: 4%; top: 22%; width: 48%; height: 38%; border-radius: 10px; border: 8px solid #e2e8f0; background: radial-gradient(ellipse at 25% 40%, #86efac 0 14%, transparent 15%), radial-gradient(ellipse at 55% 35%, #86efac 0 12%, transparent 13%), radial-gradient(ellipse at 75% 60%, #86efac 0 10%, transparent 11%), radial-gradient(ellipse at 40% 75%, #86efac 0 8%, transparent 9%), #60a5fa; }
  .dc-map i { position: absolute; font-style: normal; font-size: 22px; } .dc-map i:nth-child(1) { left: 22%; top: 25%; } .dc-map i:nth-child(2) { left: 55%; top: 18%; } .dc-map i:nth-child(3) { left: 72%; top: 48%; }
  .dc-board2 { left: 6%; bottom: 31%; padding: 8px 12px; border-radius: 8px; background: #111; color: #facc15; font: 600 12px ui-monospace, monospace; display: flex; flex-direction: column; gap: 3px; } .dc-board2 b { color: #fff; }
  .gh-room.sc-travel .dc-globe { left: 40%; bottom: 22%; } .dc-bag { left: 30%; bottom: 8%; font-size: 54px; } .dc-post { left: 36%; top: 7%; font-size: 30px; letter-spacing: 10px; }
  .dc-paper { left: 0; right: 0; top: 0; height: 70%; background: repeating-linear-gradient(90deg, rgba(255,255,255,.25) 0 22px, transparent 22px 44px); }
  .dc-frames { left: 32%; top: 18%; display: flex; gap: 12px; } .dc-frames i { font-style: normal; font-size: 34px; padding: 6px; background: #fff; border: 5px solid #b07a4f; }
  .dc-fire { left: 6%; bottom: 26%; width: 22%; height: 30%; background: #9a3412; border: 10px solid #78350f; border-bottom: 0; border-radius: 10px 10px 0 0; } .dc-fire i { position: absolute; left: 25%; right: 25%; bottom: 0; height: 60%; background: radial-gradient(ellipse at 50% 100%, #fde047, #f97316 45%, transparent 70%); animation: ghFire 1.2s ease-in-out infinite alternate; } @keyframes ghFire { to { transform: scaleY(1.15) scaleX(.92); } }
  .dc-sofa { left: 28%; bottom: 14%; width: 28%; height: 20%; border-radius: 20px 20px 8px 8px; background: #7c3aed; box-shadow: inset 0 -26px 0 #6d28d9; } .dc-rug { left: 10%; bottom: 3%; width: 50%; height: 9%; border-radius: 50%; background: repeating-radial-gradient(#fda4af 0 8px, #fbcfe8 8px 16px); } .dc-cat { left: 22%; bottom: 8%; font-size: 36px; }
  .dc-flamp { left: 2%; bottom: 22%; width: 40px; height: 180px; } .dc-flamp i { position: absolute; left: 4px; top: 0; width: 32px; height: 30px; border-radius: 6px 6px 14px 14px; background: #fde68a; box-shadow: 0 0 30px #fde68a; } .dc-flamp::after { content: ""; position: absolute; left: 18px; top: 30px; width: 4px; height: 150px; background: #444; }
  .gh-room.sc-home .gh-win { left: 34%; width: 14%; top: 36%; height: 22%; }
  .dc-wb { left: 4%; top: 22%; width: 30%; height: 28%; background: #fff; border: 6px solid #cbd5e1; border-radius: 6px; } .dc-wb b { position: absolute; left: 10px; top: 6px; color: #2563eb; } .dc-wb i { position: absolute; left: 10%; right: 10%; bottom: 14%; height: 50%; background: linear-gradient(transparent 48%, #16a34a 48% 52%, transparent 52%); transform: skewY(-20deg); }
  .dc-pcs { left: 4%; bottom: 22%; width: 50%; display: flex; gap: 8%; } .dc-pcs div { flex: 1; height: 70px; background: #1e293b; border: 5px solid #94a3b8; border-radius: 6px; position: relative; } .dc-pcs i { position: absolute; inset: 8px; background: linear-gradient(135deg, #38bdf8, #a78bfa); }
  .dc-cooler { left: 40%; top: 30%; width: 36px; height: 90px; border-radius: 18px 18px 4px 4px; background: linear-gradient(#bae6fd 0 45%, #e2e8f0 45%); } .dc-plant2 { left: 46%; bottom: 20%; font-size: 48px; }
  .dc-bars { left: 3%; top: 16%; width: 22%; height: 56%; background: repeating-linear-gradient(180deg, transparent 0 22px, #c08457 22px 28px); border-left: 8px solid #c08457; border-right: 8px solid #c08457; }
  .dc-score { left: 30%; top: 18%; padding: 8px 14px; border-radius: 8px; background: #111; color: #f43f5e; font: 700 14px ui-monospace, monospace; } .dc-mat { left: 8%; bottom: 4%; width: 44%; height: 14%; border-radius: 8px; background: #2563eb; } .dc-gear { left: 30%; bottom: 22%; display: flex; gap: 14px; font-size: 40px; } .dc-gear i { font-style: normal; }
  .dc-splash { left: 0; right: 0; top: 0; height: 70%; background: radial-gradient(circle at 15% 30%, rgba(244,114,182,.35) 0 6%, transparent 7%), radial-gradient(circle at 40% 15%, rgba(94,234,212,.35) 0 5%, transparent 6%), radial-gradient(circle at 30% 55%, rgba(250,204,21,.35) 0 7%, transparent 8%); }
  .dc-easel { left: 6%; bottom: 20%; width: 120px; height: 190px; } .dc-easel::before, .dc-easel::after { content: ""; position: absolute; bottom: 0; width: 6px; height: 100%; background: #8a5a3a; } .dc-easel::before { left: 20px; transform: rotate(8deg); } .dc-easel::after { right: 20px; transform: rotate(-8deg); }
  .dc-easel div { position: absolute; left: 6px; top: 20px; right: 6px; height: 90px; z-index: 1; background: conic-gradient(from 30deg, #f472b6, #facc15, #5eead4, #a78bfa, #f472b6); border: 5px solid #fff; } .dc-easel.e2 { left: 30%; transform: scale(.85); } .dc-easel.e2 div { background: linear-gradient(#7dd3fc 55%, #86efac 55%); }
  .dc-frames2 { left: 6%; top: 24%; display: flex; gap: 16px; } .dc-frames2 i { width: 70px; height: 56px; border: 6px solid #ca8a04; background: linear-gradient(135deg, #fda4af, #c4b5fd); } .dc-frames2 i:nth-child(2) { background: linear-gradient(#7dd3fc 60%, #4ade80 60%); height: 80px; } .dc-frames2 i:nth-child(3) { background: radial-gradient(circle, #fde047 25%, #fb923c 26% 40%, #1e3a8a 41%); }
  .gh-room.sc-art .dc-frames2 { left: 52%; top: 40%; transform: scale(.8); transform-origin: left top; } .dc-frames2.big i { width: 100px; height: 80px; } .dc-frames2.big { top: 26%; } .dc-palette { left: 44%; bottom: 18%; font-size: 44px; }
  .dc-bench { left: 14%; bottom: 10%; width: 36%; height: 16px; border-radius: 6px; background: #57534e; box-shadow: 0 26px 0 -4px #44403c; }
  .dc-green { left: 0; right: 0; top: 0; height: 70%; background: linear-gradient(180deg, rgba(134,239,172,.55), rgba(187,247,208,.3)); } .dc-plants { left: 4%; bottom: 22%; display: flex; gap: 16px; font-size: 54px; } .dc-plants i, .dc-fly i { font-style: normal; } .dc-fly { left: 14%; top: 24%; display: flex; gap: 60px; font-size: 30px; } .dc-fly i { animation: ghNote 2.4s ease-in-out infinite; }
  .dc-foam { left: 0; right: 0; top: 0; height: 70%; background: repeating-conic-gradient(#334155 0 25%, #1e293b 0 50%) 0 0 / 30px 30px; } .gh-room.sc-radio { background: #1e293b; }
  .dc-onair { left: 6%; top: 20%; padding: 8px 18px; border-radius: 10px; background: #dc2626; color: #fff; font: 700 18px Unbounded, sans-serif; box-shadow: 0 0 30px #ef4444; animation: ghAir 1.6s ease-in-out infinite; } @keyframes ghAir { 50% { opacity: .65; } }
  .dc-mic { left: 30%; top: 30%; font-size: 62px; } .dc-mixer { left: 4%; bottom: 22%; width: 48%; height: 60px; border-radius: 8px; background: #0f172a; display: flex; justify-content: space-around; align-items: center; padding: 0 8px; } .dc-mixer i { width: 6px; height: 40px; background: #334155; position: relative; } .dc-mixer i::after { content: ""; position: absolute; left: -6px; top: 40%; width: 18px; height: 8px; border-radius: 2px; background: #f8fafc; }
  .dc-wave { left: 6%; top: 46%; display: flex; gap: 4px; align-items: center; height: 50px; } .dc-wave i { width: 5px; height: 30%; border-radius: 3px; background: #5eead4; animation: ghWave 1s ease-in-out infinite; } .dc-wave i:nth-child(3n) { animation-delay: .3s; } .dc-wave i:nth-child(4n) { animation-delay: .6s; } @keyframes ghWave { 50% { height: 100%; } }
  .dc-curtain { top: 0; bottom: 18%; width: 22%; background: repeating-linear-gradient(90deg, #991b1b 0 18px, #b91c1c 18px 36px); box-shadow: inset 0 -20px 30px rgba(0,0,0,.3); } .dc-curtain.l { left: 0; border-radius: 0 0 60% 0; } .dc-curtain.r { left: 40%; border-radius: 0 0 0 60%; }
  .dc-spot { left: 14%; top: 0; width: 30%; height: 80%; background: linear-gradient(180deg, rgba(255,251,235,.65), rgba(255,251,235,0)); clip-path: polygon(40% 0, 60% 0, 100% 100%, 0 100%); } .dc-stagefloor { left: 0; right: 0; bottom: 18%; height: 6%; background: #44403c; } .dc-micstand { left: 24%; bottom: 22%; font-size: 52px; }
  .dc-shelves { left: 4%; top: 20%; width: 46%; height: 50%; display: flex; flex-direction: column; } .dc-shelves p { flex: 1; margin: 0; display: flex; gap: 6px; align-items: flex-end; padding: 0 6px; border-bottom: 8px solid #a16207; } .dc-shelves i { flex: 1; height: 60%; border-radius: 4px; background: #f87171; } .dc-shelves i:nth-child(2n) { background: #60a5fa; height: 75%; } .dc-shelves i:nth-child(3n) { background: #facc15; height: 50%; } .dc-shelves i:nth-child(5n) { background: #4ade80; }
  .dc-till { left: 6%; bottom: 20%; font-size: 48px; } .dc-basket { left: 28%; bottom: 8%; font-size: 52px; }
  @media (max-width: 700px) { .dc-sign { left: auto; right: 4%; font-size: 11px; } .gh-room:not(.sc-school) .gh-board { width: 46%; } .dc-books, .dc-map, .dc-shelves { width: 70%; } .dc-counter, .dc-mixer, .dc-pcs { width: 80%; } }
  #gHud .g-card { position: absolute; pointer-events: auto; background: rgba(16,16,30,.62); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,.14); border-radius: 22px; }
  .g-stats { top: 16px; left: 16px; display: flex; gap: 12px; align-items: center; padding: 10px 18px 10px 10px; }
  .g-me { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; font: 600 18px Unbounded, sans-serif; color: #1b1530; background: linear-gradient(135deg,#a78bfa,#7dd3fc,#5eead4); }
  .g-dist { font: 500 14px Unbounded, Montserrat, sans-serif; letter-spacing: .02em; }
  .g-stats.lv { cursor: pointer; flex-wrap: wrap; } .g-stats.lv .g-dist { font: 600 13px Inter, system-ui, sans-serif; letter-spacing: 0; white-space: nowrap; } .g-stats.lv .g-dist b { font-weight: 800; } .g-stats .gs-go { opacity: .75; font-size: 15px; } .g-stats.lv .g-me { font: 800 14px Inter, system-ui, sans-serif; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.55); }
  .gst-bar { flex-basis: 100%; height: 3px; border-radius: 2px; background: rgba(255,255,255,.22); overflow: hidden; margin: 2px 0 0 54px; } .gst-bar[hidden] { display: none; } .gst-bar i { display: block; height: 100%; background: var(--lc, #fff); border-radius: 2px; transition: width .6s; }
  .g-nums { display: flex; gap: 14px; margin-top: 3px; font-size: 13px; color: rgba(255,255,255,.85); } .g-nums b { color: #fff; }
  .g-tools { top: 16px; right: 16px; display: flex; gap: 6px; padding: 6px; }
  .g-tools button { min-width: 38px; height: 38px; border-radius: 19px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #fff; font-size: 17px; cursor: pointer; }
  .g-tools .g-exit { padding: 0 16px; font-size: 13px; font-weight: 600; background: linear-gradient(135deg,#a78bfa,#7dd3fc); color: #1b1530; border: 0; }
  .g-hint { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); max-width: min(640px, calc(100vw - 32px)); padding: 10px 18px; border-radius: 18px; background: rgba(16,16,30,.62); backdrop-filter: blur(12px); font-size: 13px; text-align: center; transition: opacity 1s; }
  .g-hint.fade { opacity: 0; }
  .gq { position: absolute; right: 16px; bottom: 16px; width: min(420px, calc(100vw - 32px)); max-height: calc(100vh - 110px); overflow: auto; pointer-events: auto; padding: 20px; border-radius: 26px; background: rgba(18,16,34,.86); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,.16); box-shadow: 0 24px 60px rgba(0,0,0,.4); transform: translateY(20px); opacity: 0; visibility: hidden; transition: .25s; }
  .gq.on { transform: none; opacity: 1; visibility: visible; }
  .gq-x { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 50%; border: 0; background: rgba(255,255,255,.08); color: #fff; cursor: pointer; }
  .gq-npc { display: flex; gap: 12px; align-items: flex-start; margin: 0 30px 12px 0; }
  .gq-ava { flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; font: 600 18px Unbounded, sans-serif; color: #1b1530; }
  .gs-set { display: grid; gap: 12px; } .gs-row { display: grid; gap: 3px; } .gs-row b { font-size: 14px; } .gs-row small { font-size: 12px; color: rgba(255,255,255,.6); }
  .gs-seg { display: flex; gap: 6px; margin-top: 5px; flex-wrap: wrap; } .gs-seg button { flex: 1; min-height: 38px; padding: 0 10px; border-radius: 12px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: #fff; font: 600 13px Inter, sans-serif; cursor: pointer; } .gs-seg button.on { background: linear-gradient(135deg,#a78bfa,#7dd3fc); color: #1b1530; border-color: transparent; }
  .gs-all { margin-top: 4px; min-height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: transparent; color: #c4b5fd; font: 600 13px Inter, sans-serif; cursor: pointer; }
  #gHud .g-tools #gSet svg { width: 18px; height: 18px; vertical-align: middle; }
  /* one ⋯ button instead of the tools row, phone AND computer (Lana 12-19, variant A; «на компʼютері паралельно з телефоном») */
  #gMenu { display: none; }
  @media (min-width: 0px) {
    html body #gHud .g-tools { display: none !important; }
    #gHud #gMore { display: grid; place-items: center; position: absolute; pointer-events: auto; top: calc(10px + var(--sat, 0px)); right: calc(8px + var(--sar, 0px)); left: auto; width: 48px; height: 48px; padding: 0; border-radius: 24px; color: #fff; cursor: pointer; }
    #gHud #gMore svg { width: 20px; height: 20px; }
    #gHud #gMenu:not([hidden]) { display: block; position: absolute; pointer-events: auto; z-index: 5; top: calc(66px + var(--sat, 0px)); right: calc(8px + var(--sar, 0px)); left: auto; width: 230px; padding: 6px; border-radius: 20px; }
    #gHud #gMenu button { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 0 12px; border: 0; border-radius: 14px; background: transparent; color: #fff; font: 600 14px Inter, sans-serif; text-align: left; text-shadow: 0 1px 3px rgba(0,0,0,.55); cursor: pointer; }
    #gHud #gMenu button + button { border-top: 1px solid rgba(255,255,255,.08); border-radius: 0 0 14px 14px; }
    #gHud #gMenu button:active { background: rgba(255,255,255,.1); }
    #gHud #gMenu svg { width: 20px; height: 20px; flex: 0 0 20px; }
    #gHud #gMenu .gm-exit { color: #ffb4c8; }
    html body #gHud .g-stats { top: calc(10px + var(--sat, 0px)) !important; left: calc(8px + var(--sal, 0px)) !important; max-width: calc(100vw - 72px - var(--sal, 0px) - var(--sar, 0px)); }
    html body #gHud .g-stage { top: calc(66px + var(--sat, 0px)) !important; }
  }
  @media (min-width: 721px) {
    #gHud #gMore { top: calc(16px + var(--sat, 0px)); right: calc(16px + var(--sar, 0px)); }
    #gHud #gMenu:not([hidden]) { top: calc(72px + var(--sat, 0px)); right: calc(16px + var(--sar, 0px)); }
    html body #gHud .g-stats { top: calc(16px + var(--sat, 0px)) !important; left: calc(16px + var(--sal, 0px)) !important; }
    #gHud #gMore:hover, #gHud #gMenu button:hover { background-color: rgba(255,255,255,.1); }
  }
  @media (max-width: 640px) { #gHud .g-tools .g-wd span { display: none; } #gHud .g-tools .g-wd { padding: 0 !important; min-width: 36px; justify-content: center; }
    #gHud .g-tools { top: 10px; left: 8px; right: 8px; justify-content: space-between; gap: 4px; } #gHud .g-tools button { min-width: 36px; height: 36px; } #gHud .g-stats { top: 66px; left: 8px; padding: 6px 14px 6px 6px; } #gHud .g-stage { top: 122px; left: 8px; } #gHud .g-hint { top: 196px; } }
  .gq-done { margin: 4px 0 12px; padding: 10px 12px; border-radius: 12px; background: rgba(74,222,128,.14); border: 1px solid rgba(74,222,128,.4); color: #bbf7d0; font-size: 13px; line-height: 1.45; }
  .gq-name { font-size: 12px; color: rgba(255,255,255,.6); margin-bottom: 4px; }
  .gq-say { font-size: 16px; line-height: 1.45; cursor: pointer; } .gq-say:hover { color: #c4b5fd; }
  .gq-tr { margin-top: 6px; border: 0; background: none; color: #7dd3fc; font-size: 12px; padding: 0; cursor: pointer; } .gq-uk { margin-top: 4px; font-size: 13px; color: rgba(255,255,255,.7); }
  .gq-tag { display: inline-block; font-size: 11.5px; padding: 4px 10px; border-radius: 99px; background: rgba(255,255,255,.08); color: rgba(255,255,255,.8); margin: 4px 0 10px; }
  .gq-title { font: 500 18px Montserrat, sans-serif; margin-bottom: 12px; }
  .gq-unit.lock { opacity: .5; cursor: not-allowed; } .gq-unit.done span { opacity: .8; } .gq-unit.lock b { color: #9ca3af; font-size: 11px; letter-spacing: 0; }
  .tk.lock { opacity: .45; cursor: not-allowed; } .tk.next { border-color: var(--c); box-shadow: 0 0 0 2px color-mix(in srgb, var(--c) 45%, transparent), 0 0 18px color-mix(in srgb, var(--c) 40%, transparent); animation: tkPulse 1.8s ease-in-out infinite; }
  @keyframes tkPulse { 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 25%, transparent), 0 0 26px color-mix(in srgb, var(--c) 50%, transparent); } }
  .tk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px; }
  .tk { display: flex; align-items: center; gap: 10px; text-align: left; padding: 9px 12px; border-radius: 14px; border: 1px solid var(--line-soft, rgba(255,255,255,.12)); background: var(--glass-in, rgba(255,255,255,.05)); color: inherit; cursor: pointer; font-size: 13px; }
  .tk:hover { border-color: var(--c); } .tk i { flex: none; min-width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; background: var(--c); color: var(--ink); font: 700 13px Unbounded, sans-serif; font-style: normal; }
  .tk span { flex: 1; display: flex; flex-direction: column; line-height: 1.25; } .tk small { font-size: 11px; opacity: .6; } .tk b { color: #f5b301; font-weight: 400; font-size: 12px; } .tk.done { opacity: .85; }
  .gq-units { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; max-height: 300px; overflow: auto; }
  .gq-unit { align-items: center; } .gq-unit span { flex: 1; display: flex; flex-direction: column; } .gq-unit small { font-size: 11px; opacity: .65; } .gq-n { flex: none; min-width: 28px; height: 28px; padding: 0 6px; border-radius: 10px; display: grid; place-items: center; font: 700 13px Unbounded, sans-serif; font-style: normal; }
  .gq-unit { display: flex; justify-content: space-between; gap: 10px; text-align: left; padding: 9px 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); color: #fff; font-size: 13.5px; cursor: pointer; }
  .gq-unit.cur { border-color: #5eead4; background: rgba(94,234,212,.1); } .gq-unit b { color: #fbbf24; letter-spacing: .1em; font-weight: 400; }
  .gq-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
  .gq-p { font-size: 13.5px; color: rgba(255,255,255,.8); line-height: 1.5; margin: 6px 0 10px; }
  .gq-top { display: flex; justify-content: space-between; align-items: center; margin: 0 34px 8px 0; font-size: 12.5px; }
  .gq-dots { display: flex; gap: 5px; } .gq-dots i { width: 9px; height: 9px; border-radius: 50%; background: rgba(255,255,255,.18); } .gq-dots i.cur { background: #a78bfa; } .gq-dots i.ok { background: #5eead4; } .gq-dots i.no { background: #fb7185; }
  .gq-q { font-size: 17px; line-height: 1.45; margin: 4px 0 14px; }
  .gq-new { text-align: center; padding: 10px 0 4px; display: flex; flex-direction: column; align-items: center; gap: 10px; } .gq-nw { font: 500 30px Unbounded, sans-serif; } .gq-nuk { font-size: 18px; color: #c4b5fd; }
  .gq-opts { display: flex; flex-direction: column; gap: 8px; }
  .gq-opt { text-align: left; padding: 11px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: #fff; font-size: 15px; cursor: pointer; }
  .gq-opt:hover { border-color: #a78bfa; } .gq-opt.sel { border-color: #facc15; background: rgba(250,204,21,.16); } .gq-opt.ok { background: rgba(94,234,212,.18); border-color: #5eead4; } .gq-opt.no { background: rgba(251,113,133,.18); border-color: #fb7185; }
  .gq-next { margin-top: 12px; min-height: 10px; }
  .gq-form { display: flex; gap: 8px; } .gq-form input { flex: 1; min-width: 0; padding: 10px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font-size: 15px; } .gq-form input.ok { border-color: #5eead4; } .gq-form input.no { border-color: #fb7185; }
  .gq-side { display: grid; gap: 4px; text-align: left; margin: 10px 0; padding: 12px 14px; border-radius: 16px; background: rgba(94,234,212,.1); border: 1px solid rgba(94,234,212,.3); font-size: 13.5px; line-height: 1.45; } .gq-side b:not(:first-child) { margin-top: 6px; } .gq-side > b { color: #5eead4; }
  .gq-result { text-align: center; } .gq-stars { font-size: 40px; letter-spacing: .1em; margin: 4px 0; } .gq-stars span { color: rgba(255,255,255,.2); display: inline-block; } .gq-stars span.on { color: #fbbf24; animation: gStar .5s both; text-shadow: 0 0 18px rgba(251,191,36,.7); }
  .gq-stars svg { width: 40px; height: 40px; vertical-align: middle; } .gq-stars span { color: rgba(255,255,255,.16); } .gq-stars span.on svg { filter: drop-shadow(0 0 10px rgba(251,191,36,.7)); } .gq-stars span:not(.on) svg { filter: none; stroke: rgba(255,255,255,.28); stroke-width: 1.2; }
  .gq-mood { font-size: 34px; line-height: 1; margin: 2px 0 4px; } .gq-mood .lxs img { width: 64px; height: 64px; }
  @keyframes gStar { from { transform: scale(.2) rotate(-40deg); opacity: 0; } to { transform: none; opacity: 1; } }
  .gq-big { font: 300 34px Unbounded, sans-serif; } .gq-miss { text-align: left; font-size: 13px; margin: 8px 0; display: flex; flex-direction: column; gap: 6px; } .gq-miss b { display: block; color: #5eead4; font-weight: 600; }
  .gq-gift { text-align: center; font-size: 22px; margin: 6px 0 12px; } .gq-gift span { font-size: 14px; color: rgba(255,255,255,.85); }
  #gHud .btn { pointer-events: auto; }
  #gHud .g-stage { top: 86px; left: 16px; padding: 7px 12px 8px 7px; min-width: 0; font-size: 12.5px; background: var(--glass-bg, rgba(24,21,46,.42)); backdrop-filter: var(--glass-blur, blur(10px) saturate(150%)); -webkit-backdrop-filter: var(--glass-blur, blur(10px) saturate(150%)); border: var(--glass-border, 1px solid rgba(255,255,255,.18)); text-shadow: 0 1px 3px rgba(0,0,0,.55); border-radius: 18px; color: #fff; box-shadow: 0 6px 18px rgba(10,12,30,.18); } /* Lana 12-17: light glass, level colour only in the small badge */
  .g-stage .gs-t { display: flex; align-items: center; gap: 8px; white-space: nowrap; } .g-stage .gs-dot { display: inline-grid; place-items: center; min-width: 28px; height: 28px; border-radius: 50%; background: var(--lc, #f472b6); color: #fff; font-weight: 800; font-size: 11.5px; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.55); } .g-stage .gs-n { opacity: .95; } .g-stage .gs-go { opacity: .75; font-size: 16px; margin-left: 2px; }
  .g-stage .gs-bar { height: 3px; border-radius: 2px; background: rgba(255,255,255,.25); margin: 6px 0 0 36px; overflow: hidden; } .g-stage .gs-bar i { display: block; height: 100%; background: var(--lc, #fff); border-radius: 2px; transition: width .6s; }
  #gHouse { position: absolute; inset: 0; display: none; pointer-events: auto; background: rgba(10,8,24,.0); transition: background .4s; }
  #gHouse.on { display: grid; place-items: center; background: rgba(10,8,24,.55); }
  #gHouse.closing { background: rgba(10,8,24,0); }
  .gh-scene { position: relative; width: min(860px, calc(100vw - 24px)); height: min(640px, calc(100vh - 40px)); border-radius: 30px; overflow: hidden; box-shadow: 0 30px 90px rgba(0,0,0,.55); border: 6px solid var(--wall); transform-origin: var(--ox) var(--oy); animation: ghIn .55s cubic-bezier(.2,.8,.2,1) both; background: #1b1530; }
  #gHouse.closing .gh-scene { animation: ghOut .45s ease both; }
  @keyframes ghIn { from { transform: scale(.12); opacity: 0; } to { transform: none; opacity: 1; } } @keyframes ghOut { to { transform: scale(.2); opacity: 0; } }
  .gh-room { position: absolute; inset: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--wall) 35%, #fff4e6) 0%, color-mix(in srgb, var(--wall) 55%, #f3dcc2) 62%); transform: scale(1.12); transition: transform 1.1s cubic-bezier(.2,.8,.2,1) .25s; }
  .gh-scene.night .gh-room { filter: brightness(.82) saturate(1.05); }
  #gHouse.open .gh-room { transform: none; }
  .gh-floor { position: absolute; left: 0; right: 0; bottom: 0; height: 30%; background: repeating-linear-gradient(90deg, #b07a4f 0 60px, #a06c44 60px 62px), #b07a4f; box-shadow: inset 0 14px 30px rgba(0,0,0,.25); }
  .gh-win { position: absolute; left: 7%; top: 12%; width: 20%; height: 34%; border-radius: 80px 80px 10px 10px; border: 8px solid #fff8ee; background: linear-gradient(#7dd3fc, #e0f2fe); box-shadow: inset 0 0 0 3px rgba(0,0,0,.06); overflow: hidden; }
  .gh-scene.night .gh-win { background: linear-gradient(#1e1b4b, #4c1d95); } .gh-win i { position: absolute; background: #fff8ee; } .gh-win i:nth-child(1) { left: 50%; top: 0; bottom: 0; width: 6px; margin-left: -3px; } .gh-win i:nth-child(2) { top: 50%; left: 0; right: 0; height: 6px; }
  .gh-win b { position: absolute; right: 12%; top: 18%; color: #fde68a; font-size: 22px; text-shadow: 0 0 12px #fde68a; }
  .gh-garland { position: absolute; left: 0; right: 0; top: 4%; display: flex; justify-content: space-around; } .gh-garland i { width: 12px; height: 16px; border-radius: 50%; background: #f472b6; box-shadow: 0 0 12px currentColor; animation: ghTw 1.4s infinite alternate; }
  .gh-garland i:nth-child(3n) { background: #fde68a; color: #fde68a; animation-delay: .4s; } .gh-garland i:nth-child(3n+1) { background: #5eead4; color: #5eead4; animation-delay: .8s; } .gh-garland i { color: #f472b6; }
  @keyframes ghTw { from { opacity: .45; } to { opacity: 1; } }
  .gh-lamp { position: absolute; left: 50%; top: 0; width: 2px; height: 16%; background: #3a3036; } .gh-lamp i { position: absolute; left: -26px; bottom: -22px; width: 54px; height: 28px; border-radius: 30px 30px 6px 6px; background: #f59e0b; box-shadow: 0 30px 90px 40px rgba(255,200,120,.45); }
  .gh-board { position: absolute; left: 33%; top: 15%; width: 34%; height: 28%; border-radius: 14px; background: #24463c; border: 8px solid #b07a4f; color: #f8fafc; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 8px; font-family: "Comic Sans MS", "Marker Felt", cursive; }
  .gh-board span { font: 600 13px Inter, sans-serif; color: #fde68a; letter-spacing: .08em; } .gh-board b { font-size: clamp(14px, 2.2vw, 22px); margin-top: 6px; font-weight: 600; }
  .gh-shelf { position: absolute; right: 6%; top: 14%; width: 20%; height: 30%; border: 7px solid #8a5a3a; border-radius: 6px; display: flex; flex-wrap: wrap; gap: 4px; padding: 6px; align-content: flex-end; background: rgba(0,0,0,.08); }
  .gh-shelf i { width: 14%; height: 40%; border-radius: 3px; background: #f472b6; } .gh-shelf i:nth-child(2n) { background: #7dd3fc; height: 34%; } .gh-shelf i:nth-child(3n) { background: #fde68a; } .gh-shelf i:nth-child(4n) { background: #a78bfa; height: 44%; }
  .gh-tree { position: absolute; right: 9%; bottom: 27%; width: 90px; height: 130px; } .gh-tree i { position: absolute; left: 50%; transform: translateX(-50%); border-left: 45px solid transparent; border-right: 45px solid transparent; border-bottom: 60px solid #1f7a4d; }
  .gh-tree i:nth-child(1) { bottom: 0; } .gh-tree i:nth-child(2) { bottom: 34px; border-left-width: 36px; border-right-width: 36px; border-bottom-color: #23895a; } .gh-tree i:nth-child(3) { bottom: 66px; border-left-width: 26px; border-right-width: 26px; border-bottom-color: #2a9c66; }
  .gh-tree b { position: absolute; left: 50%; top: -16px; transform: translateX(-50%); color: #fde68a; font-size: 26px; text-shadow: 0 0 14px #fde68a; }
  .gh-plant { position: absolute; right: 10%; bottom: 27%; width: 46px; height: 46px; border-radius: 6px 6px 14px 14px; background: #c2410c; } .gh-plant i { position: absolute; left: -14px; bottom: 36px; width: 74px; height: 64px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #4ade80, #15803d); }
  .gh-desk { position: absolute; left: 36%; bottom: 22%; width: 30%; height: 14%; border-radius: 10px; background: #8a5a3a; box-shadow: 0 10px 0 #6b4429; }
  .gh-npc, .gh-me { position: absolute; bottom: 30%; width: 70px; height: 120px; } .gh-npc { left: 46%; transform: translateY(20px); opacity: 0; transition: .5s .8s; } #gHouse.open .gh-npc { transform: none; opacity: 1; }
  .gh-npc .h, .gh-me .h { position: absolute; left: 15px; top: 0; width: 40px; height: 40px; border-radius: 50%; background: #f1c9a5; box-shadow: inset 0 10px 0 #4a3228; } .gh-npc .b, .gh-me .b { position: absolute; left: 6px; top: 40px; width: 58px; height: 64px; border-radius: 24px 24px 8px 8px; background: var(--c); }
  .gh-me { left: 20%; bottom: 14%; transform: translateX(-160px); transition: transform .9s cubic-bezier(.2,.8,.2,1) .35s; } #gHouse.open .gh-me { transform: none; } .gh-me .b { background: #a78bfa; } .gh-me .h { box-shadow: inset 0 10px 0 #5a3a2a, 0 -8px 0 -2px #f472b6; }
  .gh-door { position: absolute; top: 0; bottom: 0; width: 50%; background: linear-gradient(90deg, color-mix(in srgb, var(--wall) 70%, #000), var(--wall)); transition: transform .8s cubic-bezier(.6,.05,.3,1); z-index: 3; box-shadow: inset 0 0 0 14px rgba(255,255,255,.08); }
  .gh-door i { position: absolute; top: 50%; width: 14px; height: 14px; border-radius: 50%; background: #fbbf24; box-shadow: 0 0 10px #fbbf24; }
  .gh-door.l { left: 0; transform-origin: left center; } .gh-door.l i { right: 22px; } .gh-door.r { right: 0; transform-origin: right center; background: linear-gradient(270deg, color-mix(in srgb, var(--wall) 70%, #000), var(--wall)); } .gh-door.r i { left: 22px; }
  .gh-scene { perspective: 1200px; } #gHouse.open .gh-door.l { transform: rotateY(-100deg); } #gHouse.open .gh-door.r { transform: rotateY(100deg); }
  .gh-arch { position: absolute; left: 50%; top: 18px; transform: translateX(-50%); z-index: 4; padding: 8px 20px; border-radius: 999px; background: linear-gradient(135deg,#f472b6,#c084fc); color: #fff; font: 700 15px Unbounded, sans-serif; box-shadow: 0 8px 24px rgba(244,114,182,.5); transition: opacity .4s .6s; }
  #gHouse.open .gh-arch { opacity: 0; }
  .gh-content.gq { position: absolute; left: auto; right: 18px; bottom: 18px; top: 18px; width: min(400px, calc(100% - 36px)); max-height: none; z-index: 5; }
  @media (max-width: 700px) { .gh-content.gq { left: 10px; right: 10px; top: auto; bottom: 10px; width: auto; max-height: 74%; padding-bottom: 0; } .gh-content .gq-units { max-height: none; overflow: visible; } .gh-content .gq-row { position: sticky; bottom: 0; z-index: 2; margin: 0 -20px; padding: 10px 20px 14px; background: linear-gradient(180deg, rgba(18,16,34,0), rgba(18,16,34,.92) 30%); } /* Lana 12-17: on the phone the Start button was hidden below the room frame */ .gh-board { left: 30%; width: 44%; } .gh-shelf:not(.emo) { display: none; } .gh-shelf.emo { top: 3%; right: 3%; width: 34%; height: 16%; border-width: 4px; } }
  #backCity { position: fixed; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 30; padding: 10px 20px; border-radius: 99px; border: 0; font: 600 13px Inter, sans-serif; color: #1b1530; background: linear-gradient(135deg,#a78bfa,#7dd3fc,#5eead4); box-shadow: 0 10px 30px rgba(0,0,0,.3); cursor: pointer; }
  @media (max-width: 640px) { .g-hint { bottom: auto; top: 84px; font-size: 12px; } .gq { right: 8px; left: 8px; bottom: 8px; width: auto; } .g-tools #gMe { display: none; } }
  `; document.head.appendChild(css);

  /* "back to the city" button after a quest sent her to a normal lesson */
  const back = document.createElement("button"); back.id = "backCity"; back.textContent = "← Назад у місто"; back.hidden = true; back.onclick = () => { try { sessionStorage.removeItem("lana-fromcity"); } catch (e) {} go("play"); }; document.body.appendChild(back);
  const onRoute = () => { const h = location.hash.replace(/^#/, ""); const playing = h.split("~")[0] === "play"; if (!playing) leave(); let from = false; try { from = sessionStorage.getItem("lana-fromcity") === "1"; } catch (e) {} back.hidden = playing || !from || h === "" || h === "home"; };
  addEventListener("hashchange", onRoute); onRoute();
  if (location.hash.replace(/^#/, "").split("~")[0] === "play") A.reroute?.();
})();
