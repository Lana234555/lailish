/* Numbered tasks for every level (at least 30 per level).
   Most tasks are generated from each unit's material (words, grammar, gaps, word order, pairs);
   B2, C1 and C2 get extra hand-written sets on top. Each extra line: "question|right|wrong|wrong". */
(function () {
  const X = {
    B1: [
      ["Фразові дієслова", "Phrasal verbs: everyday", [
        "I need to ___ my notes before the test.|go over|go off|go out",
        "Can you ___ the music? I'm trying to sleep.|turn down|turn up|turn into",
        "She ___ playing the guitar last year.|took up|took off|took after",
        "We ran ___ milk, so I went to the shop.|out of|away from|into",
        "Please ___ the form and send it back.|fill in|fill up|fill on",
        "I'll ___ you up at the station at six.|pick|take|bring"]],
      ["Сполучники", "Linking words", [
        "I was tired, ___ I finished the drawing.|but|so|because",
        "___ it was raining, we went for a walk.|Although|Because|So",
        "I'm learning CSS ___ I want to build my own site.|because|although|unless",
        "Take an umbrella ___ it rains.|in case|unless|although",
        "She practised a lot. ___, she passed the exam.|As a result|However|Although",
        "I like rock music. ___, I don't like heavy metal.|However|Therefore|Because"]],
      ["Знайди помилку", "Find the correct sentence", [
        "Обери правильне речення:|I have lived here since 2020.|I live here since 2020.|I am living here since 2020.",
        "Обери правильне речення:|She suggested going to the gallery.|She suggested to go to the gallery.|She suggested go to the gallery.",
        "Обери правильне речення:|If I had more time, I would learn Python.|If I would have more time, I learn Python.|If I have more time, I would learn Python.",
        "Обери правильне речення:|The song was written by my friend.|The song was wrote by my friend.|The song written by my friend.",
        "Обери правильне речення:|He told me that he was busy.|He told me that he is busy yesterday.|He said me that he was busy.",
        "Обери правильне речення:|I'm used to working at night.|I'm used to work at night.|I used to working at night."]]
    ],
    B2: [
      ["Фразові дієслова", "Phrasal verbs: work & study", [
        "We have to ___ a solution before Friday.|come up with|come down with|come across",
        "The meeting was ___ because the boss was ill.|called off|called up|called back",
        "I can't ___ with this noise any longer.|put up|put off|put down",
        "Let's ___ the details of the project tomorrow.|go through|go by|go off",
        "She ___ her parents: she's very creative too.|takes after|takes over|takes up",
        "Don't ___ until tomorrow what you can do today.|put off|put on|put out"]],
      ["Колокації", "Collocations", [
        "to ___ a decision|make|do|take part",
        "to ___ attention to details|pay|give|make",
        "to ___ a mistake|make|do|have",
        "to ___ progress|make|do|get on",
        "to ___ someone a favour|do|make|give out",
        "to ___ responsibility for something|take|make|do"]],
      ["Словотвір", "Word formation", [
        "Her ___ to music is amazing. (DEDICATE)|dedication|dedicated|dedicating",
        "The interface is very ___ . (USE)|user-friendly|useless|usage",
        "It was a ___ decision. (RESPONSIBLE)|responsible|responsibility|responsibly",
        "The concert was ___ . (FORGET)|unforgettable|forgetful|forgotten",
        "We need more ___ in the team. (CREATE)|creativity|creative|creator",
        "His ___ surprised everyone. (HONEST)|honesty|honest|honestly"]],
      ["Прийменники", "Dependent prepositions", [
        "She's really good ___ drawing portraits.|at|in|on",
        "I'm interested ___ web design.|in|on|at",
        "It depends ___ the weather.|on|of|from",
        "He apologised ___ being late.|for|about|of",
        "I'm not afraid ___ making mistakes.|of|from|about",
        "They succeeded ___ launching the app.|in|on|at"]],
      ["Сполучники B2", "Linkers & contrast", [
        "___ the rain, the festival went on.|Despite|Although|However",
        "___ she was tired, she kept coding.|Even though|Despite|In spite",
        "I'll help you ___ you help me later.|provided that|unless|despite",
        "He's talented; ___, he's lazy.|nevertheless|because of|due",
        "The show was cancelled ___ the storm.|due to|although|despite of",
        "___ being expensive, the course is worth it.|In spite of|Although|Even though"]],
      ["Ідіоми", "Everyday idioms", [
        "'It's a piece of cake' means it is…|very easy|very tasty|very cheap",
        "'Break a leg!' before a concert means…|Good luck!|Be careful!|Hurry up!",
        "'Once in a blue moon' means…|very rarely|at night|every month",
        "'To hit the books' means…|to study hard|to throw books|to read for fun",
        "'Under the weather' means…|a bit ill|very happy|outside",
        "'To call it a day' means…|to stop working|to phone someone|to start the day"]],
      ["Знайди помилку B2", "Choose the correct sentence", [
        "Обери правильне речення:|I wish I had more free time.|I wish I have more free time.|I wish I would have more free time.",
        "Обери правильне речення:|By next year I will have finished my portfolio.|By next year I will finish my portfolio already.|By next year I finish my portfolio.",
        "Обери правильне речення:|She must have forgotten the password.|She must forgot the password.|She must had forgotten the password.",
        "Обери правильне речення:|If I had known, I would have come.|If I knew, I would have came.|If I would know, I had come.",
        "Обери правильне речення:|The app is being updated right now.|The app is updating by the team now.|The app is been updated now.",
        "Обери правильне речення:|Hardly had we arrived when it started.|Hardly we had arrived when it started.|Hardly had we arrive when it started."]],
      ["Музика й мистецтво", "Music & art words", [
        "A person who writes music is a…|composer|conductor|performer",
        "The words of a song are its…|lyrics|lines|letters",
        "A drawing done quickly is a…|sketch|statue|frame",
        "The main melody line in a song is the…|tune|chorus|bridge",
        "A collection of an artist's work shown publicly is an…|exhibition|edition|exhibit hall",
        "To paint with water-based colours is to use…|watercolours|oils|charcoal"]],
      ["Веб-розробка", "Web development words", [
        "The visible part of a website is the…|front end|back end|database",
        "A mistake in code is called a…|bug|fly|hole",
        "To make a site live on the internet is to…|deploy it|delete it|debug it",
        "A small screen design before coding is a…|mock-up|mock test|make-up",
        "When a page works on phones it is…|responsive|reactive|resistant",
        "Saving versions of code with Git is…|version control|virus control|volume control"]],
      ["Перефразуй", "Paraphrase", [
        "'I'm sure he isn't at home.' =|He can't be at home.|He mustn't be at home.|He shouldn't be at home.",
        "'It wasn't necessary to come.' =|You didn't need to come.|You mustn't come.|You couldn't come.",
        "'I regret not studying more.' =|I wish I had studied more.|I wish I studied more now.|I wish I would study more.",
        "'They say he is rich.' =|He is said to be rich.|He says to be rich.|He is saying to be rich.",
        "'Someone stole my bike.' =|My bike was stolen.|My bike stole.|My bike has stealing.",
        "'It's possible she missed the bus.' =|She might have missed the bus.|She must miss the bus.|She can't have missed the bus."]]
    ],
    C1: [
      ["Фразові дієслова C1", "Advanced phrasal verbs", [
        "The new rules will ___ next month.|come into force|come about|come round",
        "Let's ___ the idea and see what people think.|float|flow|fly",
        "The project ___ because of a lack of money.|fell through|fell out|fell for",
        "She ___ the opportunity to sing on stage.|jumped at|jumped on|jumped off",
        "Can you ___ what the problem is?|pin down|pin up|pin off",
        "The scandal will soon ___ .|blow over|blow up|blow out"]],
      ["Колокації C1", "Strong collocations", [
        "___ aware of the risks|acutely|heavily|strongly",
        "a ___ contrast|stark|hard|strict",
        "___ opposed to the idea|bitterly|highly|deeply angry",
        "to ___ a compromise|reach|make up|arrive",
        "a ___ majority|vast|wide|large-scale",
        "to ___ criticism|come under|go under|take under"]],
      ["Словотвір C1", "Word formation", [
        "The results were ___ . (CONCLUDE)|inconclusive|conclusive|concluded",
        "Her ___ to detail is remarkable. (ATTEND)|attention|attendance|attendant",
        "It was an ___ mistake. (FORGIVE)|unforgivable|forgiving|forgiveness",
        "The ___ of the new law surprised many. (INTRODUCE)|introduction|introductory|introducing",
        "He spoke with great ___ . (CONVINCE)|conviction|convincing|convince",
        "This is a ___ approach. (CONVENTION)|unconventional|conventionally|conventions"]],
      ["Регістр", "Formal or informal?", [
        "More formal: 'We got the money.'|We received the funds.|We grabbed the cash.|We got hold of the dough.",
        "More formal: 'Sorry, I can't come.'|I regret that I am unable to attend.|Sorry, can't make it.|No way I'm coming.",
        "More formal: 'Tell me if you need help.'|Please do not hesitate to contact me.|Just shout if you need me.|Gimme a ring.",
        "More informal: 'I would like to enquire about…'|I wanted to ask about…|I hereby request…|I am writing to enquire…",
        "More formal: 'a lot of'|a considerable number of|loads of|tons of",
        "More formal: 'find out'|ascertain|figure out|work out"]],
      ["Ідіоми C1", "Idioms", [
        "'To be on the same page' means…|to agree|to read together|to be in a book",
        "'To cut corners' means…|to do something badly to save time|to drive fast|to draw shapes",
        "'The ball is in your court' means…|it's your decision now|you are playing tennis|you lost",
        "'To beat around the bush' means…|to avoid the main point|to garden|to win easily",
        "'A blessing in disguise' means…|a hidden advantage|a secret gift|a costume party",
        "'To get the hang of something' means…|to learn how to do it|to hang a picture|to give up"]],
      ["Знайди помилку C1", "Choose the correct sentence", [
        "Обери правильне речення:|Not only did she sing, but she also played.|Not only she sang, but she also played.|Not only she did sing, but also played.",
        "Обери правильне речення:|Having finished the design, she sent it.|Having finish the design, she sent it.|Finishing the design, she had sent it before.",
        "Обери правильне речення:|What I need is a break.|What I need it is a break.|That I need is a break.",
        "Обери правильне речення:|Were I you, I'd accept the offer.|If I am you, I'd accept the offer.|Was I you, I'd accept the offer.",
        "Обери правильне речення:|It's high time we left.|It's high time we leave.|It's high time we will leave.",
        "Обери правильне речення:|She was about to leave when he called.|She was about leaving when he called.|She was about to left when he called."]],
      ["Прийменники C1", "Prepositions in context", [
        "She has a flair ___ languages.|for|to|with",
        "He was oblivious ___ the danger.|to|of|for",
        "This is conducive ___ learning.|to|for|with",
        "They were in favour ___ the plan.|of|for|to",
        "She takes pride ___ her work.|in|on|of",
        "He's on the verge ___ a breakthrough.|of|to|at"]],
      ["Перефразуй C1", "Key word transformation", [
        "'She rarely sings in public.' (SELDOM)|Seldom does she sing in public.|Seldom she sings in public.|Seldom she does sing in public.",
        "'I didn't realise until later.' (ONLY)|Only later did I realise.|Only later I realised.|Only later I did realise.",
        "'It's a pity I didn't go.' (WISH)|I wish I had gone.|I wish I went.|I wish I would go.",
        "'He'll probably win.' (LIKELY)|He is likely to win.|He is likely winning.|He likely to win.",
        "'People think she is a genius.' (THOUGHT)|She is thought to be a genius.|She thought to be a genius.|She is thinking to be a genius.",
        "'I was just going to call you.' (ABOUT)|I was about to call you.|I was about calling you.|I was about call you."]],
      ["Мистецтво C1", "Talking about art", [
        "A painting showing a person is a…|portrait|landscape|still life",
        "A picture of fruit and objects on a table is a…|still life|portrait|mural",
        "To say what you think about an artwork is to give a…|critique|crisis|crit list",
        "Art that doesn't show real objects is…|abstract|realistic|figurative",
        "The arrangement of elements in a picture is its…|composition|competition|component",
        "Light and dark contrast in a drawing is called…|shading|shaping|shadowing up"]],
      ["Технології C1", "Tech & the internet", [
        "Software that anyone can see and change is…|open-source|open-minded|open-ended",
        "Protecting data from hackers is…|cybersecurity|cyberspace|cyberbullying",
        "Making a process work without people is…|automation|automobile|autonomy",
        "A new version of an app is an…|update|upload|upgrade path",
        "When a site is slow to load it has poor…|performance|personality|permission",
        "Your public image online is your digital…|footprint|fingerprint|footnote"]],
      ["Читання C1", "Mini reading", [
        "'Despite her initial reluctance, she eventually agreed.' She…|agreed in the end|refused|agreed immediately",
        "'The findings are far from conclusive.' The findings…|don't prove much yet|are final|are very clear",
        "'He couldn't have been more helpful.' He was…|extremely helpful|not helpful|a bit helpful",
        "'By no means is this the end.' This is…|not the end|the end|maybe the end",
        "'She's anything but lazy.' She is…|hard-working|lazy|a bit lazy",
        "'Little did they know what would happen.' They…|had no idea|knew well|guessed"]],
      ["Мікс C1", "Mixed grammar", [
        "If he ___ harder, he'd have a better job now.|had studied|studied|has studied",
        "___ the rain, we would have gone out.|But for|Unless|Except",
        "Rarely ___ such a talented artist.|have I seen|I have seen|I saw",
        "She insisted that he ___ on time.|be|was|is being",
        "___ in 1990, the company is now global.|Founded|Founding|Having founded",
        "It was the music ___ made the film special.|that|what|which it"]]
    ],
    C2: [
      ["Фразові дієслова C2", "Phrasal verbs", [
        "The negotiations ___ after weeks of tension.|broke down|broke up|broke in",
        "He tried to ___ his mistake with a joke.|gloss over|gloss up|gloss off",
        "The truth will ___ eventually.|come out|come off|come by",
        "She ___ the criticism with a smile.|brushed off|brushed up|brushed over",
        "I'll ___ my French before the trip.|brush up on|brush off|brush away",
        "They ___ a lot of money on the launch.|splashed out|splashed in|splashed off"]],
      ["Колокації C2", "Collocations", [
        "a ___ silence|deafening|loud|noisy",
        "___ in thought|lost|deep down|gone",
        "a ___ reminder|stark|hard|bold",
        "to ___ a chord with someone|strike|hit|beat",
        "___ ignorant of the facts|blissfully|happily|gladly",
        "a ___ of hope|glimmer|glance|glimpse"]],
      ["Словотвір C2", "Word formation", [
        "His ___ was obvious to everyone. (RELUCTANT)|reluctance|reluctant|reluctantly",
        "This rule is ___ . (ENFORCE)|unenforceable|enforced|enforcement",
        "Her ___ comments upset him. (DISMISS)|dismissive|dismissal|dismissed",
        "The plan was ___ . (PRACTICE)|impracticable|practical|practitioner",
        "He has an ___ thirst for knowledge. (QUENCH)|unquenchable|quenched|quenching",
        "Their ___ lasted for years. (ESTRANGE)|estrangement|estranged|estranging"]],
      ["Ідіоми C2", "Idioms", [
        "'To bite the bullet' means…|to do something unpleasant bravely|to eat fast|to be angry",
        "'To be at loggerheads' means…|to disagree strongly|to be tired|to be confused",
        "'A storm in a teacup' means…|a fuss about nothing|a big problem|bad weather",
        "'To go the extra mile' means…|to make extra effort|to travel far|to run",
        "'To pull someone's leg' means…|to joke with them|to hurt them|to help them",
        "'The tip of the iceberg' means…|a small part of a big problem|the best part|the end"]],
      ["Регістр C2", "Register & tone", [
        "Most formal: 'We'll look into it.'|The matter will be investigated.|We'll check it out.|We'll have a look.",
        "Most formal: 'They sacked him.'|His employment was terminated.|They fired him.|He got the boot.",
        "Most informal: 'I am extremely fatigued.'|I'm knackered.|I am exhausted.|I am rather tired.",
        "Most formal: 'Lots of people came.'|Attendance was considerable.|Loads came.|Heaps of people turned up.",
        "Most formal: 'Sorry for the trouble.'|We apologise for any inconvenience caused.|Sorry 'bout that.|Our bad.",
        "Most formal: 'It's up to you.'|The decision rests with you.|Your call.|Whatever you want."]],
      ["Знайди помилку C2", "Choose the correct sentence", [
        "Обери правильне речення:|Had I known, I would never have agreed.|If I had knew, I would never agree.|Had I know, I would never have agreed.",
        "Обери правильне речення:|So beautiful was the melody that we cried.|So beautiful the melody was that we cried.|So was beautiful the melody that we cried.",
        "Обери правильне речення:|It is essential that she be informed.|It is essential that she is inform.|It is essential that she will be informed.",
        "Обери правильне речення:|Under no circumstances should you share it.|Under no circumstances you should share it.|Under no circumstance should you to share it.",
        "Обери правильне речення:|Little did we realise how hard it would be.|Little we realised how hard it would be.|Little did we realised how hard it would be.",
        "Обери правильне речення:|No sooner had she left than it began to rain.|No sooner she had left than it began to rain.|No sooner had she left when it began rain."]],
      ["Перефразуй C2", "Key word transformation", [
        "'I'd prefer you not to smoke.' (RATHER)|I'd rather you didn't smoke.|I'd rather you not smoke now.|I'd rather you don't smoke.",
        "'He's sure to win.' (BOUND)|He is bound to win.|He is bound winning.|He bound to win.",
        "'We had to cancel.' (CHOICE)|We had no choice but to cancel.|We had no choice to cancel.|We had choice but cancel.",
        "'She succeeded because of luck.' (THANKS)|She succeeded thanks to luck.|She succeeded thanks luck.|She thanks succeeded to luck.",
        "'It doesn't matter what you say.' (NO)|No matter what you say.|No matter you say.|No what matter you say.",
        "'He had hardly sat down when the phone rang.' (SOONER)|No sooner had he sat down than the phone rang.|No sooner he sat down than the phone rang.|Sooner had he sat down when the phone rang."]],
      ["Нюанси значень", "Shades of meaning", [
        "Strongest: She was ___ by the news.|devastated|upset|sad",
        "Most negative: He is ___ .|stingy|thrifty|economical",
        "Most positive: She is ___ .|assertive|pushy|bossy",
        "Quiet laugh: He ___ quietly.|chuckled|roared|howled",
        "Walk slowly without aim: to ___|wander|march|stride",
        "Look quickly: to ___ at something|glance|stare|gaze"]],
      ["Музика C2", "Music in depth", [
        "Music without singing is…|instrumental|acoustic only|a cappella",
        "Singing without instruments is…|a cappella|unplugged|instrumental",
        "A gradual increase in loudness is a…|crescendo|cadence|chorus",
        "The speed of a piece of music is its…|tempo|tone|timbre",
        "Notes played together at the same time form a…|chord|scale|riff",
        "The unique quality of a voice or instrument is its…|timbre|tempo|pitch range"]],
      ["Емфаза", "Emphasis & cleft sentences", [
        "___ I love about drawing is the freedom.|What|That|Which",
        "It was ___ who wrote that song.|she|her own|herself who",
        "All ___ want is a little peace.|I|what I|that I do",
        "The reason ___ I left was the noise.|why|what|because",
        "___ did I enjoy the concert!|How much|So|What",
        "What she did ___ rewrite the whole code.|was|is to|that"]],
      ["Сталі фрази", "Fixed expressions", [
        "by and ___ (in general)|large|far|big",
        "___ and foremost (most importantly)|first|best|most",
        "few and far ___ (rare)|between|beyond|away",
        "sick and ___ of (very annoyed)|tired|bored|weak",
        "odds and ___ (small things)|ends|evens|bits",
        "on and ___ (from time to time)|off|on|out"]],
      ["Мікс C2", "Mixed grammar", [
        "Should you ___ any problems, call me.|encounter|encountered|to encounter",
        "Not until later ___ the truth.|did I learn|I learned|I did learn",
        "I'd sooner you ___ anyone.|didn't tell|don't tell|not tell",
        "Were it not ___ your help, I'd have failed.|for|by|with",
        "She's said ___ in Paris for years.|to have lived|to live|living",
        "Only by practising ___ improve.|can you|you can|you could to"]],
      ["Читання C2", "Mini reading", [
        "'His praise was rather faint.' His praise was…|weak, almost critical|loud|very warm",
        "'She took it in her stride.' She…|dealt with it calmly|ran away|was upset",
        "'The plan backfired.' The plan…|had the opposite effect|worked well|was delayed",
        "'He's a dab hand at painting.' He…|is very good at it|is new to it|hates it",
        "'It's neither here nor there.' It is…|not important|very important|far away",
        "'They're on tenterhooks.' They are…|anxiously waiting|relaxed|asleep"]],
      ["Інверсія", "Inversion drills", [
        "Never ___ such a beautiful sunset.|have I seen|I have seen|I saw",
        "Only when the song ended ___ the crowd cheer.|did|was|had",
        "Seldom ___ a debut album so successful.|is|it is|has it",
        "Not once ___ to thank me.|did he bother|he bothered|bothered he",
        "On no account ___ the door.|must you open|you must open|open you",
        "Such ___ his talent that everyone listened.|was|is being|had"]],
      ["Сполучники C2", "Discourse markers", [
        "The design is clean; ___, it's hard to use.|that said|hence|whereby",
        "She was late; ___, she missed the intro.|consequently|whereas|albeit",
        "It worked, ___ slowly.|albeit|whereas|hence",
        "Some love jazz, ___ others find it chaotic.|whereas|thereby|hence",
        "He fixed the bug, ___ saving the release.|thereby|whereas|albeit",
        "___ the cost, the plan is risky.|Notwithstanding|Whereas|Hence"]],
      ["Академічні слова", "Academic vocabulary", [
        "To make something weaker or less effective:|undermine|underline|undergo",
        "Clear and easy to see:|evident|eventual|evasive",
        "To make something seem more important than it is:|exaggerate|exacerbate|exasperate",
        "To make a bad situation worse:|exacerbate|exaggerate|alleviate",
        "To reduce pain or a problem:|alleviate|aggravate|elevate",
        "Including everything:|comprehensive|comprehensible|compulsive"]],
      ["Мистецтво C2", "Art criticism", [
        "Art that copies an earlier style in a funny way is a…|pastiche|patchwork|palette",
        "A strong, bright use of colour is…|vibrant|vacant|vague",
        "A work that changed its field is…|groundbreaking|ground-level|grounded",
        "Something made for sale, not art, is…|commercial|commemorative|commendable",
        "Hidden meanings in a work are its…|subtext|subtitle|subscript",
        "An artist's most important work is their…|masterpiece|master plan|mastery"]],
      ["Технології C2", "Tech debates", [
        "Software that becomes outdated is…|obsolete|obscure|obstinate",
        "When a system can grow easily it is…|scalable|scaled|scaly",
        "Gathering lots of personal data is…|surveillance|survival|surveying",
        "Hard-to-understand code is…|convoluted|consolidated|concise",
        "A sudden new technology that replaces old ones is…|disruptive|destructive|distracted",
        "Small steps of improvement are…|incremental|instrumental|intermittent"]],
      ["Прийменники C2", "Prepositions", [
        "She was adamant ___ staying.|about|for|on",
        "He's averse ___ taking risks.|to|of|from",
        "We were at a loss ___ words.|for|of|with",
        "It's tantamount ___ a lie.|to|with|for",
        "She's a stickler ___ grammar.|for|on|to",
        "He's in two minds ___ it.|about|on|for"]]
    ]
  };

  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];

  // turn a unit into several different tasks
  function fromUnit(u, lvlWords) {
    const out = [], vocab = (u.vocab || []).map(v => v.split("|")).filter(v => v[0] && v[1] && v[0].length < 32);
    const vq = (list, rev) => list.map(([en, uk]) => { const pool = lvlWords.filter(w => w[0] !== en && w[1] !== uk), wrong = []; for (const w of shuf(pool)) { if (wrong.length >= 2) break; if (!wrong.some(x => x[0] === w[0] || x[1] === w[1])) wrong.push(w); } return rev ? { q: `«${uk}» англійською:`, o: [en, ...wrong.map(w => w[0])], a: 0, say: en } : { q: `${en} —`, o: [uk, ...wrong.map(w => w[1])], a: 0, say: en }; });
    if (vocab.length >= 4) out.push({ key: "voc", kind: "Слова", title: u.title, items: () => vq(shuf(vocab.slice(0, Math.min(vocab.length, 14))).slice(0, 6)) });
    const gram = [...(u.test || []).map(t => ({ q: t[0], o: t[1], a: t[2] }))]; for (const x of u.ex || []) if (x.t === "choice") for (const [q, o, a] of x.items) if (q) gram.push({ q, o, a });
    if (gram.length >= 3) out.push({ key: "gram", kind: "Граматика", title: u.title, unit: u, items: () => shuf(gram).slice(0, 6) });
    const gaps = []; for (const x of u.ex || []) if (x.t === "gap") for (const s of x.items) { const m = /\{([^}]+)\}/.exec(s); if (m) gaps.push({ s, ans: m[1].split("/")[0].trim() }); }
    if (gaps.length >= 3) out.push({ key: "gap", kind: "Пропуски", title: u.title, items: () => { const answers = uniq(gaps.map(g => g.ans)); return shuf(gaps).slice(0, 6).map(g => { const wrong = shuf(answers.filter(a => a.toLowerCase() !== g.ans.toLowerCase())).slice(0, 2); while (wrong.length < 2) wrong.push(["the", "a", "to", "is", "was", "have"].find(w => w !== g.ans && !wrong.includes(w))); let first = true; const q = g.s.replace(/\{([^}]+)\}/g, (_, a) => first ? (first = false, "___") : a.split("/")[0]); return { q, o: [g.ans, ...wrong], a: 0 }; }); } });
    if (vocab.length >= 8) out.push({ key: "rev", kind: "Переклад", title: u.title, items: () => vq(shuf(vocab).slice(0, 6), true) });
    const orders = []; for (const x of u.ex || []) if (x.t === "order") for (const it of x.items) orders.push(it);
    if (orders.length >= 3) out.push({ key: "ord", kind: "Порядок слів", title: u.title, items: () => shuf(orders).slice(0, 6).map(([mix, right]) => { const ws = right.replace(/[?.!]$/, "").split(" "), end = (right.match(/[?.!]$/) || [""])[0], wrong = []; for (let k = 0; k < 12 && wrong.length < 2; k++) { const w = shuf(ws).join(" "); const s = w.charAt(0).toUpperCase() + w.slice(1) + end; if (s !== right && !wrong.includes(s)) wrong.push(s); } while (wrong.length < 2) wrong.push(ws.slice().reverse().join(" ") + end + (wrong.length ? " " : "")); return { q: `Склади речення: ${mix}`, o: [right, ...wrong], a: 0 }; }) });
    const pairs = []; for (const x of u.ex || []) if (x.t === "match") for (const p of x.pairs) pairs.push(p);
    if (pairs.length >= 4) out.push({ key: "match", kind: "Пари", title: u.title, items: () => shuf(pairs).slice(0, 6).map(([a, b]) => ({ q: `${a} …`, o: [b, ...shuf(pairs.filter(p => p[1] !== b)).slice(0, 2).map(p => p[1])], a: 0 })) });
    if (vocab.length >= 16) out.push({ key: "voc2", kind: "Слова 2", title: u.title, items: () => vq(shuf(vocab.slice(12)).slice(0, 6)) });
    return out;
  }

  // Lana 12-21 «Як big може бути маленьким?»: «big — small|великий — маленький» = TWO words (big = великий, small = маленький)
  // QA 12-22: words split from «a / b» are synonyms (mother / mum): never offer one as the wrong option for the other
  /* Lana 12-24: wrong options must LOOK like the right one, so the choice makes her think (everywhere).
     lookAlike(target, cands, n): n candidates most similar in spelling (edit distance, same start/end, same word count), a little shuffled.
     verbFakes(base, v2, v3): believable false forms of the SAME verb (letted, lat, let · letted…); never a real form. */
  const lvD = (a, b) => { const m = a.length, n = b.length; if (!m || !n) return m || n; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
  const lnorm = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^\p{L}\s']/gu, " ").replace(/\s+/g, " ").trim();
  window.simScore = (a, b) => { const x = lnorm(a), y = lnorm(b); if (!x || !y) return 0; const L = Math.max(x.length, y.length); let s = 1 - lvD(x, y) / L;
    if (x[0] === y[0]) s += .12; if (x.slice(-2) === y.slice(-2)) s += .1; if (x.split(" ").length === y.split(" ").length) s += .15; s -= Math.abs(x.length - y.length) / (L * 4); return s; };
  window.lookAlike = (target, cands, n, key) => { const k = key || (v => v), tg = typeof target === "string" ? target : k(target), t = lnorm(tg), seen = new Set([t]), list = [];
    (cands || []).forEach(c => { const v = lnorm(k(c)); if (!v || seen.has(v) || v.includes(t) || t.includes(v) || (window.isSib && window.isSib(k(c), tg))) return; seen.add(v); list.push([window.simScore(t, v) + Math.random() * .12, c]); });
    return list.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]); };
  const DUAL = new Set("learn dream burn spell spill smell spoil lean leap kneel dwell get prove show mow sew swell wake light dive hang speed bet fit quit wet knit plead shine input broadcast forecast".split(" "));
  const regEd = w => w.length <= 2 ? w + "ed" : /e$/.test(w) ? w + "d" : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ied" : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w) ? w + w.slice(-1) + "ed" : w + "ed";
  const vSwap = w => { const M = { i: "a", a: "u", e: "a", o: "e", u: "o" }, m = w.match(/[aeiou](?=[^aeiou]*$)/); return m ? w.slice(0, m.index) + M[m[0]] + w.slice(m.index + 1) : w + "ed"; };
  window.verbFakes = (b, v2, v3, n) => { const A2 = String(v2).split(/\s*\/\s*/), A3 = String(v3).split(/\s*\/\s*/), f2 = A2[0], f3 = A3[0], r = regEd(b), out = [], key = new Set();
    const add = (x, y) => { if (!x || !y || (A2.includes(x) && A3.includes(y))) return; const s = `${x} · ${y}`; if (!key.has(s)) { key.add(s); out.push(s); } };
    if (!DUAL.has(b)) { add(r, r); add(f2, r); add(r, f3); }
    add(f2, f2); add(f3, f3); add(b, b); add(b, f3); add(f2, b); add(vSwap(b), f3); add(f2, vSwap(f3)); if (!/en$/.test(f3)) add(f2, (b.replace(/e$/, "")) + "en"); add(vSwap(f2), vSwap(f2));
    const top = out.slice(0, 3), rest = out.slice(3).sort(() => Math.random() - .5); return [...top.sort(() => Math.random() - .5), ...rest].slice(0, n || 3); };
  /* QA 12-24 (Lana's look-alike rule): when ONLY the right option repeats a word of the question («Dogs ___ a lot. (bark)» → bark / walks / is barking),
     fixObvious(q, opts, right) swaps the wrong options for false forms of the same word, so the hint no longer gives the answer away. Exactly one stays right. */
  const ingF = v => /ie$/.test(v) ? v.slice(0, -2) + "ying" : /[^e]e$/.test(v) && v !== "be" ? v.slice(0, -1) + "ing" : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v) ? v + v.slice(-1) + "ing" : v + "ing";
  const sF = v => /(s|sh|ch|x|o)$/.test(v) ? v + "es" : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s";
  const OBV = {
    "«гортати instagram» англійською:": ["post on Instagram", "follow on Instagram"],
    "my husband's mother is my ___.": ["sister-in-law", "stepmother"],
    "i ___ buy it, but it was sold out.": ["am going to", "were going to"],
    "гортати instagram": ["post on Instagram", "follow on Instagram"],
    "scroll through instagram —": ["викладати в Instagram", "підписатися в Instagram"],
    "scroll through instagram": ["викладати в Instagram", "підписатися в Instagram"],
    "i have a friend who works at google.": ["У мене є друг, який працював у Google.", "У мене є друг, якого взяли в Google."],
    "'the ball is in your court' means…": ["it's your turn to play tennis", "it's your fault now"],
    "'to go the extra mile' means…": ["to travel an extra mile", "to make extra money"],
    "most formal: 'sorry for the trouble.'": ["Sorry for the trouble, guys.", "Soz for all the trouble."]
  };
  const toks = t => (String(t || "").toLowerCase().match(/[\p{L}']+/gu) || []).filter(w => w.length > 1);
  const stemHit = (a, b) => { if (a === b) return true; if (a.length < 3 || b.length < 3) return false; let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k >= 5 || k >= Math.min(a.length, b.length) * .7; };
  const shares = (o, q) => { const Q = toks(q); return toks(o).some(w => Q.some(x => stemHit(w, x))); };
  function formsOf(r) { let m;
    if ((m = r.match(/^to (\w+)$/))) return [m[1], ingF(m[1]), "to " + ingF(m[1])];
    if ((m = r.match(/^(am|is|are|isn't|aren't|'m not|am not) going to (\w+)$/i))) { const be = ["am", "is", "are"].filter(x => x !== m[1].replace(/n't$/, "")), neg = /n't|not/.test(m[1]); return [`${neg ? be[0] + "n't" : be[0]} going to ${m[2]}`, `${neg ? be[1] + "n't" : be[1]} going to ${m[2]}`, `${m[1]} going to ${sF(m[2])}`].map(x => x.replace(/^amn't/, "am not")); }
    if ((m = r.match(/^(will|won't) (\w+)$/))) return [`${m[1]} ${ingF(m[2])}`, `${m[1] === "will" ? "wills" : "won'ts"} ${m[2]}`, `${m[1]} to ${m[2]}`];
    if ((m = r.match(/^(don't|doesn't|didn't) (\w+)$/))) return [`${m[1] === "don't" ? "doesn't" : "don't"} ${m[2]}`, `${m[1]} ${sF(m[2])}`, `not ${m[2]}`];
    if ((m = r.match(/^(will|won't|do|does|did|don't|doesn't|can|can't|are|aren't|is|isn't|have|has|would|should) (i|you|he|she|it|we|they)$/i))) { const O = { i: "me", he: "him", she: "her", we: "us", they: "them" }, au = m[1], pr = m[2], cap = w => w[0].toUpperCase() + w.slice(1), lo = au.toLowerCase();
      return [`${cap(pr)} ${lo}`, O[pr.toLowerCase()] ? `${au} ${O[pr.toLowerCase()]}` : `${au} ${pr}s`, `${/n't$/.test(lo) ? au : au + (lo === "can" ? "s" : "s")} ${pr}`.replace(/^(\w+)n'ts /, "$1n't ")]; }
    if ((m = r.match(/^(definitely|probably|certainly|really|always|never|usually|often|sometimes|just|already|still) (\w+)$/))) return [`${m[2]} ${m[1]}`, `${m[1]} ${sF(m[2])}`, `${m[1]} ${ingF(m[2])}`];
    if ((m = r.match(/^the most (\w+)$/))) return [`the ${m[1].replace(/e$/, "").replace(/([^aeiou])y$/, "$1i")}est`, `more ${m[1]}`, `most ${m[1]}`];
    if ((m = r.match(/^more (\w+)$/))) return [`${m[1]}er`, `the most ${m[1]}`, `more ${m[1]}er`];
    if ((m = r.match(/^(.+s)'$/))) return [m[1], m[1] + "'s", m[1].replace(/s$/, "") + "s's"];
    if (/^(can|do|does|is|are|will|have|has|was|were|did|should|must)$/.test(r)) { const N = { can: "can't", will: "won't" }, X = { can: "cans", is: "are", are: "is", do: "does", does: "do", will: "wills", have: "has", has: "have", was: "were", were: "was", did: "does", should: "shoulds", must: "musts" }; return [N[r] || r + "n't", X[r]]; }
    if ((m = r.match(/^([a-z]+)$/))) return [sF(m[1]), ingF(m[1]), "is " + ingF(m[1])];
    return null; }
  window.fixObvious = (q, opts, right) => { try {
    const o = (opts || []).slice(), ri = o.indexOf(right); if (ri < 0 || o.length < 2) return o;
    const ov = OBV[String(q || "").trim().toLowerCase()];
    if (ov) return [right, ...ov.filter(x => x !== right)].slice(0, Math.max(3, o.length));
    const hint = (String(q).match(/\(([^)]+)\)\s*$/) || [])[1], yn = /—\s*(yes|no),[^_]*_{2,}/i.test(q) && /^[a-z]+$/i.test(right), src = hint || (yn ? q : ""); if (!src || !/_{2,}/.test(q)) return o;
    if (!yn && /^[a-z]+$/i.test(right) && !toks(hint).includes(String(right).toLowerCase())) return o;
    if (!shares(right, src)) return o; const wrong = o.filter((x, j) => j !== ri), keep = wrong.filter(x => shares(x, src)); if (keep.length === wrong.length) return o;
    const f = formsOf(String(right).trim()); if (!f) return o; const used = new Set([right, ...keep].map(x => String(x).toLowerCase()));
    const fk = [...new Set(f.filter(x => x && !used.has(x.toLowerCase())))].slice(0, wrong.length - keep.length);
    return keep.length + fk.length >= 2 ? [right, ...keep, ...fk] : o; } catch (e) { return opts; } };
  window.isSib = (a, b) => { const SB = window.PAIR_SIB || {}, x = SB[String(a || "").trim().toLowerCase()]; return !!x && x === SB[String(b || "").trim().toLowerCase()]; };
  window.splitPairs = function (C) { let n = 0; try { (C.levels || []).forEach(l => l.units.forEach(u => { const v = u.vocab; if (!Array.isArray(v)) return; const out = []; let ch = 0;
    v.forEach(s => { const [en, uk, ...rest] = String(s).split("|"), sep = / — /.test(en || "") ? /\s+—\s+/ : /\s+\/\s+/, E = (en || "").split(sep), K = (uk || "").split(sep); // «was / were|був / були» too
      // QA 12-23: «you/we/they are|ти/ми/вони є» → you are|ти є, we are|ми є, they are|вони є (slashes in the first word only, shared tail)
      { const ew = (en || "").split(" "), kw = (uk || "").split(" "), e0 = ew[0].split("/"), k0 = kw[0].split("/");
        if (!rest.length && e0.length > 1 && e0.length === k0.length && !/\s\/\s| — /.test(en + uk) && e0.every(Boolean) && k0.every(Boolean) && !ew.slice(1).join(" ").includes("/") && !kw.slice(1).join(" ").includes("/")) { ch = 1; n++; const te = ew.slice(1).join(" "), tk = kw.slice(1).join(" "); e0.forEach((e, i) => out.push((e + (te ? " " + te : "")).trim() + "|" + (k0[i] + (tk ? " " + tk : "")).trim())); return; } }
      if (!rest.length && E.length > 1 && E.length === K.length && E.every(Boolean) && K.every(Boolean)) { ch = 1; n++; if (!/ — /.test(en)) { const g = "g" + (++window.splitPairs.g || (window.splitPairs.g = 1)), SB = window.PAIR_SIB = window.PAIR_SIB || {}; E.forEach(e => { SB[e.trim().toLowerCase()] = g; }); } E.forEach((e, i) => out.push(e.trim() + "|" + K[i].trim())); } else out.push(s); });
    if (ch) { const seen = new Set(); v.splice(0, v.length, ...out.filter(s => { const k = s.split("|")[0].toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })); } })); } catch (e) {} window.splitPairs.n = (window.splitPairs.n || 0) + n; return n; };
  window.buildTasks = function (C) {
    const res = {};
    window.splitPairs(C);
    for (const l of C.levels) {
      const words = []; for (const u of l.units) for (const v of u.vocab || []) { const [en, uk] = v.split("|"); if (en && uk && en.length < 32) words.push([en, uk]); }
      if (words.length < 30) for (const l2 of C.levels) for (const u of l2.units) for (const v of u.vocab || []) { const [en, uk] = v.split("|"); if (en && uk && en.length < 32) words.push([en, uk]); }
      // minimum tasks per level: A1 60, then +5 for every next level; drills get smaller (= more tasks) until it fits
      const TARGET = { A1: 60, A2: 65, B1: 70, B2: 75, C1: 80, C2: 85 }[l.id] || 60, DR = window.DRILL;
      const build = size => { const list = []; l.units.forEach(u => { const own = fromUnit(u, words); if (DR) own.push(...DR.autoPick(u), ...DR.tasksFor(u, size)); own.forEach(t => list.push(Object.assign(t, { id: `${u.id}:${t.key}`, unit: t.unit || u }))); }); return list; };
      let list = build(6); for (const sz of [5, 4, 3]) { if (list.length + (X[l.id] || []).length >= TARGET) break; list = build(sz); }
      // hand-written extra sets, spread evenly between the unit tasks
      const extra = (X[l.id] || []).map(([kind, title, lines], i) => ({ id: `${l.id}-x${i}`, kind: kind.replace(/ (B1|B2|C1|C2)$/, ""), title, items: () => shuf(lines.map(s => { const [q, ...o] = s.split("|"); return { q, o, a: 0, say: /[A-Za-z]/.test(o[0]) ? undefined : undefined }; })) }));
      if (extra.length) { const units = list.splice(0), T = units.length + extra.length; let ui = 0, ei = 0;
        for (let k = 0; k < T; k++) { const want = Math.round((k + 1) * extra.length / T); if ((ei < want && ei < extra.length) || ui >= units.length) list.push(extra[ei++]); else list.push(units[ui++]); } }
      list.forEach((t, i) => { t.n = i + 1; t.lvl = l.id; });
      res[l.id] = list;
    }
    return res;
  };
})();
