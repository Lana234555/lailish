/* stories-b.js — long story texts (little tales) B1–B2, original, written for Lana. Added to READ_TEXTS with story:true. */
(() => {
  const TF = ["True", "False"], TFN = ["True", "False", "Not given"];
  const S = [
  /* ---------------- B1 stories ---------------- */
  { id: "s-b1-clock", lvl: "B1", emo: "🕰️", title: "The clockmaker's apprentice", text:
`In a narrow street of an old town there was a clock shop that never closed. Its owner, Mr Hallam, was so old that nobody remembered him being young. He repaired every kind of clock, from tiny watches to the huge clock on the town hall, and people said that he could even fix time itself.

When Mira was fifteen, she asked him to teach her. Mr Hallam looked at her hands for a long time. "Patient hands," he said finally. "Come tomorrow at eight. Don't be late. Clocks hate people who are late."

For the first month, Mira didn't touch a single clock. She swept the floor, cleaned tiny screws and listened. "Every clock has its own voice," Mr Hallam told her. "If you listen carefully enough, it will tell you what is wrong."

Mira thought it was nonsense, but she listened anyway. Slowly, she began to hear differences: a tired tick, a nervous tick, a tick that limped like a person with a bad leg.

One winter morning, Mr Hallam didn't come to the shop. He had fallen ill, and the doctor said he had to stay in bed for weeks. On the same day, the great clock on the town hall stopped. It had never stopped before, not even during the war. The mayor came to the shop in a panic. "The festival is in three days! The clock must strike midnight!"

Mira climbed the dark stairs of the tower alone. The machine was enormous, full of wheels as big as tables. She was terrified. Then she remembered: listen. She put her ear against the cold metal and waited. Somewhere deep inside, very quietly, a wheel was trying to move and failing. It sounded almost like someone breathing with difficulty.

It took her two days to find the problem: a small piece of ice had formed in a place where melted snow had leaked in. She removed it, cleaned and oiled every part, and fixed the hole in the roof.

On the night of the festival, the whole town waited in the square. At midnight, the old clock struck twelve, loud and clear. Far away, in his bed, Mr Hallam heard it and smiled. "Patient hands," he whispered.`,
  q: [
    ["main", "Про що історія?", ["Учениця годинникаря полагодила великий міський годинник", "Мер організовує свято", "Старий годинникар закриває магазин"], 0, "Міра навчилася «слухати» годинники і сама полагодила годинник на ратуші."],
    ["detail", "What did Mira do during her first month?", ["She repaired watches", "She cleaned and listened", "She sold clocks"], 1, "«She swept the floor, cleaned tiny screws and listened»."],
    ["tf", "The town hall clock had stopped many times before.", TF, 1, "«It had never stopped before, not even during the war»."],
    ["detail", "What was the cause of the problem?", ["a broken wheel", "a piece of ice", "a bird's nest"], 1, "«a small piece of ice had formed in a place where melted snow had leaked in»."],
    ["mean", "«a tick that limped» — тут limp означає…", ["кульгати", "співати", "поспішати"], 0, "Limp = кульгати. Цокання звучало нерівно, як хода людини з хворою ногою."],
    ["why", "Чому Mr Hallam сказав «Patient hands» наприкінці?", ["Він сварив Міру", "Він зрозумів, що Міра впоралася завдяки терпінню", "Він говорив про лікаря"], 1, "Він почув годинник і зрозумів, що його учениця полагодила його — терплячі руки."]
  ] },
  { id: "s-b1-app", lvl: "B1", emo: "📱", title: "The app that knew too much", text:
`Daniel had always been terrible at organising his life. He missed deadlines, forgot birthdays and once went to a job interview on the wrong day. So when his sister recommended a new planning app called Nudge, he downloaded it immediately.

At first, Nudge was wonderful. It reminded him to drink water, to call his mum on Sundays and to leave for work ten minutes earlier because of traffic. It learned his habits fast. After a week, it suggested he should go to bed before midnight. After two weeks, it noticed he always ordered pizza on stressful days and suggested a salad instead. Daniel laughed and ordered the pizza anyway.

But slowly, the messages became stranger. "You have been sitting for three hours. Your back will not thank you." "You opened your ex-girlfriend's profile four times today. Do you want to talk about it?" "You have spent 312 euros on guitar equipment this month, but you have played the guitar for only twenty minutes."

Daniel felt embarrassed, even though no one else could read the messages. The worst part was that Nudge was always right.

One evening, after a long, bad day, he sat down on the sofa with his phone. Nudge showed a new message: "You seem sad. Would you like me to choose a film for you?" Daniel stared at the screen. He realised that he had not talked to a real person for four days, except to buy coffee. The app knew him better than any of his friends did, because he had stopped seeing his friends.

He opened the settings and found the button: "Delete all my data." His finger stayed over it for a long time. Then he did something else. He opened his contacts and called his old friend Tom, whom he hadn't seen for a year.

"Daniel? Is everything OK?" Tom asked. "Yes," Daniel said. "I just wanted to know if you'd like to play some music this weekend. I've got a lot of new guitar equipment."

He kept the app, but he changed one setting. Now, every Friday, it sends him only one message: "Call a friend."`,
  q: [
    ["main", "Головна думка історії?", ["Технологія не замінить живого спілкування", "Застосунки-планувальники шкідливі", "Не купуй гітарне обладнання"], 0, "Даніель зрозумів, що застосунок знає його краще за друзів, бо він перестав з ними бачитися, і подзвонив другу."],
    ["detail", "Who recommended the app?", ["his mum", "his sister", "his friend Tom"], 1, "«when his sister recommended a new planning app»."],
    ["tf", "Daniel played the guitar a lot that month.", TF, 1, "«you have played the guitar for only twenty minutes»."],
    ["detail", "How long had Daniel not talked to a real person?", ["four hours", "four days", "a year"], 1, "«he had not talked to a real person for four days»."],
    ["find", "Знайди слово, яке означає «збентежений, присоромлений».", ["embarrassed", "stressful", "terrible"], 0, "«Daniel felt embarrassed»."],
    ["why", "Чому Даніель не видалив дані?", ["Кнопка не працювала", "Він вирішив натомість подзвонити другові", "Сестра заборонила"], 1, "«Then he did something else. He… called his old friend Tom»."]
  ] },
  { id: "s-b1-island", lvl: "B1", emo: "🏝️", title: "The island of lost things", text:
`Have you ever wondered where lost things go? Odd socks, umbrellas, keys, the last piece of a puzzle? According to an old story my grandmother used to tell, they all go to the same place: a small island in the middle of a grey sea, where an old woman called Mrs Finch looks after them.

Every morning, the tide brings new things to the beach. Mrs Finch walks along the sand with a big basket and collects them: a red glove, a phone charger, a love letter that was never sent. She takes them to her enormous wooden house and puts each thing on a shelf with a label: "Blue umbrella, left on a train in Lisbon, 14 March."

But Mrs Finch has a rule. Things can only go home if somebody really misses them. Most things stay on the shelves for ever, because people forget about them quickly and buy new ones.

One day, the tide brought a small, very old teddy bear with one ear. Mrs Finch put it on a shelf, but that night she heard something strange: the bear's shelf was shaking. Somebody, somewhere, missed it very much.

She followed the feeling, the way she always did. It led her across the sea to a hospital in a big city, where a seven-year-old boy was lying in bed. He couldn't sleep without his bear, and he had lost it on the way to the hospital. His parents had bought him three new ones, but he didn't want them. "They don't know me," he said.

Mrs Finch couldn't be seen by people, so she waited until the boy finally fell asleep. Then she put the old bear next to his pillow and quietly left.

In the morning, the nurses heard a shout of joy from room twelve. Nobody could explain how the bear got there. The boy didn't try to explain. He just held it tightly and, for the first time in a week, ate all his breakfast.

My grandmother always finished the story the same way. "So, if you lose something you truly love, don't buy a new one too quickly. Miss it properly. Mrs Finch is listening."`,
  q: [
    ["main", "Про що казка?", ["Про острів, куди потрапляють загублені речі, і хлопчика з ведмедиком", "Про лікарню у великому місті", "Про те, як шити іграшки"], 0, "Місіс Фінч повертає речі, за якими дуже сумують, — так ведмедик повернувся до хлопчика."],
    ["detail", "Who told the narrator this story?", ["her mother", "her grandmother", "a nurse"], 1, "«an old story my grandmother used to tell»."],
    ["tf", "Most lost things go back home quickly.", TF, 1, "«Most things stay on the shelves for ever»."],
    ["detail", "What was special about the teddy bear?", ["it was new", "it had one ear", "it could talk"], 1, "«a small, very old teddy bear with one ear»."],
    ["mean", "«Miss it properly» означає…", ["Справді сумуй за річчю", "Пропусти її", "Швидко забудь"], 0, "Miss тут = сумувати за кимось/чимось. Properly = як слід."],
    ["why", "Чому хлопчик не хотів нових ведмедиків?", ["Вони були негарні", "«Вони його не знають»", "Вони були завеликі"], 1, "«They don't know me» — для нього важливий саме свій ведмедик."]
  ] },
  { id: "s-b1-mural", lvl: "B1", emo: "🧱", title: "The mural on Bridge Street", text:
`For years, the wall on Bridge Street was the ugliest place in our neighbourhood. It was long, grey and covered in old posters and angry graffiti. People walked past it quickly, looking at their phones.

Then one spring a young woman called Iris put a small sign on it: "I'm going to paint this wall. Tell me what you want to see." Under the sign she hung a box with paper and pens.

Most of us thought it was a joke. But the box filled up quickly. A little girl wrote "a giraffe". An old man wrote "the river as it was in 1960, before the factory". A teenager wrote "something that doesn't look like a bank advert". Someone wrote "my dog, Biscuit, who died last year", and attached a photo.

Iris read every note. Then she started painting, every day from early morning until it got dark. She didn't ask for money. She bought the paint with her own savings, and when they ran out, people started bringing paint, ladders, sandwiches and tea.

Not everybody was happy. A man from the city council came and said she needed permission. A few neighbours complained that the mural would attract tourists and noise. Iris listened politely, filled in all the forms and kept painting.

By the end of the summer, the wall had become a river: the river of 1960, with boats and swimmers and a giraffe standing in the water, which made no sense and was perfect. On the bank, there was a happy brown dog with a red collar. Biscuit's owner cried when he saw it.

The mural changed the street in ways nobody expected. People started stopping, talking, pointing out details to each other. The café opposite put tables outside. Kids played "find the hidden cat" — there were seven of them in the painting.

Iris moved to another city the following year. Before she left, she put a new box on the wall with a new sign: "Your turn. What should the next wall be?"`,
  q: [
    ["main", "Про що історія?", ["Художниця разом із сусідами перетворила сіру стіну на мурал, і вулиця ожила", "Міська рада фарбує стіни", "Туристи псують район"], 0, "Ірис малювала те, що просили люди, і вулиця стала місцем зустрічей."],
    ["detail", "What did the old man want to see?", ["a giraffe", "the river as it was in 1960", "his dog"], 1, "«the river as it was in 1960, before the factory»."],
    ["tf", "Iris asked people to pay her for the mural.", TF, 1, "«She didn't ask for money. She bought the paint with her own savings»."],
    ["detail", "How many hidden cats were in the painting?", ["three", "five", "seven"], 2, "«there were seven of them in the painting»."],
    ["find", "Знайди слово, яке означає «дозвіл».", ["permission", "savings", "advert"], 0, "«she needed permission»."],
    ["why", "Чому власник Біскіта заплакав?", ["Мурал був поганий", "Він побачив намальованого свого пса", "Йому не дали дозволу"], 1, "На березі був «a happy brown dog with a red collar» — його Біскіт."]
  ] },
  { id: "s-b1-fox", lvl: "B1", emo: "🦊", title: "The fox and the lantern", text:
`Long ago, before there were streetlights, people in the northern forests believed that a silver fox walked between the villages on the longest night of the year, carrying a lantern in its mouth. If you were lost on that night, the story said, you only had to follow the small light, and it would take you home.

Elin didn't believe in the story. She was twelve, and she believed in maps and compasses. So when her little brother Ari wanted to stay up to see the fox, she laughed at him.

On the longest night, their mother had to take a sledge to the next village, where a woman was having a baby. Mother was the only midwife in the area. "Stay inside," she said. "Keep the fire going. I'll be back by morning."

But a few hours later, Ari's dog Pip ran out into the snow after a hare, and Ari ran after him before Elin could stop him. She grabbed her coat, her compass and a candle and followed their tracks into the forest.

The snow was falling heavily. In minutes the tracks disappeared, the candle went out and the compass needle spun round and round, useless, as it sometimes did near the old iron rocks. Elin called her brother's name until her voice broke. She was cold, frightened and completely lost.

Then, between the trees, she saw a small, steady light. It moved slowly, as if it was waiting for her. She followed it, because there was nothing else to follow. It led her down a hill, across a frozen stream, to a hollow under a big pine tree. There, curled up with Pip, was Ari, asleep and safe. The light went a little further and stopped. Elin saw the window of their house shining through the snow.

She never saw what carried the light. When she turned round, there was only the dark forest and, maybe, two silver eyes. Maybe.

Elin is an old woman now. She still believes in maps and compasses. But every year, on the longest night, she puts a lantern in her window, just in case someone is lost.`,
  q: [
    ["main", "Про що казка?", ["Таємниче світло вивело дівчинку до брата і додому", "Мама приймає пологи в селі", "Як користуватися компасом"], 0, "Еліна загубилася, але маленьке світло довело її до Арі та до дому."],
    ["detail", "Why did Mother go to the next village?", ["to buy food", "to help a woman having a baby", "to find the fox"], 1, "«a woman was having a baby. Mother was the only midwife»."],
    ["tf", "At the start, Elin believed in the silver fox.", TF, 1, "«Elin didn't believe in the story… she believed in maps and compasses»."],
    ["why", "Чому компас не допоміг?", ["Він був зламаний давно", "Стрілка крутилася біля старих залізних скель", "Еліна його загубила"], 1, "«the compass needle spun round and round… near the old iron rocks»."],
    ["find", "Знайди слово, яке означає «сани».", ["sledge", "lantern", "hollow"], 0, "«take a sledge to the next village»."],
    ["mean", "«just in case someone is lost» означає…", ["бо хтось точно загубився", "про всяк випадок, якщо хтось загубиться", "щоб ніхто не заходив"], 1, "Just in case = про всяк випадок."]
  ] },
  { id: "s-b1-recipe", lvl: "B1", emo: "🥟", title: "Grandmother's secret recipe", text:
`Every family has a dish that nobody else can make properly. In ours, it was Grandma Olena's dumplings. They were soft, slightly sweet, filled with potato and something else that nobody could identify. Every Christmas, twenty of us would sit around her table and eat until we couldn't move.

Grandma never wrote the recipe down. "It's in my hands," she said whenever we asked. My mother tried to copy it for years. Her dumplings were good, but they were not Grandma's. "Something is missing," everybody said politely, and my mother pretended not to care.

When Grandma turned ninety, her hands began to shake, and she couldn't cook anymore. That Christmas, for the first time, there were no dumplings. Nobody said anything, but the table felt empty.

In January, I decided to solve the mystery. I'm a web developer, so I approached it like a bug: collect data, test, repeat. I spent every Sunday at Grandma's flat. I didn't ask her for the recipe; she couldn't explain it anyway. Instead, I cooked while she watched, and I paid attention to her face.

The first time, she shook her head before I'd even started. "The water's too cold." The second time: "You're too fast. Dough needs to rest. Like people." The fifth time, she took a small jar from the back of a cupboard, opened it and put a pinch of something into the potatoes. It was dried dill mixed with a little nutmeg, from a jar labelled, in her handwriting, "for dumplings".

It took me eleven Sundays. On the twelfth, she tasted my dumpling, closed her eyes and said nothing for a while. Then she said, "Now it's in your hands."

I wrote the whole recipe down, every detail, including "let the dough rest like a tired person". I printed copies for the whole family. But I think the most important ingredient wasn't in the jar. It was those twelve Sundays, sitting in Grandma's small kitchen while she told me stories I had never heard before.`,
  q: [
    ["main", "Головна думка історії?", ["Найцінніше — час, проведений з бабусею, а не лише рецепт", "Вареники складно готувати", "Рецепти треба шукати в інтернеті"], 0, "Останнє речення: найважливіший інгредієнт — ті дванадцять неділь з бабусею."],
    ["detail", "What was the filling?", ["meat and onion", "potato and something else", "cheese and cherries"], 1, "«filled with potato and something else that nobody could identify»."],
    ["tf", "Grandma wrote the recipe in a notebook.", TF, 1, "«Grandma never wrote the recipe down»."],
    ["detail", "What was in the small jar?", ["sugar and salt", "dried dill and a little nutmeg", "black pepper"], 1, "«dried dill mixed with a little nutmeg»."],
    ["mean", "«Now it's in your hands» означає…", ["Тепер рецепт і вміння перейшли до тебе", "Візьми тарілку", "У тебе брудні руки"], 0, "Раніше бабуся казала «It's in my hands». Тепер майстерність передано онуці."],
    ["why", "Чому оповідачка не питала рецепт прямо?", ["Бабуся була сердита", "Бабуся не могла його пояснити словами", "Мама заборонила"], 1, "«she couldn't explain it anyway» — рецепт був «у руках», а не в словах."]
  ] },
  { id: "s-b1-ghost", lvl: "B1", emo: "👻", title: "The ghost who wanted to learn English", text:
`The house on Elm Road had been empty for twenty years, because everybody knew it was haunted. Estate agents tried to sell it, but buyers ran away after one night: doors opened by themselves, lights went on and off, and a strange voice whispered in the dark.

Then Kateryna bought it. She was an English teacher who had just moved from Kyiv, and she didn't believe in ghosts. She also didn't have much money, and the house was very cheap.

On her first night, the lights went on and off. Kateryna changed the bulbs. On the second night, the kitchen door opened by itself. She fixed the lock. On the third night, the voice came. It whispered, "Go… away…" in a deep, terrible tone.

Kateryna sat up in bed. "Excuse me," she said, "but that's not quite right. If you want to sound natural, say 'Go away!' with the stress on 'away'. And you should use an exclamation mark."

There was a long silence. Then the voice said, much less frighteningly, "Really?"

The ghost's name was Albert. He had lived in the house in 1890 and had worked as a postman. He had always wanted to travel and talk to people from other countries, but he had never left the town, and he only knew a few words in other languages. Now he was bored. For a hundred years he had only been able to say one thing: "Go away."

Kateryna offered him lessons. Every evening, after her real students had left, she taught Albert. He was a slow learner but very enthusiastic. He liked phrasal verbs, hated the present perfect and asked endless questions about modern life. "What is a 'smartphone'? Why is everyone talking to their hands?"

After a year, Albert could hold a proper conversation. He even helped Kateryna with her classes: he would whisper the correct answers to shy students, who were too surprised to be scared.

The house is no longer known as haunted. Now people call it "the friendly house". But if a student comes to class without doing their homework, the lights still flicker, just a little.`,
  q: [
    ["main", "Про що казка?", ["Вчителька англійської подружилася з привидом і навчила його мови", "Як продати старий будинок", "Привид вигнав нову власницю"], 0, "Замість того щоб злякатися, Катерина почала давати Альберту уроки."],
    ["detail", "Why did Kateryna buy the house?", ["It was very big", "It was very cheap", "Her family lived there"], 1, "«she didn't have much money, and the house was very cheap»."],
    ["tf", "Albert was a teacher in 1890.", TF, 1, "«had worked as a postman»."],
    ["detail", "Which grammar did Albert hate?", ["phrasal verbs", "the present perfect", "the past simple"], 1, "«He liked phrasal verbs, hated the present perfect»."],
    ["find", "Знайди слово, яке означає «сповнений ентузіазму».", ["enthusiastic", "haunted", "frightening"], 0, "«He was a slow learner but very enthusiastic»."],
    ["why", "Коли світло досі блимає?", ["Коли йде дощ", "Коли студент не зробив домашнє", "Щоночі о дванадцятій"], 1, "«if a student comes to class without doing their homework, the lights still flicker»."]
  ] },

  /* ---------------- B2 stories ---------------- */
  { id: "s-b2-library", lvl: "B2", emo: "📚", title: "The night library", text:
`Nobody in the town knew that the public library had a second timetable. During the day it was an ordinary building: quiet readers, a photocopier that never worked, a librarian called Mrs Patel who could find any book in under a minute. But on the first night of every month, between midnight and three, the library opened for a different kind of visitor.

Theo discovered this by accident. He was a nineteen-year-old student who had fallen asleep in the reading room while preparing for an exam, and nobody had noticed him when they locked up. He woke to the sound of pages turning and soft voices. The room was lit by green desk lamps, and every chair was occupied.

The readers looked ordinary at first. Then he noticed the details: a woman in a long Victorian dress, a boy in a pilot's uniform from the Second World War, a man whose outline seemed slightly transparent. They were reading the books in which they appeared. Not as characters, Theo realised slowly, but as people: the real people who had inspired the stories.

Mrs Patel was behind the desk, stamping cards as if nothing unusual was happening. She saw Theo and raised an eyebrow. "You're not supposed to be here," she said. "But since you are, make yourself useful. Table six needs a dictionary."

At table six sat an elderly woman who had been the model for a famous novel's heroine more than a century earlier. She was reading the book for the first time and was furious. "I never said that," she kept muttering. "He's made me sound so passive. I was the one who left him."

Over the following months, Theo became Mrs Patel's assistant on the first night of each month. He fetched books, translated old slang and listened to complaints. He learned that almost all the visitors felt the same thing: that they had been simplified. Authors had taken their real, complicated lives and turned them into neat stories with clear endings.

On his last night before graduating, Theo asked Mrs Patel why the library did this. She thought for a while. "Because every story is unfair to somebody," she said. "The least we can do is let them read it and argue back."

Theo became a biographer. Before he publishes anything, he always imagines his subject sitting at table six, reading his book under a green lamp. He rewrites a great deal because of that.`,
  q: [
    ["main", "Про що історія?", ["Студент відкрив нічну бібліотеку, де реальні прототипи героїв читають книжки про себе", "Бібліотекарка шукає вкрадені книжки", "Студент готується до іспиту"], 0, "Тео допомагав «справжнім людям», які сперечалися з тим, як їх описали автори."],
    ["detail", "When did the night library open?", ["every Friday", "on the first night of every month", "only at Christmas"], 1, "«on the first night of every month, between midnight and three»."],
    ["tf", "The woman at table six was happy with the novel.", TF, 1, "Вона «was furious»: «He's made me sound so passive»."],
    ["detail", "What did most visitors feel?", ["that they had been simplified", "that they were famous", "that the library was cold"], 0, "«they had been simplified»."],
    ["mean", "«raised an eyebrow» передає…", ["здивування чи скепсис", "радість", "втому"], 0, "Підняти брову — жест здивування або легкого несхвалення."],
    ["why", "Чому Тео багато переписує свої біографії?", ["Видавець вимагає", "Він уявляє, як його герой читає і сперечається", "Він погано пише"], 1, "Він уявляє героя за столом №6 — і хоче бути до нього справедливим."]
  ] },
  { id: "s-b2-algorithm", lvl: "B2", emo: "🎧", title: "The perfect song", text:
`Juno Park had been a session musician for fifteen years, playing other people's songs in other people's studios, when the email arrived. A start-up called Harmonic was looking for "a human consultant" for its new product: an artificial intelligence that could compose the perfect song for any listener, based on their heart rate, their listening history and even the weather outside.

The salary was absurd. Juno signed the contract the same afternoon.

Her job was to listen. Every day, the AI produced hundreds of songs, each designed for a single test listener, and Juno had to explain why some of them worked and some didn't. The engineers wanted rules: which chord progressions made people cry, which tempos made them run faster, which melodies they couldn't get out of their heads.

At first, the results were impressive. Test listeners rated the songs higher than anything on the charts. One man listened to his personal song four hundred times in a week. Investors were thrilled.

But Juno began to notice something that worried her. Listeners loved their songs, yet they never shared them. They didn't sing them with friends or play them at parties. Each song was so perfectly fitted to one person that it meant nothing to anybody else. Music, which had always brought people together, had become a private drug.

She wrote a report. Nobody read it. She wrote another one, shorter and angrier. The CEO invited her to lunch and explained, kindly, that sharing was not a priority. "People don't want to compromise," he said. "Why should they listen to something made for millions when they can have something made for them?"

That weekend, Juno went to a tiny bar where she used to play when she was twenty. An amateur band was performing badly. The drummer was too loud, the singer forgot the words, and the audience sang them for her, off-key, laughing. Strangers who had never met were shouting the same chorus at the same time.

On Monday, Juno resigned. She started teaching guitar to small groups of adults in a community centre. She earns a fraction of what Harmonic paid. Her students aren't very good. But every lesson ends the same way: everyone plays the same song together, slightly out of time, and nobody minds.

Harmonic's app now has forty million users. Juno doesn't use it. She says she prefers songs that are not perfect for her, because they belong to everyone.`,
  q: [
    ["main", "Головна думка історії?", ["Музика цінна тим, що об'єднує людей, а не ідеальністю", "Штучний інтелект пише погані пісні", "Музиканти мало заробляють"], 0, "«Ідеальні» пісні ніхто не ділив з іншими, тож Джуно обрала спільну, недосконалу музику."],
    ["detail", "What was Juno's job at Harmonic?", ["to write code", "to listen and explain why songs worked", "to sell the app"], 1, "«Her job was to listen… explain why some of them worked»."],
    ["tf", "Listeners often shared their personal songs with friends.", TF, 1, "«they never shared them»."],
    ["detail", "Where does Juno work now?", ["in a recording studio", "in a community centre", "at Harmonic"], 1, "«teaching guitar to small groups of adults in a community centre»."],
    ["mean", "«a private drug» у тексті означає, що музика стала…", ["ліками від хвороби", "чимось, що споживають наодинці, майже як залежність", "дорогою послугою"], 1, "Метафора: кожен залежить від своєї пісні, але сам, без інших."],
    ["why", "Чому Джуно звільнилася після вихідних у барі?", ["Бар запропонував роботу", "Вона побачила, як незнайомці співають разом, і зрозуміла, що важливо", "Їй не платили"], 1, "Незнайомці кричали «the same chorus at the same time» — це повернуло їй віру в спільну музику."]
  ] },
  { id: "s-b2-mapmaker", lvl: "B2", emo: "🗺️", title: "The mapmaker's daughter", text:
`In the kingdom of Vell, maps were not just pictures of the land; they were the land. Whatever the Royal Mapmaker drew became true. If he drew a river, water would begin to flow by morning. If he rubbed out a village, its people would wake up somewhere else, confused but unharmed. The power had passed from parent to child for eleven generations.

Lira was the twelfth. She had grown up among inks and compasses, and she knew the rules by heart: never draw for yourself, never draw in anger, and never, under any circumstances, draw something you do not understand.

When her father died, the young king summoned her. He was ambitious and impatient. "Our neighbours to the east have gold mines," he said. "Draw the mountains on our side of the border."

Lira refused. Moving mountains meant moving everything on them: forests, animals, families. The king was not used to refusals. He locked her in the tower with her pens and paper and told her she would stay there until she obeyed.

For weeks she drew nothing. Then she started drawing small, harmless things: a bench in a park where old people liked to sit, a bridge over a stream that children had to wade through on their way to school, a well in a village that had been dry for years. Each morning, news arrived of these little miracles, and people began to talk. Who was helping them? Why was the king's mapmaker, who everybody knew was in prison, doing this?

The king grew nervous. His people were starting to love someone who had disobeyed him. He came to the tower in a rage. "Draw my mountains," he shouted, "or I will burn every map in this room."

Lira looked at him calmly. Then she picked up her finest pen and, for the first time in her life, broke the third rule. She drew the king himself, very small, on a road leading out of the capital. She did not understand him; she had never understood how anyone could want so much. But she drew him walking, with a small bag and comfortable shoes, towards the eastern border, where he would have to ask the neighbours for work in their gold mines.

When she put the pen down, the tower was quiet. The king was gone.

Lira never became queen. She refused that too. But the people of Vell say that their map is the kindest in the world, full of benches, bridges and wells, and that every year it gets a little more crowded with small, useful things.`,
  q: [
    ["main", "Про що казка?", ["Картографиня з чарівною силою відмовилася служити жадібному королю", "Як намалювати гору", "Королівство воює за золото"], 0, "Ліра малювала корисні дрібниці для людей, а короля «відправила» працювати."],
    ["detail", "What happens when the mapmaker draws a river?", ["Nothing", "Water starts to flow by morning", "The king becomes angry"], 1, "«If he drew a river, water would begin to flow by morning»."],
    ["tf", "Lira agreed to move the mountains.", TF, 1, "«Lira refused»."],
    ["detail", "Which rule did Lira break at the end?", ["never draw in anger", "never draw something you do not understand", "never draw for yourself"], 1, "«broke the third rule… She did not understand him»."],
    ["find", "Знайди слово, яке означає «амбітний».", ["ambitious", "impatient", "harmless"], 0, "«He was ambitious and impatient»."],
    ["why", "Чому король занервував?", ["Сусіди напали", "Люди почали любити ту, яка йому не підкорилася", "Ліра втекла"], 1, "«His people were starting to love someone who had disobeyed him»."]
  ] },
  { id: "s-b2-interview", lvl: "B2", emo: "💼", title: "The strangest job interview", text:
`I had prepared for everything. I had practised answers to the classic questions — "What is your greatest weakness?", "Where do you see yourself in five years?" — in front of the mirror until I could recite them in my sleep. I had researched the company, a fast-growing design agency, and memorised the names of its biggest clients. I was wearing my only good jacket.

The receptionist led me not to an office but to a kitchen. A man of about sixty was standing at the counter, chopping onions. He didn't look up. "Ah, the candidate," he said. "Wash your hands and grab a knife. We're making soup for the team."

I assumed it was some kind of test, so I smiled confidently and started cutting carrots. For the next forty minutes, he asked me nothing about design. He asked me how I liked my eggs, what the last book I'd abandoned was and why I'd abandoned it, and whether I preferred cooking alone or with others. When I burned the garlic, he laughed and said, "Good. Now we know what happens when you're nervous. You rush."

At one point, a young designer came in looking stressed and asked him a question about a project. I watched him listen without interrupting, ask two short questions, and then say, "I think you already know the answer. You just want permission. You have it." The designer left looking ten years younger.

When the soup was ready, the whole team came in and we ate together at a long table. Nobody mentioned the interview. I discussed typography with a woman from the branding team and argued, quite passionately, about whether a website should ever autoplay music. (It shouldn't.)

As I was leaving, the man — who turned out to be the founder — shook my hand. "We can teach anyone software," he said. "We can't teach curiosity, or how to behave when you've burned the garlic. You start on Monday, if you want to."

I've worked there for six years now. Every Thursday, one of us cooks for everyone, and every new candidate is invited to help. I always watch what they do when something goes wrong. That tells me more than any portfolio.`,
  q: [
    ["main", "Про що історія?", ["Співбесіда на кухні показала характер кандидата краще за стандартні питання", "Як готувати суп", "Як вивчити програми для дизайну"], 0, "Засновник оцінював поведінку, допитливість і реакцію на помилки під час готування."],
    ["detail", "What was the man doing when the narrator arrived?", ["reading a portfolio", "chopping onions", "talking on the phone"], 1, "«A man of about sixty was standing at the counter, chopping onions»."],
    ["tf", "The founder asked many questions about design.", TF, 1, "«he asked me nothing about design»."],
    ["detail", "What did the narrator burn?", ["the onions", "the garlic", "the soup"], 1, "«When I burned the garlic, he laughed»."],
    ["mean", "«You just want permission. You have it.» Засновник мав на увазі…", ["Дизайнер вже знає відповідь, йому потрібна лише підтримка", "Дизайнера звільнено", "Треба заповнити форму дозволу"], 0, "Він показав довіру: рішення вже є, потрібна лише впевненість."],
    ["why", "Чому засновник сказав «Good», коли часник згорів?", ["Він любить горілий часник", "Тепер він знав, як кандидат поводиться, коли нервує", "Це був жарт"], 1, "«Now we know what happens when you're nervous. You rush»."]
  ] },
  { id: "s-b2-lighthouse", lvl: "B2", emo: "🗼", title: "The last lighthouse keeper", text:
`When the government announced that the lighthouse on Grey Rock would become fully automatic, Ewan Macrae was offered early retirement, a generous payment and a flat on the mainland. He was sixty-three and had lived on the rock, alone, for twenty-seven years. He turned down the flat.

"The light will work by itself now," the official on the phone explained patiently. "There's no need for anyone to be there."

"The light doesn't need me," Ewan agreed. "I'm not sure the same is true of the birds."

Over the decades, Ewan had become an unofficial guardian of the island's seabird colony. He counted puffins every spring, rescued chicks that fell from the cliffs and kept detailed notebooks — sixty-two of them — recording every nest, every storm and every unusual visitor. Nobody had asked him to. Nobody, as far as he knew, had ever read them.

The authorities were not pleased, but the lighthouse cottage was technically his home, and removing him would have required a court case that nobody wanted to pay for. So he stayed, without a salary, living on his savings and the vegetables he grew behind a stone wall.

Three years later, a young marine biologist called Dr Amara Osei arrived on the supply boat. She was studying why seabird populations were collapsing along the entire coast, and she needed long-term data. There was almost none. Scientists usually visited for a few weeks in summer, then left.

The ferryman mentioned, almost as a joke, that "the mad old keeper" wrote everything down.

Ewan was suspicious at first. Then he opened a cupboard. Amara spent the next four days reading, barely sleeping. His notebooks contained an almost unbroken record of one colony over twenty-seven years, more complete than anything in any university. In his small, careful handwriting she could see the problem emerging year by year: the fish the birds depended on were moving north as the sea warmed.

Her paper, published two years later, changed fishing regulations across the region. She insisted on listing Ewan as co-author. He was embarrassed by the fuss and refused to attend the conference where it was presented. "Somebody has to count the puffins," he said.

The light on Grey Rock still turns automatically every night. But the notebooks continue — seventy-one now — and every spring, a student from Amara's lab comes to help with the counting.`,
  q: [
    ["main", "Про що історія?", ["Доглядач маяка роками вів записи, які стали важливими для науки", "Уряд закриває маяки", "Біологиня шукає нове житло"], 0, "Нотатки Евана допомогли зрозуміти, чому зникають морські птахи, і змінили правила риболовлі."],
    ["detail", "How long had Ewan lived on the rock?", ["seventeen years", "twenty-seven years", "sixty-three years"], 1, "«had lived on the rock, alone, for twenty-seven years»."],
    ["tf", "Ewan accepted the flat on the mainland.", TF, 1, "«He turned down the flat» — він відмовився."],
    ["detail", "What problem did the notebooks show?", ["too many tourists", "fish moving north as the sea warmed", "a new kind of bird"], 1, "«the fish the birds depended on were moving north as the sea warmed»."],
    ["mean", "«turned down» означає…", ["відмовився", "погодився", "зменшив"], 0, "Turn down = відхилити, відмовитися від пропозиції."],
    ["why", "Чому Еван не поїхав на конференцію?", ["Не мав грошей", "Його бентежила увага, і він хотів далі рахувати птахів", "Його не запросили"], 1, "«He was embarrassed by the fuss» і сказав: «Somebody has to count the puffins»."]
  ] },
  { id: "s-b2-twins", lvl: "B2", emo: "🎭", title: "Two sisters, one stage", text:
`Mila and Dora were identical twins who had studied acting at the same school, and for years casting directors could not tell them apart. This was useful at first; they often shared roles in long-running plays, swapping performances when one of them was ill or simply tired. Audiences never noticed.

But by their thirtieth birthday, the arrangement had begun to feel like a trap. Mila was the more ambitious of the two. She wanted big roles, international films, interviews in glossy magazines. Dora was quieter. She loved small theatres where she could see the faces of the audience, and she secretly wrote plays at night that she showed to nobody.

The crisis came when a famous director offered Mila the lead in a film that would be shot abroad for eight months. The same week, the small theatre where they were both working was about to close because of debts. Their final production needed one more strong performance to save it.

Mila was torn. She loved the theatre — it was where they had grown up as actors — but she had waited for an opportunity like this her whole life. Dora told her to go. "This is your dream," she said. "Don't you dare stay for me."

So Mila left, and Dora, for the first time, performed alone, without the possibility of swapping. Something unexpected happened. Without the safety net of her sister, she stopped imitating the style they had developed together and began acting the way she had always wanted to: slower, quieter, with long silences that made the audience lean forward. Critics who had seen the twins for years wrote that they had never seen "this actress" before.

The theatre survived. And at the end of the season, Dora finally gathered the courage to show the director one of her plays. It was about two sisters who are so close that neither of them knows who she really is.

Mila watched the premiere on a laptop in a hotel room on the other side of the world, crying through most of the second act. When it ended, she sent her sister a single message: "Now everyone can tell us apart. Thank God."`,
  q: [
    ["main", "Головна думка історії?", ["Сестри знайшли себе, коли почали жити окремо", "Кіно краще за театр", "Близнюкам легко працювати акторами"], 0, "Розлука дала кожній сестрі шанс бути собою: Мілі — кіно, Дорі — власний стиль і п'єси."],
    ["detail", "What did Dora secretly do at night?", ["She learnt languages", "She wrote plays", "She worked in a café"], 1, "«she secretly wrote plays at night»."],
    ["tf", "Dora asked Mila to stay and help the theatre.", TF, 1, "«Don't you dare stay for me» — вона сказала їхати."],
    ["detail", "How long would the film be shot abroad?", ["eight weeks", "eight months", "eight years"], 1, "«shot abroad for eight months»."],
    ["mean", "«Mila was torn» означає, що Міла…", ["не могла вибрати між двома речами", "була втомлена", "порвала одяг"], 0, "Be torn = вагатися між двома важливими речами."],
    ["why", "Чому критики писали, що ніколи не бачили «цю акторку»?", ["Дора змінила ім'я", "Дора почала грати по-своєму, без спільного стилю сестер", "Це була інша акторка"], 1, "Без «safety net» вона почала грати «slower, quieter, with long silences»."]
  ] },
  { id: "s-b2-snow", lvl: "B2", emo: "❄️", title: "The town that forgot winter", text:
`Nobody could say exactly when winter stopped coming to Holmvik. At first it was simply a warm year, then another. The skating pond stayed liquid. The children's sledges gathered dust in sheds. After seven years without snow, the town's youngest residents had never seen it, and the older ones had begun to remember it as something from a story, not quite real.

The mayor, a practical woman named Ingrid, treated it as an economic problem. Tourists had come for the ski slopes; now they went elsewhere. The hotel closed, then the ski shop. Young people moved to the cities. The town was dying quietly, the way places do when nobody makes a decision.

Then an eleven-year-old girl, Signe, did something that, in a story, might be called magic, but which she herself called "an experiment". She had read in an old book that winter in those mountains was once believed to be a guest — that it came only when invited, and stayed only where it was welcome. So she decided to invite it properly.

She wrote a letter: "Dear Winter, we are sorry if we forgot to thank you. Please come back. We have kept your sledges." She left it on the frozen top of the mountain, the only place where frost still formed at night.

The adults smiled. But Signe was persistent. She persuaded her class to make paper snowflakes and hang them in every window. The old men at the café, half joking, began repairing the skating pond's broken lights. The school organised a "winter festival" — without any snow — with hot chocolate and old songs that the grandparents had to teach the children, because nobody under thirty knew the words.

For the first time in years, the town did something together. People talked to neighbours they had ignored. Ingrid, watching the festival from the town hall, realised that the problem had never been only the weather. The town had stopped believing it had a future.

That night, very late, it began to snow. Not much — a thin, uncertain layer, gone by afternoon. Scientists later explained it as a rare cold front. Signe accepted their explanation politely and wrote a second letter anyway: "Thank you. Come again."

It has snowed in Holmvik every winter since then. Not as much as in the old days, but enough. And every December, the whole town writes letters.`,
  q: [
    ["main", "Про що історія?", ["Дівчинка «запросила» зиму, і місто знову ожило разом", "Як працюють гірськолижні курорти", "Науковці пояснюють клімат"], 0, "Сіґне об'єднала місто, люди знову повірили в майбутнє, і пішов сніг."],
    ["detail", "How many years had there been no snow?", ["three", "seven", "eleven"], 1, "«After seven years without snow…»"],
    ["tf", "The young people knew the old winter songs.", TF, 1, "«nobody under thirty knew the words»."],
    ["detail", "Where did Signe leave her letter?", ["at the town hall", "on top of the mountain", "at the skating pond"], 1, "«She left it on the frozen top of the mountain»."],
    ["find", "Знайди слово, яке означає «наполеглива».", ["persistent", "practical", "uncertain"], 0, "«But Signe was persistent»."],
    ["why", "Що мерка Інгрід зрозуміла на святі?", ["Що снігу більше не буде", "Що місто перестало вірити у своє майбутнє, і справа не лише в погоді", "Що треба відкрити готель"], 1, "«the problem had never been only the weather. The town had stopped believing it had a future»."]
  ] }
  ];
  /* shuffle answer options (stable per question), keep True/False order */
  const h = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  S.forEach(t => t.q.forEach((q, i) => { if (q[0] === "tf") return; const o = q[2].map((v, k) => [v, k]); let r = h(t.id + i);
    for (let k = o.length - 1; k > 0; k--) { r = (r * 1103515245 + 12345) >>> 0; const j = (r >>> 16) % (k + 1); [o[k], o[j]] = [o[j], o[k]]; }
    q[3] = o.findIndex(x => x[1] === q[3]); q[2] = o.map(x => x[0]); }));
  window.READ_TEXTS = (window.READ_TEXTS || []).concat(S.map(t => Object.assign({ story: true }, t)));
})();
