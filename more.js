/* Lessons added from Lana's later class materials (screenshots and notes sent 2026-12-02). Loaded after content.js. */
(function () {
const C = window.COURSE, L = id => C.levels.find(l => l.id === id);
const U = id => C.levels.flatMap(l => l.units).find(u => u.id === id);

/* ---------- A2 ---------- */
L("A2").units.push(
{ id: "a2-willgoing", title: "Will or going to?", uk: "Майбутнє: will чи be going to", gram: "will vs be going to",
text: { title: "Saturday plans", paras: [
["Kate: What are you going to do on Saturday?", "Кейт: Що ти збираєшся робити в суботу?"],
["Tom: I'm going to paint the kitchen. I bought the paint yesterday.", "Том: Я збираюся пофарбувати кухню. Я вчора купив фарбу."],
["Kate: Nice! I'm sure it will look fantastic.", "Кейт: Клас! Я впевнена, що буде виглядати чудово."],
["Tom: Oh no, look at those clouds. It's going to rain.", "Том: Ой ні, подивись на ці хмари. Зараз піде дощ."],
["Kate: Don't worry, I'll lend you my umbrella.", "Кейт: Не хвилюйся, я позичу тобі свою парасольку."],
["Tom: Thanks! I think I'll call you after I finish.", "Том: Дякую! Думаю, я подзвоню тобі, коли закінчу."]
]},
vocab: ["will|буде, зроблю (рішення зараз, прогноз-думка)","won't = will not|не буде","be going to|збиратися (план, видно що станеться)","prediction|прогноз","decision|рішення","intention|намір","I'm sure|я впевнена","I think...|я думаю...","probably|напевно","look at those clouds|подивись на ці хмари","crash|врізатися","get married|одружитися","graduate|закінчити навчання","traffic|затори, рух","election|вибори","score a goal|забити гол"],
grammar: [
["Will: форма", "+ I will pay. / I'll pay.<br>− I will not pay. / I won't pay.<br>? Will you pay? — Yes, I will. / No, I won't."],
["Be going to: форма", "+ He is going to pay. / He's going to pay.<br>− He is not going to pay. / He isn't going to pay.<br>? Is he going to pay? — Yes, he is. / No, he isn't."],
["Прогноз", "will: я так думаю. He will love your present. They won't win their next match.<br>going to: я це бачу. Stop! We're going to crash! Look at those clouds. It's going to rain."],
["Рішення", "will: вирішую прямо зараз. We don't have milk. — Don't worry, I'll buy some after work.<br>going to: план, вже вирішено. I'm going to have a drink after work. We are going to get married soon."]
],
ex: [
{ t: "choice", q: "Обери правильний варіант (вправа з дошки).", items: [
["A: I don't think he ___ come tonight. B: But he says he ___ come.", ["will / will", "is going to / will", "will / is going to"], 2],
["A: I've bought this paint because I ___ the kitchen. B: I'm sure it ___ fantastic.", ["'m going to paint / will look", "will paint / 's looking", "will paint / will look"], 0],
["A: What ___ after you graduate? B: I ___ around the world.", ["will you do / 'm going to travel", "are you going to do / 'm going to travel", "are you going to do / will travel"], 1],
["A: ___ for a walk later? B: No. I ___ home.", ["Are you going to go / 'm going to stay", "Will you go / 'm going to stay", "Will you go / will stay"], 0],
["A: I need the camera because I ___ some pictures. But I don't know how it works. B: Don't worry. I ___ you.", ["'ll take / 'll show", "'m going to take / 'll show", "'ll take / 'm going to show"], 1],
["A: ___ to work today? B: Yes, but the traffic is awful, so I ___ late.", ["Will you drive / will be", "Will you drive / 'm going to be", "Are you going to drive / 'm going to be"], 2],
["A: Hurry up! The bus is leaving. You ___ it. B: No, I ___ the train. It's faster.", ["are going to miss / 'm going to take", "will miss / will take", "are going to miss / will take"], 2],
["A: According to the voting numbers, I ___ the election. B: What ___ when you are the president?", ["will win / are you going to do", "'m going to win / are you going to do", "will win / will do"], 1],
["A: They are winning 2-1 and there are only 2 minutes left. They ___ this match. B: No, I think maybe Manchester United ___ a goal in the last minute.", ["are going to win / will score", "will win / will score", "are going to win / are going to score"], 0],
["A: Don't make so much noise. You ___ dad. B: OK. I ___ now.", ["will wake up / will stop", "will wake up / 'm going to stop", "are going to wake up / will stop"], 2]
] },
{ t: "gap", q: "Will чи going to? Постав форму.", items: ["The phone is ringing. — I {'ll} get it!", "We {are going to} visit Rome in May. We booked the hotel.", "I think you {will} like this film.", "Look! That glass {is going to} fall!"] }
],
test: [["Look at the sky! It ___ rain.", ["will", "is going to", "going"], 1], ["I'm thirsty. — I ___ get you some water.", ["'ll", "'m going to", "am"], 0], ["won't =", ["will not", "want not", "was not"], 0], ["We ___ get married next year. We have a date.", ["will", "are going to", "going to"], 1]],
links: []
},
{ id: "a2-taste", title: "Tasty or gross?", uk: "Їжа: смак і текстура", gram: "adjectives · taste & texture",
text: { title: "Nina's meals", paras: [
["Nina has three meals a day. For breakfast she always has the same thing: coffee and toast with peanut butter.", "Ніна їсть тричі на день. На сніданок у неї завжди те саме: кава і тост з арахісовою пастою."],
["At eleven she has a light snack at her desk, usually an apple or some nuts.", "Об одинадцятій вона легко перекушує за столом, зазвичай яблуком чи горіхами."],
["For lunch she often eats leftovers from the day before. Sometimes she buys juice from the vending machine.", "На обід вона часто їсть залишки з учорашнього дня. Інколи купує сік в автоматі."],
["She doesn't like greasy food, but she loves crunchy vegetables and tender chicken.", "Вона не любить жирну їжу, але обожнює хрусткі овочі й ніжну курку."],
["Tonight she is having fish. It smells strong, so she won't take the leftovers to work tomorrow.", "Сьогодні ввечері в неї риба. Вона сильно пахне, тож завтра вона не візьме залишки на роботу."]
]},
vocab: ["savoury|пікантний, солоний (не солодкий)","sweet|солодкий","greasy|жирний, масляний","sour|кислий","light|легкий","heavy|важкий, ситний","chewy|тягучий (довго жувати)","crunchy|хрусткий","appetizing|апетитний","gross|огидний","spicy|гострий","tender|ніжний, м'який","delicious|дуже смачний","tasty|смачний","raw|сирий (не приготований)","leftovers|залишки їжі","vending machine|автомат з напоями","snack|перекус","stay hydrated|пити достатньо води","peanut butter|арахісова паста","gummies|жувальні цукерки"],
grammar: [["Прикметник перед іменником", "a crunchy apple, tender chicken, greasy food"], ["Після be, look, smell, taste", "The soup smells so appetizing! Old bread tastes gross."], ["very / so / too", "very greasy, so appetizing, too spicy (занадто)"]],
ex: [{ t: "choice", q: "Обери слово (вправа з дошки).", items: [
["I don't want a cake, I prefer ___ snacks like cheese and crackers.", ["savoury", "sweet"], 0],
["Pizza and fried chicken can be very ___, so don't eat too much.", ["greasy", "sour"], 0],
["Fresh salads are very ___ and healthy for lunch.", ["light", "heavy"], 0],
["These gummies and candies are very ___.", ["chewy", "crunchy"], 0],
["The soup smells so ___! I can't wait to eat it.", ["appetizing", "gross"], 0],
["Raw broccoli and cucumbers are ___.", ["crunchy", "spicy"], 0],
["This steak is very ___ and easy to cut.", ["tender", "greasy"], 0],
["Old bread usually tastes ___, so we shouldn't eat it.", ["gross", "delicious"], 0]
] }],
test: [["chewy =", ["тягучий", "хрусткий", "кислий"], 0], ["The opposite of light food:", ["heavy", "tender", "raw"], 0], ["leftovers =", ["залишки їжі", "овочі", "ліві"], 0]],
links: [["$1 Street Food Around The World (YouTube)", "https://www.youtube.com/results?search_query=%241+street+food+around+the+world"]]
},
{ id: "a2-money", title: "Money talk", uk: "Гроші: earn, spend, borrow, lend", gram: "pay for · borrow from · lend to",
text: { title: "My budget", paras: [
["I earn money as a developer and I try to save a little every month.", "Я заробляю гроші як розробниця і намагаюся щомісяця трохи відкладати."],
["I don't want to waste money on things I don't need.", "Я не хочу марнувати гроші на речі, які мені не потрібні."],
["Last week my friend borrowed fifty euros from me. I lent her the money because she is a good friend.", "Минулого тижня подруга позичила в мене п'ятдесят євро. Я позичила їй гроші, бо вона хороша подруга."],
["How much does it cost? Can I pay for it by credit card, or do you only take cash?", "Скільки це коштує? Можна заплатити карткою, чи ви приймаєте лише готівку?"]
]},
vocab: ["earn|заробляти","spend|витрачати","save|заощаджувати, зберігати","waste|марнувати","borrow|позичати в когось","lend|давати в борг","cost|коштувати","cash|готівка","credit card|кредитна картка","pay for|платити за","purchase|покупка, купувати","taxes|податки","budget|бюджет"],
grammar: [["borrow vs lend", "borrow FROM: I borrowed money from Anna. (взяла)<br>lend TO: Anna lent money to me. / Anna lent me money. (дала)"], ["pay for", "I paid for the tickets. Але: I paid 20 euros. (без for перед сумою)"], ["Неправильні", "spend - spent - spent · lend - lent - lent · pay - paid - paid · cost - cost - cost"]],
ex: [{ t: "gap", q: "Постав слово.", items: ["Can I {borrow} your pen? (взяти)", "She {lent} me her car yesterday.", "How much does it {cost}?", "I want to {save} money for a trip.", "Don't {waste} time on social media!", "I paid {for} the coffee."] }],
test: [["Can you ___ me 10 euros?", ["lend", "borrow", "earn"], 0], ["I ___ a book from the library.", ["lent", "borrowed", "paid"], 1], ["cash =", ["готівка", "картка", "податок"], 0]],
links: []
},
{ id: "a2-airport", title: "At the airport", uk: "В аеропорту", gram: "check in · take off · land",
text: { title: "My flight to Seoul", paras: [
["I arrived at the airport early and went to the check-in desk.", "Я приїхала в аеропорт заздалегідь і пішла до стійки реєстрації."],
["The woman weighed my suitcase on the scale. It was overweight, so I paid extra. Company policy!", "Жінка зважила мою валізу. Був перевіс, тож я доплатила. Така політика компанії!"],
["She gave me my boarding pass: row 12, seat C. Then I checked the departures board and found my gate.", "Вона дала мені посадковий талон: ряд 12, місце C. Потім я подивилася табло вильоту і знайшла свій вихід."],
["I bought some jewellery in duty free. On the plane I put my bag in the overhead locker and wore my seat belt.", "Я купила прикраси в дьюті-фрі. У літаку поклала сумку на полицю і пристебнулася."],
["The plane took off on time and landed eleven hours later.", "Літак злетів вчасно і приземлився через одинадцять годин."]
]},
vocab: ["airport|аеропорт","check in|зареєструватися (на рейс)","check-in desk|стійка реєстрації","boarding card / boarding pass|посадковий талон","ticket|квиток","baggage / luggage|багаж","suitcase|валіза","scale|ваги","overweight|перевага багажу","departures board|табло вильоту","departure|виліт","gate|вихід на посадку","flight|рейс, політ","plane|літак","seat|місце","row|ряд","duty free|дьюті-фрі","overhead locker|багажна полиця","seat belt|ремінь безпеки","meal|їжа, прийом їжі","take off|злітати; знімати (одяг)","land|приземлятися; земля","company policy|політика компанії","passport|паспорт"],
grammar: [["Фразові дієслова", "check in → I checked in online.<br>take off → The plane took off at 9. / Take off your shoes.<br>get on / get off the plane"], ["Past Simple подорожі", "arrive → arrived · go → went · buy → bought · take → took · land → landed"]],
ex: [{ t: "gap", q: "Встав слово.", items: ["Please fasten your {seat belt}.", "Put your bag in the {overhead locker}.", "Our {flight} is delayed.", "The plane {took off} at 10 and {landed} at 2."] },
{ t: "choice", q: "Що це?", items: [["the place where you wait to get on the plane", ["gate", "row", "scale"], 0], ["the screen with all flights", ["departures board", "duty free", "boarding pass"], 0]] }],
test: [["boarding pass =", ["посадковий талон", "паспорт", "квиток у кіно"], 0], ["The plane ___ on time.", ["landed", "landing", "land"], 0], ["overweight baggage =", ["перевіс багажу", "легкий багаж", "загублений багаж"], 0]],
links: []
},
{ id: "a2-bob", title: "A street cat named Bob", uk: "Справжня історія: Past Simple", gram: "past simple · past continuous",
text: { title: "James and Bob", paras: [
["James Bowen was a street musician in London. He played the guitar to earn money.", "Джеймс Боуен був вуличним музикантом у Лондоні. Він грав на гітарі, щоб заробляти гроші."],
["His life was difficult, and he was trying to stop using drugs.", "Його життя було важким, і він намагався кинути вживати наркотики."],
["One day in 2007 he found an injured ginger cat in his building. The cat had a sore leg.", "Одного дня у 2007 році він знайшов у своєму будинку пораненого рудого кота. У кота боліла лапа."],
["James felt sorry for the cat, so he took care of him and gave him food and medicine.", "Джеймсу стало шкода кота, тож він доглядав за ним і давав йому їжу та ліки."],
["When the cat got better, he didn't leave. James named him Bob, and they became best friends.", "Коли кіт одужав, він не пішов. Джеймс назвав його Бобом, і вони стали найкращими друзями."],
["James wrote a book about Bob. It became popular around the world, and later it became a film.", "Джеймс написав книжку про Боба. Вона стала популярною по всьому світу, а згодом за нею зняли фільм."],
["The story shows that kindness and friendship can make life better.", "Ця історія показує, що доброта і дружба можуть зробити життя кращим."]
]},
vocab: ["around the world|по всьому світу","feel sorry for someone|співчувати комусь","injured|поранений","ginger cat|рудий кіт","ginger|імбир; рудий","a sore leg|хвора нога","kindness|доброта","use drugs|вживати наркотики","earn money|заробляти гроші","street musician|вуличний музикант","take care of|доглядати","get better|одужувати","become - became|ставати","friendship|дружба","hope|надія"],
grammar: [["Past Simple", "found, had, felt, took, gave, became, wrote: завершені дії в минулому."], ["Past Continuous", "was/were + -ing: тривала дія тоді. He was trying to stop..."]],
ex: [{ t: "gap", q: "Заповни пропуски (слова: drugs, injured ginger cat, sore, sorry, music, pictures, around the world, kindness).", items: ["He was trying to stop using {drugs}.", "He found an {injured ginger cat}.", "The cat had a {sore} leg.", "James felt {sorry} for the cat.", "He went to play {music} on the street.", "People stopped to take {pictures}.", "The book became popular {around the world}.", "Friendship and {kindness} can make life better."] }],
test: [["ginger cat =", ["рудий кіт", "чорний кіт", "імбирний пряник"], 0], ["feel sorry for =", ["співчувати", "вибачатися", "сумувати"], 0], ["find →", ["found", "finded", "fund"], 0]],
links: []
}
);

/* Past simple: formation chart from the board */
const ps = U("a2-pastsimple");
if (ps) ps.grammar.push(
["Утворення: +", "I / he / she / it / you / we / they + V2. Правильні: + -ed (played, watched). Неправильні: друга форма (went)."],
["Утворення: −", "did not (didn't) + базова форма для всіх: I didn't play. He didn't watch."],
["Утворення: ?", "Did + підмет + базова форма: Did she study? — Yes, she did. / No, she didn't."],
["Правопис -ed", "work → worked · live → lived · study → studied · enjoy → enjoyed · stop → stopped · plan → planned"]
);

/* ---------- B1 ---------- */
const cond = U("b1-conditional");
if (cond) {
  cond.title = "If...: first & second conditional"; cond.uk = "Умовні речення 1 і 2 типу"; cond.gram = "first & second conditional";
  cond.text.paras.push(["If I won the lottery, I would buy a house by the sea.", "Якби я виграла в лотерею, купила б будинок біля моря."], ["If I were you, I would wait before making a decision.", "На твоєму місці я б почекала, перш ніж вирішувати."]);
  cond.vocab.push("would|би","could|могла б","might|можливо б","lottery|лотерея","salary|зарплата","unreal|нереальний");
  cond.grammar.push(["Second conditional", "If + past simple, would / could / might + дієслово. Нереальні ситуації зараз чи в майбутньому.<br>If I won the lottery, I would buy a yacht.<br>If I had a better salary, I could travel more.<br>If I were you, I might wait."], ["1 чи 2?", "1: можливо (If you study, you will pass). 2: уявне (If I were rich, I would travel)."]);
  cond.ex.push({ t: "gap", q: "Second conditional.", items: ["If I {had} more time, I {would learn} Korean. (have, learn)", "If she {were} rich, she {would buy} a yacht. (be, buy)", "What {would} you do if you {won} the lottery? (do, win)"] },
    { t: "choice", q: "Перший чи другий?", items: [["If it ___ tomorrow, we will stay home.", ["rains", "rained"], 0], ["If I ___ you, I would call her.", ["were", "am"], 0], ["If he doesn't call, you ___ tell me immediately.", ["should", "would"], 0]] });
  cond.test.push(["If I ___ a car, I would drive to work.", ["had", "have", "will have"], 0], ["If I were you, I ___ wait.", ["would", "will", "am"], 0]);
}

L("B1").units.push(
{ id: "b1-gerund", title: "Enjoy doing, want to do", uk: "Герундій чи інфінітив", gram: "verb + -ing / verb + to",
text: { title: "My weekend", paras: [
["I enjoy travelling, but I don't mind staying at home at the weekend.", "Я люблю подорожувати, але не проти посидіти вдома на вихідних."],
["I want to learn Korean, so I practise speaking every day.", "Я хочу вивчити корейську, тому щодня практикую говоріння."],
["I keep procrastinating, but I promised to finish my song this month.", "Я все відкладаю, але пообіцяла закінчити пісню цього місяця."],
["My friend offered to help me, and I decided to accept.", "Подруга запропонувала допомогти, і я вирішила погодитися."]
]},
vocab: ["enjoy doing|насолоджуватися","admit doing|визнавати","mind doing|бути проти","avoid doing|уникати","can't help doing|не можу не","consider doing|розглядати","dislike doing|не любити","feel like doing|мати бажання","finish doing|закінчувати","give up doing|кинути","miss doing|сумувати за","practise doing|практикувати","suggest doing|пропонувати","want to do|хотіти","learn to do|вчитися","offer to do|пропонувати (допомогу)","afford to do|дозволити собі","agree to do|погодитися","ask to do|просити","choose to do|обрати","decide to do|вирішити","expect to do|очікувати","hope to do|сподіватися","plan to do|планувати","prepare to do|готуватися","promise to do|обіцяти","refuse to do|відмовитися","would like to do|хотіла б","steal - stole - stolen|красти","necklace|намисто"],
grammar: [
["+ -ing", "enjoy, admit, mind, avoid, can't help, consider, dislike, feel like, finish, give up, miss, practise, suggest<br>I enjoy travelling. He admitted stealing the necklace. I don't mind waiting if you're busy."],
["+ to", "want, learn, offer, afford, agree, ask, choose, decide, expect, hope, plan, prepare, promise, refuse, would like<br>I want to speak to the manager. She's learning to play the piano. He offered to help us wash up."]
],
ex: [{ t: "choice", q: "-ing чи to?", items: [
["I enjoy ___ to music.", ["listening", "to listen"], 0], ["She decided ___ a new car.", ["buying", "to buy"], 1], ["Do you mind ___ the window?", ["opening", "to open"], 0], ["We can't afford ___ on holiday this year.", ["going", "to go"], 1], ["He gave up ___ last year.", ["smoking", "to smoke"], 0], ["They promised ___ early.", ["coming", "to come"], 1], ["I feel like ___ pizza tonight.", ["eating", "to eat"], 0], ["She refused ___ the question.", ["answering", "to answer"], 1]
] },
{ t: "gap", q: "Постав форму.", items: ["I hope {to see} you soon. (see)", "Stop procrastinating and finish {writing} your essay! (write)", "He suggested {going} to the cinema. (go)", "I would like {to try} sushi. (try)"] }],
test: [["I don't mind ___.", ["waiting", "to wait", "wait"], 0], ["She wants ___ the manager.", ["to speak", "speaking", "speak"], 0], ["Which verb takes -ing?", ["avoid", "decide", "hope"], 0], ["Which verb takes to?", ["promise", "enjoy", "finish"], 0]],
links: []
},
{ id: "b1-havedone", title: "Have it done", uk: "Have / get something done", gram: "have something done",
text: { title: "A busy week at home", paras: [
["I don't have time to go shopping, so I have my groceries delivered.", "У мене немає часу ходити по магазинах, тож мені доставляють продукти."],
["Last week I had my car serviced and my coat dry-cleaned.", "Минулого тижня мені обслужили машину і зробили хімчистку пальта."],
["The kitchen tap is leaking. I need to get the plumbing checked.", "Кран на кухні протікає. Треба, щоб перевірили сантехніку."],
["It's so hot this summer! We're going to have air conditioning installed.", "Цього літа так спекотно! Ми збираємося встановити кондиціонер."]
]},
vocab: ["delivered|доставлений","have groceries delivered|замовити доставку продуктів","serviced|обслугований","repaired / fixed|відремонтований","have a car serviced|віддати машину на техобслуговування","cleaned|почищений","have clothes dry-cleaned|віддати одяг у хімчистку","inspected / checked|перевірений","get the plumbing checked|перевірити сантехніку","installed|встановлений","have air conditioning installed|встановити кондиціонер","haircut|стрижка","have my hair cut|підстригтися (у майстра)","plumbing|сантехніка"],
grammar: [["Форма", "have / get + предмет + V3 (третя форма)<br>I have my hair cut. I had my car repaired. I'm going to get my nails done."], ["Значення", "Хтось інший робить це для мене. I cut my hair = сама. I had my hair cut = у перукаря."]],
ex: [{ t: "gap", q: "Have something done.", items: ["I {have} my groceries {delivered} every week. (deliver)", "She {had} her phone {repaired} yesterday. (repair)", "We need to {get} the car {serviced}. (service)", "They are going to have air conditioning {installed}. (install)"] }],
test: [["I had my hair ___.", ["cut", "cutting", "to cut"], 0], ["have clothes dry-cleaned =", ["віддати одяг у хімчистку", "випрати самій", "купити одяг"], 0], ["Форма: have + object + ...", ["V3", "V-ing", "to + V"], 0]],
links: []
},
{ id: "b1-online", title: "Online life & digital detox", uk: "Соцмережі і цифровий детокс", gram: "phrasal verbs · scroll through, turn off",
text: { title: "Too much screen time", paras: [
["Every morning I check notifications and scroll through my feed before I get up.", "Щоранку я перевіряю сповіщення і гортаю стрічку ще до того, як встану."],
["I want to stay in the loop, but I often end up spending hours online.", "Я хочу бути в курсі, але часто в результаті сиджу в інтернеті годинами."],
["Sometimes I feel foggy and can't concentrate. I'm afraid of missing out.", "Інколи я почуваюся як у тумані й не можу зосередитися. Боюся щось пропустити."],
["So this weekend I'm going to unplug from technology: turn off notifications, put my phone away and go offline.", "Тож на цих вихідних я відключуся від технологій: вимкну сповіщення, відкладу телефон і буду офлайн."],
["Real-life moments are better than any post that goes viral.", "Моменти з реального життя кращі за будь-який вірусний допис."]
]},
vocab: ["privacy|приватність","content|контент","digital footprint|цифровий слід","catfish someone|видавати себе за іншу людину онлайн","share a post|поширити допис","go viral|стати вірусним","in the loop|в курсі справ","hit the like button|поставити лайк","a double tap|подвійне натискання","scroll through feed|гортати стрічку","use hashtags|використовувати хештеги","turn off notifications|вимкнути сповіщення","check notifications|перевіряти сповіщення","take a break from social media|зробити перерву від соцмереж","reduce screen time|зменшити екранний час","go offline|вийти з мережі","unplug from technology|відключитися від гаджетів","put your phone away|відкласти телефон","spend time online|проводити час в інтернеті","feel foggy|почуватися як у тумані","end up doing|в результаті зробити","escape reality|втекти від реальності","unwind|розслабитися","real-life moments|моменти з реального життя","miss out|пропустити, упустити"],
grammar: [["Фразові дієслова", "scroll through · turn off · put away · go offline · end up · miss out<br>Turn off your phone. = Turn your phone off. Але з займенником: Turn it off."], ["end up + -ing", "I ended up watching series all night. (не планувала)"]],
ex: [{ t: "gap", q: "Встав фразу.", items: ["Please {turn off} notifications during the lesson.", "Her video {went viral} in one day.", "I always {end up} buying something I don't need.", "After work I like to {unwind} with music.", "Don't {miss out} on this concert!"] },
{ t: "choice", q: "Значення.", items: [["in the loop", ["в курсі справ", "у петлі", "в мережі"], 0], ["catfish someone", ["видавати себе за іншого онлайн", "ловити рибу", "сваритися"], 0], ["digital footprint", ["цифровий слід", "цифрове фото", "пароль"], 0]] }],
test: [["reduce screen time =", ["зменшити екранний час", "збільшити екран", "змінити час"], 0], ["Put your phone ___.", ["away", "off out", "under"], 0], ["unwind =", ["розслабитися", "розмотати", "вигравати"], 0]],
links: []
}
);
})();
(function () { const b = window.COURSE.levels.find(l => l.id === "B1"); if (b) { b.fresh = false; b.note = "Present Perfect чи Past Simple, умовні речення, герундій та інфінітив, have something done, фразові дієслова. Частина з дошки, частина нова."; } })();

/* ---------- Latest lessons (Nov–Dec 2026), read from the board by creation date ---------- */
(function () {
const C = window.COURSE, L = id => C.levels.find(l => l.id === id);
L("A2").units.push(
{ id: "a2-happy", title: "Will we be happier?", uk: "Щасливе життя і прогнози", gram: "will for predictions",
text: { title: "What makes a happy life?", paras: [
["Some people think you need to earn lots of money to be happy.", "Дехто думає, що для щастя треба заробляти багато грошей."],
["Others say being healthy is more important: they try to eat well and keep fit.", "Інші кажуть, що здоров'я важливіше: вони намагаються добре харчуватися і тримати форму."],
["For many people a happy family life or a good career is the most important thing.", "Для багатьох найважливіше щасливе сімейне життя або хороша кар'єра."],
["You've got to have a lot of interests and a busy social life. A sense of humour helps too.", "Треба мати багато захоплень і активне соціальне життя. Почуття гумору теж допомагає."],
["Will we be happier in the future? I think we'll have more free time, but I don't think we'll work much less.", "Чи будемо ми щасливішими в майбутньому? Думаю, у нас буде більше вільного часу, але навряд чи ми будемо працювати набагато менше."],
["It'll be easier to meet new people online. Most people won't have lots of money, but maybe a simple life is enough.", "Буде легше знайомитися онлайн. У більшості людей не буде багато грошей, але, може, простого життя достатньо."]
]},
vocab: ["earn lots of money|заробляти багато грошей","eat well|добре харчуватися","keep fit|тримати форму","a happy family life|щасливе сімейне життя","a good career|хороша кар'єра","have a lot of interests|мати багато захоплень","a busy social life|активне соціальне життя","a sense of humour|почуття гумору","a simple life|просте життя","plenty of free time|багато вільного часу","plenty of|багато","simple|простий","a bench|лавка","a bathrobe|халат","rainboots|гумові чоботи","a maths teacher|вчителька математики","husband|чоловік","happier|щасливіший","less happy|менш щасливий","more careful|обережніший","life is a competition|життя як змагання","prediction|прогноз","healthier|здоровіший","cure|ліки, лікування","disease|хвороба","get ill|захворіти","definitely|точно","probably|напевно"],
grammar: [
["will для прогнозів", "will + інфінітив: It'll be more difficult to find a good job."],
["won't", "won't + інфінітив: In the future, we won't have so many problems."],
["I think + will", "I think we'll be healthier."],
["Заперечення: I don't think + will", "I don't think we'll work as much. (не: I think we won't)"],
["probably / definitely", "Після will у ствердженні: We'll probably find cures. Перед won't: She probably won't come."],
["Опис фото", "There is... / There are... · I can see... · The woman is wearing... · They are..."]
],
ex: [
{ t: "choice", q: "Обери (вправа з уроку).", items: [
["___ think we'll be much healthier in the future.", ["I", "I'll"], 0],
["First, it'll ___ cheaper and easier to join a gym.", ["is", "be"], 1],
["As we learn more about eating well, we ___ eat any unhealthy food at all.", ["don't", "won't"], 1],
["Developments in medicine mean ___ find more cures for diseases.", ["we", "we'll"], 1],
["We'll ___ ways to stop them too.", ["find probably", "probably find"], 1],
["So I ___ we won't get ill.", ["think", "don't think"], 0]
] },
{ t: "order", q: "Склади прогноз.", items: [
["people / won't / most / lots of money / have", "Most people won't have lots of money"],
["make / technology / will / happier / us", "Technology will make us happier"],
["think / I / travel / we'll / more", "I think we'll travel more"],
["don't think / I / much free time / we'll have", "I don't think we'll have much free time"]
] },
{ t: "gap", q: "Виправ помилку: напиши правильно.", items: [
"People will {use} more public transport in the future. (will using)",
"We {won't} work as much as we do now. (not will)",
"I don't think the weather {will} be very nice this weekend. (won't)",
"I think Brazil {will win} the next World Cup. (win)",
"Who do you think will {win} the election? (to win)",
"I {think} Charlie won't come to the party. (I'm think)",
"She'll {definitely get} the job. (get definitely)",
"{Will they} arrive on time? (They will arrive...?)"
] }
],
test: [["I don't think we ___ work as much.", ["'ll", "won't", "are"], 0], ["keep fit =", ["тримати форму", "зберігати чек", "підходити за розміром"], 0], ["a sense of humour =", ["почуття гумору", "сенс життя", "гарний настрій"], 0], ["We'll ___ find cures.", ["probably", "probably will", "be probably"], 0]],
links: [["Wordwall: predictions for the future with will", "https://wordwall.net/uk/resource/37047848/english/predictions-for-the-future-wit"], ["Wordwall: will speaking", "https://wordwall.net/uk/resource/52474462/english/will-speaking"]]
},
{ id: "a2-workplace", title: "Technology in the workplace", uk: "Технології на роботі · linkers", gram: "spend time on · benefit from · linkers",
text: { title: "A help or not?", paras: [
["Technology is changing fast, and work is changing too. Some of these changes are positive, but others are not.", "Технології швидко змінюються, і робота теж. Деякі зміни позитивні, а інші ні."],
["We can work anywhere at any time. We can start late or start early, and pay more attention to our social lives.", "Ми можемо працювати будь-де і будь-коли. Можна почати пізно чи рано і приділяти більше уваги соціальному життю."],
["More and more people work from home. This is good if you prefer a quiet place, but bad if you don't like spending time on your own.", "Дедалі більше людей працює з дому. Це добре, якщо любиш тишу, але погано, якщо не любиш бути на самоті."],
["In the past, meetings with people in other countries needed long journeys. Today the main benefit is that teams can work together easily and cheaply.", "Колись зустрічі з людьми з інших країн вимагали довгих подорожей. Сьогодні головна перевага в тому, що команди можуть працювати разом легко і дешево."],
["But online meetings have problems: it's hard to hear when people speak at the same time. Sometimes it's better to meet face-to-face.", "Але в онлайн-зустрічей є проблеми: важко чути, коли всі говорять одночасно. Інколи краще зустрітися наживо."],
["Information arrives fast, so it's faster but busier: we spend hours reading and responding to emails.", "Інформація приходить швидко, тож швидше, але зайнятіше: ми годинами читаємо листи і відповідаємо на них."]
]},
vocab: ["to change|змінювати(ся)","a change|зміна","on your own|на самоті, самостійно","spend time on|витрачати час на","to compete|змагатися","a competition|змагання","competitive|конкурентний","respond to = reply to|відповідати на","advantage|перевага","disadvantage|недолік","pay attention to|звертати увагу на","faster but busier|швидше, але зайнятіше","available|доступний","benefit from|отримувати користь від","a benefit|вигода, перевага","journey|подорож","at the same time|одночасно","face-to-face|наживо, віч-на-віч","colleagues|колеги","work from home|працювати з дому","at any time|будь-коли","a theme park|парк розваг","entertainment|розвага","also|також (перед дієсловом)","too|також (в кінці)","however|проте","so|тому","that's why|ось чому","because of|через","on the other hand|з іншого боку","anyway|у будь-якому разі; ну гаразд"],
grammar: [
["Дієслово + прийменник", "spend time on my hobby · benefit from learning · pay attention to my husband · respond to emails"],
["also / too", "I also like pasta. (also перед дієсловом)<br>I like pasta too. (too в кінці)"],
["because / because of / so", "because + речення: I stayed home because it rained.<br>because of + іменник: because of the rain.<br>so / that's why = тому: It rained, so I stayed home."],
["Linkers", "and = додаткова інформація · but, on the other hand = інша думка · anyway = зміна теми: Yes, it was great. Anyway, tell me about your holiday."]
],
ex: [
{ t: "gap", q: "Прийменник.", items: ["I spend time {on} my hobby.", "I benefit {from} learning English.", "I pay attention {to} my husband.", "Please respond {to} this email.", "I travel on my {own}."] },
{ t: "choice", q: "Linkers.", items: [["I like fruit. I ___ like vegetables.", ["also", "too"], 0], ["I like pasta ___.", ["too", "also"], 0], ["We stayed at home ___ the rain.", ["because of", "because"], 0], ["It was late, ___ I took a taxi.", ["so", "because"], 0], ["Working from home is quiet. ___, you can feel lonely.", ["On the other hand", "Anyway"], 0]] }
],
test: [["benefit from =", ["отримати користь від", "залежати від", "втекти від"], 0], ["at the same time =", ["одночасно", "завжди", "вчасно"], 0], ["I like tea ___.", ["too", "also", "so"], 0]],
links: []
}
);

window.RECENT = [
{ date: "2 грудня 2026", title: "What makes a happy life? Will для прогнозів", unit: "a2-happy", words: ["earn lots of money|заробляти багато грошей","eat well|добре харчуватися","keep fit|тримати форму","a happy family life|щасливе сімейне життя","a good career|хороша кар'єра","have a lot of interests|мати багато захоплень","a busy social life|активне соціальне життя","a sense of humour|почуття гумору","a simple life|просте життя","plenty of free time|багато вільного часу","simple|простий","a bench|лавка","a bathrobe|халат","rainboots|гумові чоботи","a maths teacher|вчителька математики","husband|чоловік","healthier|здоровіший","happier|щасливіший","less happy|менш щасливий","more careful|обережніший","life is a competition|життя як змагання","a lot of|багато"] },
{ date: "1 грудня 2026", title: "Technology in the workplace · also, too, because", unit: "a2-workplace", words: ["to change|змінювати(ся)","a change|зміна","on my own|на самоті","spend time on|витрачати час на","to compete|змагатися","a competition|змагання","competitive|конкурентний","respond to = reply to|відповідати на","advantage|перевага","pay attention to|звертати увагу на","faster but busier|швидше, але зайнятіше","available|доступний","benefit from|отримувати користь від","a benefit|вигода","journey|подорож","at the same time|одночасно","face-to-face|наживо","a theme park|парк розваг","entertainment|розвага","also|також (перед дієсловом)","too|також (в кінці)","however|проте","because of|через","so|тому","that's why|ось чому"] },
{ date: "17–18 листопада 2026", title: "Shopping: поради з should, пропозиції", unit: "a2-shopping", words: ["damaged|пошкоджений","try out a new recipe|спробувати новий рецепт","keep a receipt|зберігати чек","mileage|пробіг машини","in a good condition|у хорошому стані","real estate|нерухомість","read reviews|читати відгуки","try something on|приміряти щось","ask for a discount|просити знижку","pay in cash|платити готівкою","there are no reviews|немає відгуків","fit|пасувати за розміром","a bouquet of flowers|букет квітів","a watch|наручний годинник","prefer|надавати перевагу","worth buying|варто купити","How about...?|Як щодо...?","Why don't we...?|Чому б нам не...?","You could...|Ти могла б...","Let's...|Давай..."] },
{ date: "12 листопада 2026", title: "Shopping: де і як купувати", unit: "a2-shopping", words: ["at the market|на ринку","in the mall|у торговому центрі","in a shop|у магазині","in the supermarket|у супермаркеті","on the app|у застосунку","pay by card|платити карткою","in a sale|на розпродажі","return something|повернути щось","exchange|обміняти","compare prices|порівнювати ціни","get a refund|отримати повернення грошей","a discount|знижка","equipment|обладнання","alone|самостійно","choose - chose - chosen|вибирати","everything|усе","the rest|усе решта","last|минулий, останній","before|раніше, перед"] }
];
})();
