/* Grammar drills per unit (B1–C2): each line is one sentence worked in several ways.
   en | uk | wrong 1 | wrong 2 | negative | wrong negative | question | wrong question  (empty = not used)
   From every line the game builds: "which sentence is right", "translate into English", "what does it mean",
   "negative / question form" and "build the sentence". */
(() => {
  const D = {
    "b1-perfect-past": [
      `I have finished the new website.|Я вже закінчила новий сайт.|I have finish the new website.|I finished the new website since Monday.|I haven't finished the new website.|I didn't have finished the new website.|Have you finished the new website?|Did you finished the new website?`,
      `She moved to Kraków in 2019.|Вона переїхала до Кракова у 2019 році.|She has moved to Kraków in 2019.|She moves to Kraków in 2019.|She didn't move to Kraków in 2019.|She didn't moved to Kraków in 2019.|Did she move to Kraków in 2019?|Did she moved to Kraków in 2019?`,
      `We have known each other for ten years.|Ми знайомі вже десять років.|We know each other for ten years.|We have known each other since ten years.|We haven't known each other for long.|We don't have known each other for long.|How long have you known each other?|How long do you know each other?`,
      `He has just sent me the invoice.|Він щойно надіслав мені рахунок.|He has just send me the invoice.|He just has sent me the invoice yesterday.|He hasn't sent me the invoice yet.|He didn't sent me the invoice yet.|Has he sent you the invoice yet?|Did he has sent you the invoice?`,
      `I lost my keys at the party last night.|Я загубила ключі на вечірці минулої ночі.|I have lost my keys at the party last night.|I losted my keys at the party last night.|I didn't lose my keys at the party.|I didn't lost my keys at the party.|Did you lose your keys at the party?|Have you lost your keys at the party last night?`,
      `I have never played a gig that big.|Я ніколи не грала такого великого концерту.|I never have play a gig that big.|I didn't never play a gig that big.|||Have you ever played a gig that big?|Did you ever played a gig that big?`],
    "b1-conditional": [
      `If you send the file today, I will check it tonight.|Якщо ти надішлеш файл сьогодні, я перевірю його ввечері.|If you will send the file today, I will check it tonight.|If you send the file today, I check it tonight will.|If you don't send the file, I won't check it.|If you won't send the file, I don't check it.|Will you check it if I send the file today?|Do you will check it if I send the file?`,
      `If I had more time, I would learn the guitar.|Якби в мене було більше часу, я б вчилася грати на гітарі.|If I would have more time, I would learn the guitar.|If I have more time, I would learn the guitar.|If I didn't have a job, I wouldn't be so tired.|If I don't had a job, I won't be so tired.|What would you learn if you had more time?|What will you learn if you would have more time?`,
      `Unless you hurry, we will miss the train.|Якщо ти не поспішиш, ми запізнимося на потяг.|Unless you don't hurry, we will miss the train.|Unless you will hurry, we miss the train.||||`,
      `If it rains tomorrow, the festival will move indoors.|Якщо завтра буде дощ, фестиваль перенесуть у приміщення.|If it will rain tomorrow, the festival will move indoors.|If it rained tomorrow, the festival will move indoors.|If it doesn't rain, the festival won't move indoors.|If it won't rain, the festival doesn't move indoors.|Will the festival move indoors if it rains?|Does the festival will move indoors if it rains?`,
      `If I were you, I would ask for a raise.|На твоєму місці я б попросила підвищення.|If I were you, I will ask for a raise.|If I am you, I would ask for a raise.||||`,
      `If my boss saw this meme, he would laugh.|Якби мій бос побачив цей мем, він би засміявся.|If my boss would see this meme, he would laugh.|If my boss sees this meme, he would laugh.|If my boss saw this meme, he wouldn't laugh.|If my boss saw this meme, he didn't would laugh.|Would your boss laugh if he saw this meme?|Will your boss laugh if he would see this meme?`],
    "b1-gerund": [
      `I enjoy designing websites at night.|Мені подобається створювати сайти вночі.|I enjoy to design websites at night.|I enjoy design websites at night.|I don't enjoy designing websites at night.|I don't enjoy to design websites at night.|Do you enjoy designing websites at night?|Do you enjoy to design websites at night?`,
      `She decided to quit her job and travel.|Вона вирішила звільнитися і подорожувати.|She decided quitting her job and travel.|She decided quit her job and travel.|She didn't decide to quit her job.|She didn't decide quitting her job.|Did she decide to quit her job?|Did she decided to quit her job?`,
      `He gave up smoking last year.|Він кинув курити минулого року.|He gave up to smoke last year.|He gave up smoke last year.|He didn't give up smoking.|He didn't give up to smoke.|Did he give up smoking?|Did he gave up smoking?`,
      `Would you mind turning the music down?|Ти не проти зробити музику тихіше?|Would you mind to turn the music down?|Would you mind turn the music down?||||`,
      `I want to learn Spanish this year.|Я хочу вивчити іспанську цього року.|I want learning Spanish this year.|I want learn Spanish this year.|I don't want to learn Spanish this year.|I don't want learning Spanish this year.|Do you want to learn Spanish this year?|Do you want learning Spanish this year?`,
      `We can't avoid meeting the client.|Ми не можемо уникнути зустрічі з клієнтом.|We can't avoid to meet the client.|We can't avoid meet the client.||||`],
    "b1-havedone": [
      `I had my hair cut yesterday.|Мені вчора підстригли волосся.|I had cut my hair yesterday by the hairdresser.|I had my hair cutted yesterday.|I didn't have my hair cut yesterday.|I hadn't my hair cut yesterday.|Did you have your hair cut yesterday?|Had you your hair cut yesterday?`,
      `We are having the kitchen painted next week.|Наступного тижня нам пофарбують кухню.|We are having painted the kitchen next week.|We are having the kitchen paint next week.|We aren't having the kitchen painted next week.|We don't having the kitchen painted next week.|Are you having the kitchen painted next week?|Do you having the kitchen painted next week?`,
      `She gets her nails done every month.|Вона робить манікюр щомісяця.|She gets done her nails every month.|She gets her nails do every month.|She doesn't get her nails done every month.|She don't get her nails done every month.|Does she get her nails done every month?|Do she get her nails done every month?`,
      `I need to get my laptop repaired.|Мені треба віддати ноутбук у ремонт.|I need to get repaired my laptop.|I need to get my laptop repair.|I don't need to get my laptop repaired.|I not need to get my laptop repaired.|Do you need to get your laptop repaired?|Are you need to get your laptop repaired?`,
      `They had their logo designed by a famous artist.|Їм намалював логотип відомий художник.|They had designed their logo by a famous artist.|They had their logo design by a famous artist.|They didn't have their logo designed by an artist.|They hadn't their logo designed by an artist.|Did they have their logo designed by an artist?|Had they their logo designed by an artist?`,
      `He's having his car washed right now.|Йому зараз миють машину.|He's having washed his car right now.|He's having his car wash right now.|He isn't having his car washed now.|He doesn't having his car washed now.|Is he having his car washed now?|Does he having his car washed now?`],
    "b1-online": [
      `Please turn your phone off during the meeting.|Будь ласка, вимкни телефон під час зустрічі.|Please turn off it during the meeting.|Please turn your phone of during the meeting.||||`,
      `I ended up scrolling through memes until 2 a.m.|Я в результаті гортала меми до другої ночі.|I ended up to scroll through memes until 2 a.m.|I ended up scroll through memes until 2 a.m.|I didn't end up scrolling until 2 a.m.|I didn't ended up scrolling until 2 a.m.|Did you end up scrolling until 2 a.m.?|Did you ended up scrolling until 2 a.m.?`,
      `Turn it off, please.|Вимкни його, будь ласка.|Turn off it, please.|Turn it of, please.||||`,
      `She put her phone away and started drawing.|Вона відклала телефон і почала малювати.|She put away it and started drawing.|She put her phone away and start drawing yesterday.|She didn't put her phone away.|She didn't put away it.|Did she put her phone away?|Did she put away it?`,
      `I don't want to miss out on the concert.|Я не хочу пропустити концерт.|I don't want to miss out the concert on.|I don't want miss out on the concert.||||`,
      `We went offline for the whole weekend.|Ми були офлайн усі вихідні.|We goed offline for the whole weekend.|We go offline for the whole last weekend.|We didn't go offline for the weekend.|We didn't went offline for the weekend.|Did you go offline for the weekend?|Did you went offline for the weekend?`],
    "b1-usedto": [
      `I used to sing in a rock band.|Раніше я співала в рок-гурті.|I use to sing in a rock band.|I used to singing in a rock band.|I didn't use to sing in a band.|I didn't used to sing in a band.|Did you use to sing in a band?|Did you used to sing in a band?`,
      `She used to work in a bank.|Колись вона працювала в банку.|She was used to work in a bank.|She used to worked in a bank.|She didn't use to work in a bank.|She usedn't to work in a bank.|Did she use to work in a bank?|Used she to working in a bank?`,
      `We used to live near the sea.|Колись ми жили біля моря.|We used live near the sea.|We use to living near the sea.|We didn't use to live near the sea.|We didn't used to living near the sea.|Did you use to live near the sea?|Did you used to living near the sea?`,
      `There used to be a cinema here.|Колись тут був кінотеатр.|There use to be a cinema here.|There used to was a cinema here.|There didn't use to be a cinema here.|There didn't used to was a cinema here.|Did there use to be a cinema here?|Was there used to be a cinema here?`,
      `He used to hate coffee, but now he loves it.|Раніше він ненавидів каву, а тепер любить.|He used to hated coffee, but now he loves it.|He uses to hate coffee, but now he loves it.||||`,
      `I used to draw comics every day.|Колись я малювала комікси щодня.|I used to drew comics every day.|I was used to draw comics every day.|I didn't use to draw comics.|I didn't used to drew comics.|Did you use to draw comics?|Did you used to drew comics?`],
    "b1-pastcont": [
      `I was drawing when the phone rang.|Я малювала, коли задзвонив телефон.|I drew when the phone was ringing.|I was draw when the phone rang.|I wasn't drawing when the phone rang.|I didn't drawing when the phone rang.|Were you drawing when the phone rang?|Did you drawing when the phone rang?`,
      `While she was singing, the lights went out.|Поки вона співала, згасло світло.|While she sang, the lights were going out.|While she was sing, the lights went out.||||`,
      `They were recording a podcast at 9 p.m.|О 21:00 вони записували подкаст.|They was recording a podcast at 9 p.m.|They were record a podcast at 9 p.m.|They weren't recording a podcast at 9 p.m.|They didn't recording a podcast at 9 p.m.|Were they recording a podcast at 9 p.m.?|Did they recording a podcast at 9 p.m.?`,
      `What were you doing at midnight?|Що ти робила опівночі?|What did you doing at midnight?|What you were doing at midnight?||||`,
      `He was cooking dinner when I arrived.|Він готував вечерю, коли я прийшла.|He cooked dinner when I was arriving.|He was cook dinner when I arrived.|He wasn't cooking dinner when I arrived.|He didn't cooking dinner when I arrived.|Was he cooking dinner when you arrived?|Did he cooking dinner when you arrived?`,
      `It was snowing all evening.|Увесь вечір ішов сніг.|It snowing all evening.|It were snowing all evening.|It wasn't snowing all evening.|It didn't snowing all evening.|Was it snowing all evening?|Did it snowing all evening?`],
    "b1-ppcont": [
      `I've been practising this song for hours.|Я репетирую цю пісню вже кілька годин.|I've practising this song for hours.|I've been practise this song for hours.|I haven't been practising this song for long.|I haven't practising this song for long.|How long have you been practising this song?|How long are you practising this song?`,
      `She has been working here since May.|Вона працює тут з травня.|She is working here since May.|She has been work here since May.|She hasn't been working here since May.|She hasn't working here since May.|Has she been working here since May?|Is she working here since May?`,
      `We've been waiting for the bus for twenty minutes.|Ми чекаємо на автобус уже двадцять хвилин.|We wait for the bus for twenty minutes.|We've been wait for the bus for twenty minutes.|We haven't been waiting for long.|We don't have been waiting for long.|How long have you been waiting for the bus?|How long do you wait for the bus?`,
      `Your eyes are red. Have you been crying?|У тебе червоні очі. Ти плакала?|Your eyes are red. Did you been crying?|Your eyes are red. Have you been cry?||||`,
      `He's been learning to code all year.|Він увесь рік вчиться програмувати.|He's learning to code all year since.|He's been learn to code all year.|He hasn't been learning to code this year.|He hasn't learning to code this year.|Has he been learning to code all year?|Is he been learning to code all year?`,
      `It has been raining since morning.|Дощ іде з самого ранку.|It is raining since morning.|It has been rain since morning.|It hasn't been raining since morning.|It hasn't raining since morning.|Has it been raining since morning?|Is it raining since morning?`],
    "b1-modals": [
      `You must try this new café!|Ти обов'язково маєш спробувати це нове кафе!|You must to try this new café!|You must trying this new café!||||`,
      `I have to work on Saturday.|Мені доводиться працювати в суботу.|I must to work on Saturday.|I have work on Saturday.|I don't have to work on Saturday.|I haven't to work on Saturday.|Do you have to work on Saturday?|Have you to work on Saturday?`,
      `You mustn't park here.|Тут не можна паркуватися.|You don't must park here.|You mustn't to park here.||||`,
      `It might snow tonight.|Сьогодні вночі може піти сніг.|It might snows tonight.|It might to snow tonight.|It might not snow tonight.|It mightn't to snow tonight.||`,
      `She could play the piano when she was five.|У п'ять років вона вже вміла грати на піаніно.|She could played the piano when she was five.|She can played the piano when she was five.|She couldn't play the piano when she was five.|She didn't could play the piano when she was five.|Could she play the piano when she was five?|Did she could play the piano when she was five?`,
      `You don't have to come if you're tired.|Можеш не приходити, якщо втомилася.|You mustn't come if you're tired.|You don't have come if you're tired.||||`],
    "b1-passive": [
      `The song was recorded in 2020.|Пісню записали у 2020 році.|The song recorded in 2020.|The song was record in 2020.|The song wasn't recorded in 2020.|The song didn't recorded in 2020.|When was the song recorded?|When did the song recorded?`,
      `English is spoken all over the world.|Англійською розмовляють у всьому світі.|English speaks all over the world.|English is speaking all over the world.|English isn't spoken everywhere.|English doesn't spoken everywhere.|Is English spoken everywhere?|Does English spoken everywhere?`,
      `The Mona Lisa was painted by Leonardo.|Мону Лізу намалював Леонардо.|The Mona Lisa was painted from Leonardo.|The Mona Lisa painted by Leonardo.|The Mona Lisa wasn't painted by Picasso.|The Mona Lisa didn't painted by Picasso.|Who was the Mona Lisa painted by?|Who did the Mona Lisa painted by?`,
      `These bags are made by hand.|Ці сумки зроблені вручну.|These bags are make by hand.|These bags made by hand.|These bags aren't made by hand.|These bags don't made by hand.|Are these bags made by hand?|Do these bags made by hand?`,
      `The meeting was cancelled at the last minute.|Зустріч скасували в останню хвилину.|The meeting cancelled at the last minute.|The meeting was cancel at the last minute.|The meeting wasn't cancelled.|The meeting didn't cancelled.|Was the meeting cancelled?|Did the meeting cancelled?`,
      `Our website is updated every week.|Наш сайт оновлюють щотижня.|Our website updated every week.|Our website is update every week.|Our website isn't updated every week.|Our website doesn't updated every week.|Is your website updated every week?|Does your website updated every week?`],
    "b1-relative": [
      `The girl who sings in our band is my cousin.|Дівчина, яка співає в нашому гурті, моя кузина.|The girl which sings in our band is my cousin.|The girl who she sings in our band is my cousin.||||`,
      `This is the café where we first met.|Це кафе, де ми вперше зустрілися.|This is the café which we first met.|This is the café where we first met there.||||`,
      `The laptop that I bought last week is broken.|Ноутбук, який я купила минулого тижня, зламався.|The laptop who I bought last week is broken.|The laptop that I bought it last week is broken.||||`,
      `She's the artist whose work I love.|Це художниця, чиї роботи я обожнюю.|She's the artist who's work I love.|She's the artist which work I love.||||`,
      `I have a friend who works at Google.|У мене є друг, який працює в Google.|I have a friend which works at Google.|I have a friend who work at Google.||||`,
      `The film which we watched was hilarious.|Фільм, який ми дивилися, був дуже смішний.|The film who we watched was hilarious.|The film which we watched it was hilarious.||||`],
    "b1-reported": [
      `She said that she was tired.|Вона сказала, що втомилася.|She said me that she was tired.|She told that she was tired.||||`,
      `He told me that he would call.|Він сказав мені, що зателефонує.|He said me that he would call.|He told that he will call me.||||`,
      `They said they had finished the project.|Вони сказали, що закінчили проєкт.|They said they have finish the project.|They told they had finished the project.||||`,
      `My boss asked me to send the report.|Бос попросив мене надіслати звіт.|My boss asked me send the report.|My boss asked to me to send the report.||||`,
      `She asked where I lived.|Вона запитала, де я живу.|She asked where did I live.|She asked where do I live.||||`,
      `He said he couldn't come to the party.|Він сказав, що не зможе прийти на вечірку.|He said he can't came to the party.|He told he couldn't come to the party.||||`],

    "b2-pastperfect": [
      `When I arrived, the concert had already started.|Коли я прийшла, концерт уже почався.|When I arrived, the concert has already started.|When I had arrived, the concert already start.|When I arrived, the concert hadn't started yet.|When I arrived, the concert didn't had started yet.|Had the concert started when you arrived?|Did the concert had started when you arrived?`,
      `She realised she had left her sketchbook on the train.|Вона зрозуміла, що залишила скетчбук у потязі.|She realised she has left her sketchbook on the train.|She realised she had leave her sketchbook on the train.|She realised she hadn't left it on the train.|She realised she didn't had left it on the train.|Had she left her sketchbook on the train?|Did she had left her sketchbook on the train?`,
      `I had never seen snow before I moved to Canada.|До переїзду до Канади я ніколи не бачила снігу.|I have never seen snow before I moved to Canada.|I had never saw snow before I moved to Canada.|||Had you ever seen snow before you moved to Canada?|Did you ever had seen snow before you moved to Canada?`,
      `By the time we got to the station, the train had left.|Коли ми дісталися станції, потяг уже поїхав.|By the time we got to the station, the train has left.|By the time we got to the station, the train had leave.|By the time we got there, the train hadn't left.|By the time we got there, the train didn't left.|Had the train left by the time you got there?|Did the train had left by the time you got there?`,
      `After he had saved the file, the laptop crashed.|Після того як він зберіг файл, ноутбук завис.|After he has saved the file, the laptop crashed.|After he had save the file, the laptop crashed.||||`,
      `They had been married for ten years when they moved to Lviv.|Вони були одружені десять років, коли переїхали до Львова.|They have been married for ten years when they moved to Lviv.|They had marry for ten years when they moved to Lviv.||||`,
      `I couldn't get in because I had lost my key.|Я не могла зайти, бо загубила ключ.|I couldn't get in because I have lost my key.|I couldn't get in because I had lose my key.||||`,
      `I hadn't met him before the interview.|До співбесіди я з ним не зустрічалася.|I didn't had met him before the interview.|I hadn't meet him before the interview.|||Had you met him before the interview?|Did you had met him before the interview?`,
      `The client had already paid when we sent the reminder.|Клієнт уже заплатив, коли ми надіслали нагадування.|The client has already paid when we sent the reminder.|The client had already pay when we sent the reminder.|The client hadn't paid when we sent the reminder.|The client didn't paid when we sent the reminder.|Had the client paid when you sent the reminder?|Did the client had paid when you sent the reminder?`,
      `She was nervous because she had never sung on stage.|Вона хвилювалася, бо ніколи не співала на сцені.|She was nervous because she has never sung on stage.|She was nervous because she had never sang on stage.||||`],
    "b2-thirdcond": [
      `If I had known about the party, I would have come.|Якби я знала про вечірку, я б прийшла.|If I would have known about the party, I would have come.|If I knew about the party, I would have came.|If I hadn't known about the party, I wouldn't have come.|If I didn't had known, I wouldn't have come.|Would you have come if you had known about the party?|Would you came if you had known about the party?`,
      `If she had saved the file, she wouldn't have lost her work.|Якби вона зберегла файл, вона не втратила б роботу.|If she saved the file, she wouldn't have lost her work.|If she had saved the file, she won't have lost her work.||||`,
      `We would have won if our drummer hadn't been late.|Ми б виграли, якби наш барабанщик не запізнився.|We would have won if our drummer wasn't been late.|We will have won if our drummer hadn't been late.||||`,
      `If I had slept more, I wouldn't be so tired now.|Якби я більше спала, я б не була зараз така втомлена.|If I would slept more, I wouldn't be so tired now.|If I had slept more, I won't be so tired now.||||`,
      `What would you have done if you had missed the flight?|Що б ти робила, якби запізнилася на рейс?|What would you have did if you had missed the flight?|What would you have done if you would miss the flight?||||`,
      `If they had booked earlier, they would have paid less.|Якби вони забронювали раніше, вони б заплатили менше.|If they booked earlier, they would have paid less yesterday.|If they had booked earlier, they would paid less.|If they hadn't booked early, they would have paid more.|If they didn't had booked early, they would paid more.|Would they have paid less if they had booked earlier?|Would they paid less if they had booked earlier?`,
      `He wouldn't have got the job if he hadn't learned English.|Він не отримав би роботу, якби не вивчив англійську.|He won't have got the job if he hadn't learned English.|He wouldn't have got the job if he didn't learned English.||||`,
      `If you had told me, I would have helped you.|Якби ти мені сказала, я б тобі допомогла.|If you had tell me, I would have helped you.|If you had told me, I would helped you.|If you hadn't told me, I wouldn't have helped.|If you didn't told me, I wouldn't helped.|Would you have helped me if I had told you?|Would you helped me if I had told you?`,
      `If the singer hadn't been ill, the show would have gone ahead.|Якби співачка не захворіла, шоу відбулося б.|If the singer wasn't been ill, the show would have gone ahead.|If the singer hadn't been ill, the show would have went ahead.||||`,
      `If I hadn't moved to Warsaw, I wouldn't have met you.|Якби я не переїхала до Варшави, я б тебе не зустріла.|If I hadn't moved to Warsaw, I wouldn't have meet you.|If I wouldn't have moved to Warsaw, I wouldn't have met you.||||`],
    "b2-future": [
      `This time next week, I will be lying on a beach.|У цей час наступного тижня я лежатиму на пляжі.|This time next week, I will lying on a beach.|This time next week, I will be lie on a beach.|This time next week, I won't be working.|This time next week, I won't be work.|What will you be doing this time next week?|What will you doing this time next week?`,
      `By 2030, I will have learned three languages.|До 2030 року я вивчу три мови.|By 2030, I will have learn three languages.|By 2030, I have will learned three languages.|By 2030, I won't have learned Chinese.|By 2030, I will haven't learned Chinese.|Will you have learned three languages by 2030?|Will you have learn three languages by 2030?`,
      `Don't call at eight, we will be having dinner.|Не дзвони о восьмій, ми вечерятимемо.|Don't call at eight, we will having dinner.|Don't call at eight, we will be have dinner.||||`,
      `By the time you arrive, I will have finished the design.|До твого приїзду я вже закінчу дизайн.|By the time you will arrive, I will have finished the design.|By the time you arrive, I will have finish the design.|By the time you arrive, I won't have finished the design.|By the time you arrive, I will haven't finished the design.|Will you have finished the design by the time I arrive?|Will you finished the design by the time I arrive?`,
      `She will be working from home all next week.|Увесь наступний тиждень вона працюватиме з дому.|She will be work from home all next week.|She will working from home all next week.|She won't be working from home next week.|She won't working from home next week.|Will she be working from home next week?|Will she working from home next week?`,
      `In ten years, we will have paid off the flat.|За десять років ми виплатимо квартиру.|In ten years, we will have pay off the flat.|In ten years, we will paid off the flat.||||`,
      `At midnight, the band will still be playing.|Опівночі гурт усе ще гратиме.|At midnight, the band will still playing.|At midnight, the band will still be play.||||`,
      `They will have left by the time we get there.|Вони вже поїдуть, коли ми туди доберемося.|They will have left by the time we will get there.|They will have leave by the time we get there.|They won't have left by the time we get there.|They will not have leave by the time we get there.|Will they have left by the time we get there?|Will they left by the time we get there?`,
      `I'll be waiting for you outside the cinema.|Я чекатиму на тебе біля кінотеатру.|I'll be wait for you outside the cinema.|I'll waiting for you outside the cinema.||||`,
      `By Friday, the website will have been online for a month.|До п'ятниці сайт працюватиме вже місяць.|By Friday, the website will have be online for a month.|By Friday, the website will has been online for a month.||||`],
    "b2-deduction": [
      `She must have forgotten about the meeting.|Вона, мабуть, забула про зустріч.|She must forgot about the meeting.|She must have forget about the meeting.||||`,
      `He can't have finished the book already.|Не може бути, щоб він уже дочитав книжку.|He mustn't have finished the book already.|He can't have finish the book already.||||`,
      `They might have missed the train.|Можливо, вони запізнилися на потяг.|They might missed the train.|They might have miss the train.||||`,
      `I should have saved my file!|Треба було зберегти файл!|I should saved my file!|I should have save my file!||||`,
      `You could have told me earlier.|Ти могла б сказати мені раніше.|You could told me earlier.|You could have tell me earlier.||||`,
      `The lights are off, so they must have gone to bed.|Світло вимкнене, отже вони, мабуть, лягли спати.|The lights are off, so they must have went to bed.|The lights are off, so they must gone to bed.||||`,
      `She can't have been at the party; she was in Paris.|Вона не могла бути на вечірці: вона була в Парижі.|She mustn't have been at the party; she was in Paris.|She can't have be at the party; she was in Paris.||||`,
      `The singer may have lost her voice.|Можливо, співачка втратила голос.|The singer may has lost her voice.|The singer may have lose her voice.||||`,
      `We shouldn't have eaten so much pizza.|Не треба було нам їсти стільки піци.|We shouldn't have ate so much pizza.|We shouldn't eaten so much pizza.||||`,
      `Someone must have taken my headphones.|Хтось, мабуть, узяв мої навушники.|Someone must have took my headphones.|Someone must taken my headphones.||||`],
    "b2-wish": [
      `I wish I had a bigger studio.|Шкода, що в мене немає більшої студії.|I wish I have a bigger studio.|I wish I would have a bigger studio.||||`,
      `I wish I had started learning English earlier.|Шкода, що я не почала вчити англійську раніше.|I wish I have started learning English earlier.|I wish I had start learning English earlier.||||`,
      `She wishes she could sing like Adele.|Вона хотіла б співати як Адель.|She wishes she can sing like Adele.|She wish she could sing like Adele.||||`,
      `I wish you would stop checking your phone.|Хотіла б я, щоб ти перестав перевіряти телефон.|I wish you will stop checking your phone.|I wish you would stop to check your phone.||||`,
      `If only I hadn't sent that email!|Якби ж я не надсилала той лист!|If only I haven't sent that email!|If only I hadn't send that email!||||`,
      `He wishes he lived closer to work.|Він хотів би жити ближче до роботи.|He wishes he lives closer to work.|He wishes he would lived closer to work.||||`,
      `I wish it weren't so cold today.|Шкода, що сьогодні так холодно.|I wish it isn't so cold today.|I wish it not was so cold today.||||`,
      `We wish we had booked a bigger flat.|Шкода, що ми не забронювали більшу квартиру.|We wish we have booked a bigger flat.|We wish we had book a bigger flat.||||`,
      `Do you ever wish you were famous?|Ти колись хотіла бути відомою?|Do you ever wish you are famous?|Do you ever wishes you were famous?||||`,
      `I wish my neighbours wouldn't play drums at night.|Хотіла б я, щоб сусіди не грали на барабанах уночі.|I wish my neighbours don't play drums at night.|I wish my neighbours wouldn't to play drums at night.||||`],
    "b2-usedto": [
      `I'm used to working late.|Я звикла працювати допізна.|I'm used to work late.|I used to working late now.|I'm not used to working late.|I'm not used to work late.|Are you used to working late?|Are you used to work late?`,
      `She is getting used to living in a big city.|Вона звикає жити у великому місті.|She is getting used to live in a big city.|She is get used to living in a big city.|She isn't getting used to living here.|She doesn't getting used to living here.|Is she getting used to living in a big city?|Does she getting used to living in a big city?`,
      `We used to have a cat, but now we have a dog.|Колись у нас була кішка, а тепер собака.|We are used to have a cat, but now we have a dog.|We used to having a cat, but now we have a dog.||||`,
      `He isn't used to the cold weather yet.|Він ще не звик до холодної погоди.|He didn't use to the cold weather yet.|He isn't use to the cold weather yet.||||`,
      `I'll never get used to waking up at 5 a.m.|Я ніколи не звикну прокидатися о 5 ранку.|I'll never get used to wake up at 5 a.m.|I'll never used to waking up at 5 a.m.||||`,
      `I'm not used to speaking English at work.|Я не звикла говорити англійською на роботі.|I'm not used to speak English at work.|I don't used to speaking English at work.|||Are you used to speaking English at work?|Do you used to speaking English at work?`,
      `They got used to the noise after a week.|Вони звикли до шуму за тиждень.|They got used to hear the noise after a week.|They got use to the noise after a week.||||`,
      `My grandmother used to make the best pierogi.|Моя бабуся колись робила найкращі вареники.|My grandmother was used to make the best pierogi.|My grandmother used to making the best pierogi.||||`,
      `I'm not used to being on camera.|Я не звикла бути в кадрі.|I'm not used to be on camera.|I don't used to being on camera.||||`,
      `It took me months to get used to driving on the left.|Мені знадобилися місяці, щоб звикнути їздити лівою смугою.|It took me months to get used to drive on the left.|It took me months to used to driving on the left.||||`],
    "b2-passive-adv": [
      `The new album is being recorded right now.|Новий альбом зараз записують.|The new album is recording by the band right now.|The new album is being record right now.|The new album isn't being recorded now.|The new album isn't recording by them now.|Is the new album being recorded now?|Is the new album recording by them now?`,
      `The report has already been sent.|Звіт уже надіслали.|The report has already sent by me.|The report has already been send.|The report hasn't been sent yet.|The report hasn't sent by me yet.|Has the report been sent yet?|Has the report sent by you yet?`,
      `It is said that the castle is haunted.|Кажуть, що в замку живуть привиди.|It says that the castle is haunted.|It is saying that the castle is haunted.||||`,
      `She is said to be the best designer in town.|Кажуть, вона найкраща дизайнерка в місті.|She is said that she is the best designer in town.|She says to be the best designer in town.||||`,
      `The results will be announced tomorrow.|Результати оголосять завтра.|The results will announce tomorrow by them.|The results will be announce tomorrow.|The results won't be announced tomorrow.|The results won't announced tomorrow.|Will the results be announced tomorrow?|Will the results announced tomorrow?`,
      `The flat was being cleaned when we arrived.|Коли ми приїхали, квартиру саме прибирали.|The flat was cleaning by them when we arrived.|The flat was being clean when we arrived.||||`,
      `It is believed that the song was written in one night.|Вважають, що пісню написали за одну ніч.|It believes that the song was written in one night.|It is believed that the song wrote in one night.||||`,
      `The bridge has been closed for repairs.|Міст закрили на ремонт.|The bridge has closed for repairs by workers.|The bridge has been close for repairs.|The bridge hasn't been closed.|The bridge hasn't closed by anyone.|Has the bridge been closed?|Has the bridge closed by them?`,
      `Your order will have been delivered by Friday.|Твоє замовлення доставлять до п'ятниці.|Your order will have delivered by Friday by us.|Your order will have been deliver by Friday.||||`,
      `The painting is thought to be worth millions.|Вважається, що картина коштує мільйони.|The painting is thought that it is worth millions.|The painting thinks to be worth millions.||||`],

    "c1-inversion": [
      `Never have I heard such a beautiful voice.|Ніколи я не чула такого гарного голосу.|Never I have heard such a beautiful voice.|Never have heard I such a beautiful voice.||||`,
      `Rarely do we eat out on weekdays.|Ми рідко їмо поза домом у будні.|Rarely we do eat out on weekdays.|Rarely do we eats out on weekdays.||||`,
      `Not only did she write the song, but she also produced it.|Вона не лише написала пісню, а й спродюсувала її.|Not only she wrote the song, but she also produced it.|Not only did she wrote the song, but she also produced it.||||`,
      `Hardly had I sat down when the phone rang.|Ледве я сіла, як задзвонив телефон.|Hardly I had sat down when the phone rang.|Hardly had I sit down when the phone rang.||||`,
      `Under no circumstances should you share your password.|За жодних обставин не діліться паролем.|Under no circumstances you should share your password.|Under no circumstances should you to share your password.||||`,
      `Only then did I realise my mistake.|Лише тоді я усвідомила свою помилку.|Only then I did realise my mistake.|Only then did I realised my mistake.||||`,
      `Little did they know what was waiting for them.|Вони й гадки не мали, що на них чекає.|Little they did know what was waiting for them.|Little did they knew what was waiting for them.||||`,
      `Seldom have I seen such a messy office.|Рідко я бачила такий безлад в офісі.|Seldom I have seen such a messy office.|Seldom have I saw such a messy office.||||`,
      `No sooner had we arrived than it started to rain.|Щойно ми приїхали, як почався дощ.|No sooner we had arrived than it started to rain.|No sooner had we arrive than it started to rain.||||`,
      `Not until the end of the film did I understand the plot.|Лише в кінці фільму я зрозуміла сюжет.|Not until the end of the film I did understand the plot.|Not until the end of the film did I understood the plot.||||`],
    "c1-cleft": [
      `What I need is a long holiday.|Що мені потрібно, то це довга відпустка.|What I need it is a long holiday.|What do I need is a long holiday.||||`,
      `It was in Paris that we first met.|Саме в Парижі ми вперше зустрілися.|It was in Paris what we first met.|It were in Paris that we first met.||||`,
      `What annoys me is people talking in the cinema.|Мене дратує, коли люди розмовляють у кіно.|What annoys me it is people talking in the cinema.|What does annoy me is people talking in the cinema.||||`,
      `It was my sister who taught me to draw.|Саме сестра навчила мене малювати.|It was my sister which taught me to draw.|It were my sister who taught me to draw.||||`,
      `All I want is a quiet evening.|Усе, чого я хочу, це тихий вечір.|All what I want is a quiet evening.|All I want are a quiet evening.||||`,
      `What she did was quit her job and open a café.|Вона взяла й звільнилася та відкрила кафе.|What she did was she quit her job and open a café.|What did she do was quit her job and open a café.||||`,
      `It's the chorus that I can't get out of my head.|Саме приспів не виходить у мене з голови.|It's the chorus what I can't get out of my head.|It's the chorus that I can't get it out of my head.||||`,
      `The reason why I left was the salary.|Причиною, чому я пішла, була зарплата.|The reason because I left was the salary.|The reason why did I leave was the salary.||||`,
      `It wasn't until midnight that the party started.|Вечірка почалася лише опівночі.|It wasn't until midnight what the party started.|It wasn't until midnight that the party didn't start.||||`,
      `What surprised me most was how friendly everyone was.|Найбільше мене здивувало, які всі привітні.|What surprised me most it was how friendly everyone was.|What did surprise me most was how friendly was everyone.||||`],
    "c1-participle": [
      `Having finished the track, she sent it to the label.|Закінчивши трек, вона надіслала його лейблу.|Having finish the track, she sent it to the label.|Have finished the track, she sent it to the label.||||`,
      `Written in 1990, the song is still popular.|Написана в 1990 році, пісня досі популярна.|Writing in 1990, the song is still popular.|Having written in 1990, the song is still popular.||||`,
      `Walking down the street, I saw an old friend.|Ідучи вулицею, я побачила старого друга.|Walked down the street, I saw an old friend.|Walk down the street, I saw an old friend.||||`,
      `Not knowing what to say, he just smiled.|Не знаючи, що сказати, він просто усміхнувся.|Not knew what to say, he just smiled.|Not know what to say, he just smiled.||||`,
      `Having lived in London, she speaks perfect English.|Поживши в Лондоні, вона чудово говорить англійською.|Having live in London, she speaks perfect English.|Have lived in London, she speaks perfect English.||||`,
      `Exhausted after the gig, the band went straight to bed.|Виснажений після концерту, гурт одразу ліг спати.|Exhausting after the gig, the band went straight to bed.|Having exhausted after the gig, the band went straight to bed.||||`,
      `Feeling nervous, she walked onto the stage.|Хвилюючись, вона вийшла на сцену.|Felt nervous, she walked onto the stage.|Feel nervous, she walked onto the stage.||||`,
      `Having been told the news, we called our parents.|Почувши новину, ми зателефонували батькам.|Having told the news, we called our parents.|Having been tell the news, we called our parents.||||`,
      `The woman sitting next to me was a famous actress.|Жінка, що сиділа поруч зі мною, була відомою акторкою.|The woman sitted next to me was a famous actress.|The woman sitting next to me she was a famous actress.||||`,
      `Built in the 14th century, the castle attracts many tourists.|Збудований у XIV столітті, замок приваблює багато туристів.|Building in the 14th century, the castle attracts many tourists.|Having built in the 14th century, the castle attracts many tourists.||||`],
    "c1-mixed": [
      `You can borrow my camera provided that you return it on Monday.|Можеш позичити мій фотоапарат за умови, що повернеш його в понеділок.|You can borrow my camera provided that you will return it on Monday.|You can borrow my camera provided that you returned it on Monday.||||`,
      `Take an umbrella in case it rains.|Візьми парасольку на випадок дощу.|Take an umbrella in case it will rain.|Take an umbrella in case of it rains.||||`,
      `Had I known, I would have called you.|Якби я знала, я б тобі зателефонувала.|Had I knew, I would have called you.|If had I known, I would have called you.||||`,
      `Should you need any help, just call me.|Якщо тобі знадобиться допомога, просто подзвони.|Should you needed any help, just call me.|If should you need any help, just call me.||||`,
      `Were I you, I would accept the offer.|На твоєму місці я б прийняла пропозицію.|Was I you, I would accept the offer.|Were I you, I will accept the offer.||||`,
      `As long as you practise every day, you will improve.|Якщо практикуватимешся щодня, ти покращишся.|As long as you will practise every day, you will improve.|As long as you practise every day, you improve will.||||`,
      `Unless we leave now, we'll miss the start.|Якщо ми не вийдемо зараз, то пропустимо початок.|Unless we don't leave now, we'll miss the start.|Unless we will leave now, we'll miss the start.||||`,
      `But for your help, I would have failed the exam.|Якби не твоя допомога, я б провалила іспит.|But for you helped, I would have failed the exam.|But for your help, I would have fail the exam.||||`,
      `Save your work regularly; otherwise you might lose it.|Зберігай роботу регулярно, інакше можеш її втратити.|Save your work regularly; otherwise you might lost it.|Save your work regularly; unless you might lose it.||||`,
      `If I had taken that job, I would be living in Berlin now.|Якби я погодилася на ту роботу, я б зараз жила в Берліні.|If I had took that job, I would be living in Berlin now.|If I had taken that job, I will be living in Berlin now.||||`],
    "c1-emphasis": [
      `The more I practise, the better I get.|Чим більше я практикуюся, тим краще в мене виходить.|The more I practise, the more better I get.|More I practise, the better I get.||||`,
      `I do love your new haircut!|Мені дуже подобається твоя нова зачіска!|I do loves your new haircut!|I does love your new haircut!||||`,
      `She did call you, but you didn't answer.|Вона ж дзвонила тобі, але ти не відповів.|She did called you, but you didn't answer.|She does called you, but you didn't answer.||||`,
      `It was such a good concert that we stayed till the end.|Концерт був такий класний, що ми лишилися до кінця.|It was so a good concert that we stayed till the end.|It was such good concert that we stayed till the end.||||`,
      `The film was so boring that I fell asleep.|Фільм був такий нудний, що я заснула.|The film was such boring that I fell asleep.|The film was so boring as I fell asleep.||||`,
      `The sooner we start, the sooner we finish.|Чим раніше почнемо, тим раніше закінчимо.|The sooner we start, sooner we finish.|The soon we start, the soon we finish.||||`,
      `I really do appreciate your help.|Я справді дуже ціную твою допомогу.|I really do appreciates your help.|I really does appreciate your help.||||`,
      `She has such beautiful handwriting!|У неї такий гарний почерк!|She has such a beautiful handwriting!|She has so beautiful handwriting!||||`,
      `The older I get, the less I care about other people's opinions.|Чим старша я стаю, тим менше мене хвилює чужа думка.|The older I get, the fewer I care about other people's opinions.|The old I get, the less I care about other people's opinions.||||`,
      `It was so cold that the lake froze.|Було так холодно, що озеро замерзло.|It was such cold that the lake froze.|It was so cold so the lake froze.||||`],
    "c1-futurepast": [
      `I was going to call you, but my phone died.|Я збиралася тобі подзвонити, але телефон розрядився.|I was going call you, but my phone died.|I was go to call you, but my phone died.||||`,
      `She said she would help me with the website.|Вона сказала, що допоможе мені з сайтом.|She said she will helps me with the website.|She said she would helped me with the website.||||`,
      `We were about to leave when the guests arrived.|Ми якраз збиралися йти, коли прийшли гості.|We were about leaving when the guests arrived.|We were about to left when the guests arrived.||||`,
      `I knew it would rain, so I took an umbrella.|Я знала, що буде дощ, тому взяла парасольку.|I knew it will rained, so I took an umbrella.|I knew it would rained, so I took an umbrella.||||`,
      `They were going to get married in June.|Вони збиралися одружитися в червні.|They were going to got married in June.|They was going to get married in June.||||`,
      `He promised he would never be late again.|Він пообіцяв, що більше ніколи не запізниться.|He promised he will never been late again.|He promised he would never was late again.||||`,
      `The concert was about to start, so we ran.|Концерт ось-ось мав початися, тож ми побігли.|The concert was about starting, so we ran.|The concert was about to started, so we ran.||||`,
      `I thought you were going to bring the cake.|Я думала, що ти принесеш торт.|I thought you was going to bring the cake.|I thought you were going to brought the cake.||||`,
      `Little did she know that she would become famous.|Вона й не знала, що стане відомою.|Little did she knew that she would become famous.|Little she did know that she would become famous.||||`,
      `We were to meet at noon, but he never came.|Ми мали зустрітися опівдні, але він так і не прийшов.|We were meet at noon, but he never came.|We was to meet at noon, but he never came.||||`],

    "c2-subjunctive": [
      `I suggest that she be informed immediately.|Пропоную негайно її поінформувати.|I suggest that she to be informed immediately.|I suggest that she will be informed immediately.||||`,
      `It's essential that every member attend the meeting.|Важливо, щоб кожен учасник був на зустрічі.|It's essential that every member attending the meeting.|It's essential that every member will attend the meeting.||||`,
      `It's time we went home.|Нам пора додому.|It's time we go home.|It's time we will go home.||||`,
      `I'd rather you didn't smoke here.|Я б воліла, щоб ти тут не курив.|I'd rather you don't smoke here.|I'd rather you not to smoke here.||||`,
      `He acts as if he were the boss.|Він поводиться так, ніби він бос.|He acts as if he is being the boss.|He acts as if he will be the boss.||||`,
      `The doctor recommended that he rest for a week.|Лікар порадив йому відпочивати тиждень.|The doctor recommended that he resting for a week.|The doctor recommended that he to rest for a week.||||`,
      `If I were rich, I'd open an animation studio.|Якби я була багата, я б відкрила анімаційну студію.|If I would be rich, I'd open an animation studio.|If I am rich, I'd open an animation studio.||||`,
      `She insisted that the contract be signed today.|Вона наполягла, щоб контракт підписали сьогодні.|She insisted that the contract to be signed today.|She insisted that the contract will be signed today.||||`,
      `It's high time you found a new hobby.|Тобі давно пора знайти нове хобі.|It's high time you find a new hobby.|It's high time you will find a new hobby.||||`,
      `Suppose you lost your job tomorrow, what would you do?|Припустімо, ти завтра втратиш роботу, що ти робитимеш?|Suppose you would lose your job tomorrow, what would you do?|Suppose you lost your job tomorrow, what will you would do?||||`,
      `God save the King!|Боже, бережи короля!|God saves the King!|God to save the King!||||`,
      `Be that as it may, we still need a decision.|Хай там як, нам усе одно потрібне рішення.|Being that as it may, we still need a decision.|Be that as it might be, we still need a decision.||||`,
      `It is vital that the data not be shared.|Вкрай важливо, щоб дані не поширювали.|It is vital that the data not to be shared.|It is vital that the data doesn't be shared.||||`,
      `I wish it were Friday already.|Хотілося б, щоб уже була п'ятниця.|I wish it is Friday already.|I wish it will be Friday already.||||`],
    "c2-ellipsis": [
      `"I love jazz." "So do I."|«Я люблю джаз». «Я теж».|"I love jazz." "So I do."|"I love jazz." "So am I."||||`,
      `"I can't swim." "Neither can I."|«Я не вмію плавати». «Я теж ні».|"I can't swim." "Neither I can."|"I can't swim." "So can't I."||||`,
      `"Will it snow tomorrow?" "I hope so."|«Завтра буде сніг?» «Сподіваюся».|"Will it snow tomorrow?" "I hope it."|"Will it snow tomorrow?" "I hope yes."||||`,
      `"Is the shop open?" "I'm afraid not."|«Магазин відчинений?» «На жаль, ні».|"Is the shop open?" "I'm afraid no."|"Is the shop open?" "I'm afraid not it."||||`,
      `She's been to Japan, and so has her husband.|Вона була в Японії, і її чоловік теж.|She's been to Japan, and so did her husband.|She's been to Japan, and so her husband has.||||`,
      `"Would you like to come?" "I'd love to."|«Хочеш прийти?» «Із задоволенням».|"Would you like to come?" "I'd love."|"Would you like to come?" "I'd love it to."||||`,
      `"Do you think he'll call?" "I guess not."|«Думаєш, він подзвонить?» «Мабуть, ні».|"Do you think he'll call?" "I don't guess."|"Do you think he'll call?" "I guess no."||||`,
      `You can come if you want to.|Можеш прийти, якщо хочеш.|You can come if you want it.|You can come if you want to it.||||`,
      `"I didn't like the film." "Nor did I."|«Мені не сподобався фільм». «Мені теж».|"I didn't like the film." "Nor I did."|"I didn't like the film." "Nor didn't I."||||`,
      `"Is it going to rain?" "I suppose so."|«Буде дощ?» «Мабуть, так».|"Is it going to rain?" "I suppose it."|"Is it going to rain?" "I suppose yes."||||`,
      `He said he'd fix it, and he did.|Він сказав, що полагодить, і полагодив.|He said he'd fix it, and he fixed.|He said he'd fix it, and he did it fix.||||`,
      `"Are you coming to the gig?" "I might."|«Ти прийдеш на концерт?» «Можливо».|"Are you coming to the gig?" "I might be come."|"Are you coming to the gig?" "I might to."||||`,
      `Some people like early mornings; others don't.|Дехто любить ранки, а дехто ні.|Some people like early mornings; others doesn't.|Some people like early mornings; others not like.||||`,
      `"Can you help me?" "Sorry, I can't."|«Допоможеш?» «Вибач, не можу».|"Can you help me?" "Sorry, I don't can."|"Can you help me?" "Sorry, I can't it."||||`],
    "c2-style": [
      `The committee reached a decision on Friday.|Комітет ухвалив рішення в п'ятницю.|The committee reached a decide on Friday.|The committee reached a decidement on Friday.||||`,
      `There has been a significant improvement in sales.|Продажі суттєво покращилися.|There has been a significant improve in sales.|There has been a significant improval in sales.||||`,
      `The failure of the project surprised everyone.|Провал проєкту всіх здивував.|The fail of the project surprised everyone.|The failment of the project surprised everyone.||||`,
      `We would appreciate your prompt reply.|Будемо вдячні за швидку відповідь.|We would appreciate your prompt replying.|We gonna appreciate your prompt reply.||||`,
      `Please find attached the requested documents.|У вкладенні запитані документи.|Please find attach the requested documents.|Please find attached the request documents.||||`,
      `The rise in prices has affected consumers.|Зростання цін вплинуло на споживачів.|The rise in prices has effected consumers.|The rise in prices have affected consumers.||||`,
      `I am writing to enquire about the vacancy.|Пишу, щоб дізнатися про вакансію.|I am writing to enquiring about the vacancy.|I'm writing for enquire about the vacancy.||||`,
      `Consequently, the meeting was postponed.|Отже, зустріч перенесли.|Consequently, the meeting was postpone.|Consequently, the meeting postponed by us.||||`,
      `The introduction of the new policy caused confusion.|Запровадження нової політики спричинило плутанину.|The introduce of the new policy caused confusion.|The introducement of the new policy caused confusion.||||`,
      `Our analysis shows a clear trend.|Наш аналіз показує чітку тенденцію.|Our analyse shows a clear trend.|Our analysis show a clear trend.||||`,
      `Should you have any questions, do not hesitate to contact us.|Якщо маєте запитання, звертайтеся.|Should you have any questions, do not hesitate contacting us.|Should you to have any questions, do not hesitate to contact us.||||`,
      `The development of the app took two years.|Розробка застосунку тривала два роки.|The develop of the app took two years.|The developement of the app took two years.||||`,
      `Her contribution to the project was invaluable.|Її внесок у проєкт був безцінним.|Her contribute to the project was invaluable.|Her contribution to the project was unvaluable.||||`,
      `Nevertheless, the results were encouraging.|Проте результати були обнадійливими.|Nevertheless, the results were encourage.|Nevertheless, the results was encouraging.||||`],
    "c2-idioms": [
      `Break a leg at your audition tonight!|Ні пуху ні пера на прослуховуванні!|Break your legs at your audition tonight!|Break a foot at your audition tonight!||||`,
      `Learning C2 grammar is not a piece of cake.|Вивчити граматику C2 не так просто.|Learning C2 grammar is not a part of cake.|Learning C2 grammar is not a piece of pie.||||`,
      `Let's call it a day and go home.|Давай на сьогодні закінчимо й підемо додому.|Let's call it a night day and go home.|Let's name it a day and go home.||||`,
      `She spilled the beans about the surprise party.|Вона проговорилася про вечірку-сюрприз.|She spilled the peas about the surprise party.|She dropped the beans about the surprise party.||||`,
      `I'm feeling a bit under the weather today.|Я сьогодні трохи нездужаю.|I'm feeling a bit below the weather today.|I'm feeling a bit under the rain today.||||`,
      `The new app costs an arm and a leg.|Новий застосунок коштує шалених грошей.|The new app costs a hand and a leg.|The new app costs an arm and a foot.||||`,
      `We need to think outside the box.|Нам треба мислити нестандартно.|We need to think out of the boxes.|We need to think outside the bag.||||`,
      `He finally got the hang of the new software.|Він нарешті розібрався з новою програмою.|He finally got the hanging of the new software.|He finally took the hang of the new software.||||`,
      `Don't beat around the bush, just tell me.|Не ходи околяса, просто скажи.|Don't beat around the tree, just tell me.|Don't hit around the bush, just tell me.||||`,
      `I'll take a rain check on dinner tonight.|Давай перенесемо вечерю на інший раз.|I'll take a rain ticket on dinner tonight.|I'll take a snow check on dinner tonight.||||`,
      `That joke went right over my head.|Я зовсім не зрозуміла того жарту.|That joke went right over my hat.|That joke went right under my head.||||`,
      `She's on cloud nine after the concert.|Вона на сьомому небі після концерту.|She's on cloud seven after the concert.|She's in cloud nine after the concert.||||`,
      `Let's play it by ear this weekend.|Давай на вихідних вирішимо на місці.|Let's play it by eye this weekend.|Let's play it with ear this weekend.||||`,
      `Every cloud has a silver lining.|Немає лиха без добра.|Every cloud has a golden lining.|Every cloud have a silver lining.||||`]
  };

  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const parse = s => { const [en, uk, w1, w2, neg, negW, q, qW] = s.split("|"); return { en, uk, w1, w2, neg, negW, q, qW }; };
  const chunk = (arr, size) => { const n = Math.max(1, Math.ceil(arr.length / size)), per = Math.ceil(arr.length / n), out = []; for (let i = 0; i < arr.length; i += per) out.push(arr.slice(i, i + per)); return out; };
  const order = en => { const end = (en.match(/[?.!"]+$/) || [""])[0], ws = en.slice(0, en.length - end.length).split(" "), wrong = [];
    for (let k = 0; k < 20 && wrong.length < 2; k++) { const w = shuf(ws).join(" "), s = w + end; if (s !== en && !wrong.includes(s)) wrong.push(s); }
    while (wrong.length < 2) wrong.push(ws.slice().reverse().join(" ") + end + " ".repeat(wrong.length));
    return { q: `Склади речення: ${shuf(ws).join(" / ")}`, o: [en, ...wrong], a: 0, say: en }; };

  /* tasks for one unit; size = sentences per task (smaller size = more tasks) */
  function tasksFor(u, size) {
    const L = (D[u.id] || []).map(parse); if (!L.length) return [];
    const out = [], parts = chunk(L, size), other = (r, key) => shuf(L.filter(x => x !== r)).map(x => x[key]);
    parts.forEach((p, i) => {
      const n = parts.length > 1 ? ` ${i + 1}` : "";
      out.push({ key: "d-pick" + i, kind: "Правильно чи помилка" + n, title: u.title, unit: u, items: () => shuf(p).map(r => ({ q: "Яке речення правильне?", o: [r.en, r.w1, r.w2], a: 0, say: r.en })) });
      out.push({ key: "d-tr" + i, kind: "Переклад речень" + n, title: u.title, unit: u, items: () => shuf(p).map(r => ({ q: `Як англійською: «${r.uk}»`, o: [r.en, r.w1, other(r, "en")[0]], a: 0, say: r.en })) });
      out.push({ key: "d-mean" + i, kind: "Що означає" + n, title: u.title, unit: u, items: () => shuf(p).map(r => ({ q: r.en, o: [r.uk, ...other(r, "uk").slice(0, 2)], a: 0, say: r.en })) });
      out.push({ key: "d-ord" + i, kind: "Склади речення" + n, title: u.title, unit: u, items: () => shuf(p).filter(r => r.en.split(" ").length <= 14).map(r => order(r.en)) });
    });
    const forms = []; for (const r of L) { if (r.neg) forms.push({ q: `Заперечення до: ${r.en}`, o: [r.neg, r.negW, r.w1], a: 0, say: r.neg }); if (r.q) forms.push({ q: `Питання до: ${r.en}`, o: [r.q, r.qW, r.neg || r.w1], a: 0, say: r.q }); }
    chunk(forms, 6).forEach((p, i, all) => { if (p.length >= 3) out.push({ key: "d-form" + i, kind: "Заперечення і питання" + (all.length > 1 ? ` ${i + 1}` : ""), title: u.title, unit: u, items: () => shuf(p) }); });
    return out;
  }
  /* "which sentence is right" from a unit's own test and choice items that have a ___ gap (all levels) */
  function autoPick(u) {
    const src = [...(u.test || []).map(t => [t[0], t[1], t[2]])]; for (const x of u.ex || []) if (x.t === "choice") for (const it of x.items) if (it[0]) src.push(it);
    const items = src.filter(([q, o]) => /_{2,}/.test(q) && o && o.length >= 2).map(([q, o, a]) => { const fill = w => q.replace(/_{2,}/, w).replace(/\s+/g, " "); return { q: "Яке речення правильне?", o: [fill(o[a]), ...o.filter((_, j) => j !== a).slice(0, 2).map(fill)], a: 0, say: fill(o[a]) }; });
    return items.length >= 3 ? [{ key: "d-auto", kind: "Правильно чи помилка", title: u.title, unit: u, items: () => shuf(items).slice(0, 6) }] : [];
  }
  window.DRILL = { tasksFor, autoPick, has: id => !!D[id], data: D };
})();
