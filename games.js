/* games.js — game-world stories for Lana: original heroes and worlds in the style of popular games
   (big crime-city open worlds, monster hunters, cyberpunk cities, wild islands, parkour through history).
   Real game names are only mentioned as facts; all characters and plots here are original. Added to READ_TEXTS with game:true. */
(() => {
  const TF = ["True", "False"];
  const G = [
  { id: "g-a1-wait", lvl: "A1", emo: "🌴", genre: "city", title: "Waiting for the big game", text:
`My name is Dana. I am twenty and I love video games. My favourite games are big open-world games. In these games you can go anywhere: you can drive a car, swim in the sea, walk in the city and talk to people.

Right now everybody is waiting for a new game: GTA 6. It is a very big game. The city in the game is sunny and hot, with palm trees, beaches and very tall buildings. My friends and I watch the trailer again and again.

"Look at the cars!" says my friend Leo. "Look at the sea!" says my friend Mia. I look at the small things: the shop windows, the people on the beach, the birds in the sky. I love the details.

I can't buy the game now. It is not in the shops yet. So I save money every week. I put five euros in a box. The box is red and it says "GAME" on it.

When the game comes out, we want to play it together. Leo wants to drive fast cars. Mia wants to take photos of the city. And me? I want to walk on the beach at sunset and listen to the radio in the game. Maybe that is strange, but I think the city is the best part.`,
  q: [
    ["main", "Про що текст?", ["Дана з друзями чекає на нову велику гру", "Дана працює в магазині ігор", "Дана подорожує до моря"], 0, "Увесь текст про очікування GTA 6 і плани, як грати разом."],
    ["detail", "What is the city in the game like?", ["cold and snowy", "sunny and hot", "dark and rainy"], 1, "«The city in the game is sunny and hot, with palm trees…»"],
    ["tf", "Dana can buy the game today.", TF, 1, "«I can't buy the game now. It is not in the shops yet»."],
    ["detail", "How much money does Dana save every week?", ["five euros", "fifteen euros", "fifty euros"], 0, "«I put five euros in a box»."],
    ["find", "Знайди слово, яке означає «деталі, дрібниці».", ["details", "trailer", "windows"], 0, "«I love the details»."],
    ["why", "Що Дана хоче робити в грі?", ["Швидко їздити", "Гуляти пляжем на заході сонця і слухати радіо", "Фотографувати машини"], 1, "«I want to walk on the beach at sunset and listen to the radio in the game»."]
  ] },
  { id: "g-a2-hunter", lvl: "A2", emo: "⚔️", genre: "fantasy", title: "The monster hunter and the little village", text:
`In a dark fantasy world, far from the big cities, there lived a monster hunter called Rowan. He had white hair, two swords on his back and a horse called Ash. People were afraid of him, because he looked dangerous. But they needed him, because there were monsters in the forests.

One rainy evening Rowan came to a small village. On the door of the inn there was a paper: "Help! Something takes our sheep at night. 200 coins to the hunter who stops it."

Rowan took the paper and talked to the villagers. A farmer said the monster was big and grey. An old woman said it had red eyes. A boy said it cried at night, like a child. Nobody agreed.

That night Rowan waited in the field with his silver sword. At midnight a huge grey shape came out of the trees. It had red eyes, and it was big, but it didn't attack. It took a sheep and ran back into the forest.

Rowan followed it to a cave. Inside, he saw three small monster babies. They were hungry. Their mother was only looking for food, because hunters had destroyed her home in the mountains.

Rowan didn't use his sword. The next morning he went back to the village and made a plan. The villagers moved their old sheep to a field near the forest, and Rowan showed the mother monster a new valley with many wild goats, far from people.

The farmer was angry. "We paid you to kill it!" he shouted. Rowan smiled. "You paid me to stop it. It's stopped." He took only half of the money and rode away in the rain.`,
  q: [
    ["main", "Про що історія?", ["Мисливець на чудовиськ розв'язав проблему без убивства", "Фермер продає овець", "Хлопчик шукає свого коня"], 0, "Роуен зрозумів, що чудовисько — мама з малими, і знайшов мирне рішення."],
    ["detail", "What was the name of Rowan's horse?", ["Ash", "Rowan", "Silver"], 0, "«a horse called Ash»."],
    ["tf", "All the villagers described the monster in the same way.", TF, 1, "«Nobody agreed» — кожен описав по-різному."],
    ["why", "Чому мама-чудовисько брала овець?", ["Вона була зла", "Вона шукала їжу для голодних малят", "Їй подобалось лякати людей"], 1, "«Their mother was only looking for food»."],
    ["find", "Знайди слово, яке означає «корчма, заїжджий двір».", ["inn", "cave", "field"], 0, "«On the door of the inn there was a paper»."],
    ["mean", "«You paid me to stop it. It's stopped.» означає…", ["Завдання виконано, хоч і не так, як очікували", "Він відмовляється працювати", "Він хоче більше грошей"], 0, "Він виконав умову — овець більше не крадуть."]
  ] },
  { id: "g-a2-stream", lvl: "A2", emo: "🎮", genre: "stream", title: "My first game stream", text:
`Last Friday I did something new: I streamed a game online for the first time. I was very nervous. I had a new microphone, a small camera and a cup of tea next to my keyboard.

I chose a game about a wild tropical island, a bit like Far Cry. In the game you arrive on an island, you have no weapons and no map, and you must survive. You find food, build a small house and help the people in the villages.

At first, only two people watched: my sister and my best friend. I said, "Hello, everybody!" and my sister wrote in the chat: "Hi! You look scared 😂". That was true.

Then I started to play, and I forgot about the camera. I talked about everything: the colours of the jungle, the music, the funny birds that stole my fruit. I explained new words in English, because my friend is learning English too. "This is a waterfall. This is a bridge. Oh no, this is a crocodile!"

After an hour, there were twenty-three people in the chat. Some of them were from other countries. A girl from Brazil wrote: "Your English is so clear! Can you explain the word 'survive'?" I explained it: survive means to stay alive when things are dangerous.

At the end, I was tired but happy. I didn't win the game. I didn't even build my house, because a storm destroyed it. But I learned something important: games are more fun when you share them. Next Friday I want to stream again, and this time I want to explain ten new words.`,
  q: [
    ["main", "Про що текст?", ["Перший ігровий стрім авторки і те, що він їй дав", "Як купити мікрофон", "Як перемогти в грі про острів"], 0, "Вона стрімила вперше, пояснювала англійські слова і зрозуміла, що ділитися веселіше."],
    ["detail", "How many people watched after an hour?", ["two", "twenty-three", "thirty-two"], 1, "«After an hour, there were twenty-three people in the chat»."],
    ["tf", "The streamer built a house in the game.", TF, 1, "«I didn't even build my house, because a storm destroyed it»."],
    ["detail", "What does 'survive' mean in the text?", ["to stay alive when things are dangerous", "to win a game", "to swim in the sea"], 0, "«survive means to stay alive when things are dangerous»."],
    ["find", "Знайди слово, яке означає «водоспад».", ["waterfall", "bridge", "jungle"], 0, "«This is a waterfall»."],
    ["why", "Чому вона пояснювала слова англійською?", ["Так вимагала гра", "Її подруга теж вчить англійську", "Вона вчителька"], 1, "«because my friend is learning English too»."]
  ] },
  { id: "g-b1-neon", lvl: "B1", emo: "🌃", genre: "cyber", title: "Neon rain", text:
`In the year 2088, the city of Neo Lumen never sleeps. Its towers are so tall that the streets below are always dark, lit only by neon signs in pink, blue and acid green. It rains almost every night, and the rain reflects the lights like a broken rainbow.

Kai is a netrunner: a hacker who can connect her mind directly to the city's network. She lives in a tiny flat above a noodle bar, and she earns money by finding information for people who can't find it themselves. Like most people in Neo Lumen, she has a few cyber-implants: an eye that can zoom and record, and a small port behind her ear.

One night, a nervous old man came to the noodle bar. He was a street musician, and his guitar had been stolen. It wasn't valuable, he said, but it had belonged to his late wife. The police had laughed at him. In Neo Lumen, nobody cares about an old guitar.

Kai should have said no. There was no money in it. But she remembered her own grandfather, who used to play old songs on a real piano, and she agreed.

She connected to the network and followed the guitar's trail through hundreds of cameras: a stolen-goods shop, a delivery drone, a warehouse owned by a big corporation. The corporation was collecting old instruments, she discovered, and scanning them to create "authentic" sounds for its music AI. The real instruments would then be destroyed.

Kai couldn't fight a corporation. But she could do something better. She found the warehouse's delivery schedule and changed one small line of code. The next morning, a drone landed in front of the noodle bar and politely delivered a box. Inside was the old guitar.

That night, under the neon rain, the old man played for everyone in the street. It was the first real music some of the kids had ever heard. Kai listened from her window and thought that, in a city of machines, a few honest sounds were worth protecting.`,
  q: [
    ["main", "Про що історія?", ["Хакерка в кіберпанк-місті повернула старому музиканту гітару", "Корпорація будує нову вежу", "Поліція ловить хакерів"], 0, "Кай простежила гітару і хитрістю повернула її власнику."],
    ["detail", "Where does Kai live?", ["in a tower", "above a noodle bar", "in a warehouse"], 1, "«She lives in a tiny flat above a noodle bar»."],
    ["tf", "Kai was paid a lot of money for this job.", TF, 1, "«There was no money in it»."],
    ["detail", "Why was the corporation collecting old instruments?", ["to sell them in shops", "to scan their sounds for a music AI", "to give them to musicians"], 1, "«scanning them to create "+"\"authentic\""+" sounds for its music AI»."],
    ["find", "Знайди слово, яке означає «склад».", ["warehouse", "implant", "schedule"], 0, "«a warehouse owned by a big corporation»."],
    ["why", "Чому Кай погодилась допомогти?", ["Їй добре заплатили", "Вона згадала свого дідуся, який грав старі пісні", "Поліція попросила"], 1, "«she remembered her own grandfather, who used to play old songs on a real piano»."]
  ] },
  { id: "g-b1-island", lvl: "B1", emo: "🏝️", genre: "jungle", title: "The island that fought back", text:
`When the plane crashed into the sea near Isla Verde, Tom thought it was the end. He woke up on a white beach with a broken phone, a bottle of water and a terrible headache. Around him there was only jungle, loud with birds he had never heard before.

Isla Verde looked like paradise, but it had a problem. A man called the Colonel controlled the island with his private army. He was cutting down the jungle to build a huge luxury resort, and he forced the local people to work for him. Anyone who said no lost their home.

Tom wasn't a soldier. He was a graphic designer from Manchester who had never even been camping. But a local woman, Luz, found him on the beach and took him to her village. There, he learned to survive: how to find clean water, which plants could be eaten and which ones could kill you, how to move quietly through the trees.

Luz and her friends were planning to resist the Colonel, but they had no weapons and no plan. Tom realised that he could help in his own way. He knew how to design things that people notice.

Together, they painted huge messages on the rocks and roofs that could be seen from the sky. They filmed the destroyed forest and the workers' camps on an old camera, and Tom found a way to send the videos from the Colonel's own radio tower one night. Within a week, journalists from all over the world were talking about Isla Verde.

The Colonel's investors disappeared one by one. Nobody wanted their name connected to the scandal. Without money, his army left the island, and the resort was never finished.

Tom stayed for six months. When a boat finally came to take him home, Luz gave him a small wooden bird. "So you remember us," she said. He didn't need it. He had already decided to come back.`,
  q: [
    ["main", "Про що історія?", ["Звичайний дизайнер допоміг острову перемогти тирана без зброї", "Як побудувати курорт", "Як вижити після авіакатастрофи без допомоги"], 0, "Том і Лус використали розголос: повідомлення, відео, журналісти."],
    ["detail", "What was Tom's job?", ["a soldier", "a graphic designer", "a journalist"], 1, "«He was a graphic designer from Manchester»."],
    ["tf", "Tom had a lot of camping experience.", TF, 1, "«had never even been camping»."],
    ["detail", "How did they send the videos?", ["by post", "from the Colonel's own radio tower", "on a boat"], 1, "«send the videos from the Colonel's own radio tower»."],
    ["find", "Знайди слово, яке означає «інвестори».", ["investors", "journalists", "workers"], 0, "«The Colonel's investors disappeared one by one»."],
    ["why", "Чому армія Полковника пішла з острова?", ["Її перемогли в бою", "Без грошей інвесторів він не міг їй платити", "Почався шторм"], 1, "«Without money, his army left the island»."]
  ] },
  { id: "g-b2-leap", lvl: "B2", emo: "🦅", genre: "history", title: "The leap of faith", text:
`Florence, 1494. From the top of the cathedral's dome, the whole city looked like a painting: red roofs, narrow streets, the silver line of the river, the hills beyond. Livia had climbed up here every night since she was twelve, when her father, a builder, had shown her the secret paths across the rooftops. Now she was nineteen, and the rooftops were her real home.

By day, Livia worked as an assistant in a painter's workshop, grinding colours and preparing canvases. By night, she belonged to a small, secret group who called themselves the Hidden Ones. They didn't fight for kings or for the church. Their aim was simpler and more dangerous: to protect knowledge from people who wanted to control it.

That autumn, a powerful preacher had convinced half of Florence that art and books were sinful. His followers went from house to house collecting paintings, musical instruments, poems and mirrors, and burning them in huge fires in the main square. Livia's own master had lost a year of work in one night.

The Hidden Ones learned that the next fire would include the only copy of a book written by a famous scientist — notes on flight, anatomy and machines, years ahead of their time. It was being kept in a locked tower, guarded day and night.

The plan was Livia's. The guards watched the stairs and the doors, but nobody watched the sky. She climbed the bell tower of a nearby church, waited until the bells covered every sound, and jumped — a long, falling leap into a cart of straw parked below the tower window, exactly where a friend had left it.

She replaced the notebook with a copy of a boring book of sermons, wrapped in the same leather. The next day, the preacher's followers burned the sermons with great enthusiasm.

The scientist's notes are still lost, officially. But in a quiet library in another country, a certain notebook is kept in a locked drawer, and on its first page someone has drawn, very small, a bird with open wings.`,
  q: [
    ["main", "Про що історія?", ["Дівчина-паркурниця з таємного братства врятувала цінну книгу від спалення", "Художник малює собор", "Проповідник будує нову церкву"], 0, "Лівія стрибнула з дзвіниці й підмінила зошит науковця."],
    ["detail", "What did Livia do during the day?", ["She worked in a painter's workshop", "She was a guard", "She sold books"], 0, "«By day, Livia worked as an assistant in a painter's workshop»."],
    ["tf", "The Hidden Ones fought for the king.", TF, 1, "«They didn't fight for kings or for the church»."],
    ["detail", "What did Livia put in place of the notebook?", ["an empty box", "a book of sermons", "a painting"], 1, "«She replaced the notebook with a copy of a boring book of sermons»."],
    ["mean", "«nobody watched the sky» означає, що…", ["охорона не очікувала атаки згори", "небо було хмарним", "ніхто не вірив у Бога"], 0, "Охорона стерегла сходи і двері, а Лівія прийшла дахами й стрибком."],
    ["why", "Чому Лівія стрибнула саме тоді, коли дзвонили дзвони?", ["Так було красиво", "Дзвони заглушали всі звуки", "Це був сигнал для друзів"], 1, "«waited until the bells covered every sound»."]
  ] },
  { id: "g-b2-contract", lvl: "B2", emo: "🐺", genre: "fantasy", title: "The contract on the frozen lake", text:
`The notice nailed to the tavern door had been written by someone who could barely spell: "Ice spirit on the lake. Fishermen gone. Reward large." Mara tore it down, folded it carefully and went inside to find whoever had written it.

She had been a monster hunter for eleven years, long enough to know that most monsters were simply animals that had been pushed too far, and that "reward large" usually meant "reward small, paid late". The silver blade on her back had been forged in a mountain school that no longer existed; the steel one was for people, and she had used it more often than she liked to admit.

The village elder, a thin man with frightened eyes, explained the situation. Since the first frost, three fishermen had walked onto the frozen lake at night and never returned. Their families had heard singing — a woman's voice, beautiful and very sad — coming from the middle of the ice.

Mara spent two days asking questions. She learned that, ten winters earlier, a young woman from the village had drowned in the lake. Officially it had been an accident. Unofficially, nobody liked to talk about it. The three missing fishermen, she noticed, had all been friends at the time. The elder had been the fourth.

On the third night she walked out onto the ice alone and waited. The singing began at midnight. A pale figure rose from a crack in the ice, and Mara recognised the shape of grief rather than hunger. She did not draw her silver sword. Instead, she spoke the woman's name, which she had found in the village records, and told her that the truth would be heard.

The next morning, in front of the whole village, Mara made the elder confess what the four of them had done that winter. It was not her job to punish him. It was her job to end the haunting, and spirits, in her experience, rested only when the living stopped lying.

The singing stopped that night. Mara collected her reward, which was indeed small and paid late, and rode north before the snow closed the mountain roads.`,
  q: [
    ["main", "Про що історія?", ["Мисливиця на чудовиськ розкрила давній злочин і заспокоїла дух", "Рибалки ловлять рибу взимку", "Мара шукає нову школу мечників"], 0, "Дух заспокоївся, коли правду про смерть дівчини визнали."],
    ["detail", "How long had Mara been a monster hunter?", ["three years", "ten years", "eleven years"], 2, "«She had been a monster hunter for eleven years»."],
    ["tf", "Mara killed the ice spirit with her silver sword.", TF, 1, "«She did not draw her silver sword»."],
    ["detail", "Who was the fourth friend?", ["a fisherman's son", "the village elder", "the tavern owner"], 1, "«The elder had been the fourth»."],
    ["mean", "«reward large usually meant reward small, paid late» — це…", ["іронія Мари щодо обіцяних нагород", "правило гільдії", "помилка в оголошенні"], 0, "З досвіду вона знала, що великі обіцянки зазвичай не виконують."],
    ["why", "Чому дух нарешті заспокоївся?", ["Мара його перемогла", "Живі перестали брехати і правду визнали", "Озеро розтануло"], 1, "«spirits… rested only when the living stopped lying»."]
  ] },
  { id: "g-c1-worlds", lvl: "C1", emo: "🕹️", genre: "design", title: "How open worlds are built", text:
`When a new open-world game is announced — the long-awaited GTA 6, a new chapter of The Witcher, another Assassin's Creed set in a historical city — players tend to talk about size: how many square kilometres, how many hours of content, how many characters. Developers, interestingly, talk about something else. They talk about density, and about the illusion of life.

A modern open world is built by hundreds of people over many years. Level designers sketch the shape of the land, deciding where players will naturally walk and what will catch their eye. A tall tower in the distance, a column of smoke, a strange light on a hill — these "landmarks" are placed deliberately, so that curiosity, rather than a map marker, pulls the player forward.

Then come the environment artists, who fill the space with thousands of carefully chosen objects: broken fences, washing lines, graffiti, half-eaten meals on café tables. Each one is meant to suggest a story without telling it. Players rarely notice these details consciously, but they notice immediately when they are missing. A street without clutter feels like a film set.

The hardest part, many designers say, is making the world seem to continue when the player is not looking. Characters in the background follow daily routines: they go to work, buy groceries, shelter from the rain, argue with neighbours. In cyberpunk cities, neon signs flicker and advertisements react to passers-by; in fantasy villages, blacksmiths hammer and children chase chickens. Most of this is a carefully managed trick. Systems quietly switch characters on and off depending on where the camera is pointing, saving the computer's power for what you can actually see.

Writers, too, have adapted. Instead of one long story, many open worlds are full of small, optional stories — a lost dog, a love letter in a drawer, a quest that reveals something sad about a village's past. Players often remember these side stories long after they have forgotten the main plot.

For language learners, this design philosophy has an unexpected benefit. Because so much of the world is told through signs, notes, radio stations and overheard conversations, an open-world game can be a surprisingly rich source of everyday English — as long as you are willing to stop, look around and read the graffiti.`,
  q: [
    ["main", "Головна думка тексту?", ["Відкриті світи будують так, щоб вони здавалися живими, і це корисно для мови", "Чим більша гра, тим краща", "Розробники не люблять сайд-квести"], 0, "Розробники думають про «density» та «illusion of life», а деталі світу — джерело англійської."],
    ["detail", "What do level designers use to pull players forward?", ["map markers", "landmarks like towers or smoke", "loud music"], 1, "«these "+"\"landmarks\""+" are placed deliberately, so that curiosity… pulls the player forward»."],
    ["tf", "Players always consciously notice small details in the world.", TF, 1, "«Players rarely notice these details consciously, but they notice immediately when they are missing»."],
    ["detail", "What do systems do to save computer power?", ["make the map smaller", "switch characters on and off depending on the camera", "remove the rain"], 1, "«Systems quietly switch characters on and off depending on where the camera is pointing»."],
    ["mean", "«A street without clutter feels like a film set» означає…", ["Без дрібного безладу вулиця здається штучною", "Вулиця дуже чиста й красива", "Там знімають кіно"], 0, "Clutter = безлад, дрібні речі. Без них світ здається декорацією."],
    ["why", "Чому відкриті ігри корисні для тих, хто вчить мову?", ["Там є уроки граматики", "Багато світу передано через знаки, записки, радіо і розмови", "Вони короткі"], 1, "«so much of the world is told through signs, notes, radio stations and overheard conversations»."]
  ] }
  ];
  /* shuffle answer options (stable per question), keep True/False order */
  const h = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  G.forEach(t => t.q.forEach((q, i) => { if (q[0] === "tf") return; const o = q[2].map((v, k) => [v, k]); let r = h(t.id + i);
    for (let k = o.length - 1; k > 0; k--) { r = (r * 1103515245 + 12345) >>> 0; const j = (r >>> 16) % (k + 1); [o[k], o[j]] = [o[j], o[k]]; }
    q[3] = o.findIndex(x => x[1] === q[3]); q[2] = o.map(x => x[0]); }));
  window.READ_TEXTS = (window.READ_TEXTS || []).concat(G.map(t => Object.assign({ story: true, game: true }, t)));
})();
