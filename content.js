/* Lana's English — course content, sorted from the Miro board "Lana A2".
   Format:
   vocab: "english|українська"
   text.paras: [english, українська]
   ex types: gap ({answer} or {a/b} alternatives), choice ([q, options, correctIndex]),
             order ([scrambled, answer]), match (pairs [left, right])
*/
window.COURSE = {
levels: [
{ id: "A1", name: "A1", title: "Старт", note: "Базові теми: я, сім'я, мій день, дім, їжа, подорожі.", mascot: "fox",
units: [

{ id: "a1-hello", title: "Hello! To be", uk: "Знайомство і дієслово to be", gram: "to be · questions · jobs",
text: { title: "Nice to meet you", paras: [
["A: Hi! Are you Sofia?", "А: Привіт! Ти Софія?"],
["B: No, I'm not. My name's Anna. And this is David.", "Б: Ні. Мене звати Анна. А це Девід."],
["A: Nice to meet you! Are you a student?", "А: Приємно познайомитися! Ти студентка?"],
["B: No, I'm not. I'm a teacher. David is a teacher too.", "Б: Ні. Я вчителька. Девід теж учитель."],
["A: Where are you from?", "А: Звідки ви?"],
["B: We're from Ukraine, but we live in Warsaw, in Poland. The buildings are beautiful and a lot of people from Ukraine live there.", "Б: Ми з України, але живемо у Варшаві, в Польщі. Там гарні будівлі й живе багато людей з України."],
["A: What do you do, David?", "А: Ким ти працюєш, Девіде?"],
["C: I work online. I'm a front-end developer.", "В: Я працюю онлайн. Я фронтенд-розробник."]
]},
vocab: ["to be|бути","I am (I'm)|я є","he/she/it is|він/вона/воно є","you/we/they are|ти/ми/вони є","name|ім'я","student|студент","teacher|вчитель","doctor|лікар","nurse|медсестра","lawyer|юрист","waiter / waitress|офіціант / офіціантка","actor / actress|актор / акторка","engineer|інженер","singer|співак","taxi driver|таксист","journalist|журналіст","businessman|бізнесмен","Where are you from?|Звідки ти?","What do you do?|Ким ти працюєш?","I work as...|Я працюю ким...","Nice to meet you|Приємно познайомитися","Have a nice day|Гарного дня","See you soon|Скоро побачимося","early|рано","late|пізно"],
grammar: [
["Стверджувальні", "I am (I'm) · he/she/it is (he's) · you/we/they are (you're)"],
["Заперечення", "I am not · she is not (isn't) · they are not (aren't)"],
["Питання", "Am I a doctor? — Yes, I am / No, I'm not.<br>Is she a doctor? — Yes, she is / No, she isn't.<br>Are they doctors? — Yes, they are / No, they aren't."],
["Питальне слово", "Where + is + she? → Where is she? (не «Where she is?»)"],
["Займенники", "I — я · you — ти/ви · we — ми · she — вона · he — він · it — воно · they — вони"]
],
ex: [
{ t: "gap", q: "Встав am / is / are.", items: ["I {am} from Ukraine.", "She {is} a teacher.", "They {are} from China.", "{Are} you a student?", "He {is} not a doctor. He {is} a teacher.", "We {are} late? — No, you {are} early."] },
{ t: "choice", q: "Обери правильне питання.", items: [
["___ she a doctor?", ["Is","Are","Am"], 0],
["Where ___ the health centre?", ["are","is","am"], 1],
["___ they from India?", ["Is","Am","Are"], 2],
["Mr and Mrs Cabrera ___ at the airport.", ["isn't","aren't","am not"], 1]
]},
{ t: "order", q: "Склади речення.", items: [["you / Where / from / are / ?", "Where are you from?"], ["is / a / She / waitress", "She is a waitress"], ["not / I / old / am", "I am not old"]] }
],
test: [
["My dad ___ an office worker.", ["are","is","am"], 1],
["___ your mom a cook?", ["Is","Are","Do"], 0],
["Як сказати «Ким ти працюєш?»", ["What do you do?","Where do you work?","Who are you?"], 0],
["They ___ from Canada.", ["is","are","am"], 1],
["Скорочення: I am → ?", ["I'm","Im'","I'am"], 0]
],
links: [["Quizlet: jobs", "https://quizlet.com/160766498/speakout-starter-unit-12-jobs-flash-cards/"], ["Wordwall: am / is / are", "https://wordwall.net/uk/resource/42544554/make-sentences-with-to-be-am-is-are"], ["Wordwall: greetings", "https://wordwall.net/uk/resource/14204373/greetings"]]
},

{ id: "a1-countries", title: "Countries & nationalities", uk: "Країни і національності", gram: "questions with to be",
text: { title: "Every summer", paras: [
["Every summer, I go on holiday with my family.", "Щоліта я їжджу у відпустку з родиною."],
["First, we visit a city. There are many cars, people and tall buildings.", "Спочатку ми відвідуємо місто. Там багато машин, людей і високих будівель."],
["Then, we go to the countryside. It is quiet and green. We stay in a village near the mountains.", "Потім ми їдемо в сільську місцевість. Там тихо і зелено. Ми зупиняємося в селі біля гір."],
["There is a river next to our house, and we go swimming every day.", "Біля нашого будинку є річка, і ми плаваємо щодня."],
["After that, we go to the beach. I love playing in the sand and swimming in the sea!", "Після цього ми їдемо на пляж. Я обожнюю гратися в піску й плавати в морі!"]
]},
vocab: ["country|країна","nationality|національність","Ukraine — Ukrainian|Україна — українець","Poland — Polish|Польща — поляк","Spain — Spanish|Іспанія — іспанець","Japan — Japanese|Японія — японець","Germany — German|Німеччина — німець","Greece — Greek|Греція — грек","Mexico — Mexican|Мексика — мексиканець","Canada — Canadian|Канада — канадець","Thailand — Thai|Таїланд — таєць","the United Kingdom — British|Велика Британія — британець","the world|світ","village|село","the sea|море","mountains|гори","river|річка","building|будівля","the countryside|сільська місцевість","north / south / east / west|північ / південь / схід / захід","old|старий","new|новий","a bit|трошки","answer a question|відповідати на запитання"],
grammar: [
["Суфікси", "-ian/-an: Ukrainian, Mexican · -ese: Japanese, Chinese · -ish: Polish, Spanish · особливі: Greek, Thai, British"],
["Питання", "What country is London in? · What nationality is Harry Potter? · Is Paris in France or Spain?"]
],
ex: [
{ t: "gap", q: "Напиши національність.", items: ["Japan — {Japanese}", "Poland — {Polish}", "Mexico — {Mexican}", "Spain — {Spanish}", "Germany — {German}", "Greece — {Greek}"] },
{ t: "choice", q: "Обери відповідь.", items: [
["What country is sushi from?", ["China","Japan","Thailand"], 1],
["What nationality is Harry Potter?", ["American","British","Irish"], 1],
["Is Ottawa in Canada?", ["Yes, it is.","Yes, it are.","No, it isn't in."], 0]
]}
],
test: [
["Portugal → ?", ["Portugish","Portuguese","Portugalian"], 1],
["«село» англійською", ["village","city","countryside"], 0],
["Is Ronaldo ___?", ["Portugal","Portuguese","Portuguish"], 1],
["mountains =", ["річки","гори","пагорби"], 1]
],
links: [["Test-English: countries & nationalities", "https://test-english.com/vocabulary/a1/countries-and-nationalities-a1-english-vocabulary/"], ["Wordwall: around the world", "https://wordwall.net/resource/20958452/speak-out-starter/speakout-starter-around-the-world"], ["Wordwall: nature", "https://wordwall.net/uk/resource/33632047/%d0%b0%d0%bd%d0%b3%d0%bb%d1%96%d0%b9%d1%81%d1%8c%d0%ba%d0%b0/nature"]]
},

{ id: "a1-family", title: "My family", uk: "Моя сім'я", gram: "possessive 's · my/your/his",
text: { title: "A family photo", paras: [
["Lisa: Hi, Mark! This is a picture of my family.", "Ліза: Привіт, Марку! Це фото моєї сім'ї."],
["Mark: Oh, great! I see a man and a woman. Is that your father and mother?", "Марк: О, чудово! Я бачу чоловіка й жінку. Це твої тато й мама?"],
["Lisa: Yes, that's them! And those two kids are my younger brother and sister.", "Ліза: Так, це вони! А ті двоє дітей — мої молодші брат і сестра."],
["Mark: And who are these two older people in the picture?", "Марк: А хто ці двоє старших людей на фото?"],
["Lisa: Those are my grandparents, my dad's parents. They are artists.", "Ліза: Це мої бабуся й дідусь, батьки мого тата. Вони художники."],
["Mark: And who's the baby in the photo?", "Марк: А хто ця дитинка на фото?"],
["Lisa: That's my little niece, my older sister's daughter.", "Ліза: Це моя маленька племінниця, донька моєї старшої сестри."],
["Mark: Are the man and woman in the background part of your family too?", "Марк: Чоловік і жінка на задньому плані теж твоя родина?"],
["Lisa: Yes, those are my uncle and aunt, my mom's brother and his wife.", "Ліза: Так, це мої дядько й тітка — брат моєї мами та його дружина."]
]},
vocab: ["father / dad|батько / тато","mother / mum|мати / мама","brother|брат","sister|сестра","daughter|донька","son|син","grandfather / grandad|дідусь","grandmother / granny|бабуся","grandparents|бабуся і дідусь","aunt|тітка","uncle|дядько","nephew|племінник","niece|племінниця","cousin|двоюрідний брат / сестра","wife|дружина","husband|чоловік","parents|батьки","children|діти","siblings|брати і сестри","couple|пара","mother-in-law|свекруха / теща","parents-in-law|батьки чоловіка / дружини","appearance|зовнішність","How old are you?|Скільки тобі років?","She is in her 40s|Їй за сорок"],
grammar: [
["Присвійні", "I — my · you — your · we — our · they — their · he — his · she — her · it — its"],
["'s для людей", "my mum's sister · Tom's car · Peter's car · Charles's mother"],
["Множина на -s", "лише апостроф: my parents' friends · cats' toys · cousins' book"]
],
ex: [
{ t: "gap", q: "Додай 's або ' там, де потрібно.", items: ["This is {Sara's} mum. (Sara)", "That is {our neighbours'} car. (our neighbours)", "{My sister's} birthday is tomorrow. (My sister)", "These are {the kids'} toys. (the kids)", "{My grandma's} cake was delicious! (My grandma)"] },
{ t: "match", q: "З'єднай слово і значення.", pairs: [["parents","a person's father and mother"],["children","sons or daughters of any age"],["couple","two people who are married or in love"],["siblings","brothers and sisters"],["grandparents","parents of your father or mother"]] },
{ t: "choice", q: "Обери слово.", items: [
["My husband's mother is my ___.", ["sister-in-law","mother-in-law","aunt"], 1],
["My brother's son is my ___.", ["niece","cousin","nephew"], 2],
["My father's sister is my ___.", ["aunt","uncle","niece"], 0]
]}
],
test: [
["niece =", ["племінниця","онука","тітка"], 0],
["___ dress is beautiful. (my aunt)", ["My aunt","My aunt's","My aunts"], 1],
["she → ?", ["his","her","its"], 1],
["Як запитати про вік мами?", ["How old is your mum?","How many years your mum?","What age your mum is?"], 0],
["cousin =", ["двоюрідний брат / сестра","дядько","внук"], 0]
],
links: [["Quizlet: family", "https://quizlet.com/ua/821621633/a1-family-connections-flash-cards/"], ["English-practice: family", "https://english-practice.net/english-vocabulary-exercises-for-a1-family/"], ["Wordwall: questions about family", "https://wordwall.net/resource/22967370/questions-about-family"]]
},

{ id: "a1-day", title: "My day, my way", uk: "Мій день · Present Simple", gram: "present simple · daily routine",
text: { title: "Sophie's day", paras: [
["Hi everyone, Sophie here! Today, I want to tell you about my family's day.", "Привіт усім, це Софі! Сьогодні я хочу розповісти про день моєї родини."],
["My day starts at 6 o'clock when I wake up. I turn off my alarm, get out of bed, and then I brush my teeth.", "Мій день починається о шостій, коли я прокидаюся. Я вимикаю будильник, встаю з ліжка, а потім чищу зуби."],
["After that, I take a quick shower, get dressed and brush my hair. Next, I eat my breakfast. I love toast and jam!", "Після цього я швидко приймаю душ, одягаюся й розчісуюся. Далі я снідаю. Обожнюю тости з джемом!"],
["Then, I pack my lunch, and at 8 o'clock I leave the house to go to school.", "Потім я пакую собі обід і о восьмій виходжу з дому до школи."],
["My mum and dad wake up early at 6 o'clock. Mum usually makes tea and dad gets ready for a run.", "Мама й тато прокидаються рано, о шостій. Мама зазвичай заварює чай, а тато збирається на пробіжку."],
["They travel to work together because they work in the same place. They finish work at 5 o'clock and sometimes go to the gym.", "Вони їдуть на роботу разом, бо працюють в одному місці. Закінчують роботу о п'ятій і іноді ходять у спортзал."],
["At home, mum cooks dinner while I do my homework. We eat dinner together and then clean up the kitchen.", "Вдома мама готує вечерю, поки я роблю домашнє. Ми вечеряємо разом, а потім прибираємо на кухні."],
["Before bed, we all brush our teeth. Mum reads a book, and dad takes care of our pet dog. At 10 o'clock, we all go to bed.", "Перед сном ми всі чистимо зуби. Мама читає книжку, а тато доглядає нашого собаку. О десятій ми всі лягаємо спати."]
]},
vocab: ["wake up|прокидатися","turn off|вимикати","alarm|будильник","get out of bed|вставати з ліжка","take a shower|приймати душ","get dressed|одягатися","brush your teeth|чистити зуби","pack my lunch|пакувати обід","leave the house|виходити з дому","travel to work|їхати на роботу","go to the gym|ходити в спортзал","cook dinner|готувати вечерю","clean up the kitchen|прибирати на кухні","take care of|доглядати","get ready for bed|готуватися до сну","go to bed|лягати спати","scroll through Instagram|гортати Instagram","work out|тренуватися","before|перед","after|після","leave|покидати, виходити","spend time on|витрачати час на","dinner|вечеря"],
grammar: [
["I / you / we / they", "I eat · I don't eat · Do you eat?"],
["he / she / it + s", "He eats · She doesn't sleep · Does he eat?"],
["Правопис", "watch → watches · go → goes · study → studies · have → has"],
["Приклад", "Mum doesn't order food, she cooks it."]
],
ex: [
{ t: "match", q: "З'єднай половинки.", pairs: [["wake","up"],["brush","your teeth"],["take a","shower"],["get","dressed"],["leave the","house"],["get ready","for bed"]] },
{ t: "gap", q: "Постав дієслово у правильну форму.", items: ["What time {do} you {wake} up? (wake)", "My brother never {skips} his morning workout. (skip)", "My friend usually {finishes} work at 6 p.m. (finish)", "{Does} she {take} a shower in the morning? (take)", "Our parents {drink} coffee while they check emails. (drink)", "She never {goes} to bed without brushing her teeth. (go)"] }
],
test: [
["She ___ up at 7.", ["wake","wakes","waking"], 1],
["___ he eat breakfast?", ["Do","Does","Is"], 1],
["get dressed =", ["одягатися","роздягатися","вдягати куртку"], 0],
["They ___ like coffee.", ["doesn't","don't","isn't"], 1],
["leave the house =", ["виходити з дому","прибирати в домі","повертатися додому"], 0]
],
links: [["Test-English: present simple", "https://test-english.com/grammar-points/a1/present-simple-present-continuous/"], ["Present Simple practice (PDF)", "https://enghub.pro/storage/Activities/A1-A2%20Present%20Simple%20and%20Speaking%20Practice.pdf"]]
},

{ id: "a1-frequency", title: "The rhythm of free time", uk: "Вільний час · як часто", gram: "adverbs of frequency",
text: { title: "In the park", paras: [
["Alice: Hi, Sonny! Nice to see you here in the park! Do you come here a lot?", "Еліс: Привіт, Сонні! Рада бачити тебе в парку! Ти часто сюди приходиш?"],
["Sonny: Hi, Alice! Yes, I often come here to relax, especially on weekday evenings. How about you?", "Сонні: Привіт, Еліс! Так, я часто приходжу сюди відпочити, особливо в будні вечори. А ти?"],
["Alice: I am usually busy on weekdays. I come here sometimes to get some air.", "Еліс: У будні я зазвичай зайнята. Приходжу сюди іноді подихати повітрям."],
["Sonny: I always go online to look at pictures and watch videos. Sometimes I make new recipes because it makes me happy.", "Сонні: Я завжди заходжу в інтернет подивитися картинки й відео. Іноді готую нові рецепти, бо це мене тішить."],
["Alice: I also read a book before I go to sleep in the evenings. It helps me calm down. Do you like reading?", "Еліс: А ще я читаю книжку перед сном увечері. Це мене заспокоює. Тобі подобається читати?"],
["Sonny: Yes, I read, but very rarely. What about your weekends?", "Сонні: Так, читаю, але дуже рідко. А як щодо твоїх вихідних?"],
["Alice: I spend time with friends at weekends. We also visit museums or art galleries once a month.", "Еліс: На вихідних я проводжу час із друзями. Ще ми ходимо в музеї чи галереї раз на місяць."],
["Sonny: We should go for a walk or visit a museum together next weekend!", "Сонні: Нам варто погуляти чи сходити в музей разом наступних вихідних!"]
]},
vocab: ["always|завжди","usually|зазвичай","often|часто","sometimes|інколи","rarely / seldom|рідко","hardly ever|майже ніколи","never|ніколи","once a week|раз на тиждень","twice a month|двічі на місяць","every day|щодня","go for a walk|йти на прогулянку","meet friends|зустрічатися з друзями","go online|заходити в інтернет","do sports|займатися спортом","draw pictures|малювати","get some air|подихати повітрям","calm down|заспокоїтися","weekday|будній день","free time|вільний час","leisure|дозвілля"],
grammar: [
["Позиція", "Перед основним дієсловом: She usually wears comfortable shoes.<br>Після be: I am usually busy."],
["На початку", "Sometimes і usually можна поставити на початок: Sometimes I make new recipes."],
["Вирази частоти", "у кінці речення: I go to the cinema twice a month."],
["Питання", "How often + do/does + you/he + verb? — How often do you go to the gym?"]
],
ex: [
{ t: "order", q: "Склади речення.", items: [["Amber / morning / always / the / in / coffee / drinks", "Amber always drinks coffee in the morning"], ["rarely / He / films / watches / action", "He rarely watches action films"], ["Blake / at / usually / breakfast / has / 7 am", "Blake usually has breakfast at 7 am"], ["My dad / library / goes / month / a / once / the / to", "My dad goes to the library once a month"]] },
{ t: "choice", q: "Яке речення правильне?", items: [
["", ["Margaret rarely is early.","Margaret is rarely early.","Margaret is early rarely."], 1],
["", ["Oscar never visits his grandparents.","Oscar visits never his grandparents.","Never Oscar visits his grandparents."], 0],
["", ["My friend forgets always her homework.","My friend always forgets her homework.","Always my friend her homework forgets."], 1]
]}
],
test: [
["rarely =", ["рідко","часто","завжди"], 0],
["I am ___ busy on Mondays.", ["usually","usual","use"], 0],
["Як сказати «двічі на тиждень»?", ["two times week","twice a week","twice in week"], 1],
["How often ___ she go to yoga?", ["do","is","does"], 2]
],
links: [["Test-English: adverbs of frequency", "https://test-english.com/grammar-points/a1/adverbs-frequency/"], ["Baamboozle: telling time", "https://www.baamboozle.com/game/1485504"]]
},

{ id: "a1-house", title: "A very simple apartment tour", uk: "Дім і квартира · there is / are", gram: "there is / there are",
text: { title: "My flat (твій текст)", paras: [
["My flat has three bedrooms. It has a kitchen, a living room, a bedroom, a hall, a bathroom and a home office.", "У моїй квартирі три спальні. Є кухня, вітальня, спальня, коридор, ванна і домашній кабінет."],
["My workplace is in the living room. There is a MIDI keyboard, a table, a chair, a MacBook, an audio interface, a microphone and studio speakers.", "Моє робоче місце у вітальні. Там є MIDI-клавіатура, стіл, стілець, MacBook, аудіоінтерфейс, мікрофон і студійні колонки."],
["The living room has a sofa, a TV, a dressing table, curtains, a softbox and a picture.", "У вітальні є диван, телевізор, туалетний столик, штори, софтбокс і картина."],
["The kitchen has a stove, an oven, dishes, a cupboard, a window and a clock.", "На кухні є плита, духовка, посуд, шафка, вікно і годинник."],
["There is a big blue sofa with many white cushions and a blanket on it. There is a beautiful square picture on the wall.", "Там великий синій диван з багатьма білими подушками і пледом. На стіні гарна квадратна картина."],
["There is a black and white carpet on the floor and a little plant on the coffee table.", "На підлозі чорно-білий килим, а на журнальному столику маленька рослина."]
]},
vocab: ["bedroom|спальня","living room|вітальня","kitchen|кухня","bathroom|ванна кімната","hall|коридор","floor|підлога, поверх","ceiling|стеля","roof|дах","door|двері","curtains|штори","blinds|жалюзі","cupboard|шафка","wardrobe|шафа для одягу","fridge|холодильник","oven|духовка","sink|раковина","sofa|диван","armchair|крісло","cushion|диванна подушка","pillow|подушка для сну","blanket|плед, ковдра","carpet / rug|килим","mirror|дзеркало","bedside table|приліжкова тумбочка","chest of drawers|комод","bin|смітник","next door|по сусідству","neighbours|сусіди","rent|орендувати"],
grammar: [
["Однина", "+ There is a pineapple. · − There isn't a tomato. · ? Is there a banana? — Yes, there is."],
["Множина", "+ There are some apples. · − There aren't any tomatoes. · ? Are there any bananas?"],
["How many / How much", "How many — для того, що можна порахувати: How many rooms are there?<br>How much — для незлічуваного: How much milk?"],
["there is / it is", "there is/are + іменник (що є) · it is + прикметник (який): It is cosy."]
],
ex: [
{ t: "gap", q: "Встав there is / there are / is there / are there.", items: ["{There is} a shower in the bathroom.", "How many rooms {are there}?", "{Is there} WiFi in the flat?", "{There are} two yellow armchairs.", "{There isn't} a TV in the bedroom."] },
{ t: "choice", q: "Обери слово.", items: [
["You sleep on a ___.", ["pillow","cushion","carpet"], 0],
["You keep clothes in a ___.", ["fridge","wardrobe","sink"], 1],
["Light comes through the ___ and ___.", ["curtains / blinds","floor / roof","bin / oven"], 0]
]}
],
test: [
["___ any chairs in the kitchen?", ["Is there","Are there","There are"], 1],
["ceiling =", ["стеля","підлога","стіна"], 0],
["How ___ TVs are there?", ["much","many","lot"], 1],
["chest of drawers =", ["комод","скриня","шафка на кухні"], 0]
],
links: [["Test-English: the house", "https://test-english.com/vocabulary/a1/the-house-rooms-parts-and-things-a1-english-vocabulary/4/"], ["Wordwall: there is / are (house)", "https://wordwall.net/uk/resource/27815275/%d0%b0%d0%bd%d0%b3%d0%bb%d1%96%d0%b9%d1%81%d1%8c%d0%ba%d0%b0/there-is-are-house"]]
},

{ id: "a1-town", title: "My town", uk: "Моє місто · прикметники", gram: "adjectives · opposites",
text: { title: "Dovzhanka (твій текст)", paras: [
["My house is located in the village of Dovzhanka.", "Мій будинок у селі Довжанка."],
["There are two small grocery shops, a school, a kindergarten, a big park and a river called Yahorlyk.", "Там два маленькі продуктові магазини, школа, дитсадок, великий парк і річка Ягорлик."],
["There is a closed bar, an old market, a big cemetery, a small church, an old post office and an old dance floor.", "Є закритий бар, старий ринок, велике кладовище, маленька церква, стара пошта і старий танцмайданчик."],
["There are almost no young people left.", "Молодих людей майже не лишилося."]
]},
vocab: ["big — small|великий — маленький","old — new|старий — новий","cheap — expensive|дешевий — дорогий","good — bad|хороший — поганий","busy — quiet|людний — тихий","easy — difficult|легкий — складний","true — false|правдивий — хибний","safe — dangerous|безпечний — небезпечний","right — wrong|правильний — неправильний","high — low|високий — низький","terrible — fantastic|жахливий — чудовий","rich / wealthy|багатий","dirty|брудний","different|різний","station|станція","bank|банк","supermarket|супермаркет","kindergarten|дитсадок","grocery shop|продуктовий магазин","almost|майже"],
grammar: [
["Позиція прикметника", "перед іменником: a big apple · після be: The apple is big."],
["Не змінюється", "a new bank · new banks (без -s у прикметника)"]
],
ex: [
{ t: "match", q: "Знайди протилежність.", pairs: [["cheap","expensive"],["busy","quiet"],["safe","dangerous"],["easy","difficult"],["old","new"]] },
{ t: "order", q: "Склади речення.", items: [["is / a / This / station / busy", "This is a busy station"], ["not / These / are / cheap / hotels", "These hotels are not cheap"], ["new / Is / bank / a / this / ?", "Is this a new bank?"]] }
],
test: [
["Протилежне до «expensive»", ["cheap","poor","small"], 0],
["Правильно:", ["It is a big supermarket.","It is a supermarket big.","It is big a supermarket."], 0],
["quiet =", ["тихий","швидкий","порожній"], 0]
],
links: [["English-practice: adjectives opposites", "https://english-practice.net/english-word-skills-exercises-for-a1-adjectives-opposites/"], ["Wordwall: places in town", "https://wordwall.net/uk/resource/58892615/%d0%b0%d0%bd%d0%b3%d0%bb%d1%96%d0%b9%d1%81%d1%8c%d0%ba%d0%b0/places-in-the-town"], ["Listening: my town", "https://www.esl-lounge.com/student/listening/0L30-my-town-description.php"]]
},

{ id: "a1-body", title: "Body & appearance", uk: "Тіло і зовнішність · have got", gram: "have got / has got",
text: { title: "Describe a person", paras: [
["She has got long blonde hair and big brown eyes.", "У неї довге світле волосся і великі карі очі."],
["She is in her 20s. She has got a beautiful nose.", "Їй за двадцять. У неї гарний ніс."],
["My mum is in her 40s. She is going grey.", "Моїй мамі за сорок. Вона сивіє."],
["I have got a headache. I have got a stomach ache. My finger hurts.", "У мене болить голова. У мене болить живіт. У мене болить палець."]
]},
vocab: ["head|голова","face|обличчя","eyes|очі","nose|ніс","lips / mouth|губи / рот","ears|вуха","neck|шия","shoulders|плечі","chest|груди","stomach / belly / tummy|живіт","arm|рука (від плеча)","hand|кисть руки","elbow|лікоть","finger|палець","leg|нога","knee|коліно","foot (feet)|стопа (стопи)","toes|пальці ніг","tooth (teeth)|зуб (зуби)","toothache|зубний біль","headache|головний біль","hurt|боліти","fair hair|світле волосся","eyelashes|вії","bald|лисий","thin|худий, тонкий","tall — short|високий — низький (про людину)","cheekbones|вилиці"],
grammar: [
["Форми", "I / you / we / they have got · he / she / it has got"],
["Заперечення", "I haven't got · She hasn't got"],
["Питання", "Have you got a big family? · Has your sister got a camera?"]
],
ex: [
{ t: "gap", q: "Встав have got / has got.", items: ["She {has got} brown eyes.", "{Have} you {got} sunglasses?", "My brother {hasn't got} a car.", "We {have got} three suitcases."] }
],
test: [
["knee =", ["коліно","лікоть","щиколотка"], 0],
["He ___ got short hair.", ["have","has","is"], 1],
["У мене болить зуб.", ["I have got a toothache.","I am toothache.","My tooth is ache."], 0],
["tall (про людину) =", ["високий","довгий","худий"], 0]
],
links: [["Test-English: parts of the body", "https://test-english.com/vocabulary/a1/parts-of-the-body-a1-english-vocabulary/"], ["Test-English: have got", "https://test-english.com/grammar-points/a1/have-got/"], ["Test-English: describing people", "https://test-english.com/vocabulary/a2/describing-peoples-appearance-a2-english-vocabulary/"]]
},

{ id: "a1-fridge", title: "What is in your fridge?", uk: "Їжа · some / any", gram: "countable / uncountable · some / any",
text: { title: "My favourite sandwich", paras: [
["I love sandwiches. They are great for lunch or dinner. One of my favourite sandwiches is the chicken and cheese sandwich.", "Я обожнюю сендвічі. Вони чудові на обід чи вечерю. Один з моїх улюблених — сендвіч з куркою і сиром."],
["It is simple to make and tastes delicious. Here is how I make it.", "Його легко зробити, і він дуже смачний. Ось як я його готую."],
["First, I cook some chicken. I usually buy all the ingredients at the shop because it is easier.", "Спочатку я готую трохи курки. Зазвичай купую всі інгредієнти в магазині, бо так простіше."],
["Then, I cut a few slices of the chicken and put them on the sandwich. Next, I add some cheese.", "Потім відрізаю кілька скибочок курки й кладу на сендвіч. Далі додаю трохи сиру."],
["After that, I add some vegetables. I put a few slices of onion and mushroom on the sandwich.", "Після цього додаю овочі. Кладу кілька скибочок цибулі та гриба."],
["Finally, I put the top piece of bread on the sandwich and press it down. Try and make this sandwich at home!", "Нарешті кладу верхній шматок хліба і притискаю. Спробуй зробити такий сендвіч удома!"]
]},
vocab: ["countable|злічуваний","uncountable|незлічуваний","bread|хліб","cheese|сир","chicken|курка","mushroom|гриб","onion|цибуля","lettuce|салат-латук","cucumber|огірок","tomato|помідор","pepper|перець","olives|оливки","peas|горошок","prawns / shrimps|креветки","lamb|баранина","beef|яловичина","sausages|сосиски","rice|рис","pasta|макарони","crisps|чипси","pineapple|ананас","melon|диня","strawberries|полуниця","lemon|лимон","berry|ягода","salmon|лосось","seafood|морепродукти","sour|кислий","sweet|солодкий","tasty / yummy|смачний","fried|смажений","boiled|варений","baked|запечений","healthy|корисний, здоровий","turkey|індичка"],
grammar: [
["Злічувані", "a sandwich → sandwiches · There are some onions. There aren't any onions. Are there any onions?"],
["Незлічувані", "тільки однина: There is some cheese. There isn't any cheese. Is there any cheese?"],
["some / any", "some — у ствердженнях · any — у запереченнях і питаннях"],
["Обидва варіанти", "Can I have a coffee? (= чашку) · I don't drink coffee. (взагалі)"]
],
ex: [
{ t: "gap", q: "Встав some або any.", items: ["Do you have {any} tomatoes?", "Yes, we have {some} tomatoes right here.", "I also need {some} rice.", "There isn't {any} rice here.", "We need {some} olives for the pizza.", "I don't have {any} cucumbers for the salad."] },
{ t: "choice", q: "Злічуване (C) чи незлічуване (U)?", items: [["bread", ["C","U"], 1], ["onion", ["C","U"], 0], ["rice", ["C","U"], 1], ["strawberry", ["C","U"], 0], ["cheese", ["C","U"], 1]] }
],
test: [
["Is there ___ cheese?", ["some","any","a"], 1],
["There ___ some apples on the table.", ["is","are","be"], 1],
["prawns =", ["креветки","раки","кальмари"], 0],
["sour =", ["кислий","гіркий","солоний"], 0]
],
links: [["Test-English: much, many, some, any", "https://test-english.com/grammar-points/a2/much-many-little-few-some-any/"], ["Quizlet: food (Speakout A2 2A)", "https://quizlet.com/ua/866882296/speakout-3rd-edition-a2-unit-2a-food-flash-cards/"]]
},

{ id: "a1-packing", title: "Packing for a trip", uk: "Збираємося в подорож · in / on / at", gram: "prepositions · imperatives",
text: { title: "Ready to pack", paras: [
["Anna: Hello, Tom! Are you ready to pack for our trip?", "Анна: Привіт, Томе! Готовий пакуватися в нашу подорож?"],
["Tom: Hi, Anna! Yes, I am. What should I pack first?", "Том: Привіт, Анно! Так. Що мені спакувати спершу?"],
["Anna: Pack your clothes. Do you have your trousers, T-shirt and socks?", "Анна: Пакуй одяг. У тебе є штани, футболка і шкарпетки?"],
["Tom: Yes, I have them. And my shoes too. What else?", "Том: Так, є. І взуття теж. Що ще?"],
["Anna: Don't forget your sunglasses and hat for the sun. And your sunscreen!", "Анна: Не забудь сонцезахисні окуляри й капелюх від сонця. І сонцезахисний крем!"],
["Tom: What about toiletries?", "Том: А як щодо засобів гігієни?"],
["Anna: Bring your toothbrush, toothpaste, shampoo and don't forget your deodorant.", "Анна: Візьми зубну щітку, пасту, шампунь і не забудь дезодорант."],
["Tom: I'll add my phone and charger too. And my headphones and camera for fun!", "Том: Додам ще телефон і зарядку. І навушники та камеру для розваги!"]
]},
vocab: ["suitcase|валіза","backpack|рюкзак","trousers|штани","T-shirt|футболка","socks|шкарпетки","shoes|взуття","hat|капелюх","sunglasses|сонцезахисні окуляри","sunscreen|сонцезахисний крем","toothbrush|зубна щітка","toothpaste|зубна паста","shampoo|шампунь","deodorant|дезодорант","toiletries|засоби гігієни","charger|зарядка","headphones|навушники","camera|камера","hairdryer|фен","passport|паспорт","coat|куртка, пальто","wear|носити, вдягати","take|брати","put|класти","send|надсилати","try|пробувати","vacation|відпустка","public transport|громадський транспорт","What else?|Що ще?"],
grammar: [
["in", "всередині: Put your socks in the suitcase. · in the city, in Ukraine"],
["on", "на поверхні та в транспорті: Put your hat on the suitcase. · on a plane"],
["at", "місце для дії / адреса: at the train station · at the airport"],
["Наказовий спосіб", "Visit the museum! · Take photos. · Don't take a taxi. · Don't drink the water."]
],
ex: [
{ t: "gap", q: "Встав in / on / at.", items: ["She keeps her passport {in} her handbag.", "She places her camera {on} the desk.", "We meet everyone {at} the airport.", "He waits for the bus {at} the bus stop.", "I put all my clothes {in} the suitcase.", "They put their swimsuits {on} the shelf."] },
{ t: "order", q: "Розшифруй слова.", items: [["oursetrs", "trousers"], ["useasssgln", "sunglasses"], ["toobtruhhs", "toothbrush"], ["eahgcrr", "charger"], ["dehpenosha", "headphones"]] }
],
test: [
["We will have lunch ___ the airport.", ["in","on","at"], 2],
["sunscreen =", ["сонцезахисний крем","парасолька","окуляри"], 0],
["Не бери таксі.", ["Don't take a taxi.","Not take a taxi.","No take taxi."], 0],
["You can't make phone calls ___ a plane.", ["in","on","at"], 1]
],
links: [["Quizlet: common verbs", "https://quizlet.com/es/820021921/common-verbs-and-verb-phrases-a1-vocabulary-flash-cards/"]]
},

{ id: "a1-can", title: "Skills: can & can't", uk: "Вміння · can / can't", gram: "can / can't",
text: { title: "What can they do?", paras: [
["My dad can sing, but he can't dance.", "Мій тато вміє співати, але не вміє танцювати."],
["Jack can ride a horse, but he can't ride a bike.", "Джек вміє їздити верхи, але не вміє кататися на велосипеді."],
["They can read Japanese, but they can't write it.", "Вони вміють читати японською, але не вміють писати."],
["I can draw, but I can't paint.", "Я вмію малювати олівцем, але не фарбами."],
["My sister can ride a bike, but she can't drive.", "Моя сестра вміє кататися на велосипеді, але не вміє водити авто."]
]},
vocab: ["can|могти, вміти","can't|не могти, не вміти","skill|вміння","ride a horse|їздити верхи","ride a bike|кататися на велосипеді","drive|водити машину","swim|плавати","cook|готувати","speak|розмовляти","play the guitar|грати на гітарі","play the piano|грати на піаніно","draw|малювати (олівцем)","paint|малювати фарбами","sing|співати","dance|танцювати","skilled|вправний"],
grammar: [["Форма", "can + дієслово без to, однаково для всіх: she can swim · Can you cook? — Yes, I can / No, I can't."]],
ex: [{ t: "choice", q: "Обери правильний варіант.", items: [["She ___ swim.", ["can","cans","can to"], 0], ["___ you play the guitar?", ["Do","Can","Are"], 1], ["He can't ___ a car.", ["drive","drives","to drive"], 0]] }],
test: [["ride a horse =", ["їздити верхи","годувати коня","бігати"], 0], ["Can she cook? — Yes, she ___.", ["can","does","cans"], 0]],
links: [["Wordwall: I can / can't", "https://wordwall.net/uk/resource/63090862/%d0%b0%d0%bd%d0%b3%d0%bb%d1%96%d0%b9%d1%81%d1%8c%d0%ba%d0%b0-%d0%bc%d0%be%d0%b2%d0%b0/i-can-cant"], ["Listening: we can do it", "https://english-practice.net/practice-listening-english-exercises-for-beginner-we-can-do-it/"]]
},

{ id: "a1-past", title: "Last summer", uk: "Минуле · was / were, past simple", gram: "was / were · past simple",
text: { title: "My summer (твій текст)", paras: [
["This summer I was in Ukraine.", "Цього літа я була в Україні."],
["I went to the river with my brother and I cooked there.", "Я ходила на річку з братом і готувала там їжу."],
["I went to visit friends in Odesa and went to the sea.", "Я їздила до друзів в Одесу і на море."],
["Next, I went to Lviv. I walked in Stryiskyi Park and bought three books.", "Далі я поїхала до Львова. Гуляла в Стрийському парку і купила три книжки."]
]},
vocab: ["was / were|був / були","wasn't / weren't|не був / не були","went (go)|пішов, поїхав","bought (buy)|купив","saw (see)|побачив","took (take)|взяв","last week|минулого тижня","yesterday|вчора","ago|тому","winter|зима","spring|весна","summer|літо","autumn / fall|осінь","first, second, third|перший, другий, третій","fifth, ninth|п'ятий, дев'ятий","that's why|тому","turn on the lights|вмикати світло"],
grammar: [
["was / were", "I / he / she / it was · you / we / they were · The apple was big. → Was the apple big?"],
["Past simple", "правильні: +ed (walked, played, cried) · неправильні: go → went, buy → bought"],
["Питання", "What did you do last Tuesday? · Did you go out? — Yes, I did / No, I didn't."]
],
ex: [{ t: "gap", q: "Встав was / were.", items: ["I {was} in Ukraine last summer.", "They {were} at home yesterday.", "{Was} it cold?", "We {weren't} late."] }],
test: [["She ___ at the cinema yesterday.", ["was","were","is"], 0], ["go → ?", ["goed","went","gone"], 1], ["Did you ___ to Lviv?", ["went","go","goes"], 1]],
links: [["Test-English: was / were", "https://test-english.com/grammar-points/a1/was-were/"], ["Listening: what did you do last weekend?", "https://test-english.com/listening/a1/what-did-you-do-last-weekend-a1-english-listening-test/"], ["Listening: last summer", "https://test-english.com/listening/a1/what-did-you-do-last-summer-listening-test/"]]
},

{ id: "a1-pronouns", title: "People, things & pronouns", uk: "Об'єктні займенники", gram: "me, him, her, us, them",
text: { title: "Shopping with my sister", paras: [
["I usually go shopping with my sister. Before we leave, we make a list and take it with us.", "Я зазвичай ходжу по магазинах із сестрою. Перед виходом ми складаємо список і беремо його з собою."],
["First, we go to a clothes shop. I see a nice jacket. The size is right, so I buy it.", "Спершу ми йдемо в магазин одягу. Я бачу гарну куртку. Розмір підходить, тож я її купую."],
["The shop assistant is friendly. I ask him if they have other colours. He shows us some more jackets.", "Продавець привітний. Я питаю його, чи є інші кольори. Він показує нам ще кілька курток."],
["Then we go to an electronics shop because my charger doesn't work. I ask a staff member to help me.", "Потім ідемо в магазин електроніки, бо моя зарядка не працює. Я прошу працівницю допомогти мені."],
["She explains the difference and gives us some useful tips. I listen to her and pick the better one.", "Вона пояснює різницю і дає нам корисні поради. Я слухаю її і вибираю кращу."],
["At the supermarket, we see our neighbours. We stop and talk to them for a few minutes.", "У супермаркеті ми бачимо сусідів. Зупиняємося й говоримо з ними кілька хвилин."],
["The bags are heavy, so my sister helps me carry them. I thank her, and she smiles at me.", "Пакети важкі, тому сестра допомагає мені їх нести. Я дякую їй, і вона мені усміхається."]
]},
vocab: ["shop assistant|продавець","staff member|працівник","jacket|куртка","size|розмір","list|список","tip|порада","advice|порада (незлічуване)","give advice|давати пораду","each other|один одному","alone|сама, наодинці","nobody / no one|ніхто","nothing|нічого","nowhere|ніде","lately / recently|останнім часом","heavy|важкий","carry|нести","smile at|усміхатися комусь"],
grammar: [
["Таблиця", "I → me · you → you · he → him · she → her · it → it · we → us · they → them"],
["Де стоять", "після дієслова або прийменника: I ask him. I listen to her. She smiles at me."]
],
ex: [
{ t: "gap", q: "Заміни на займенник.", items: ["She invites my brother and me. → She invites {us}.", "He calls his parents. → He calls {them}.", "He gives the book to Maria. → He gives it to {her}.", "I show the photo to my dad. → I show it to {him}."] },
{ t: "choice", q: "Обери правильно.", items: [["I have a new neighbour. I like ___ a lot.", ["he","him","his"], 1], ["Where are my keys? I can't find ___.", ["it","them","they"], 1], ["Can you help ___? (I)", ["me","I","my"], 0]] }
],
test: [["Tom calls ___ every Monday. (they)", ["they","them","their"], 1], ["each other =", ["один одному","кожен","інший"], 0], ["Please tell ___ the answer. (he)", ["he","his","him"], 2]],
links: []
},

{ id: "a1-wishes", title: "Step by step: would like", uk: "Мрії · would like / love to", gram: "would like to / would love to",
text: { title: "Dreams for next year", paras: [
["I would like to travel more in the coming year. Visiting new places and experiencing different cultures fills me with joy.", "Я хотіла б більше подорожувати наступного року. Нові місця й різні культури наповнюють мене радістю."],
["I would love to start a photography career next year. Taking beautiful pictures has always been my passion.", "Я дуже хотіла б почати кар'єру фотографа наступного року. Робити гарні фото завжди було моєю пристрастю."],
["I would love to see real snow next year. I have always dreamt of walking through a winter wonderland.", "Я дуже хотіла б побачити справжній сніг наступного року. Завжди мріяла прогулятися зимовою казкою."],
["I would like to get into university next year to continue my education. It would open up so many opportunities.", "Я хотіла б вступити до університету наступного року. Це відкрило б стільки можливостей."]
]},
vocab: ["would like to|хотів би","would love to|дуже хотів би","I'd like a coffee|Я б випила каву","save money|заощаджувати гроші","make new friends|заводити нових друзів","travel abroad|подорожувати за кордон","buy a house|купити будинок","take up a hobby|почати нове хобі","learn a language|вчити мову","get into university|вступити до університету","pass an exam|скласти іспит","afford|дозволяти собі","passion|пристрасть","opportunities|можливості","goal|мета","dream|мрія","choose — choice|вибирати — вибір","Would you rather...?|Що б ти обрав...?","important|важливий"],
grammar: [
["+", "I would like to visit Paris. · She would love to try surfing."],
["−", "I wouldn't like to work at weekends."],
["?", "Would you like to go for a walk?"],
["like vs would like", "I like visiting cities (загалом люблю) · I would like to visit Rome (хочу зараз/в майбутньому)"]
],
ex: [
{ t: "match", q: "Склади цілі.", pairs: [["buy","a house"],["save","money"],["make","new friends"],["travel","abroad"],["take up","a new hobby"],["get into","university"],["pass","an exam"]] },
{ t: "order", q: "Склади речення.", items: [["To / new / friends / make / this / year / love / would / I", "I would love to make new friends this year"], ["this / year / to / language / new / learn / I / like / a / would", "I would like to learn a new language this year"]] }
],
test: [["I ___ like to visit Japan.", ["would","will","am"], 0], ["___ you like to come?", ["Do","Would","Are"], 1], ["take up a hobby =", ["почати хобі","кинути хобі","показати хобі"], 0]],
links: [["Wordwall: would like / want / going to", "https://wordwall.net/uk/resource/2376657/would-like-want-be-going-to"]]
}
]},

{ id: "A2", name: "A2", title: "Впевнено", note: "Минулий час, порівняння, плани, досвід — твій поточний рівень.", mascot: "bear",
units: [

{ id: "a2-cooking", title: "From pan to plate", uk: "Готуємо · much / many / a few", gram: "much / many / a few / a little",
text: { title: "Scrambled eggs", paras: [
["First, crack the eggs into a bowl. Then, whisk the eggs with a fork or a spoon.", "Спершу розбий яйця в миску. Потім збий їх виделкою чи ложкою."],
["Add a pinch of salt and pepper to taste.", "Додай дрібку солі й перцю до смаку."],
["Next, heat a pan on the cooker. Add a small piece of butter and let it melt in the pan.", "Далі розігрій сковорідку на плиті. Додай шматочок масла і дай йому розтанути."],
["Pour the whisked eggs into the pan. Stir the eggs with a spatula to scramble them.", "Вилий збиті яйця на сковорідку. Помішуй лопаткою, щоб вийшла скрембл."],
["Cook until the eggs are done, then remove the pan from the heat.", "Готуй, доки яйця не будуть готові, потім зніми сковорідку з вогню."],
["Finally, spread the scrambled eggs on a piece of toast and serve with orange juice.", "Нарешті виклади скрембл на тост і подавай з апельсиновим соком."]
]},
vocab: ["pan|сковорідка","pot / saucepan|каструля","kettle|чайник","oven|духовка","cooker / stove|плита","microwave|мікрохвильовка","spatula|лопатка","whisk|віночок; збивати","grater|тертка","peeler|овочечистка","chopping board|обробна дошка","tray|піднос","bowl|миска","crack|розбити","stir|помішувати","pour|наливати","melt|танути","flip|перевертати","chop / cut|нарізати","peel|чистити","boil|варити, кип'ятити","fry|смажити","pinch of salt|дрібка солі","dish|страва","bakery|випічка, пекарня","scrambled eggs|яєчня-скрембл","refreshing|освіжаючий"],
grammar: [
["Злічувані", "many / a few: many people, a few apples"],
["Незлічувані", "much / a little: much sugar, a little milk"],
["Обидва", "some / any / a lot of / lots of / no"]
],
ex: [
{ t: "choice", q: "Обери правильне слово.", items: [["How ___ butter do I need?", ["much","many","few"], 0], ["Are there ___ eggs in the fridge?", ["some","any","much"], 1], ["Yes, there are ___ left.", ["a few","a little","much"], 0], ["I need ___ sugar for my tea.", ["a few","a little","many"], 1], ["Are there ___ people coming?", ["much","many","a little"], 1]] },
{ t: "match", q: "З'єднай кроки рецепта.", pairs: [["First, crack the eggs","into a bowl"],["Whisk the eggs","with a fork"],["Heat a pan","on the cooker"],["Let the butter","melt in the pan"],["Stir the eggs","with a spatula"]] }
],
test: [["peeler =", ["овочечистка","тертка","лопатка"], 0], ["There isn't ___ milk.", ["many","much","few"], 1], ["kettle =", ["чайник","каструля","глечик"], 0], ["melt =", ["танути","змішувати","кип'ятити"], 0]],
links: [["Test-English: much / many / a few", "https://test-english.com/grammar-points/a2/much-many-little-few-some-any/"]]
},

{ id: "a2-ordering", title: "Ordering food & containers", uk: "Ресторан і упаковки", gram: "I'd like · Could you...?",
text: { title: "My favourite restaurant", paras: [
["My favourite restaurant is a small Georgian restaurant in Warsaw. It is near the city centre.", "Мій улюблений ресторан — маленький грузинський ресторан у Варшаві. Він біля центру міста."],
["The place is cosy and always smells of fresh khachapuri.", "Там затишно і завжди пахне свіжими хачапурі."],
["I go there with my friends. We eat khinkali and drink Georgian wine. The food is very tasty.", "Я ходжу туди з друзями. Ми їмо хінкалі і п'ємо грузинське вино. Їжа дуже смачна."],
["The people who work there are kind, and the prices are good. I like this restaurant very much!", "Люди, які там працюють, добрі, а ціни хороші. Мені дуже подобається цей ресторан!"]
]},
vocab: ["I would like (I'd like)|я б хотіла","Could you give me the bill?|Можна рахунок?","Could you take the order?|Можете прийняти замовлення?","Will you pay by card or in cash?|Платитимете карткою чи готівкою?","book a table|забронювати столик","cutlery|столові прибори","cuisine|кухня (національна)","dish|страва","prefer|надавати перевагу","bottle|пляшка","jar|банка (скляна)","can / tin|бляшанка","carton|пакет (сік, молоко)","packet|пачка","bar|плитка (шоколаду)","box|коробка","throw away|викидати","downtown|центр міста","crispy|хрусткий","smell|пахнути, нюхати","a pie|пиріг","cosy|затишний"],
grammar: [["Ввічливо", "I'd like a cup of coffee. · Could you give me the bill? · Would you like anything else?"]],
ex: [{ t: "match", q: "Яка упаковка?", pairs: [["a bottle of","water"],["a jar of","jam"],["a carton of","milk"],["a bar of","chocolate"],["a packet of","crisps"],["a can of","cola"]] }],
test: [["Можна рахунок?", ["Could you give me the bill?","Give me check.","Can I pay you?"], 0], ["jar =", ["скляна банка","глечик","пляшка"], 0], ["throw away =", ["викидати","відкладати","кидати м'яч"], 0]],
links: [["Quizlet: ordering food", "https://quizlet.com/ua/1059499046/ordering-food-flash-cards/"], ["Quizlet: food containers (Roadmap A2 7B)", "https://quizlet.com/ua/814609776/roadmap-a2-unit-7b-food-containers-cooking-verbs-flash-cards/"], ["Wordwall: Roadmap A2 7B", "https://wordwall.net/resource/66530187/roadmap-a2-unit-7b"]]
},

{ id: "a2-pastsimple", title: "Past simple: irregular verbs", uk: "Минулий час · неправильні дієслова", gram: "past simple · apologies",
text: { title: "A memorable day (твій текст)", paras: [
["I grew up in a small village. In my class there were only seven students.", "Я виросла в маленькому селі. У моєму класі було лише семеро учнів."],
["We knew each other from childhood, and school felt like a second home for me.", "Ми знали одне одного з дитинства, і школа була для мене другим домом."],
["I loved singing very much. It made me feel happy and alive.", "Я дуже любила співати. Це робило мене щасливою і живою."],
["One of my most special days was when I sang at a school celebration for the first time.", "Один з найособливіших днів — коли я вперше співала на шкільному святі."],
["The hall was small, and I saw many familiar faces. My mom was sitting in the first row.", "Зала була маленька, і я бачила багато знайомих облич. Мама сиділа в першому ряду."],
["I was very nervous, but when I started to sing, my fear disappeared. That day I understood that I want to sing on stage.", "Я дуже хвилювалася, але коли почала співати, страх зник. Того дня я зрозуміла, що хочу співати на сцені."]
]},
vocab: ["go — went|йти — пішов","buy — bought|купувати — купив","bring — brought|приносити — приніс","catch — caught|ловити — спіймав","throw — threw|кидати — кинув","leave — left|покидати — покинув","take — took|брати — взяв","see — saw|бачити — побачив","sit — sat|сидіти — сидів","drive — drove|водити — водив","feel — felt|відчувати — відчув","wake up — woke up|прокидатися — прокинувся","come — came|приходити — прийшов","get — got|отримувати — отримав","grow up — grew up|рости — виріс","know — knew|знати — знав","forget — forgot|забувати — забув","apologize|вибачатися","excuse me / pardon|перепрошую","No worries|Не переймайся","I'm afraid...|На жаль...","familiar|знайомий","nervous|знервований"],
grammar: [
["Питання", "What did you do? · Where did you go? · Did you have a good time?"],
["Заперечення", "didn't + основна форма: I didn't see you. (не «didn't saw»)"],
["Вибачення", "I'm really sorry. I didn't see you. — No problem! · I'm afraid I didn't finish the report. — That's fine."]
],
ex: [
{ t: "gap", q: "Напиши минулу форму.", items: ["buy — {bought}", "throw — {threw}", "catch — {caught}", "leave — {left}", "feel — {felt}", "drive — {drove}"] },
{ t: "choice", q: "Обери правильно.", items: [["I didn't ___ him yesterday.", ["saw","see","seen"], 1], ["Where ___ you go last weekend?", ["did","do","was"], 0], ["She ___ to the cinema.", ["goed","went","gone"], 1]] }
],
test: [["bring → ?", ["brang","brought","bringed"], 1], ["I'm afraid I ___ the report.", ["didn't finish","didn't finished","not finished"], 0], ["apologize =", ["вибачатися","пояснювати","погоджуватися"], 0]],
links: [["50 common irregular verbs (PDF)", "https://www.perfect-english-grammar.com/support-files/50_common_irregular_verbs_list.pdf"], ["Irregular verbs: fill in", "https://www.englisch-hilfen.de/en/exercises/irregular_verbs/fill_in.htm"], ["Wordwall: past simple irregular", "https://wordwall.net/resource/14104194/english/past-simple-irregular"], ["Perfect English Grammar: past simple", "https://www.perfect-english-grammar.com/past-simple-exercise-8.html"]]
},

{ id: "a2-prepositions", title: "Verbs with prepositions", uk: "Дієслова з прийменниками", gram: "agree with, listen to...",
text: { title: "Useful phrases", paras: [
["I agree with you. Can I ask for a discount?", "Я з тобою погоджуюсь. Можна попросити знижку?"],
["This book belongs to my sister. I often think about my trip.", "Ця книжка належить моїй сестрі. Я часто думаю про свою подорож."],
["Listen to me! Look at this picture.", "Послухай мене! Подивись на це фото."],
["I talk to my friends every day and meet up with them at weekends.", "Я розмовляю з друзями щодня і зустрічаюся з ними на вихідних."],
["She works as a designer. Please fill in the form.", "Вона працює дизайнеркою. Заповніть, будь ласка, форму."]
]},
vocab: ["agree with|погоджуватися з","ask for|просити про","belong to|належати комусь","think about|думати про","know about|знати про","smile at|усміхатися комусь","lend|позичати комусь","share with|ділитися з","point at|вказувати на","look at|дивитися на","listen to|слухати","talk to|говорити з","meet up with|зустрічатися з","work as|працювати ким","fill in a form|заповнити форму","stare at|витріщатися на","with|з кимось, з чимось"],
grammar: [["Запам'ятай", "listen TO music (не «listen music») · look AT · wait FOR · talk TO"]],
ex: [{ t: "gap", q: "Встав прийменник.", items: ["I agree {with} you.", "Listen {to} the music.", "Look {at} the board.", "This bag belongs {to} me.", "He works {as} a waiter.", "Can I ask {for} help?"] }],
test: [["I listen ___ podcasts.", ["to","at","for"], 0], ["belong to =", ["належати","прощатися","чекати"], 0], ["Don't stare ___ people.", ["on","at","to"], 1]],
links: [["Wordwall: simple past", "https://wordwall.net/resource/14884476/english/simple-past"]]
},

{ id: "a2-continuous", title: "Present simple vs continuous", uk: "Зараз чи завжди? · погода", gram: "present simple / continuous · weather",
text: { title: "On the beach", paras: [
["I'm sitting on the sand and I'm enjoying the sun.", "Я сиджу на піску і насолоджуюся сонцем."],
["My friend is reading a book and the children are having fun in the water.", "Моя подруга читає книжку, а діти розважаються у воді."],
["It isn't raining today, but it is windy. I'm waiting for the boat.", "Сьогодні не дощить, але вітряно. Я чекаю на човен."],
["Usually I work every day, but this week I'm resting on an island.", "Зазвичай я працюю щодня, але цього тижня відпочиваю на острові."]
]},
vocab: ["now|зараз","at the moment|в цю мить","this week|цього тижня","Look! Listen!|Дивись! Слухай!","sunny|сонячно","rainy|дощить","snowy|сніжно","windy|вітряно","cloudy|хмарно","stormy|грозово","foggy|туманно","rainbow|веселка","degrees|градуси","wet|мокрий","sand|пісок","boat|човен","island|острів","rest|відпочивати","castle|замок","weather|погода","rainboots|гумові чоботи"],
grammar: [
["Present simple", "факти, звички: Water boils at 100 degrees. I drink coffee every morning."],
["Present continuous", "зараз або тимчасово: The water is boiling now. Kate is living in Boston for a few months."],
["Форма", "am / is / are + V-ing: I'm sitting, she is reading, they are waiting"],
["Stative verbs", "без -ing: know, want, like, love, hate, need, cost, belong → I know this word."],
["-ing", "sit → sitting · run → running · have → having · dance → dancing"]
],
ex: [
{ t: "gap", q: "Simple чи continuous?", items: ["I {don't know} this word. (not know)", "Listen! That dog {is barking}. (bark)", "Dogs {bark} a lot. (bark)", "She {is walking} near the house now. (walk)", "My dad always {walks} with me on Sundays. (walk)", "My friend {is watering} the plants this week. (water)"] },
{ t: "choice", q: "Обери правильно.", items: [["They ___ coffee at the moment.", ["drink","are drinking","drinks"], 1], ["She ___ tea, she prefers coffee.", ["isn't drinking","doesn't drink","not drink"], 1]] }
],
test: [["It ___ now.", ["rains","is raining","rain"], 1], ["I ___ this song!", ["am loving","love","loving"], 1], ["foggy =", ["туманно","хмарно","вітряно"], 0], ["run → ?", ["runing","running","runnig"], 1]],
links: [["Test-English: simple vs continuous", "https://test-english.com/grammar-points/a1/present-simple-present-continuous/"], ["Quizlet: weather", "https://quizlet.com/ua/895914266/weather-roadmap-a2-flash-cards/"], ["Reading: weather", "https://www.examenglish.com/A2/A2_reading_weather.htm"], ["Perfect English Grammar: continuous", "https://www.perfect-english-grammar.com/present-continuous-exercise-1.html"]]
},

{ id: "a2-compare", title: "Comparatives & superlatives", uk: "Порівняння · кафе і подорожі", gram: "bigger, the biggest, more / less",
text: { title: "My town", paras: [
["Museums are much more interesting than shopping centres.", "Музеї набагато цікавіші за торгові центри."],
["The beach is dirtier than the countryside.", "Пляж брудніший за сільську місцевість."],
["The rest of the city is more modern than the centre.", "Решта міста сучасніша за центр."],
["Cafés in Green Street are less expensive than cafés in the High Street.", "Кафе на Грін-стріт дешевші за кафе на Хай-стріт."],
["Dogs are bigger than cats, but cats are the cutest animals in the world!", "Собаки більші за котів, але коти — наймиліші тварини у світі!"]
]},
vocab: ["big — bigger — the biggest|великий — більший — найбільший","good — better — the best|добрий — кращий — найкращий","bad — worse — the worst|поганий — гірший — найгірший","far — further — the furthest|далекий — дальший — найдальший","beautiful — more beautiful|гарний — гарніший","less|менш","as good as|такий же хороший, як","crowded|людний","noisy|шумний","cheap|дешевий","modern|сучасний","lively|жвавий","peaceful|мирний, спокійний","It depends on|Залежить від","spend money|витрачати гроші","fresh|свіжий"],
grammar: [
["Короткі", "+er / the +est: small → smaller → the smallest · big → bigger · busy → busier"],
["Довгі", "more / the most: expensive → more expensive → the most expensive"],
["less", "less beautiful · less strong (= слабший)"],
["Особливі", "good → better → the best · bad → worse → the worst"]
],
ex: [{ t: "gap", q: "Напиши правильну форму.", items: ["Dogs are {bigger} than cats. (big)", "This is {the most expensive} café. (expensive)", "Today is {better} than yesterday. (good)", "It's {the noisiest} street in town. (noisy)", "My city is {more modern} than my village. (modern)"] }],
test: [["bad → ?", ["badder","worse","more bad"], 1], ["This café is ___ than that one.", ["cheaper","cheapest","more cheap"], 0], ["crowded =", ["людний","шумний","розкішний"], 0]],
links: [["Test-English: comparatives", "https://test-english.com/grammar-points/a1/comparative-adjectives/"], ["Quizlet: unusual cafés", "https://quizlet.com/ua/921583714/roadmap-a2-unit-7c-unusual-cafes-flash-cards/"], ["Wordwall: comparatives & superlatives", "https://wordwall.net/resource/15401738/reading/comparative-and-superlative-adjectives"]]
},

{ id: "a2-travel", title: "Travel talk", uk: "Транспорт і поїздки", gram: "get on / off · arrive in / at",
text: { title: "A train journey", paras: [
["We left home early and took a taxi to the station.", "Ми вийшли з дому рано і взяли таксі до вокзалу."],
["We got on the train at 8 and arrived in Kraków at 11.", "Ми сіли в потяг о восьмій і прибули до Кракова об одинадцятій."],
["We got off the train, booked a hotel and stayed at a lovely place near the old town.", "Ми вийшли з потяга, забронювали готель і зупинилися в гарному місці біля старого міста."],
["We got back home on Sunday evening.", "Ми повернулися додому в неділю ввечері."]
]},
vocab: ["get on|сідати (в транспорт)","get off|виходити (з транспорту)","get back|повертатися","arrive in (a city)|прибути до (міста)","arrive at (a place)|прибути до (місця)","stay at|зупинитися в","book|бронювати","leave|від'їжджати","take a taxi|взяти таксі","journey|подорож","road trip|поїздка автомобілем","scenery / view|краєвид","landscape|ландшафт","catch up|наздоганяти","train|потяг","tram|трамвай","coach|автобус (міжміський)","lorry|вантажівка","plane|літак","boat|човен","scooter|скутер","helicopter|гелікоптер"],
grammar: [["arrive", "arrive IN + місто/країна (arrive in Kraków) · arrive AT + конкретне місце (arrive at the station)"]],
ex: [{ t: "gap", q: "Встав in / at / on / off.", items: ["We arrived {in} Paris.", "We arrived {at} the airport.", "Get {on} the bus here.", "Get {off} at the next stop."] }],
test: [["get off =", ["виходити з транспорту","сідати в транспорт","вимикати"], 0], ["We arrived ___ London.", ["at","in","on"], 1], ["coach =", ["міжміський автобус","тренер з футболу лише","карета"], 0]],
links: [["Quizlet: travel talk", "https://quizlet.com/ua/778562994/roadmap-a2-unit-8c-travel-talk-flash-cards/"], ["Wordwall: travel talk", "https://wordwall.net/resource/68819227/roadmap-a2-unit-8c-travel-talk"]]
},

{ id: "a2-ing", title: "I love dancing, I hate cleaning", uk: "Вподобання · verb + -ing", gram: "like / love / hate / enjoy + -ing",
text: { title: "Hobbies around the world", paras: [
["People around the world have different hobbies. In Japan, many people love doing origami, the art of paper folding.", "Люди у світі мають різні хобі. У Японії багато хто обожнює орігамі — мистецтво складання паперу."],
["Children and adults enjoy making animals and flowers from paper.", "Діти й дорослі із задоволенням роблять із паперу тварин і квіти."],
["In Italy, people like cooking traditional dishes with their families. But some people hate doing the washing-up after a big dinner!", "В Італії люблять готувати традиційні страви з родиною. Але дехто ненавидить мити посуд після великої вечері!"],
["In Brazil, people love dancing. Samba is a popular dance, and many Brazilians enjoy going to colourful festivals.", "У Бразилії люблять танцювати. Самба — популярний танець, і багато бразильців люблять яскраві фестивалі."],
["In Canada, people like hiking in the mountains and love skiing in the winter. But some people don't like being outside when it's very cold.", "У Канаді люблять походи в гори і катання на лижах узимку. Але дехто не любить бути надворі, коли дуже холодно."],
["In India, many people like practising yoga. It helps them relax. Others enjoy meditating or peaceful breathing exercises.", "В Індії багато хто практикує йогу. Це допомагає розслабитися. Інші люблять медитувати чи дихальні вправи."]
]},
vocab: ["enjoy|отримувати задоволення","hate|ненавидіти","don't mind|не проти","around|навколо","adults|дорослі","breathe|дихати","washing-up|миття посуду","hiking|походи","skiing|катання на лижах","folding|складання","festival|фестиваль","dust|витирати пил","wipe|протирати","vacuum|пилососити","fold|складати","tidy|прибирати, охайний","other / another|інші / інший","explore|досліджувати"],
grammar: [
["Правило", "після like / love / enjoy / hate / don't mind → verb + -ing: I love dancing."],
["Правопис", "do → doing · make → making (−e) · run → running, get → getting (подвоєння)"],
["Різниця", "I like singing (загалом) · I would like to sing (зараз хочу)"]
],
ex: [
{ t: "choice", q: "Обери правильну форму.", items: [["My sister loves ___ pictures.", ["paint","painting","to painting"], 1], ["I don't like ___ homework.", ["do","doing","does"], 1], ["They hate ___ in long queues.", ["waiting","wait","waits"], 0]] },
{ t: "gap", q: "Напиши -ing форму.", items: ["run — {running}", "make — {making}", "chat — {chatting}", "travel — {travelling/traveling}", "take — {taking}"] }
],
test: [["She enjoys ___ films.", ["watch","watching","to watching"], 1], ["vacuum =", ["пилососити","мити підлогу","прасувати"], 0], ["I don't mind ___.", ["drive","driving","to drove"], 1]],
links: [["Like / love / hate + -ing test", "https://englishpracticetest.net/like-dont-like-hate-love-ing-a2-english-grammar-test/"], ["Quizlet: living together", "https://quizlet.com/ua/1095434698/10a-living-together-roadmap-a2-flash-cards/"]]
},

{ id: "a2-health", title: "Good advice: should", uk: "Здоров'я · should / shouldn't", gram: "should / shouldn't",
text: { title: "Stay healthy", paras: [
["You should eat well and drink a lot of water.", "Тобі варто добре харчуватися і пити багато води."],
["You shouldn't sit down all day. Move around and walk up the stairs.", "Не варто сидіти весь день. Рухайся і ходи сходами."],
["You should join a gym or do exercise three times a week.", "Варто записатися в спортзал або тренуватися тричі на тиждень."],
["You should go to sleep early. If you do these things, you will have more stamina.", "Варто лягати спати рано. Якщо робитимеш це, матимеш більше витривалості."]
]},
vocab: ["should|варто, слід","shouldn't|не варто","stay healthy|бути здоровим","eat well|добре харчуватися","do exercise|тренуватися","join a gym|записатися в спортзал","move around|рухатися","walk up the stairs|підніматися сходами","go to sleep|лягати спати","fit|у формі","stamina|витривалість","cope with|справлятися з","beat myself up|корити себе","out of breath|задихатися"],
grammar: [["Форма", "should + дієслово: You should sleep more. · Should we leave early? · You shouldn't buy it."]],
ex: [{ t: "choice", q: "Дай пораду.", items: [["I'm tired. — You ___ go to bed early.", ["should","shouldn't","should to"], 0], ["You ___ eat so much sugar.", ["should","shouldn't","not should"], 1], ["___ I join a gym?", ["Should","Do should","Am"], 0]] }],
test: [["stamina =", ["витривалість","сила волі","м'язи"], 0], ["You should ___ more water.", ["drink","to drink","drinking"], 0]],
links: [["Quizlet: Roadmap A2 9A", "https://quizlet.com/ua/846871484/roadmap-a2-unit-9a-flash-cards/"], ["Wordwall: good advice should", "https://wordwall.net/resource/82396538/roadmap-a2-unit-9a-good-advice-should"], ["Wordwall: should / shouldn't", "https://wordwall.net/resource/3056988/should-shouldnt"]]
},

{ id: "a2-goingto", title: "Time to pack and plan", uk: "Плани · be going to", gram: "be going to",
text: { title: "A day in Rome", paras: [
["Mia: So, what's the plan for tomorrow? I don't want to miss anything in Rome.", "Мія: То який план на завтра? Не хочу нічого пропустити в Римі."],
["Alex: Don't worry! We're going to have breakfast at eight o'clock.", "Алекс: Не хвилюйся! Ми поснідаємо о восьмій."],
["Alex: Then we're going to walk by the river. It's really quiet there in the morning.", "Алекс: Потім погуляємо біля річки. Там вранці дуже тихо."],
["Mia: And the museum? I really want to see the paintings there.", "Мія: А музей? Я дуже хочу побачити там картини."],
["Alex: Yes, we're going to the museum after the walk. Remi isn't going to come with us. He wants to relax at the hotel.", "Алекс: Так, підемо в музей після прогулянки. Ремі не піде з нами, він хоче відпочити в готелі."],
["Alex: We're going to explore the Vatican City in the afternoon and have dinner near the Trevi Fountain.", "Алекс: Вдень оглянемо Ватикан, а вечеряти будемо біля фонтану Треві."],
["Mia: Perfect! After dinner, I'm going to throw a coin into the fountain.", "Мія: Чудово! Після вечері я кину монетку у фонтан."]
]},
vocab: ["be going to|збиратися щось зробити","plan|план","intention|намір","take photos|фотографувати","buy souvenirs|купувати сувеніри","try local food|куштувати місцеву їжу","visit famous places|відвідувати відомі місця","rent a bike|орендувати велосипед","get married|одружитися","learn to drive|вчитися водити","look for a job|шукати роботу","decide|вирішувати","goals|цілі","throw a coin|кинути монетку","miss|пропустити; сумувати"],
grammar: [
["Форма", "I am / he is / they are + going to + дієслово: She is going to fly to Germany."],
["−", "They aren't going to buy anything today."],
["?", "Is Jack going to join the trip? — No, he isn't."],
["go", "з go можна не повторювати: We're going to the museum."]
],
ex: [
{ t: "gap", q: "Встав правильну форму be going to.", items: ["I {am going to check} the map. (check)", "My cousin {is going to send} me a postcard. (send)", "{Are} they {going to wait} at the bus stop? (wait)", "He {isn't going to climb} the mountain. (not climb)"] },
{ t: "choice", q: "Обери правильно.", items: [["Amelia ___ the Grand Canyon.", ["is going visit","is going to visit","going to visit"], 1], ["Ella and I ___ the mountain.", ["am going to climb","are going to climb","is going to climb"], 1]] }
],
test: [["We ___ stay in a hotel.", ["are going to","is going to","going to"], 0], ["decide =", ["вирішувати","ділити","описувати"], 0], ["___ she going to cook?", ["Does","Is","Are"], 1]],
links: [["Wordwall: to be going to", "https://wordwall.net/uk/resource/35056173/to-be-going-to"], ["Wordwall: my goals (9B)", "https://wordwall.net/resource/99190670/9b-my-goals-vocabulary-review-roadmap-a2"]]
},

{ id: "a2-study", title: "Study habits: why & because", uk: "Навчання · why / because", gram: "why · because · because of",
text: { title: "Why do we study like this?", paras: [
["Why do teachers write on the board? Because they want to show information.", "Чому вчителі пишуть на дошці? Бо хочуть показати інформацію."],
["Why do people take a course? Because they learn better with help.", "Чому люди йдуть на курси? Бо з допомогою вчаться краще."],
["Why do students go to the library? Because it is quiet.", "Чому студенти ходять у бібліотеку? Бо там тихо."],
["Why do some students fail an exam? Because they forget or they are nervous.", "Чому дехто провалює іспит? Бо забуває або хвилюється."]
]},
vocab: ["take a course|пройти курс","take an exam|складати іспит","pass an exam|скласти іспит","fail an exam|провалити іспит","make notes|робити нотатки","use a dictionary|користуватися словником","write on the board|писати на дошці","do online practice|практикуватися онлайн","know the answer|знати відповідь","can't remember a word|не пам'ятати слово","reason|причина","because|бо, тому що","because of|через (+ іменник)","so / that's why|тому","library|бібліотека","boring|нудний","exciting|захопливий"],
grammar: [["because vs because of", "because + речення: because it is quiet · because of + іменник: because of the rain"]],
ex: [{ t: "match", q: "Переклад фраз.", pairs: [["pass an exam","скласти іспит"],["fail an exam","провалити іспит"],["make notes","робити нотатки"],["take a course","пройти курс"],["know the answer","знати відповідь"]] }],
test: [["I stayed home ___ the rain.", ["because","because of","so"], 1], ["fail =", ["провалити","пропустити","впасти"], 0]],
links: [["Quizlet: study (9C)", "https://quizlet.com/ua/782946138/roadmap-a1unit-9c-flash-cards/"], ["Wordwall: study habits", "https://wordwall.net/resource/75577190/roadmap-a1-unit-9c-study-habits"]]
},

{ id: "a2-haveto", title: "Have to & clothes", uk: "Обов'язки · have to / don't have to", gram: "have to / don't have to",
text: { title: "Rules at work", paras: [
["At my work we don't have to wear a uniform, but we have to arrive at nine.", "На моїй роботі не обов'язково носити форму, але треба приходити о дев'ятій."],
["Does she have to wear a uniform? Yes, she does. She works at a bank.", "Їй треба носити форму? Так. Вона працює в банку."],
["I don't have to get up early on Saturdays, so I sleep until ten.", "Мені не треба вставати рано в суботу, тому я сплю до десятої."]
]},
vocab: ["have to|мусити, треба","don't have to|не обов'язково","uniform|форма","overcoat|пальто","underwear|нижня білизна","bathrobe|халат","socks|шкарпетки","clothes|одяг","fit|пасувати за розміром","try on|приміряти"],
grammar: [["Форма", "I have to · she has to · I don't have to · Does she have to...?"], ["Різниця", "don't have to = не треба (можна обрати) · mustn't = не можна"]],
ex: [{ t: "gap", q: "Встав have to / has to / don't have to.", items: ["She {has to} show her ticket.", "We {don't have to} buy tickets. It's free.", "I {have to} finish the report today.", "{Does} she {have to} wear a uniform?"] }],
test: [["He ___ to work on Sunday.", ["have","has","is"], 1], ["You don't have to = ", ["не обов'язково","не можна","треба"], 0]],
links: [["English-practice: have to", "https://english-practice.net/have-to-dont-have-to-english-grammar-exercises-for-a1/"], ["Wordwall: have to", "https://wordwall.net/uk/resource/23344238/have-to-dont-have-to"]]
},

{ id: "a2-shopping", title: "Shopping", uk: "Покупки · знижки і чеки", gram: "shopping phrases · should",
text: { title: "Shopping tips (твоє домашнє)", paras: [
["I want to ask for a discount.", "Я хочу попросити про знижку."],
["She usually pays in cash.", "Вона зазвичай платить готівкою."],
["Can you return this item?", "Ти можеш повернути цей товар?"],
["I always read reviews before buying.", "Я завжди читаю відгуки перед покупкою."],
["We compare prices in different shops.", "Ми порівнюємо ціни в різних магазинах."],
["I bought it in the app.", "Я купила це в застосунку."],
["He wants to exchange his T-shirt.", "Він хоче обміняти свою футболку."],
["These items are on sale now.", "Ці товари зараз на розпродажі."]
]},
vocab: ["ask for a discount|попросити знижку","pay in cash|платити готівкою","pay by card|платити карткою","return|повернути","read reviews|читати відгуки","compare prices|порівнювати ціни","exchange|обміняти","on sale / in a sale|на розпродажі","keep the receipt|зберігати чек","get a refund|отримати відшкодування","try something on|приміряти","damaged|пошкоджений","equipment|обладнання","available|доступний","advantage|перевага","real estate|нерухомість","mileage|пробіг машини","in good condition|у гарному стані"],
grammar: [["Поради", "You should always try something on before you buy it. · You shouldn't pay in cash for expensive things."]],
ex: [{ t: "gap", q: "Доповни фрази.", items: ["keep the {receipt}", "ask {for} a discount", "pay {in} cash", "pay {by} card", "try them {on}"] }],
test: [["receipt =", ["чек","рецепт","квитанція за світло"], 0], ["exchange =", ["обміняти","повернути гроші","розрахуватися"], 0], ["Ці речі на розпродажі.", ["These items are on sale.","These items are for sail.","These items is in sale."], 0]],
links: []
},

{ id: "a2-everhad", title: "Have you ever...?", uk: "Досвід · Present Perfect", gram: "present perfect · ever / never",
text: { title: "Truth or lie", paras: [
["Anna: Do you want to play a game of Truth or Lie? Here's mine: I have been to Japan.", "Анна: Пограємо в «Правда чи брехня»? Ось моє: я була в Японії."],
["John: Have you ever been to Japan?", "Джон: Ти колись була в Японії?"],
["Anna: Nope, that's a lie! I have never been to Japan. Your turn!", "Анна: Ні, це брехня! Я ніколи не була в Японії. Твоя черга!"],
["John: I have seen a UFO. — You got it! It's a lie. I have never seen a UFO.", "Джон: Я бачив НЛО. — Вгадала! Це брехня. Я ніколи не бачив НЛО."],
["Anna: I have broken my arm twice. — You're right, it's a lie. I have never broken my arm.", "Анна: Я двічі ламала руку. — Правильно, брехня. Я ніколи не ламала руку."],
["John: I have lost my phone in the ocean. — No, it's true!", "Джон: Я загубив телефон в океані. — Ні, це правда!"]
]},
vocab: ["be — was/were — been|бути","see — saw — seen|бачити","go — went — gone|йти","eat — ate — eaten|їсти","break — broke — broken|ламати","lose — lost — lost|губити","make — made — made|робити","do — did — done|робити","come — came — come|приходити","ride — rode — ridden|їздити","draw — drew — drawn|малювати","drink — drank — drunk|пити","swim — swam — swum|плавати","choose — chose — chosen|вибирати","forget — forgot — forgotten|забувати","ever|колись","never|ніколи","dishwasher|посудомийка"],
grammar: [
["Форма", "have / has + V3: I have seen · She has visited"],
["Питання", "Have you ever + V3? — Yes, I have / No, I haven't."],
["never", "I have never + V3: I have never eaten snails."],
["Пояснення", "досвід за все життя, без конкретного часу. Якщо є час (yesterday, in 2018) → past simple."]
],
ex: [
{ t: "gap", q: "Третя форма.", items: ["see — {seen}", "eat — {eaten}", "go — {gone}", "break — {broken}", "ride — {ridden}", "be — {been}"] },
{ t: "choice", q: "Виправ помилку.", items: [["", ["Has you ever seen a dolphin?","Have you ever seen a dolphin?","Have you ever saw a dolphin?"], 1], ["", ["I have ever travelled by plane.","I have never travelled by plane.","I never have travelled by plane."], 1], ["", ["Have you ever eat spaghetti?","Have you ever eaten spaghetti?","Did you ever eaten spaghetti?"], 1]] }
],
test: [["She ___ never ridden a horse.", ["have","has","is"], 1], ["Have you ever ___ sushi?", ["ate","eat","eaten"], 2], ["drink → V3", ["drank","drunk","drinked"], 1]],
links: [["Test-English: present perfect", "https://test-english.com/grammar-points/a2/present-perfect/"], ["Wordwall: superlatives & present perfect", "https://wordwall.net/ru/resource/35813706/speaking/superlativespresent-perfect"]]
},

{ id: "a2-tech", title: "Technology", uk: "Технології", gram: "present perfect practice",
text: { title: "Tech in my life", paras: [
["I use my laptop and smartphone every day. I work online, so I need the Internet all the time.", "Я щодня користуюся ноутбуком і смартфоном. Працюю онлайн, тож мені постійно потрібен інтернет."],
["I have downloaded a lot of apps, but I only use a few of them.", "Я завантажила багато застосунків, але користуюся лише кількома."],
["My printer doesn't work, so I send files by email.", "Мій принтер не працює, тому я надсилаю файли поштою."],
["Do you think technology is making our working lives easier or more difficult?", "Як думаєш, технології роблять нашу роботу легшою чи складнішою?"]
]},
vocab: ["laptop|ноутбук","tablet|планшет","smartphone|смартфон","screen|екран","speakers|колонки","printer|принтер","app|застосунок","file|файл","website|вебсайт","message|повідомлення","online game|онлайн-гра","download|завантажувати","own|володіти, власний","respond to / reply to|відповідати на","pay attention to|звертати увагу на","at the same time|одночасно","benefit from|отримувати вигоду від"],
grammar: [["Повтори", "Jon has started a company. · Kay hasn't learned to cook. · Has Gary ever watched...?"]],
ex: [{ t: "match", q: "З'єднай.", pairs: [["laptop","ноутбук"],["screen","екран"],["speakers","колонки"],["download","завантажувати"],["reply to","відповідати на"]] }],
test: [["own =", ["володіти","позичати","продавати"], 0], ["pay attention to =", ["звертати увагу на","платити за","чекати на"], 0]],
links: [["Test-English: technology", "https://test-english.com/vocabulary/a2/technology-a2-english-vocabulary/"], ["Listening: tech problems", "https://www.esl-lounge.com/student/listening/0L14-tech-problems.php"]]
},

{ id: "a2-arrangements", title: "Making arrangements", uk: "Домовляємося · shall / let's", gram: "Let's · Shall we...? · Would you like...?",
text: { title: "Anna's birthday", paras: [
["Anna is having a birthday next week. What shall we do to celebrate?", "В Анни наступного тижня день народження. Що ми зробимо, щоб відсвяткувати?"],
["Let's have a party. — Good idea! We can invite our friends.", "Давай влаштуємо вечірку. — Гарна ідея! Можемо запросити друзів."],
["I'm not sure. Maybe a party is too noisy. What about going to the cinema first?", "Я не впевнена. Може, вечірка — це надто гучно. Як щодо кіно спочатку?"],
["That sounds nice. Then we can have a small party at home after the cinema.", "Звучить гарно. Потім можемо зробити невелику вечірку вдома після кіно."],
["Good idea! Let's do that.", "Гарна ідея! Так і зробимо."]
]},
vocab: ["Let's...|Давай...","Shall we...?|Може, ми...?","What about...?|Як щодо...?","Why don't we...?|Чому б нам не...?","Would you like to come?|Хочеш прийти?","Good idea!|Гарна ідея!","I'm not sure|Я не впевнена","Sorry, I can't, I'm busy|Вибач, не можу, я зайнята","suggest|пропонувати","suggestion|пропозиція","make an arrangement|домовитися","arrange|організувати","let|дозволяти","celebrate|святкувати","Come again, please|Повторіть, будь ласка","I got it!|Зрозуміла!"],
grammar: [["Пропозиції", "Let's + V: Let's go! · Shall we + V? · What about + V-ing? What about going to the cinema?"]],
ex: [{ t: "choice", q: "Обери правильно.", items: [["What about ___ to the cinema?", ["go","going","to go"], 1], ["Let's ___ a party.", ["have","having","to have"], 0], ["___ shall we meet?", ["What time","How","Which"], 0]] }],
test: [["suggest =", ["пропонувати","сумніватися","домовитися"], 0], ["let us =", ["let's","lets","let is"], 0]],
links: [["Listening worksheet", "https://www.liveworksheets.com/worksheet/en/english-second-language-esl/522055"], ["Baamboozle game", "https://www.baamboozle.com/game/818124"]]
},

{ id: "a2-year", title: "End-of-year wrap-up", uk: "Підсумки року · will", gram: "will · want to · hope to",
text: { title: "My typical day (твій текст)", paras: [
["In the morning, I wake up at about 9 or 10 a.m. First, I go to the bathroom. I brush my teeth, wash my face and put on cream.", "Вранці я прокидаюся близько 9–10. Спершу йду у ванну: чищу зуби, вмиваюся і наношу крем."],
["Then, I have breakfast. After that, I start working on my computer because I work from home.", "Потім снідаю. Після цього починаю працювати за комп'ютером, бо працюю з дому."],
["Later, I clean the apartment or read a book. Sometimes, I prepare for recording covers or record cover songs.", "Пізніше прибираю квартиру або читаю книжку. Іноді готуюся до запису каверів або записую їх."],
["In the evening, I make dinner. Then, I spend time with my loved one. Finally, we go to bed.", "Увечері готую вечерю. Потім проводжу час з коханою людиною. Нарешті ми лягаємо спати."],
["Next year, I want to go to Asia, write and release three songs and take part in a music competition.", "Наступного року я хочу поїхати в Азію, написати й випустити три пісні та взяти участь у музичному конкурсі."]
]},
vocab: ["will|буду (майбутнє)","hope to|сподіватися","plan to|планувати","release a song|випустити пісню","take part in|брати участь у","competition|конкурс, змагання","compete|змагатися","collaborate with|співпрацювати з","move into a new flat|переїхати в нову квартиру","meanwhile|тим часом","loved one|кохана людина","change|змінювати; зміна","thoughts|думки","success / successful|успіх / успішний","take time off|взяти вихідний","take care of yourself|бережи себе","clear goals|чіткі цілі","take your time|не поспішай"],
grammar: [["Майбутнє", "will — рішення, обіцянки, прогнози: I will clean. · going to — плани: I'm going to release a song."]],
ex: [{ t: "order", q: "Склади речення.", items: [["will / Next / year / I / more / read / books", "Next year I will read more books"], ["hope / to / I / Switzerland / go / to", "I hope to go to Switzerland"]] }],
test: [["take part in =", ["брати участь у","розділяти","приєднатися частково"], 0], ["competition =", ["конкурс","порівняння","компанія"], 0]],
links: [["Baamboozle game", "https://www.baamboozle.com/game/746902"]]
}
]},

{ id: "B1", name: "B1", title: "Наступний крок", note: "Нові теми, яких ще не було на дошці — щоб рухатися далі після A2.", mascot: "robot", fresh: true,
units: [
{ id: "b1-perfect-past", title: "Present perfect vs past simple", uk: "Досвід чи конкретний час", gram: "have done vs did",
text: { title: "Two years in Warsaw", paras: [
["I have lived in Warsaw for two years. I moved here in 2023.", "Я живу у Варшаві вже два роки. Переїхала сюди у 2023-му."],
["I have made a lot of new friends, but I haven't learned much Polish yet.", "Я завела багато нових друзів, але польську ще не дуже вивчила."],
["Last month I recorded my first song in a real studio. It was amazing!", "Минулого місяця я записала свою першу пісню в справжній студії. Це було неймовірно!"],
["Have you ever recorded a song? I have just finished my second one.", "Ти колись записувала пісню? Я щойно закінчила другу."]
]},
vocab: ["for|протягом (тривалість)","since|з (моменту)","already|вже","yet|ще (у запереченнях), вже (у питаннях)","just|щойно","recently|нещодавно","so far|досі","move|переїжджати","record|записувати","studio|студія","achievement|досягнення","experience|досвід"],
grammar: [
["Present perfect", "немає конкретного часу, важливий результат: I have made new friends. · for / since: I have lived here for two years."],
["Past simple", "конкретний час у минулому: I moved here in 2023. · Last month I recorded a song."],
["Слова-маркери", "already, yet, just, ever, never, so far → perfect · yesterday, ago, last, in 2020 → past simple"]
],
ex: [
{ t: "choice", q: "Perfect чи past simple?", items: [["I ___ to Paris in 2019.", ["have been","went","have gone"], 1], ["She ___ her homework yet.", ["didn't finish","hasn't finished","not finished"], 1], ["We ___ here since March.", ["lived","have lived","live"], 1], ["I ___ him two days ago.", ["saw","have seen","see"], 0]] },
{ t: "gap", q: "for чи since?", items: ["{for} three years", "{since} 2020", "{since} Monday", "{for} a long time"] }
],
test: [["I have ___ finished. (щойно)", ["just","yet","ago"], 0], ["Have you done it ___?", ["already","yet","since"], 1], ["She ___ in Kyiv in 2010.", ["has lived","lived","have lived"], 1]],
links: [["Test-English: present perfect vs past simple", "https://test-english.com/grammar-points/b1/present-perfect-simple-past-simple/"]]
},
{ id: "b1-conditional", title: "If I practise, I will improve", uk: "Перший умовний", gram: "first conditional",
text: { title: "My music plan", paras: [
["If I practise every day, my voice will get stronger.", "Якщо я практикуватимуся щодня, мій голос стане сильнішим."],
["If I finish the song this month, I will send it to a music competition.", "Якщо закінчу пісню цього місяця, надішлю її на конкурс."],
["If it rains on Saturday, we won't go to the mountains.", "Якщо в суботу буде дощ, ми не поїдемо в гори."],
["What will you do if you win?", "Що ти робитимеш, якщо переможеш?"]
]},
vocab: ["if|якщо","unless|якщо не","improve|покращувати","voice|голос","win|перемагати","lose|програвати","get stronger|ставати сильнішим","chance|шанс","probably|ймовірно"],
grammar: [["Форма", "If + present simple, will + дієслово: If I study, I will pass. (після if — без will!)"], ["unless", "= if not: Unless you hurry, you will be late."]],
ex: [{ t: "gap", q: "Постав дієслова.", items: ["If I {study} hard, I {will pass} the exam. (study, pass)", "If it {rains}, we {won't go} out. (rain, not go)", "She {will be} happy if you {call} her. (be, call)"] }],
test: [["If you ___ late, I will wait.", ["will be","are","be"], 1], ["unless =", ["якщо не","поки","хоча"], 0]],
links: [["Test-English: first conditional", "https://test-english.com/grammar-points/b1/first-conditional/"]]
},
{ id: "b1-usedto", title: "When I was a child", uk: "Колись було · used to", gram: "used to",
text: { title: "Village childhood", paras: [
["When I was a child, I used to live in a small village.", "Коли я була дитиною, я жила в маленькому селі."],
["I used to sing at every school celebration.", "Я співала на кожному шкільному святі."],
["We didn't use to have the Internet, so we played outside all day.", "У нас не було інтернету, тому ми цілий день гралися надворі."],
["Did you use to have a pet? — Yes, we had a dog, chickens and ducks.", "У тебе був домашній улюбленець? — Так, у нас був пес, кури й качки."]
]},
vocab: ["used to|колись (звичка в минулому)","childhood|дитинство","grow up|рости","celebration|свято","outside|надворі","memories|спогади","these days|нині"],
grammar: [["Форма", "used to + V: I used to sing. · didn't use to · Did you use to...?"], ["Значення", "звичка або стан у минулому, якого вже немає."]],
ex: [{ t: "choice", q: "Обери.", items: [["I ___ play the piano, but I stopped.", ["use to","used to","using to"], 1], ["Did you ___ live here?", ["used to","use to","uses to"], 1]] }],
test: [["childhood =", ["дитинство","дитсадок","дорослість"], 0], ["We didn't ___ to have a car.", ["used","use","using"], 1]],
links: [["Test-English: used to", "https://test-english.com/grammar-points/b1/used-to/"]]
}
]}
],
/* Personal notes from the Note panel on the board, sorted by date */
notebook: [
["Note: health", ["I have got a headache|у мене болить голова","stomach ache|біль у животі","toothache|зубний біль","My finger hurts|у мене болить палець","important|важливий","would you rather|що б ти обрав","choose|вибирати","choice|вибір"]],
["13.06", ["hot|жарко","warm|тепло","cold|холодно","famous|відомий","place|місце","bridge|міст","castle|замок","advise (verb)|радити","advice (noun)|порада","a lot of / lots of|багато","coat|куртка","try|спробувати","take|брати","send|надіслати","wear|вдягати","hardly ever|майже ніколи","vacation|відпустка","put|покласти","What else?|Що ще?","public transport|громадський транспорт"]],
["09.07.2025", ["neighbours|сусіди","argue|сваритися","tasty / yummy|смачний","healthy|здоровий","sour|кислий","fried|смажений","boiled|варений","baked|запечений","seafood|морепродукти","berry|ягода","refreshing|освіжаючий","salmon|лосось","cut|різати","peel|чистити","sweet|солодкий","vegetables|овочі","it depends|залежить","leisure|дозвілля","agree|погоджуватися","pounds|фунти"]],
["11.07.2025", ["almost|майже","turkey|індичка","bakery|випічка","dish|страва","prefer|надавати перевагу","flip|перевертати","scrambled eggs|скрембл","pinch of salt|дрібка солі","melt|танути","skilled|вправний","reed pipe|сопілка","high|високий","tall|високий (про людину)","grass|трава","seaweed|водорості","deep|глибокий","desert|пустеля","dessert|десерт","wide|широкий","waterfall|водоспад","at least|принаймні","spell it|назви по буквах","all the time|постійно","novel|роман","without|без","stamina|витривалість","cope with|справлятися з","versatile|різносторонній","simple|простий","beat myself up|корити себе"]]
],
/* Common words for tap-to-translate inside texts */
glossary: "a|артикль (один)|the|означений артикль|and|і|or|або|but|але|so|тому|because|бо|then|потім|first|спочатку|next|далі|finally|нарешті|after|після|before|перед|with|з|without|без|in|в|on|на|at|біля, о|to|до|from|з, від|of|(родовий відмінок)|for|для|about|про|near|біля|very|дуже|too|теж, надто|also|також|really|справді|only|лише|many|багато|much|багато|some|трохи, деякі|any|будь-який|all|всі|every|кожен|other|інший|new|новий|old|старий|good|добрий|great|чудовий|nice|гарний|beautiful|гарний|small|маленький|big|великий|little|маленький|long|довгий|short|короткий|happy|щасливий|quiet|тихий|easy|легкий|quick|швидкий|fresh|свіжий|delicious|смачний|favourite|улюблений|lovely|чудовий|perfect|ідеальний|amazing|неймовірний|kind|добрий|friendly|привітний|useful|корисний|heavy|важкий|hungry|голодний|tired|втомлений|busy|зайнятий|i|я|you|ти, ви|he|він|she|вона|it|воно|we|ми|they|вони|me|мене|him|його|her|її|us|нас|them|їх|my|мій|your|твій|his|його|our|наш|their|їхній|this|цей|that|той|these|ці|those|ті|here|тут|there|там|what|що|where|де|when|коли|who|хто|why|чому|how|як|which|який|yes|так|no|ні|not|не|is|є|are|є|am|є|was|був|were|були|do|робити|does|робить|did|зробив|have|мати|has|має|had|мав|go|йти|come|приходити|see|бачити|look|дивитися|want|хотіти|need|потребувати|like|подобатися|love|любити|know|знати|think|думати|say|казати|tell|розповідати|ask|питати|help|допомагати|make|робити|get|отримувати|give|давати|find|знаходити|use|використовувати|work|працювати|live|жити|eat|їсти|drink|пити|cook|готувати|read|читати|write|писати|play|грати|walk|гуляти|run|бігти|sleep|спати|buy|купувати|pay|платити|start|починати|finish|закінчувати|stop|зупинятися|stay|залишатися|visit|відвідувати|travel|подорожувати|meet|зустрічати|talk|говорити|listen|слухати|watch|дивитися|learn|вчитися|study|вчитися|show|показувати|explain|пояснювати|pick|вибирати|thank|дякувати|day|день|week|тиждень|month|місяць|year|рік|morning|ранок|evening|вечір|night|ніч|today|сьогодні|tomorrow|завтра|time|час|people|люди|person|людина|friend|друг|friends|друзі|family|сім'я|man|чоловік|woman|жінка|kids|діти|baby|немовля|home|дім|house|будинок|room|кімната|school|школа|city|місто|town|містечко|shop|магазин|place|місце|park|парк|street|вулиця|way|шлях|food|їжа|water|вода|coffee|кава|tea|чай|book|книжка|picture|картина|photo|фото|song|пісня|songs|пісні|music|музика|picture|картина|life|життя|thing|річ|things|речі|minutes|хвилини|o'clock|година (рівно)|together|разом|again|знову|early|рано|usually|зазвичай|sometimes|інколи|always|завжди|never|ніколи|often|часто|now|зараз|later|пізніше|soon|скоро|still|все ще|almost|майже"
};
