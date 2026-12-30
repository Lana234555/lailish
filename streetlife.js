/* streetlife.js — «Грати в місті» becomes a living game (Lana 12-18: «гра в місті має бути цікавою»).
   1) Street events: every minute or two a passer-by talks to you in real spoken English. Answer within 15 s.
      A right answer gives coins and raises that district's reputation (5 and 10 give a bonus).
   2) Mission of the day: 3 errands in different places of the city, flags on the map, a chest at the end.
   3) Phrase stars: 10 stars hidden around the city every day. Walk into one, say what the phrase means, it counts for «Фрази цілком».
   4) Level boss: a gate in every level district. 10 quick questions from that level, 3 lives, 90 seconds, 7+ wins.
   Plugs into game.js through APP.GAME.ui. Draws its pins as small DOM elements over the canvas (city.js untouched).
   All UI is the locked phone glass; Ukrainian is hidden until tapped (class tuk). */
(() => {
  const A = window.APP; if (!A) return;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const E = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const speak = t => { try { A.speak && A.speak(t, false); } catch (e) {} };
  const myLevel = () => { try { const l = A.gLevel && A.gLevel(); if (LV.includes(l)) return l; } catch (e) {} return "A1"; };

  /* ---------- 1. street events: [who, line, uk, right, wrong, wrong, why] ---------- */
  const EV = {
    A1: [
      ["Tourist Ben", "Excuse me, where is the bus stop?", "Перепрошую, де автобусна зупинка?", "It's over there, next to the café.", "I am a bus stop.", "Yes, I like buses.", "Коли питають «де?», відповідаємо місцем: over there, next to…"],
      ["Kid Lily", "Hi! What's your name?", "Привіт! Як тебе звати?", "Hi! I'm Lana. And you?", "I have a name.", "My name are Lana.", "Природно сказати I'm … і спитати у відповідь And you?"],
      ["Barista Tom", "What would you like?", "Що б ти хотіла?", "A hot chocolate, please.", "I like what.", "Yes, please, a coffee you.", "Замовляємо просто: назва + please."],
      ["Neighbour Ann", "Nice day, isn't it?", "Гарний день, правда?", "Yeah, it's lovely!", "No, I am day.", "It is a nice, yes I.", "На small talk відповідають коротко й тепло: Yeah, it's lovely!"],
      ["Old man Joe", "Sorry, what time is it?", "Перепрошую, котра година?", "It's half past three.", "I have time.", "Yes, it is time.", "Час: It's + година. half past three = пів на четверту."],
      ["Girl with a dog", "Do you like dogs?", "Ти любиш собак?", "Yes, I love them! He's so cute.", "Yes, I am a dog.", "No, I like dog very.", "Do you like…? → Yes, I love them / No, not really."]
    ],
    A2: [
      ["Tourist Kim", "Could you tell me how to get to the station?", "Підкажіть, як дійти до вокзалу?", "Sure, go straight and turn left at the lights.", "Yes, I could tell you.", "The station is go left.", "Маршрут: go straight, turn left at the lights."],
      ["Musician Leo", "Have you ever played the guitar?", "Ти колись грала на гітарі?", "Not yet, but I'd love to learn.", "Yes, I ever played.", "I have play guitar yesterday.", "Have you ever…? → Not yet / Yes, I have. Без ever у відповіді."],
      ["Shop girl Sara", "Can I help you with anything?", "Чим можу допомогти?", "I'm just looking, thanks.", "Yes, you can help anything.", "No, help me not.", "Класична фраза в магазині: I'm just looking, thanks."],
      ["Runner Max", "Sorry, did I bump into you?", "Вибач, я тебе зачепив?", "No worries, I'm fine!", "Yes, you bumped me into.", "Sorry, I am bump.", "No worries = «нічого страшного», дуже розмовне."],
      ["Artist Nina", "What are you doing this weekend?", "Що робиш на вихідних?", "I'm going to draw in the park.", "I do weekend.", "I going draw park.", "Плани: I'm going to + дія."],
      ["Courier Dan", "Is this Baker Street?", "Це Бейкер-стріт?", "No, it's the next one on the right.", "No, it is street.", "Yes, it Baker.", "the next one on the right = наступна праворуч."]
    ],
    B1: [
      ["Tourist Eva", "I think I'm lost. Do you know this area?", "Здається, я загубилася. Ти знаєш цей район?", "A bit. Where are you trying to get to?", "Yes, I know this area very much.", "You are lost, yes.", "Спитати, куди людина йде: Where are you trying to get to?"],
      ["Coder Raj", "My laptop just died. Is there anywhere to charge it?", "Ноут сів. Де тут можна зарядити?", "The café on the corner has sockets.", "Your laptop is died.", "Charge it anywhere you want it.", "died про техніку = сів, вимкнувся. sockets = розетки."],
      ["Singer Mia", "If you could see any band live, who would it be?", "Якби могла побачити будь-який гурт наживо, який би це був?", "Probably Coldplay, their shows look amazing.", "I would see band live, yes.", "If I can, I will saw them.", "If you could…, who would…? → відповідаємо would/probably."],
      ["Waiter Paul", "Are you ready to order, or do you need a minute?", "Готова замовити чи потрібна хвилинка?", "Could I have a minute, please?", "I need minute ordering.", "Yes, I am ready to minute.", "Ввічливо попросити час: Could I have a minute?"],
      ["Neighbour Lucy", "I haven't seen you around for ages!", "Сто років тебе не бачила!", "I know, I've been so busy lately.", "Yes, you haven't see me.", "I am around for ages.", "for ages = дуже довго. I've been so busy lately — природна відповідь."],
      ["Student Ola", "Do you mind if I sit here?", "Можна я тут сяду?", "Not at all, go ahead.", "Yes, I mind, sit.", "No, you can't mind.", "Do you mind…? → Not at all = «звісно, сідай»."]
    ],
    B2: [
      ["Designer Zoe", "I'm torn between two logos. Mind having a look?", "Не можу вибрати з двох логотипів. Глянеш?", "Sure, I'd go with the simpler one.", "I am torn too, mind.", "Have a look is good logo.", "torn between = вагаюся між. I'd go with… = я б обрала…"],
      ["Tourist Tim", "Is it worth visiting the old town?", "Чи варто йти в старе місто?", "Definitely, it's well worth it at sunset.", "Yes, it worth visit.", "It's worth to visit.", "worth + -ing або well worth it."],
      ["DJ Kai", "The gig got cancelled last minute. Can you believe it?", "Концерт скасували в останню мить. Уявляєш?", "No way! That's so annoying.", "Yes, I can believe cancelled.", "The gig is last minute.", "No way! = «та ну!». Емоційна реакція звучить природно."],
      ["Manager Rob", "Could you cover my shift on Friday?", "Зможеш вийти за мене в п'ятницю?", "I'd love to help, but I've already got plans.", "Yes, I cover your shift on.", "I can't cover, sorry Friday.", "Ввічлива відмова: I'd love to, but…"],
      ["Neighbour Kate", "You look like you've had a long day.", "Схоже, у тебе був довгий день.", "Tell me about it! I'm exhausted.", "Yes, I look a long day.", "I had long a day.", "Tell me about it! = «і не кажи!»."],
      ["Photographer Ali", "Would you mind if I took a photo of your sketch?", "Можна сфотографувати твій скетч?", "Go for it, I'm flattered!", "Yes, I would mind take.", "Photo is sketch, okay.", "Go for it = «давай!», I'm flattered = мені приємно."]
    ],
    C1: [
      ["Journalist Ian", "What's your take on learning languages through games?", "Яка твоя думка про вивчення мов через ігри?", "Honestly, I think it makes things stick much better.", "My take is games learning.", "I take it languages.", "What's your take on…? = твоя думка. stick = запам'ятовуватися."],
      ["Startup founder Lia", "We're looking for someone to revamp our website. Interested?", "Шукаємо, хто оновить наш сайт. Цікаво?", "Could be! What did you have in mind?", "Yes, revamp me.", "I am interesting.", "Interested (зацікавлена), не interesting. What did you have in mind? = що ви задумали?"],
      ["Critic Hugo", "That mural is a bit over the top, don't you think?", "Цей мурал трохи занадто, не думаєш?", "Maybe, but I kind of like how bold it is.", "Yes, it is on the top.", "I don't think over.", "over the top = занадто, перебір. kind of = трохи, якось."],
      ["Colleague Meg", "I'm swamped. Any chance you could lend a hand?", "Я завалена роботою. Допоможеш?", "Sure, what needs doing first?", "I'm swamped too hand.", "Yes, I lend my hand you.", "swamped = завалена справами. lend a hand = допомогти."],
      ["Tourist Omar", "Is this neighbourhood always this lively?", "Цей район завжди такий жвавий?", "Pretty much, especially on weekends.", "Yes, it lives always.", "Lively is this always.", "Pretty much = майже завжди, розмовне."],
      ["Musician Ivy", "I've been meaning to ask, do you produce your own tracks?", "Давно хотіла спитати: ти сама робиш треки?", "I dabble a bit, nothing serious yet.", "Yes, I meaning to produce.", "I am produce tracks.", "I've been meaning to… = давно збиралася. dabble = пробувати потроху."]
    ],
    C2: [
      ["Professor Grey", "Some say slang is ruining English. Would you agree?", "Кажуть, сленг псує англійську. Погоджуєшся?", "Not really, languages have always evolved that way.", "Yes, slang ruin agree.", "I would agree ruining.", "Not really = не зовсім. Аргумент: languages have always evolved."],
      ["Editor Rose", "Your draft's brilliant, but the ending falls a bit flat.", "Чернетка класна, але фінал трохи слабкий.", "Fair point, I'll punch it up a bit.", "The ending is flat on floor.", "I fall flat, sorry.", "falls flat = не спрацьовує. punch it up = зробити яскравішим."],
      ["Investor Ken", "So, what sets your app apart from the rest?", "Чим твій застосунок вирізняється?", "It's built around real conversations, not drills.", "It sets apart the rest.", "My app is apart.", "sets apart = вирізняє. Відповідаємо суттю."],
      ["Comedian Sam", "Don't take this the wrong way, but you sound American.", "Не сприйми неправильно, але звучиш як американка.", "None taken! I've watched way too many sitcoms.", "I take it the wrong way.", "Yes, I sound wrong.", "None taken = «я не ображаюся». way too many = аж надто багато."],
      ["Curator Elsa", "Abstract art leaves me cold, to be honest.", "Чесно, абстракція мене не чіпляє.", "Fair enough, it's definitely an acquired taste.", "Me cold too, honest.", "Art is leaving cold.", "leaves me cold = не чіпляє. acquired taste = смак, до якого треба звикнути."],
      ["Friend Nick", "You've been burning the midnight oil, haven't you?", "Ти знову сиділа до ночі, так?", "Guilty as charged. Deadline's tomorrow.", "Yes, I burned oil.", "No, midnight is oil.", "burn the midnight oil = працювати до ночі. Guilty as charged = винна, визнаю."]
    ]
  };

  /* ---------- 2. missions of the day: { t: title, s: [[place, who, line, uk, right, wrong, wrong, why] ×3] } ---------- */
  const MS = {
    A1: [
      { t: "Ранок у місті", s: [
        ["Пекарня", "Baker Tom", "Good morning! What can I get you?", "Доброго ранку! Що тобі дати?", "A croissant, please.", "I get you morning.", "Yes, good croissant.", "Замовлення: назва + please."],
        ["Кіоск", "Seller Jo", "That's two pounds fifty.", "Це два фунти п'ятдесят.", "Here you are.", "Two is fifty.", "Yes, pounds.", "Here you are = «ось, тримайте», коли даєш гроші."],
        ["Парк", "Mum with a pram", "Excuse me, is this seat free?", "Вибачте, це місце вільне?", "Yes, sure. Sit down.", "I am free.", "Seat is yes.", "Yes, sure — коротко й ввічливо."]] },
      { t: "Новий друг", s: [
        ["Школа", "Teacher Amy", "Are you new here?", "Ти тут нова?", "Yes, I am. I'm Lana.", "Yes, I new.", "No, here is new.", "Коротка відповідь: Yes, I am."],
        ["Кав'ярня", "Girl Mia", "Do you want to sit with me?", "Хочеш сісти зі мною?", "Sure, thank you!", "I want sit.", "Yes, with me.", "Sure, thank you! — дружня згода."],
        ["Музика", "Boy Leo", "What music do you like?", "Яку музику ти любиш?", "I like pop and rock.", "I am music.", "Yes, I like.", "Відповідаємо прямо: I like + жанр."]] }
    ],
    A2: [
      { t: "Похід по справах", s: [
        ["Аптека", "Pharmacist Ed", "How can I help?", "Чим допомогти?", "I've got a headache. Have you got anything for it?", "I help headache.", "Headache is have.", "I've got a… = у мене… Have you got anything for it?"],
        ["Пошта", "Clerk Sue", "Where would you like to send it?", "Куди хочете відправити?", "To Ukraine, please.", "I would send like.", "Yes, send it.", "Коротко: To + країна, please."],
        ["Таксі", "Driver Raj", "Where to?", "Куди їдемо?", "To the station, please. How long will it take?", "Where is to.", "I to station.", "Where to? — дуже розмовне «куди?»."]] },
      { t: "День артистки", s: [
        ["Магазин фарб", "Seller Kim", "Are you looking for anything special?", "Шукаєте щось особливе?", "Yes, some watercolours for beginners.", "I look special.", "Anything is special.", "for beginners = для початківців."],
        ["Галерея", "Guide Ann", "Have you been here before?", "Ви тут уже були?", "No, it's my first time.", "Yes, I been.", "I have be here.", "it's my first time = я вперше."],
        ["Кав'ярня", "Barista Sam", "Eat in or take away?", "Тут чи з собою?", "Take away, please.", "Eat take.", "In, way.", "Eat in or take away? — питання в кожній кав'ярні."]] }
    ],
    B1: [
      { t: "Пошук квартири", s: [
        ["Агенція", "Agent Lisa", "What kind of place are you looking for?", "Яке житло шукаєте?", "Something small near the centre, ideally with a balcony.", "I look a place kind.", "Kind place, yes.", "ideally = в ідеалі. Опис: small, near the centre."],
        ["Квартира", "Landlord Bob", "The rent includes bills. Any questions?", "Оренда з комуналкою. Питання?", "Is it okay to have a cat here?", "Bills are question.", "Yes, the rent.", "Is it okay to…? = чи можна…?"],
        ["Банк", "Clerk Nia", "How would you like to pay the deposit?", "Як хочете оплатити депозит?", "By card, if that's alright.", "I like pay.", "Deposit is card.", "if that's alright = якщо можна."]] },
      { t: "Студія звукозапису", s: [
        ["Студія", "Producer Max", "Have you recorded vocals before?", "Ти вже записувала вокал?", "Only at home, so I'm a bit nervous.", "Yes, I recorded before vocals.", "Vocals are before.", "a bit nervous = трохи хвилююся."],
        ["Студія", "Producer Max", "Could you sing it a bit softer this time?", "Заспіваєш цього разу м'якше?", "Sure, let me try again.", "I could softer.", "Time is soft.", "let me try again = дай спробую ще."],
        ["Кафе", "Friend Ola", "So, how did the session go?", "Ну, як пройшов запис?", "Better than I expected!", "It go session.", "The session is how.", "better than I expected = краще, ніж я чекала."]] }
    ],
    B2: [
      { t: "Співбесіда", s: [
        ["Офіс", "Recruiter Jen", "Tell me a bit about yourself.", "Розкажіть трохи про себе.", "I'm a web developer with a passion for design.", "I tell bit myself.", "Yourself is me.", "a passion for = захоплення чимось."],
        ["Офіс", "Team lead Ari", "How do you handle tight deadlines?", "Як ви справляєтеся з дедлайнами?", "I break the work into small steps and prioritise.", "I handle deadlines tight.", "Deadlines handle me.", "prioritise = розставляти пріоритети."],
        ["Вулиця", "Friend Kate", "So? Did you nail the interview?", "Ну? Розірвала співбесіду?", "I think so, fingers crossed!", "I nailed a nail.", "Interview is nail.", "nail it = зробити блискуче. fingers crossed = тримаю кулаки."]] },
      { t: "Виставка малюнків", s: [
        ["Галерея", "Curator Lu", "We have space for one more piece. Want to submit something?", "Є місце ще для однієї роботи. Подасиш щось?", "I'd love to! Is there a deadline?", "I want submit space.", "Piece is one more.", "I'd love to! — радісна згода."],
        ["Друкарня", "Printer Joe", "Matte or glossy finish?", "Матовий чи глянцевий друк?", "Matte, it looks more elegant.", "Finish is glossy matte.", "I finish matte.", "Вибір + коротке пояснення."],
        ["Галерея", "Visitor Pat", "Is this yours? It's stunning!", "Це твоє? Неймовірно!", "Aw, thank you, that means a lot.", "Yes, it is stunning me.", "Stunning is mine.", "that means a lot = для мене це багато значить."]] }
    ],
    C1: [
      { t: "Переговори з клієнтом", s: [
        ["Офіс", "Client Dev", "The budget's tighter than we thought. Any wiggle room?", "Бюджет менший, ніж думали. Є простір для маневру?", "We could scale back the animations to keep costs down.", "Wiggle is room.", "Budget is tight thought.", "wiggle room = простір для маневру. scale back = скоротити."],
        ["Кав'ярня", "Partner Ivy", "Do you reckon they'll go for it?", "Думаєш, вони погодяться?", "I reckon so, as long as we deliver on time.", "They go for it reckon.", "I reckon they going.", "reckon = вважати (розм.). as long as = за умови, що."],
        ["Офіс", "Client Dev", "Alright, you've got yourself a deal.", "Гаразд, домовилися.", "Brilliant, I'll send the contract over today.", "I got deal myself.", "Deal is yourself.", "send over = надіслати."]] },
      { t: "Подкаст про мистецтво", s: [
        ["Студія", "Host Ray", "What got you into illustration in the first place?", "Що взагалі привело тебе до ілюстрації?", "Honestly, comics I read as a kid.", "In the first place illustration.", "Got me into it place.", "in the first place = взагалі, з самого початку."],
        ["Студія", "Host Ray", "Do you ever hit a creative block?", "У тебе бувають творчі блоки?", "All the time, so I just switch to something else for a bit.", "I hit the block.", "Creative is block ever.", "switch to = перемкнутися на."],
        ["Вулиця", "Fan Lea", "Loved the podcast! Any plans for a second episode?", "Класний подкаст! Буде другий випуск?", "Watch this space!", "Plans are episode.", "Yes, I love podcast.", "Watch this space! = «слідкуй за новинами»."]] }
    ],
    C2: [
      { t: "Конференція", s: [
        ["Зала", "Moderator Ruth", "Your talk was thought-provoking. Care to elaborate on the last point?", "Доповідь змушує думати. Розкриєте останню думку?", "Gladly. In a nutshell, context beats memorisation.", "I care elaborate.", "Point is last.", "In a nutshell = якщо коротко. beats = перемагає."],
        ["Фоє", "Skeptic Lou", "Isn't that a bit of a sweeping generalisation?", "Хіба це не надто широке узагальнення?", "Fair challenge, though the research largely backs it up.", "Sweeping is a broom.", "Generalisation is a bit.", "backs it up = підтверджує."],
        ["Бар", "Speaker Jay", "Well, you certainly held your own up there.", "Ти точно не розгубилася на сцені.", "Thanks, I was quaking in my boots, to be fair.", "I held my own up.", "Up there is certain.", "held your own = гідно трималася. quaking in my boots = тремтіла від страху."]] },
      { t: "Нічне місто", s: [
        ["Джаз-клуб", "Singer Bea", "This next song is a deep cut. Bet you've never heard it.", "Наступна пісня рідкісна. Б'юся об заклад, ти її не чула.", "Try me, I'm a sucker for obscure jazz.", "I bet I heard.", "Deep is cut song.", "Try me = перевір мене. a sucker for = обожнюю."],
        ["Таксі", "Driver Mo", "Rough night or a good one?", "Важкий вечір чи добрий?", "The best kind, I'm running on fumes now though.", "Night is rough good.", "I am rough.", "running on fumes = на останніх силах."],
        ["Дім", "Neighbour Gil", "Burning the candle at both ends again?", "Знову гориш на роботі й на гулянках?", "Guilty, but it was worth every minute.", "Candle is burning ends.", "I burn candle.", "burn the candle at both ends = виснажувати себе."]] }
    ]
  };

  /* ---------- state ---------- */
  const G = () => A.GAME && A.GAME.ui; const S = () => G() && G().st();
  const gst = () => { const g = S(); g.street = g.street || { rep: {}, day: "", mis: null, stars: null, boss: {}, ev: 0 }; const s = g.street; if (s.day !== today()) { s.day = today(); s.mis = null; s.stars = null; s.evDay = 0; } return s; };
  const save = () => { try { G().persist(); } catch (e) {} };

  /* ---------- pins layer over the canvas ---------- */
  let layer = null, chip = null, raf = 0, playT = 0, nextEv = 40, last = 0, evOn = false, skips = 0;
  const css = `
  #slLayer { position: absolute; inset: 0; pointer-events: none; z-index: 2; }
  #gHud.in-house #slLayer, #gHud.in-house #slChips { display: none; }
  .sl-pin { position: absolute; transform: translate(-50%, -100%); pointer-events: auto; cursor: pointer; text-align: center; border: 0; background: none; padding: 0; color: #fff; font: 600 11px Inter, system-ui, sans-serif; }
  .sl-pin b { display: grid; place-items: center; width: 30px; height: 30px; margin: auto; border-radius: 50%; background: #fbbf24; color: #1b1530; font: 800 13px Inter, system-ui, sans-serif; border: 2px solid #fff; box-shadow: 0 0 14px rgba(251,191,36,.9); animation: slBob 2.4s ease-in-out infinite; }
  /* Lana 12-21 (variant B): mission steps = violet footprint tags «👣 1/3», never like the round/crystal lesson pins */
  .sl-pin:not(.sl-gate) b { width: auto; height: 26px; padding: 0 10px 0 8px; border-radius: 13px; background: #a66bff; color: #fff; border: 1.5px solid rgba(255,255,255,.9); box-shadow: 0 0 12px #a66bff; display: inline-flex; gap: 5px; align-items: center; font-size: 12px; }
  .sl-pin:not(.sl-gate) b::before { content: ""; width: 15px; height: 15px; background: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cellipse cx='8' cy='7' rx='3' ry='4.2'/%3E%3Cellipse cx='8' cy='14.5' rx='2.2' ry='1.8'/%3E%3Cellipse cx='16' cy='10' rx='3' ry='4.2'/%3E%3Cellipse cx='16' cy='17.5' rx='2.2' ry='1.8'/%3E%3C/svg%3E") center/contain no-repeat; }
  .sl-pin:not(.sl-gate) b::after { content: "/3"; opacity: .75; margin-left: -4px; }
  .sl-pin.lock:not(.sl-gate) b { background: #4b5563; box-shadow: none; }
  .sl-pin.done b { background: #4ade80; box-shadow: 0 0 10px rgba(74,222,128,.8); } .sl-pin.lock b { background: #6b7280; box-shadow: none; animation: none; }
  .sl-pin small { display: block; margin-top: 3px; padding: 2px 8px; border-radius: 99px; background: rgba(24,21,46,.62); border: 1px solid rgba(255,255,255,.18); white-space: nowrap; text-shadow: 0 1px 2px rgba(0,0,0,.5); }
  .sl-star { position: absolute; transform: translate(-50%, -50%); pointer-events: auto; cursor: pointer; width: 34px; height: 34px; display: grid; place-items: center; border: 0; background: none; padding: 0; animation: slTw 2s ease-in-out infinite; }
  .sl-star svg { width: 24px; height: 24px; filter: drop-shadow(0 0 7px rgba(253,230,138,.95)); }
  .sl-gate b { background: var(--lc, #a78bfa); color: #fff; width: 34px; height: 34px; box-shadow: 0 0 16px var(--lc, #a78bfa); animation: none; } .sl-gate b svg { width: 18px; height: 18px; }
  .sl-gate.won b { box-shadow: 0 0 0 3px #fde68a, 0 0 16px var(--lc); }
  .sl-bub { position: absolute; transform: translate(-50%, -100%); max-width: 230px; padding: 9px 12px; border-radius: 16px 16px 16px 4px; pointer-events: none; color: #fff; font: 600 13px/1.35 Inter, system-ui, sans-serif; text-shadow: 0 1px 3px rgba(0,0,0,.55);
    background: var(--glass-bg, rgba(24,21,46,.38)); backdrop-filter: var(--glass-blur, blur(6px) saturate(140%)); -webkit-backdrop-filter: var(--glass-blur, blur(6px) saturate(140%)); border: var(--glass-border, 1px solid rgba(255,255,255,.18)); animation: slIn .35s ease both; }
  #slChips { position: absolute; left: 16px; display: flex; flex-direction: column; gap: 6px; pointer-events: none; z-index: 3; }
  #slChips button { pointer-events: auto; align-self: flex-start; display: flex; align-items: center; gap: 8px; padding: 6px 12px 6px 6px; border-radius: 999px; color: #fff; font: 600 12.5px Inter, system-ui, sans-serif; cursor: pointer; text-shadow: 0 1px 3px rgba(0,0,0,.55);
    background: var(--glass-bg, rgba(24,21,46,.38)); backdrop-filter: var(--glass-blur, blur(6px) saturate(140%)); -webkit-backdrop-filter: var(--glass-blur, blur(6px) saturate(140%)); border: var(--glass-border, 1px solid rgba(255,255,255,.18)); }
  #slChips i { font-style: normal; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #fbbf24; color: #1b1530; font-weight: 800; font-size: 11px; text-shadow: none; } #slChips i.st { background: #fde68a; }
  @media (max-width: 720px) { #slChips { left: 8px; } }
  #slChips.tr { align-items: flex-end; } #slChips.tr button { align-self: flex-end; }
  /* Lana 12-18: level card, city buttons and mission chips get the same light frost as every card, so they read over the city */
  #gHud .g-stats, #gHud .g-tools, #slChips button { -webkit-backdrop-filter: blur(10px) saturate(140%) !important; backdrop-filter: blur(10px) saturate(140%) !important; text-shadow: 0 1px 3px rgba(0,0,0,.55); }
  #slChips button { background-color: rgba(24,21,46,.5) !important; }
  .sl-timer { height: 5px; border-radius: 3px; background: rgba(255,255,255,.18); overflow: hidden; margin: 2px 0 12px; } .sl-timer i { display: block; height: 100%; background: linear-gradient(90deg, #fbbf24, #f472b6); transition: width .25s linear; }
  .sl-why { margin: 10px 0 4px; padding: 10px 12px; border-radius: 12px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); font-size: 13px; line-height: 1.45; }
  .sl-rep { display: flex; align-items: center; gap: 8px; font-size: 12px; opacity: .9; margin-top: 10px; } .sl-rep .bar { flex: 1; height: 5px; border-radius: 3px; background: rgba(255,255,255,.18); overflow: hidden; } .sl-rep .bar i { display: block; height: 100%; background: #fbbf24; }
  .sl-steps { display: flex; flex-direction: column; gap: 6px; margin: 10px 0 12px; } .sl-step { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.04); font-size: 13.5px; }
  .sl-step i { font-style: normal; flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #fbbf24; color: #1b1530; font-weight: 800; font-size: 12px; } .sl-step.done i { background: #4ade80; } .sl-step.lock { opacity: .55; } .sl-step.lock i { background: #6b7280; color: #fff; }
  .sl-step small { display: block; font-size: 11px; opacity: .7; }
  .sl-boss-top { padding-right: 40px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 13px; } .sl-hearts { letter-spacing: 3px; color: #fb7185; font-size: 16px; } .sl-hearts .off { color: rgba(255,255,255,.25); }
  @keyframes slBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  @keyframes slTw { 0%,100% { transform: translate(-50%,-50%) scale(1); } 50% { transform: translate(-50%,-50%) scale(1.15) rotate(8deg); } }
  @keyframes slIn { from { opacity: 0; transform: translate(-50%, -80%); } }
  html.app-paused .sl-pin b, html.app-paused .sl-star { animation-play-state: paused; }`;
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.8 6 6.6.7-5 4.5 1.4 6.5L12 17l-5.8 3.2 1.4-6.5-5-4.5 6.6-.7z" fill="#fde68a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>';
  const SWORD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/></svg>';

  function ensure() {
    const hud = G() && G().hud(); if (!hud) return false;
    if (!document.getElementById("slCss")) { const st = document.createElement("style"); st.id = "slCss"; st.textContent = css; document.head.appendChild(st); }
    if (!layer || !layer.isConnected) { layer = document.createElement("div"); layer.id = "slLayer"; hud.prepend(layer); layer.onclick = onPin; }
    if (!chip || !chip.isConnected) { chip = document.createElement("div"); chip.id = "slChips"; hud.appendChild(chip); chip.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.k === "mis") missionCard(); else starCard(); }; }
    return true;
  }

  /* walkable random points, seeded per day */
  function spots(n, seed, near) {
    const r = rng(hash(seed)), out = [], wa = A.GAME.walkAt, WS = (A.City && A.City.world && A.City.world.WS) || 40;
    for (let k = 0; k < 4000 && out.length < n; k++) {
      let x, y; if (near) { x = near[0] + (r() - .5) * near[2]; y = near[1] + (r() - .5) * near[2]; } else { x = 1 + r() * (WS - 2); y = 1 + r() * (WS - 2); }
      try { if (!wa(x, y)) continue; } catch (e) { continue; }
      if (out.some(p => Math.hypot(p[0] - x, p[1] - y) < (near ? 3 : 4))) continue; out.push([+x.toFixed(2), +y.toFixed(2)]); }
    return out;
  }
  function mission() {
    const s = gst(); if (s.mis) return s.mis;
    const lv = myLevel(), list = MS[lv] || MS.A1, m = list[hash(today() + lv) % list.length], c = G().distCenter(lv) || [20, 20];
    const pts = spots(3, "mis" + today() + lv, [c[0], c[1], 11]);
    s.mis = { lv, t: m.t, i: list.indexOf(m), pts, done: 0, paid: 0 }; save(); return s.mis;
  }
  const misData = m => (MS[m.lv] || MS.A1)[m.i] || MS.A1[0];
  function stars() { const s = gst(); if (s.stars) return s.stars; s.stars = { pts: spots(10, "st" + today()), got: [] }; save(); return s.stars; }

  /* ---------- draw pins every frame (cheap: a few DOM nodes) ---------- */
  const pool = new Map();
  function node(key, cls, html) { let n = pool.get(key); if (!n) { n = document.createElement("button"); n.type = "button"; n.dataset.key = key; layer.appendChild(n); pool.set(key, n); } if (n.className !== cls) n.className = cls; if (n._h !== html) { n.innerHTML = html; n._h = html; } n._seen = 1; return n; }
  function place(n, x, y, z) { const p = A.City.project(x, y, z || 0); n.style.left = p[0] + "px"; n.style.top = p[1] + "px"; }
  /* QA 12-30: mission tags and the boss gate never stand on top of a «?»/stage pin, its label, the hero's name tag or each other:
     try the spot itself, then a few nearby spots, and take the first free one */
  let OBS = [];
  function obstacles() { const o = []; try { for (const m of A.GAME.markers()) if (m.sx != null && m.sy != null) o.push([m.sx - 24, m.sy - 30, m.sx + 24, m.sy + 40]); } catch (e) {}
    try { const [px, py] = A.GAME.pos(), q = A.City.project(px, py, 0); o.push([q[0] - 32, q[1] - 78, q[0] + 32, q[1] + 6]); } catch (e) {} return o; }
  const OFFS = [[0, 0], [0, -46], [56, -18], [-56, -18], [0, 46], [74, 18], [-74, 18], [0, -92], [96, -40], [-96, -40]];
  function placeFree(n, x, y) { const p = A.City.project(x, y, 0), w = n.offsetWidth || 64, h = n.offsetHeight || 44;
    const box = (dx, dy) => [p[0] + dx - w / 2, p[1] + dy - h, p[0] + dx + w / 2, p[1] + dy], hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    let best = OFFS[0]; for (const d of OFFS) { const b = box(d[0], d[1]); if (!OBS.some(o => hit(b, o))) { best = d; break; } }
    const b = box(best[0], best[1]); OBS.push(b); n.style.left = (p[0] + best[0]) + "px"; n.style.top = (p[1] + best[1]) + "px"; }
  function drawPins() {
    for (const n of pool.values()) n._seen = 0;
    const far = G().zoom() <= .75, m = mission(), md = misData(m), st = stars(), lv = myLevel(), sv = gst();
    OBS = obstacles();
    if (!far) {
      m.pts.forEach((p, k) => { if (k < m.done) return; const cls = "sl-pin" + (k === m.done ? "" : " lock"); placeFree(node("m" + k, cls, `<b>${k + 1}</b><small>${E(md.s[k][0])}</small>`), p[0], p[1]); });
      st.pts.forEach((p, k) => { if (st.got.includes(k)) return; place(node("s" + k, "sl-star", STAR), p[0], p[1], .6); });
    }
    const dl = G().dist(); for (const L of LV) { if (L !== lv && L !== dl) continue; /* only my level and the district I stand in: no cloud of gates */ const c = G().distCenter(L); if (!c) continue; const n = node("g" + L, "sl-pin sl-gate" + (sv.boss[L] >= 7 ? " won" : ""), `<b>${SWORD}</b>${far ? "" : `<small>Бос ${L}</small>`}`); n.style.setProperty("--lc", G().LCOL[L]); placeFree(n, c[0] + 3.2, c[1] + 3.2); }
    for (const [k, n] of pool) if (!n._seen) { n.remove(); pool.delete(k); }
    if (bub) { place(bub, bub._x, bub._y, 2.4); }
    // chips under the level card
    // Lana 12-18: on the computer the chips sit in the top-RIGHT corner, under the city buttons; the phone keeps them under the level card
    const tools = innerWidth > 720 && document.querySelector("#gHud .g-tools"), card = document.querySelector("#gHud .g-stats"), hr = G().hud().getBoundingClientRect();
    if (tools && tools.getBoundingClientRect().width) { const r = tools.getBoundingClientRect(); chip.classList.add("tr"); chip.style.top = (r.bottom - hr.top + 8) + "px"; chip.style.left = "auto"; chip.style.right = (hr.right - r.right) + "px"; }
    else if (card) { const r = card.getBoundingClientRect(); chip.classList.remove("tr"); chip.style.top = (r.bottom - hr.top + 8) + "px"; chip.style.right = ""; chip.style.left = (r.left - hr.left) + "px"; }
    const ch = `<button data-k="mis"><i>${m.done >= 3 ? "✓" : m.done + 1}</i>Місія дня · ${Math.min(m.done, 3)}/3</button><button data-k="st"><i class="st">★</i>Фрази-зірки · ${st.got.length}/${st.pts.length}</button>`;
    if (chip._h !== ch) { chip.innerHTML = ch; chip._h = ch; }
    void lv;
  }
  function onPin(e) {
    const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const k = b.dataset.key;
    if (k[0] === "m") { const i = +k.slice(1), m = mission(); if (i !== m.done) { G().toast(`Спершу справа ${m.done + 1}`); return; } goStep(); }
    else if (k[0] === "s") { const i = +k.slice(1), p = stars().pts[i]; G().walkTo(p[0], p[1], () => collect(i)); }
    else if (k[0] === "g") boss(k.slice(1));
  }

  /* ---------- the shared «talk» card: line, 3 answers, optional timer ---------- */
  function talk(o) { // o: {who, line, uk, right, wrong:[2], why, col, tag, timer, onDone(ok)}
    const U = G(); const opts = shuffle([o.right, ...o.wrong]), a = opts.indexOf(o.right); let over = false, left = o.timer || 0, iv = 0;
    U.showPanel(U.npcHead(o.who, o.line, o.uk, o.col || "#fde68a") + (o.tag ? `<div class="gq-tag">${E(o.tag)}</div>` : "") + (o.timer ? `<div class="sl-timer"><i style="width:100%"></i></div>` : "")
      + `<div class="gq-opts">${opts.map((t, j) => `<button class="gq-opt" data-j="${j}">${E(t)}</button>`).join("")}</div><div class="sl-out"></div><div class="gq-next"></div>` + (o.foot || ""));
    const P = U.panel(); speak(o.line, true);
    const end = (j) => { if (over) return; over = true; clearInterval(iv); const ok = j === a;
      P.querySelectorAll(".gq-opt").forEach((x, k) => { x.disabled = true; if (k === a) x.classList.add("ok"); else if (k === j) x.classList.add("no"); });
      if (ok) speak(o.right, false);
      $(".sl-out", P).innerHTML = `<div class="sl-why"><b>${ok ? "Так і кажуть ✓" : j == null ? "Час вийшов. Так кажуть:" : "Природніше так:"}</b> ${E(o.right)}<div class="tuk" style="margin-top:4px;opacity:.85">${E(o.why)}</div></div>`;
      const res = o.onDone ? o.onDone(ok, j == null) : null;
      $(".gq-next", P).innerHTML = `${res && res.html ? res.html : ""}<button class="btn accent" id="slOk">${res && res.btn ? E(res.btn) : "Далі по місту"}</button>`;
      $("#slOk", P).onclick = () => { if (res && res.go) res.go(); else U.closePanel(); }; };
    P.querySelector(".gq-opts").onclick = e => { const b = e.target.closest(".gq-opt"); if (b) end(+b.dataset.j); };
    if (o.timer) { const bar = $(".sl-timer i", P); iv = setInterval(() => { if (!P.isConnected || !P.classList.contains("on")) { clearInterval(iv); return; } if (window.appPaused) return; left -= .25; bar.style.width = Math.max(0, left / o.timer * 100) + "%"; if (left <= 0) end(null); }, 250); }
    const x = $(".gq-x", P); if (x) { const c0 = x.onclick; x.onclick = () => { clearInterval(iv); if (!over && o.onSkip) o.onSkip(); c0 && c0(); }; }
  }
  const $ = (s, r) => r.querySelector(s);

  /* ---------- 1. street events ---------- */
  let bub = null;
  function streetEvent() {
    const U = G(), d = U.dist(), lv = LV.includes(d) ? d : myLevel(), bank = EV[lv], s = gst(); s.ev = (s.ev || 0) + 1;
    const ev = bank[(hash(today()) + s.ev) % bank.length], [px, py] = A.GAME.pos();
    bub = document.createElement("div"); bub.className = "sl-bub"; bub.textContent = ev[1]; bub._x = px + 1.2; bub._y = py - .8; layer.appendChild(bub);
    evOn = true;
    setTimeout(() => { if (bub) { bub.remove(); bub = null; } if (U.panelOn()) { evOn = false; return; }
      talk({ who: ev[0], line: ev[1], uk: ev[2], right: ev[3], wrong: [ev[4], ev[5]], why: ev[6], col: U.LCOL[lv], tag: `Подія на вулиці · ${lv} · відповідай за 15 с`, timer: 15,
        foot: repLine(lv),
        onSkip: () => { evOn = false; skips++; },
        onDone: ok => { try { A.learned(); } catch (e) {} evOn = false; skips = 0; s.evDay = (s.evDay || 0) + 1;
          if (ok) { const r = s.rep[lv] = Math.min(10, (s.rep[lv] || 0) + 1); A.GAME.addCoins(3); save(); U.buddy("Nice! That sounded really natural.", "Клас! Прозвучало дуже природно.");
            if (r === 5 || r === 10) { A.GAME.addCoins(r === 10 ? 50 : 20, `Репутація району ${lv}: ${r}/10`); try { A.CELEBRATE && (r === 10 ? A.CELEBRATE.big("🏙", `Район ${lv} тебе любить!`, "Репутація 10/10", ["The whole district loves you!", "Весь район тебе любить!"]) : A.CELEBRATE.small(2)); } catch (e) {} }
            setTimeout(() => { const f = U.panel().querySelector(".sl-rep"); if (f) f.outerHTML = repLine(lv); }, 30); }
          return null; } });
    }, 1300);
  }
  function repLine(lv) { const r = gst().rep[lv] || 0; return `<div class="sl-rep"><span>Репутація району ${lv}: <b>${r}/10</b></span><span class="bar"><i style="width:${r * 10}%"></i></span></div>`; }

  /* ---------- 2. mission of the day ---------- */
  function missionCard() {
    const U = G(), m = mission(), md = misData(m);
    U.showPanel(`<div class="gq-name">Місія дня · ${m.lv}</div><div class="gq-title">«${E(md.t)}» · ${Math.min(m.done, 3)}/3</div>
      <p class="gq-p" style="font-size:13px;opacity:.9">Три справи в різних місцях міста. У кожній відповідаєш живою фразою. За всю місію: скриня, +30 монет. Нова місія щодня.</p>
      <div class="sl-steps">${md.s.map((st, k) => `<div class="sl-step ${k < m.done ? "done" : k > m.done ? "lock" : ""}"><i>${k < m.done ? "✓" : k + 1}</i><span>${E(st[0])}<small>${E(st[1])}</small></span></div>`).join("")}</div>
      <div class="gq-row">${m.done < 3 ? `<button class="btn accent" id="slGo">Йти до справи ${m.done + 1} →</button>` : `<span class="gq-p">Місію виконано! Завтра буде нова.</span>`}</div>`);
    const b = document.getElementById("slGo"); if (b) b.onclick = goStep;
  }
  function goStep() { const m = mission(); if (m.done >= 3) return missionCard(); const p = m.pts[m.done]; if (!p) return; G().walkTo(p[0], p[1], () => step()); G().toast(`Йду до справи ${m.done + 1}: ${misData(m).s[m.done][0]}`); }
  function step() {
    const U = G(), m = mission(), md = misData(m), k = m.done, st = md.s[k]; if (!st) return;
    talk({ who: st[1], line: st[2], uk: st[3], right: st[4], wrong: [st[5], st[6]], why: st[7], col: U.LCOL[m.lv], tag: `Місія дня «${md.t}» · справа ${k + 1}/3 · ${st[0]}`,
      onDone: ok => { try { A.learned(); } catch (e) {} if (!ok) return { btn: "Спробувати ще раз", go: () => step() };
        m.done = k + 1; A.GAME.addCoins(5); save();
        if (m.done >= 3 && !m.paid) { m.paid = 1; save(); A.GAME.addCoins(30, "Скриня місії дня"); try { A.CELEBRATE && A.CELEBRATE.small(3); } catch (e) {} U.buddy("Mission complete! You handled the whole day in English.", "Місію виконано! Ти прожила цілий день англійською.");
          return { btn: "Забрати скриню ✓" }; }
        return { btn: `Далі: справа ${m.done + 1} →`, go: () => goStep() }; } });
  }

  /* ---------- 3. phrase stars ---------- */
  function phrasePool(lv) { const P = window.PHRASES || {}, Sx = window.PHRASES_SLANG || {}; return [...(P[lv] || []), ...(Sx[lv] || [])].map(l => l.split("|")).filter(x => x[0] && x[1]); }
  const FALL = [["See you later!", "Побачимось!"], ["No worries.", "Нічого страшного."], ["Take care!", "Бережи себе!"], ["I'm on my way.", "Я вже йду."], ["Fair enough.", "Справедливо."], ["Good luck!", "Удачі!"]];
  function collect(i) {
    const st = stars(); if (st.got.includes(i)) return; if (!window.PHRASES && A.need && !collect.w) { collect.w = 1; Promise.resolve(A.need("phrases")).catch(() => {}).then(() => collect(i)); return; } const U = G(), lv = myLevel(); let pool = phrasePool(lv); if (pool.length < 4) pool = FALL;
    const r = rng(hash(today() + "p" + i)), ph = pool[Math.floor(r() * pool.length)], wrong = shuffle(pool.filter(p => p[1] !== ph[1]), r).slice(0, 2).map(p => p[1]);
    const opts = shuffle([ph[1], ...wrong]), a = opts.indexOf(ph[1]);
    U.showPanel(`<div class="gq-name">Фраза-зірка ${st.got.length + 1}/${st.pts.length}</div><div class="gq-say" style="font-size:19px;font-weight:700;margin:4px 0 10px">${E(ph[0])}</div>
      <div class="gq-tag">Що це означає насправді (не дослівно)?</div><div class="gq-opts">${opts.map((t, j) => `<button class="gq-opt" data-j="${j}">${E(t)}</button>`).join("")}</div><div class="sl-out"></div><div class="gq-next"></div>`);
    const P = U.panel(); delete P.dataset.sl; speak(ph[0], false);
    P.querySelector(".gq-opts").onclick = e => { const b = e.target.closest(".gq-opt"); if (!b || P.dataset.sl) return; P.dataset.sl = 1; const ok = +b.dataset.j === a;
      P.querySelectorAll(".gq-opt").forEach((x, k) => { x.disabled = true; if (k === a) x.classList.add("ok"); else if (x === b) x.classList.add("no"); });
      st.got.push(i); try { A.learned(); } catch (e) {} if (ok) { A.GAME.addCoins(2); try { const R = A.S.phr = A.S.phr || {}, q = R[ph[0]] = R[ph[0]] || {}; q.ok = (q.ok || 0) + 1; q.at = Date.now(); } catch (e) {} } save();
      $(".sl-out", P).innerHTML = `<div class="sl-why">${ok ? "<b>Так ✓</b> Фраза зарахована у «Фрази цілком»." : `<b>Насправді:</b> ${E(ph[1])}`}${ph[3] ? `<div style="margin-top:6px">${E(ph[3])}</div>` : ""}</div>`;
      const all = st.got.length >= st.pts.length; if (all) { A.GAME.addCoins(20, "Усі фрази-зірки зібрано"); try { A.CELEBRATE && A.CELEBRATE.small(2); } catch (e) {} }
      $(".gq-next", P).innerHTML = `<button class="btn accent" id="slOk">${all ? "Усі зірки зібрано ✓" : "Шукати наступну"}</button>`; $("#slOk", P).onclick = () => U.closePanel(); };
  }
  function starCard() { const st = stars(); G().showPanel(`<div class="gq-name">Фрази-зірки</div><div class="gq-title">Зібрано ${st.got.length} з ${st.pts.length}</div><p class="gq-p" style="font-size:13px;line-height:1.45">Щодня по місту ховається 10 жовтих зірок. Підійди до зірки або натисни на неї. Скажи, що означає фраза насправді, і вона зарахується у «Фрази цілком». Завтра зірки будуть в інших місцях.</p><div class="gq-row"><button class="btn accent" id="slNear">Йти до найближчої →</button></div>`);
    const b = document.getElementById("slNear"); b.onclick = () => { const [px, py] = A.GAME.pos(); let best = -1, bd = 1e9; st.pts.forEach((p, k) => { if (st.got.includes(k)) return; const d = Math.hypot(p[0] - px, p[1] - py); if (d < bd) { bd = d; best = k; } }); if (best < 0) { G().toast("Сьогодні все зібрано!"); return; } const p = st.pts[best]; G().walkTo(p[0], p[1], () => collect(best)); }; }

  /* ---------- 4. level boss ---------- */
  function boss(lv) {
    const U = G(), sv = gst(), best = sv.boss[lv] || 0, col = U.LCOL[lv];
    U.showPanel(`<div class="gq-name">Ворота рівня ${lv}</div><div class="gq-title">Бій із босом ${lv}</div><p class="gq-p" style="font-size:13px;line-height:1.45">10 швидких питань з усього рівня: слова, граматика, пропуски, переклад. У тебе 3 життя і 90 секунд. 7 правильних = перемога, +60 монет за першу.</p>
      ${best ? `<div class="gq-tag">Твій рекорд: ${best}/10${best >= 7 ? " · переможено ✓" : ""}</div>` : ""}<div class="gq-row"><button class="btn accent" id="slFight" style="background:${col}">Битися</button></div>`);
    document.getElementById("slFight").onclick = () => fight(lv);
  }
  function fight(lv) {
    const U = G(), units = (A.GAME.tasks()[lv] || []); let items = []; for (const u of shuffle(units).slice(0, 12)) { try { items.push(...u.items().slice(0, 2)); } catch (e) {} } items = shuffle(items.filter(it => it && Array.isArray(it.o) && it.o.length >= 3 && it.o.every(o => String(o).length > 1))); { /* Lana 12-22: words she has met first; unmet words only if the boss would have too few questions */ const sw = A.GAME.seenWord, ok = it => !it.say || !sw || sw(it.say) || String(it.say).split(" ").length > 3; items = items.filter(ok).concat(items.filter(it => !ok(it))).slice(0, 10); }
    if (items.length < 5) { U.toast("Для цього рівня ще мало питань"); return; }
    let i = 0, right = 0, lives = 3, left = 90; const P = U.panel(); let iv = 0;
    const finish = () => { clearInterval(iv); try { A.learned(); } catch (e) {} const sv = gst(), win = right >= 7 && lives > 0, first = win && !(sv.boss[lv] >= 7), pb = sv.boss[lv] || 0; sv.boss[lv] = Math.max(sv.boss[lv] || 0, right); save();
      if (first) { A.GAME.addCoins(60, `Бос ${lv} переможений`); } if (win && right >= 9 && pb < 9) { /* Lana 12-22: the big party only for 9–10 of 10 */ try { A.CELEBRATE && A.CELEBRATE.big("⚔", `Бос ${lv} переможений!`, `${right}/10`, [`You beat the ${lv} boss!`, `Ти перемогла боса ${lv}!`]); } catch (e) {} }
      U.showPanel(`<div class="gq-result gq-talk"><div class="gq-big">${right} / ${items.length}</div><p class="gq-p">${win ? (right >= 9 ? "Блискуча перемога! Ворота рівня світяться золотом." : "Перемога! Але кілька помилок: варто ще потренуватися, щоб бити боса на 9–10.") : lives <= 0 ? "Життя закінчились. Бос ще стоїть, спробуй знову!" : left <= 0 ? "Час вийшов. Майже! Спробуй ще раз." : "Не вистачило правильних. Ще раз?"}</p>
        <div class="gq-row"><button class="btn accent" id="slAgain">↻ Ще раз</button><button class="btn ghost" id="slOk">Далі по місту</button></div></div>`);
      document.getElementById("slAgain").onclick = () => fight(lv); document.getElementById("slOk").onclick = () => U.closePanel(); };
    const draw = () => { if (i >= items.length || lives <= 0 || left <= 0) return finish();
      const it = items[i], idx = shuffle(it.o.map((_, j) => j)), opts = idx.map(j => it.o[j]), a = idx.indexOf(it.a);
      U.showPanel(`<div class="sl-boss-top"><b>Бос ${lv} · ${i + 1}/${items.length}</b><span class="sl-hearts">${[0, 1, 2].map(k => `<span class="${k < lives ? "" : "off"}">♥</span>`).join("")}</span></div><div class="sl-timer"><i style="width:${left / 90 * 100}%"></i></div>
        <div class="gq-q">${E(it.q)}</div><div class="gq-opts">${opts.map((t, j) => `<button class="gq-opt" data-j="${j}">${E(t)}</button>`).join("")}</div>`);
      const Q = U.panel(); Q.querySelector(".gq-opts").onclick = e => { const b = e.target.closest(".gq-opt"); if (!b || Q.dataset.sl) return; Q.dataset.sl = 1; const ok = +b.dataset.j === a; if (ok) right++; else lives--;
        Q.querySelectorAll(".gq-opt").forEach((x, k) => { x.disabled = true; if (k === a) x.classList.add("ok"); else if (x === b) x.classList.add("no"); }); if (it.say) speak(it.say, false);
        setTimeout(() => { delete Q.dataset.sl; i++; draw(); }, ok ? 650 : 1300); };
      const x = $(".gq-x", Q); if (x) { const c0 = x.onclick; x.onclick = () => { clearInterval(iv); c0 && c0(); }; } };
    iv = setInterval(() => { if (window.appPaused) return; if (!P.isConnected || !P.classList.contains("on")) { clearInterval(iv); return; } left -= .25; const bar = P.querySelector(".sl-timer i"); if (bar) bar.style.width = Math.max(0, left / 90 * 100) + "%"; if (left <= 0) { clearInterval(iv); finish(); } }, 250);
    draw();
  }

  /* ---------- main tick ---------- */
  function tick(now) {
    raf = requestAnimationFrame(tick); const U = G(); if (!U || !A.GAME.active()) { if (layer) layer.style.display = "none"; if (chip) chip.style.display = "none"; return; }
    if (!ensure()) return; if (!tick.ph) { tick.ph = 1; try { A.need && !window.PHRASES && A.need("phrases"); } catch (e) {} } layer.style.display = ""; chip.style.display = ""; const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; if (window.appPaused) return;
    const busy = U.panelOn(); layer.style.visibility = busy && !bub ? "hidden" : ""; chip.style.visibility = busy ? "hidden" : "";
    try { drawPins(); } catch (e) {}
    if (busy || evOn) return;
    // walk into a phrase star → collect it; arrive at the mission flag → open the step
    /* Lana 12-26 «не закривається»: ✕ closed the card, but she still stood on the star, so it reopened at once. A star opens by walking only once; walk away (>1.4) and back to open it again, or tap it. */
    const [px, py] = A.GAME.pos(), st = stars(); if (tick.near >= 0 && st.pts[tick.near] && Math.hypot(st.pts[tick.near][0] - px, st.pts[tick.near][1] - py) > 1.4) tick.near = -1;
    for (let k = 0; k < st.pts.length; k++) { if (st.got.includes(k) || k === tick.near) continue; const p = st.pts[k]; if (Math.hypot(p[0] - px, p[1] - py) < .8) { tick.near = k; collect(k); return; } }
    playT += dt; if (U.walking()) playT += dt * .5;
    if (playT >= nextEv) { playT = 0; nextEv = (skips >= 2 ? 180 : 70) + Math.random() * 40; try { streetEvent(); } catch (e) { evOn = false; } }
  }
  if (A.City && A.City.project) raf = requestAnimationFrame(tick); else addEventListener("load", () => { raf = requestAnimationFrame(tick); });
  A.STREET = { event: () => streetEvent(), mission: () => missionCard(), stars: () => starCard(), boss: lv => boss(lv), EV, MS };
})();
