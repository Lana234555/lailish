/* stories-c.js — long story texts (little tales) C1–C2, original, written for Lana. Added to READ_TEXTS with story:true. */
(() => {
  const TF = ["True", "False"], TFN = ["True", "False", "Not given"];
  const S = [
  /* ---------------- C1 stories ---------------- */
  { id: "s-c1-translator", lvl: "C1", emo: "🗣️", title: "The translator of silences", text:
`Ruth Adeyemi had translated novels from four languages for over twenty years, and she had long ago accepted that the job was mostly invisible. When a translation was good, readers praised the author; when it was clumsy, they blamed the translator. She had made peace with that. What she had not expected, at fifty-one, was to be asked to translate something that had no words at all.

The request came from a hospice. One of its patients, an elderly man named Józef, had suffered a stroke that had left him unable to speak or write. He could still move his eyes and, with enormous effort, two fingers of his left hand. His daughter had flown in from abroad and was desperate to talk to him, but she had left Poland as a child, and her Polish had faded into fragments. The staff had tried letter boards and apps. Józef had grown frustrated and then withdrawn.

"We don't need a dictionary," the head nurse told Ruth. "We need someone who knows how meaning survives when most of a language is missing."

Ruth almost refused. She did not speak Polish particularly well; it was the weakest of her languages. But she went, out of curiosity more than confidence.

What she discovered over the following weeks was that translation had never really been about words. It was about attention: noticing which things a person returned to, which they avoided, what a pause meant in one context and what it meant in another. She learned that two quick taps of Józef's fingers usually meant impatience, that a long blink could mean either agreement or exhaustion, and that the difference lay in what had been said just before. She learned that he looked at the window whenever his late wife was mentioned.

Slowly, a vocabulary emerged — not Polish, not English, but something particular to the three of them. The daughter, Anna, began to sit closer. Ruth started to say less, intervening only when a misunderstanding threatened to harden into hurt.

Near the end, Anna asked her father the question she had apparently been carrying for thirty years: whether he had been angry when she left. Ruth held her breath. Józef looked at the window for a long time. Then he looked at his daughter and tapped, very slowly, three times — a signal they had agreed meant "more than words can say". Anna took his hand. Nobody needed a translator for what followed.

Ruth went back to her novels afterwards, but she translated differently. She stopped asking only what a sentence said and began asking what it was trying, and failing, to say. Her editor noticed the change immediately and couldn't explain it. Ruth didn't try to.`,
  q: [
    ["main", "Про що історія?", ["Перекладачка навчилася «перекладати» без слів і допомогла батькові й доньці порозумітися", "Як вивчити польську мову", "Лікарня шукає нового медбрата"], 0, "Рут створила спільну «мову» жестів і пауз для Юзефа і його доньки."],
    ["detail", "Why couldn't Józef speak?", ["He was too tired", "He had suffered a stroke", "He only spoke Polish"], 1, "«had suffered a stroke that had left him unable to speak or write»."],
    ["tf", "Polish was Ruth's strongest language.", TF, 1, "«it was the weakest of her languages»."],
    ["detail", "What did three slow taps mean?", ["yes", "I'm tired", "more than words can say"], 2, "«a signal they had agreed meant "+"\"more than words can say\""+"»."],
    ["mean", "«before a misunderstanding threatened to harden into hurt» — тобто непорозуміння могло…", ["перетворитися на справжню образу", "швидко забутися", "стати смішним"], 0, "Harden into hurt — «затвердіти», перетворитися на біль чи образу."],
    ["why", "Чому редактор помітив зміну в перекладах Рут?", ["Вона почала перекладати швидше", "Вона почала шукати те, що речення намагається, але не може сказати", "Вона змінила мову перекладу"], 1, "«She stopped asking only what a sentence said and began asking what it was trying, and failing, to say»."]
  ] },
  { id: "s-c1-garden", lvl: "C1", emo: "🌿", title: "The rooftop garden", text:
`The building on Kestrel Road was the sort that architects call "brutalist" and residents call something less polite: eleven storeys of stained concrete, lifts that broke every other week, and a flat roof that had been locked for as long as anyone could remember. Nobody had a reason to go up there, until Mrs Hu decided to grow tomatoes.

She was seventy-four, had moved from a village in southern China to be near her grandchildren, and found the flat suffocating. In her village, she said, everybody grew something, even if it was only a pot of chillies on a windowsill. Here, the windowsills were too narrow and too dark. She asked the building manager for the key to the roof. He refused, citing insurance. She asked again, every Monday, for four months. Eventually, partly out of admiration and partly out of exhaustion, he gave in.

Her first season was a modest success: a dozen tomato plants in recycled paint buckets, some spring onions and a row of marigolds she claimed kept insects away. Neighbours who caught sight of her in the lift carrying watering cans began to ask questions. A retired engineer on the sixth floor, who had barely spoken to anyone since his wife's death, offered to design a rainwater collection system. Two teenagers, initially there to smoke where nobody could see them, ended up building raised beds out of pallets. A young mother who worked nights brought her baby up in the early mornings and weeded while it slept.

Within three years, the roof had become something nobody had planned. There were vegetable beds, a small fruit tree in an enormous pot, a table made from an old door, and a noticeboard on which people swapped seeds, recipes and, increasingly, favours: someone needs a lift to the hospital, someone can help with homework, someone's washing machine is free on Thursdays.

The council, which had been planning to sell the building to developers, sent an inspector. He arrived prepared to write a critical report about unauthorised structures. He left with a bag of courgettes and a rather different recommendation. His report noted, with bureaucratic understatement, that "the rooftop appears to provide significant social value not currently captured by the building's valuation".

Mrs Hu died at eighty-one. The residents held her memorial on the roof, among the tomatoes, which was where she had asked for her ashes to be scattered. Insurance, as the building manager pointed out with a slight smile, had not been consulted.`,
  q: [
    ["main", "Про що історія?", ["Город на даху сірого будинку об'єднав сусідів у спільноту", "Як вирощувати помідори в місті", "Міська рада продає будинок"], 0, "Ініціатива пані Ху перетворила дах на місце взаємодопомоги."],
    ["detail", "How long did Mrs Hu keep asking for the key?", ["four weeks", "four months", "four years"], 1, "«every Monday, for four months»."],
    ["tf", "The two teenagers first came to the roof to garden.", TF, 1, "«initially there to smoke where nobody could see them»."],
    ["detail", "What did the inspector take home?", ["a bag of courgettes", "some tomatoes", "a seed packet"], 0, "«He left with a bag of courgettes»."],
    ["mean", "«with bureaucratic understatement» означає, що звіт…", ["стримано применшував, наскільки це важливо", "був дуже емоційним", "був написаний з помилками"], 0, "Understatement = применшення. Сухою мовою чиновника сказано про щось дуже цінне."],
    ["why", "Чому менеджер зрештою віддав ключ?", ["Цього вимагав закон", "Частково з поваги, частково від утоми", "Йому заплатили"], 1, "«partly out of admiration and partly out of exhaustion, he gave in»."]
  ] },
  { id: "s-c1-forger", lvl: "C1", emo: "🖼️", title: "The honest forger", text:
`For thirty years, Leopold Strand painted masterpieces that were not his. He could reproduce the brushwork of a Dutch master so precisely that experts with microscopes and X-rays found nothing suspicious, and his copies hung — he suspected, though he could never be certain — in at least two national galleries. He had been paid handsomely by a series of polite men in expensive coats, and he had never asked what happened to the paintings afterwards.

He told himself that he was not really a criminal. He never sold anything himself; he merely painted. If collectors were foolish enough to pay millions for a name rather than for beauty, that was their problem. Besides, he argued, if nobody could tell the difference, perhaps there was no difference.

What finally undid him was not the police but a nine-year-old girl.

Leopold, now in his sixties and quietly retired, had agreed to give a free painting workshop at a local school. He set up a still life — a jug, two lemons, a piece of blue cloth — and asked the children to paint it. Most of them produced cheerful, lopsided versions. One girl, however, painted the lemons as two small suns and the jug as a sleeping animal curled around them.

"That's not what it looks like," another child objected.

"It's what it looks like to me," she replied, without any defensiveness.

Leopold found he could not stop thinking about it. In thirty years, he realised, he had never once painted what anything looked like to him. He had become extraordinarily skilled at seeing through other people's eyes and had entirely neglected his own. He went home, set up the same jug and lemons, and tried to paint them his way. The result was technically flawless and utterly empty. He tried again the next day, and the next.

It took him two years to produce a painting he considered honest: a small, awkward picture of his own kitchen window at dawn, with a crack in the glass that he chose not to hide. It was, by any professional standard, worse than his forgeries.

He then did something that astonished everyone who knew him. He wrote a detailed letter to the authorities listing every painting he had faked, every buyer he could remember and every gallery where he suspected his work might be hanging. The scandal lasted months. He received a suspended sentence on account of his age and cooperation.

The small painting of the kitchen window was exhibited, eventually, in a modest gallery under his own name. It did not sell. Leopold, by all accounts, was delighted.`,
  q: [
    ["main", "Головна думка історії?", ["Справжнє мистецтво — це власний погляд, а не бездоганна копія", "Фальшивки неможливо виявити", "Діти погано малюють"], 0, "Дівчинка показала Леопольду цінність «what it looks like to me», і він уперше намалював щось своє."],
    ["detail", "What did the girl paint the lemons as?", ["two small suns", "two balls", "two birds"], 0, "«painted the lemons as two small suns»."],
    ["tf", "Leopold sold his forgeries himself.", TF, 1, "«He never sold anything himself; he merely painted»."],
    ["detail", "How long did it take him to make an honest painting?", ["two weeks", "two months", "two years"], 2, "«It took him two years»."],
    ["mean", "«What finally undid him» означає…", ["Що його зрештою «зламало» / змінило", "Що його врятувало", "Що він розв'язав"], 0, "Undo someone = зруйнувати, підкосити; тут — змусити змінитися."],
    ["why", "Чому Леопольд був радий, що картина не продалася?", ["Він хотів її залишити собі", "Вона цінна не ціною, а чесністю, і це головне для нього", "Він не любив гроші"], 1, "Для нього нарешті важила чесність власної роботи, а не ринок."]
  ] },
  { id: "s-c1-elevator", lvl: "C1", emo: "🛗", title: "Seven floors of strangers", text:
`At 8:42 on a Tuesday morning, the lift in a glass office tower stopped between the seventh and eighth floors and refused to move. There were six people inside: a lawyer late for a hearing, a cleaner finishing her night shift, a teenage intern on his first day, a delivery cyclist with a bag of cold coffees, a software architect who was mentally rehearsing a presentation, and an elderly man who seemed to have no particular reason to be in the building at all.

The emergency button connected them to a bored voice that promised an engineer "within the hour". The lawyer began composing furious emails that wouldn't send. The architect sat down on the floor and opened his laptop. The intern quietly panicked.

For the first twenty minutes, they behaved as people in cities usually do: they avoided eye contact, consulted phones without signal and pretended the others did not exist. It was the elderly man who broke the silence. "Well," he said cheerfully, "since we're stuck, we might as well find out who we're stuck with."

What followed was, in retrospect, the most interesting meeting any of them attended that year. The cleaner, it turned out, had been a chemistry teacher in Venezuela. The cyclist was saving for a degree in architecture and had strong opinions about the building they were trapped in, most of them unflattering. The architect, initially defensive, ended up conceding several points and sketching alternatives on the back of a coffee receipt. The intern admitted he had no idea what the company did; the lawyer, softening, explained it to him in three sentences that were clearer than anything on its website.

The coffees were distributed. The cleaner taught everyone a card game using a deck the elderly man happened to have in his pocket. At one point, all six of them were laughing so loudly that the engineer, arriving at last, assumed he had been called out to the wrong lift.

When the doors opened at 10:17, they stepped out blinking, slightly embarrassed, as if they had been caught doing something intimate. They exchanged numbers, promising to meet for lunch. Most such promises are never kept. This one, unusually, was.

Nobody ever found out why the elderly man had been in the building. When the others asked, at the first of their monthly lunches, he only smiled. "I come here once a week," he said, "and I take the lift. Sooner or later, it always stops."`,
  q: [
    ["main", "Про що історія?", ["Застряглий ліфт перетворив незнайомців на друзів", "Як ремонтувати ліфти", "Юрист запізнюється на суд"], 0, "За півтори години в ліфті шестеро людей познайомились і почали щомісяця обідати разом."],
    ["detail", "What had the cleaner been in Venezuela?", ["a lawyer", "a chemistry teacher", "an architect"], 1, "«had been a chemistry teacher in Venezuela»."],
    ["tf", "The cyclist liked the building's design.", TF, 1, "Його думки про будівлю були «most of them unflattering»."],
    ["detail", "When did the doors open?", ["at 8:42", "at 9:30", "at 10:17"], 2, "«When the doors opened at 10:17…»"],
    ["mean", "«conceding several points» означає, що архітектор…", ["визнав, що в чомусь співрозмовник має рацію", "виграв суперечку", "намалював кілька крапок"], 0, "Concede a point = визнати слушність аргументу."],
    ["why", "Що мав на увазі старий чоловік фразою «Sooner or later, it always stops»?", ["Що ліфт погано зроблений", "Він приходить заради таких зустрічей і людей", "Що він інженер"], 1, "Натяк: він навмисно їздить ліфтом, бо зупинка дає людям шанс познайомитися."]
  ] },
  { id: "s-c1-fairy", lvl: "C1", emo: "🧚", title: "The fairy godmother's resignation", text:
`After four hundred and twelve years of service, the fairy godmother of the eastern provinces handed in her resignation. The letter was brief and, by the standards of her profession, remarkably blunt. "I have turned pumpkins into carriages, mice into horses and rags into silk more times than I can count," she wrote. "I no longer believe that any of it helped."

The Council of Enchantment was alarmed. Godmothers did not resign; they faded gently into folklore. A senior wizard was dispatched to change her mind.

He found her in a small cottage, surrounded by files. "Look at these," she said, before he could speak. Each folder contained the later life of someone she had helped. The girl who had gone to the ball in a glass-slippered transformation had married a prince who, it turned out, was spectacularly dull, and she had spent forty years in a palace being bored to tears. A poor miller's son, gifted a talking cat and a fortune, had grown up so convinced of his own cleverness that he had bankrupted three kingdoms. "I gave them shortcuts," she said. "Every single one of them skipped the part where they learned how to live."

The wizard pointed out, reasonably, that some of her clients had been in genuinely desperate situations. Was she suggesting that a girl locked in a kitchen by a cruel stepmother should simply have been left there?

"No," she said. "I'm suggesting that she needed a locksmith, a lawyer and a friend, not a dress."

She did not, in the end, withdraw her resignation. Instead, she proposed a reform. The Council, after several years of heated debate, adopted a modified version of it. Modern godmothers still appear at moments of crisis, but their gifts are deliberately unspectacular: a conversation with the right person, a library card, an unexpected skill, the courage to say no. Magic, under the new rules, can open a door but is no longer permitted to carry anyone through it.

Productivity, by the Council's own measures, has fallen sharply. There are far fewer royal weddings. But the follow-up files, which the former godmother insisted should be kept for every case, make for very different reading. They are mostly about ordinary people who built quiet, sturdy lives, and they contain, she noted with some satisfaction, almost no glass slippers at all.`,
  q: [
    ["main", "Головна думка казки?", ["Справжня допомога — дати людині змогу рости, а не чарівний короткий шлях", "Феї більше не існують", "Принци завжди нудні"], 0, "Хрещена побачила, що «shortcuts» позбавили людей уміння жити, і змінила правила."],
    ["detail", "How long had she worked as a fairy godmother?", ["forty-one years", "two hundred years", "four hundred and twelve years"], 2, "«After four hundred and twelve years of service…»"],
    ["tf", "She agreed to withdraw her resignation.", TF, 1, "«She did not, in the end, withdraw her resignation»."],
    ["detail", "What did she say the girl in the kitchen really needed?", ["a dress and shoes", "a locksmith, a lawyer and a friend", "a prince"], 1, "«she needed a locksmith, a lawyer and a friend, not a dress»."],
    ["mean", "«Magic can open a door but is no longer permitted to carry anyone through it» означає…", ["Магія дає шанс, але крок людина робить сама", "Магія ламає двері", "Двері тепер зачинені"], 0, "Магія створює можливість, а пройти через неї людина має своїми силами."],
    ["why", "Чому «productivity» Ради впала?", ["Феї стали лінивими", "Подарунки стали скромними і королівських весіль поменшало", "Не вистачає гарбузів"], 1, "«their gifts are deliberately unspectacular… There are far fewer royal weddings»."]
  ] },
  { id: "s-c1-startup", lvl: "C1", emo: "🚀", title: "The start-up that refused to grow", text:
`When Priya and Tomás launched their small web studio, they made a promise that their friends considered either naive or quietly radical: they would never employ more than eight people. Both had spent their twenties in fast-growing tech companies, and both had watched the same thing happen. A team of passionate people would build something good, investors would arrive, the company would triple in size, and within two years the original builders would be managing spreadsheets, attending meetings about meetings, and wondering where the joy had gone.

So they designed their studio around a limit. Eight people, one office with a long wooden table, no external investment. They would take on only projects they found genuinely interesting, and they would turn down everything else, however profitable.

The first years were precarious. Clients were puzzled when told the studio couldn't take their project for another five months. Some went elsewhere. But a reputation began to build, slowly at first and then quite quickly: the studio was small, opinionated and unusually good. Its websites for independent bookshops, a music festival and an online archive of folk songs won awards that larger agencies had spent fortunes chasing.

Then came the offer. A global consultancy wanted to acquire them for a sum that would have made all eight employees comfortable for life. The consultancy promised to keep the studio's name, its culture, its long wooden table. Priya and Tomás had seen such promises before. They put it to a vote.

The discussion lasted two days. The youngest developer, who had student debts, argued passionately for accepting. A designer who had joined from one of the very companies the founders had fled argued just as passionately against. In the end, the vote was six to two against selling, and — this was the part that surprised everyone — the two who had voted in favour stayed.

Five years later, the consultancy that made the offer has been restructured twice. The studio is still eight people. Its founders earn considerably less than their former colleagues in big tech, a fact they mention without bitterness. They have, however, introduced a four-day week, and every summer they close for a month.

When journalists ask about their growth strategy, Tomás has a standard answer that he enjoys more each time. "We grow," he says. "Just not in size. We grow in what we're able to say no to."`,
  q: [
    ["main", "Про що історія?", ["Невелика студія свідомо відмовилась рости заради якості й радості від роботи", "Як залучити інвесторів", "Студію продали великій компанії"], 0, "Засновники обмежили команду вісьмома людьми і навіть відмовилися від продажу."],
    ["detail", "What was the maximum number of employees?", ["six", "eight", "twelve"], 1, "«they would never employ more than eight people»."],
    ["tf", "The team voted to sell the studio.", TF, 1, "«the vote was six to two against selling»."],
    ["detail", "What did the studio introduce?", ["a four-day week", "free lunches", "remote work only"], 0, "«They have, however, introduced a four-day week»."],
    ["mean", "«The first years were precarious» означає, що перші роки були…", ["нестабільними, ризикованими", "дуже прибутковими", "нудними"], 0, "Precarious = хиткий, ненадійний."],
    ["why", "Що мав на увазі Томас: «We grow in what we're able to say no to»?", ["Вони стають сильнішими, бо можуть дозволити собі відмовляти", "Вони наймають нових людей", "Вони купують інші компанії"], 0, "Ріст для них — це свобода обирати проєкти, а не розмір компанії."]
  ] },
  { id: "s-c1-mirror", lvl: "C1", emo: "🪞", title: "The mirror that told the truth", text:
`In a village known for its glassmakers, there was a mirror that did not reflect faces. Instead, it showed people as they were seen by whoever loved them most. It had been made, the story went, by a glassmaker who had lost his sight and wanted his daughter to know how beautiful she had always looked to him.

The mirror was kept in the village hall, and on the first day of each year people queued to look into it. The results were rarely what they expected. A baker, famously vain about his moustache, discovered that his wife hardly noticed it; what she saw was the way his hands moved when he kneaded dough. A woman who had spent years hating her crooked teeth found that her son saw only the gap between them, through which she whistled to call him home.

Not everybody liked it. Some saw nothing at all — a pale, misty surface — and this was understood, though never said aloud, to mean that nobody living loved them enough to hold an image of them. These people tended to leave the village quietly within a year, or to stop coming to the hall.

One winter, a new schoolteacher arrived. She was intelligent, sharp-tongued and, by her own admission, difficult. When the first day of the year came, the whole village watched with uncomfortable curiosity as she stood in front of the mirror. The surface remained grey.

There was an awkward silence. Then the schoolteacher, rather than leaving, sat down on a bench and stayed. She came back the next day, and the next, and simply looked at the empty glass. "I'm curious," she said to anyone who asked. "I'd like to see what changes it."

Nothing changed for months. In the meantime, almost despite herself, she taught. She was strict and impatient, but she stayed late with the slow readers and fought the council for new books. She argued with everybody and, gradually, people started to argue back, which in that village was a form of affection.

On the first day of the following year, she stood in front of the mirror again. The village held its breath. Slowly, a faint image formed: a woman with a red pen behind her ear, frowning slightly, surrounded by the blurred shapes of thirty children. It was not flattering. It was, everyone agreed, exactly her.

The schoolteacher looked at it for a long time. "Thirty," she said finally, with a small, astonished laugh. "That's rather a lot of people to disappoint." And she went back to work.`,
  q: [
    ["main", "Про що казка?", ["Про дзеркало, що показує людину очима того, хто її любить, і про вчительку, яку полюбили діти", "Про склодувів та їхню роботу", "Про марнославного пекаря"], 0, "Через рік роботи вчительку «побачили» тридцять дітей."],
    ["detail", "Who made the mirror?", ["a blind glassmaker", "the schoolteacher", "the baker's wife"], 0, "«a glassmaker who had lost his sight»."],
    ["tf", "The baker's wife loved his moustache most.", TF, 1, "«his wife hardly noticed it; what she saw was the way his hands moved»."],
    ["detail", "What did the mirror show first for the teacher?", ["her face", "a grey surface", "thirty children"], 1, "«The surface remained grey»."],
    ["mean", "«which in that village was a form of affection» означає, що суперечки там були…", ["проявом прихильності", "ознакою ворожнечі", "забороненими"], 0, "Affection = прихильність, любов. Сперечатися з людиною там означало її прийняти."],
    ["why", "Чому вчителька не пішла, коли дзеркало було сірим?", ["Їй не було куди йти", "Їй було цікаво, що це змінить", "Мер заборонив"], 1, "«I'm curious… I'd like to see what changes it»."]
  ] },

  /* ---------------- C2 stories ---------------- */
  { id: "s-c2-archive", lvl: "C2", emo: "🗄️", title: "The archive of unfinished things", text:
`My aunt Vera worked for forty years at an institution so obscure that most of her colleagues at dinner parties assumed she was joking: the National Archive of Unfinished Works. Its remit, set out in a charmingly verbose founding charter of 1907, was to preserve "such literary, musical, artistic and scientific endeavours as their makers were, by death, discouragement or distraction, prevented from completing".

The building, a damp neo-Gothic pile on the edge of the city, housed some eleven million items: symphonies that broke off mid-bar, novels abandoned after chapter three, the first half of a bridge design, a cookbook whose author had apparently lost interest somewhere between soups and sauces. There were also, Vera told me, a remarkable number of love letters that ended with "I have to tell you something —" and nothing more.

As a child I found the place both enchanting and faintly depressing. All that effort, I thought, and nothing to show for it. Vera disagreed, though it took me years to understand her objection. "You're assuming," she said once, "that the point of making something is to finish it."

Her particular expertise was in what the archive called "continuations". Every year, a handful of researchers, composers and writers applied for permission to complete one of the works in the collection. Vera's job was to decide who should be allowed, and she was notoriously stingy. Of the hundreds of applications she reviewed, she approved perhaps three a year.

I once asked her what she was looking for. She took a long time to answer. Most applicants, she said, wanted to complete a work the way its maker would have done — to impersonate a dead composer convincingly enough that nobody could see the join. She almost always refused them. The ones she approved were different: they wanted to continue the work as a conversation, openly marking where the original ended and their contribution began, and treating the gap itself as part of the piece.

"An unfinished thing," she said, "is not a failure. It's a question left lying around for someone else to pick up. The worst thing you can do is pretend it was never asked."

When Vera died, she left behind, characteristically, a half-written memoir. Its final sentence breaks off in the middle of a description of the archive's reading room in winter. Following the provisions of the 1907 charter, it was duly catalogued and shelved.

I have applied, every year since, for permission to continue it. The current director, who trained under her, has refused me each time, with a politeness I recognise as inherited. I've come to think that this, too, was part of her design. The application is the conversation. I hope she'd consider it, in her strict way, a reasonable continuation.`,
  q: [
    ["main", "Головна думка історії?", ["Незавершене — це запитання для наступних, а не поразка", "Архіви — нудні місця", "Мемуари треба дописувати до кінця"], 0, "Віра вважала незавершену роботу «a question left lying around for someone else to pick up»."],
    ["detail", "Approximately how many continuations did Vera approve each year?", ["three", "thirty", "three hundred"], 0, "«she approved perhaps three a year»."],
    ["tf", "Vera preferred applicants who imitated the original author perfectly.", TF, 1, "«She almost always refused them»."],
    ["detail", "What did many love letters in the archive end with?", ["Goodbye forever", "I have to tell you something —", "See you soon"], 1, "«ended with "+"\"I have to tell you something —\""+" and nothing more»."],
    ["mean", "«she was notoriously stingy» тут означає, що вона…", ["була відома тим, що дуже рідко давала дозвіл", "була жадібна до грошей", "погано працювала"], 0, "Stingy зазвичай «скупий»; тут — скупа на схвалення. Notoriously = відомо всім."],
    ["why", "Чому оповідач вважає відмови директора частиною задуму Віри?", ["Директор не любить оповідача", "Сама щорічна заявка стала «продовженням» розмови з Вірою", "Мемуари загубилися"], 1, "«The application is the conversation» — продовження відбувається через саму спробу."]
  ] },
  { id: "s-c2-cartographer", lvl: "C2", emo: "🌌", title: "A cartographer of the sky", text:
`It is a peculiarity of the city of Orrin that its night sky belongs, legally, to a single family. The arrangement dates back to a medieval dispute in which, according to surviving documents, a bankrupt duke settled a gambling debt by signing over "all that lies above the rooftops after sundown". Successive courts, more amused than persuaded, have upheld the deed for six centuries.

The family, the Ferrands, have generally exercised their ownership with a light touch. Their principal obligation, which they take extremely seriously, is to maintain the Celestial Register: a vast, hand-drawn atlas recording every star visible from Orrin, revised annually. The current custodian, Élodie Ferrand, inherited the task from her grandmother at twenty-three, having trained, somewhat to the family's dismay, not as an astronomer but as a typographer.

Her first years in the role coincided with a slow catastrophe. As the city expanded, light pollution began erasing the stars one by one. Each spring, Élodie's revisions involved fewer additions and more deletions. Constellations her grandmother had drawn with loving precision dissolved into an orange haze. By her tenth year, the Register recorded barely a fifth of the stars it had listed a century earlier.

It was, ironically, her typographer's instincts that suggested a remedy. Élodie had spent her career thinking about legibility — about how the surrounding space determines whether a letter can be read. A star, she reasoned, was no different: it disappeared not because it was dim but because its context had become too bright.

She began a campaign that the city's newspapers initially found eccentric and later, as it gathered momentum, found impossible to ignore. Invoking the medieval deed for the first time in its history, she asserted that the city's floodlit billboards, which shone directly upwards, constituted a trespass on her property. The case was absurd, and everyone, including her lawyers, knew it. But it forced the question into public debate, and once it was there, people discovered that they minded far more than they had realised.

The final judgment, delivered after three years, was a masterpiece of judicial evasion. It neither confirmed nor rejected the Ferrands' claim but recommended, "in the interests of civic harmony", that public lighting be shielded and dimmed after midnight. The council complied, more out of embarrassment than conviction.

The effects were gradual. The following spring, Élodie added eleven stars to the Register. The year after, forty. She records each one in the margins with the date of its return, in a typeface she designed herself, which she calls, without irony, "Restoration".`,
  q: [
    ["main", "Про що історія?", ["Хранителька небесного атласу домоглася зменшення світлового забруднення, і зорі повернулися", "Сімейний суд через борг", "Як стати астрономом"], 0, "Елоді використала стародавній документ, щоб змусити місто приглушити світло."],
    ["detail", "What had Élodie trained as?", ["an astronomer", "a typographer", "a lawyer"], 1, "«having trained… not as an astronomer but as a typographer»."],
    ["tf", "The court fully confirmed the family's ownership of the sky.", TF, 1, "Рішення «neither confirmed nor rejected the Ferrands' claim»."],
    ["detail", "How many stars were added in the second year after the change?", ["eleven", "forty", "a fifth"], 1, "«The year after, forty»."],
    ["mean", "«a masterpiece of judicial evasion» — це іронія про те, що суд…", ["майстерно уникнув прямої відповіді", "написав прекрасну поему", "посадив винних"], 0, "Evasion = ухиляння. Рішення не відповіло на головне питання, але дало практичну рекомендацію."],
    ["why", "Яка ідея типографа допомогла Елізі?", ["Зорі треба малювати більшими", "Знак читається залежно від простору навколо, тож зорі «зникають» через яскраве тло", "Шрифти мають бути темними"], 1, "«it disappeared not because it was dim but because its context had become too bright»."]
  ] },
  { id: "s-c2-chess", lvl: "C2", emo: "♟️", title: "The chess player who lost on purpose", text:
`For eleven consecutive years, Arkady Vlasenko played the same opponent in the park every Sunday morning, and for eleven years he lost. This would hardly be remarkable had Vlasenko not been, in his youth, a grandmaster of considerable reputation, while his opponent, a retired postman named Benedek, was by any objective standard a mediocre player who regularly left his queen unprotected.

The regulars who gathered around the stone tables had long since formed theories. Some believed Vlasenko had suffered a decline that he was too proud to acknowledge. Others suspected a wager, or a debt, or some private penance. A young club player, after watching a dozen games with mounting incredulity, accused him outright of throwing them. Vlasenko merely shrugged. "Chess," he said, "is not always about the board."

The truth emerged only after Benedek's death, through a letter Vlasenko wrote to the postman's daughter, which she later allowed to be published.

They had met, the letter explained, in the worst year of Vlasenko's life. His wife had died; he had withdrawn from competition; he had stopped, more or less, speaking to anyone. Benedek, delivering his post, had noticed the chess set gathering dust by the window and had challenged him, with the cheerful audacity of a man who had no idea who he was talking to. Vlasenko had beaten him in nine moves. Benedek had laughed, unoffended, and asked for a rematch the following Sunday.

It was during the third or fourth week that Vlasenko understood something about his opponent. Benedek did not care about winning, but he was visibly, touchingly delighted on the rare occasions he came close. He would come back, Vlasenko realised, whether he won or lost — but the prospect of an occasional victory was what made him bring a flask of coffee and stay for hours. And those hours had become the only part of Vlasenko's week in which he felt anything at all.

So he began, very carefully, to lose. Not obviously — Benedek would have been insulted — but through a series of subtle errors calibrated to be invisible to a player of his level. It was, he wrote, the most technically demanding chess he had ever played: to construct, every week, a defeat that looked like a hard-fought struggle, and to let his friend discover the winning combination himself.

"People assume I was being generous," the letter concluded. "I was not. I was being kept alive, and I paid for it in the only currency I had. I would make the same trade again, every Sunday, for as long as they let me."`,
  q: [
    ["main", "Про що історія?", ["Гросмейстер навмисно програвав другові, бо ці зустрічі тримали його при житті", "Як виграти в шахи за дев'ять ходів", "Листоноша став чемпіоном"], 0, "Лист пояснює: недільні партії були єдиним, що давало Аркадію відчуття життя."],
    ["detail", "What was Benedek's job before retiring?", ["a chess coach", "a postman", "a doctor"], 1, "«a retired postman named Benedek»."],
    ["tf", "Benedek knew from the start that Vlasenko was a grandmaster.", TF, 1, "«a man who had no idea who he was talking to»."],
    ["detail", "How many moves did the first game take?", ["nine", "eleven", "four"], 0, "«Vlasenko had beaten him in nine moves»."],
    ["mean", "«throwing them» (throwing games) означає…", ["навмисно програвати", "кидати фігури", "грати агресивно"], 0, "Throw a game = навмисно програти."],
    ["why", "Чому Аркадій каже, що це не була щедрість?", ["Він вигравав гроші", "Ці зустрічі рятували його самого, і програш був його «платою»", "Він не любив Бенедека"], 1, "«I was being kept alive, and I paid for it in the only currency I had»."]
  ] },
  { id: "s-c2-composer", lvl: "C2", emo: "🎼", title: "The composer of ordinary sounds", text:
`When the composer Hanne Lindqvist announced that her final work would consist entirely of sounds recorded in the flats of her apartment block, the reaction from the musical establishment ranged from polite bafflement to undisguised contempt. One critic, in a review of the announcement itself, described it as "the logical endpoint of a career spent mistaking novelty for profundity". Lindqvist, who was seventy-eight and had outlived most of her detractors, had it framed.

The project took her two years. With the permission of her neighbours — obtained, she later admitted, through a combination of charm, persistence and homemade cardamom buns — she placed small microphones in forty-one homes and recorded for a full week in each. She collected the clatter of breakfast dishes, a teenager practising the same four bars of a pop song with heroic incompetence, an elderly man talking to his cat in a language nobody else in the building spoke, the hiss of a radiator, an argument, a reconciliation, a newborn's first night home.

The finished work, titled simply Stairwell, lasts fifty-three minutes. Lindqvist did not add a single note of conventional music. Instead, she arranged the recordings with the meticulousness she had once applied to orchestral scores, layering, cutting and spacing them so that rhythms emerged from the most unpromising material: a dripping tap aligning, for a few miraculous seconds, with a child's footsteps on the stairs; the teenager's four bars echoed, in a different key, by a neighbour's kettle.

The premiere took place not in a concert hall but in the stairwell of the building itself, with the residents seated on the steps. Lindqvist had insisted on this. Several critics attended, with visible reluctance.

What happened, by most accounts, was difficult to describe. Residents heard themselves, and one another, transformed into something that was simultaneously familiar and strange. The man with the cat wept openly. The teenager, hearing her four bars elevated into the work's central motif, left halfway through in embarrassment and returned ten minutes later with her friends. The critic who had written the review Lindqvist framed sat motionless for several minutes after it ended and later wrote a long, rather confused apology which his editor, to everyone's disappointment, declined to publish.

Asked afterwards what she had been trying to prove, Lindqvist seemed puzzled by the question. "Nothing," she said. "I simply wanted to point out that music was already happening. Most of my career, I was adding to the noise. This time, I wanted to listen to it properly before I left."`,
  q: [
    ["main", "Головна думка історії?", ["Музика вже існує в повсякденних звуках, якщо уважно слухати", "Критики завжди мають рацію", "Підліткам не варто грати поп-музику"], 0, "«music was already happening» — Ліндквіст лише дала людям це почути."],
    ["detail", "How many homes did she record in?", ["fourteen", "forty-one", "fifty-three"], 1, "«placed small microphones in forty-one homes»."],
    ["tf", "Stairwell includes several conventional musical instruments played by an orchestra.", TF, 1, "«Lindqvist did not add a single note of conventional music»."],
    ["detail", "Where was the premiere?", ["in a concert hall", "in the building's stairwell", "on the radio"], 1, "«in the stairwell of the building itself»."],
    ["mean", "«with heroic incompetence» — це іронія про те, що підліток…", ["грав дуже погано, але з великим завзяттям", "грав, як професіонал", "ніколи не грав"], 0, "Incompetence = невміння; heroic додає іронії: старається відважно, але невдало."],
    ["why", "Чому Ліндквіст повісила рецензію в рамку?", ["Вона з нею погодилась", "З іронією і впевненістю, вона пережила багатьох критиків", "Це був подарунок"], 1, "Вона «had outlived most of her detractors» — рамка з різкою рецензією — її іронічна відповідь."]
  ] },
  { id: "s-c2-witness", lvl: "C2", emo: "⚖️", title: "The unreliable witness", text:
`The trial of the century, as the newspapers insisted on calling it, eventually turned on the testimony of a single witness: a seventy-year-old retired botanist named Ilse Marr, who had been sitting on a park bench on the evening in question and who, by her own account, had seen everything.

The prosecution's case depended on her. Her statement was precise, consistent and devastating to the defendant: she recalled the colour of his coat, the time on the church clock, the direction in which he ran. Under cross-examination by a defence barrister famous for reducing seasoned police officers to stammering confusion, she remained unshakeable.

Then, on the third day, the barrister changed tactics. Instead of attacking her account of the evening, he asked her about plants. What had been flowering in the park that week? She answered with obvious pleasure: the late magnolias, a cluster of cowslips by the pond, an unusually early lime tree whose scent she remembered particularly. He asked how she could be so certain. She explained that she had kept a botanical diary for fifty years and had consulted it while preparing her testimony.

The barrister then produced the park's official gardening records, which showed that the lime trees had not flowered until three weeks later and that the cowslips had been removed the previous autumn. Ilse Marr studied the documents for a long time. The court waited.

"I see," she said quietly. "Then I am mistaken about the flowers." She paused. "Which means, I suppose, that I may be mistaken about everything."

What made the moment extraordinary, observers agreed, was not the collapse of the testimony but the manner of it. There was no defensiveness, no attempt to rescue her credibility. She seemed, if anything, fascinated. Later, in an interview, she explained that she had spent her career studying how plants respond to their environment, and she had always assumed her own memory was more reliable than a plant's. "It appears," she said, "that I, too, simply grow towards what I expect to find."

The defendant was acquitted. Whether he was innocent remains, to this day, a matter of fierce disagreement. Ilse Marr, for her part, made one change to her life: at the top of every page of her botanical diary, she began writing, in small careful letters, a single phrase — "As I remember it" — which she said was the most honest scientific statement she had ever made.`,
  q: [
    ["main", "Про що історія?", ["Свідчення впевненої свідки розвалилося, і вона чесно визнала ненадійність пам'яті", "Як працює ботанічний сад", "Адвокат програв справу"], 0, "Помилка з квітами показала, що пам'ять може обманювати, і Ільзе прийняла це з цікавістю."],
    ["detail", "What was Ilse Marr's former profession?", ["a judge", "a botanist", "a police officer"], 1, "«a retired botanist named Ilse Marr»."],
    ["tf", "The lime trees were flowering on the evening in question.", TF, 1, "Записи показали: «had not flowered until three weeks later»."],
    ["detail", "What phrase did she start writing in her diary?", ["The truth only", "As I remember it", "I was there"], 1, "«a single phrase — "+"\"As I remember it\""+"»."],
    ["mean", "«she remained unshakeable» означає, що вона…", ["була непохитною, не збивалася", "тремтіла від страху", "мовчала"], 0, "Unshakeable = непохитний."],
    ["why", "Що означають її слова «I, too, simply grow towards what I expect to find»?", ["Вона хоче вирощувати рослини", "Як рослина тягнеться до світла, так пам'ять тягнеться до очікуваного", "Вона виросла в парку"], 1, "Порівняння з рослинами: пам'ять «росте» в бік того, що ми очікуємо побачити."]
  ] },
  { id: "s-c2-dictionary", lvl: "C2", emo: "📖", title: "The last speaker's dictionary", text:
`The village of Aunsk, high in a valley that appears on few maps, was home until recently to the last fluent speaker of a language called Tevir. Her name was Marta, she was ninety-four, and for the final three years of her life she spent every afternoon with a linguist from the capital, a meticulous, anxious young man named Pavel, who had been sent to compile a dictionary before it was too late.

Pavel arrived with recording equipment, a laptop and a carefully structured questionnaire of two thousand basic concepts. Marta, it quickly became clear, had no intention of cooperating with any of them. Asked for the Tevir word for "water", she wanted to know which water: the water of a spring in March, which had one name, or water that had stood in a bucket overnight, which had another, or the water you offered a stranger, which had a third and which could not be used for anything else. Asked for "mother", she launched into a forty-minute account of her own mother's quarrel with a neighbour over a goat, without which, she insisted, the word could not be understood.

For the first months, Pavel despaired. His questionnaire remained nine-tenths empty. His supervisor sent increasingly impatient emails. But gradually, almost against his will, he began to understand that Marta was not being difficult. She was teaching him that Tevir did not divide the world into the same pieces that his questionnaire assumed. It had no single word for "rain" but eleven for different kinds of silence. Its verbs changed depending on whether the speaker had witnessed an event, heard about it, or dreamt it. A language, he wrote in his notes, was not a list of labels for things that already existed; it was a particular way of deciding what counted as a thing.

He abandoned the questionnaire. Instead, he simply recorded their afternoons: Marta's stories, her complaints about the weather, her songs, her long and frequently scandalous digressions about people who had died sixty years earlier. When she grew too weak to talk for long, he read her the transcripts, and she corrected his pronunciation with undiminished severity.

Marta died in the spring. The dictionary Pavel eventually published bears little resemblance to what his institute had commissioned. It is organised not alphabetically but by situation — "words for arriving", "words for the time just before snow", "words one may not say to a widow" — and each entry is followed by the story Marta told to explain it.

Critics in his field were divided. Some called it an unscholarly mess. Others called it the first dictionary they had ever read from cover to cover. Pavel, who now speaks Tevir haltingly to no one, has stopped trying to decide which of them is right.`,
  q: [
    ["main", "Головна думка історії?", ["Мова — це особливий спосіб бачити світ, а не просто список слів", "Словники мають бути за алфавітом", "Лінгвісти не люблять старих людей"], 0, "Павло зрозумів: «a language… was a particular way of deciding what counted as a thing»."],
    ["detail", "How old was Marta?", ["seventy-four", "eighty-four", "ninety-four"], 2, "«she was ninety-four»."],
    ["tf", "Tevir has a single word for 'rain'.", TF, 1, "«It had no single word for "+"\"rain\""+" but eleven for different kinds of silence»."],
    ["detail", "How is Pavel's dictionary organised?", ["alphabetically", "by situation", "by the length of words"], 1, "«organised not alphabetically but by situation»."],
    ["mean", "«with undiminished severity» означає, що Марта виправляла його…", ["так само суворо, як і раніше", "м'якше, ніж раніше", "жартома"], 0, "Undiminished = незменшений; severity = суворість."],
    ["why", "Чому Павло спершу був у відчаї?", ["Він загубив записи", "Марта відповідала історіями, і анкета залишалася майже порожньою", "Йому не платили"], 1, "«His questionnaire remained nine-tenths empty»."]
  ] },
  { id: "s-c2-bridge", lvl: "C2", emo: "🌉", title: "The bridge that was never built", text:
`Every city has its unbuilt monuments: the cathedral abandoned when the money ran out, the tower that a war interrupted, the opera house that existed only as a model in a mayor's office. Varenna's was a bridge. It was designed in 1911 by an engineer named Tomasz Weil, approved by the council in 1912, and cancelled in 1914, when the steel ordered for it was requisitioned for armaments. Its drawings were filed away. The river it was meant to cross remained, for over a century, crossed by a slow and grumbling ferry.

What makes the bridge remarkable is not that it was never built but that the city never quite stopped believing in it. Children in Varenna grew up with a phrase that outsiders find baffling: "We'll meet on the bridge," meaning, roughly, "some day, when things are better." Lovers who could not marry used it; so did families divided by the river, and later by politics. A local poet wrote a celebrated cycle of sonnets set entirely on the bridge, describing its lamps, its stone benches, the way its central arch caught the evening light — details he had invented, since no one had seen anything but a few faded blueprints.

In 2019, a young architect named Dalia Wren, Weil's great-great-granddaughter, unearthed the original drawings and proposed, half seriously, that the city finally build it. The idea was immediately popular and almost immediately controversial. Engineers pointed out that Weil's design did not meet modern safety standards. Historians argued that any reconstruction would be a forgery of something that had never existed. And the poet's devoted readers objected most passionately of all: the real bridge, they feared, would inevitably disappoint the imagined one.

Wren spent four years mediating between these factions, and the bridge that was eventually built is a peculiar hybrid. Its structure is entirely modern. But its lamps, benches and the curve of its central arch follow not Weil's drawings but the poet's sonnets — the only detailed description of the bridge that most of the city had ever known. Engraved along its railings, in small letters, are the names of everyone who, over a hundred years, had promised to meet someone there.

On the opening night, thousands of people walked across it, many of them visibly moved, a few of them, oddly, disappointed. One elderly woman was overheard telling her grandson that it was very beautiful, but that she preferred the old one. He asked which old one she meant. "The one we didn't have," she said. "It was always exactly the right size."`,
  q: [
    ["main", "Про що історія?", ["Про міст, який століття жив в уяві міста, а потім його збудували за віршами", "Про інженерні стандарти безпеки", "Про війну 1914 року"], 0, "Неіснуючий міст став символом надії, а побудований міст повторює деталі з сонетів."],
    ["detail", "Why was the bridge cancelled in 1914?", ["The council ran out of money", "Its steel was requisitioned for armaments", "The engineer died"], 1, "«the steel ordered for it was requisitioned for armaments»."],
    ["tf", "The poet had seen the bridge's lamps and benches with his own eyes.", TF, 1, "Деталі «he had invented, since no one had seen anything but a few faded blueprints»."],
    ["detail", "What is engraved along the railings?", ["Weil's drawings", "the poet's sonnets", "the names of people who promised to meet there"], 2, "«the names of everyone who… had promised to meet someone there»."],
    ["mean", "«We'll meet on the bridge» у Варенні означало…", ["колись, коли стане краще", "зустрінемось завтра на мості", "прощавай назавжди"], 0, "«meaning, roughly, "+"\"some day, when things are better.\""+"»"],
    ["why", "Чому бабуся каже, що віддає перевагу «старому» мосту?", ["Старий міст був ширший", "Уявний міст завжди був саме таким, як треба кожному", "Новий міст небезпечний"], 1, "«The one we didn't have… It was always exactly the right size» — мрія ідеально пасує кожному."]
  ] }
  ];
  /* shuffle answer options (stable per question), keep True/False order */
  const h = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  S.forEach(t => t.q.forEach((q, i) => { if (q[0] === "tf") return; const o = q[2].map((v, k) => [v, k]); let r = h(t.id + i);
    for (let k = o.length - 1; k > 0; k--) { r = (r * 1103515245 + 12345) >>> 0; const j = (r >>> 16) % (k + 1); [o[k], o[j]] = [o[j], o[k]]; }
    q[3] = o.findIndex(x => x[1] === q[3]); q[2] = o.map(x => x[0]); }));
  window.READ_TEXTS = (window.READ_TEXTS || []).concat(S.map(t => Object.assign({ story: true }, t)));
})();
