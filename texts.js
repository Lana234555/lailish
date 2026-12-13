/* texts.js — reading & listening texts A1–C2 (original, written for Lana: music, web development, drawing, city life).
   q: [kind, question, options, answerIndex, explanation (uk)] · kinds: main, tf, find, detail, mean, why */
window.READ_TEXTS = (() => {
  const TF = ["True", "False"], TFN = ["True", "False", "Not given"];
  return [
  /* ---------------- A1 ---------------- */
  { id: "a1-cafe", lvl: "A1", emo: "☕", title: "My morning café", text:
`My name is Mia. I am twenty-five. I live in a small flat in the city centre. Every morning I go to a café near my house. The café is small and warm. I drink a cup of tea with milk and I eat a croissant. I don't drink coffee. The waiter is my friend Tom. He is tall and funny. At nine o'clock I go to work by bus.`,
  q: [
    ["main", "Про що текст?", ["Ранок Мії в кафе", "Робота офіціанта", "Подорож автобусом"], 0, "Більша частина тексту про те, що Мія робить у кафе щоранку."],
    ["detail", "What does Mia drink?", ["coffee", "tea with milk", "orange juice"], 1, "«I drink a cup of tea with milk». І ще: «I don't drink coffee»."],
    ["tf", "Tom is short.", TF, 1, "У тексті: «He is tall and funny». Tall = високий, тож це неправда."],
    ["find", "Знайди в тексті слово, яке означає «теплий».", ["small", "warm", "funny"], 1, "«The café is small and warm». Warm = теплий."],
    ["detail", "How does Mia go to work?", ["on foot", "by car", "by bus"], 2, "«At nine o'clock I go to work by bus»."],
    ["mean", "Що означає «near my house»?", ["далеко від дому", "біля мого дому", "у моєму домі"], 1, "Near = поруч, біля. Кафе біля її будинку."]
  ] },
  { id: "a1-room", lvl: "A1", emo: "🎨", title: "Lana's room", text:
`This is my room. It is not big, but I love it. There is a bed, a desk and a big window. On the desk there is a laptop and a lot of pencils. I like drawing, so I have many colours. On the wall there are three pictures. I drew them! There is a guitar next to the bed. In the evening I sit by the window, I listen to music and I draw.`,
  q: [
    ["main", "Про що текст?", ["Про кімнату і хобі", "Про магазин олівців", "Про школу музики"], 0, "Авторка описує свою кімнату і що вона там робить: малює і слухає музику."],
    ["tf", "The room is very big.", TF, 1, "«It is not big» = вона не велика."],
    ["detail", "How many pictures are on the wall?", ["two", "three", "five"], 1, "«On the wall there are three pictures»."],
    ["find", "Знайди слово, яке означає «поруч з».", ["next to", "on the wall", "in the evening"], 0, "«There is a guitar next to the bed». Next to = поруч з."],
    ["why", "Чому в неї багато кольорів (colours)?", ["Вона продає олівці", "Вона любить малювати", "Це подарунок"], 1, "«I like drawing, so I have many colours». So = тому."],
    ["mean", "«I drew them!» означає…", ["Я їх купила!", "Я їх намалювала!", "Я їх люблю!"], 1, "Drew — минула форма від draw (малювати)."]
  ] },
  { id: "a1-weekend", lvl: "A1", emo: "🎸", title: "A busy Saturday", text:
`On Saturday I get up at ten. I have breakfast with my sister. Then we go to the park. We walk and we take photos. At two o'clock we have lunch at a pizza place. In the afternoon I have a guitar lesson. My teacher is Ben. He plays very well. In the evening my friends come to my flat. We cook dinner, we sing and we laugh a lot.`,
  q: [
    ["main", "Про що текст?", ["Як минає субота", "Урок кулінарії", "Подорож до моря"], 0, "Текст описує день суботи від ранку до вечора."],
    ["detail", "Who has breakfast with the writer?", ["her friend", "her sister", "her teacher"], 1, "«I have breakfast with my sister»."],
    ["tf", "They have lunch at home.", TF, 1, "Вони обідають «at a pizza place», не вдома."],
    ["find", "Знайди слово, яке означає «сміятися».", ["sing", "cook", "laugh"], 2, "«We sing and we laugh a lot». Laugh = сміятися."],
    ["detail", "What lesson does she have?", ["a guitar lesson", "an English lesson", "a drawing lesson"], 0, "«In the afternoon I have a guitar lesson»."],
    ["mean", "Що означає «get up»?", ["лягати спати", "вставати", "снідати"], 1, "Get up = вставати з ліжка."]
  ] },
  /* ---------------- A2 ---------------- */
  { id: "a2-website", lvl: "A2", emo: "💻", title: "My first website", text:
`Last month I made my first website. It was for my friend Olya, who sells handmade cups. At first it was difficult because I didn't know much about code. I watched some lessons and asked questions online. I chose bright colours and big photos of the cups. The website is bigger and faster than my first try. Olya was very happy. Now she gets more orders than before, and I want to make websites for other people too.`,
  q: [
    ["main", "What is the text mainly about?", ["Making a website for a friend", "Buying handmade cups", "Learning to take photos"], 0, "Головна думка: авторка зробила перший сайт для подруги."],
    ["detail", "What does Olya sell?", ["T-shirts", "handmade cups", "photos"], 1, "«...my friend Olya, who sells handmade cups»."],
    ["why", "Why was it difficult at first?", ["She had no computer", "She didn't know much about code", "Olya didn't help"], 1, "«...because I didn't know much about code». Because = тому що."],
    ["find", "Знайди слово з тексту, що означає «замовлення».", ["orders", "lessons", "colours"], 0, "«She gets more orders than before». Order = замовлення."],
    ["tf", "The new website is slower than the first try.", TF, 1, "«bigger and faster than my first try» — швидший, а не повільніший. Тут порівняння: faster than."],
    ["mean", "What does «than before» mean?", ["ніж раніше", "після цього", "дуже скоро"], 0, "Than before = ніж раніше. Порівняння: more orders than before."]
  ] },
  { id: "a2-concert", lvl: "A2", emo: "🎤", title: "The concert", text:
`On Friday my cousin and I went to a concert in the old theatre. We bought the tickets two months ago, so we were really excited. The theatre was full of people. The singer was younger than I expected, but her voice was amazing. During the last song everybody stood up and sang together. After the concert we were hungry, so we went to a small café and talked about our favourite songs until midnight.`,
  q: [
    ["main", "What is the best title?", ["A night at a concert", "How to buy tickets", "A new theatre in the city"], 0, "Увесь текст про вечір на концерті і після нього."],
    ["detail", "When did they buy the tickets?", ["on Friday", "two weeks ago", "two months ago"], 2, "«We bought the tickets two months ago»."],
    ["tf", "The singer was older than the writer expected.", TF, 1, "«younger than I expected» — молодша, ніж вона очікувала."],
    ["find", "Знайди слово, яке означає «голос».", ["voice", "song", "singer"], 0, "«her voice was amazing». Voice = голос."],
    ["detail", "What happened during the last song?", ["The lights went off", "Everybody stood up and sang", "The singer left"], 1, "«everybody stood up and sang together»."],
    ["why", "Why did they go to a café?", ["They were hungry", "It was raining", "They met the singer there"], 0, "«After the concert we were hungry, so we went to a small café»."]
  ] },
  { id: "a2-move", lvl: "A2", emo: "🏙️", title: "A new city", text:
`Two years ago Daniel moved from a small village to a big city. In the village life was quiet and slow. In the city everything is louder and more expensive, but there are more opportunities. Daniel found a job in a design studio. At first he felt lonely because he didn't know anybody. Then he joined a drawing club. Now he has a lot of friends, and on Sundays they draw people in the park.`,
  q: [
    ["main", "What is the text mainly about?", ["Daniel's life after moving", "Village holidays", "How to find a job"], 0, "Текст про те, як змінилося життя Деніела після переїзду."],
    ["tf", "Life in the village was quiet.", TF, 0, "«In the village life was quiet and slow»."],
    ["detail", "Where does Daniel work?", ["in a park", "in a design studio", "in a village shop"], 1, "«Daniel found a job in a design studio»."],
    ["find", "Знайди слово, яке означає «самотній».", ["lonely", "louder", "expensive"], 0, "«At first he felt lonely». Lonely = самотній."],
    ["why", "How did Daniel make friends?", ["He joined a drawing club", "He went to parties", "His boss helped him"], 0, "«Then he joined a drawing club. Now he has a lot of friends»."],
    ["mean", "«more expensive» means…", ["дешевше", "дорожче", "цікавіше"], 1, "Expensive = дорогий; more expensive = дорожчий. Порівняння довгих прикметників з more."]
  ] },
  /* ---------------- B1 ---------------- */
  { id: "b1-practice", lvl: "B1", emo: "🎹", title: "The secret of practice", text:
`Many people think that talented musicians are simply born that way. However, research shows that the way you practise matters more than how long you practise. Playing a song you already know for two hours is pleasant, but it doesn't help you improve much. Good musicians focus on the parts they find difficult, they play slowly at first, and they record themselves to hear their mistakes. The same idea works for learning a language: short, focused sessions every day are better than one long session a week.`,
  q: [
    ["main", "What is the main idea of the text?", ["How you practise is more important than how long", "Musicians are born with talent", "Recording music is expensive"], 0, "Ключове речення: «the way you practise matters more than how long you practise»."],
    ["tf", "Playing a song you know well helps you improve a lot.", TFN, 1, "У тексті: «it doesn't help you improve much» — неправда."],
    ["detail", "Why do good musicians record themselves?", ["To share on social media", "To hear their mistakes", "To sell the songs"], 1, "«they record themselves to hear their mistakes»."],
    ["find", "Find a word in the text that means «покращуватися».", ["improve", "focus", "matter"], 0, "«it doesn't help you improve much». Improve = покращуватися."],
    ["mean", "In the text, «However» shows…", ["a contrast with the previous idea", "an example", "a time order"], 0, "However = однак. Воно протиставляє дослідження тому, що «багато хто думає»."],
    ["tf", "The writer says language learners should study for 3 hours a day.", TFN, 2, "Про 3 години на день у тексті нічого немає — Not given. Сказано лише, що короткі щоденні заняття кращі."]
  ] },
  { id: "b1-bug", lvl: "B1", emo: "🐞", title: "The bug that wasn't there", text:
`Last week our team spent two whole days looking for a bug. Users said that the "Buy" button sometimes didn't work, but nobody on the team could see the problem on their own computers. We checked the code again and again. Finally, a new developer asked a simple question: "Has anyone tried it on an old phone?" It turned out that the button was hidden behind a picture on small screens. Since then, we always test our pages on different devices before we publish them.`,
  q: [
    ["main", "What is the story about?", ["Finding an unusual problem on a website", "Buying a new phone", "Hiring a new developer"], 0, "Історія про пошук помилки (bug), яку було важко побачити."],
    ["detail", "How long did the team look for the bug?", ["two hours", "two days", "two weeks"], 1, "«our team spent two whole days looking for a bug»."],
    ["why", "Why couldn't the team see the problem?", ["They tested only on their own computers", "The users lied", "The button was red"], 0, "Ніхто не бачив проблему «on their own computers», а вона була на маленьких екранах."],
    ["find", "Find the phrase that means «виявилося, що».", ["It turned out that", "Since then", "again and again"], 0, "«It turned out that the button was hidden…». It turned out = виявилося."],
    ["detail", "What was the real problem?", ["The server was slow", "The button was behind a picture on small screens", "The code had a typo"], 1, "«the button was hidden behind a picture on small screens»."],
    ["mean", "«Since then» means…", ["відтоді", "до того", "раптом"], 0, "Since then = відтоді. Відтоді вони завжди тестують на різних пристроях."]
  ] },
  { id: "b1-sketch", lvl: "B1", emo: "✏️", title: "A sketchbook a day", text:
`When Ana turned thirty, she decided to draw one small picture every day for a year. She didn't have much free time, so she gave herself only fifteen minutes. Some days she drew her coffee cup, other days she sketched people on the tram. After six months she noticed that her lines were more confident and she was much faster. She also started to notice details she had never seen before, like the shadows of trees on the pavement. At the end of the year, she had filled twelve sketchbooks.`,
  q: [
    ["main", "What is the main idea?", ["Small daily practice changed Ana's drawing", "Ana became a professional artist", "Drawing on trams is dangerous"], 0, "Щоденна коротка практика зробила її впевненішою і швидшою."],
    ["detail", "How long did Ana draw every day?", ["five minutes", "fifteen minutes", "an hour"], 1, "«she gave herself only fifteen minutes»."],
    ["tf", "Ana drew people on the tram.", TFN, 0, "«other days she sketched people on the tram». Sketch = робити ескіз."],
    ["find", "Find a word that means «впевнений».", ["confident", "faster", "details"], 0, "«her lines were more confident». Confident = впевнений."],
    ["tf", "Ana sold her sketchbooks.", TFN, 2, "Про продаж нічого не сказано — Not given."],
    ["detail", "How many sketchbooks did she fill?", ["six", "twelve", "thirty"], 1, "«she had filled twelve sketchbooks»."]
  ] },
  /* ---------------- B2 ---------------- */
  { id: "b2-remote", lvl: "B2", emo: "🏡", title: "Working from home: freedom or trap?", text:
`When companies sent their employees home a few years ago, many people assumed remote work would be a temporary experiment. Instead, it has become a permanent option for millions. Supporters point out that people save hours every week by not commuting, and that many of them are more productive in a quiet environment. Critics, on the other hand, argue that working alone can blur the line between work and private life, and that junior employees miss out on learning from colleagues. Most experts now agree that a hybrid model, combining office days with home days, offers the best of both worlds — provided that teams set clear rules about communication.`,
  q: [
    ["main", "What is the writer's overall conclusion?", ["A mix of office and home work is probably best", "Remote work should end", "Everyone is more productive at home"], 0, "Висновок в останньому реченні: «a hybrid model… offers the best of both worlds»."],
    ["detail", "According to supporters, what do people save?", ["money on clothes", "hours of commuting", "electricity"], 1, "«people save hours every week by not commuting»."],
    ["mean", "What does «blur the line between» mean here?", ["make the difference less clear", "draw a line", "make work faster"], 0, "Blur = розмивати. Межа між роботою і особистим життям стає нечіткою."],
    ["find", "Find a word that means «тимчасовий».", ["temporary", "permanent", "hybrid"], 0, "«a temporary experiment». Протилежне — permanent (постійний)."],
    ["tf", "Junior employees benefit most from remote work.", TFN, 1, "Навпаки: «junior employees miss out on learning from colleagues»."],
    ["mean", "«provided that» is closest to…", ["only if", "because", "although"], 0, "Provided that = за умови, що (only if). Гібрид працює, лише якщо є чіткі правила."]
  ] },
  { id: "b2-sample", lvl: "B2", emo: "🎧", title: "Who owns a sound?", text:
`Sampling — taking a short piece of an existing recording and reusing it in a new track — has been at the heart of hip-hop and electronic music for decades. Producers argue that it is a form of creative dialogue with the past, much like a painter quoting an older masterpiece. Record labels, however, see it differently: if a sample is used without permission, the original artist may be entitled to a share of the profits. As a result, many producers now either pay for "clearance" in advance or recreate the sound themselves so that they do not have to rely on the original recording at all.`,
  q: [
    ["main", "What is the text mainly about?", ["The debate around reusing parts of recordings", "How to become a producer", "The history of painting"], 0, "Текст про семплінг і суперечку про права на звук."],
    ["mean", "In this text, «sampling» means…", ["reusing a short piece of an existing recording", "testing a new product", "selling music online"], 0, "Визначення дано одразу після тире: «taking a short piece… and reusing it»."],
    ["detail", "How do producers see sampling?", ["as stealing", "as a creative dialogue with the past", "as a waste of time"], 1, "«Producers argue that it is a form of creative dialogue with the past»."],
    ["find", "Find a phrase that means «має право на».", ["is entitled to", "rely on", "in advance"], 0, "«may be entitled to a share of the profits». Be entitled to = мати право на."],
    ["why", "Why do some producers recreate sounds themselves?", ["So they don't depend on the original recording", "Because it is cheaper to buy samples", "Because labels ask them to"], 0, "«so that they do not have to rely on the original recording at all»."],
    ["tf", "All producers now pay for clearance.", TFN, 1, "Сказано «either pay… or recreate» — не всі платять, дехто перезаписує сам."]
  ] },
  { id: "b2-ai-art", lvl: "B2", emo: "🖌️", title: "Do illustrators still matter?", text:
`Now that software can produce an image in seconds, some people predict that illustrators will soon be out of work. Yet many art directors report the opposite trend. They say that because generic pictures have become so easy to get, clients are increasingly willing to pay for a recognisable personal style. A machine can imitate a style, but it cannot sit in a meeting, understand a brand's story and suggest an idea nobody had thought of. Illustrators who treat new tools as assistants rather than rivals seem to be the ones doing best.`,
  q: [
    ["main", "What is the main point?", ["Personal style and ideas keep illustrators valuable", "Software will replace all artists", "Clients no longer need pictures"], 0, "Ключ: клієнти платять за впізнаваний стиль та ідеї."],
    ["mean", "«out of work» means…", ["unemployed", "very busy", "on holiday"], 0, "Out of work = без роботи (unemployed)."],
    ["detail", "What can't a machine do, according to the text?", ["imitate a style", "understand a brand's story in a meeting", "produce images quickly"], 1, "«it cannot sit in a meeting, understand a brand's story…»."],
    ["find", "Find a word that means «суперники».", ["rivals", "assistants", "clients"], 0, "«as assistants rather than rivals». Rival = суперник."],
    ["mean", "«Yet» at the start of the second sentence shows…", ["contrast", "result", "example"], 0, "Yet = проте. Протиставлення прогнозу і реального тренду."],
    ["tf", "Art directors see fewer orders for illustrators.", TFN, 1, "Вони повідомляють «the opposite trend» — протилежне."]
  ] },
  /* ---------------- C1 ---------------- */
  { id: "c1-attention", lvl: "C1", emo: "📱", title: "The attention economy", text:
`It has become something of a cliché to say that our attention is the product being sold online, yet the cliché persists precisely because it is largely accurate. Platforms are engineered to maximise the time we spend on them, drawing on decades of research into habit formation. Infinite scrolling, for instance, removes the natural stopping points that a printed page once provided. Nevertheless, it would be simplistic to portray users as entirely passive. A growing number of people are deliberately curating their feeds, switching off notifications and setting time limits — small acts of resistance that suggest the battle for attention is far from settled.`,
  q: [
    ["main", "Which statement best summarises the writer's view?", ["Platforms compete hard for attention, but users can push back", "Users are completely powerless", "Infinite scrolling has been banned"], 0, "Автор визнає силу платформ, але каже, що користувачі не пасивні: «far from settled»."],
    ["mean", "Why does the writer say the cliché «persists»?", ["Because it is largely true", "Because it is new", "Because nobody believes it"], 0, "«persists precisely because it is largely accurate»."],
    ["detail", "What does infinite scrolling remove?", ["advertising", "natural stopping points", "the need for Wi-Fi"], 1, "«removes the natural stopping points that a printed page once provided»."],
    ["find", "Find a word meaning «свідомо, навмисно».", ["deliberately", "largely", "entirely"], 0, "«deliberately curating their feeds». Deliberately = свідомо."],
    ["mean", "«far from settled» means the battle is…", ["still undecided", "already won", "not important"], 0, "Far from settled = далеко не вирішена, триває."],
    ["tf", "The writer thinks users are entirely passive.", TFN, 1, "«it would be simplistic to portray users as entirely passive» — автор не погоджується."]
  ] },
  { id: "c1-opensource", lvl: "C1", emo: "🧩", title: "The hidden cost of free code", text:
`Much of the modern internet rests on open-source software maintained by volunteers, often in their spare time. Large companies build billion-dollar products on top of these projects, but rarely contribute money or developers in return. This imbalance became painfully visible when a widely used library was found to contain a serious security flaw: its maintainers, unpaid and overstretched, were suddenly expected to fix it overnight. The episode prompted calls for a more sustainable model, in which those who profit most from shared code take on a fairer share of the responsibility for keeping it safe.`,
  q: [
    ["main", "What problem does the text describe?", ["Companies profit from volunteer code without supporting it", "Open-source code is always unsafe", "Volunteers earn too much"], 0, "Дисбаланс: компанії заробляють, але майже не допомагають волонтерам."],
    ["mean", "«overstretched» describes people who are…", ["trying to do too much with too little", "very relaxed", "well paid"], 0, "Overstretched = перевантажені, роблять забагато малими ресурсами."],
    ["detail", "What was found in the library?", ["a hidden advert", "a serious security flaw", "a copyright problem"], 1, "«a serious security flaw»."],
    ["find", "Find a word meaning «сталий, життєздатний».", ["sustainable", "visible", "widely"], 0, "«a more sustainable model». Sustainable = сталий."],
    ["why", "What did the episode lead to?", ["Calls for a fairer model of responsibility", "The end of open source", "New laws in every country"], 0, "«prompted calls for a more sustainable model…»."],
    ["tf", "The maintainers were paid well for the fix.", TFN, 1, "Вони були «unpaid and overstretched»."]
  ] },
  { id: "c1-silence", lvl: "C1", emo: "🎼", title: "The music of silence", text:
`Composers have long understood that silence is not merely the absence of sound but an expressive tool in its own right. A well-placed pause can create tension, give a listener time to absorb a phrase, or make the next note land with far greater force. In an age of constant background noise, however, audiences may have grown less tolerant of quiet. Some streaming data suggests that tracks with long introductions are skipped more often, which has nudged producers towards songs that grab attention within the first few seconds — arguably at the expense of subtlety.`,
  q: [
    ["main", "What is the central idea?", ["Silence is valuable in music, but modern habits work against it", "Silence is useless in music", "Long introductions are becoming popular"], 0, "Тиша — інструмент, але сучасні звички її витісняють."],
    ["detail", "Name one effect of a well-placed pause.", ["It creates tension", "It makes a song longer on the radio", "It saves money"], 0, "«A well-placed pause can create tension…»."],
    ["mean", "«in its own right» means…", ["by itself, independently", "by law", "on the right side"], 0, "In its own right = сама по собі, як самостійна річ."],
    ["find", "Find a word meaning «тонкість, витонченість».", ["subtlety", "tension", "force"], 0, "«at the expense of subtlety». Subtlety = тонкість."],
    ["tf", "Tracks with long introductions are skipped less often.", TFN, 1, "Навпаки: «are skipped more often»."],
    ["mean", "«nudged producers towards» means…", ["gently pushed them in that direction", "forced them by law", "stopped them"], 0, "Nudge = легенько підштовхнути."]
  ] },
  /* ---------------- C2 ---------------- */
  { id: "c2-originality", lvl: "C2", emo: "🪞", title: "The myth of originality", text:
`The Romantic image of the lone genius conjuring masterpieces out of nothing has proved remarkably durable, notwithstanding the fact that it bears little resemblance to how creative work actually unfolds. Every artist is, to some degree, a magpie, gathering fragments from predecessors and contemporaries alike. What distinguishes the memorable from the merely derivative is not the absence of influence but the transformation of it: the capacity to digest one's sources so thoroughly that the result is unmistakably one's own. To insist on absolute originality is, paradoxically, to misunderstand the very tradition one hopes to join.`,
  q: [
    ["main", "What is the writer's central argument?", ["Great work transforms influences rather than avoiding them", "True artists ignore other artists", "Romantic art is the best"], 0, "Ключ: «not the absence of influence but the transformation of it»."],
    ["mean", "Why is the artist compared to a magpie?", ["Because artists collect pieces from others", "Because artists are noisy", "Because artists steal money"], 0, "Сорока збирає блискучі речі. Митець збирає фрагменти від попередників."],
    ["mean", "«notwithstanding» is closest to…", ["despite", "because of", "instead of"], 0, "Notwithstanding = незважаючи на (despite)."],
    ["find", "Find a word meaning «вторинний, похідний».", ["derivative", "durable", "unmistakably"], 0, "«the merely derivative». Derivative = вторинний."],
    ["tf", "The writer believes the lone-genius image is accurate.", TFN, 1, "Він каже, що образ «bears little resemblance to how creative work actually unfolds»."],
    ["why", "Why is insisting on absolute originality called paradoxical?", ["It misunderstands the tradition one wants to join", "It is too expensive", "Nobody can define art"], 0, "Остання фраза: це означає не розуміти ту традицію, до якої хочеш приєднатися."]
  ] },
  { id: "c2-cities", lvl: "C2", emo: "🌃", title: "Cities that listen", text:
`Urban planners have traditionally privileged the eye over the ear, designing streets to be seen rather than heard. Only recently has the acoustic environment begun to be treated as a resource rather than a nuisance to be minimised. Proponents of "soundscape" design contend that the trickle of a fountain or the rustle of trees can mask traffic noise more effectively than concrete barriers, while fostering a sense of calm. Sceptics retort that such interventions are cosmetic, diverting attention from the more contentious task of reducing car use altogether. Both camps, tellingly, concede that a city's sound is no longer a mere by-product of its design.`,
  q: [
    ["main", "What is the passage about?", ["Treating city sound as something to design", "Building more roads", "The history of fountains"], 0, "Текст про звук міста як ресурс для проєктування."],
    ["mean", "«privileged the eye over the ear» means planners…", ["gave more importance to how things look than sound", "liked music more than art", "ignored everything"], 0, "Privilege X over Y = віддавати перевагу X перед Y."],
    ["detail", "What can mask traffic noise, according to proponents?", ["concrete barriers only", "natural sounds like fountains and trees", "louder music"], 1, "«the trickle of a fountain or the rustle of trees can mask traffic noise»."],
    ["find", "Find a word meaning «суперечливий, спірний».", ["contentious", "cosmetic", "tellingly"], 0, "«the more contentious task of reducing car use». Contentious = спірний."],
    ["why", "What do sceptics worry about?", ["That it distracts from reducing car use", "That fountains are too loud", "That trees are expensive"], 0, "«diverting attention from the more contentious task of reducing car use»."],
    ["mean", "What do both camps «concede»?", ["City sound is no longer just a by-product of design", "Soundscapes are useless", "Cars should be banned"], 0, "Concede = визнавати. Обидві сторони визнають, що звук міста — не просто побічний продукт."]
  ] },
  { id: "c2-translation", lvl: "C2", emo: "🌍", title: "Lost and found in translation", text:
`It is commonplace to lament what is lost in translation, as though every rendering were a diminished copy of a pristine original. Yet seasoned translators often describe their craft less as subtraction than as negotiation. A pun that collapses in one language may be replaced by a different joke that captures the spirit, if not the letter, of the source. Such choices are inevitably contestable, and readers who compare versions will find much to quibble over. But the fact that a text can be reborn in another tongue, recognisably itself and yet subtly altered, is arguably less a tragedy than a testament to the resilience of meaning.`,
  q: [
    ["main", "What is the writer's main claim?", ["Translation is a creative negotiation, not just a loss", "Translations are always worse", "Puns cannot be translated"], 0, "Автор пропонує бачити переклад як «negotiation», а не втрату."],
    ["mean", "«the spirit, if not the letter» means…", ["the general meaning, even if not the exact words", "the exact words only", "the author's handwriting"], 0, "Spirit vs letter: суть, навіть якщо не дослівно."],
    ["find", "Find a word meaning «досвідчений».", ["seasoned", "pristine", "contestable"], 0, "«seasoned translators». Seasoned = досвідчений."],
    ["mean", "«quibble over» means…", ["argue about small details", "agree completely", "translate quickly"], 0, "Quibble = сперечатися через дрібниці."],
    ["tf", "The writer thinks translation is a tragedy.", TFN, 1, "Навпаки: «less a tragedy than a testament to the resilience of meaning»."],
    ["detail", "What may replace a pun that doesn't work?", ["a footnote only", "a different joke with the same spirit", "nothing"], 1, "«may be replaced by a different joke that captures the spirit…»."]
  ] }
  ];
})();
