/* buddy.js — «Лі», the streak buddy (Lana 12-17): an original fluffy creature on the progress screen whose mood follows
   the streak of days: 0 sleepy · 1–6 happy · 7–29 excited (a week!) · 30–364 party (a month!) · 365+ crowned (a year!).
   A.BUDDY_STREAK.html(n) gives the card; window.SB_TEST = n overrides the streak for previews. */
(() => {
  const A = window.APP; if (!A) return;
  const ST = [
    { min: 0, k: "sleep", en: "Zzz... Wake me up with one lesson today!", name: "Лі спить", say: "Розбуди мене: один урок сьогодні, і серія почнеться!", body: "#a5a3c9", belly: "#dcdaf2" },
    { min: 1, k: "happy", en: "Yay, we started! Come back tomorrow, okay?", name: "Лі радіє", say: "Ура, ми почали! Прийди й завтра, я чекатиму.", body: "#a78bfa", belly: "#e9e2ff" },
    { min: 7, k: "wow", en: "A whole week! You're on fire!", name: "Цілий тиждень!", say: "Тиждень поспіль! Англійська вже звикає до тебе.", body: "#2dd4bf", belly: "#ccfbf1" },
    { min: 30, k: "party", en: "One month together! Let's party!", name: "Місяць разом!", say: "Місяць без перерви! Влаштовуємо вечірку!", body: "#f472b6", belly: "#fde2f1" },
    { min: 365, k: "king", en: "A whole year! You are a legend!", name: "Рік! Легенда!", say: "Цілий рік щодня. Ти справжня легенда Lailish!", body: "#fbbf24", belly: "#fef3c7" }
  ];
  const MILES = [1, 7, 30, 365];
  const stage = n => ST.reduce((a, s) => n >= s.min ? s : a, ST[0]);
  const daysWord = n => (n % 10 === 1 && n % 100 !== 11 ? "день" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "дні" : "днів");

  const IMG = { sleep: "sleep", happy: "happy", wow: "happy", party: "party", king: "party" };
  // Li is drawn by ChatGPT (buddy/li-*.webp, transparent); the mood effects are light SVG layers around it
  function svg(s) {
    const k = s.k;
    const fx = k === "sleep" ? `<g class="sb-z" font-family="Unbounded, sans-serif" font-weight="700" fill="#c4b5fd"><text x="96" y="30" font-size="16">z</text><text x="108" y="16" font-size="12">z</text><text x="117" y="5" font-size="8">z</text></g>`
      : k === "wow" ? `<g class="sb-spark" fill="#fde68a"><path d="M10 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M118 36l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M112 98l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/></g>`
      : k === "party" || k === "king" ? `<g class="sb-conf"><rect x="8" y="14" width="6" height="10" rx="2" fill="#facc15"/><rect x="116" y="22" width="6" height="10" rx="2" fill="#5eead4"/><rect x="18" y="90" width="6" height="10" rx="2" fill="#a78bfa"/><rect x="110" y="86" width="6" height="10" rx="2" fill="#fb7185"/><circle cx="34" cy="4" r="3" fill="#60a5fa"/><circle cx="98" cy="2" r="3" fill="#f472b6"/></g>` : "";
    const crown = k === "king" ? `<svg class="sb-crown" viewBox="0 0 40 26"><path d="M2 24l3-20 8 9 7-12 7 12 8-9 3 20z" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/><circle cx="20" cy="15" r="2.6" fill="#f43f5e"/></svg>` : "";
    return `<div class="sb-art sb-${k}">${k === "king" ? `<i class="sb-halo"></i>` : ""}<i class="sb-shadow"></i><img class="sb-img" src="buddy/li-${IMG[k]}.webp" alt="" draggable="false">${crown}<svg class="sb-fx" viewBox="0 -12 130 140" aria-hidden="true">${fx}</svg></div>`;
  }

  function html(n) {
    n = typeof window.SB_TEST === "number" ? window.SB_TEST : n;
    const s = stage(n), next = MILES.find(m => m > n);
    return `<div class="sb-card sb-k-${s.k}" style="--sb:${s.body};--sbt:${(performance.now() / 1000).toFixed(3)}"><div class="sb-pet" role="button" aria-label="Лі" data-en="${s.en}">${svg(s)}</div>
      <div class="sb-t"><small>Моя серія</small><b>🔥 ${n} ${daysWord(n)}</b><em>${s.name}</em><p>${s.say}</p>
        <div class="sb-miles">${MILES.map(m => `<span class="${n >= m ? "on" : ""}"><i></i>${m === 1 ? "1 день" : m === 7 ? "тиждень" : m === 30 ? "місяць" : "рік"}</span>`).join("")}</div>
        ${next ? `<small class="sb-next">до «${next === 1 ? "1 дня" : next === 7 ? "тижня" : next === 30 ? "місяця" : "року"}»: ще ${next - n} ${daysWord(next - n)}</small>` : `<small class="sb-next">усі нагороди зібрано 👑</small>`}</div></div>`;
  }

  const css = document.createElement("style"); css.textContent = `
  .sb-card { position: relative; display: flex; align-items: center; gap: 12px; padding: 16px 16px 16px 8px; margin-top: 34px; border-radius: 26px; color: #fff;
    background: linear-gradient(140deg, color-mix(in srgb, var(--sb) 38%, #1a182e), #1a182e 70%); border: 1px solid color-mix(in srgb, var(--sb) 45%, transparent); box-shadow: 0 18px 40px -18px color-mix(in srgb, var(--sb) 70%, transparent); }
  .sb-pet { flex: none; width: 128px; height: 136px; margin: -40px 0 -8px; }
  
  .sb-t { flex: 1; min-width: 0; } .sb-t small { font-size: 12px; opacity: .75; } .sb-t b { display: block; font: 500 22px Unbounded, Montserrat, sans-serif; margin: 2px 0; }
  .sb-t em { display: inline-block; font-style: normal; font-weight: 700; font-size: 13px; padding: 3px 10px; border-radius: 999px; background: var(--sb); color: #1e1b3a; }
  .sb-t p { margin: 8px 0 10px; font-size: 13px; line-height: 1.4; opacity: .9; }
  .sb-miles { display: flex; gap: 4px; } .sb-miles span { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 10.5px; opacity: .55; }
  .sb-miles i { width: 100%; height: 6px; border-radius: 3px; background: rgba(255,255,255,.15); } .sb-miles .on { opacity: 1; } .sb-miles .on i { background: var(--sb); box-shadow: 0 0 10px var(--sb); }
  .sb-next { display: block; margin-top: 8px; }
  /* moods */
  .sb-art { position: relative; width: 100%; height: 100%; }
  .sb-img { position: absolute; left: 50%; bottom: 6px; height: 100%; max-width: 132%; transform: translateX(-50%); transform-origin: 50% 100%; will-change: transform; backface-visibility: hidden; user-select: none; -webkit-user-drag: none; }
  .sb-fx { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
  .sb-shadow { position: absolute; left: 22%; right: 22%; bottom: 0; height: 10px; border-radius: 50%; background: rgba(0,0,0,.35); filter: blur(3px); }
  .sb-crown { position: absolute; width: 44px; left: 50%; top: -14px; transform: translateX(-50%) rotate(-8deg); animation: sbShine 2.4s ease-in-out infinite; }
  .sb-halo { position: absolute; inset: -8%; border-radius: 50%; background: radial-gradient(circle, rgba(253,224,71,.45) 35%, rgba(253,224,71,0) 70%); animation: sbGlow 2.4s ease-in-out infinite; }
  .sb-sleep .sb-img { animation: sbBreathe 3.6s ease-in-out infinite; } .sb-sleep .sb-z text { animation: sbZ 3s ease-in-out infinite; } .sb-sleep .sb-z text:nth-child(2) { animation-delay: .5s; } .sb-sleep .sb-z text:nth-child(3) { animation-delay: 1s; }
  .sb-happy .sb-img { animation: sbBob 2.2s ease-in-out infinite, sbBlinkSq 4.6s infinite; }
  .sb-wow .sb-img { animation: sbJump 1.3s cubic-bezier(.3,.7,.4,1) infinite; } .sb-wow .sb-spark path { animation: sbTwinkle 1.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; } .sb-wow .sb-spark path:nth-child(2) { animation-delay: .4s; } .sb-wow .sb-spark path:nth-child(3) { animation-delay: .8s; }
  .sb-party .sb-img, .sb-king .sb-img { animation: sbDance 1s ease-in-out infinite; } .sb-conf > * { animation: sbFall 2.2s linear infinite; transform-box: fill-box; } .sb-conf > :nth-child(2n) { animation-delay: .7s; } .sb-conf > :nth-child(3n) { animation-delay: 1.3s; }
  .sb-card .sb-img { animation-delay: calc(var(--sbt, 0) * -1s) !important; }
  .sb-pet { cursor: pointer; } .sb-pet.hop .sb-img { animation: sbHop .6s cubic-bezier(.3,.7,.4,1) !important; }
  @keyframes sbBlinkSq { 0%, 94%, 100% { scale: 1 1; } 97% { scale: 1.03 .96; } }
  @keyframes sbHop { 40% { transform: translateX(-50%) translateY(-22px) scale(.95, 1.06); } 70% { transform: translateX(-50%) scale(1.06, .94); } }
  @keyframes sbBreathe { 0%,100% { transform: translateX(-50%); } 50% { transform: translateX(-50%) scale(1.04, .97); } }
  @keyframes sbZ { 0% { opacity: 0; transform: translate(0, 6px); } 40% { opacity: 1; } 100% { opacity: 0; transform: translate(8px, -10px); } }
  @keyframes sbSnore { 50% { transform: scale(1.5); } }
  @keyframes sbBob { 0%,100% { transform: translateX(-50%); } 50% { transform: translateX(-50%) translateY(-6px); } }
  @keyframes sbWave { 50% { transform: rotate(-25deg); } }
  @keyframes sbJump { 0%, 100% { transform: translateX(-50%) scale(1.05, .95); } 40% { transform: translateX(-50%) translateY(-16px) scale(.96, 1.04); } 70% { transform: translateX(-50%) scale(1.06, .94); } }
  @keyframes sbTwinkle { 50% { transform: scale(.4) rotate(45deg); opacity: .4; } }
  @keyframes sbDance { 0%,50%,100% { transform: translateX(-50%); } 25% { transform: translateX(-50%) rotate(-6deg) translateY(-4px); } 75% { transform: translateX(-50%) rotate(6deg) translateY(-4px); } }
  @keyframes sbFall { from { transform: translateY(-14px) rotate(0); opacity: 0; } 20% { opacity: 1; } to { transform: translateY(26px) rotate(200deg); opacity: 0; } }
  @keyframes sbGlow { 50% { transform: scale(1.12); opacity: .7; } }
  @keyframes sbShine { 50% { filter: drop-shadow(0 0 6px #fde047); } }
  @keyframes sbBlink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
  @media (prefers-reduced-motion: reduce) { .sb-art, .sb-art * { animation: none !important; } }
  `; document.head.appendChild(css);
  document.addEventListener("click", e => { const p = e.target.closest(".sb-pet"); if (!p) return; p.classList.remove("hop"); void p.offsetWidth; p.classList.add("hop"); p.querySelector(".sb-img")?.addEventListener("animationend", () => p.classList.remove("hop"), { once: true });
    const t = p.dataset.en; if (t && A.BUDDY && A.BUDDY.say) try { A.BUDDY.say(t); } catch (x) {} });
  A.BUDDY_STREAK = { html, stage, ST };
})();
