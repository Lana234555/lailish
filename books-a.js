/* books-a.js — Lailish library, real books with chapters (A1–B1). Adapted public-domain classics, retold for learners.
   Format: { id, lvl, style, emo, title, by, uk, ch: [{ t, text, q: [question, [options], rightIndex] }] } */
window.LIB_BOOKS = (window.LIB_BOOKS || []).concat([
{ id: "bk-alice", lvl: "A1", style: "fairy", emo: "🐇", title: "Alice in Wonderland", by: "Lewis Carroll · переказ Lailish", uk: "Дівчинка Аліса біжить за білим кроликом і потрапляє в дивну країну, де все навпаки.",
  ch: [
  { t: "The White Rabbit", text:
`Alice is a little girl. She is seven years old. It is a hot summer day, and Alice is in the garden with her sister. Her sister is reading a book. The book has no pictures. "A book with no pictures is boring," Alice thinks.

Then she sees a white rabbit. The rabbit has pink eyes and a blue jacket. He has a small watch in his hand. "Oh no! Oh no! I am late!" says the rabbit. He runs across the garden.

A rabbit with a watch? A rabbit with a jacket? Alice is very surprised. She stands up and runs after him. The rabbit goes into a big hole under a tree. Alice goes into the hole too.

The hole is very deep. Alice falls and falls. It is dark, but she is not afraid. She sees cups, books and maps on the walls. "When can I stop?" she asks. Then, bump! She is on the floor. She is in a long hall with many doors.`,
    q: ["Why does Alice run after the rabbit?", ["He has a watch and a jacket, and she is surprised", "He has her book", "Her sister tells her to run"], 0] },
  { t: "Too Big, Too Small", text:
`All the doors in the hall are closed. Alice is sad. Then she sees a little glass table. On the table there is a very small gold key. The key opens a very small door. Behind the door there is a beautiful garden with flowers and fountains. But Alice is too big for the door.

On the table there is now a little bottle. On the bottle it says: "DRINK ME". Alice drinks. "What a strange feeling!" she says. She is very small now, only ten inches tall. Now she can go into the garden! But oh no, the key is on the table, and the table is too high.

Then Alice sees a little cake. On the cake it says: "EAT ME". She eats it. Now she is very, very tall. Her head is near the ceiling. "Goodbye, feet!" she says. Alice starts to cry. Her tears are big, and soon there is a lake of tears in the hall.`,
    q: ["What happens when Alice eats the cake?", ["She becomes very tall", "She becomes very small", "She falls asleep"], 0] },
  { t: "The Blue Caterpillar", text:
`Alice is small again. She swims out of the lake of tears and walks into a big forest. The flowers in this forest are taller than Alice. She sees a big mushroom. On the mushroom there is a blue caterpillar. He is very calm and very slow.

"Who are you?" asks the caterpillar.
"I don't know," says Alice. "I was a girl this morning. But now I am big, then small, then big again. I don't understand."
"Hmm," says the caterpillar. He is quiet for a long time.

Then he says: "One side of the mushroom makes you taller. The other side makes you smaller." And he goes away.

Alice takes a little piece from each side. She eats a little, and a little more, very carefully. At last she is her normal size again. "Good!" she says. "Now I can find the beautiful garden."`,
    q: ["What does the caterpillar tell Alice?", ["The mushroom can make her taller or smaller", "Where the rabbit lives", "How to go home"], 0] },
  { t: "A Mad Tea Party", text:
`Alice walks to a little house. In front of the house there is a long table. Three friends are sitting at the table: the Hatter, the March Hare and a little Dormouse. The Dormouse is asleep. They are having tea.

The table is very long, but the friends are all at one end. "No room! No room!" they say.
"There is a lot of room," says Alice, and she sits down in a big armchair.

The Hatter looks at Alice. "Why is a raven like a writing desk?" he asks.
"I like riddles," says Alice. "Let me think."
But the Hatter doesn't know the answer. Nobody knows the answer!

At this party it is always six o'clock, always tea time. They never wash the cups. They just move to the next chair. "This is the silliest tea party in the world," says Alice. She gets up and walks away.`,
    q: ["Why is it always tea time at the party?", ["It is always six o'clock there", "The Hatter loves cake", "Alice asks for tea"], 0] },
  { t: "The Queen of Hearts", text:
`At last Alice finds the beautiful garden. It is full of red roses. But the roses are not red! Three gardeners are painting white roses red. They are playing cards, not people. "The Queen wants red roses," they say. "She is very angry."

Then the Queen of Hearts comes. She is big and loud. "Off with her head!" she shouts all the time. Everybody is afraid of her. But Alice is not afraid. "You are only a pack of cards!" she says.

The Queen is very angry. All the cards fly up into the air and fall on Alice. Alice shouts and closes her eyes.

When she opens her eyes, she is in the garden at home. Her sister is next to her. "Wake up, Alice," says her sister. "It is late." Alice smiles. "I had a wonderful dream," she says, and she tells her sister all about Wonderland.`,
    q: ["Where is Alice at the end?", ["In the garden at home with her sister", "In the Queen's castle", "At the tea party"], 0] }
  ] },

{ id: "bk-oz", lvl: "A2", style: "classic", emo: "🌪️", title: "The Wonderful Wizard of Oz", by: "L. Frank Baum · переказ Lailish", uk: "Торнадо забирає дівчинку Дороті в чарівну країну Оз. Щоб повернутися додому, вона шукає великого чарівника.",
  ch: [
  { t: "The Cyclone", text:
`Dorothy lived on a small farm in Kansas with Uncle Henry, Aunt Em and her little black dog, Toto. Everything around the farm was grey: the grass, the house, even the sky. Only Toto was not grey, and he made Dorothy laugh every day.

One afternoon the sky became very dark. Uncle Henry looked at the clouds. "A cyclone is coming!" he shouted. "Quick, everybody into the cellar!" Aunt Em ran to the cellar, but Toto was scared and hid under the bed. Dorothy ran to catch him.

Suddenly the house began to shake. The wind lifted it high into the air, with Dorothy and Toto inside. The house flew for hours. At first Dorothy was afraid, but after a while she got tired, lay down on her bed and fell asleep.

When she woke up, the house was on the ground again. Dorothy opened the door and saw a beautiful country. There were green trees, bright flowers and a little blue river. Small people in blue clothes were walking towards her. "Welcome to the Land of Oz," they said.`,
    q: ["Why didn't Dorothy go into the cellar?", ["She was trying to catch Toto", "She wanted to see the cyclone", "The cellar was closed"], 0] },
  { t: "The Yellow Brick Road", text:
`An old woman with a white hat came to Dorothy. "I am the Good Witch of the North," she said. "Your house fell on the Wicked Witch of the East. She is dead, and now the little Munchkin people are free. Thank you!"

Dorothy was surprised. "I didn't want to hurt anybody," she said. "I only want to go home to Kansas."
"Only the Great Wizard of Oz can help you," said the Good Witch. "He lives in the Emerald City. Follow the road of yellow bricks." She gave Dorothy a pair of silver shoes and a kiss on her forehead. "This kiss will protect you."

So Dorothy put on the silver shoes, took a basket of bread, and started to walk along the yellow brick road with Toto. The road was long, but the day was sunny, and the birds were singing.

In a corn field she saw a scarecrow on a pole. Suddenly the scarecrow winked at her. "Good morning," he said. "Could you help me down?" Dorothy helped him. "Thank you," said the Scarecrow. "I have no brain, only straw in my head. Do you think the Wizard can give me a brain?" "Come with us and ask him," said Dorothy.`,
    q: ["What does the Scarecrow want from the Wizard?", ["A brain", "A heart", "New shoes"], 0] },
  { t: "New Friends", text:
`In the forest Dorothy and the Scarecrow heard a strange sound. They found a man made of tin. He was holding an axe, but he couldn't move. "Oil," he said quietly. "Please bring the oil can." Dorothy oiled his arms and legs, and soon he could walk again.

"I was a real man once," said the Tin Woodman, "but now I have no heart. Without a heart I can't love anybody. I want to ask the Wizard for a heart." So now there were three friends on the yellow road.

A little later a huge lion jumped onto the road and roared. He tried to bite Toto, but Dorothy hit him on the nose. "Don't you dare bite my dog!" she shouted. The Lion started to cry. "I know, I know," he said. "I am a coward. I am afraid of everything. If I had courage, I could be the King of the Forest."

"Come with us," said Dorothy kindly. "Maybe the Wizard can give you courage." So the four friends walked on together: a girl, a scarecrow, a tin man and a cowardly lion, and a small dog who wasn't afraid of anything.`,
    q: ["What does the Lion want?", ["Courage", "Oil", "A new home"], 0] },
  { t: "The Emerald City", text:
`After many days the friends saw a green light in the sky. It was the Emerald City. Everything there was green: the houses, the streets, the windows, even the lemonade. A guard gave them green glasses. "Everybody must wear them," he said. "The city is too bright."

The Wizard agreed to see them, but one at a time. Dorothy saw a giant head on a throne. The Scarecrow saw a beautiful lady. The Tin Woodman saw a terrible animal, and the Lion saw a ball of fire. Each time the Wizard said the same thing: "First, destroy the Wicked Witch of the West. Then I will help you."

The friends were very afraid, but they went to the West. The Wicked Witch sent wolves, crows and flying monkeys. The monkeys caught Dorothy and the Lion and took them to the Witch's castle. Dorothy had to clean the kitchen all day. The Witch wanted her silver shoes.

One day the Witch stole one shoe. Dorothy was so angry that she threw a bucket of water at her. "Oh no!" cried the Witch. "Water! I am melting!" And in a few seconds the Wicked Witch was gone.`,
    q: ["How did Dorothy destroy the Wicked Witch?", ["She threw water at her", "She hit her with a shoe", "The Lion roared at her"], 0] },
  { t: "There Is No Place Like Home", text:
`The friends went back to the Emerald City. This time Toto ran behind a screen in the throne room and pulled it down. Behind it stood a little old man. "Who are you?" asked Dorothy. "I am the Great Wizard," he said sadly. "But I am not really a wizard. I am just an ordinary man from America. I came here in a balloon many years ago."

Still, the little man was clever. He gave the Scarecrow a head full of pins and needles. "Now you will be sharp," he said. He gave the Tin Woodman a red silk heart, and he gave the Lion a green drink. "Drink this, and you will be brave." The friends were very happy. In fact, they had a brain, a heart and courage all the time. They just didn't know it.

The Wizard tried to take Dorothy home in his balloon, but it flew away without her. Then the Good Witch of the South told her a secret. "Your silver shoes can take you anywhere. Knock your heels together three times and say where you want to go."

Dorothy hugged her friends goodbye. She held Toto, knocked her heels three times and said, "Take me home to Aunt Em!" In a moment she was standing in front of the little grey farmhouse. Aunt Em ran out and kissed her. "Where have you been?" she cried. "In the Land of Oz," said Dorothy. "And I'm so glad to be home."`,
    q: ["What did Dorothy learn about her friends?", ["They already had a brain, a heart and courage", "They wanted to stay in Kansas", "They were real wizards"], 0] }
  ] },

{ id: "bk-peter", lvl: "B1", style: "adventure", emo: "🧚", title: "Peter Pan", by: "J. M. Barrie · переказ Lailish", uk: "Хлопчик, який ніколи не дорослішає, забирає Венді та її братів на острів Ніколи, де живуть пірати, феї й загублені хлопчики.",
  ch: [
  { t: "The Boy at the Window", text:
`All children grow up, except one. The Darling family lived in a quiet house in London: Mr and Mrs Darling, their daughter Wendy and her two little brothers, John and Michael. Their nurse was a big, serious dog called Nana, who made sure the children took their medicine and went to bed on time.

One night Mrs Darling was sitting in the nursery when she saw a strange boy at the window. He was dressed in leaves, and a tiny light was flying around him. Nana barked, jumped at the window and closed it so quickly that the boy escaped but his shadow was caught. Mrs Darling rolled the shadow up and put it in a drawer.

A week later the boy came back for his shadow. He found it, but he couldn't make it stay on his feet. He sat on the floor and started to cry. The noise woke Wendy up. "Why are you crying?" she asked politely. "My shadow won't stick," the boy said.

Wendy took out her needle and thread and sewed the shadow onto his feet. It hurt a little, but the boy was very brave. Then he jumped around the room, completely delighted with himself. "My name is Peter Pan," he said. "I ran away the day I was born, because I heard my parents talking about what I would be when I became a man. I don't ever want to be a man. I want to always be a little boy and have fun."`,
    q: ["Why did Peter run away when he was a baby?", ["He didn't want to grow up", "His parents were unkind", "He wanted to find Wendy"], 0] },
  { t: "Second to the Right", text:
`The little light was a fairy called Tinker Bell. She spoke in a sound like tiny golden bells, and she was very jealous of Wendy from the first moment. Peter explained that he lived in Neverland with the Lost Boys, children who had fallen out of their prams when nobody was looking. "We have no mother," he said. "Nobody tells us stories."

"I know lots of stories," said Wendy. Peter's eyes shone. "Then come with us to Neverland! You can be our mother and tell us stories every night." Wendy hesitated. "But I can't fly," she said. "I'll teach you," answered Peter.

He woke up John and Michael, and he blew fairy dust over all three children. "Now think happy thoughts," he said, "and they will lift you up." Michael thought about sweets and immediately floated up to the ceiling. Soon all of them were flying around the nursery, laughing and bumping into the furniture.

Then Peter opened the window and they flew out over the roofs of London. "Which way is Neverland?" asked John. "Second to the right," said Peter, "and straight on till morning." They flew for a long time, over seas and clouds, until at last they saw an island below them, shining in the sunrise.`,
    q: ["How did the children learn to fly?", ["With fairy dust and happy thoughts", "With wings from Tinker Bell", "On Nana's back"], 0] },
  { t: "The Island of Adventures", text:
`Neverland was exactly the kind of island children dream about. There were lagoons with mermaids, a forest full of wild animals, a camp of brave warriors and, of course, a pirate ship. The captain of the ship was James Hook, the most dangerous pirate in the world. Instead of a right hand he had an iron hook, because Peter had once cut off his hand and thrown it to a crocodile.

The crocodile liked the taste so much that it had followed Hook everywhere since then, hoping to eat the rest of him. Luckily for Hook, the crocodile had also swallowed a clock, so he always heard it coming: tick-tock, tick-tock.

The Lost Boys lived in a secret home under the ground. You entered it through hollow trees. Wendy quickly made it cosy. She cooked, mended the boys' socks and told them stories every evening. Her favourite story was about a mother who left the window open, so that her children could always fly home.

But Tinker Bell was still jealous. One day she lied to one of the Lost Boys. "Peter wants you to shoot the Wendy bird," she said. The boy shot an arrow, and Wendy fell from the sky. Luckily the arrow hit a button that John had given her, and she was only lightly hurt. Peter was so angry with Tinker Bell that he sent her away for a whole week.`,
    q: ["Why does Captain Hook fear the crocodile?", ["It ate his hand and wants to eat the rest of him", "It sank his ship", "It is Peter's pet"], 0] },
  { t: "Captain Hook's Trap", text:
`After some time Wendy began to worry. "What if our parents forget us?" she asked. She decided that they must go home, and she invited the Lost Boys to come too, so they could have a real family. Peter refused. "I won't go," he said. "They will make me grow up." He pretended not to care, but he was secretly very sad.

That evening, as the children climbed out of the hollow trees, the pirates were waiting for them. Hook had found the secret home. One by one the boys and Wendy were caught, tied up and carried to the pirate ship. Peter was asleep underground and heard nothing.

Then Hook crept down to the secret home. Next to the sleeping Peter he saw a glass of medicine. Smiling cruelly, Hook poured five drops of poison into it and quietly left. Tinker Bell, who had seen everything, flew down and woke Peter. When he reached for the glass, she drank the medicine herself to save him.

Her little light began to fade. Peter was terrified. "Tink, what can I do?" he cried. Tinker Bell whispered that she could get well again if children believed in fairies. Peter turned to all the children who were dreaming about Neverland that night. "If you believe," he shouted, "clap your hands!" Across the world, many children clapped, and slowly Tinker Bell's light grew bright again.`,
    q: ["How did Tinker Bell save Peter?", ["She drank the poisoned medicine herself", "She fought Captain Hook", "She hid the glass"], 0] },
  { t: "Home Again", text:
`Peter took his dagger and flew to the pirate ship. To surprise the pirates, he made a tick-tock sound, like the crocodile. Hook shook with fear and hid. Meanwhile Peter freed the Lost Boys, and a great battle began on the deck. The boys fought bravely, and in the end Peter and Hook faced each other alone.

They fought for a long time. At last Hook stepped back onto the edge of the ship and fell into the sea, straight into the open mouth of the crocodile, which had been waiting patiently for years. That was the end of Captain Hook.

Then Peter took command of the ship and sailed it through the sky to London. In the nursery Mrs Darling was sitting by the open window, as she had done every night since her children disappeared. When she saw Wendy, John and Michael in their beds, she could hardly believe her eyes. She hugged them for a very long time.

The Darlings adopted all the Lost Boys, and the house became wonderfully noisy. Peter watched from the window but would not come in. "I want to stay a little boy forever," he said. Wendy promised to visit Neverland every spring to help with his spring cleaning. Years later, when Wendy was grown up, Peter came back and took her daughter Jane to Neverland. And so it will go on, as long as children are young and brave and full of happy thoughts.`,
    q: ["What did the Darling family do for the Lost Boys?", ["They adopted them", "They sent them back to Neverland", "They gave them to Captain Hook"], 0] }
  ] }
]);
