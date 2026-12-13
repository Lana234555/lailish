/* stories-a.js — long story texts (little tales) A1–A2, original, written for Lana. Added to READ_TEXTS with story:true. */
(() => {
  const TF = ["True", "False"], TFN = ["True", "False", "Not given"];
  const S = [
  /* ---------------- A1 stories ---------------- */
  { id: "s-a1-cat", lvl: "A1", emo: "🐈", title: "The cat who loved music", text:
`There is a small cat in our street. Her name is Plum. She is grey and white, and she has big green eyes. Plum lives in an old music shop. The shop is near the park.

Every morning the old man in the shop opens the door and says, "Good morning, Plum!" Plum doesn't say "Good morning". She says "Meow!" Then she sits on the piano.

Plum loves music. When a girl plays the guitar, Plum closes her eyes. When a boy plays the drums, Plum runs under the table. She doesn't like loud music. She likes quiet songs.

One day a little girl comes into the shop. She is sad. Her name is Ella. "My birthday is today," she says, "but I have no friends here. We are new in this city."

The old man gives Ella a small piano. "Play," he says. Ella plays a slow, quiet song. Plum jumps on the piano and sits next to her. She closes her eyes. Then she puts her soft head on Ella's hand.

Ella smiles. "Can I come again tomorrow?" she asks. "Of course," says the old man. "Plum likes you."

Now Ella comes to the shop every day after school. She plays the piano, and Plum listens. They are best friends.`,
  q: [
    ["main", "Про що історія?", ["Як кішка допомогла новій дівчинці знайти друга", "Як старий чоловік продає гітари", "Як кішка загубилася в парку"], 0, "Ella сумна, бо в неї немає друзів, а в кінці «They are best friends» — Ella і кішка Plum."],
    ["detail", "Where does Plum live?", ["in the park", "in an old music shop", "in Ella's house"], 1, "«Plum lives in an old music shop»."],
    ["tf", "Plum likes loud music.", TF, 1, "«She doesn't like loud music. She likes quiet songs». Тож це неправда."],
    ["why", "Чому Ella сумна?", ["У неї зламалось піаніно", "Вона нова в місті і не має друзів", "Вона загубила кішку"], 1, "«I have no friends here. We are new in this city»."],
    ["find", "Знайди слово, яке означає «м'який».", ["soft", "slow", "small"], 0, "«her soft head» — її м'яка голова. Slow = повільний, small = маленький."],
    ["mean", "Що означає «after school»?", ["перед школою", "після школи", "у школі"], 1, "After = після. Ella приходить у магазин після уроків."]
  ] },
  { id: "s-a1-umbrella", lvl: "A1", emo: "☂️", title: "The yellow umbrella", text:
`Max has a yellow umbrella. It is very old, but Max loves it. It was a present from his grandmother.

On Monday it is raining. Max takes his yellow umbrella and goes to the bus stop. At the bus stop there is a woman with a baby. They don't have an umbrella. The baby is cold and wet.

Max gives the woman his umbrella. "Take it, please," he says. "Thank you!" says the woman. "But what about you?" Max smiles. "I like rain," he says. That is not true. Max doesn't like rain. Then the bus comes, and the woman and the baby go.

Max is wet all day. In the office his friends laugh. "Where is your yellow umbrella?" they ask. Max is a little sad. He loves that umbrella.

On Friday Max is at the bus stop again. It is sunny. A woman comes to him. It is the woman with the baby! In her hand there is a yellow umbrella. "This is yours," she says. "And this is for you, too." She gives him a small cake with a yellow umbrella on it.

"I make cakes," she says. "Thank you for Monday."

Max is very happy. Now he has his umbrella, a new friend, and a very good cake.`,
  q: [
    ["main", "Головна думка історії?", ["Добро повертається", "Дощ — це погано", "Торти дорогі"], 0, "Max віддав парасольку, а потім жінка повернула її і ще подарувала торт."],
    ["detail", "Who gave Max the umbrella?", ["his mother", "his grandmother", "his friend"], 1, "«It was a present from his grandmother»."],
    ["tf", "Max really likes rain.", TF, 1, "«That is not true. Max doesn't like rain». Він так сказав, щоб жінка взяла парасольку."],
    ["detail", "What is the weather on Friday?", ["rainy", "snowy", "sunny"], 2, "«On Friday… It is sunny»."],
    ["find", "Знайди слово, яке означає «мокрий».", ["cold", "wet", "sad"], 1, "«Max is wet all day» — увесь день мокрий."],
    ["why", "Чому жінка дарує торт?", ["У неї день народження", "Вона дякує за парасольку в понеділок", "Max купив торт"], 1, "«Thank you for Monday» — у понеділок він їй допоміг."]
  ] },
  { id: "s-a1-robot", lvl: "A1", emo: "🤖", title: "A robot in the kitchen", text:
`Leo is ten years old. He has a new robot. The robot is small and blue. It has two arms, two eyes and a little screen. Its name is Bip.

Bip can talk. Bip can walk. Bip can play games. But Bip can't cook.

On Sunday Leo's mum is at work. Leo is hungry. "Bip," he says, "can you make pancakes?" Bip says, "Yes! I can do everything!" That is not true, but Bip is a very happy robot.

Bip goes into the kitchen. He takes eggs, milk and flour. He puts the eggs on the floor. He puts the milk in the sink. He puts the flour on his head. Now Bip is white! Leo laughs and laughs.

"Stop, Bip!" says Leo. "Let's read the recipe." They read it together: two eggs, one cup of milk, one cup of flour, a little sugar. Leo mixes. Bip counts. "One, two, three…" Leo cooks the pancakes, and Bip holds the plate.

At six o'clock Mum comes home. The kitchen is not very clean, but on the table there are ten hot pancakes. "Who made them?" she asks. "We did!" say Leo and Bip.

Mum eats a pancake. "Very good!" she says. Bip's screen shows a big smile.`,
  q: [
    ["main", "Про що історія?", ["Хлопчик і робот разом печуть млинці", "Робот ламається на кухні", "Мама вчить Лео готувати"], 0, "Спершу Bip усе плутає, а потім вони читають рецепт і разом готують."],
    ["detail", "What colour is Bip?", ["white", "blue", "green"], 1, "«The robot is small and blue». Білим він став лише від борошна."],
    ["tf", "Bip can cook very well.", TF, 1, "«But Bip can't cook» — він не вміє готувати."],
    ["detail", "Where does Bip put the milk?", ["in the sink", "on the floor", "on his head"], 0, "«He puts the milk in the sink» — у раковину."],
    ["find", "Знайди слово, яке означає «рецепт».", ["recipe", "plate", "flour"], 0, "«Let's read the recipe»."],
    ["mean", "«Bip's screen shows a big smile» означає, що Bip…", ["сумний", "радий", "зламаний"], 1, "Велика усмішка на екрані — робот задоволений."]
  ] },
  { id: "s-a1-star", lvl: "A1", emo: "⭐", title: "The little star", text:
`High in the sky there is a little star. Her name is Tia. All the other stars are big and bright. Tia is small, and her light is weak.

"Nobody can see me," Tia says. "I am not important."

Every night the big stars sing and shine. Tia sits in the corner of the sky. She is quiet and sad.

One night there is a boy on a small boat on the sea. His name is Sam. He is lost. There are big clouds in the sky. The big stars are behind the clouds. Sam can't see them. He can't find his way home. He is cold and afraid.

But Tia is not behind the clouds. She is in a small, clear part of the sky. Sam looks up and sees a little light. "A star!" he says. "My dad says: go to the star in the north, and you can find our village."

Tia sees the boy. She shines and shines. She uses all her light. Sam follows her. One hour, two hours, three hours. Then he sees the lights of his village. His dad is on the beach. "Sam!" he shouts. They hug.

That night Tia is very tired. But she is happy. She knows something new now: small things can be very important.`,
  q: [
    ["main", "Головна думка казки?", ["Навіть маленьке може бути дуже важливим", "Великі зірки злі", "Не плавай уночі"], 0, "Остання фраза: «small things can be very important»."],
    ["tf", "Tia is a big, bright star.", TF, 1, "«Tia is small, and her light is weak»."],
    ["why", "Чому Сем не бачить великих зірок?", ["Вони сплять", "Вони за хмарами", "Він закрив очі"], 1, "«The big stars are behind the clouds»."],
    ["detail", "Who is on the beach?", ["Sam's mum", "Sam's dad", "Tia"], 1, "«His dad is on the beach»."],
    ["find", "Знайди слово, яке означає «загубився».", ["lost", "afraid", "tired"], 0, "«He is lost» — він загубився."],
    ["mean", "Що означає «They hug»?", ["Вони сваряться", "Вони обіймаються", "Вони біжать"], 1, "Hug = обіймати(ся)."]
  ] },
  { id: "s-a1-painter", lvl: "A1", emo: "🖌️", title: "The painter and the grey town", text:
`Nina is a painter. She lives in a grey town. The houses are grey. The streets are grey. The cars are grey. Even the dogs are grey!

People in the town are not happy. They don't smile. They don't sing. They go to work, they go home, and they sleep.

One morning Nina takes her paints and goes out. She paints a red flower on a grey wall. A man stops. "What is that?" he asks. "A flower," says Nina. "It's red." The man looks at it for a long time. Then he smiles.

The next day Nina paints a yellow sun on a door. A woman stops. She smiles, too. "Can I help you?" she asks. "Of course!" says Nina, and she gives her a brush.

On Wednesday there are five painters. On Thursday there are twenty. Children paint blue fish on the school. Old men paint green trees on the bus stop. A baker paints orange cakes on his shop.

On Sunday the town is not grey. It is red, yellow, blue, green and orange. People walk in the streets and look at the walls. They talk to each other. They laugh.

A little boy asks Nina, "What is the name of our town?" Nina thinks. "Before, it was Greyton," she says. "Now I think it is Colour Town."`,
  q: [
    ["main", "Про що казка?", ["Як художниця розфарбувала сіре місто і людей", "Як продавати фарбу", "Як побудувати школу"], 0, "Ніна почала малювати, люди долучилися, і місто стало кольоровим та щасливим."],
    ["detail", "What does Nina paint first?", ["a yellow sun", "a red flower", "blue fish"], 1, "«She paints a red flower on a grey wall»."],
    ["detail", "How many painters are there on Thursday?", ["five", "ten", "twenty"], 2, "«On Thursday there are twenty»."],
    ["tf", "At the start, people in the town often sing.", TF, 1, "«They don't smile. They don't sing»."],
    ["find", "Знайди слово, яке означає «пензель».", ["brush", "paint", "wall"], 0, "«she gives her a brush»."],
    ["why", "Чому місто тепер називається Colour Town?", ["Там продають фарби", "Воно стало кольоровим", "Так назвав мер"], 1, "У неділю місто вже «red, yellow, blue, green and orange»."]
  ] },
  { id: "s-a1-bear", lvl: "A1", emo: "🐻", title: "The bear who couldn't sleep", text:
`It is winter in the forest. It is cold and there is a lot of snow. All the bears are asleep. They sleep in their caves from November to March.

But one young bear, Bruno, can't sleep. He closes his eyes. He counts to one hundred. He opens his eyes. He is not tired.

"What can I do?" he asks. He goes out of his cave. The forest is white and very quiet. He sees a rabbit. "Hello, Rabbit! Can you help me? I can't sleep." The rabbit laughs. "Bears sleep in winter. Drink some warm milk!" But Bruno has no milk.

Then he sees an owl in a tree. "Owl, I can't sleep. Can you help me?" The owl says, "Read a book. Books are good for sleep." But Bruno can't read.

Then he sees his grandmother's cave. Grandma Bear is asleep, but she opens one eye. "Bruno? Why are you here?" "I can't sleep, Grandma." Grandma Bear smiles. "Come here, little one."

Bruno lies next to her. It is warm. Grandma sings an old, old song, very quietly. It is a song about spring, about flowers and honey.

Bruno listens. His eyes close. In one minute he is asleep. He sleeps for three months, and he dreams about honey.`,
  q: [
    ["main", "Про що казка?", ["Ведмежа не може заснути і шукає допомоги", "Ведмідь шукає мед узимку", "Кролик і сова сваряться"], 0, "Бруно питає кролика, сову і бабусю, і тільки бабусина пісня допомагає."],
    ["detail", "When do bears sleep?", ["from June to August", "from November to March", "only at night"], 1, "«They sleep in their caves from November to March»."],
    ["tf", "Bruno can read books.", TF, 1, "«But Bruno can't read»."],
    ["detail", "What does the rabbit say?", ["Read a book", "Drink some warm milk", "Sing a song"], 1, "Кролик: «Drink some warm milk!». Книжку радить сова."],
    ["find", "Знайди слово, яке означає «печера».", ["cave", "tree", "snow"], 0, "«They sleep in their caves»."],
    ["why", "Чому Бруно нарешті засинає?", ["Він випив молока", "Бабуся тихо співає і йому тепло", "Сова прочитала книжку"], 1, "«It is warm. Grandma sings an old, old song, very quietly»."]
  ] },
  { id: "s-a1-website", lvl: "A1", emo: "💻", title: "A website for Grandpa", text:
`Grandpa Joe has a small bakery. He makes very good bread. He makes cakes, too, and cookies with chocolate. But the bakery is in a small, quiet street. Not many people come.

"I want more customers," says Grandpa Joe. "But I am old. I don't know computers."

His granddaughter, Kira, is nineteen. She studies web development. "Grandpa," she says, "I can make a website for you!" "A website? For bread?" Grandpa laughs. "Yes!" says Kira.

On Saturday Kira comes with her laptop. She takes photos of the bread, the cakes and the cookies. The photos are beautiful. Then she writes the text: "Grandpa Joe's Bakery. Fresh bread every morning. Open from 7 to 6, every day but Monday."

Kira makes the website. It is orange and brown, like bread. There is a map, and there is a button: "Order a cake".

On Monday the website is online. On Tuesday three people come to the bakery. On Wednesday ten people come. On Friday there is a long line in the street!

"Kira," says Grandpa Joe, "I can't make bread fast enough!" Kira smiles. "Then I can help you in the bakery, too." Now on Saturdays they make bread together, and every Saturday Grandpa Joe teaches Kira one old recipe.`,
  q: [
    ["main", "Про що історія?", ["Онука зробила сайт, і в пекарню прийшло багато людей", "Дідусь вчиться програмувати", "Пекарня закривається"], 0, "Після сайту людей стало так багато, що з'явилася черга."],
    ["detail", "How old is Kira?", ["nine", "nineteen", "ninety"], 1, "«Kira, is nineteen»."],
    ["tf", "The bakery is open on Monday.", TF, 1, "«every day but Monday» — щодня, крім понеділка."],
    ["detail", "What colours is the website?", ["orange and brown", "blue and white", "green and yellow"], 0, "«It is orange and brown, like bread»."],
    ["find", "Знайди слово, яке означає «покупці, клієнти».", ["customers", "cookies", "photos"], 0, "«I want more customers»."],
    ["mean", "«There is a long line in the street» означає…", ["На вулиці довга лінія фарби", "На вулиці довга черга", "Вулиця дуже довга"], 1, "Line тут = черга з людей."]
  ] },

  /* ---------------- A2 stories ---------------- */
  { id: "s-a2-key", lvl: "A2", emo: "🗝️", title: "The key under the stairs", text:
`When Anna moved into her new flat, she found a small golden key under the stairs. It was old and a little dirty, and there was a tiny note on it: "For the person who listens."

Anna didn't understand. She put the key in her pocket and forgot about it.

A week later, she couldn't sleep. It was two o'clock in the morning, and the building was very quiet. Then she heard something. It was music, soft and beautiful, like a piano, but very far away. It came from the wall.

Anna got up and walked along the corridor. The music was louder near an old door at the end. She had never noticed this door before. It had a small golden lock.

She remembered the key. Her hands were shaking a little when she opened the door. Behind it there was a tiny room with a window, a chair and an old piano. Nobody was there, but on the piano there was a notebook full of songs. They were written by hand. The first page said: "My songs. Please play them. Margaret, 1962."

Anna asked her neighbours about Margaret. An old man on the first floor remembered her. "She was a music teacher," he said. "She lived in your flat for fifty years. She played every night. We all loved it. When she died, nobody played anymore."

Anna could play the piano a little. She was not very good, but she practised every evening. After a month, she could play three of Margaret's songs.

Now, on Friday evenings, Anna opens the little door and plays. The neighbours come out of their flats and sit on the stairs to listen. The old man always sits closest. Sometimes, he closes his eyes and smiles.`,
  q: [
    ["main", "Про що історія?", ["Анна знайшла кімнату з піаніно і повернула музику в будинок", "Анна загубила ключ від квартири", "Сусіди скаржаться на гучну музику"], 0, "Ключ відкрив кімнату Маргарет, і тепер Анна грає її пісні для сусідів."],
    ["detail", "What was written on the note?", ["For Margaret", "For the person who listens", "Don't open the door"], 1, "«there was a tiny note on it: \"For the person who listens.\"»"],
    ["tf", "Anna saw the old door on her first day in the flat.", TF, 1, "«She had never noticed this door before» — раніше вона її не помічала."],
    ["detail", "What was Margaret's job?", ["a piano seller", "a music teacher", "a writer"], 1, "«She was a music teacher»."],
    ["find", "Знайди слово, яке означає «займалася, тренувалася».", ["practised", "remembered", "noticed"], 0, "«she practised every evening» — вона займалася щовечора."],
    ["why", "Чому сусіди сидять на сходах у п'ятницю?", ["Ліфт зламався", "Вони слухають, як Анна грає", "Вони чекають на Маргарет"], 1, "«The neighbours… sit on the stairs to listen»."]
  ] },
  { id: "s-a2-dragon", lvl: "A2", emo: "🐉", title: "The dragon who was afraid of fire", text:
`In the mountains above a small village there lived a young dragon called Ember. Ember was green and gold, with big soft wings. He was bigger than a horse and stronger than ten men. But he had a secret: he was afraid of fire.

All the other dragons could breathe fire. They were proud of it. Every spring there was a competition: which dragon could make the biggest and hottest fire? Ember never took part. When he tried to breathe fire, only a little smoke came out of his nose, and he started coughing.

The other dragons laughed at him. "A dragon without fire is like a bird without wings," his older brother said. Ember felt very small, although he was very big.

So Ember flew away to the village. The people were afraid at first, but Ember was gentle. He carried heavy stones for a new bridge. He took the children up into the sky on his back. He was happier there than in the mountains.

One dry summer, there was a terrible fire in the forest near the village. The other dragons watched from the mountains. Fire was their friend; they didn't know how to stop it.

But Ember knew a lot about fire, because he had always been afraid of it. He knew how it moved and what it liked. He flew to the lake, filled his big mouth with water and dropped it on the flames. Again and again, a hundred times. The villagers dug ditches. Together, they stopped the fire before it reached the houses.

The next spring, there was a new competition in the village: not for fire, but for help. Ember won it easily. And his brother, for the first time, asked him to teach him something.`,
  q: [
    ["main", "Головна думка казки?", ["Наша «слабкість» може стати силою", "Дракони завжди злі", "Літо небезпечне"], 0, "Саме страх перед вогнем навчив Ембера розуміти вогонь, і він урятував село."],
    ["detail", "What happened when Ember tried to breathe fire?", ["a big flame came out", "only a little smoke came out", "water came out"], 1, "«only a little smoke came out of his nose»."],
    ["tf", "Ember was smaller than a horse.", TF, 1, "«He was bigger than a horse» — більший за коня."],
    ["detail", "Where did Ember get the water?", ["from the river", "from the lake", "from the sea"], 1, "«He flew to the lake, filled his big mouth with water»."],
    ["mean", "«He was gentle» означає, що він був…", ["лагідний, обережний", "злий", "лінивий"], 0, "Gentle = лагідний, м'який. Тому люди перестали боятися."],
    ["why", "Чому інші дракони не зупинили пожежу?", ["Вони спали", "Вогонь їхній друг, і вони не знали, як його зупинити", "Вони були в селі"], 1, "«Fire was their friend; they didn't know how to stop it»."]
  ] },
  { id: "s-a2-bug", lvl: "A2", emo: "🐞", title: "The bug in the code", text:
`Sofia was a junior web developer. It was her third week at a small company that made websites for restaurants. She liked the job, but she was always a little nervous. Her team leader, Mark, was very clever and very busy.

On Thursday evening, Sofia added a new feature to a pizza restaurant's website: a button that said "Order now". She tested it twice. It worked. She went home happy.

On Friday morning her phone rang at seven o'clock. It was Mark. "Sofia, the pizza website is broken. When people click 'Order now', the page shows a picture of a cat."

Sofia felt sick. A cat? She opened her laptop. It was true. Instead of the order form, there was a big photo of a cat in a pizza box. She remembered: on Wednesday, she had used that photo to test a page, for fun. She had forgotten to remove it.

She was sure she would lose her job. She fixed the button in ten minutes, but she was still afraid when she arrived at the office.

Mark was waiting for her. He wasn't angry. He was smiling. "Look at this," he said, and showed her his screen. The restaurant had sent a message: "Our customers loved the cat! Two hundred people shared it online. We got more orders this morning than in the whole last month. Can we keep the cat?"

Sofia didn't know what to say. Mark laughed. "Everybody makes mistakes," he said. "The important thing is that you fixed it fast and told the truth. But next time, please, test on a copy, not on the real website."

Now the pizza website has a small cat in the corner. Its name is Bug.`,
  q: [
    ["main", "Про що історія?", ["Помилка розробниці несподівано принесла користь", "Як готувати піцу", "Софію звільнили з роботи"], 0, "Кіт на сайті став популярним, і ресторан отримав більше замовлень."],
    ["detail", "What did the page show instead of the order form?", ["a pizza", "a photo of a cat", "an error message"], 1, "«the page shows a picture of a cat»."],
    ["tf", "Mark was very angry with Sofia.", TF, 1, "«He wasn't angry. He was smiling»."],
    ["detail", "How long did it take Sofia to fix the button?", ["two hours", "ten minutes", "one day"], 1, "«She fixed the button in ten minutes»."],
    ["find", "Знайди слово, яке означає «помилки».", ["mistakes", "orders", "features"], 0, "«Everybody makes mistakes» — усі помиляються."],
    ["why", "Чому Mark каже тестувати «on a copy»?", ["Щоб не ламати справжній сайт", "Бо копія швидша", "Бо ресторан так попросив"], 0, "Тестувати на копії безпечно: справжній сайт бачать клієнти."]
  ] },
  { id: "s-a2-shoes", lvl: "A2", emo: "👟", title: "The red shoes of the city runner", text:
`Every morning at six o'clock, an old woman ran past my window. She was small and thin, with white hair, and she always wore bright red running shoes. In the rain, in the snow, in the summer heat, she ran. I started to call her "the city runner".

I was twenty-eight and I didn't do any sport. I was always tired. I worked at a computer all day and watched series all evening. I often thought, "Tomorrow I will start running." But tomorrow never came.

One morning in March I saw that the old woman was not running. She was sitting on a bench near my house, and she looked sad. I went out. "Are you OK?" I asked.

"My knee hurts," she said. "The doctor says I can't run for two months. I have run every day for forty years. I don't know what to do with my mornings now."

I don't know why, but I said, "Then teach me. I want to start, but I never do."

She looked at me for a long time, and then she laughed. "All right. Tomorrow at six. Don't be late."

So every morning she walked with her stick, and I ran slowly next to her. She told me how to breathe, how to start slowly, how to listen to my body. She was a strict teacher. When I wanted to stop, she said, "One more street."

After two months her knee was better. Now we run together. She is seventy-six and she is still faster than me. Last week she gave me a present: a pair of bright red running shoes.`,
  q: [
    ["main", "Про що історія?", ["Літня бігунка навчила оповідача бігати", "Як купити кросівки", "Лікар забороняє бігати"], 0, "Поки в неї боліло коліно, вона тренувала оповідача, а тепер вони бігають разом."],
    ["detail", "What colour were her shoes?", ["white", "red", "black"], 1, "«she always wore bright red running shoes»."],
    ["tf", "At the start, the narrator did a lot of sport.", TF, 1, "«I didn't do any sport. I was always tired»."],
    ["detail", "How long has the woman run every day?", ["for forty years", "for four years", "for two months"], 0, "«I have run every day for forty years»."],
    ["mean", "«She was a strict teacher» означає, що вона була…", ["суворою вчителькою", "смішною вчителькою", "лінивою вчителькою"], 0, "Strict = суворий, вимогливий: «One more street»."],
    ["why", "Чому жінка не бігала в березні?", ["Була зима", "У неї боліло коліно", "Вона переїхала"], 1, "«My knee hurts… I can't run for two months»."]
  ] },
  { id: "s-a2-letters", lvl: "A2", emo: "✉️", title: "Letters to the future", text:
`When Oliver was twelve, his teacher gave the class an unusual task. "Write a letter to yourself," she said, "to the person you will be in fifteen years. I will keep the letters and send them to you." Oliver thought it was a silly idea, but he wrote a short letter, put it in an envelope and forgot about it.

Fifteen years later, Oliver was twenty-seven. He lived in a big city and worked in a bank. His job was well paid, but boring. Every day was the same. He was not unhappy, but he was not happy either.

One evening he found an old envelope in his post box. The handwriting was very bad. It was his own, from when he was a child.

He opened it. The letter said: "Hello, future me! Do you still draw dragons? I hope you are an artist now. I hope you live near the sea. I hope you have a dog called Rocket. If you don't, why not? Please don't forget about the dragons. From Oliver, 12."

Oliver sat on the floor of his kitchen and read the letter five times. He hadn't drawn anything for ten years. He didn't have a dog. He lived very far from the sea.

The next day, he bought a sketchbook and some pencils. He drew a dragon on the train to work. It was not very good, but he enjoyed it more than anything for a long time. He started drawing every day on the train.

Two years later, Oliver still works at the bank, but only three days a week. On the other days, he illustrates children's books. He has a dog called Rocket. They don't live near the sea yet, but they are saving money for a small house there. And on Oliver's desk, there is a new envelope: a letter to himself at forty.`,
  q: [
    ["main", "Про що історія?", ["Лист від себе в дитинстві змінив життя Олівера", "Олівер шукає роботу в банку", "Учителька загубила листи"], 0, "Після листа Олівер знову почав малювати, завів собаку і змінив роботу."],
    ["detail", "How old was Oliver when he wrote the letter?", ["twelve", "fifteen", "twenty-seven"], 0, "«When Oliver was twelve…»"],
    ["tf", "Oliver liked his job at the bank very much.", TF, 1, "«His job was well paid, but boring»."],
    ["detail", "What did the boy want the dog to be called?", ["Dragon", "Rocket", "Oliver"], 1, "«I hope you have a dog called Rocket»."],
    ["find", "Знайди слово, яке означає «конверт».", ["envelope", "sketchbook", "handwriting"], 0, "«put it in an envelope»."],
    ["mean", "«They are saving money» означає…", ["вони витрачають гроші", "вони відкладають гроші", "вони шукають гроші"], 1, "Save money = відкладати, заощаджувати."]
  ] },
  { id: "s-a2-moon", lvl: "A2", emo: "🌙", title: "The girl who sold the moon", text:
`Long ago, in a city by the sea, there lived a clever girl called Zara. Her family was poor, and they sold fish at the market. Zara wanted to help them, but nobody wanted to buy fish from a child.

In the same city there lived a very rich man, Lord Gold. He had everything: a palace, a hundred horses, a garden with golden trees. But he was always bored. "I want something that nobody else has," he said every day.

One evening Zara went to his palace. "My lord," she said, "I can sell you the moon."

Lord Gold laughed. "The moon? Nobody can sell the moon!"

"I can," said Zara. "Come to the beach tonight. If you like it, pay me one bag of silver. If not, you pay nothing."

At midnight Lord Gold came to the beach. The sea was very calm, like a mirror. Zara had put a big round bowl of water on the sand. In the water there was the moon: white, bright and perfect.

"Here is your moon," said Zara. "You can look at it every night. And you can take it home in this bowl."

Lord Gold looked at the moon in the bowl, and then at the moon in the sky, and then at the moon on the quiet sea. For the first time in years, he was not bored. He sat on the sand for a long time and didn't speak.

"You didn't sell me the moon," he said at last. "You sold me a way to see it." And he paid her two bags of silver, not one.

After that, every month, Lord Gold came to the beach on the night of the full moon. And Zara's family opened a small shop with the money. Its name was The Moon and Fish.`,
  q: [
    ["main", "Головна думка казки?", ["Розум і уява можуть бути ціннішими за багатство", "Місяць можна купити", "Рибу продавати важко"], 0, "Заара «продала» не місяць, а новий погляд на красу, і багатий перестав нудьгувати."],
    ["detail", "What did the family sell at the market?", ["bread", "fish", "silver"], 1, "«they sold fish at the market»."],
    ["tf", "Lord Gold was always happy.", TF, 1, "«But he was always bored»."],
    ["detail", "How much did Lord Gold pay at the end?", ["one bag of silver", "two bags of silver", "nothing"], 1, "«he paid her two bags of silver, not one»."],
    ["find", "Знайди слово, яке означає «миска».", ["bowl", "mirror", "palace"], 0, "«a big round bowl of water»."],
    ["why", "Чому море було «like a mirror»?", ["Воно було дуже спокійним", "Воно було брудним", "Була буря"], 0, "«The sea was very calm, like a mirror» — спокійна вода відбиває, як дзеркало."]
  ] },
  { id: "s-a2-band", lvl: "A2", emo: "🎸", title: "The band in the garage", text:
`There were four of them: Kit played the guitar, Dan played the drums, Lucy played the bass, and Omar sang. They were sixteen, and they practised in Dan's garage every Saturday. Their band was called Rainy Tuesday. Nobody knew why.

They were not very good. Dan played too fast, Lucy often forgot the notes, and the neighbours complained about the noise. But they loved it more than anything.

One day Omar saw a poster: "School Music Competition. First prize: a day in a real recording studio." "We have to try!" he said. The others were not so sure. "We only know three songs," said Lucy. "And one of them is very bad," said Kit.

They decided to write a new song. It was harder than they thought. For two weeks they argued. Kit wanted a rock song. Lucy wanted something slow. Dan wanted it to be loud. Omar wanted it to be about the sea, although he had never seen the sea.

Then one evening the electricity went off in the whole street. The garage was dark. Kit took an acoustic guitar and started to play something quiet. Lucy found a melody on her bass. Dan played softly on a box with his hands. And Omar, in the dark, sang about the thing they all knew best: being sixteen, being a bit lost, and having friends in a cold garage.

When the lights came back, they had a song.

They didn't win the competition. They came third. But a music teacher from another school came to talk to them after the show. "That song," she said, "made me remember my first band. Don't stop." They didn't stop. Rainy Tuesday still plays on Saturdays, but now in a bigger garage.`,
  q: [
    ["main", "Про що історія?", ["Підлітковий гурт пише свою першу справжню пісню", "Як виграти конкурс", "Як зробити гараж студією"], 0, "Гурт довго сперечався, але в темряві разом написав щиру пісню."],
    ["detail", "Who played the drums?", ["Kit", "Dan", "Omar"], 1, "«Dan played the drums»."],
    ["tf", "The band won first prize.", TF, 1, "«They didn't win the competition. They came third»."],
    ["why", "Чому в гаражі стало темно?", ["Вони вимкнули світло", "У всій вулиці зникло електрика", "Була ніч"], 1, "«the electricity went off in the whole street»."],
    ["find", "Знайди слово, яке означає «скаржилися».", ["complained", "argued", "practised"], 0, "«the neighbours complained about the noise»."],
    ["mean", "«Don't stop» вчителька сказала, бо…", ["їй не сподобалось", "пісня її зворушила і вона хоче, щоб вони грали далі", "вони грали занадто довго"], 1, "Пісня нагадала їй про її перший гурт — це підтримка."]
  ] }
  ];
  /* shuffle answer options (stable per question), keep True/False order */
  const h = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  S.forEach(t => t.q.forEach((q, i) => { if (q[0] === "tf") return; const o = q[2].map((v, k) => [v, k]); let r = h(t.id + i);
    for (let k = o.length - 1; k > 0; k--) { r = (r * 1103515245 + 12345) >>> 0; const j = (r >>> 16) % (k + 1); [o[k], o[j]] = [o[j], o[k]]; }
    q[3] = o.findIndex(x => x[1] === q[3]); q[2] = o.map(x => x[0]); }));
  window.READ_TEXTS = (window.READ_TEXTS || []).concat(S.map(t => Object.assign({ story: true }, t)));
})();
