/* celebrate.js — rewards you can see.
   Small reward (a city task passed, a new ★): the character jumps and throws ribbons, confetti and balloons around itself.
   Big reward (a whole lesson done, a level test passed, the daily goal, a new rank, a level finished): the whole screen celebrates,
   balloons fly up, ribbons fall, and the character dances in the middle and congratulates you in its own voice.
   It watches the saved progress, so every part of the app gets rewards without extra code. */
(() => {
  const A = window.APP; if (!A) return;
  const COLS = ["#f472b6", "#facc15", "#5eead4", "#a78bfa", "#fb923c", "#60a5fa", "#4ade80", "#f87171"];
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const day = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  /* ---------- what changed ---------- */
  const snap = () => { const S = A.S || {}, g = S.game || {}; const stars = Object.values(g.stars || {}).reduce((a, b) => a + (+b || 0), 0);
    /* Lana 12-22: parties only for a really good result: a task reaching 3★, a lesson or test at 90%+ */
    return { stars, top: Object.values(g.stars || {}).filter(v => +v >= 3).length, units: Object.values(S.units || {}).filter(u => (u && u.best || 0) >= 90).length, tests: Object.values(S.tests || {}).filter(v => +v >= 90).length,
      goal: !!(((S.days || {})[day()] || {}).goalPaid), coins: g.coins || 0, rank: A.ECON ? A.ECON.rankIdx(stars) : 0 }; };
  let prev = null, prevS = null; const born = Date.now();
  function check() {
    if (!A.S) return; const s = snap();
    if (!prev || A.S !== prevS || Date.now() - born < 5000) { prev = s; prevS = A.S; return; } // first load / cloud sync / import: no party
    const p = prev; prev = s; if (s.stars - p.stars > 30) return;
    if (s.rank > p.rank && A.ECON) return big("👑", "Новий ранг!", `Тепер ти ${A.ECON.rankName(s.rank)}. Відкрилися нові речі й персонажі.`, ["A new rank! You are amazing!", "Новий ранг! Ти неймовірна!"]);
    if (s.coins - p.coins >= 100 && s.stars > p.stars) return big("🏆", "Рівень пройдено!", "Усі завдання рівня в місті виконано. +100 🪙", ["You finished the whole level! Incredible!", "Ти пройшла цілий рівень!"]);
    if (s.tests > p.tests) return big("🎓", "Тест пройдено!", "Ти склала тест рівня на 90% і більше. Так тримати!", ["You passed the test! I'm so proud of you!", "Тест складено!"]);
    if (s.units > p.units && document.body.classList.contains("lsn-open")) return; // lesson.js shows its own result screen
    if (s.units > p.units) return big("📘", "Урок пройдено!", "Урок зараховано в прогрес курсу.", ["Lesson complete! Great work!", "Урок пройдено! Чудова робота!"]);
    if (s.goal && !p.goal) return big("🎯", "Мету на день виконано!", "Ти повторила всі слова на сьогодні.", ["Daily goal done! Fantastic!", "Мету на день виконано!"]);
    if (s.top > p.top) small(3);
  }
  setInterval(check, 700);

  /* ---------- particles ---------- */
  function layer() { let l = document.getElementById("cbLayer"); if (!l) { l = document.createElement("div"); l.id = "cbLayer"; l.setAttribute("aria-hidden", "true"); document.body.appendChild(l); } return l; }
  const balloon = (x, y, big) => { const c = pick(COLS), b = document.createElement("i"); b.className = "cb-bal" + (big ? " big" : "");
    b.style.cssText = `left:${x}px;top:${y}px;--c:${c};--sx:${rnd(-40, 40)}px;--d:${rnd(big ? 4.5 : 2.4, big ? 7 : 3.4)}s;--w:${rnd(.8, 1.2)}`; return b; };
  const confetti = (x, y, spread, fall) => { const c = document.createElement("i"), kind = Math.random();
    c.className = "cb-cf" + (kind < .35 ? " rib" : kind < .55 ? " dot" : "");
    c.style.cssText = `left:${x}px;top:${y}px;--c:${pick(COLS)};--dx:${rnd(-spread, spread)}px;--dy:${fall ? rnd(innerHeight * .7, innerHeight * 1.1) : rnd(-140, 60)}px;--r:${rnd(-720, 720)}deg;--d:${rnd(1.2, fall ? 3.6 : 1.9)}s;--dl:${rnd(0, fall ? 1.4 : .15)}s`; return c; };
  const clean = (el, ms) => setTimeout(() => el.remove(), ms);

  function mascotEl() {
    const bd = document.getElementById("buddy"); const f = bd && !bd.hidden && !bd.classList.contains("hid") && bd.querySelector(".bd-fig");
    if (f && f.getBoundingClientRect().width) return f;
    const h = document.querySelector("#robotHost svg.robot"); if (h && h.getBoundingClientRect().width) return h; return null;
  }

  /* small: the character jumps and throws ribbons and balloons */
  function small(n) {
    let el = mascotEl(), temp = null;
    if (!el && A.MASCOT) { temp = document.createElement("div"); temp.className = "cb-mini"; temp.innerHTML = A.MASCOT.svg("robot"); document.body.appendChild(temp); el = temp; clean(temp, 2600); }
    if (!el) return; const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .3, L = layer();
    el.classList.remove("cb-jump"); void el.offsetWidth; el.classList.add("cb-jump"); setTimeout(() => el.classList.remove("cb-jump"), 1700);
    if (reduce()) return;
    const box = document.createElement("div"); box.className = "cb-burst"; L.appendChild(box);
    for (let i = 0; i < 34; i++) box.appendChild(confetti(cx, cy, 130, false));
    for (let i = 0; i < Math.min(5, 2 + n); i++) box.appendChild(balloon(cx + rnd(-60, 60), r.top + rnd(0, r.height * .4), false));
    const t = document.createElement("b"); t.className = "cb-plus"; t.textContent = "+" + n + " ★"; t.style.cssText = `left:${cx}px;top:${r.top}px`; box.appendChild(t);
    clean(box, 4000);
  }

  /* big: the whole screen celebrates */
  let bigOn = 0;
  function big(icon, title, sub, line) {
    if (Date.now() - bigOn < 4000) return; bigOn = Date.now();
    document.getElementById("cbBig")?.remove();
    const o = document.createElement("div"); o.id = "cbBig"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", title);
    o.innerHTML = `<div class="cb-sky"></div><div class="cb-card"><div class="cb-hero">${A.MASCOT ? A.MASCOT.svg("robot cb-dance") : ""}</div><div class="cb-ico">${icon}</div><h2>${title}</h2><p>${sub}</p><button class="btn accent cb-ok" type="button">Ура! Далі</button></div>`;
    document.body.appendChild(o);
    const sky = o.querySelector(".cb-sky"), W = innerWidth, H = innerHeight, many = !reduce();
    if (many) {
      for (let i = 0; i < 26; i++) sky.appendChild(balloon(rnd(0, W - 50), H + rnd(10, 200), true));
      for (let i = 0; i < 120; i++) sky.appendChild(confetti(rnd(0, W), rnd(-80, -10), 60, true));
      [[0, H * .9, -1], [W, H * .9, 1]].forEach(([x, y, s]) => { for (let i = 0; i < 40; i++) { const c = confetti(x, y, 0, false); c.style.setProperty("--dx", `${-s * rnd(80, W * .45)}px`); c.style.setProperty("--dy", `${-rnd(H * .3, H * .8)}px`); c.style.setProperty("--d", `${rnd(1.4, 2.4)}s`); sky.appendChild(c); } });
    }
    const hero = o.querySelector(".cb-hero svg"); if (hero) hero.querySelectorAll(".arm").forEach(a => a.classList.add("cb-wave"));
    const close = () => { o.classList.add("out"); setTimeout(() => o.remove(), 350); };
    o.querySelector(".cb-ok").onclick = close; o.addEventListener("click", e => { if (e.target === o || e.target.classList.contains("cb-sky")) close(); });
    setTimeout(() => { if (document.body.contains(o)) close(); }, 7000);
    try { if (A.BUDDY && A.BUDDY.say) A.BUDDY.say(line[0], line); else if (A.L && A.L.sayOne) A.L.sayOne(line[0]); } catch (e) {}
  }
  A.CELEBRATE = { small: (n = 1) => small(n), big: (i = "🎉", t = "Чудово!", s = "", l = ["Well done!", "Молодець!"]) => big(i, t, s, l) };

  const css = document.createElement("style"); css.textContent = `
  #cbLayer { position: fixed; inset: 0; pointer-events: none; z-index: 9000; overflow: hidden; }
  .cb-burst { position: absolute; inset: 0; }
  .cb-cf { position: absolute; width: 8px; height: 12px; border-radius: 2px; background: var(--c); animation: cbFly var(--d) var(--dl, 0s) cubic-bezier(.2,.7,.4,1) forwards; opacity: 0; }
  .cb-cf.rib { width: 5px; height: 26px; border-radius: 3px; background: linear-gradient(var(--c), #fff8 50%, var(--c)); }
  .cb-cf.dot { width: 9px; height: 9px; border-radius: 50%; }
  @keyframes cbFly { 0% { transform: translate(0,0) rotate(0) scale(.6); opacity: 1; } 80% { opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) rotate(var(--r)) scale(1); opacity: 0; } }
  .cb-bal { position: absolute; width: calc(34px * var(--w)); height: calc(42px * var(--w)); border-radius: 50% 50% 46% 46%; background: radial-gradient(circle at 32% 28%, #ffffffcc 0 8%, var(--c) 32%, color-mix(in srgb, var(--c) 70%, #000) 100%); animation: cbRise var(--d) ease-in forwards; box-shadow: inset -4px -6px 10px rgba(0,0,0,.15); }
  .cb-bal::before { content: ""; position: absolute; left: 50%; bottom: -5px; width: 8px; height: 7px; transform: translateX(-50%); background: var(--c); clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .cb-bal::after { content: ""; position: absolute; left: 50%; top: 100%; width: 2px; height: 46px; margin-top: 2px; background: linear-gradient(rgba(255,255,255,.75), rgba(255,255,255,0)); transform-origin: top; animation: cbStr 1s ease-in-out infinite alternate; }
  .cb-bal.big { width: calc(56px * var(--w)); height: calc(68px * var(--w)); }
  @keyframes cbRise { 0% { transform: translate(0, 0); opacity: 0; } 10% { opacity: 1; } 50% { transform: translate(var(--sx), -55vh) rotate(6deg); } 100% { transform: translate(calc(var(--sx) * -1), -125vh) rotate(-6deg); opacity: 1; } }
  @keyframes cbStr { to { transform: rotate(10deg); } }
  .cb-plus { position: absolute; transform: translate(-50%, 0); font: 800 22px Unbounded, Inter, sans-serif; color: #fde047; text-shadow: 0 2px 12px rgba(250,204,21,.8), 0 0 2px #000; animation: cbPlus 1.8s ease-out forwards; }
  @keyframes cbPlus { 0% { transform: translate(-50%, 10px) scale(.5); opacity: 0; } 20% { transform: translate(-50%, -20px) scale(1.15); opacity: 1; } 100% { transform: translate(-50%, -70px) scale(1); opacity: 0; } }
  .cb-jump { animation: cbJump 1.6s cubic-bezier(.3,1.6,.5,1) !important; transform-origin: 50% 100%; }
  @keyframes cbJump { 0% { transform: none; } 12% { transform: scale(1.08, .86); } 30% { transform: translateY(-38%) rotate(-8deg); } 45% { transform: translateY(0) scale(1.06, .92); } 60% { transform: translateY(-22%) rotate(8deg); } 78% { transform: none; } 88% { transform: scale(1.04, .96); } 100% { transform: none; } }
  .cb-mini { position: fixed; left: 12px; bottom: 12px; width: 90px; z-index: 8999; pointer-events: none; animation: cbMini 2.6s ease forwards; } .cb-mini svg { width: 100%; height: auto; display: block; }
  @keyframes cbMini { 0% { transform: translateY(120%); } 15%, 85% { transform: none; } 100% { transform: translateY(120%); } }
  #cbBig { position: fixed; inset: 0; z-index: 9500; display: grid; place-items: center; background: radial-gradient(circle at 50% 45%, rgba(250,204,21,.28), rgba(244,114,182,.18) 35%, rgba(10,8,30,.72) 75%); animation: cbIn .35s ease; overflow: hidden; }
  #cbBig.out { animation: cbOut .35s ease forwards; }
  @keyframes cbIn { from { opacity: 0; } } @keyframes cbOut { to { opacity: 0; } }
  .cb-sky { position: absolute; inset: 0; }
  .cb-card { position: relative; z-index: 2; width: min(380px, 88vw); padding: 18px 22px 22px; border-radius: 28px; text-align: center; color: #fff; background: linear-gradient(160deg, rgba(91,33,182,.94), rgba(190,24,93,.9) 60%, rgba(194,65,12,.9)); border: 1px solid rgba(255,255,255,.35); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 20px 60px rgba(0,0,0,.4), 0 0 60px rgba(250,204,21,.25); animation: cbPop .6s cubic-bezier(.3,1.6,.5,1); }
  @keyframes cbPop { from { transform: scale(.6) translateY(40px); opacity: 0; } }
  .cb-hero { width: 150px; margin: -80px auto 0; position: relative; } .cb-hero svg { width: 100%; height: auto; display: block; filter: drop-shadow(0 10px 18px rgba(0,0,0,.35)) saturate(1.2) brightness(1.08); }
  .cb-dance { animation: cbDance 1.1s ease-in-out infinite; transform-origin: 50% 95%; }
  @keyframes cbDance { 0%, 100% { transform: translateY(0) rotate(-6deg); } 25% { transform: translateY(-16px) rotate(0); } 50% { transform: translateY(0) rotate(6deg); } 75% { transform: translateY(-16px) rotate(0); } }
  .cb-wave { animation: cbWave .5s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 50% 10%; } @keyframes cbWave { from { transform: rotate(-25deg); } to { transform: rotate(25deg); } }
  .cb-ico { font-size: 34px; margin-top: 4px; animation: cbPop .8s .15s both cubic-bezier(.3,1.6,.5,1); }
  .cb-card h2 { margin: 4px 0 6px; font: 700 26px Unbounded, Inter, sans-serif; background: linear-gradient(90deg, #fde047, #f9a8d4, #a5f3fc); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .cb-card p { margin: 0 0 14px; font-size: 14.5px; line-height: 1.45; opacity: .92; }
  @media (prefers-reduced-motion: reduce) { .cb-dance, .cb-jump, .cb-wave { animation: none !important; } }`;
  document.head.appendChild(css);
})();
