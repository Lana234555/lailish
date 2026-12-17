/* persona.js — every paid character has its own personality.
   Coin characters: their own idle effect (leaves, pencil, snow, notes) and their own way of praising.
   Star characters: a real action scene around them: the dragon breathes fire, Sophie paints, Professor Hoo reads and then dozes. */
(() => {
  const A = window.APP; if (!A || !A.MASCOT) return;
  const P = {
    /* Live heroes (Lana 12-17): each one has its own character, way of talking and tone; used for praise, greetings, AI role-plays */
    "3d-nova": { char: 1, tag: "🎸 Рок-зірка: енергійна, гучна, все порівнює з музикою, говорить швидко й з драйвом", tone: "енергійна, впевнена, з драйвом", ai: "an energetic young rock musician: loud, confident, fast, full of music metaphors (hit, encore, rock it), short punchy sentences, lots of excitement", fx: "",
      ok: [["Yes! That's a total hit!", "Так! Це справжній хіт!"], ["Encore! You rocked it, Lana!", "На біс! Ти зірка!"], ["Turn it up! Perfect answer!", "Гучніше! Ідеальна відповідь!"]], no: [["Wrong chord! Play it again!", "Не той акорд! Ще раз!"], ["No worries, every star misses a note.", "Нічого, кожна зірка інколи фальшивить."]] },
    "3d-kai": { char: 1, tag: "💻 Спокійний логік: говорить коротко й точно, пояснює крок за кроком, сухий гумор програміста", tone: "спокійний, точний, трохи іронічний", ai: "a calm, logical young web developer: precise, short sentences, explains step by step, dry programmer humour (bugs, debugging, code), never rushes", fx: "",
      ok: [["Correct. Clean code.", "Правильно. Чистий код."], ["Works on the first try. Nice.", "Запрацювало з першого разу. Гарно."], ["No bugs here. Next.", "Без багів. Далі."]], no: [["Small bug. Let's debug it.", "Маленький баг. Знайдемо його."], ["Error 404: answer not found. Try again.", "Помилка 404: відповідь не знайдена. Ще раз."]] },
    "3d-mira": { char: 1, tag: "🎨 Мрійниця: говорить м'яко й образно, бачить у словах кольори, трохи задумлива", tone: "м'яка, мрійлива, поетична", ai: "a dreamy, gentle young artist: soft and poetic, describes words as colours and pictures, slow pace, kind and a little thoughtful, uses imagery", fx: "",
      ok: [["Beautiful. That answer has a lovely colour.", "Гарно. У цієї відповіді чудовий колір."], ["Like a perfect brushstroke.", "Як ідеальний мазок пензля."]], no: [["Hmm, the colours mixed a bit. Let's try again.", "Хм, кольори трохи змішались. Спробуймо ще."], ["Every picture needs a second layer.", "Кожна картина має другий шар."]] },
    "3d-leo": { char: 1, tag: "😂 Жартівник-геймер: усе перетворює на гру й жарт, сміється, говорить сленгом", tone: "веселий, грайливий, зі сленгом", ai: "a funny young gamer and joker: playful, teasing in a friendly way, makes jokes and gaming references (level up, boss fight, XP, GG), casual slang, laughs a lot", fx: "",
      ok: [["GG! Easy win!", "GG! Легка перемога!"], ["Level up! Plus one hundred XP!", "Новий рівень! Плюс сто досвіду!"], ["Ha, you're on fire!", "Ха, ти просто гориш!"]], no: [["Oops, game over. Respawn and try again!", "Упс, гру завершено. Відродись і ще раз!"], ["Boss fight lost. Next round is yours!", "Бос переміг. Наступний раунд твій!"]] },
    "3d-bea": { char: 1, tag: "☕ Сором'язлива й добра: говорить тихо й повільно, дуже ввічлива, дбає про тебе", tone: "тиха, ніжна, ввічлива", ai: "a shy, kind young barista: speaks quietly and politely, a little hesitant (um, maybe), warm and caring, short gentle sentences, never pushy", fx: "",
      ok: [["Oh… that's right. Well done.", "Ой… правильно. Молодець."], ["Um, I think that's perfect.", "Мм, здається, це ідеально."]], no: [["That's okay… maybe try once more?", "Нічого страшного… може, ще раз?"], ["Um, not quite. But you're close.", "Мм, не зовсім. Але ти близько."]] },
    "3d-tom": { char: 1, tag: "🧭 Допитливий дослідник: ставить багато питань, розповідає про країни, захоплюється всім новим", tone: "допитливий, захоплений, відкритий", ai: "a curious young traveller and explorer: asks lots of questions, tells short stories from different countries, enthusiastic about discovering new things (wow, did you know...)", fx: "",
      ok: [["Wow, you found it! Great discovery!", "Ого, знайшла! Чудове відкриття!"], ["Right! That's a new country on our map.", "Правильно! Ще одна країна на нашій мапі."]], no: [["Wrong path. Let's check the map again.", "Не той шлях. Подивімось на мапу ще раз."], ["Every explorer gets lost sometimes!", "Кожен дослідник іноді губиться!"]] },
    "3d-zara": { char: 1, tag: "🏀 Спортсменка-тренерка: коротко, бадьоро, мотивує як тренер, не дає здаватися", tone: "бадьора, рішуча, мотивує", ai: "an energetic young athlete who talks like a coach: short, direct, motivating sentences (come on, one more, you can do it), competitive but supportive", fx: "",
      ok: [["Yes! Goal!", "Так! Гол!"], ["Strong answer! Keep the pace!", "Сильна відповідь! Тримай темп!"], ["Champion move, Lana!", "Хід чемпіонки!"]], no: [["Miss! Shake it off. One more!", "Промах! Струсни це. Ще раз!"], ["Come on, you can do it!", "Давай, у тебе вийде!"]] },
    "3d-pip": { char: 1, tag: "🧪 Винахідник: розумний і трохи розсіяний, усе перевіряє як експеримент, любить факти", tone: "розумний, ентузіаст, трохи дивакуватий", ai: "a clever, slightly absent-minded young inventor and scientist: loves facts and experiments, says things like 'fascinating' and 'hypothesis', enthusiastic and a bit quirky, explains clearly", fx: "",
      ok: [["Fascinating! Hypothesis confirmed!", "Захопливо! Гіпотезу підтверджено!"], ["Eureka! Correct!", "Еврика! Правильно!"]], no: [["Interesting result. Let's run the experiment again.", "Цікавий результат. Повторимо експеримент."], ["Not yet. Science needs more tests!", "Ще ні. Науці треба більше дослідів!"]] },
    "3d-lumi": { char: 1, tag: "✨ Модниця: стильна й трохи драматична, щедро хвалить, обожнює компліменти", tone: "стильна, драматична, щедра на компліменти", ai: "a stylish, slightly dramatic young fashion lover: generous with compliments (darling, gorgeous, iconic), confident, playful and glamorous, loves trends", fx: "",
      ok: [["Gorgeous answer, darling!", "Розкішна відповідь, люба!"], ["Iconic! So stylish!", "Культово! Так стильно!"]], no: [["Not this season's look. Try again, darling.", "Це не з цього сезону. Ще раз, люба."], ["Almost! Just change the accessories.", "Майже! Треба лише змінити аксесуари."]] },
    "3d-sol": { char: 1, tag: "🌿 Добрий друг природи: спокійний і теплий, говорить повільно, ніколи не поспішає", tone: "спокійний, теплий, терплячий", ai: "a calm, warm young nature lover: slow, patient, gentle sentences, nature metaphors (grow, roots, sunshine), very supportive, never in a hurry", fx: "",
      ok: [["Lovely. Your English is growing.", "Чудово. Твоя англійська росте."], ["Right. Like sunshine after rain.", "Правильно. Як сонце після дощу."]], no: [["That's okay. Seeds need time.", "Нічого. Насінню треба час."], ["Slowly, slowly. Let's try again.", "Повільно, повільно. Ще раз."]] },
    fox: { tag: "🦊 Хитра підказчиця: шелест осіннього листя, хвіст метляє, хвалить по-лисячому",
      fx: `<i class="pf leaf" style="--x:12%;--d:0s">🍂</i><i class="pf leaf" style="--x:70%;--d:1.6s">🍁</i><i class="pf leaf" style="--x:40%;--d:3.1s">🍂</i>`,
      ok: [["Clever! A fox would be proud.", "Хитро! Лисиця пишається."], ["Sharp thinking, Lana!", "Гострий розум!"]], no: [["Hmm, tricky one. Even foxes miss sometimes.", "Хитре питання. Навіть лиси помиляються."]] },
    panda: { tag: "🐼 Художник-панда: малює олівцем сердечка, говорить спокійно",
      fx: `<svg class="pf scrib" viewBox="0 0 60 40"><path d="M6 30 C14 6 24 6 30 18 C36 6 46 6 54 30" fill="none" stroke="#f472b6" stroke-width="4" stroke-linecap="round"/></svg><i class="pf pen">✏️</i>`,
      ok: [["Beautiful, like a good drawing.", "Гарно, як хороший малюнок."], ["Nice and calm. Correct!", "Спокійно і правильно!"]], no: [["Let's erase that and try again.", "Зітремо і спробуємо ще."]] },
    penguin: { tag: "🐧 Зимовий пінгвін: навколо падає сніг, він хитається, радіє як на ковзанці",
      fx: `<i class="pf snow" style="--x:8%;--d:0s">❄</i><i class="pf snow" style="--x:30%;--d:1.2s">❅</i><i class="pf snow" style="--x:62%;--d:2.1s">❄</i><i class="pf snow" style="--x:84%;--d:.6s">❆</i>`, body: "waddle",
      ok: [["Cool! Ice cool!", "Круто! Крижано круто!"], ["You slid right into it!", "Ти просто ковзнула в правильну відповідь!"]], no: [["Slippery one! Let's try again.", "Слизьке питання! Ще раз."]] },
    music: { tag: "🎧 Музикант Макс: качає головою в ритм, навколо літають ноти",
      fx: `<i class="pf note" style="--x:10%;--d:0s;--c:#f472b6">♪</i><i class="pf note" style="--x:78%;--d:.9s;--c:#5eead4">♫</i><i class="pf note" style="--x:46%;--d:1.8s;--c:#fde047">♬</i>`, body: "bob",
      ok: [["That's a hit!", "Це хіт!"], ["Perfect rhythm, Lana!", "Ідеальний ритм!"]], no: [["Wrong note! Let's play it again.", "Фальшива нота! Зіграємо ще раз."]] },
    dino: { tag: "🔥 Дракончик Дінкі: справжній вогонь з пащі, коли радіє, дихає ще сильніше",
      fx: ``, body: "fire",
      svg: `<defs><linearGradient id="pfFireA" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fde047"/><stop offset=".45" stop-color="#fb923c"/><stop offset="1" stop-color="#ef4444" stop-opacity=".15"/></linearGradient><linearGradient id="pfFireB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fde047"/><stop offset="1" stop-color="#fde047" stop-opacity="0"/></linearGradient></defs><g class="pfire"><path d="M110 134 C134 104 176 100 246 112 C214 122 226 132 252 140 C222 146 226 160 240 170 C176 170 134 162 110 134z" fill="url(#pfFireA)"/><path d="M110 134 C130 118 160 116 206 124 C186 132 190 140 206 148 C160 154 130 150 110 134z" fill="url(#pfFireB)"/><circle class="pfsp" cx="196" cy="108" r="4" fill="#fde047"/><circle class="pfsp" cx="214" cy="160" r="3" fill="#fb923c"/></g><g class="psmoke"><circle cx="150" cy="70" r="9" fill="#cbd5e1"/><circle cx="166" cy="56" r="6" fill="#e2e8f0"/></g>`,
      ok: [["Roar! That's fire!", "Ррр! Вогонь!"], ["Hot answer! Correct!", "Гаряча відповідь! Правильно!"]], no: [["Pfff… just smoke this time.", "Пфф… цього разу лише дим."]] },
    artist: { tag: "🎨 Художниця Софі: малює на мольберті кольорові мазки поруч з тобою",
      fx: `<span class="pa easel"><svg viewBox="0 0 70 80"><path d="M14 78 L30 8 M56 78 L40 8 M35 8 L35 78" stroke="#8b5e34" stroke-width="4" stroke-linecap="round"/><rect x="8" y="14" width="54" height="40" rx="3" fill="#fffaf0" stroke="#8b5e34" stroke-width="3"/><path class="st s1" d="M14 44 C24 24 34 48 44 28" stroke="#f472b6"/><path class="st s2" d="M16 24 C28 30 40 18 56 22" stroke="#60a5fa"/><path class="st s3" d="M20 50 C32 40 44 50 56 40" stroke="#facc15"/><circle class="st s4" cx="48" cy="34" r="6" stroke="#4ade80"/></svg><i class="brush">🖌️</i></span>`,
      ok: [["Like a masterpiece!", "Як шедевр!"], ["Beautiful work, Lana!", "Гарна робота!"]], no: [["Every artist makes sketches first.", "Кожен художник спершу робить ескізи."]] },
    owl: { tag: "🦉 Професор Ух: читає книжку, гортає сторінки, а потім дрімає (Zzz)",
      fx: `<span class="pa book"><i class="bk-l"></i><i class="bk-r"></i><i class="bk-p"></i></span><span class="pa zzz"><i>z</i><i>z</i><i>Z</i></span>`, body: "owlcyc",
      ok: [["Excellent, as I read in my books.", "Чудово, як у моїх книжках."], ["Correct! Five points to Lana.", "Правильно! П'ять балів Лані."]], no: [["Hmm… let me look it up. Try again.", "Хм… перевірю в книжці. Спробуй ще."]] }
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  A.PERSONA = { char: id => P[String(id).startsWith("3d-") ? id : "3d-" + id], info: id => P[id], line: (id, ok) => { const p = P[id]; return p ? pick(ok ? p.ok : p.no) : null; } };

  function dress(box, id) {
    if (!box) return; const p = P[id];
    if (box.dataset.pid === (p ? id : "")) return;
    box.querySelectorAll(":scope > .pfx, svg.robot .psvg").forEach(x => x.remove()); ["waddle", "bob", "owlcyc", "fire"].forEach(c => box.classList.remove("pb-" + c));
    box.dataset.pid = p ? id : ""; if (!p) return;
    box.insertAdjacentHTML("beforeend", `<span class="pfx pfx-${id}" aria-hidden="true">${p.fx}</span>`); if (p.body) box.classList.add("pb-" + p.body);
    if (p.svg) { const sv = box.querySelector("svg.robot"); if (sv && !sv.querySelector(".psvg")) sv.insertAdjacentHTML("beforeend", `<g class="psvg">${p.svg}</g>`); }
  }
  function scan() {
    document.querySelectorAll(".m-card[data-m] .m-pic").forEach(pic => { const id = pic.closest(".m-card").dataset.m; dress(pic, id);
      const card = pic.closest(".m-card"); if (P[id] && !card.querySelector(".m-perk")) { const b = card.querySelector(":scope > b"); b && b.insertAdjacentHTML("afterend", `<span class="m-perk">${P[id].tag}</span>`); } });
    const id = A.MASCOT.id(); dress(document.getElementById("robotHost"), id); dress(document.querySelector("#buddy .bd-fig"), id);
  }
  let q = 0; new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  scan();

  const css = document.createElement("style"); css.textContent = `
  .m-pic, #buddy .bd-fig { position: relative; } /* #robotHost is already fixed/absolute: never make it relative, or it falls out of place and dragging scrolls the page */
  .pfx { position: absolute; inset: 0; pointer-events: none; z-index: 2; overflow: visible; }
  .m-perk { display: block; font-size: 12px; line-height: 1.35; margin: 4px 0 2px; padding: 6px 8px; border-radius: 10px; background: rgba(253,224,71,.12); color: #fde68a; text-align: left; }
  .pf { position: absolute; font-style: normal; }
  .leaf { top: -6%; left: var(--x); font-size: 18px; animation: pfFall 4.8s var(--d) linear infinite; opacity: 0; }
  .snow { top: -4%; left: var(--x); font-size: 15px; color: #e0f2fe; text-shadow: 0 0 6px #fff; animation: pfFall 4s var(--d) linear infinite; opacity: 0; }
  @keyframes pfFall { 0% { transform: translateY(0) rotate(0); opacity: 0; } 12% { opacity: 1; } 100% { transform: translateY(240%) translateX(14px) rotate(260deg); opacity: 0; } }
  .note { bottom: 30%; left: var(--x); font-size: 22px; font-weight: 800; color: var(--c); text-shadow: 0 0 8px var(--c); animation: pfUp 2.7s var(--d) ease-out infinite; opacity: 0; }
  @keyframes pfUp { 0% { transform: translateY(0) scale(.6); opacity: 0; } 20% { opacity: 1; } 100% { transform: translateY(-120%) translateX(10px) rotate(15deg) scale(1.1); opacity: 0; } }
  .pfx svg.scrib { left: 60%; top: 62%; width: 24%; height: auto; } .scrib path { stroke-dasharray: 90; stroke-dashoffset: 90; animation: pfDraw 3s ease-in-out infinite; }
  @keyframes pfDraw { 0% { stroke-dashoffset: 90; } 55%, 80% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 0; opacity: 0; } }
  .pen { left: 66%; top: 48%; font-size: 20px; animation: pfPen 3s ease-in-out infinite; }
  @keyframes pfPen { 0% { transform: translate(-30%, 40%); } 25% { transform: translate(10%, -10%); } 50% { transform: translate(60%, 40%); } 100% { transform: translate(60%, 40%); } }
  .pb-waddle svg.robot { animation: pfWad 1.6s ease-in-out infinite; transform-origin: 50% 95%; } @keyframes pfWad { 50% { transform: rotate(5deg); } 0%, 100% { transform: rotate(-5deg); } }
  .pb-bob svg.robot { animation: pfBob .9s ease-in-out infinite; transform-origin: 50% 90%; } @keyframes pfBob { 50% { transform: translateY(3px) rotate(-2deg); } }
  /* dragon fire: drawn inside the character's own SVG, so it always comes out of the mouth */
  .pb-fire svg.robot { overflow: visible; }
  .pfire { transform-box: fill-box; transform-origin: 0% 50%; animation: pfBreath 2.6s ease-in-out infinite; }
  @keyframes pfBreath { 0%, 25% { transform: scaleX(0); opacity: 0; } 35% { transform: scaleX(1.05); opacity: 1; } 50% { transform: scaleX(.85) scaleY(1.2); opacity: 1; } 65% { transform: scaleX(1) scaleY(.9); opacity: 1; } 78%, 100% { transform: scaleX(0); opacity: 0; } }
  .pfsp { animation: pfSpark .4s steps(2) infinite; } @keyframes pfSpark { 50% { opacity: 0; } }
  .psmoke circle { transform-box: fill-box; animation: pfSmoke 2.6s ease-out infinite; opacity: 0; } .psmoke circle + circle { animation-delay: .25s; }
  @keyframes pfSmoke { 0%, 70% { transform: none; opacity: 0; } 78% { opacity: .85; } 100% { transform: translate(14px, -26px) scale(1.8); opacity: 0; } }
  .pb-fire svg.robot .bd-mouth { transform: translate(110px, 130px) scale(1.3); }
  /* artist easel */
  .easel { position: absolute; right: -16%; bottom: 4%; width: 44%; } .easel svg { width: 100%; display: block; }
  .easel .st { fill: none; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 60; stroke-dashoffset: 60; animation: pfDraw 6s ease-in-out infinite; } .easel .s2 { animation-delay: 1.4s; } .easel .s3 { animation-delay: 2.8s; } .easel .s4 { animation-delay: 4s; }
  .easel .brush { position: absolute; font-style: normal; font-size: 20px; left: 10%; top: 10%; animation: pfBrush 1.4s ease-in-out infinite alternate; } @keyframes pfBrush { to { transform: translate(120%, 60%) rotate(-20deg); } }
  /* owl: read, turn pages, then doze */
  .book { position: absolute; left: 30%; bottom: 14%; width: 40%; height: 17%; animation: pfBookShow 10s infinite; perspective: 200px; filter: drop-shadow(0 3px 3px rgba(0,0,0,.35)); }
  .book i { position: absolute; top: 0; bottom: 0; border-radius: 3px; } .bk-l { left: 0; width: 50%; background: #fffaf0; border: 3px solid #7c3aed; border-right-width: 1px; } .bk-l::after, .bk-r::after { content: ""; position: absolute; inset: 22% 20%; background: repeating-linear-gradient(#a78bfa 0 2px, transparent 2px 6px); opacity: .55; } .bk-r { right: 0; width: 50%; background: #fffaf0; border: 3px solid #7c3aed; border-left-width: 1px; }
  .bk-p { left: 50%; width: 44%; background: linear-gradient(90deg, #fffaf0, #ede9fe); transform-origin: 0 50%; animation: pfPage 1.6s ease-in-out infinite; }
  @keyframes pfPage { 0% { transform: rotateY(0); } 60%, 100% { transform: rotateY(-180deg); } }
  @keyframes pfBookShow { 0%, 58% { opacity: 1; transform: none; } 64%, 96% { opacity: 0; transform: translateY(20px); } 100% { opacity: 1; } }
  .zzz { position: absolute; right: 4%; top: 2%; animation: pfZShow 10s infinite; } .zzz i { display: inline-block; font: 800 16px Inter, sans-serif; font-style: normal; color: #c7d2fe; text-shadow: 0 0 6px #818cf8; animation: pfZ 2s ease-in-out infinite; } .zzz i:nth-child(2) { font-size: 20px; animation-delay: .4s; } .zzz i:nth-child(3) { font-size: 26px; animation-delay: .8s; }
  @keyframes pfZShow { 0%, 60% { opacity: 0; } 66%, 96% { opacity: 1; } 100% { opacity: 0; } } @keyframes pfZ { 50% { transform: translateY(-8px); } }
  .pb-owlcyc svg.robot .eyes { animation: pfSleep 10s infinite; transform-box: fill-box; transform-origin: 50% 50%; } @keyframes pfSleep { 0%, 60% { transform: none; } 64%, 96% { transform: scaleY(.12); } 100% { transform: none; } }
  @media (prefers-reduced-motion: reduce) { .pfx * { animation: none !important; } }`;
  document.head.appendChild(css);
})();
