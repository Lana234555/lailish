/* Central park: seasonal & holiday mini-games (gift hunt, falling words, decorate with review words, detective case) */
(() => {
  const A = window.APP; if (!A) return; const esc = A.esc, shuffle = A.shuffle;
  const W = s => s.split(",").map(x => x.split("|").map(y => y.trim()));
  const TH = {
    nik: { iu: "мішок з подарунками", pu: "великої ялинки", name: "День святого Миколая", emo: "🎁", bg: "linear-gradient(160deg,#1e3a8a,#312e81 55%,#7f1d1d)", gifts: "🎁🧸🍬📚🧦⭐🍪🎈", center: "🧦", orn: "🍬⭐🎁🍪", deco: "Наповни шкарпетку", item: "the gift bag", place: "the big tree", why: "give the gifts to the children in the hospital",
      words: W("gift|подарунок,sock|шкарпетка,candy|цукерка,star|зірка,angel|ангел,letter|лист,bag|мішок,window|вікно,snow|сніг,night|ніч,book|книжка,toy|іграшка") },
    xmas: { iu: "зірку з ялинки", pu: "ковзанки", name: "Різдво і Новий рік", emo: "🎄", bg: "linear-gradient(160deg,#064e3b,#0f172a 60%,#7f1d1d)", gifts: "🎁🔔⭐🕯️🍪⛄🎉🧸", center: "🎄", orn: "🔴🟡🔵⭐🔔🟣", deco: "Прикрась ялинку", item: "the star from the tree", place: "the ice rink", why: "put it on the tree in the children's home",
      words: W("tree|ялинка,gift|подарунок,star|зірка,candle|свічка,bell|дзвіночок,snowman|сніговик,cookie|печиво,family|сім'я,fireworks|феєрверк,wish|бажання,ball|кулька,carol|колядка") },
    valentine: { iu: "велике червоне серце", pu: "фонтану", name: "День закоханих", emo: "💝", bg: "linear-gradient(160deg,#831843,#4c1d95)", gifts: "💝🌹🍫💌🧸🎀💐⭐", center: "💐", orn: "🌹💗🌷💌", deco: "Збери букет", item: "the big red heart", place: "the fountain", why: "give it to a friend who was sad",
      words: W("heart|серце,love|любов,rose|троянда,card|листівка,friend|друг,chocolate|шоколад,red|червоний,flower|квітка,smile|усмішка,gift|подарунок,together|разом,kind|добрий") },
    halloween: { iu: "великий гарбуз", pu: "старої лавки", name: "Гелловін", emo: "🎃", bg: "linear-gradient(160deg,#1c1917,#4c1d95 60%,#9a3412)", gifts: "🎃🍬🦇🕸️🍭👻🌙🍫", center: "🎃", orn: "🦇🕸️🍬👻", deco: "Прикрась гарбуз", item: "the big pumpkin", place: "the old bench", why: "make a lantern for the party",
      words: W("pumpkin|гарбуз,ghost|привид,bat|кажан,witch|відьма,candy|цукерка,mask|маска,moon|місяць,dark|темний,spider|павук,cat|кіт,owl|сова,costume|костюм") },
    indep: { iu: "великий прапор", pu: "сцени", name: "День Незалежності", emo: "💙💛", bg: "linear-gradient(180deg,#1d4ed8 0 50%,#ca8a04 50%)", gifts: "💙💛🌻🌾🎈🎵⭐🕊️", center: "🌻", orn: "💙💛🌾🎈", deco: "Прикрась парк", item: "the big flag", place: "the stage", why: "wash it before the concert",
      words: W("flag|прапор,blue|синій,yellow|жовтий,country|країна,freedom|свобода,field|поле,sky|небо,wheat|пшениця,song|пісня,proud|гордий,holiday|свято,peace|мир") },
    winter: { iu: "шарф сніговика", pu: "ковзанки", name: "Зимовий парк", emo: "❄️", bg: "linear-gradient(160deg,#0c4a6e,#1e293b)", gifts: "🧤🧣⛸️☕❄️⛄🛷🍪", center: "⛄", orn: "❄️🧣🧤⭐", deco: "Одягни сніговика", item: "the snowman's scarf", place: "the ice rink", why: "keep a little dog warm",
      words: W("snow|сніг,ice|лід,scarf|шарф,gloves|рукавички,cold|холодний,skates|ковзани,sledge|санки,snowflake|сніжинка,coat|пальто,hat|шапка,fire|вогонь,winter|зима") },
    spring: { iu: "квіти садівника", pu: "ставка", name: "Весняний парк", emo: "🌸", bg: "linear-gradient(160deg,#166534,#0f766e 60%,#9d174d)", gifts: "🌷🦋🐣🌸🌈☔🐝🍀", center: "🌳", orn: "🌸🌷🦋🐝", deco: "Розквітни дерево", item: "the gardener's flowers", place: "the pond", why: "plant them near the school",
      words: W("flower|квітка,rain|дощ,bird|птах,tree|дерево,green|зелений,sun|сонце,umbrella|парасолька,garden|сад,butterfly|метелик,grass|трава,egg|яйце,warm|теплий") },
    summer: { iu: "візок з морозивом", pu: "волейбольної сітки", name: "Літній парк", emo: "☀️", bg: "linear-gradient(160deg,#0369a1,#0e7490 55%,#ca8a04)", gifts: "🍦🐚🕶️⛵🍉🏖️🎈⭐", center: "🏖️", orn: "🐚🍉🍦⛵", deco: "Збери пляж", item: "the ice cream cart", place: "the beach volleyball net", why: "give free ice cream to everyone",
      words: W("sea|море,beach|пляж,ice cream|морозиво,hot|спекотний,swim|плавати,holiday|відпустка,shell|мушля,boat|човен,watermelon|кавун,tent|намет,camp|табір,sun|сонце") },
    autumn: { iu: "кошик з яблуками", pu: "старого дуба", name: "Осінній парк", emo: "🍂", bg: "linear-gradient(160deg,#7c2d12,#78350f 60%,#1e293b)", gifts: "🍂🍎🍄🌰☂️🎃🍁🧺", center: "🧺", orn: "🍎🍄🍁🌰", deco: "Наповни кошик", item: "the basket of apples", place: "the old oak", why: "bake apple pies for the school fair",
      words: W("leaf|листок,apple|яблуко,school|школа,wind|вітер,rain|дощ,mushroom|гриб,orange|помаранчевий,umbrella|парасолька,pumpkin|гарбуз,tea|чай,boots|чоботи,cloud|хмара") }
  };
  function themeKey() { const d = window.CITY_DATE ? new Date(window.CITY_DATE) : new Date(), m = d.getMonth(), md = (m + 1) * 100 + d.getDate();
    if (md >= 1201 && md <= 1207) return "nik"; if (md >= 1220 || md <= 107) return "xmas"; if (md >= 207 && md <= 214) return "valentine"; if (md >= 1020 && md <= 1031) return "halloween"; if (md >= 818 && md <= 824) return "indep";
    return m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn"; }
  const theme = () => TH[themeKey()];
  const coins = (n, why) => { try { A.GAME.addCoins(Math.max(1, Math.round(n * .4)), why); } catch (e) {} };
  const say = w => { try { A.speak && A.speak(w); } catch (e) {} };
  const reviewWords = () => { let ws = []; try { ws = A.GAME.allWords(); } catch (e) {} ws = ws.filter(w => w[0] && w[1] && w[0].length < 22); /* Lana 12-22: only words she has met, when there are enough */ const sw = A.GAME.seenWord, seen = sw ? ws.filter(w => sw(w[0])) : ws; return seen.length >= 12 ? seen : ws; };
  const emoList = s => [...s].filter(c => c.trim() && c !== "️" && c !== "‍");

  let ov = null, stopFn = null;
  function shell(title, sub) {
    close(); const T = theme();
    ov = document.createElement("div"); ov.id = "pkOv"; ov.style.setProperty("--pkbg", T.bg);
    ov.innerHTML = `<div class="pk-top"><button class="pk-x" type="button">‹ Назад у парк</button><div class="pk-t"><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="pk-c" id="pkC">+0 🪙</div></div><div class="pk-body" id="pkB"></div>`;
    document.body.appendChild(ov); document.body.classList.add("pk-open"); ov.querySelector(".pk-x").onclick = close; return ov.querySelector("#pkB");
  }
  function close() { if (stopFn) { stopFn(); stopFn = null; } if (ov) { ov.remove(); ov = null; } document.body.classList.remove("pk-open"); }
  // QA 12-24: the game window must not stay on top of other pages (hash change, back, bottom menu)
  addEventListener("hashchange", () => { if (ov) close(); }); addEventListener("popstate", () => { if (ov) close(); });
  const earned = n => { const c = ov && ov.querySelector("#pkC"); if (c) c.textContent = `+${n} 🪙`; };
  function finish(body, big, text, total, why) { try { A.learned(); } catch (e) {} if (total > 0) coins(total, why);
    body.innerHTML = `<div class="pk-end"><div class="pk-big">${big}</div><p>${text}</p><p class="pk-gain">${total > 0 ? `+${total} 🪙 додано` : "Спробуй ще раз, щоб отримати монети"}</p><div class="pk-row"><button class="btn accent" id="pkAgain">Ще раз</button><button class="btn ghost" id="pkBack">Назад у парк</button></div></div>`;
    body.querySelector("#pkBack").onclick = close; return body.querySelector("#pkAgain"); }

  /* 1. gift hunt: Ukrainian prompt, pick the box with the English word */
  function hunt() { const T = theme(), body = shell(`${T.emo} Збери подарунки`, "Знайди коробку з правильним англійським словом");
    const words = shuffle(T.words.slice()), rounds = words.slice(0, 8), em = emoList(T.gifts); let i = 0, right = 0, found = [];
    const draw = () => {
      if (i >= rounds.length) { const b = finish(body, found.join(" ") || "🎁", (right >= rounds.length * .9 ? `Чудово! Ти знайшла ${right} з ${rounds.length} подарунків!` : right >= rounds.length * .7 ? `Добре! Ти знайшла ${right} з ${rounds.length} подарунків.` : right >= rounds.length * .4 ? `Знайдено ${right} з ${rounds.length}. Варто ще потренуватися.` : `🤗 Знайдено ${right} з ${rounds.length}. Не страшно, спробуй ще раз.`), right * 2, "Подарунки в парку"); b.onclick = hunt; return; }
      const [en, uk] = rounds[i], opts = shuffle([rounds[i], ...shuffle(T.words.filter(w => w[0] !== en)).slice(0, 5)]);
      body.innerHTML = `<div class="pk-prog">${i + 1} / ${rounds.length} · знайдено ${found.join("") || "—"}</div><div class="pk-ask">Де ховається «<b>${esc(uk)}</b>»?</div>
        <div class="pk-boxes">${opts.map((w, k) => `<button class="pk-box" data-k="${k}" style="--h:${(k * 57) % 360}"><i></i><span>${esc(w[0])}</span></button>`).join("")}</div>`;
      body.querySelectorAll(".pk-box").forEach(b => b.onclick = () => { const w = opts[+b.dataset.k], ok = w[0] === en; body.querySelectorAll(".pk-box").forEach(x => x.disabled = true);
        if (ok) { right++; const e = em[i % em.length]; found.push(e); b.classList.add("open"); b.querySelector("i").textContent = e; earned(right * 2); }
        else { b.classList.add("no"); body.querySelectorAll(".pk-box")[opts.indexOf(rounds[i])].classList.add("hint"); }
        say(en); i++; setTimeout(draw, ok ? 900 : 1500); });
    }; draw(); }

  /* 2. falling words: catch the English word for the Ukrainian prompt */
  function fall() { const T = theme(), body = shell(`${T.emo} Лови слова`, "Натисни англійське слово, поки воно не впало");
    const pool = shuffle(T.words.concat(shuffle(reviewWords()).slice(0, 8))).filter((w, k, a) => a.findIndex(x => x[0] === w[0]) === k);
    body.innerHTML = `<div class="pk-fall" id="pkF"><div class="pk-hud"><span id="pkL">❤️❤️❤️</span><span id="pkS">0 / 10</span></div><div class="pk-target">Злови: «<b id="pkT"></b>»</div></div><div class="pk-tip">Слова падають згори. Натисни те, що означає слово внизу. Пропустиш правильне — мінус ❤️.</div>`;
    const F = body.querySelector("#pkF"); let target = null, lives = 3, score = 0, last = 0, spawned = 0, raf = 0, items = [], sinceT = 0, over = false;
    const newTarget = () => { target = pool[(Math.random() * pool.length) | 0]; body.querySelector("#pkT").textContent = target[1]; sinceT = 0; };
    const hud = () => { body.querySelector("#pkL").textContent = "❤️".repeat(lives) + "🤍".repeat(3 - lives); body.querySelector("#pkS").textContent = `${score} / 10`; earned(score); };
    const spawn = () => { const forced = sinceT >= 2 && !items.some(o => o.w === target), w = forced || Math.random() < .4 ? target : pool[(Math.random() * pool.length) | 0]; sinceT++;
      const el = document.createElement("button"); el.className = "pk-drop"; el.textContent = w[0]; el.type = "button"; const o = { w, el, y: -40, x: 6 + Math.random() * 70, v: 38 + Math.random() * 22 + score * 2.5 };
      el.style.left = o.x + "%"; F.appendChild(el); items.push(o); spawned++;
      el.onpointerdown = e => { e.preventDefault(); if (over || o.dead) return; if (o.w[0] === target[0]) { o.dead = true; el.classList.add("ok"); score++; say(o.w[0]); hud(); setTimeout(() => el.remove(), 350); items = items.filter(x => x !== o); if (score >= 10) end(); else newTarget(); } else { el.classList.add("no"); setTimeout(() => el.classList.remove("no"), 400); } }; };
    const end = () => { over = true; cancelAnimationFrame(raf); const b = finish(body, score >= 10 ? "🏆" : T.emo, score >= 10 ? "Чудово! Ти зловила всі 10 слів." : `Зловлено ${score} слів. Майже!`, score, "Лови слова"); b.onclick = fall; };
    const step = now => { if (over) return; if (window.appPaused) { last = now; raf = requestAnimationFrame(step); return; } const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; const H = F.clientHeight - 70;
      if (!items.length || items[items.length - 1].y > 70) spawn();
      for (const o of items.slice()) { o.y += o.v * dt; o.el.style.transform = `translateY(${o.y}px)`; if (o.y > H) { o.el.remove(); items = items.filter(x => x !== o); if (o.w === target) { lives--; hud(); F.classList.add("hit"); setTimeout(() => F.classList.remove("hit"), 300); if (lives <= 0) return end(); newTarget(); } } }
      raf = requestAnimationFrame(step); };
    newTarget(); hud(); raf = requestAnimationFrame(step); stopFn = () => { over = true; cancelAnimationFrame(raf); }; }

  /* 3. decorate: each review word answered right adds an ornament */
  function decorate() { const T = theme(), body = shell(`${T.emo} ${T.deco}`, "Повтори свої слова — кожна правильна відповідь прикрашає картинку");
    let ws = reviewWords(); if (ws.length < 6) ws = ws.concat(T.words); const qs = shuffle(ws.slice()).slice(0, 8), orn = emoList(T.orn); let i = 0, right = 0;
    const SPOTS = [[50, 14], [36, 34], [62, 32], [28, 54], [50, 48], [70, 56], [38, 72], [62, 74]];
    const scene = () => `<div class="pk-scene"><div class="pk-center">${T.center}</div>${SPOTS.slice(0, right).map((p, k) => `<i class="pk-orn" style="left:${p[0]}%;top:${p[1]}%">${orn[k % orn.length]}</i>`).join("")}</div>`;
    const draw = () => {
      if (i >= qs.length) { const b = finish(body, scene(), right >= qs.length * .9 ? "Яка краса! Твої слова тепер міцніше в пам'яті." : right >= qs.length * .7 ? `Добре! Прикрашено ${right} з ${qs.length}.` : right >= qs.length * .4 ? `Прикрашено ${right} з ${qs.length}. Варто ще потренуватися, спробуй ще раз.` : `🤗 Прикрашено ${right} з ${qs.length}. Не страшно, спробуй ще раз.`, right * 3, T.deco); b.onclick = decorate; return; }
      const [en, uk] = qs[i], opts = shuffle([en, ...shuffle(ws.filter(w => w[0] !== en)).slice(0, 2).map(w => w[0])]);
      body.innerHTML = `${scene()}<div class="pk-prog">${i + 1} / ${qs.length}</div><div class="pk-ask">«<b>${esc(uk)}</b>» англійською:</div><div class="pk-opts">${opts.map(o => `<button class="pk-opt" type="button">${esc(o)}</button>`).join("")}</div>`;
      body.querySelectorAll(".pk-opt").forEach(b => b.onclick = () => { const ok = b.textContent === en; body.querySelectorAll(".pk-opt").forEach(x => { x.disabled = true; if (x.textContent === en) x.classList.add("ok"); }); if (!ok) b.classList.add("no"); else { right++; earned(right * 3); } say(en); i++; setTimeout(draw, ok ? 800 : 1500); });
    }; draw(); }

  /* 4. detective case: read clues in simple English and find who did it */
  const NAMES = [["Tom", "he", "his"], ["Emma", "she", "her"], ["Max", "he", "his"], ["Lily", "she", "her"], ["Ben", "he", "his"], ["Kate", "she", "her"]];
  const COLS = [["red", "червоні"], ["green", "зелені"], ["blue", "сині"], ["yellow", "жовті"]];
  function detective() { const T = theme(), body = shell(`🔍 Розслідування: ${T.name}`, "Читай підказки англійською і знайди, хто це зробив");
    const [a, b, c] = shuffle(NAMES.slice()).slice(0, 3), col = COLS[(Math.random() * COLS.length) | 0];
    const steps = [
      { en: `Oh no! Someone took ${T.item}! Three people were in the park today: ${a[0]}, ${b[0]} and ${c[0]}.`, uk: `Ой ні! Хтось забрав ${T.iu}! Сьогодні в парку були троє: ${a[0]}, ${b[0]} і ${c[0]}.`, q: "How many people were in the park?", o: shuffle(["three", "two", "five"]), ans: "three" },
      { en: `Clue 1: ${a[0]} was in the café all afternoon. The waiter saw ${a[1] === "he" ? "him" : "her"}.`, uk: `Підказка 1: ${a[0]} весь день був(-ла) в кав'ярні. Офіціант бачив.`, q: `Where was ${a[0]}?`, o: shuffle(["in the café", "in the park", "at school"]), ans: "in the café" },
      { en: `Clue 2: ${b[0]} was at home. ${b[1][0].toUpperCase() + b[1].slice(1)} was asleep. ${b[2][0].toUpperCase() + b[2].slice(1)} cat was asleep too.`, uk: `Підказка 2: ${b[0]} був(-ла) вдома і спав(-ла). Кіт теж спав.`, q: `What was ${b[0]} doing?`, o: shuffle(["sleeping", "dancing", "cooking"]), ans: "sleeping" },
      { en: `Clue 3: We found ${col[0]} gloves near ${T.place}. ${c[0]} has ${col[0]} gloves!`, uk: `Підказка 3: Біля ${T.pu} ми знайшли ${col[1]} рукавички. У ${c[0]} ${col[1]} рукавички!`, q: "What colour are the gloves?", o: shuffle([col[0], ...COLS.filter(x => x !== col).slice(0, 2).map(x => x[0])]), ans: col[0] },
      { en: "Now think. Who took it?", uk: "Тепер подумай. Хто це зробив?", q: "Who took it?", o: shuffle([a[0], b[0], c[0]]), ans: c[0], final: true }];
    let i = 0, right = 0;
    const draw = () => { const s = steps[i];
      body.innerHTML = `<div class="pk-case"><div class="pk-prog">Крок ${i + 1} / ${steps.length}</div><div class="pk-note"><span class="pk-pin">📌</span><p class="pk-en">${esc(s.en)}</p><button class="pk-tr" type="button">Переклад</button><p class="pk-uk" hidden>${esc(s.uk)}</p><button class="pk-say" type="button">🔊 Послухати</button></div>
        <div class="pk-ask">${esc(s.q)}</div><div class="pk-opts">${s.o.map(o => `<button class="pk-opt" type="button">${esc(o)}</button>`).join("")}</div></div>`;
      body.querySelector(".pk-tr").onclick = () => { const u = body.querySelector(".pk-uk"); u.hidden = !u.hidden; };
      body.querySelector(".pk-say").onclick = () => say(s.en);
      body.querySelectorAll(".pk-opt").forEach(bt => bt.onclick = () => { const ok = bt.textContent === s.ans; body.querySelectorAll(".pk-opt").forEach(x => { x.disabled = true; if (x.textContent === s.ans) x.classList.add("ok"); }); if (!ok) bt.classList.add("no"); else { right++; earned(right * 4); }
        setTimeout(() => { i++; if (i < steps.length) return draw();
          const solved = ok, total = right * 4 + (solved ? 10 : 0);
          const bb = finish(body, solved ? "🕵️‍♀️" : "🤔", solved ? `Справу розкрито! ${c[0]} says: "I'm sorry! I wanted to ${T.why}." Добре серце, але треба було спитати 🙂` : `Це був ${c[0]} — ${col[0]} gloves! Наступного разу вийде.`, total, "Розслідування"); bb.onclick = detective; }, ok ? 900 : 1600); });
    }; draw(); }

  const GAMES = [["hunt", "🎁", "Збери подарунки", "Знайди 8 подарунків за словами свята · до 6 🪙", hunt], ["fall", "🌨️", "Лови слова", "Слова падають, лови правильні · до 10 🪙", fall],
    ["decorate", "✨", null, "Повтори свої слова й прикрась картинку · до 10 🪙", decorate], ["case", "🔍", "Розслідування", "Коротка історія англійською з підказками · до 12 🪙", detective]];
  A.PARK = { theme: () => Object.assign({ key: themeKey() }, theme()), games: () => GAMES.map(g => ({ k: g[0], icon: g[1], title: g[2] || theme().deco, sub: g[3] })), play: k => { const g = GAMES.find(x => x[0] === k); if (g) g[4](); }, close };

  const css = document.createElement("style"); css.textContent = `
  body.pk-open #mBar { display: none !important; }
  #pkOv { position: fixed; inset: 0; z-index: 200; background: var(--pkbg); color: #fff; display: flex; flex-direction: column; font-family: Inter, system-ui, sans-serif; overflow: hidden; }
  #pkOv::before { content: ""; position: absolute; inset: 0; background: radial-gradient(circle at 20% 10%, rgba(255,255,255,.14), transparent 40%), radial-gradient(circle at 80% 90%, rgba(255,255,255,.1), transparent 45%); pointer-events: none; }
  .pk-top { position: relative; display: flex; align-items: center; gap: 12px; padding: 14px 18px; background: rgba(0,0,0,.25); }
  .pk-x { background: rgba(255,255,255,.16); color: #fff; border: 0; border-radius: 999px; padding: 9px 14px; font: 600 14px Inter, sans-serif; cursor: pointer; white-space: nowrap; }
  .pk-t { flex: 1; min-width: 0; display: flex; flex-direction: column; } .pk-t b { font-size: 17px; } .pk-t small { opacity: .8; font-size: 12.5px; }
  .pk-c { background: #fde68a; color: #422006; font-weight: 800; border-radius: 999px; padding: 7px 12px; font-size: 14px; white-space: nowrap; }
  .pk-body { position: relative; flex: 1; overflow: auto; padding: 18px 16px 28px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .pk-prog { font-size: 13px; opacity: .85; } .pk-ask { font-size: 20px; text-align: center; } .pk-ask b { color: #fde68a; }
  .pk-boxes { display: grid; grid-template-columns: repeat(3, minmax(0, 150px)); gap: 14px; width: 100%; justify-content: center; }
  .pk-box { position: relative; aspect-ratio: 1; border: 0; border-radius: 18px; cursor: pointer; background: linear-gradient(135deg, hsl(var(--h) 70% 55%), hsl(calc(var(--h) + 30) 70% 42%)); color: #fff; font: 700 16px Inter, sans-serif; box-shadow: 0 8px 0 rgba(0,0,0,.25); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 10px; transition: transform .2s; }
  .pk-box::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; width: 14%; transform: translateX(-50%); background: rgba(255,255,255,.75); }
  .pk-box::after { content: ""; position: absolute; left: 0; right: 0; top: 34%; height: 12%; background: rgba(255,255,255,.75); }
  .pk-box span { position: relative; z-index: 1; background: rgba(0,0,0,.45); border-radius: 10px; padding: 4px 8px; }
  .pk-box i { position: absolute; z-index: 2; top: 10%; font-style: normal; font-size: 44px; }
  .pk-box:hover:not(:disabled) { transform: translateY(-3px); } .pk-box.open { transform: scale(1.06); box-shadow: 0 0 0 4px #fde68a, 0 8px 0 rgba(0,0,0,.25); } .pk-box.no { animation: pkShake .4s; opacity: .55; } .pk-box.hint { box-shadow: 0 0 0 4px #4ade80; }
  .pk-fall { position: relative; width: min(720px, 100%); flex: 1; min-height: 380px; border-radius: 22px; background: rgba(0,0,0,.22); overflow: hidden; }
  .pk-fall.hit { box-shadow: inset 0 0 0 4px #f87171; } .pk-hud { position: absolute; top: 10px; left: 12px; right: 12px; display: flex; justify-content: space-between; font-weight: 700; z-index: 2; }
  .pk-target { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px; text-align: center; font-size: 19px; background: rgba(0,0,0,.35); z-index: 2; } .pk-target b { color: #fde68a; }
  .pk-drop { position: absolute; top: 0; padding: 10px 16px; border-radius: 999px; border: 2px solid rgba(255,255,255,.7); background: rgba(255,255,255,.92); color: #1f2937; font: 700 16px Inter, sans-serif; cursor: pointer; touch-action: none; will-change: transform; white-space: nowrap; }
  .pk-drop.ok { background: #4ade80; transition: opacity .3s; opacity: 0; } .pk-drop.no { background: #fca5a5; animation: pkShake .4s; }
  .pk-tip { font-size: 13px; opacity: .85; text-align: center; max-width: 520px; }
  .pk-scene { position: relative; width: min(300px, 70vw); aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.22), rgba(255,255,255,.04) 70%); flex-shrink: 0; }
  .pk-center { position: absolute; inset: 0; display: grid; place-items: center; font-size: min(190px, 44vw); line-height: 1; }
  .pk-orn { position: absolute; font-style: normal; font-size: min(36px, 8vw); transform: translate(-50%, -50%); animation: pkPop .45s ease-out; filter: drop-shadow(0 2px 4px rgba(0,0,0,.4)); }
  .pk-opts { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; max-width: 560px; }
  .pk-opt { min-width: 120px; padding: 12px 18px; border-radius: 14px; border: 0; background: rgba(255,255,255,.92); color: #1f2937; font: 700 16px Inter, sans-serif; cursor: pointer; }
  .pk-opt.ok { background: #4ade80; } .pk-opt.no { background: #fca5a5; }
  .pk-case { display: flex; flex-direction: column; align-items: center; gap: 14px; width: min(600px, 100%); }
  .pk-note { position: relative; width: 100%; background: #fef9c3; color: #3f3f1f; border-radius: 6px; padding: 22px 18px 14px; box-shadow: 0 10px 24px rgba(0,0,0,.3); transform: rotate(-1deg); }
  .pk-pin { position: absolute; top: -12px; left: 50%; transform: translateX(-50%); font-size: 24px; } .pk-en { font-size: 18px; line-height: 1.45; margin: 0 0 8px; font-family: Georgia, serif; } .pk-uk { margin: 6px 0 0; font-size: 14px; opacity: .8; }
  .pk-tr, .pk-say { background: none; border: 0; color: #92400e; font: 600 13px Inter, sans-serif; cursor: pointer; padding: 4px 8px 4px 0; }
  .pk-end { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; max-width: 520px; margin-top: 10px; } .pk-big { font-size: 64px; } .pk-end p { font-size: 17px; margin: 0; } .pk-gain { color: #fde68a; font-weight: 800; }
  .pk-row { display: flex; gap: 10px; margin-top: 8px; }
  @keyframes pkShake { 0%,100% { translate: 0 } 25% { translate: -6px } 75% { translate: 6px } } @keyframes pkPop { from { transform: translate(-50%,-50%) scale(0) } to { transform: translate(-50%,-50%) scale(1) } }
  @media (max-width: 640px) { .pk-boxes { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } .pk-box { aspect-ratio: 1.3; font-size: 15px; } .pk-box i { font-size: 34px; } .pk-ask { font-size: 18px; } .pk-t small { display: none; } .pk-top { padding: 10px 12px; gap: 8px; } .pk-x { padding: 8px 11px; font-size: 13px; } .pk-fall { min-height: 60vh; } }
  `; document.head.appendChild(css);
})();
