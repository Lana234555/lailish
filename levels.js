/* Levels B1 (more topics), B2, C1, C2. Each topic is grouped by grammar (field `group`).
   Texts are about music, web development, drawing and everyday life. Loaded after more.js. */
(function () {
const C = window.COURSE;
const U = (id, title, uk, gram, group, paras, vocab, grammar, ex, test) => ({ id, title, uk, gram, group, text: { title, paras }, vocab, grammar, ex, test, links: [] });
const ch = (q, items) => ({ t: "choice", q, items });
const gap = (q, items) => ({ t: "gap", q, items });

/* ---------- B1: more grammar ---------- */
const b1 = C.levels.find(l => l.id === "B1");
b1.units.push(
U("b1-pastcont", "I was drawing when...", "Past Continuous чи Past Simple", "was doing vs did", "Past Continuous", [
["I was drawing in my sketchbook when my phone rang.", "Я малювала в скетчбуці, коли задзвонив телефон."],
["While I was listening to the demo, my producer was writing notes.", "Поки я слухала демо, мій продюсер робив нотатки."],
["At 10 pm last night I was still fixing a bug in my website.", "Вчора о 22:00 я все ще виправляла баг на сайті."]],
["while|поки","when|коли","sketchbook|скетчбук","demo|демо-запис","producer|продюсер","fix a bug|виправити баг","suddenly|раптом","interrupt|перебивати"],
[["Форма", "was / were + V-ing: I was drawing. They were recording."], ["Тривала + коротка дія", "I was drawing (тривала) when the phone rang (коротка, Past Simple)."], ["while", "While I was singing, he was playing the guitar. (дві тривалі дії одночасно)"]],
[ch("Обери форму.", [["When you called, I ___ a song.", ["was recording", "recorded"], 0], ["She ___ her laptop while she was walking.", ["dropped", "was dropping"], 0], ["What ___ you ___ at 8 last night?", ["were / doing", "did / do"], 0], ["While we ___, it started to rain.", ["were painting", "painted"], 0]]),
 gap("Постав дієслова.", ["I {was coding} when the power {went} off. (code, go)", "They {were waiting} for the bus when it {started} to snow. (wait, start)"])],
[["I ___ TV when you called.", ["was watching", "watched", "am watching"], 0], ["while =", ["поки", "коли раптом", "після"], 0], ["Тривала дія в минулому:", ["was/were + V-ing", "had + V3", "did + V"], 0]]),
U("b1-ppcont", "I've been practising for hours", "Present Perfect Continuous", "have been doing", "Present Perfect Continuous", [
["I've been practising this song for three hours, and my voice is tired.", "Я репетирую цю пісню вже три години, і мій голос утомився."],
["How long have you been learning web design? — Since last spring.", "Скільки ти вже вивчаєш вебдизайн? — З минулої весни."],
["She's been drawing all day, that's why her hands are covered in paint.", "Вона малює цілий день, тому руки в неї в фарбі."]],
["for three hours|три години (тривалість)","since|з (моменту)","How long...?|Як довго...?","practise|практикувати","covered in paint|у фарбі","all day|цілий день","lately|останнім часом","recently|нещодавно"],
[["Форма", "have / has been + V-ing: I've been waiting. She's been working."], ["Коли", "Дія почалася в минулому і триває досі, або щойно закінчилася і видно результат."], ["for / since", "for two hours (скільки часу) · since Monday / since 2020 (з якого моменту)"]],
[ch("Обери.", [["I've been learning English ___ two years.", ["for", "since"], 0], ["She's been singing ___ she was five.", ["since", "for"], 0], ["Why are you wet? — I ___ in the rain.", ["'ve been walking", "walk"], 0], ["How long ___ you been waiting?", ["have", "did"], 0]]),
 gap("Present Perfect Continuous.", ["I {have been working} on this website all week. (work)", "It {has been raining} since morning. (rain)"])],
[["How long have you ___ here?", ["been living", "lived living", "be living"], 0], ["since =", ["з (моменту)", "протягом", "поки"], 0], ["She ___ been drawing.", ["has", "have", "is"], 0]]),
U("b1-modals", "You must try this!", "Модальні: must, have to, might, may, could", "must · might · could", "Модальні дієслова", [
["You must listen to this album, it's amazing!", "Ти мусиш послухати цей альбом, він неймовірний!"],
["I might go to the concert, but I'm not sure yet.", "Можливо, я піду на концерт, але ще не впевнена."],
["You don't have to be a professional to draw. You could start with a pencil.", "Не обов'язково бути професіоналом, щоб малювати. Можна почати з олівця."]],
["must|мусити; напевно","mustn't|не можна","have to|мусити (обставини)","don't have to|не обов'язково","might / may|можливо","could|могла б","should|варто","allowed to|дозволено"],
[["must / have to", "must: я так вважаю, дуже раджу. have to: правила, обставини. I have to work on Saturday."], ["mustn't ≠ don't have to", "You mustn't smoke here. (заборонено) · You don't have to come. (не обов'язково)"], ["might / may / could", "Можливість: It might rain. She may be late. We could go tomorrow."]],
[ch("Обери.", [["You ___ park here. It's forbidden.", ["mustn't", "don't have to"], 0], ["It's Sunday. I ___ get up early.", ["don't have to", "mustn't"], 0], ["Take an umbrella. It ___ rain.", ["might", "must"], 0], ["You ___ try this cake, it's delicious!", ["must", "might"], 0]])],
[["don't have to =", ["не обов'язково", "не можна", "не варто"], 0], ["It ___ snow tomorrow, I'm not sure.", ["might", "must", "has to"], 0], ["mustn't =", ["не можна", "не обов'язково", "можливо"], 0]]),
U("b1-passive", "It was made by hand", "Пасивний стан: is made, was made", "be + V3", "Пасивний стан", [
["This guitar was made by hand in Spain.", "Цю гітару зробили вручну в Іспанії."],
["Most websites are built with HTML, CSS and JavaScript.", "Більшість сайтів створюють за допомогою HTML, CSS і JavaScript."],
["The painting was sold for a million dollars, and the artist was never paid.", "Картину продали за мільйон доларів, а художниці так і не заплатили."]],
["made by hand|зроблено вручну","built|збудований, створений","sold|проданий","paid|оплачений","by|ким (у пасиві)","invented|винайдений","recorded|записаний","released|випущений"],
[["Present passive", "am / is / are + V3: English is spoken everywhere."], ["Past passive", "was / were + V3: The song was recorded in 2020."], ["by", "Хто виконав дію: The Mona Lisa was painted by Leonardo."]],
[ch("Обери.", [["This song ___ in a small studio.", ["was recorded", "recorded"], 0], ["Coffee ___ in Brazil.", ["is grown", "grows"], 0], ["The website ___ last month.", ["was launched", "is launched"], 0], ["These pictures ___ by children.", ["were drawn", "drew"], 0]]),
 gap("Пасив.", ["The album {was released} in May. (release)", "Many languages {are spoken} in India. (speak)"])],
[["The book ___ in 1990.", ["was written", "wrote", "is writing"], 0], ["Пасив: be + ...", ["V3", "V-ing", "to V"], 0], ["The song was written ___ my friend.", ["by", "from", "with"], 0]]),
U("b1-relative", "The girl who sings", "Підрядні: who, which, that, where", "who · which · that · where", "Підрядні означальні", [
["She's the singer who won the competition last year.", "Вона та співачка, яка перемогла в конкурсі минулого року."],
["This is the app which helps me learn words.", "Це застосунок, який допомагає мені вчити слова."],
["That's the café where I draw on Sundays.", "Ось кафе, де я малюю по неділях."]],
["who|хто, який (люди)","which|який (речі)","that|який (люди і речі)","where|де","whose|чий","the one|той самий","competition|конкурс","app|застосунок"],
[["who / which / that", "who: люди · which: речі · that: і те, і те (розмовне)."], ["where / whose", "where: місце · whose: чий. The artist whose work I love."]],
[ch("Обери.", [["The man ___ lives next door is a DJ.", ["who", "which"], 0], ["The laptop ___ I bought is fast.", ["which", "who"], 0], ["The studio ___ we record is small.", ["where", "which"], 0], ["The girl ___ guitar I borrowed.", ["whose", "who"], 0]])],
[["The song ___ I like.", ["that", "who", "where"], 0], ["whose =", ["чий", "хто", "де"], 0], ["A place ___ you can relax.", ["where", "which", "who"], 0]]),
U("b1-reported", "She said she was tired", "Непряма мова: said, told", "reported speech", "Непряма мова", [
["\"I'm tired,\" she said. → She said she was tired.", "«Я втомилася», — сказала вона. → Вона сказала, що втомилася."],
["\"We'll finish the website tomorrow.\" → They told me they would finish it the next day.", "«Ми закінчимо сайт завтра». → Вони сказали мені, що закінчать його наступного дня."],
["My teacher told me to practise every day.", "Вчителька сказала мені практикуватися щодня."]],
["say - said|сказати","tell - told|сказати комусь","ask|запитати","the next day|наступного дня","the day before|напередодні","that|що","if / whether|чи","told me to|сказала мені (зробити)"],
[["Час «відступає»", "am → was · will → would · can → could · have done → had done"], ["say / tell", "She said (that)... · She told me (that)... (tell + кому!)"], ["Прохання", "told me to + V · asked me to + V: She asked me to help."]],
[ch("Обери.", [["\"I love jazz.\" → He said he ___ jazz.", ["loved", "loves"], 0], ["She ___ me she was busy.", ["told", "said"], 0], ["\"I can sing.\" → She said she ___ sing.", ["could", "can"], 0], ["He asked me ___ the door.", ["to close", "close"], 0]])],
[["\"I will call.\" → He said he ___ call.", ["would", "will", "can"], 0], ["tell + ...", ["кому", "що", "коли"], 0], ["She asked me ___ her.", ["to help", "helping", "help"], 0]])
);

/* ---------- B2 ---------- */
C.levels.push({ id: "B2", name: "B2", fresh: true, title: "Вільно", note: "Складні часи, умовні третього типу, модальні припущення, wish, пасив і непряма мова глибше.", units: [
U("b2-pastperfect", "Before I'd started", "Past Perfect", "had done", "Past Perfect", [
["When I got to the concert, the band had already started.", "Коли я прийшла на концерт, гурт уже почав грати."],
["I'd never seen such a beautiful website before I found that portfolio.", "Я ніколи не бачила такого гарного сайту, поки не знайшла те портфоліо."],
["She realised she had left her sketchbook on the train.", "Вона зрозуміла, що залишила скетчбук у потязі."]],
["already|вже","by the time|на той час, як","realise|усвідомити","portfolio|портфоліо","before|до того як","after|після того як","never ... before|ніколи раніше","leave - left|залишити"],
[["Форма", "had + V3: I had finished. She hadn't seen it."], ["Коли", "Дія сталася раніше за іншу дію в минулому: When I arrived, they had left."]],
[ch("Обери.", [["When we arrived, the film ___.", ["had started", "started"], 0], ["By the time I woke up, she ___ to work.", ["had gone", "went"], 0], ["I ___ never ___ sushi before that trip.", ["had / eaten", "have / eaten"], 0], ["After she ___ the song, she sent it to me.", ["had recorded", "has recorded"], 0]])],
[["Past Perfect = ", ["had + V3", "have + V3", "was + V-ing"], 0], ["by the time =", ["на той час, як", "вчасно", "з часом"], 0], ["She said she ___ the email.", ["had sent", "has sent", "sends"], 0]]),
U("b2-thirdcond", "If I had known...", "Третій умовний і змішаний", "if + had done, would have done", "Умовні 3 типу", [
["If I had practised more, I would have passed the audition.", "Якби я більше репетирувала, я б пройшла прослуховування."],
["If she hadn't missed the train, she wouldn't have been late.", "Якби вона не спізнилася на потяг, вона б не запізнилася."],
["If I had learned to code earlier, I would be a senior developer now.", "Якби я навчилася програмувати раніше, я б зараз була сеньйор-розробницею."]],
["audition|прослуховування","miss the train|спізнитися на потяг","regret|шкодувати","earlier|раніше","would have|би (у минулому)","senior developer|сеньйор-розробник","chance|шанс","decision|рішення"],
[["Third conditional", "If + had + V3, would have + V3. Минуле, яке вже не змінити."], ["Mixed", "If + had + V3, would + V (результат зараз): If I had slept, I wouldn't be tired now."]],
[ch("Обери.", [["If I ___ about the party, I would have come.", ["had known", "knew"], 0], ["If she had asked me, I ___ her.", ["would have helped", "would help"], 0], ["If we hadn't got lost, we ___ on time.", ["would have arrived", "will arrive"], 0], ["If I had saved money, I ___ rich now.", ["would be", "would have been"], 0]])],
[["If I had seen you, I ___ hello.", ["would have said", "would say", "said"], 0], ["Третій тип про:", ["минуле, яке не змінити", "реальне майбутнє", "звички"], 0], ["audition =", ["прослуховування", "аудиторія", "аудіо"], 0]]),
U("b2-future", "This time next year", "Future Continuous і Future Perfect", "will be doing · will have done", "Майбутні часи", [
["This time next year I'll be performing on a real stage.", "Цього часу наступного року я виступатиму на справжній сцені."],
["By Friday I'll have finished the design of the homepage.", "До п'ятниці я вже закінчу дизайн головної сторінки."],
["Don't call at eight, I'll be recording.", "Не дзвони о восьмій, я буду записуватися."]],
["this time next year|цього часу наступного року","by Friday|до п'ятниці","perform|виступати","stage|сцена","homepage|головна сторінка","in two years|через два роки","by then|на той час","deadline|дедлайн"],
[["Future Continuous", "will be + V-ing: процес у певний момент майбутнього."], ["Future Perfect", "will have + V3: щось завершиться до певного моменту. By 2030 I'll have learned three languages."]],
[ch("Обери.", [["At 9 tomorrow I ___ on a plane.", ["will be flying", "will have flown"], 0], ["By Monday we ___ the project.", ["will have finished", "will be finishing"], 0], ["Don't visit at 6, we ___ dinner.", ["will be having", "will have had"], 0], ["By the end of the year she ___ 50 paintings.", ["will have painted", "will be painting"], 0]])],
[["By 2030 I ___ English.", ["will have mastered", "will be mastered", "master"], 0], ["will be + V-ing =", ["процес у момент майбутнього", "завершення", "звичка"], 0], ["deadline =", ["кінцевий термін", "мертва лінія", "початок"], 0]]),
U("b2-deduction", "She must have forgotten", "Модальні припущення про минуле", "must have · can't have · might have", "Модальні припущення", [
["She's not answering. She must have forgotten her phone at home.", "Вона не відповідає. Напевно, забула телефон удома."],
["He can't have written this song alone, it's too complex.", "Не може бути, щоб він написав цю пісню сам, вона надто складна."],
["The site might have crashed because of too many visitors.", "Можливо, сайт упав через забагато відвідувачів."]],
["must have done|напевно зробив","can't have done|не може бути, що зробив","might / may have done|можливо, зробив","should have done|варто було","crash|падати (про сайт)","complex|складний","evidence|доказ","guess|здогадка"],
[["Впевненість", "must have + V3 (90%) · might / may / could have + V3 (50%) · can't have + V3 (майже 0%)"], ["Жаль", "should have + V3: I should have saved my file! (треба було)"]],
[ch("Обери.", [["The floor is wet. It ___ rained.", ["must have", "can't have"], 0], ["She ___ seen me, she was looking the other way.", ["can't have", "must have"], 0], ["I'm not sure why he's late. He ___ missed the bus.", ["might have", "must"], 0], ["I failed. I ___ studied more.", ["should have", "must have"], 0]])],
[["can't have + V3 =", ["не може бути, що", "не міг би", "не треба було"], 0], ["I ___ saved the file! Now it's lost.", ["should have", "must have", "can't have"], 0], ["crash (про сайт) =", ["впасти", "зламати", "завантажити"], 0]]),
U("b2-wish", "I wish I could sing like her", "I wish / If only", "wish + past · wish + had done", "Wish / If only", [
["I wish I could sing like her.", "Якби ж я могла співати, як вона."],
["I wish I hadn't deleted that file.", "Шкода, що я видалила той файл."],
["If only we had more time for drawing!", "От якби в нас було більше часу на малювання!"]],
["I wish|шкода, що; якби ж","if only|от якби","delete|видалити","regret|шкодувати","would stop|хай би перестав","time|час","could|могла б","afford|дозволити собі"],
[["Тепер", "wish + Past Simple: I wish I had a studio. (у мене немає)"], ["Минуле", "wish + had + V3: I wish I had started earlier. (але не почала)"], ["Роздратування", "wish + would: I wish you would stop talking!"]],
[ch("Обери.", [["I wish I ___ more free time.", ["had", "have"], 0], ["I wish I ___ that message. Now he's angry.", ["hadn't sent", "didn't send"], 0], ["If only I ___ play the piano!", ["could", "can"], 0], ["I wish my neighbour ___ playing drums at night.", ["would stop", "stops"], 0]])],
[["I wish I ___ rich.", ["were", "am", "will be"], 0], ["Шкода про минуле: I wish I ___ it.", ["had done", "did", "do"], 0], ["if only =", ["от якби", "тільки якщо", "якщо тільки"], 0]]),
U("b2-usedto", "I'm used to working late", "be used to / get used to", "be used to doing", "Be / get used to", [
["I'm used to working late, it doesn't bother me.", "Я звикла працювати допізна, мене це не турбує."],
["It took me months to get used to singing with headphones.", "Мені знадобилися місяці, щоб звикнути співати в навушниках."],
["I used to draw only with pencils. Now I'm used to a tablet.", "Раніше я малювала лише олівцями. Тепер я звикла до планшета."]],
["be used to + ing|звикнути, бути звиклою","get used to + ing|звикати","used to + V|колись (звичка)","bother|турбувати","headphones|навушники","tablet|планшет","get up early|рано вставати","noise|шум"],
[["Три різні речі", "used to + V: раніше (I used to live there).<br>be used to + V-ing / іменник: вже звикла.<br>get used to + V-ing: процес звикання."]],
[ch("Обери.", [["I ___ get up early. Now I don't.", ["used to", "am used to"], 0], ["She ___ working at night, it's normal for her.", ["is used to", "used to"], 0], ["You'll soon ___ the noise.", ["get used to", "used to"], 0], ["I'm not used to ___ on stage.", ["singing", "sing"], 0]])],
[["I'm used to ___ coffee.", ["drinking", "drink", "drank"], 0], ["get used to =", ["звикати", "використати", "колись"], 0], ["She used to ___ in Kyiv.", ["live", "living", "lived"], 0]]),
U("b2-passive-adv", "It is said that...", "Складний пасив", "it is said that · has been done · have sth done", "Складний пасив", [
["It is said that the band will release a new album soon.", "Кажуть, що гурт незабаром випустить новий альбом."],
["The bug has been fixed, and the site is being updated right now.", "Баг виправлено, а сайт саме оновлюється."],
["She is believed to be the best illustrator in the city.", "Вважається, що вона найкраща ілюстраторка в місті."]],
["it is said that|кажуть, що","is believed to be|вважається","is being updated|оновлюється (зараз)","has been fixed|виправлено","illustrator|ілюстратор","release|випустити","rumour|чутка","announce|оголосити"],
[["Часи в пасиві", "is being done (зараз) · has been done (вже) · will be done (буде)"], ["Безособові", "It is said / believed / known that... · She is said to be..."]],
[ch("Обери.", [["The road ___ at the moment.", ["is being repaired", "is repaired"], 0], ["The tickets ___ already ___.", ["have / been sold", "are / sold"], 0], ["It ___ that he is very rich.", ["is said", "says"], 0], ["She is thought ___ the winner.", ["to be", "being"], 0]])],
[["has been + V3 =", ["вже зроблено", "робиться", "зробиться"], 0], ["It is said ___ ...", ["that", "what", "which"], 0], ["The site ___ now.", ["is being updated", "is updating by", "updated"], 0]])
]});

/* ---------- C1 ---------- */
C.levels.push({ id: "C1", name: "C1", fresh: true, title: "Впевнено-просунуто", note: "Інверсія, cleft-речення, дієприкметникові звороти, змішані умовні, наголос і стиль.", units: [
U("c1-inversion", "Never have I heard such a voice", "Інверсія для наголосу", "Never have I... · Not only... but also", "Інверсія", [
["Never have I heard such a powerful voice.", "Ніколи я ще не чула такого потужного голосу."],
["Not only does she draw, but she also designs websites.", "Вона не лише малює, а й створює сайти."],
["Hardly had the concert started when the lights went out.", "Щойно почався концерт, як згасло світло."]],
["never have I|ніколи я не","not only... but also|не лише... а й","hardly... when|щойно... як","rarely|рідко","under no circumstances|за жодних обставин","little did I know|я й гадки не мала","no sooner... than|щойно... як","powerful|потужний"],
[["Як утворити", "Заперечне слово на початок + допоміжне дієслово + підмет: Rarely do I cook. Never had she seen..."], ["Де", "Офіційна мова, пісні, промови, сильні емоції."]],
[ch("Обери.", [["Never ___ such a beautiful sunset.", ["have I seen", "I have seen"], 0], ["Not only ___ sing, she also plays the violin.", ["does she", "she does"], 0], ["Little ___ that she would become famous.", ["did I know", "I knew"], 0], ["Under no circumstances ___ open this file.", ["should you", "you should"], 0]])],
[["Rarely ___ late.", ["is she", "she is", "she"], 0], ["little did I know =", ["я й гадки не мала", "я трохи знала", "я мало вчила"], 0], ["Hardly had we left ___ it rained.", ["when", "than", "then"], 0]]),
U("c1-cleft", "What I love is...", "Cleft sentences: наголос", "What I need is... · It was... that", "Cleft sentences", [
["What I love about music is the feeling it gives me.", "Що я люблю в музиці, то це відчуття, яке вона дає."],
["It was my teacher who encouraged me to draw.", "Саме моя вчителька заохотила мене малювати."],
["All I need is a quiet room and a good microphone.", "Усе, що мені треба, це тиха кімната і хороший мікрофон."]],
["what I love is|що я люблю, то це","it was ... who|саме ... (хто)","all I need is|усе, що мені треба","the thing is|справа в тому, що","encourage|заохочувати","the reason why|причина, чому","the place where|місце, де","microphone|мікрофон"],
[["What-cleft", "What + підмет + дієслово + is/was: What I need is a break."], ["It-cleft", "It is/was + X + that/who: It was in Paris that we met."]],
[ch("Обери.", [["___ I need is more practice.", ["What", "That"], 0], ["It was Anna ___ designed this logo.", ["who", "what"], 0], ["___ I want is to sleep.", ["All", "Every"], 0], ["It was in 2020 ___ I started singing.", ["that", "when that"], 0]])],
[["What I need ___ coffee.", ["is", "it is", "are"], 0], ["It was him ___ called.", ["who", "which", "what"], 0], ["the thing is =", ["справа в тому, що", "річ є", "ось річ"], 0]]),
U("c1-participle", "Having finished the track...", "Дієприкметникові звороти", "Having done · V-ing clauses · V3 clauses", "Participle clauses", [
["Having finished the track, she sent it to the label.", "Закінчивши трек, вона надіслала його на лейбл."],
["Walking through the city, I noticed the street art everywhere.", "Гуляючи містом, я помітила стріт-арт усюди."],
["Built in a weekend, the website still works perfectly.", "Створений за вихідні, сайт досі працює ідеально."]],
["having done|зробивши","walking|гуляючи","built|створений","notice|помічати","label|лейбл","street art|стріт-арт","track|трек","while doing|під час того, як"],
[["Активні", "V-ing (одночасно) · Having + V3 (спершу одне, потім друге)"], ["Пасивні", "V3: Written in 1990, the song is still popular."]],
[ch("Обери.", [["___ the email, I closed my laptop.", ["Having sent", "Sending"], 0], ["___ in Italy, this guitar is expensive.", ["Made", "Making"], 0], ["___ down the street, she saw an old friend.", ["Walking", "Walked"], 0], ["___ the lyrics, he started to sing.", ["Having learned", "Learned"], 0]])],
[["Having + V3 =", ["зробивши (спершу)", "роблячи", "зроблений"], 0], ["___ by a famous artist, the picture...", ["Painted", "Painting", "Having painting"], 0], ["notice =", ["помічати", "нотатка", "повідомлення"], 0]]),
U("c1-mixed", "Provided that you practise", "Змішані умовні та альтернативи if", "provided that · unless · otherwise · but for", "Умовні: просунуто", [
["Provided that you practise daily, your English will improve fast.", "За умови, що ти практикуєшся щодня, твоя англійська швидко покращиться."],
["Save your work, otherwise you'll lose everything.", "Збережи роботу, інакше втратиш усе."],
["But for my friends' support, I would never have released my first song.", "Якби не підтримка друзів, я б ніколи не випустила свою першу пісню."]],
["provided that|за умови, що","as long as|доки, якщо тільки","unless|якщо не","otherwise|інакше","but for|якби не","in case|на випадок, якщо","supposing|припустімо","support|підтримка"],
[["Альтернативи if", "provided / as long as (за умови) · unless (якщо не) · in case (на випадок)"], ["Інверсія в умовних", "Had I known = If I had known · Should you need help = If you need help · Were I you = If I were you"]],
[ch("Обери.", [["___ I known, I would have come.", ["Had", "If"], 0], ["Take a jacket ___ it gets cold.", ["in case", "unless"], 0], ["You can borrow it ___ you bring it back.", ["as long as", "unless"], 0], ["Hurry, ___ we'll miss the start.", ["otherwise", "unless"], 0]])],
[["Should you need help, ___ me.", ["call", "called", "will call"], 0], ["unless =", ["якщо не", "якщо", "доки"], 0], ["but for =", ["якби не", "але для", "крім"], 0]]),
U("c1-emphasis", "The more I practise, the better I get", "Наголос: the more... the more, do/did, so/such", "the + comparative · do / did · so / such", "Наголос і порівняння", [
["The more I practise, the better my voice gets.", "Чим більше я практикуюся, тим кращим стає мій голос."],
["I did send you the file, check your spam!", "Я ж справді надіслала тобі файл, перевір спам!"],
["It was such a good concert that I couldn't sleep afterwards.", "Це був такий класний концерт, що я потім не могла заснути."]],
["the more... the better|чим більше... тим краще","the sooner the better|чим швидше, тим краще","do / did (наголос)|справді","so + прикметник|такий","such a + прикметник + іменник|такий","that|що (наслідок)","afterwards|потім","even|навіть"],
[["The + comparative", "The + порівняльний ступінь ..., the + порівняльний ...: The older I get, the happier I am."], ["do / did", "Наголос у ствердженні: I do love you. She did call."], ["so / such", "so beautiful · such a beautiful song · so much / so many"]],
[ch("Обери.", [["The more you read, ___ you learn.", ["the more", "more"], 0], ["It was ___ a long day.", ["such", "so"], 0], ["She sings ___ beautifully.", ["so", "such"], 0], ["The ___, the better.", ["sooner", "soon"], 0]]),
 gap("The ... the ...", ["The {harder} you work, the {luckier} you get. (hard, lucky)", "The {bigger} the city, the {more expensive} the rent. (big, expensive)"])],
[["The ___ I sleep, the ___ I feel.", ["more / better", "most / best", "much / good"], 0], ["It was ___ cold that...", ["so", "such", "such a"], 0], ["I ___ love this song! (наголос)", ["do", "am", "does"], 0]]),
U("c1-futurepast", "I was going to call you", "Майбутнє в минулому", "was going to · would · was about to", "Майбутнє в минулому", [
["I was going to call you, but my phone died.", "Я збиралася тобі подзвонити, але телефон розрядився."],
["I knew she would become a star one day.", "Я знала, що вона колись стане зіркою."],
["We were about to leave when the drummer finally arrived.", "Ми вже збиралися йти, коли нарешті прийшов барабанщик."]],
["was going to|збиралася","would|буде (у минулому)","was about to|от-от мала","phone died|телефон розрядився","drummer|барабанщик","finally|нарешті","one day|колись","plan|план"],
[["Плани, що не здійснились", "was / were going to + V: I was going to study, but..."], ["Погляд у майбутнє з минулого", "would + V: She said she would help. I knew it would rain."]],
[ch("Обери.", [["I ___ buy it, but it was sold out.", ["was going to", "will"], 0], ["He promised he ___ come.", ["would", "will"], 0], ["The show ___ start when the power went off.", ["was about to", "would"], 0], ["I thought it ___ be easy.", ["would", "will"], 0]])],
[["was about to =", ["от-от мала", "була про", "збиралася колись"], 0], ["She said she ___ text me.", ["would", "will", "is going"], 0], ["I ___ to call you, sorry!", ["was going", "will going", "am going"], 0]])
]});

/* ---------- C2 ---------- */
C.levels.push({ id: "C2", name: "C2", fresh: true, title: "Майстерно", note: "Формальні структури, еліпсис, стиль, ідіоми і фразові дієслова з живої мови.", units: [
U("c2-subjunctive", "I suggest that she be informed", "Субʼюнктив і формальні структури", "suggest that she be · It's time we went", "Субʼюнктив", [
["The manager insisted that every designer attend the meeting.", "Менеджер наполіг, щоб кожен дизайнер був на зустрічі."],
["It's high time we updated this old website.", "Давно пора оновити цей старий сайт."],
["I'd rather you didn't post my drawings without asking.", "Я б воліла, щоб ти не публікував мої малюнки, не спитавши."]],
["insist that|наполягати, щоб","suggest that|пропонувати, щоб","it's high time|давно пора","I'd rather you...|я б воліла, щоб ти...","as if|ніби","be informed|бути поінформованим","attend|бути присутнім","essential that|важливо, щоб"],
[["Субʼюнктив", "suggest / insist / recommend / essential that + базова форма без -s: I suggest he call her."], ["Минуле для теперішнього", "It's time we left. I'd rather you stayed. He acts as if he were the boss."]],
[ch("Обери.", [["I suggest that he ___ a doctor.", ["see", "sees"], 0], ["It's time we ___ home.", ["went", "go"], 0], ["I'd rather you ___ it now.", ["did", "do"], 0], ["She talks as if she ___ an expert.", ["were", "is being"], 0]])],
[["It is essential that she ___ on time.", ["be", "is", "will be"], 0], ["It's high time =", ["давно пора", "високий час", "вчасно"], 0], ["I'd rather you ___.", ["stayed", "stay", "staying"], 0]]),
U("c2-ellipsis", "So do I, I hope so", "Еліпсис і заміщення", "so do I · I hope so · I'm afraid not", "Еліпсис", [
["— I love this band. — So do I! — Neither does my sister, she hates rock.", "— Я обожнюю цей гурт. — Я теж! — А моя сестра ні, вона ненавидить рок."],
["— Will the site be ready by Monday? — I hope so. / I'm afraid not.", "— Сайт буде готовий до понеділка? — Сподіваюся. / Боюся, що ні."],
["I wanted to finish the painting, but I didn't have time to.", "Я хотіла закінчити картину, але не встигла."]],
["so do I|я теж","neither do I|я теж ні","I hope so|сподіваюся","I'm afraid not|боюся, що ні","I think so|думаю, так","I don't think so|не думаю","to (замість дієслова)|(щоб не повторювати)","one / ones|той / ті (заміна)"],
[["So / neither", "So + допоміжне + підмет: So do I. So can she. Neither have we."], ["So / not", "I hope so. I guess not. I'm afraid so."], ["Пропуск", "I'd love to (go). You can if you want (to)."]],
[ch("Обери.", [["— I'm tired. — ___ I.", ["So am", "So do"], 0], ["— I can't swim. — ___ can I.", ["Neither", "So"], 0], ["— Is it going to rain? — I hope ___.", ["not", "no"], 0], ["I wanted to call, but I forgot ___.", ["to", "it to"], 0]])],
[["— I've seen it. — So ___ I.", ["have", "do", "am"], 0], ["I'm afraid not =", ["боюся, що ні", "я не боюся", "я злякалась"], 0], ["— She doesn't drink. — Neither ___ I.", ["do", "am", "don't"], 0]]),
U("c2-style", "From casual to formal", "Стиль: номіналізація, регістри", "nominalisation · register", "Стиль і регістр", [
["Casual: We decided to change the design because users complained.", "Розмовно: Ми вирішили змінити дизайн, бо користувачі скаржилися."],
["Formal: The decision to redesign the interface followed numerous user complaints.", "Офіційно: Рішення змінити інтерфейс було ухвалене після численних скарг користувачів."],
["In songs, people often drop words: \"Gonna\", \"wanna\", \"ain't\", \"y'all\".", "У піснях часто ковтають слова: gonna, wanna, ain't, y'all."]],
["decision|рішення","complaint|скарга","numerous|численний","interface|інтерфейс","gonna = going to|збираюся (розмовне)","wanna = want to|хочу (розмовне)","ain't = isn't / am not|не (сленг)","y'all = you all|ви всі"],
[["Номіналізація", "decide → decision · improve → improvement · fail → failure. Робить текст офіційнішим."], ["Регістри", "Розмовне (gonna, kinda, stuff) · нейтральне · офіційне (therefore, numerous, regarding)."]],
[ch("Обери офіційніший варіант.", [["Офіційно:", ["The improvement of the service", "Making the service better and stuff"], 0], ["gonna =", ["going to", "gone to"], 0], ["kinda =", ["kind of", "a kind"], 0], ["Офіційно замість 'about':", ["regarding", "like"], 0]])],
[["wanna =", ["want to", "want a", "wanted"], 0], ["failure — від", ["fail", "fall", "file"], 0], ["numerous =", ["численний", "нумерований", "один"], 0]]),
U("c2-idioms", "Break a leg!", "Ідіоми і фразові з живої мови", "idioms · phrasal verbs", "Ідіоми", [
["Before my first gig my friends said, \"Break a leg!\"", "Перед першим виступом друзі сказали: «Ні пуху ні пера!»"],
["The new feature was a piece of cake to build, but the design took ages.", "Нову функцію було легко зробити, а от дизайн забрав купу часу."],
["I'm on cloud nine: my drawing went viral overnight!", "Я на сьомому небі: мій малюнок за ніч став вірусним!"]],
["break a leg|ні пуху ні пера","a piece of cake|легкотня","take ages|займати купу часу","on cloud nine|на сьомому небі","overnight|за ніч","hit the road|вирушати","call it a day|на сьогодні все","under the weather|нездужати","spill the tea|розкажи плітки (сленг)","no cap|чесно (сленг)"],
[["Ідіоми", "Значення не дорівнює сумі слів. Вчи їх фразою з прикладом."], ["Де почути", "Серіали, пісні, подкасти. Зустріла ідіому, додай подвійним кліком."]],
[ch("Що означає?", [["It's a piece of cake.", ["Це легко", "Це торт"], 0], ["Let's call it a day.", ["На сьогодні все", "Подзвонимо вдень"], 0], ["I'm under the weather.", ["Я нездужаю", "Я під дощем"], 0], ["Break a leg!", ["Успіху!", "Зламай ногу!"], 0]])],
[["on cloud nine =", ["дуже щаслива", "у хмарах", "дев'ятий поверх"], 0], ["take ages =", ["займати багато часу", "старіти", "брати роки"], 0], ["hit the road =", ["вирушати", "бити дорогу", "ремонтувати"], 0]])
]});
})();
