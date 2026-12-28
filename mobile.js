/* mobile.js — Lailish on a phone (≤720px), Lana 12-17 (v2, after her reference apps):
   simple app layout, one thing per card, everything in order.
   Home: greeting header → city + mascot → «Продовжити» card → today's progress ring → plan list → 2-column section tiles.
   Bottom tab bar with an active pill: Головна · Уроки · Lailish logo (all pages) · Прогрес · Профіль.
   #me = progress screen, #all = profile + every page as tidy lists. Desktop is untouched. */
(() => {
  const A = window.APP; if (!A) return;
  const PH = "(max-width: 720px)", phone = () => matchMedia(PH).matches, esc = A.esc;
  const LOGO = '<svg viewBox="0 0 26 26" aria-hidden="true" fill="currentColor"><circle cx="7" cy="7" r="4.4"/><circle cx="19" cy="7" r="4.4"/><circle cx="7" cy="19" r="4.4"/><circle cx="19" cy="19" r="4.4"/><rect x="9" y="9" width="8" height="8" rx="1"/></svg>';
  const LOGO2 = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#16132a"/><circle cx="22.5" cy="22.5" r="8.5" fill="#a78bfa"/><circle cx="41.5" cy="22.5" r="8.5" fill="#7dd3fc"/><circle cx="22.5" cy="41.5" r="8.5" fill="#60a5fa"/><circle cx="41.5" cy="41.5" r="8.5" fill="#5eead4"/><rect x="28" y="28" width="8" height="8" rx="2" transform="rotate(45 32 32)" fill="#fff"/></svg>';
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    levels: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    me: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    practice: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
    all: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  const LVC = { A1: "#facc15", A2: "#fb923c", B1: "#ef4444", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const LVI = { A1: "#3a2c00", A2: "#3b1600", B1: "#fff", B2: "#fff", C1: "#fff", C2: "#fff" };
  const S = () => A.S, lvl = () => { try { return (A.gLevel && A.gLevel()) || "A1"; } catch (e) { return "A1"; } };
  const name = () => (S().profile && S().profile.name) || (owner() ? "Лана" : "");
  const wallet = () => A.wallet ? A.wallet() : { coins: (S().game || {}).coins || 0, stars: 0, today: 0 };
  const due = () => { try { return A.dueWords().length; } catch (e) { return 0; } };
  const txt = id => ((document.getElementById(id) || {}).textContent || "").trim();
  const plural = (n, a, b, c) => A.plural ? A.plural(n, a, b, c) : c;
  const ring = (p, size, stroke, label) => { const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg class="mr" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><defs><linearGradient id="mrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset=".55" stop-color="#7dd3fc"/><stop offset="1" stop-color="#5eead4"/></linearGradient></defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#mrg)" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
      <text x="50%" y="50%" dy=".35em" text-anchor="middle" fill="#fff" font-family="Unbounded, Montserrat, sans-serif" font-size="${size * .22}">${label}</text></svg>`; };

  /* ---------- styles ---------- */
  const css = document.createElement("style"); css.id = "mobileCss"; css.textContent = `
  #mBar, #mSheet, #mHome { display: none; }
  /* ---- speaking «Вільна розмова» / «Своє речення» (Lana 12-19 picked A for both): lesson-card look, all widths ---- */
  .ft2 { max-width: 560px; margin: 0 auto; color: #fff; }
  .ft2-who { display: flex; gap: 10px; align-items: flex-start; margin: 2px 0 12px; } .ft2-av { width: 46px; height: 46px; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: 22px; background: linear-gradient(135deg, #f472b6, #a78bfa); }
  .ft2-bub { padding: 10px 14px; border-radius: 18px 18px 18px 6px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); } .ft2-bub b { display: block; font: 700 16px/1.35 Inter, sans-serif; } .ft2-bub span { display: block; margin-top: 3px; font-size: 13px; opacity: .7; }
  .ft2-card { padding: 14px 16px; border-radius: 22px; background: rgba(24,21,46,.38); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(6px) saturate(140%); -webkit-backdrop-filter: blur(6px) saturate(140%); }
  .ft2-lbl { font: 700 11px Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; opacity: .6; margin-bottom: 8px; }
  .ft2-chips { display: flex; flex-wrap: wrap; gap: 6px; } .ft2-chip { padding: 8px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; font: 500 13px Inter, sans-serif; cursor: pointer; }
  .ft2-link { display: block; margin: 10px auto 0; border: 0; background: none; color: #c7d2fe; font: 600 13px Inter, sans-serif; cursor: pointer; }
  .ft2-ring { --p: 0; width: 112px; height: 112px; margin: 16px auto 4px; border-radius: 50%; display: grid; place-items: center; background: conic-gradient(#fbbf24 calc(var(--p) * 360deg), rgba(255,255,255,.12) 0); transition: background .3s; }
  .ft2-ring.ok { background: conic-gradient(#5eead4 calc(var(--p) * 360deg), rgba(255,255,255,.12) 0); }
  .ft2-ring > div { width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center; align-content: center; background: #1b1734; } .ft2-ring b { font: 800 22px Inter, sans-serif; } .ft2-ring small { font-size: 10.5px; opacity: .65; }
  .ft2-mic { display: flex; flex-direction: column; align-items: center; gap: 8px; margin: 12px auto 6px; border: 0; background: none; color: #fff; font: 600 14px Inter, sans-serif; cursor: pointer; }
  .ft2-mic i { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; background: #fb923c; box-shadow: 0 0 0 6px rgba(255,255,255,.08), 0 0 28px rgba(251,146,60,.6); } .ft2-mic.rec i { animation: lsMicP 1s ease-in-out infinite; }
  @keyframes lsMicP { 50% { transform: scale(1.08); } }
  .ft2-x { width: 100%; box-sizing: border-box; min-height: 64px; margin-top: 10px; padding: 12px 14px; border-radius: 16px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: #fff; font: 500 16px/1.45 Inter, sans-serif; resize: vertical; }
  .ft2-card .ft2-x { margin: 0 0 10px; }
  .ft2-go { display: block; width: 100%; min-height: 52px; margin: 16px 0 6px; border-radius: 999px !important; font-size: 15px !important; justify-content: center; }
  .ft2-steps { border-radius: 22px; overflow: hidden; background: rgba(24,21,46,.38); border: 1px solid rgba(255,255,255,.18); }
  .ft2-steps > div { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-top: 1px solid rgba(255,255,255,.08); } .ft2-steps > div:first-child { border-top: 0; }
  .ft2-steps i { font-style: normal; font-size: 20px; width: 28px; text-align: center; } .ft2-steps b { display: block; font-size: 14.5px; } .ft2-steps small { font-size: 12.5px; opacity: .65; }
  #ftR .rulebox { margin-top: 10px; }
  #view .cs-list .cs-card em > * { display: none !important; } /* only our ›/▶/✓ mark (Lana 12-19: white icon was extra) */
  /* ---- even 16px gaps between page blocks (Lana 12-19 rule «відступи скрізь однакові») ---- */
  @media ${PH} {
  #view .hub2:has(.vprog) { row-gap: 0 !important; } #view .hub2:has(.vprog) > :not(nav) { margin-top: 0 !important; margin-bottom: 0 !important; }
  #view .hub2:has(.vprog) > :not(nav) + :not(nav) { margin-top: 16px !important; }
  #view .hub2:has(.vprog) > .vgroup + .vgroup { margin-top: 8px !important; }
  }
  @media (min-width: 721px) {
    #view .hub2:has(.vprog) { row-gap: 16px !important; align-content: start; align-items: start; }
    #view .hub2:has(.vprog) > nav { grid-column: 1; grid-row: 1 / span 30; align-self: start; }
    #view .hub2:has(.vprog) > :not(nav) { grid-column: 2; margin-top: 0 !important; margin-bottom: 0 !important; max-width: none !important; width: 100%; box-sizing: border-box; }
    #view .hub2:has(.vprog) > .vgroup + .vgroup { margin-top: -8px !important; }
  }
  #view .unit-head + .st-wrap { margin-top: 16px !important; }
  /* ---- «Банк слів» (Lana 12-19: tidier, topics as a list like «Розслідування»), phone + desktop ---- */
  #view .unit-head:has(+ .bk-bar) .muted, #view .bk-hero ~ .lvl-stat, #view .unit-head:has(.bk-hero) .lvl-stat, #view .bk-bar, #view #bkBody > h3.bk-sh:first-child, #view #bkBody .bk-ladder { display: none !important; }
  #view .bk-hero { display: flex; align-items: center; gap: 16px; margin-top: 12px; padding: 16px 20px; max-width: 560px; border-radius: 24px; background: var(--glass-bg, rgba(24,21,46,.38)); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(6px) saturate(140%); -webkit-backdrop-filter: blur(6px) saturate(140%); color: #fff; }
  #view .bk-hero .ch-n { font: 800 44px/1 Inter, system-ui, sans-serif; font-variant-numeric: tabular-nums; color: #fbbf24; text-shadow: 0 0 16px rgba(251,191,36,.6); min-width: 44px; text-align: center; }
  #view .bk-hero .ch-t { flex: 1; min-width: 0; } #view .bk-hero .ch-t > b { font: 700 16px Inter, sans-serif; }
  #view .bk-hero .ch-bar { height: 8px; margin: 8px 0 6px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } #view .bk-hero .ch-bar i { display: block; height: 100%; min-width: 4px; border-radius: 4px; background: linear-gradient(90deg, #fbbf24, #fb7185); }
  #view .bk-hero small { font-size: 12.5px; opacity: .75; }
  #view .bk-hero .btn { flex: none; margin: 0 !important; }
  #view .bk-hero .bk-q { flex: none; width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.08); color: #fff; font: 700 15px Inter, sans-serif; cursor: pointer; }
  #view.bk-one .bk-tabs { display: none !important; }
  @media (min-width: 721px) {
    html body #view .unit-head:has(.bk-hero) { display: block !important; }
    html body #view .bk-hero { max-width: none; margin-top: 16px !important; padding: 18px 24px; gap: 20px; }
    html body #view .bk-hero .ch-n { font-size: 52px; min-width: 56px; }
    html body #view .bk-hero .ch-t > b { font-size: 18px; } html body #view .bk-hero .ch-bar { height: 10px; border-radius: 5px; }
    html body #view .bk-hero .btn { height: 44px; padding: 0 26px !important; font-size: 15px !important; }
    html body #view .bk-hero .bk-q { width: 44px; height: 44px; font-size: 16px; }
  }
  html body #view.bk-one .dict-tools { margin: 16px 0 0 !important; } html body #view.bk-one #bkBody .lv-pick { margin-top: 16px !important; margin-bottom: 16px !important; }
  #view #bkBody .lv-pick .bk-brd { border-style: dashed !important; }
  #view #bkBody .lv-pick { display: flex !important; flex-wrap: wrap; gap: 6px; margin: 4px 0 12px !important; }
  #view #bkBody .lv-pick button small { margin-left: 6px; font: 600 11.5px Inter, sans-serif; opacity: .75; }
  #view #bkBody .bk-topics { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 !important; margin-top: 0 !important; border-radius: 24px; overflow: hidden; background: var(--glass-bg, rgba(24,21,46,.38)); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(6px) saturate(140%); -webkit-backdrop-filter: blur(6px) saturate(140%); }
  #view #bkBody .bk-top { display: grid !important; grid-template-columns: 40px minmax(0, 1fr) auto; grid-template-rows: auto auto auto; column-gap: 12px; row-gap: 2px; align-items: center; position: relative; min-height: 0 !important; margin: 0 !important; padding: 12px 16px !important; border: 0 !important; border-top: 1px solid rgba(255,255,255,.08) !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; text-align: left; color: #fff; cursor: pointer; }
  #view #bkBody .bk-top:nth-child(odd) { border-right: 1px solid rgba(255,255,255,.08) !important; } #view #bkBody .bk-top:nth-child(-n+2) { border-top: 0 !important; }
  #view #bkBody .bk-top:hover { background: rgba(255,255,255,.06) !important; }
  #view #bkBody .bk-top .bk-emo .lxs img { width: 34px; height: 34px; }
  #view #bkBody .bk-top .bk-emo { grid-row: 1 / 4; grid-column: 1; font-size: 26px !important; width: auto !important; height: auto !important; margin: 0 !important; text-align: center; }
  #view #bkBody .bk-top b { grid-column: 2; grid-row: 1; margin: 0 !important; font-size: 15px !important; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #view #bkBody .bk-top small { grid-column: 2; grid-row: 2; margin: 0 !important; font-size: 12.5px !important; opacity: .72; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #view #bkBody .bk-top i { grid-column: 2; grid-row: 3; position: static !important; display: block; height: 3px !important; min-width: 3px; margin-top: 4px; border-radius: 2px; background: linear-gradient(90deg, #5eead4, #a78bfa) !important; }
  #view #bkBody .bk-top::after { content: "›"; grid-column: 3; grid-row: 1 / 4; font-size: 22px; opacity: .5; }
  @media ${PH} {
    html body #view .bk-hero { margin-top: 0 !important; }
    html body #view .bk-tabs { margin: 16px 0 0 !important; } #view .unit-head:has(.bk-hero) ~ .dict-tools { margin: 16px 0 0 !important; }
    html body #view #bkBody .lv-pick { margin-top: 16px !important; margin-bottom: 16px !important; } #view #bkBody { margin-top: 0 !important; padding-top: 0 !important; }
    #view .bk-hero { padding: 14px 16px; gap: 12px; } #view .bk-hero .ch-n { font-size: 38px; min-width: 36px; }
    #view .bk-hero { position: relative; flex-wrap: wrap; }
    #view .bk-hero .ch-t { padding-right: 36px; }
    #view .bk-hero .bk-q { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; font-size: 14px; }
    #view .bk-hero .btn { flex: 1 1 100% !important; justify-content: center; height: 44px; font-size: 14px !important; }
    html body #view .bk-tabs { display: grid !important; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); grid-template-columns: none; gap: 6px !important; overflow: visible !important; } /* Lana 12-21: any number of tabs, equal widths, labels wrap instead of being cut */
    html body #view .bk-tabs button { min-width: 0; width: 100%; justify-content: center; text-align: center; height: auto !important; min-height: 44px; padding: 6px 8px !important; border-radius: 16px !important; font-size: 12.5px !important; line-height: 1.2 !important; white-space: normal !important; overflow-wrap: anywhere; }
    html body #view .bk-tabs button .lxw, html body #view .bk-tabs button > i { display: none !important; }
    #view #bkBody .lv-pick { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-left: calc(-1 * var(--m-gut)) !important; margin-right: calc(-1 * var(--m-gut)) !important; padding: 0 var(--m-gut); } #view #bkBody .lv-pick::-webkit-scrollbar { display: none; }
    #view #bkBody .lv-pick button { flex: none; white-space: nowrap; }
    #view #bkBody .bk-topics { grid-template-columns: minmax(0, 1fr); margin-bottom: 110px !important; }
    #view #bkBody .bk-top:nth-child(odd) { border-right: 0 !important; } #view #bkBody .bk-top:nth-child(2) { border-top: 1px solid rgba(255,255,255,.08) !important; }
  }
  /* ---- desktop left panel «Аврора» (Lana 12-19 picked A): one glass panel, colour light running round the edge, breathing avatar, numbers roll in, shimmering bars ---- */
  @keyframes rlAur { to { background-position: -300% 0; } }
  @keyframes rlBr { 50% { transform: scale(1.07); box-shadow: 0 0 0 3px rgba(251,191,36,.35), 0 0 22px rgba(167,139,250,.75); } }
  @keyframes rlRoll { from { transform: translateY(12px); opacity: 0; } }
  @keyframes rlWave { to { background-position: -200% 0; } }
  @media (min-width: 981px) {
    aside.rail { position: relative; gap: 0 !important; padding: 6px; border-radius: 28px; background: rgba(24,21,46,.38); isolation: isolate; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
    aside.rail::after { content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -1; pointer-events: none; backdrop-filter: blur(6px) saturate(140%); -webkit-backdrop-filter: blur(6px) saturate(140%); } /* panel as before; its blur moved to ::after so the blocks inside can be frosted (Lana 12-21) */
    aside.rail { box-shadow: 0 30px 60px -30px rgba(0,0,0,.6); }
    aside.rail::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; background: linear-gradient(90deg, #a78bfa, #5eead4, #fbbf24, #fb7185, #a78bfa, #5eead4); background-size: 300% 100%; -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: rlAur 9s linear infinite; pointer-events: none; z-index: 2; }
    aside.rail > .tile { padding: 14px 16px !important; background: none !important; border: 0 !important; box-shadow: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border-radius: 22px !important; position: relative; }
    aside.rail > .tile + .tile::before { content: ""; position: absolute; top: 0; left: 14px; right: 14px; height: 1px; background: rgba(255,255,255,.1); }
    aside.rail .acc-ava { animation: rlBr 3.4s ease-in-out infinite; box-shadow: 0 0 0 3px rgba(251,191,36,.35); }
    aside.rail :is(#kpiCoins, #kpiStars, #kpiWords, #kpiProg, #goalRing .num, .tt-grid b) { display: inline-block; animation: rlRoll .9s cubic-bezier(.2,1.4,.4,1) both; }
    aside.rail .g2-bar i { background: linear-gradient(90deg, #5eead4, #a78bfa, #5eead4) !important; background-size: 200% 100% !important; animation: rlWave 3s linear infinite; min-width: 4px; }
    aside.rail :is(.tt-grid button, .acc-pts > span, .hs-rail, .me-grid button, .acc-row) { transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .25s; }
    aside.rail :is(.tt-grid button, .acc-pts > span, .hs-rail, .acc-row):hover { transform: translateY(-2px) scale(1.03); background: rgba(255,255,255,.13) !important; }
    aside.rail .me-grid button:hover { transform: translateY(-2px) scale(1.08); }
    aside.rail .rl-w { display: flex; flex-direction: column; gap: 8px; padding: 4px 10px 12px; }
    aside.rail .tile.first .lv-dots, aside.rail .tile.first .acc-cap, aside.rail #streakTxt, aside.rail:has(.rl-w) > .tile.today-tile, aside.rail:has(.rl-w) > .tile.ring-tile, aside.rail .rw-lv { display: none !important; } /* Lana 12-21: no «Мета на день», no «Мій рівень» */
    aside.rail .rw { display: flex; flex-direction: column; gap: 5px; padding: 10px 12px; border-radius: 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); color: #fff; font: inherit; text-align: left; }
    aside.rail .rw small { font-size: 11.5px; color: rgba(255,255,255,.72); }
    aside.rail .rw-h { display: flex; justify-content: space-between; align-items: baseline; } aside.rail .rw-h b { font-size: 13.5px; } aside.rail .rw-h em { font-style: normal; font-size: 12px; font-weight: 700; color: #fbbf24; }
    aside.rail .rw-t { font-size: 14.5px; line-height: 1.25; }
    aside.rail .rw-bar { display: block; height: 6px; border-radius: 3px; background: rgba(255,255,255,.12); overflow: hidden; } aside.rail .rw-bar i { display: block; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #fbbf24, #fb7185); }
    aside.rail .rw-go { margin-top: 2px; height: 36px; border: 0; border-radius: 999px; background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1c1838; font: 700 13px Inter, sans-serif; cursor: pointer; transition: transform .25s cubic-bezier(.3,1.4,.5,1); } aside.rail .rw-go:hover { transform: scale(1.04); }
    aside.rail .rw-due { flex-direction: row; align-items: center; gap: 12px; cursor: pointer; transition: transform .25s cubic-bezier(.3,1.4,.5,1); } aside.rail .rw-due:hover { transform: translateY(-2px); }
    aside.rail .rw-due > b { font: 800 26px/1 Inter, sans-serif; min-width: 30px; text-align: center; color: #5eead4; } aside.rail .rw-due span { display: flex; flex-direction: column; gap: 1px; } aside.rail .rw-due span b { font-size: 13px; }
    aside.rail .rw-due.on { border-color: rgba(251,113,133,.6); background: rgba(251,113,133,.1); animation: rwPulse 2s ease-in-out infinite; } aside.rail .rw-due.on > b { color: #fb7185; }
    @keyframes rwPulse { 50% { box-shadow: 0 0 16px rgba(251,113,133,.45); } }
    aside.rail .rw-days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 2px; text-align: center; font-size: 10px; color: rgba(255,255,255,.7); }
    aside.rail .rw-days span { display: flex; flex-direction: column; align-items: center; gap: 3px; } aside.rail .rw-days i { width: 18px; height: 18px; border-radius: 50%; background: rgba(255,255,255,.12); }
    aside.rail .rw-days .on i { background: #fbbf24; animation: rwDay 4s ease-in-out infinite; animation-delay: var(--d); } aside.rail .rw-days .now i { box-shadow: 0 0 0 2px #fbbf24; } aside.rail .rw-days .now:not(.on) i { background: transparent; } aside.rail .rw-days .fut i { background: rgba(255,255,255,.06); }
    @keyframes rwDay { 0%, 100% { opacity: .55; transform: scale(.9); } 35%, 65% { opacity: 1; transform: scale(1); } }
    aside.rail .rw-lvs { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 2px; justify-items: center; }
    aside.rail .rw-lvs i { width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid var(--c); display: grid; place-items: center; font: 700 9px Inter, sans-serif; font-style: normal; color: #fff; }
    aside.rail .rw-lvs i.past { background: var(--c); color: #1c1838; opacity: .7; }
    aside.rail .rw-lvs i.me { width: 28px; height: 28px; background: var(--c); color: #1c1838; font-size: 10px; animation: rwMe 2s ease-in-out infinite; }
    @keyframes rwMe { 0% { box-shadow: 0 0 0 0 rgba(251,191,36,.6); } 70% { box-shadow: 0 0 0 7px rgba(251,191,36,0); } }
  }
  @media (min-width: 981px) { /* Lana 12-21: profile buttons at the very bottom, coins+stars joined to the account card */
    aside.rail > .tile.me-tile { margin-top: auto !important; }
    aside.rail :is(.rl-w > [data-k], .tile.first .acc-row, .tile.first .acc-pts, .hs-rail) { backdrop-filter: blur(16px) saturate(150%) !important; -webkit-backdrop-filter: blur(16px) saturate(150%) !important; background-color: rgba(255,255,255,.10) !important; } /* Lana 12-21: blocks frosted */
    aside.rail > .tile.me-tile .cap { display: none !important; } /* Lana 12-21: just the 4 buttons */
    aside.rail .rl-w > [data-k] { position: relative; cursor: grab; touch-action: pan-y; transition: transform .25s cubic-bezier(.3,1.3,.5,1), box-shadow .25s; }
    aside.rail .rl-w > [data-k]::after { content: "⠿"; position: absolute; top: 8px; right: 10px; font-size: 14px; line-height: 1; color: rgba(255,255,255,.45); opacity: 0; transition: opacity .2s; pointer-events: none; }
    aside.rail .rl-w > [data-k]:hover::after { opacity: 1; }
    aside.rail .rl-w > .tile.dark { margin: 0 !important; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06) !important; }
    aside.rail .rl-w > .rw-drag { z-index: 5; cursor: grabbing; transition: none !important; background: rgba(46,40,80,.82) !important; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 18px 40px rgba(0,0,0,.35), 0 0 0 2px rgba(167,139,250,.6); }
    aside.rail .rl-w.rw-sorting { user-select: none; }
    aside.rail .rl-w.rw-sorting > [data-k]:not(.rw-drag) { opacity: .85; }
    aside.rail .tile.first .acc-row { border-radius: 16px 16px 0 0 !important; border-bottom-color: rgba(255,255,255,.08) !important; }
    aside.rail .tile.first .acc-pts { margin-top: 0 !important; padding: 8px !important; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.18); border-top: 0; border-radius: 0 0 16px 16px; }
    aside.rail .tile.first .acc-pts { gap: 0 !important; padding: 10px 6px !important; }
    aside.rail .tile.first .acc-pts > span { flex: 1 1 0 !important; min-width: 0 !important; box-sizing: border-box; justify-content: center; align-items: center; gap: 6px !important; background: none !important; border-radius: 0 !important; padding: 0 !important; transform: none !important; box-shadow: none !important; }
    aside.rail .tile.first .acc-pts > span + span { border-left: 1px solid rgba(255,255,255,.16); }
    aside.rail .tile.first .acc-pts i { display: inline-flex; } aside.rail .tile.first .acc-pts i svg { width: 18px; height: 18px; } aside.rail .tile.first .acc-pts i .lxw { width: 18px !important; height: 18px !important; vertical-align: middle !important; }
    aside.rail .tile.first .acc-pts b { font-size: 17px; font-weight: 700; color: #fff; }
    aside.rail .tile.first .acc-pts small { display: none !important; } /* Lana 12-21: no labels */
    aside.rail .tile.first .acc-pts b { font-size: 18px !important; }
  }
  @media (max-width: 980px) { aside.rail .rl-w { display: none !important; } }
  @media (min-width: 981px) and (prefers-reduced-motion: reduce) { aside.rail::before, aside.rail .acc-ava, aside.rail .g2-bar i, aside.rail * { animation: none !important; } }
  /* ---- desktop mirror of the 12-19 phone tidy-ups (Lana 12-19: «на компʼютері теж організовуй все паралельно з телефоном») ---- */
  @media (min-width: 721px) {
    #view .m-gtabs { display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0 18px; }
    #view .m-gtabs button { display: inline-flex; align-items: center; height: 40px; padding: 0 20px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.07); color: rgba(255,255,255,.88); font: 600 14px Inter, system-ui, sans-serif; cursor: pointer; }
    #view .m-gtabs button:hover { background: rgba(255,255,255,.13); }
    #view .m-gtabs button[aria-pressed="true"] { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1c1838; border-color: transparent; }
    #view .m-ghide { display: none !important; } #view .m-gtabs ~ h2.m-gh { display: none !important; }
    #view:has(.m-gtabs) .unit-head p.muted, #view .m-card .m-tier.free { display: none !important; }
    #view .m-card .m-tier { white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
    #view:has(.cs-hero) .unit-head .lvl-stat, #view #xv:has(.cs-list) .unit-head .lead { display: none !important; }
    #view .unit-head:has(.cs-hero) { display: block; }
    #view .cs-hero { display: flex; align-items: center; gap: 18px; max-width: 560px; margin-top: 14px; padding: 16px 22px; border-radius: 24px; background: var(--glass-bg); border: var(--glass-border); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); }
    #view .cs-hero .ch-n { font: 800 48px/1 Inter, system-ui, sans-serif; font-variant-numeric: tabular-nums; color: #fbbf24; text-shadow: 0 0 16px rgba(251,191,36,.6); min-width: 44px; text-align: center; }
    #view .cs-hero .ch-t { flex: 1; min-width: 0; } #view .cs-hero .ch-t > b { font: 700 17px Inter, sans-serif; }
    #view .cs-hero .ch-bar { height: 8px; margin: 8px 0 6px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } #view .cs-hero .ch-bar i { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg, #fbbf24, #fb7185); }
    #view .cs-hero small { font-size: 13px; opacity: .75; }
    #view #xv:has(.cs-list) { display: flex; flex-direction: column; }
    #view #xv:has(.cs-list) > .unit-head { order: 0; }
    #view #xv:has(.cs-list) > #csF { order: 1; margin: 18px 0 12px !important; }
    #view #xv:has(.cs-list) > h2.sec-h:not(.cs-new-h) { display: none !important; }
    #view #xv:has(.cs-list) > .cs-list { order: 2; }
    #view #xv:has(.cs-list) > h2.cs-new-h { order: 3; margin-top: 28px !important; } #view #xv:has(.cs-list) > .cs-new { order: 4; }
    #view .cs-list { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 !important; margin-top: 0 !important; border-radius: 24px; overflow: hidden; background: var(--glass-bg); border: var(--glass-border); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); }
    #view .cs-list .cs-card { display: grid !important; grid-template-columns: 44px minmax(0, 1fr) auto; grid-template-rows: auto auto; column-gap: 14px; row-gap: 2px; align-items: center; min-height: 0 !important; margin: 0 !important; padding: 14px 18px !important; border: 0 !important; border-top: 1px solid rgba(255,255,255,.08) !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; backdrop-filter: none !important; text-align: left; }
    #view .cs-list .cs-card:nth-child(odd) { border-right: 1px solid rgba(255,255,255,.08) !important; }
    #view .cs-list .cs-card:nth-child(-n+2) { border-top: 0 !important; }
    #view .cs-list .cs-card:hover { background: rgba(255,255,255,.06) !important; }
    #view .cs-list .cs-card .cs-emo { grid-row: 1 / 3; grid-column: 1; font-size: 28px !important; width: auto !important; height: auto !important; margin: 0 !important; text-align: center; }
    #view .cs-list .cs-card > span:not(.cs-emo) { display: none !important; }
    #view .cs-list .cs-card b { grid-column: 2; grid-row: 1; margin: 0 !important; font-size: 15.5px !important; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #view .cs-list .cs-card small { grid-column: 2; grid-row: 2; margin: 0 !important; font-size: 13px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #view .cs-list .cs-card em { grid-column: 3; grid-row: 1 / 3; margin: 0 !important; font-size: 0 !important; }
    #view .cs-list .cs-card em::after { content: "›"; font-size: 22px; opacity: .5; }
    #view .cs-list .cs-card.done em::after { content: "✓"; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: rgba(94,234,212,.2); color: #5eead4; font: 800 13px Inter, sans-serif; opacity: 1; }
    #view .cs-list .cs-card.next { background: rgba(251,191,36,.1) !important; }
    #view .cs-list .cs-card.next em::after { content: "▶"; color: #fbbf24; font-size: 16px; opacity: 1; }
    #view .cs-list .cs-card.next small::after { content: " · ти тут"; color: #fbbf24; }
    #view .hs-wrap .hs-lead { display: none !important; }
    #view .hs-kpi .k-week span { font-size: 0 !important; } #view .hs-kpi .k-week span::after { content: "за тиждень"; font-size: 13px; }
    #view .hs-tabs { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px !important; max-width: 560px; }
    #view .hs-tabs button { width: 100%; display: inline-flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap; }
    #view .hs-tabs button .lxw, #view .hs-tabs button > i { display: none !important; }
    #view .hs-tabs button small { display: inline-grid !important; place-items: center; min-width: 20px; height: 20px; margin: 0 !important; padding: 0 6px; border-radius: 10px; background: rgba(255,255,255,.16); font: 700 11.5px Inter, sans-serif !important; opacity: 1 !important; }
    #view .hs-tabs button[aria-pressed="true"] small { background: rgba(23,20,43,.22); }
    #view h2.sec-h:not(:has(button, a)) { justify-content: flex-start !important; align-items: center; }
  }
  /* ---- #me «Мій прогрес» on desktop (Lana 12-18: the page had no styles on the computer). Same glass, wide layout. ---- */
  @media (min-width: 721px) {
    #view .mp-page { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 20px; max-width: 1080px; margin: 0 auto; padding: 4px 0 40px; color: #fff; }
    #view .mp-page > * { grid-column: 1 / -1; min-width: 0; }
    #view .mp-page > .sb-card { grid-column: 1; margin: 0 !important; }
    #view .mp-page > .mp-hero { grid-column: 2; margin: 0 !important; }
    #view .mp-page .mp-title { font: 400 28px Unbounded, Montserrat, sans-serif; margin: 0 0 4px; color: #fff; }
    #view .mp-page :is(.mc, .ml, .mp-stat) { background: var(--glass-bg, rgba(24,21,46,.38)); border: var(--glass-border, 1px solid rgba(255,255,255,.18)); backdrop-filter: var(--glass-blur, blur(6px)); -webkit-backdrop-filter: var(--glass-blur, blur(6px)); color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.55); }
    #view .mp-page .mc { border-radius: 24px; padding: 20px 22px; }
    #view .mp-page .mc-h { display: flex; align-items: baseline; justify-content: space-between; margin: 14px 4px -2px; }
    #view .mp-page .mc-h b { font: 500 17px Unbounded, Montserrat, sans-serif; } #view .mp-page .mc-h button { border: 0; background: none; color: #c7d2fe; font: 600 13px Inter, sans-serif; cursor: pointer; }
    #view .mp-page .mp-hero { display: flex; align-items: center; gap: 20px; }
    #view .mp-page .mp-hero .mr { width: 104px; height: 104px; flex: none; }
    #view .mp-page .mp-hero .h-t { flex: 1; } #view .mp-page .mp-hero small { display: block; font-size: 13px; opacity: .75; }
    #view .mp-page .mp-hero b { display: block; font: 500 22px Unbounded, sans-serif; margin: 4px 0 8px; } #view .mp-page .mp-hero .h-t > :not(small):not(b) { font-size: 13px; opacity: .8; }
    #view .mp-page .mp-lv { display: flex; gap: 8px; }
    #view .mp-page .mp-lv span { flex: 1; text-align: center; padding: 11px 0; border-radius: 14px; font: 700 14px Inter, sans-serif; background: rgba(255,255,255,.07); color: rgba(255,255,255,.6); }
    #view .mp-page .mp-lv span.done { background: color-mix(in srgb, var(--c) 30%, transparent); color: #fff; }
    #view .mp-page .mp-lv span.me { background: var(--c); color: var(--i); box-shadow: 0 0 16px color-mix(in srgb, var(--c) 60%, transparent); }
    #view .mp-page .mp-bar { height: 10px; border-radius: 5px; background: rgba(255,255,255,.12); overflow: hidden; } #view .mp-page .mp-bar i { display: block; height: 100%; border-radius: 5px; background: linear-gradient(90deg,#a78bfa,#7dd3fc,#5eead4); }
    #view .mp-page .mp-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; }
    #view .mp-page .mp-stat { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 16px; border-radius: 20px; font: inherit; text-align: left; cursor: pointer; transition: transform .15s; }
    #view .mp-page .mp-stat:hover { transform: translateY(-2px); }
    #view .mp-page .mp-stat i { font-style: normal; font-size: 22px; line-height: 1; } #view .mp-page .mp-stat b { display: block; font: 400 28px Unbounded, sans-serif; margin-top: 8px; } #view .mp-page .mp-stat small { font-size: 12.5px; opacity: .75; line-height: 1.3; }
    #view .mp-page .ml { display: grid; grid-template-columns: repeat(3, 1fr); border-radius: 24px; overflow: hidden; }
    #view .mp-page .ml button { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border: 0; border-left: 1px solid rgba(255,255,255,.08); background: none; color: #fff; font: 600 15px Inter, system-ui, sans-serif; text-align: left; cursor: pointer; }
    #view .mp-page .ml button:first-child { border-left: 0; } #view .mp-page .ml button:hover { background: rgba(255,255,255,.06); }
    #view .mp-page .ml i { font-style: normal; width: 40px; height: 40px; flex: none; border-radius: 12px; display: grid; place-items: center; font-size: 20px; background: rgba(255,255,255,.08); }
    #view .mp-page .ml span { flex: 1; } #view .mp-page .ml em { font-style: normal; opacity: .5; font-size: 20px; }
  }
  @media (min-width: 721px) and (max-width: 1100px) { #view .mp-page .mp-grid { grid-template-columns: repeat(3, 1fr); } #view .mp-page > :is(.sb-card, .mp-hero) { grid-column: 1 / -1; } }
  @media ${PH} {
    body { padding: 0 0 calc(76px + env(safe-area-inset-bottom, 0px)) !important; background-color: #0e0d1a; }
    html { background: #0e0d1a; }
    .frame { padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: none !important; gap: 0 !important; min-height: 100dvh; }
    .frame::before, .frame::after { display: none !important; }
    .stage, .stage.inner { outline: none !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
    .stage.inner { min-height: 100dvh !important; margin-bottom: calc(-76px - env(safe-area-inset-bottom, 0px)) !important; padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px)) !important; }
    .stage.inner #view { padding-top: calc(16px + env(safe-area-inset-top, 0px)) !important; }
    .frame > .main > .top, header.top, .rail { display: none !important; }
    body.playing #mBar { display: none !important; }

    /* ---- bottom tab bar: icons, active pill, logo in the middle ---- */
    #mBar { display: grid; grid-template-columns: repeat(5, 1fr); align-items: center; position: fixed; z-index: 250; left: 0; right: 0; bottom: 0; height: calc(76px + env(safe-area-inset-bottom, 0px)); padding: 0 8px env(safe-area-inset-bottom, 0px); border-radius: 0;
      background: rgba(22,19,44,.9); backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%); border: 0; border-top: 1px solid rgba(255,255,255,.16); box-shadow: 0 -10px 30px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.08); }
    #mBar > button { justify-self: center; position: relative; width: 64px; height: 54px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; padding: 0; border: 0; border-radius: 18px; background: none; color: rgba(255,255,255,.6); font: 600 10.5px Inter, system-ui, sans-serif; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: background .25s, color .25s; }
    #mBar > button svg { width: 22px; height: 22px; flex: none; }
    #mBar > button span { white-space: nowrap; }
    #mBar > button[aria-current="true"] { background: linear-gradient(135deg, rgba(167,139,250,.34), rgba(94,234,212,.3)); color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
    #mBar .mb-logo { width: 64px; height: 64px; }
    #mBar .mb-logo i { width: 56px; height: 56px; border-radius: 18px; overflow: hidden; display: block; box-shadow: 0 0 0 1px rgba(255,255,255,.18), 0 6px 18px rgba(125,211,252,.35); transition: transform .25s; }
    #mBar .mb-logo i svg { width: 100%; height: 100%; display: block; }
    #mBar .mb-logo[aria-expanded="true"] i { transform: rotate(90deg) scale(.92); }

    /* ---- logo sheet: every page as an icon ---- */
    #mSheet { display: block; position: fixed; inset: 0; z-index: 240; pointer-events: none; }
    #mSheet .ms-bg { position: absolute; inset: 0; background: rgba(8,8,18,.6); opacity: 0; transition: opacity .25s; }
    #mSheet .ms-card { position: absolute; left: 12px; right: 12px; bottom: calc(88px + env(safe-area-inset-bottom, 0px)); max-height: calc(100dvh - 130px); overflow: auto; padding: 18px 14px 14px; border-radius: 28px;
      background: rgba(24,22,44,.95); border: 1px solid rgba(255,255,255,.16); box-shadow: 0 24px 60px rgba(0,0,0,.55); transform: translateY(24px) scale(.97); opacity: 0; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .2s; color: #fff; }
    #mSheet.on { pointer-events: auto; } #mSheet.on .ms-bg { opacity: 1; } #mSheet.on .ms-card { transform: none; opacity: 1; }
    .ms-h { font: 500 15px Unbounded, Montserrat, sans-serif; margin: 0 4px 12px; }
    .ms-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .ms-grid button { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 2px 10px; border-radius: 18px; border: 0; background: rgba(255,255,255,.06); color: #fff; font: 500 11px/1.2 Inter, system-ui, sans-serif; text-align: center; cursor: pointer; }
    .ms-grid button i { font-style: normal; font-size: 24px; line-height: 1; }
    .ms-grid button[aria-current="true"] { background: rgba(94,234,212,.16); box-shadow: inset 0 0 0 1px #5eead4; }

    /* ---- shared phone cards ---- */
    .mc { border-radius: 26px; padding: 16px; background: rgba(26,24,46,.88); border: 1px solid rgba(255,255,255,.1); color: #fff; box-shadow: 0 16px 36px -18px rgba(0,0,0,.7); }
    .mc-h { display: flex; align-items: baseline; justify-content: space-between; margin: 22px 4px 10px; color: #fff; }
    .mc-h b { font: 500 16px Unbounded, Montserrat, sans-serif; } .mc-h button { border: 0; background: none; color: #a5b4fc; font: 600 12.5px Inter, sans-serif; cursor: pointer; }

    /* ---- home ---- */
    .home.home2.m-app { display: block !important; padding: 0 !important; min-height: 0; }
    .home2.m-app > :not(#mHome) { display: none !important; }
    #mHome { display: block; color: #fff; }
    .mh-top { position: relative; z-index: 2; display: flex; align-items: center; gap: 10px; margin: calc(10px + env(safe-area-inset-top, 0px)) 12px 0; padding: 10px 10px 10px 10px; border-radius: 24px 24px 8px 8px; }
    .mh-glass { background: rgba(24,21,46,.7); border: 1px solid rgba(255,255,255,.16); backdrop-filter: blur(16px) saturate(150%); -webkit-backdrop-filter: blur(16px) saturate(150%); box-shadow: 0 10px 30px -12px rgba(0,0,0,.6); }
    .mh-ava { position: relative; width: 44px; height: 44px; flex: none; border-radius: 50%; display: grid; place-items: center; font: 600 17px Unbounded, sans-serif; color: #17142b; background: linear-gradient(135deg,#c4b5fd,#a5d8f5 55%,#a7ecdf); border: 2px solid rgba(255,255,255,.6); cursor: pointer; }
    .mh-ava em { position: absolute; right: -6px; bottom: -4px; padding: 1px 5px; border-radius: 8px; font: 800 9.5px/1.4 Inter, sans-serif; font-style: normal; border: 1.5px solid #17142b; }
    .mh-hi { flex: 1; min-width: 0; } .mh-hi b { display: block; font: 500 15px Unbounded, Montserrat, sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .mh-hi small { font-size: 12px; opacity: .75; }
    .mh-lv { flex: none; padding: 5px 11px; border-radius: 999px; font: 700 13px Inter, sans-serif; border: 0; cursor: pointer; }
    .mh-ic { flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; cursor: pointer; } .mh-ic svg { width: 19px; height: 19px; }
    .mh-city { height: 30vh; min-height: 200px; }
    .mh-body { position: relative; padding: 0 14px 18px; }
    .mh-body .mc-h b, .mh-body .mc-h button { text-shadow: 0 1px 8px rgba(0,0,0,.85), 0 0 2px rgba(0,0,0,.6); }
    .mh-go { display: flex; align-items: center; gap: 14px; width: 100%; padding: 18px; border: 0; border-radius: 28px; text-align: left; color: #fff; cursor: pointer;
      background: linear-gradient(135deg, #7c3aed 0%, #a855f7 45%, #ec4899 100%); box-shadow: 0 18px 40px -14px rgba(168,85,247,.7), inset 0 1px 0 rgba(255,255,255,.3); }
    .mh-go .g-ico { flex: none; width: 56px; height: 56px; border-radius: 18px; display: grid; place-items: center; font-size: 28px; background: rgba(255,255,255,.2); }
    .mh-go .g-t { flex: 1; min-width: 0; } .mh-go small { display: block; font-size: 12px; opacity: .85; } .mh-go b { display: block; font: 500 18px/1.25 Unbounded, Montserrat, sans-serif; margin: 2px 0; } .mh-go em { display: block; font-style: normal; font-size: 13px; opacity: .9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mh-go .g-btn { flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #7c3aed; font-size: 18px; }
    .mh-day { display: flex; align-items: center; gap: 16px; margin-top: 12px; }
    .mh-day .d-t { flex: 1; min-width: 0; } .mh-day .d-t b { display: block; font-size: 15px; } .mh-day .d-t small { font-size: 12.5px; opacity: .7; }
    .mh-chips { display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap; }
    .mh-chips button { padding: 6px 10px; border-radius: 999px; border: 0; background: rgba(255,255,255,.08); color: #fff; font: 600 12px Inter, sans-serif; cursor: pointer; } .mh-chips .hot { background: rgba(251,146,60,.2); color: #fdba74; }
    .mh-plan { display: flex; flex-direction: column; gap: 8px; }
    .mh-step { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 14px; border-radius: 20px; border: 1px solid rgba(255,255,255,.08); background: rgba(26,24,46,.88); color: #fff; font: inherit; text-align: left; cursor: pointer; }
    .mh-step .s-ico { flex: none; width: 40px; height: 40px; border-radius: 14px; display: grid; place-items: center; font-size: 20px; background: rgba(255,255,255,.07); }
    .mh-step .s-t { flex: 1; min-width: 0; } .mh-step b { display: block; font-size: 14.5px; font-weight: 600; } .mh-step small { display: block; font-size: 12px; opacity: .65; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mh-step .s-st { flex: none; width: 26px; height: 26px; border-radius: 50%; border: 2px solid rgba(255,255,255,.25); display: grid; place-items: center; font-size: 13px; }
    .mh-step.ok .s-st { background: #34d399; border-color: #34d399; color: #053b2a; } .mh-step.ok b { opacity: .6; text-decoration: line-through; }
    .mh-step.cur { border-color: rgba(250,204,21,.55); background: linear-gradient(135deg, rgba(250,204,21,.14), rgba(26,24,46,.9)); } .mh-step.cur .s-st { border-color: #facc15; color: #facc15; }
    .mh-step.lock > * { opacity: .5; }
    .mh-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .mh-tile { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; min-height: 108px; padding: 14px; border-radius: 24px; border: 1px solid rgba(255,255,255,.1); color: #fff; font: inherit; text-align: left; cursor: pointer; background: var(--tb, rgba(26,24,46,.88)); }
    .mh-tile i { font-style: normal; width: 44px; height: 44px; border-radius: 15px; display: grid; place-items: center; font-size: 22px; background: rgba(255,255,255,.18); }
    .mh-tile b { font-size: 14.5px; font-weight: 600; line-height: 1.2; } .mh-tile small { font-size: 11.5px; opacity: .75; margin-top: -6px; }
    .robot-host.floating { width: 112px !important; }
    /* Lana 12-21: on the phone the character is part of the page: it scrolls with the blocks (no fixed position, no dragging),
       sits in the city gap under the top bar and slides under the top bar like every other block (clip-path cuts it at the bottom edge of the top bar, so it never shows over it); the computer keeps dragging */
    .robot-host.floating { position: absolute !important; z-index: 230 !important; top: var(--m-hero-top, calc(150px + env(safe-area-inset-top, 0px))) !important; left: auto !important; right: 6vw !important; bottom: auto !important; }
    .robot-host.floating svg.robot { animation: mFloat 4.2s ease-in-out infinite; touch-action: none; }
    .robot-host.floating.dragging svg.robot { animation: none; scale: 1.06; }
    @keyframes mFloat { 0%, 100% { translate: 0 0; rotate: 0deg; } 30% { translate: 0 -7px; rotate: -2deg; } 65% { translate: 0 -3px; rotate: 1.5deg; } }

    /* ---- progress (#me) and profile (#all) ---- */
    .mp-title { font: 400 24px Unbounded, Montserrat, sans-serif; margin: 4px 4px 14px; color: #fff; }
    .mp-hero { display: flex; align-items: center; gap: 16px; }
    .mp-hero .h-t { flex: 1; } .mp-hero small { font-size: 12.5px; opacity: .7; } .mp-hero b { display: block; font: 500 20px Unbounded, sans-serif; margin: 2px 0 6px; }
    .mp-bar { height: 8px; border-radius: 4px; background: rgba(255,255,255,.1); overflow: hidden; } .mp-bar i { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg,#a78bfa,#7dd3fc,#5eead4); }
    .mp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .mp-stat { padding: 14px; border-radius: 22px; background: rgba(26,24,46,.88); border: 1px solid rgba(255,255,255,.08); color: #fff; font: inherit; text-align: left; cursor: pointer; }
    .mp-stat i { font-style: normal; font-size: 20px; } .mp-stat b { display: block; font: 400 26px Unbounded, sans-serif; margin-top: 6px; } .mp-stat small { font-size: 12px; opacity: .7; }
    .mp-lv { display: flex; justify-content: space-between; gap: 6px; }
    .mp-lv span { flex: 1; text-align: center; padding: 9px 0; border-radius: 14px; font: 700 13px Inter, sans-serif; background: rgba(255,255,255,.06); color: rgba(255,255,255,.55); }
    .mp-lv span.done { background: color-mix(in srgb, var(--c) 30%, transparent); color: #fff; } .mp-lv span.me { background: var(--c); color: var(--i); box-shadow: 0 0 16px color-mix(in srgb, var(--c) 60%, transparent); }
    .ml { display: flex; flex-direction: column; border-radius: 24px; overflow: hidden; background: rgba(26,24,46,.88); border: 1px solid rgba(255,255,255,.08); }
    .ml button { display: flex; align-items: center; gap: 14px; padding: 13px 16px; border: 0; border-top: 1px solid rgba(255,255,255,.06); background: none; color: #fff; font: 500 14.5px Inter, system-ui, sans-serif; text-align: left; cursor: pointer; }
    .ml button:first-child { border-top: 0; } .ml i { font-style: normal; width: 36px; height: 36px; border-radius: 12px; display: grid; place-items: center; font-size: 18px; background: rgba(255,255,255,.07); } .ml span { flex: 1; } .ml em { font-style: normal; opacity: .4; font-size: 18px; }
    .mpf { display: flex; align-items: center; gap: 14px; }
    .mpf .mh-ava { width: 60px; height: 60px; font-size: 24px; } .mpf b { display: block; font: 500 19px Unbounded, sans-serif; } .mpf small { font-size: 12.5px; opacity: .7; }
    .mpf-w { display: flex; gap: 8px; margin-top: 14px; } .mpf-w button { flex: 1; padding: 11px; border-radius: 16px; border: 0; background: rgba(255,255,255,.07); color: #fff; font: 600 14px Inter, sans-serif; cursor: pointer; }

    /* ---- home status row (like an energy bar) ---- */
    .mh-stats { position: relative; z-index: 2; display: flex; gap: 6px; margin: 4px 12px 0; padding: 8px; border-radius: 8px 8px 24px 24px; }
    .mh-stats button { flex: 1; display: flex; align-items: center; justify-content: center; gap: 5px; padding: 7px 4px; border-radius: 14px; border: 0; background: rgba(255,255,255,.07); color: #fff; font: 800 14px Inter, system-ui, sans-serif; cursor: pointer; }
    .mh-stats .e-mini { flex: 1.6; gap: 6px; } .mh-stats .e-mini .e-bar { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } .mh-stats .e-mini .e-bar i { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg,#c4b5fd,#a5d8f5,#a7ecdf); }
    .mh-stats .e-mini small { font: 700 11px Inter, sans-serif; opacity: .8; }
    .mh-stats button i { font-style: normal; font-size: 16px; } .mh-stats .s-fire b { color: #fb923c; } .mh-stats .s-coin b { color: #facc15; } .mh-stats .s-star b { color: #fde68a; }
    .mh-stats .s-lv { flex: none; padding: 7px 11px; }
    .mh-energy { position: relative; z-index: 2; display: flex; align-items: center; gap: 8px; margin: 8px 16px 0; padding: 7px 10px; border-radius: 14px; background: rgba(20,19,36,.62); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #fff; font: 700 12px Inter, sans-serif; cursor: pointer; width: calc(100% - 32px); }
    .mh-energy .e-bar { flex: 1; height: 12px; border-radius: 6px; background: rgba(255,255,255,.12); overflow: hidden; }
    .mh-energy .e-bar i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg,#a78bfa,#7dd3fc,#5eead4); box-shadow: 0 0 10px rgba(125,211,252,.7); transition: width .6s; }
    .mh-energy.full .e-bar i { background: linear-gradient(90deg,#34d399,#5eead4); }

    /* ---- continue card v3 ---- */
    .mh-cont { position: relative; overflow: hidden; padding: 16px; border-radius: 28px; color: #fff; background: linear-gradient(160deg, #262246, #1a182e 70%); border: 1px solid rgba(255,255,255,.12); box-shadow: 0 22px 44px -20px rgba(0,0,0,.8); }
    .mh-cont::after { content: ""; position: absolute; right: -40px; top: -50px; width: 170px; height: 170px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--lc) 22%, transparent), transparent 70%); pointer-events: none; }
    .mh-cont .c-row { position: relative; z-index: 1; display: flex; gap: 14px; align-items: center; }
    .mh-cont .c-ico { flex: none; width: 64px; height: 64px; border-radius: 22px; display: grid; place-items: center; font-size: 32px; background: color-mix(in srgb, var(--lc) 22%, rgba(255,255,255,.06)); border: 2px solid color-mix(in srgb, var(--lc) 60%, transparent); box-shadow: 0 0 18px -4px var(--lc); }
    .mh-cont .c-t { flex: 1; min-width: 0; }
    .mh-cont .c-tag { display: inline-flex; gap: 6px; align-items: center; font: 800 11px Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: var(--lc); }
    .mh-cont .c-t b { display: block; font: 500 18px/1.25 Unbounded, Montserrat, sans-serif; margin: 4px 0 2px; }
    .mh-cont .c-t small { display: block; font-size: 13px; opacity: .7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .mh-cont .c-seg { position: relative; z-index: 1; display: flex; gap: 5px; margin: 14px 0; } .mh-cont .c-seg i { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); }
    .mh-cont .c-seg i.ok { background: #34d399; } .mh-cont .c-seg i.cur { background: linear-gradient(90deg, var(--lc), rgba(255,255,255,.12)); }
    .mh-btn3d { position: relative; z-index: 1; display: block; width: 100%; padding: 15px; border: 1px solid rgba(255,255,255,.35); border-radius: 999px; background: linear-gradient(100deg,#8b5cf6,#6366f1 45%,#14b8a6); color: #fff; font: 600 16px Unbounded, Montserrat, sans-serif; cursor: pointer; box-shadow: 0 0 0 4px rgba(139,92,246,.18), 0 12px 30px -8px rgba(99,102,241,.8), inset 0 1px 0 rgba(255,255,255,.45); transition: transform .12s, box-shadow .2s; overflow: hidden; }
    .mh-btn3d::after { content: ""; position: absolute; top: 0; bottom: 0; width: 40%; left: -50%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.35), transparent); animation: mhShine 3.6s ease-in-out infinite; }
    @keyframes mhShine { 0%, 60% { left: -50%; } 100% { left: 130%; } }
    .mh-btn3d:active { transform: scale(.97); }

    /* ---- profile v3 ---- */
    .pf-hero { position: relative; overflow: hidden; display: flex; align-items: flex-end; gap: 10px; padding: 14px 16px 16px; border-radius: 28px; color: #fff; background: linear-gradient(160deg, #2b2554, #1a182e 75%); border: 1px solid rgba(255,255,255,.12); }
    .pf-hero::before { content: ""; position: absolute; left: -30px; bottom: -60px; width: 220px; height: 220px; border-radius: 50%; background: radial-gradient(circle, rgba(167,139,250,.45), transparent 70%); }
    .pf-pet { position: relative; flex: none; width: 128px; height: 150px; cursor: pointer; } .pf-pet svg.robot { width: 128px; height: 150px; position: static !important; }
    .pf-bub { position: absolute; left: 130px; right: 12px; top: 14px; z-index: 2; padding: 8px 12px; border-radius: 14px 14px 14px 4px; background: #fff; color: #1e1b3a; font: 600 12.5px/1.3 Inter, sans-serif; box-shadow: 0 6px 16px rgba(0,0,0,.3); opacity: 0; transform: translateY(6px); transition: .25s; pointer-events: none; }
    .pf-bub.on { opacity: 1; transform: none; }
    .pf-id { position: relative; flex: 1; min-width: 0; padding: 70px 0 4px; } .pf-id b { display: block; font: 500 21px Unbounded, Montserrat, sans-serif; } .pf-id small { display: block; font-size: 12.5px; opacity: .72; margin-top: 3px; }
    .pf-id .mh-lv { display: inline-block; margin-top: 8px; }
    .pf-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .pf-stats button { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 18px; border: 2px solid rgba(255,255,255,.08); background: rgba(26,24,46,.88); color: #fff; font: inherit; text-align: left; cursor: pointer; }
    .pf-stats i { font-style: normal; font-size: 22px; } .pf-stats b { display: block; font: 800 18px Inter, sans-serif; } .pf-stats small { font-size: 11.5px; opacity: .65; }
    .bd-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .bd { position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 4px 10px; border-radius: 20px; border: 2px solid rgba(255,255,255,.08); background: rgba(26,24,46,.88); color: #fff; font: 600 11.5px/1.2 Inter, sans-serif; text-align: center; cursor: pointer; }
    .bd .b-medal { position: relative; width: 58px; height: 58px; border-radius: 18px; transform: rotate(45deg); display: grid; place-items: center; font-size: 26px; background: var(--bg); box-shadow: 0 0 20px -4px var(--sh), inset 0 0 0 2px rgba(255,255,255,.35); margin: 6px 0 4px; } .bd .b-medal > span { transform: rotate(-45deg); } .bd .b-medal em { transform: rotate(-45deg); }
    .bd .b-medal em { position: absolute; right: -4px; bottom: -4px; min-width: 22px; height: 22px; padding: 0 5px; border-radius: 11px; background: #fff; color: #1e1b3a; font: 800 11px/22px Inter, sans-serif; font-style: normal; box-shadow: 0 2px 6px rgba(0,0,0,.3); }
    .bd.lock .b-medal { background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); } .bd.lock .b-medal span { filter: grayscale(1); opacity: .45; }
    .bd .b-bar { width: 80%; height: 5px; border-radius: 3px; background: rgba(255,255,255,.1); overflow: hidden; } .bd .b-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#fb923c); }
    #bdSheet { position: fixed; inset: 0; z-index: 2147483300; display: flex; align-items: flex-end; background: rgba(8,8,18,.6); }
    #bdSheet .bs { width: 100%; max-height: 86dvh; overflow: auto; padding: 22px 18px calc(22px + env(safe-area-inset-bottom, 0px)); border-radius: 30px 30px 0 0; background: #1c1a33; color: #fff; text-align: center; animation: bsUp .3s cubic-bezier(.2,.8,.2,1); }
    @keyframes bsUp { from { transform: translateY(40px); opacity: 0; } }
    #bdSheet .b-medal { width: 92px; height: 92px; margin: 14px auto 8px; border-radius: 28px; transform: rotate(45deg); display: grid; place-items: center; font-size: 44px; background: var(--bg); box-shadow: 0 0 34px -4px var(--sh), inset 0 0 0 2px rgba(255,255,255,.35); } #bdSheet .b-medal > span { transform: rotate(-45deg); }
    #bdSheet.lock .b-medal { background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); } #bdSheet.lock .b-medal span { filter: grayscale(1); opacity: .5; }
    #bdSheet h3 { font: 500 20px Unbounded, sans-serif; margin: 16px 0 4px; } #bdSheet p { margin: 0 0 14px; font-size: 14px; opacity: .8; }
    .bs-tiers { display: flex; flex-direction: column; gap: 8px; text-align: left; margin: 0 0 16px; }
    .bs-tiers div { display: flex; align-items: center; gap: 10px; padding: 7px 12px; border-radius: 16px; background: rgba(255,255,255,.05); font-size: 14px; }
    .bs-tiers div i { font-style: normal; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.1); font-size: 13px; flex: none; }
    .bs-tiers div.ok i { background: #34d399; color: #053b2a; } .bs-tiers div.next { box-shadow: inset 0 0 0 2px #facc15; } .bs-tiers span { flex: 1; } .bs-tiers small { opacity: .65; }
    .bs-prog { height: 14px; border-radius: 7px; background: rgba(255,255,255,.1); overflow: hidden; margin-bottom: 6px; } .bs-prog i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#fb923c); border-radius: 7px; }
    .bs-row { display: flex; gap: 8px; margin-top: 16px; } .bs-row button { flex: 1; }
    .bs-close { padding: 15px; border-radius: 18px; border: 0; background: rgba(255,255,255,.08); color: #fff; font: 800 15px Inter, sans-serif; cursor: pointer; }

    /* ---- quick controls (desktop top icons) ---- */
    #mQuick { position: fixed; inset: 0; z-index: 2147483300; display: flex; align-items: flex-end; background: rgba(8,8,18,.5); }
    #mQuick .q { width: 100%; padding: 18px 14px calc(18px + env(safe-area-inset-bottom, 0px)); border-radius: 28px 28px 0 0; background: rgba(28,25,52,.88); border-top: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); color: #fff; animation: bsUp .3s cubic-bezier(.2,.8,.2,1); }
    #mQuick h3 { margin: 0 4px 12px; font: 500 16px Unbounded, sans-serif; }
    #mQuick .q-g { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    #mQuick .q-g button { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 18px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06); color: #fff; font: 600 13px/1.25 Inter, sans-serif; text-align: left; cursor: pointer; }
    #mQuick .q-g button i { font-style: normal; font-size: 22px; flex: none; } #mQuick .q-g button small { display: block; font-weight: 500; font-size: 11.5px; opacity: .65; margin-top: 2px; }
    #mQuick .q-g button.on { background: rgba(167,139,250,.22); border-color: rgba(196,181,253,.55); }
    #mQuick .q-all { display: block; width: 100%; margin-top: 10px; padding: 13px; border-radius: 16px; border: 0; background: rgba(255,255,255,.1); color: #fff; font: 600 14px Inter, sans-serif; cursor: pointer; }

    /* ---- GLASS (locked by Lana 12-17): ONE look for every card, panel, sheet and the menu on the phone.
       Light frost: the city stays visible, text stays readable. Change only these three values, and only when Lana asks. ---- */
    :root { --glass-bg: rgba(24,21,46,.38); --glass-blur: blur(6px) saturate(140%); --glass-border: 1px solid rgba(255,255,255,.18);
      --grad: linear-gradient(100deg, #bcaef5, #a9cdef 55%, #a3e2d6) !important; }
    html :is(#mBar, #mSheet .ms-card, #mQuick .q, #bdSheet .bs, .mh-glass, #view > .m-head, .mc, .ml, .mp-stat, .pf-stats button, .bd, .mh-step, .mh-cont, .pf-hero, .sb-card, .mh-tile,
      .pv-card, .pv-promise, .rp-card, .sc-card, .cd-list li) {
      background-color: var(--glass-bg) !important; background-image: none !important; border: var(--glass-border) !important;
      backdrop-filter: var(--glass-blur) !important; -webkit-backdrop-filter: var(--glass-blur) !important; color: #fff !important; text-shadow: 0 1px 3px rgba(0,0,0,.55); }
    #mBar { border-width: 1px 0 0 !important; }
    /* colour only as a soft tint on the same glass */
    html .mh-tile { background-image: linear-gradient(150deg, color-mix(in srgb, var(--t1) 30%, transparent), transparent 75%) !important; }
    html .mh-tile i { background: color-mix(in srgb, var(--t1) 45%, rgba(255,255,255,.1)) !important; }
    html .mh-step.cur { border-color: rgba(250,204,21,.6) !important; background-image: linear-gradient(135deg, rgba(250,204,21,.16), transparent 70%) !important; }
    html .sb-card { background-image: linear-gradient(140deg, color-mix(in srgb, var(--sb) 22%, transparent), transparent 70%) !important; }
    html .pv-promise { background-image: linear-gradient(rgba(52,211,153,.16), rgba(52,211,153,.16)) !important; border-color: rgba(52,211,153,.45) !important; }
    .mh-btn3d { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4) !important; color: #1c1838 !important; text-shadow: none; border-color: rgba(255,255,255,.55) !important; box-shadow: 0 10px 26px -12px rgba(167,139,250,.9), inset 0 1px 0 rgba(255,255,255,.6) !important; }
    .stage-x { display: none !important; }
    .pv-card :is(p, li, h2, h3, b, strong, span, small, div), .rp-card :is(b, strong, h3, div), .sc-card :is(b, strong, h3, div), .cd-list li :is(b, strong, div, span) { color: inherit !important; }
    .pv-card small, .rp-card small, .sc-card small, .cd-list li small { color: rgba(255,255,255,.75) !important; }
    /* hub tabs: one scrollable row with soft edges, current tab centred */
    .subnav.side { -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 18px, #000 calc(100% - 18px), transparent); mask-image: linear-gradient(90deg, transparent 0, #000 18px, #000 calc(100% - 18px), transparent); }
    /* Уроки з тічером */
    .tc-kpi { display: grid !important; grid-template-columns: repeat(4, 1fr); gap: 6px !important; } .tc-kpi div { padding: 8px 4px !important; text-align: center; min-width: 0; } .tc-kpi b { font-size: 18px !important; } .tc-kpi small { display: block; font-size: 10.5px !important; line-height: 1.2; }
    .tc-chips { display: flex !important; flex-direction: column; gap: 6px !important; }
    .tc-chip { display: grid !important; grid-template-columns: minmax(0, 1fr) auto; column-gap: 10px; row-gap: 2px; align-items: center !important; width: 100%; padding: 9px 8px 9px 14px !important; border-radius: 16px !important; box-sizing: border-box; }
    .tc-chip > b { grid-column: 1; font-size: 14px; } .tc-chip > .tuk { grid-column: 1; font-size: 12.5px; } .tc-chip > small { grid-column: 1; font-size: 11px; opacity: .65; }
    .tc-chip > button { grid-column: 2; grid-row: 1 / span 3; }

    /* ---- character picker: two columns, one group at a time ---- */
    .m-gtabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 14px 0 4px; } .m-gtabs::-webkit-scrollbar { display: none; }
    .m-gtabs button { flex: none; padding: 8px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font: 500 13px Inter, sans-serif; cursor: pointer; }
    .m-gtabs button[aria-pressed="true"] { background: var(--grad, linear-gradient(135deg,#a78bfa,#5eead4)); color: #17142b; border-color: transparent; }
    .m-ghide { display: none !important; } .m-gs { display: none; } .m-gtabs ~ h2.m-gh { display: none !important; }
    /* speaking page (Lana 12-19 «організуй нормально»): no gaps, buttons in a tidy grid, input not cut, glass «Перевірити» */
    #view .hub2 .unit-head:has(+ .seg), #view .hub2 .unit-head { margin-bottom: var(--m-s3) !important; }
    #view .hub2 .unit-head .row:has(.seg) { margin-top: var(--m-s3) !important; }
    #view .hub2 .seg + .panel, #view .hub2 .seg ~ .panel { margin-top: var(--m-s3) !important; }
    #view .panel:has(#spT) [hidden] { display: none !important; }
    #view .hub2 .unit-head:has(+ .seg) .lead, #view .hub2:has(#spT) .unit-head .lead { display: none !important; }
    #view .hub2:has(#spT) .unit-head { display: none !important; } #view .hub2:has(#spT) #spMode { margin-top: 0 !important; }
    #view .panel:has(#spT) > div::before { content: "1 · Послухай речення\\A 2 · Натисни «Прочитати вголос» і скажи його\\A 3 · Зелені слова вийшли, червоні повтори"; display: block; margin: 0 0 var(--m-s3); padding: 10px 12px; border-radius: var(--m-r-row); background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); font: 600 12.5px/1.4 Inter, sans-serif; white-space: pre-wrap; color: #fde68a; }
    #view .panel:has(#spT) > div > .row:has(#spPlay) { display: grid !important; grid-template-columns: 1fr 1fr; gap: var(--m-s2); margin-top: var(--m-s4) !important; }
    #view .panel:has(#spT) > div > .row:has(#spPlay) .btn { justify-content: center; margin: 0 !important; }
    #view .panel:has(#spT) #spMic { grid-column: 1 / -1; min-height: 48px; }
    #view .panel:has(#spT) .vd-form { display: flex; gap: var(--m-s2); margin-top: var(--m-s3) !important; }
    #view .panel:has(#spT) .vd-form input { flex: 1; min-width: 0; font-size: 16px !important; }
    #view .panel:has(#spT) .vd-form .btn { flex: none; background: var(--grad) !important; color: #17142b !important; border: 0 !important; }
    #view .panel:has(#spT) :is(#spH, #spR):empty { display: none !important; }
    #view .panel:has(#spT) #spType { display: block; margin: var(--m-s3) auto 0 !important; border: 0 !important; background: none !important; text-decoration: underline; text-underline-offset: 3px; opacity: .85; }
    /* cases «Розслідування» (Lana 12-19): 2 columns, the solved count stands out, section titles start next to their icon */
    #view h2.sec-h:not(:has(button, a)) { justify-content: flex-start !important; align-items: center; }
    #view:has(.cs-list) .unit-head .lvl-stat { margin-top: var(--m-s3) !important; }
    #view:has(.cs-hero) .unit-head .lvl-stat { display: none !important; }
    #view .cs-hero { display: flex; align-items: center; gap: var(--m-s4); margin-top: var(--m-s1); padding: var(--m-s4); border-radius: var(--m-r-card); background: var(--glass-bg); border: var(--glass-border); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); }
    #view .cs-hero .ch-n { font: 800 44px/1 Inter, system-ui, sans-serif; font-variant-numeric: tabular-nums; color: #fbbf24; text-shadow: 0 0 16px rgba(251,191,36,.6); min-width: 40px; text-align: center; }
    #view .cs-hero .ch-t { flex: 1; min-width: 0; } #view .cs-hero .ch-t > b { font: 700 16px Inter, sans-serif; }
    #view .cs-hero .ch-bar { height: 8px; margin: 8px 0 6px; border-radius: 4px; background: rgba(255,255,255,.12); overflow: hidden; } #view .cs-hero .ch-bar i { display: block; height: 100%; border-radius: 4px; background: linear-gradient(90deg, #fbbf24, #fb7185); }
    #view .cs-hero small { font-size: 12.5px; opacity: .75; }
    #view:has(.cs-list) .unit-head .lvl-stat > div { display: inline-flex; align-items: center; gap: var(--m-s3); padding: 10px 18px; border-radius: var(--m-r-pill); background: var(--glass-bg); border: 1px solid rgba(251,191,36,.6); box-shadow: 0 0 18px -4px rgba(251,191,36,.55); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); }
    #view:has(.cs-list) .unit-head .lvl-stat > div { flex-direction: row-reverse; justify-content: flex-end; } /* number first, then the word */
    #view:has(.cs-list) .unit-head .lvl-stat .lbl { margin: 0 !important; color: #fde68a !important; opacity: 1 !important; }
    #view:has(.cs-list) .unit-head .lvl-stat .num { font-family: Inter, system-ui, sans-serif !important; font-weight: 800 !important; font-variant-numeric: tabular-nums; font-size: 30px !important; line-height: 1 !important; color: #fbbf24 !important; text-shadow: 0 0 14px rgba(251,191,36,.6); }
    /* Lana 12-19 picked layout «Б · список як у месенджері»: count, level chips, ONE glass list of rows, AI case at the bottom */
    #view #xv:has(.cs-list) { display: flex; flex-direction: column; }
    #view #xv:has(.cs-list) > .unit-head { order: 0; } #view #xv:has(.cs-list) .unit-head .lead { display: none !important; }
    #view #xv:has(.cs-list) > #csF { order: 1; margin: var(--m-s3) 0 !important; flex-wrap: nowrap !important; overflow-x: auto; scrollbar-width: none; }
    #view #xv:has(.cs-list) > #csF button { flex: none; }
    #view #xv:has(.cs-list) > h2.sec-h:not(.cs-new-h) { display: none !important; }
    #view #xv:has(.cs-list) > .cs-list { order: 2; }
    #view #xv:has(.cs-list) > h2.cs-new-h { order: 3; margin-top: var(--m-s5) !important; } #view #xv:has(.cs-list) > .cs-new { order: 4; padding-bottom: 8px; margin-bottom: 110px; }
    #view .cs-list { display: flex !important; flex-direction: column; gap: 0 !important; border-radius: var(--m-r-card); overflow: hidden; background: var(--glass-bg); border: var(--glass-border); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); }
    #view .cs-list .cs-card { display: grid !important; grid-template-columns: 40px minmax(0, 1fr) auto; grid-template-rows: auto auto; column-gap: 12px; row-gap: 1px; align-items: center; margin: 0 !important; padding: 12px 14px !important; border: 0 !important; border-top: 1px solid rgba(255,255,255,.08) !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; backdrop-filter: none !important; }
    #view .cs-list .cs-card:first-child { border-top: 0 !important; }
    #view .cs-list .cs-card .cs-emo { grid-row: 1 / 3; grid-column: 1; font-size: 26px !important; width: auto !important; height: auto !important; text-align: center; }
    #view .cs-list .cs-card > span:not(.cs-emo) { display: none !important; }
    #view .cs-list .cs-card b { grid-column: 2; grid-row: 1; font-size: 15px !important; line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #view .cs-list .cs-card small { grid-column: 2; grid-row: 2; font-size: 12.5px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #view .cs-list .cs-card em { grid-column: 3; grid-row: 1 / 3; margin: 0 !important; font-size: 0 !important; }
    #view .cs-list .cs-card em::after { content: "›"; font-size: 22px; opacity: .5; }
    #view .cs-list .cs-card.done em::after { content: "✓"; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: rgba(94,234,212,.2); color: #5eead4; font: 800 13px Inter, sans-serif; opacity: 1; }
    #view .cs-list .cs-card.next { background: rgba(251,191,36,.1) !important; }
    #view .cs-list .cs-card.next em::after { content: "▶"; color: #fbbf24; font-size: 16px; opacity: 1; }
    #view .cs-list .cs-card.next small::after { content: " · ти тут"; color: #fbbf24; }
    /* «Моя історія» (Lana 12-19 «організуй нормально»): no long intro, even stat tiles, tabs on one line, chips in one scrolling row, room above the bottom bar */
    #view .hs-wrap { padding-bottom: 120px; }
    #view .hs-wrap .hs-lead { display: none !important; }
    #view .hs-kpi { display: grid !important; grid-template-columns: repeat(3, 1fr); gap: var(--m-s2) !important; }
    #view .hs-kpi button { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; min-height: 76px; padding: 12px !important; }
    #view .hs-kpi button span { font-size: 12.5px !important; white-space: nowrap; }
    #view .hs-kpi .k-week span { font-size: 0 !important; } #view .hs-kpi .k-week span::after { content: "за тиждень"; font-size: 12.5px; }
    #view .hs-tabs button { white-space: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding-left: 6px !important; padding-right: 6px !important; font-size: 13px !important; min-width: 0; }
    #view .hs-tabs { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px !important; }
    #view .hs-tabs button { width: 100%; } #view .hs-tabs button .lxw, #view .hs-tabs button > i { display: none !important; }
    #view .hs-tabs button small { display: inline-grid !important; place-items: center; min-width: 18px; height: 18px; margin: 0 !important; padding: 0 5px; border-radius: 9px; background: rgba(255,255,255,.16); font: 700 11px Inter, sans-serif !important; opacity: 1 !important; }
    #view .hs-tabs button[aria-pressed="true"] small { background: rgba(23,20,43,.22); }
    #view .hs-chips { display: flex !important; flex-wrap: nowrap !important; overflow-x: auto; scrollbar-width: none; margin-left: calc(-1 * var(--m-gut)); margin-right: calc(-1 * var(--m-gut)); padding: 0 var(--m-gut); }
    #view .hs-chips::-webkit-scrollbar { display: none; } #view .hs-chips button { flex: none; white-space: nowrap; }
    /* character picker (Lana 12-19 «дублі»): one row of pills only (the page's own group chips), no intro text, no «безкоштовно» badge inside the free group */
    #view:has(.m-gtabs) > .m-head > nav.m-gnav { display: none !important; }
    #view:has(.m-gtabs) > .m-head.m-head2 { height: var(--m-head-h); flex-wrap: nowrap; padding: 0 var(--m-s2); }
    #view:has(.m-gtabs) > .m-head.m-head2 > :is(.mk, h1, .mh-ic) { margin: 0; }
    #view:has(.m-gtabs) .unit-head p.muted, #view .m-card .m-tier.free { display: none !important; }
    #view .m-card .m-tier { white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis; font-size: 12px !important; padding: 3px 10px !important; }
    #view .m-gtabs { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--m-s2); overflow: visible !important; }
    #view .m-gtabs button { min-width: 0; padding-left: 6px !important; padding-right: 6px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; justify-content: center; }
    .m-grid { grid-template-columns: 1fr 1fr !important; gap: 8px !important; margin-top: 8px !important; }
    .m-card { padding: 10px 6px !important; border-radius: 18px !important; contain-intrinsic-size: auto 240px !important; }
    .m-card .m-pic { width: 100px; height: 112px; } .m-card .m-pic svg, .m-card .m-old svg { width: 96px; }
    .m-card > .muted, .m-card .m-perk { display: none !important; }
    .m-card b { font-size: 14px; } .m-card .m-n { width: 22px; height: 22px; font-size: 11px; border-radius: 8px; left: 8px; top: 8px; }
    .m-card .m-pick { padding: 5px 10px; font-size: 12px; } .m-card .m-say { font-size: 11.5px; }

    /* ---- city game: one thing at a time ---- */
    #gHud .g-hint { display: none !important; }
    #gHud .g-tools { padding: 4px !important; gap: 4px !important; }
    #gHud .g-tools button:not(.g-exit) { width: 36px !important; height: 36px !important; min-width: 0 !important; font-size: 16px !important; } #gHud .g-tools .g-exit { height: 36px !important; padding: 0 12px !important; }
    #gHud .g-stats { padding: 6px 12px 6px 6px !important; transform: scale(.86); transform-origin: left top; }
    #gHud .g-stage { top: 110px !important; bottom: auto !important; left: 8px !important; right: auto !important; width: auto !important; max-width: 80vw; padding: 7px 12px !important; border-radius: 14px !important; }
    #gHud .g-stage .gs-t { font-size: 12px !important; line-height: 1.3; } #gHud .g-stage .gs-bar { height: 4px !important; margin-top: 4px !important; } #gHud .g-stage .gs-more { display: none !important; }

    /* ==== LAILISH UI KIT (phone, 12-17): one set of tokens + shared components for every page.
       Tokens: spacing 4/8/12/16/24/32, gutter 16, radii card 24 / tile 20 / row 14 / pill, type title 18 · section 16 · body 14.5 · small 12.5.
       Components: .m-head page header (logo + title, same block as the home header), .mc glass card, .mc-h section title,
       .ml list rows, .mh-tile tile, .mh-btn3d main button, #mBar bottom bar. Glass colours stay the locked GLASS vars above. ==== */
    :root { --m-s1: 4px; --m-s2: 8px; --m-s3: 12px; --m-s4: 16px; --m-s5: 24px; --m-s6: 32px; --m-gut: 16px;
      --m-sat: env(safe-area-inset-top, 0px); --m-sab: env(safe-area-inset-bottom, 0px); --m-top: calc(var(--m-sat) + 12px);
      --m-r-card: 24px; --m-r-tile: 20px; --m-r-row: 14px; --m-r-ico: 12px; --m-r-pill: 999px;
      --m-head-h: 60px; --m-mark: 40px;
      --m-f-head: 500 16px/1.25 Unbounded, Montserrat, sans-serif; --m-f-sec: 500 16px/1.25 Unbounded, Montserrat, sans-serif;
      --m-fs-body: 14.5px; --m-fs-small: 12.5px; }
    /* page header: logo mark + title on one centre line, same size and place on every page */
    .stage.inner #view.m-has-head { padding-top: 0 !important; }
    #view > .m-head { display: flex; align-items: center; gap: var(--m-s3); height: var(--m-head-h); box-sizing: border-box; margin: var(--m-top) 0 var(--m-s4); padding: 0 var(--m-s2) 0 var(--m-s2); border-radius: var(--m-r-card); color: #fff; }
    .m-head .mk, .mh-top .mh-ava { flex: none; width: var(--m-mark); height: var(--m-mark); }
    .m-head .mk { display: block; padding: 0; border: 0; background: none; border-radius: var(--m-r-ico); overflow: hidden; cursor: pointer; box-shadow: 0 0 0 1px rgba(255,255,255,.16); }
    .m-head .mk svg { display: block; width: 100%; height: 100%; }
    .m-head h1 { flex: 1; min-width: 0; margin: 0; font: var(--m-f-head); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: 0; }
    .m-head .mh-ic, .mh-top .mh-ic { width: var(--m-mark); height: var(--m-mark); }
    .m-h-src, #view .unit-head .badge, #view .mp-title { display: none !important; }
    /* unit tabs: all 8 visible as a tidy 4-column grid, nothing cut off at the edge (audit 12-17) */
    #view .tabs[role=tablist] { display: grid !important; grid-template-columns: repeat(auto-fit, minmax(74px, 1fr)); width: auto !important; max-width: none; border-radius: var(--m-r-tile, 20px) !important; gap: 4px; overflow: visible; }
    #view .tabs[role=tablist] button { padding: 9px 4px; text-align: center; min-height: 36px; }
    /* home header uses the same block */
    .mh-top { height: var(--m-head-h); box-sizing: border-box; margin: var(--m-top) var(--m-gut) 0 !important; padding: 0 var(--m-s2) !important; gap: var(--m-s3) !important; }
    .mh-top .mh-ava { font-size: 16px; } .mh-hi b { font: var(--m-f-head) !important; } .mh-hi small { display: block; font-size: var(--m-fs-small) !important; line-height: 1.3; }
    .mh-stats { margin: var(--m-s1) var(--m-gut) 0 !important; }
    .mh-body { padding: 0 var(--m-gut) var(--m-s4) !important; }
    .mh-body > :first-child { margin-top: 0; }
    /* page intro under the header */
    #view .unit-head { display: block !important; margin: 0 0 var(--m-s4) !important; }
    #view .unit-head > div { width: 100%; }
    #view .unit-head :is(p.muted, p.lead, .lead) { margin: 0 !important; font-size: 14px !important; line-height: 1.45; opacity: .82; max-width: none !important; }
    #view .unit-head > div > :is(p, .lead):first-child, #view .unit-head .m-h-src + :is(p, .lead) { margin-top: 0 !important; }
    /* section titles: one style, flush with the cards' left edge */
    #view :is(.mc-h, .sec-h, .sh-h, h2.m-sec) { display: flex; align-items: baseline; justify-content: space-between; gap: var(--m-s2); margin: var(--m-s5) 0 var(--m-s3) !important; padding: 0 !important; font: var(--m-f-sec) !important; color: #fff; }
    #view .mc-h b { font: var(--m-f-sec) !important; }
    #view .mc-h button { font: 600 var(--m-fs-small) Inter, sans-serif !important; padding: 0 !important; }
    /* cards */
    #view :is(.mc, .ex, .ac-card, .tc-rev, .sb-card, .pf-hero, .mh-cont, .pv-card, .rp-card, .sc-card) { border-radius: var(--m-r-card) !important; padding: var(--m-s4) !important; }
    #view :is(.mc, .ex, .ac-card, .tc-rev, .pv-card, .rp-card, .sc-card) + :is(.mc, .ex, .ac-card, .tc-rev, .pv-card, .rp-card, .sc-card) { margin-top: var(--m-s3) !important; }
    #view .ac-card { margin-bottom: 0 !important; } #view .st-wrap { display: flex; flex-direction: column; gap: var(--m-s3); }
    #view .ac-card h3 { font: var(--m-f-sec) !important; margin: 0 0 var(--m-s2) !important; }
    /* tiles and stat buttons */
    #view :is(.mh-tile, .mp-stat, .pf-stats button, .bd, .tc-card, .ms-grid button) { border-radius: var(--m-r-tile) !important; }
    #view :is(.mh-tiles, .mp-grid, .pf-stats, .bd-grid, .tc-grid) { gap: var(--m-s3) !important; }
    #view :is(.mh-tile, .mp-stat) { padding: 14px !important; }
    #view .mh-plan { gap: var(--m-s2) !important; } #view .mh-step { border-radius: var(--m-r-tile) !important; padding: var(--m-s3) 14px !important; }
    /* list rows */
    #view .ml { border-radius: var(--m-r-card) !important; } #view .ml button { padding: var(--m-s3) var(--m-s4) !important; min-height: 56px; }
    #view .ml i, #view .mh-step .s-ico { border-radius: var(--m-r-ico) !important; }
    /* hub tabs row sits right under the header */
    #view .hub2 { padding: 0 !important; } #view .hub2 > nav.subnav.side { margin: 0 0 var(--m-s4) !important; width: 100% !important; box-sizing: border-box; }
    #view .hub2 > :not(nav) > :first-child, #view .hub2 > :not(nav) > :first-child > :first-child { margin-top: 0 !important; }
    /* main button */
    #view .mh-btn3d { border-radius: var(--m-r-pill) !important; }
    /* first visit: name card + phone tour buttons */
    #mName { position: fixed; inset: 0; z-index: 2147483300; display: grid; place-items: center; padding: 16px; background: rgba(8,8,18,.72); }
    #mName .mn-card { width: 100%; max-width: 380px; box-sizing: border-box; padding: 22px 18px 18px; border-radius: 28px; background: rgba(28,25,52,.92); border: 1px solid rgba(255,255,255,.18); color: #fff; text-align: center; }
    #mName .mn-logo { width: 56px; height: 56px; margin: 0 auto 10px; border-radius: 16px; overflow: hidden; } #mName .mn-logo svg { width: 100%; height: 100%; display: block; }
    #mName h3 { margin: 0 0 14px; font: 500 18px Unbounded, Montserrat, sans-serif; } #mName p { margin: 16px 0 8px; font-size: 14px; opacity: .8; }
    #mName input { width: 100%; box-sizing: border-box; height: 50px; padding: 0 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; font: 500 17px Inter, sans-serif; text-align: center; }
    #mName .mn-g { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 18px; }
    #mName .mn-g button, .m-tb { height: 44px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: #fff; font: 600 14px Inter, sans-serif; cursor: pointer; }
    #mName .mn-g button[aria-pressed="true"], .m-tb.on { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1c1838; border-color: transparent; }
    .m-trow { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    /* section pages (Вчитися, Практика, Я): group title + one glass list, each row with a one-line hint */
    #view .m-lead { margin: 0 0 var(--m-s2); font-size: 14px; line-height: 1.45; opacity: .82; }
    #view .ml.m-sec button span { display: flex; flex-direction: column; gap: 2px; font-weight: 600; }
    #view .ml.m-sec button small { font: 500 12.5px/1.3 Inter, system-ui, sans-serif; opacity: .68; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    /* logo sheet: search + grouped tiles */
    #mSheet .ms-h { display: flex; justify-content: space-between; align-items: center; }
    #mSheet .ms-h button { border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; border-radius: 999px; padding: 7px 12px; font: 600 12.5px Inter, sans-serif; }
    #mSheet .ms-q { width: 100%; box-sizing: border-box; height: 44px; margin: 0 0 6px; padding: 0 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.07); color: #fff; font: 500 16px Inter, sans-serif; }
    #mSheet .ms-sec h4 { margin: 14px 4px 8px; font: 600 12px Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; opacity: .6; }
    #mSheet [hidden] { display: none !important; }
    /* «Моя серія» on #me: Li centred on top, text centred under it (Lana 12-17 06:03) */
    #view .sb-card { flex-direction: column !important; align-items: center !important; text-align: center; gap: var(--m-s2) !important; margin-top: 68px !important; padding-top: 0 !important; }
    #view .sb-card .sb-pet { width: 150px !important; height: 158px !important; margin: -60px auto 0 !important; }
    #view .sb-card .sb-pet > * { margin: 0 auto; }
    #view .sb-card .sb-t { width: 100%; display: flex; flex-direction: column; align-items: center; }
    #view .sb-card .sb-t p { max-width: 30ch; } #view .sb-card .sb-miles { width: 100%; }
    #mHome :is(.c-ico, .s-ico) .lxw svg { width: 60%; height: 60%; } #mHome .c-ico .lxw, #mHome .s-ico .lxw { display: grid; place-items: center; width: 100%; height: 100%; }
    /* home: plan and sections each in ONE glass block (Lana 12-17 04:50) */
    #view .mh-box { margin-top: var(--m-s4); padding: var(--m-s4) var(--m-s3) var(--m-s3) !important; }
    #view .mh-box > .mc-h { margin: 0 var(--m-s1) var(--m-s3) !important; }
    html #mHome .mh-box .mh-step { background-color: rgba(255,255,255,.06) !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border: 1px solid rgba(255,255,255,.08) !important; }
    html #mHome .mh-box .mh-step.cur { border-color: rgba(250,204,21,.6) !important; }
    html #mHome .mh-box .mh-tile { background-color: rgba(255,255,255,.06) !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; border: 1px solid rgba(255,255,255,.1) !important; }
    /* section tiles: bright colour behind the white icon */
    html #mHome .mh-tile i { background: linear-gradient(135deg, var(--t1), var(--t2)) !important; color: #fff; box-shadow: 0 6px 16px -6px var(--t1), inset 0 1px 0 rgba(255,255,255,.4); }
    /* the city dims softly while the home page scrolls (the top stays bright) */
    #mDim { position: fixed; inset: 0; z-index: 0; pointer-events: none; background: rgb(10,9,24); opacity: 0; transition: opacity .12s linear; }
    /* section menu (hub tabs): second row of the page header, one tidy scrolling row */
    #view > .m-head.m-head2 { height: auto; flex-wrap: wrap; row-gap: 0; padding: 0 var(--m-s2) var(--m-s2); }
    .m-head2 > .mk, .m-head2 > h1, .m-head2 > .mh-ic { margin: 10px 0; }
    .m-head > nav.subnav.side { flex: 0 0 100%; display: flex !important; flex-wrap: nowrap !important; gap: 6px !important; width: 100% !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; background: none !important; box-shadow: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
      overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; scroll-padding: 0 24px; -webkit-mask-image: none; mask-image: none; }
    .m-head > nav.subnav.side::-webkit-scrollbar { display: none; } #view .hub2 > nav.subnav.side { display: none !important; } .m-head > nav[hidden], .m-head > nav button[hidden] { display: none !important; }
    .m-head > nav.subnav.side.f-r { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent); }
    .m-head > nav.subnav.side.f-l { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px); mask-image: linear-gradient(90deg, transparent, #000 28px); }
    .m-head > nav.subnav.side.f-l.f-r { -webkit-mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, transparent, #000 28px, #000 calc(100% - 28px), transparent); }
    .m-head > nav.subnav.side button, #view .m-gtabs button, #view .bk-tabs button { flex: none; display: inline-flex; align-items: center; gap: 6px; height: 36px; margin: 0 !important; padding: 0 14px !important; border-radius: var(--m-r-pill) !important; border: 1px solid rgba(255,255,255,.14) !important; background: rgba(255,255,255,.07) !important; color: rgba(255,255,255,.86) !important; font: 600 13px Inter, system-ui, sans-serif !important; white-space: nowrap; scroll-snap-align: start; box-shadow: none !important; }
    .m-head > nav.subnav.side button[aria-current="true"], #view .m-gtabs button[aria-pressed="true"], #view .bk-tabs button[aria-pressed="true"] { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4) !important; color: #1c1838 !important; border-color: transparent !important; text-shadow: none; }
    .m-head > nav.subnav.side button .lxw svg { width: 16px; height: 16px; }
    #view .m-gtabs { margin: 0 0 var(--m-s4) !important; gap: 6px !important; }
    #view .bk-tabs { display: flex !important; flex-wrap: nowrap !important; gap: 6px !important; overflow-x: auto; scrollbar-width: none; margin: var(--m-s4) 0 !important; padding: 0 !important; background: none !important; border: 0 !important; } #view .bk-tabs::-webkit-scrollbar { display: none; }
  }`;
  document.head.appendChild(css);

  /* ---------- pages: all of them, for the logo sheet and the profile screen ---------- */
  const PAGES = [
    ["home", "🏠", "Головна"], ["play", "🎮", "Грати в місті"], ["teacher", "👩‍🏫", "Уроки з тічером"], ["levels", "📘", "Уроки A1–C2"],
    ["today", "📅", "Мій день"], ["review", "🔁", "Повторення"], ["phrases", "🧩", "Фрази"], ["bank", "📚", "Банк слів"],
    ["chat", "💬", "Практика"], ["hear", "🎧", "Слухати"], ["me", "📊", "Мій прогрес"], ["history", "🕘", "Моя історія"],
    ["mascot", "👤", "Персонаж"], ["shop", "🪙", "Монети й зірки"], ["all", "👤", "Профіль"], ["settings", "⚙️", "Налаштування"]
  ];

  /* ---------- 4 sections (Lana 12-17 22:08 approved the scheme): every page has ONE place.
     Головна · Вчитися · Практика · Я; «Грати» = home card + a group inside Практика. ---------- */
  const owner = () => { try { if (localStorage.getItem("lana-owner") === "1") return true;
      const s = S(), yes = (((s.teacher || {}).list) || []).length > 0 || /^лан/i.test((s.profile || {}).name || "") || Object.keys(s.days || {}).length >= 3;
      if (yes) localStorage.setItem("lana-owner", "1"); return yes; } catch (e) { return false; } };
  const SECTIONS = {
    learn: { t: "Вчитися", lead: "Уроки, слова й граматика: усе, що треба вивчити, по порядку.", groups: [
      ["Сьогодні", [["today", "📅", "Мій день", "граматика й слова дня"], ["review", "🔁", "Повторення", "пригадай слова, які вже бачила"]]],
      ["Уроки", [["levels", "📘", "Уроки A1–C2", "теми по рівнях, будинок за будинком"], ["teacher", "👩‍🏫", "Уроки з тічером", "наші теми й слова з уроків", 1], ["homework", "📎", "Домашка з вчителем", "завдання від вчительки", 1], ["placement", "🧭", "Тест рівня", "дізнайся свій рівень"]]],
      ["Слова й фрази", [["phrases", "🧩", "Фрази цілком", "жива розмовна англійська й сленг"], ["bank", "📚", "Банк слів", "10 000 слів за темами й рівнями"], ["notebook", "✍️", "Мій зошит", "твої записи й слова"], ["words", "✏️", "Мої слова", "слова, які ти додала"], ["verbs", "🔤", "Неправильні дієслова", "три форми найчастіших дієслів"]]],
      ["Граматика", [["gramrev", "🧠", "Повторення граматики", "теми, які пора повторити"], ["notes", "📖", "Словник з дошки", "усе з нашої дошки Miro", 1], ["recent", "🕘", "Останні уроки", "слова з останніх уроків", 1]]]] },
    practice: { t: "Практика", lead: "Говори, слухай, читай і грай: тут вивчене стає живою мовою.", groups: [
      ["Говорити", [["roleplay", "🗣️", "Розмова з героєм", "рольова гра голосом"], ["chat", "💬", "Чат з AI", "пиши англійською, як у месенджері"], ["speak", "🎙️", "Вимова", "повторюй і перевір себе"]]],
      ["Слухати", [["scenes", "🎬", "Сцени", "мультики з живими героями"], ["listen", "🎧", "Діалоги", "слухай і відповідай"], ["films", "🎤", "Фрази з кіно", "як кажуть у фільмах"], ["songs", "🎵", "Пісні", "англійська в музиці"], ["reading~listen", "🎧", "Тексти на слух", "послухай текст і перевір себе"]]],
      ["Читати", [["library", "📚", "Бібліотека", "справжні книжки"], ["reading", "📖", "Книжки й тексти", "історії, казки й короткі тексти"], ["reading~games", "🎮", "Світи ігор", "історії з ігрових світів"]]],
      ["Грати", [["play", "🎲", "Грати в місті", "райони A1–C2, завдання в будинках"], ["cases", "🕵️", "Розслідування", "детективні справи англійською"], ["fun", "💡", "Комедія", "жарти й смішні діалоги"], ["games", "🎲", "Ігри", "швидкі ігри зі словами"]]]] },
    all: { t: "Я", groups: [
      ["Мій шлях", [["me", "📊", "Мій прогрес", "серія, мета дня, рівень"], ["history", "🕘", "Моя історія", "що пройдено і що не доробила"], ["analysis", "🔍", "Аналіз знань", "сильні й слабкі місця"], ["cando", "🎓", "Я вмію", "що вже вмієш англійською"]]],
      ["Мій світ", [["mascot", "👤", "Персонаж", "обери, хто з тобою говорить"], ["shop", "🪙", "Монети й зірки", "що можна отримати"]]],
      ["Налаштування й допомога", [["account", "👤", "Акаунт", "ім'я, мета, прогрес"], ["settings", "⚙️", "Налаштування", "звук, місто, рівень"], ["help", "📖", "Довідка", "відповіді на питання"], ["start", "❓", "Як почати", "коротко про Lailish"]]]] }
  };
  const rowsOf = sec => SECTIONS[sec].groups.map(([g, rows]) => [g, rows.filter(r => !r[4] || owner())]).filter(([, rows]) => rows.length);
  const GROUP_OF = {}, SEC_OF = {};
  for (const [sec, s] of Object.entries(SECTIONS)) for (const [g, rows] of s.groups) for (const r of rows) { GROUP_OF[r[0]] = sec + "/" + g; SEC_OF[r[0]] = sec; }
  Object.assign(SEC_OF, { level: "learn", unit: "learn", leveltest: "learn", cards: "learn", weak: "learn", daily: "learn", hear: "practice", courses: "learn", privacy: "all", all: "all", wordhub: "learn", learn: "learn", practice: "practice" });
  Object.assign(GROUP_OF, { daily: "learn/Сьогодні", hear: "practice/Слухати", "phrases~train": "learn/Слова й фрази" });
  const routeKey = () => { const r = A.route ? A.route() : {}; const v = r.view || "home", a = (r.arg || "").split("~")[0]; return a && GROUP_OF[v + "~" + a] ? v + "~" + a : v; };
  const secOf = k => { const v = k.split("~")[0]; if (k === "home") return "home"; if (SEC_OF[k]) return SEC_OF[k]; if (SEC_OF[v]) return SEC_OF[v]; if (A.C && A.C.levels.some(l => l.id === v)) return "learn"; return null; };
  const secRows = (sec, wide) => rowsOf(sec).map(([g, rows]) => `<div class="mc-h"><b>${esc(g)}</b></div><div class="ml m-sec">${rows.map(([go, e, tt, hint]) => `<button data-go="${go}"><i>${e}</i><span>${esc(tt)}<small>${esc(hint)}</small></span><em>›</em></button>`).join("")}</div>`).join("");
  A.NAV = { SECTIONS, rowsOf, GROUP_OF, SEC_OF, secOf, routeKey }; // shared with desktop.js (desktop uses the same 4 sections)
  for (const sec of ["learn", "practice"]) A.EXTRA[sec] = host => { host.innerHTML = `<h1 class="page-h">${SECTIONS[sec].t}</h1><p class="m-lead">${esc(SECTIONS[sec].lead)}</p>${secRows(sec)}`; };

  /* Lana 12-21: phone Home hero = part of the page, placed in the city gap between the top bar and the first block
     (page coordinates, so it scrolls with the blocks); smaller when the gap is small, never over «Головне» */
  const heroFit = () => {
    if (innerWidth > 720) return; const hs = document.querySelectorAll("#robotHost"); for (let i = 0; i < hs.length - 1; i++) hs[i].remove(); // a fresh Home render makes a new hero: keep the newest
    const h = hs[hs.length - 1]; if (!h || !h.classList.contains("floating")) return;
    /* Lana 12-26 «персонаж не має скакати … повністю має бути зафіксований, забери з нього функції передвигання»: on the phone the hero is
       an ordinary element of the Home page, like the buttons. It is MOVED INTO its own slot in the page flow (before the first block), so the
       browser lays it out like any block: no measured top, no scroll/resize/timer positioning, no clip, no bobbing. Desktop keeps the old panel hero. */
    const first = document.querySelector("#mHome .mh-heroslot") || document.querySelector("#mHome .mc, #mHome .mh-box"); if (!first) return;
    let slot = document.querySelector("#mHome .mh-heroslot");
    if (!slot) { slot = document.createElement("div"); slot.className = "mh-heroslot"; first.before(slot); }
    if (h.parentElement !== slot) { slot.appendChild(h); h.style.removeProperty("--m-hero-top"); h.style.removeProperty("width"); h.style.clipPath = ""; }
  };
  { const st = document.createElement("style"); st.textContent = `span.lxw.lxw { display: inline-flex !important; align-items: center !important; justify-content: center !important; } .ml button > i, .ml button > em { flex: none !important; } .ml button > span { min-width: 0; }
    @media (max-width: 720px) { body > #robotHost.robot-host.floating { visibility: hidden !important; } }
    #mHome .mh-heroslot { display: flex; justify-content: flex-end; flex: none; margin: 0 0 16px !important; padding: 0 4px 38px; }
    #mHome .mh-heroslot > #robotHost.robot-host.floating { position: relative !important; inset: auto !important; top: auto !important; right: auto !important; left: auto !important; bottom: auto !important;
      z-index: 1 !important; width: 96px !important; margin: 0 !important; transform: none !important; translate: none !important; rotate: none !important; scale: none !important; animation: none !important; transition: none !important; clip-path: none !important; }
    #mHome .mh-heroslot > #robotHost svg.robot, #mHome .mh-heroslot > #robotHost .h3photo, #mHome .mh-heroslot > #robotHost .h3photo img, #mHome .mh-heroslot > #robotHost > * { animation: none !important; translate: none !important; rotate: none !important; scale: none !important; transition: none !important; }`; document.head.appendChild(st); }
  // the top bar lives in #frame (z-index 1) and the hero in body, so z-index alone can't put it under the bar: cut the hero where the bar is
  const heroClip = () => {
    const h = document.getElementById("robotHost"); if (!h || h.closest(".mh-heroslot")) return;
    if (innerWidth > 720 || !h.classList.contains("floating")) { if (h.style.clipPath) h.style.clipPath = ""; return; }
    const hd = document.querySelector("#mHome .mh-top"); if (!hd) return;
    const cut = Math.max(0, Math.ceil(hd.getBoundingClientRect().bottom - h.getBoundingClientRect().top));
    const v = cut ? `inset(${cut}px -60px -80px -60px)` : ""; if (h.style.clipPath !== v) h.style.clipPath = v;
  };
  let hcRaf = 0; addEventListener("scroll", () => { if (!hcRaf) hcRaf = requestAnimationFrame(() => { hcRaf = 0; heroClip(); }); }, { passive: true });
  setInterval(() => { heroFit(); heroClip(); }, 700); addEventListener("resize", () => { heroFit(); heroClip(); });

  /* ---------- bottom bar ---------- */
  const bar = document.createElement("nav"); bar.id = "mBar"; bar.setAttribute("aria-label", "Меню");
  bar.innerHTML = `<button data-m="home">${I(IC.home)}<span>Головна</span></button><button data-m="learn">${I(IC.levels)}<span>Вчитися</span></button>
    <button class="mb-logo" data-m="menu" aria-expanded="false" aria-label="Lailish: усі сторінки"><i>${LOGO2}</i></button>
    <button data-m="practice">${I(IC.practice)}<span>Практика</span></button><button data-m="all">${I(IC.all)}<span>Я</span></button>`;
  const sheet = document.createElement("div"); sheet.id = "mSheet"; sheet.innerHTML = `<div class="ms-bg"></div><div class="ms-card" role="dialog" aria-label="Усі сторінки"></div>`;
  document.body.append(sheet, bar);
  const curView = () => { const r = A.route ? A.route() : {}; const v = r.view || "home";
    if (v === "level" || v === "unit" || v === "leveltest" || (A.C && A.C.levels.some(l => l.id === v))) return "levels";
    const HT = { vocab: "bank", practice: "chat", day: "today", guide: "start" }; let hub = null; try { for (const [k, list] of Object.entries(A.HUBS || {})) if (list.some(([id]) => id.split("~")[0] === v)) { hub = k; break; } } catch (e) {}
    return HT[hub] || v; };
  const fillSheet = () => { const cur = routeKey();
    sheet.querySelector(".ms-card").innerHTML = `<div class="ms-h">Усе в Lailish<button data-quick>🔊 Звук · 🌗 День/ніч</button></div>
      <input class="ms-q" type="search" placeholder="Знайти сторінку…" aria-label="Знайти сторінку">
      ${["learn", "practice", "all"].map(sec => `<section class="ms-sec"><h4>${SECTIONS[sec].t}</h4><div class="ms-grid">${rowsOf(sec).flatMap(([, r]) => r).map(([id, e, tt, hint]) => `<button data-go="${id}" aria-current="${cur === id}" data-q="${esc((tt + " " + hint).toLowerCase())}"><i>${e}</i>${esc(tt)}</button>`).join("")}</div></section>`).join("")}`;
    const q = sheet.querySelector(".ms-q"); q.oninput = () => { const v = q.value.trim().toLowerCase(); sheet.querySelectorAll(".ms-grid button").forEach(b => b.hidden = !!v && !b.dataset.q.includes(v)); sheet.querySelectorAll(".ms-sec").forEach(s => s.hidden = !s.querySelector("button:not([hidden])")); }; };
  const open = v => { if (v) fillSheet(); sheet.classList.toggle("on", v); bar.querySelector(".mb-logo").setAttribute("aria-expanded", v); };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; const m = b.dataset.m;
    if (m === "menu") { open(!sheet.classList.contains("on")); return; } open(false); A.go(m); });
  sheet.addEventListener("click", e => { if (e.target.classList.contains("ms-bg")) return open(false); if (e.target.closest("[data-quick]")) { open(false); quick(); return; } const g = e.target.closest("[data-go]"); if (g) { open(false); A.go(g.dataset.go); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) open(false); });
  const syncBar = () => { const s = secOf(routeKey()); bar.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-current", b.dataset.m === s)); };

  /* ---------- home ---------- */
  const steps = hp => [...hp.querySelectorAll(".hp-steps li > button")].map(b => ({ go: b.dataset.go, ico: ((b.querySelector(".hp-ico") || {}).innerHTML || "").trim() || "•", t: (b.querySelector(".hp-t b") || {}).textContent || "", sub: [...b.querySelectorAll(".hp-t small")].pop()?.textContent || "", ok: b.classList.contains("ok"), lock: b.classList.contains("lock"), cur: !!b.closest(".hp-cur") }));
  function homeApp() {
    const home = document.querySelector("#view .home2"); if (!home || home.querySelector("#mHome")) return; const hp = home.querySelector(":scope > .hp"); if (!hp) return;
    const st = steps(hp), doneN = st.filter(s => s.ok).length, cur = st.find(s => s.cur), w = wallet(), d = due(), lv = lvl(), nm = name(), night = A.City && A.City.isNight && A.City.isNight();
    const streak = txt("streakTxt").replace(/^Серія:\s*/, "") || "0 днів", sN = parseInt(streak, 10) || 0;
    const rev = ((S().days || {})[A.today()] || {}).rev || 0, goal = S().goal || 15;
    const tiles = [["play", "🎮", "Грати в місті", "райони A1–C2", "#38bdf8|#818cf8"], (owner() ? ["teacher", "👩‍🏫", "Уроки з тічером", "наші теми й слова", "#fbbf24|#fb7185"] : ["bank", "📚", "Банк слів", "слова за темами", "#fbbf24|#fb7185"]),
      ["phrases", "🧩", "Фрази цілком", "жива розмовна", "#34d399|#2dd4bf"], ["hear", "🎧", "Слухати", "історії й сцени", "#f472b6|#a78bfa"]];
    const m = document.createElement("div"); m.id = "mHome";
    m.innerHTML = `<div class="mh-top mh-glass"><button class="mh-ava" data-go="all" aria-label="Профіль">${esc((nm[0] || "★").toUpperCase())}<em style="background:${LVC[lv]};color:${LVI[lv]}">${lv}</em></button>
        <div class="mh-hi"><b>${night ? "Добрий вечір" : "Привіт"}${nm ? ", " + esc(nm) : ""} 👋</b><small>${esc(new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }))}</small></div>
        <button class="mh-ic" data-quick aria-label="Швидкі налаштування: звук, день і ніч">${I(IC.gear)}</button></div>
      <div class="mh-stats mh-glass"><button class="s-fire" data-go="me" aria-label="Серія"><i>🔥</i><b>${sN}</b></button><button class="s-coin" data-go="shop" aria-label="Монети"><i>🪙</i><b>${w.coins}</b></button><button class="s-star" data-go="all" aria-label="Зірки"><i>⭐</i><b>${w.stars}</b></button>
        <button class="e-mini" data-go="review" aria-label="Мета дня"><i>⚡</i><span class="e-bar"><i style="width:${Math.max(4, Math.min(100, rev / goal * 100))}%"></i></span><small>${Math.min(rev, goal)}/${goal}</small></button></div>
      <div class="mh-city" aria-hidden="true"></div>
      <div class="mh-body">
        ${cur ? `<div class="mh-cont" style="--lc:${LVC[lv]}"><div class="c-row"><span class="c-ico">${cur.ico}</span><span class="c-t"><span class="c-tag">Крок ${st.indexOf(cur) + 1}/${st.length} · ${lv}</span><b>${esc(cur.t)}</b><small>${esc(cur.sub)}</small></span></div>
            <div class="c-seg">${st.map(x => `<i class="${x.ok ? "ok" : x.cur ? "cur" : ""}"></i>`).join("")}</div><button class="mh-btn3d" data-go="${esc(cur.go)}">${doneN ? "Продовжити" : "Почати"}</button></div>`
          : `<div class="mh-cont" style="--lc:#34d399"><div class="c-row"><span class="c-ico">🎉</span><span class="c-t"><span class="c-tag">План виконано</span><b>Сьогодні все готово!</b><small>можна пограти в місті або відпочити</small></span></div><div class="c-seg">${st.map(() => `<i class="ok"></i>`).join("")}</div><button class="mh-btn3d" data-go="play">Грати в місті</button></div>`}
        <div class="mc mh-box"><div class="mc-h"><b>Мій план</b><button data-go="today">Мій день ›</button></div>
        <div class="mh-plan">${st.map((s, i) => `<button class="mh-step ${s.ok ? "ok" : ""} ${s.cur ? "cur" : ""} ${s.lock ? "lock" : ""}" data-go="${esc(s.go)}"><span class="s-ico">${s.ico}</span><span class="s-t"><b>${esc(s.t)}</b><small>${esc(s.lock ? "після кроку " + i : s.sub)}</small></span><span class="s-st">${s.ok ? "✓" : s.lock ? "🔒" : i + 1}</span></button>`).join("")}</div></div>
        <div class="mc mh-box"><div class="mc-h"><b>Розділи</b><button data-m-open>Усе ›</button></div>
        <div class="mh-tiles">${tiles.map(([go, e, t, s, bg]) => `<button class="mh-tile" data-go="${go}" style="--t1:${bg.split("|")[0]};--t2:${bg.split("|")[1]}"><i>${e}</i><b>${t}</b><small>${s}</small></button>`).join("")}</div></div>
      </div>`;
    home.classList.add("m-app"); home.prepend(m);
    m.addEventListener("click", e => { if (e.target.closest("[data-quick]")) { e.stopPropagation(); quick(); return; } if (e.target.closest("[data-m-open]")) { open(true); return; } const g = e.target.closest("[data-go]"); if (g) { e.stopPropagation(); A.go(g.dataset.go); } });
  }

  /* ---------- #me: progress ---------- */
  A.EXTRA.me = host => {
    const s = S(), lv = lvl(), w = wallet(), d = due(), all = Object.values(s.words || {}), mastered = all.filter(x => x.box >= (A.MASTER || 5)).length;
    const units = A.C.levels.flatMap(l => l.units), doneU = units.filter(u => ((s.units[u.id] || {}).best || 0) >= 70).length, pct = Math.round(doneU / Math.max(1, units.length) * 100);
    const dd = (s.days || {})[A.today()] || {}, rev = dd.rev || 0, goal = s.goal || 15, ORD = A.C.levels.map(l => l.id), myI = ORD.indexOf(lv);
    const streak = txt("streakTxt").replace(/^Серія:\s*/, "") || "0 днів";
    const sN = parseInt(streak, 10) || 0;
    host.innerHTML = `<div class="mp-page"><h1 class="mp-title">Мій прогрес</h1>
      ${A.BUDDY_STREAK ? A.BUDDY_STREAK.html(sN) : ""}
      <div class="mc mp-hero" style="margin-top:12px">${ring(Math.min(1, rev / goal), 96, 10, `${rev}/${goal}`)}<div class="h-t"><small>Мета на сьогодні</small><b>${rev >= goal ? "Виконано 🎉" : `ще ${goal - rev} ${plural(goal - rev, "слово", "слова", "слів")}`}</b><small>повтори слова, і кільце заповниться</small></div></div>
      <div class="mc-h"><b>Мій рівень</b><button data-go="placement">Тест рівня ›</button></div>
      <div class="mc"><div class="mp-lv">${ORD.map((id, i) => `<span class="${i < myI ? "done" : i === myI ? "me" : ""}" style="--c:${LVC[id]};--i:${LVI[id]}">${id}</span>`).join("")}</div>
        <div style="display:flex;justify-content:space-between;margin:14px 0 8px;font-size:13px"><span>Курс A1–C2</span><b>${pct}%</b></div><div class="mp-bar"><i style="width:${Math.max(pct, 1)}%"></i></div>
        <small style="display:block;margin-top:8px;font-size:12px;opacity:.65">рахуються лише уроки, пройдені на 70% і більше: ${doneU} з ${units.length}</small></div>
      <div class="mc-h"><b>Цифри</b></div>
      <div class="mp-grid">
        <button class="mp-stat" data-go="review"><i>🔁</i><b>${d}</b><small>чекають повторення</small></button>
        <button class="mp-stat" data-go="history"><i>🔥</i><b>${esc(streak.split(" ")[0])}</b><small>серія: ${esc(streak)}</small></button>
        <button class="mp-stat" data-go="bank"><i>📚</i><b>${all.length}</b><small>слів у банку</small></button>
        <button class="mp-stat" data-go="bank"><i>🧠</i><b>${mastered}</b><small>вивчено назавжди</small></button>
        <button class="mp-stat" data-go="shop"><i>🪙</i><b>${w.coins}</b><small>монет</small></button>
        <button class="mp-stat" data-go="shop"><i>⭐</i><b>${w.stars}</b><small>зірок</small></button></div>
      <div class="mc-h"><b>Детальніше</b></div>
      <div class="ml"><button data-go="history"><i>🕘</i><span>Моя історія</span><em>›</em></button><button data-go="analysis"><i>📊</i><span>Аналіз знань</span><em>›</em></button><button data-go="cando"><i>🎓</i><span>Я вмію</span><em>›</em></button></div></div>`;
  };

  /* ---------- awards: computed only from verified progress ---------- */
  const cnt = (o, f) => Object.values(o || {}).filter(f).length;
  const joined = () => { let j = null; try { j = localStorage.getItem("lana-joined"); } catch (e) {}
    const first = Object.keys(S().days || {}).sort()[0]; if (first && (!j || first < j)) j = first; if (!j) j = A.today();
    try { localStorage.setItem("lana-joined", j); } catch (e) {} return j; };
  const streakN = () => parseInt(txt("streakTxt").replace(/^Серія:\s*/, ""), 10) || 0;
  const bestStreak = () => { let b = 0; try { b = +localStorage.getItem("lana-beststreak") || 0; } catch (e) {} const n = streakN(); if (n > b) { b = n; try { localStorage.setItem("lana-beststreak", n); } catch (e) {} } return b; };
  const monthsWith = () => { const j = new Date(joined() + "T00:00:00"), n = new Date(); return Math.max(0, (n.getFullYear() - j.getFullYear()) * 12 + n.getMonth() - j.getMonth() - (n.getDate() < j.getDate() ? 1 : 0)); };
  const W = (n, a, b, c) => `${n} ${plural(n, a, b, c)}`;
  const BADGES = [
    { id: "streak", e: "🔥", t: "Вогник", how: "Щодня роби хоча б одне заняття: урок, завдання, гру чи розділ книжки. Рахується твоя найдовша серія.", u: ["день", "дні", "днів"], tiers: [3, 7, 30, 100, 365], v: bestStreak, go: "today", c: ["#fb923c", "#c2410c"] },
    { id: "months", e: "🗓️", t: "Разом з Lailish", how: "Залишайся з Lailish місяць за місяцем.", u: ["місяць", "місяці", "місяців"], tiers: [1, 3, 6, 12, 24], v: monthsWith, go: "home", c: ["#a78bfa", "#6d28d9"] },
    { id: "days", e: "☀️", t: "Активні дні", how: "Кожен день, коли ти щось вчиш, додає один день.", u: ["день", "дні", "днів"], tiers: [7, 30, 100, 200, 365], v: () => Object.keys(S().days || {}).filter(A.dayActive).length, go: "today", c: ["#facc15", "#a16207"] },
    { id: "units", e: "📘", t: "Уроки", how: "Пройди урок на 70% або більше.", u: ["урок", "уроки", "уроків"], tiers: [1, 10, 25, 50, 100], v: () => A.C.levels.flatMap(l => l.units).filter(u => ((S().units[u.id] || {}).best || 0) >= 70).length, go: "levels", c: ["#60a5fa", "#1d4ed8"] },
    { id: "words", e: "📚", t: "Колекція слів", how: "Додавай нові слова в банк: з уроків, текстів і з тічером.", u: ["слово", "слова", "слів"], tiers: [50, 100, 250, 500, 1000], v: () => Object.keys(S().words || {}).length, go: "bank", c: ["#5eead4", "#0f766e"] },
    { id: "memory", e: "🧠", t: "Залізна пам'ять", how: "Слово стає вивченим назавжди, коли ти пройдеш усі повторення.", u: ["слово", "слова", "слів"], tiers: [10, 50, 150, 300, 600], v: () => cnt(S().words, x => x.box >= (A.MASTER || 5)), go: "review", c: ["#f472b6", "#be185d"] },
    { id: "phr", e: "🧩", t: "Жива мова", how: "Фраза вивчена після двох правильних відповідей.", u: ["фраза", "фрази", "фраз"], tiers: [5, 25, 75, 150, 300], v: () => cnt(S().phr, x => (x.ok || 0) >= 2), go: "phrases", c: ["#34d399", "#047857"] },
    { id: "city", e: "🏙️", t: "Зірки міста", how: "Виконуй завдання в «Грати в місті». За кожне до 3 зірок.", u: ["зірка", "зірки", "зірок"], tiers: [10, 50, 150, 300, 600], v: () => Object.values((S().game || {}).stars || {}).reduce((a, x) => a + (+x || 0), 0), go: "play", c: ["#38bdf8", "#0369a1"] },
    { id: "read", e: "📖", t: "Читачка", how: "Прочитай текст і дай щонайменше 4 правильні відповіді з 6.", u: ["текст", "тексти", "текстів"], tiers: [1, 5, 15, 30, 60], v: () => cnt(S().reading, x => x && (x.read === true || x.read >= 4)), go: "reading", c: ["#fb7185", "#be123c"] },
    { id: "cases", e: "🕵️", t: "Детективка", how: "Розкрий детективну справу до кінця.", u: ["справа", "справи", "справ"], tiers: [1, 5, 15, 30, 60], v: () => Object.keys(((S().cases || {}).solved) || {}).length, go: "cases", c: ["#94a3b8", "#334155"] },
    { id: "levels", e: "🎓", t: "Рівні", how: "Склади тест рівня на 70% або більше.", u: ["рівень", "рівні", "рівнів"], tiers: [1, 2, 3, 4, 6], v: () => Object.entries(S().tests || {}).filter(([k, x]) => /^level-/.test(k) && x >= 70).length, go: "levels", c: ["#c084fc", "#7e22ce"] },
    { id: "teacher", e: "👩‍🏫", t: "Учениця тічера", how: "Додай урок з тічером: фото дошки або текст.", u: ["урок", "уроки", "уроків"], tiers: [1, 5, 10, 25, 50], v: () => (((S().teacher || {}).list) || []).length, go: "teacher", c: ["#fbbf24", "#b45309"] }
  ];
  const bdState = b => { let v = 0; try { v = b.v() || 0; } catch (e) {} const lvN = b.tiers.filter(t => v >= t).length, next = b.tiers[lvN]; return { v, lvN, next, prev: b.tiers[lvN - 1] || 0 }; };
  const medal = (b, st) => `--bg:linear-gradient(145deg,${b.c[0]},${b.c[1]});--sh:${b.c[0]}`;
  function bdOpen(id) {
    const b = BADGES.find(x => x.id === id); if (!b) return; const st = bdState(b), pct = st.next ? Math.round((st.v - st.prev) / (st.next - st.prev) * 100) : 100;
    const el = document.createElement("div"); el.id = "bdSheet"; if (!st.lvN) el.className = "lock";
    el.innerHTML = `<div class="bs" role="dialog" aria-label="${esc(b.t)}"><div class="b-medal" style="${medal(b, st)}"><span>${b.e}</span></div><h3>${esc(b.t)}</h3><p>${esc(b.how)}</p>
      ${st.next ? `<div class="bs-prog"><i style="width:${Math.max(3, pct)}%"></i></div><small style="opacity:.75">${st.v} / ${st.next} · ще ${W(st.next - st.v, ...b.u)} до наступного рівня</small>` : `<b>Усі рівні нагороди зібрано 👑</b>`}
      <div class="bs-tiers" style="margin-top:16px">${b.tiers.map((t, i) => `<div class="${st.v >= t ? "ok" : i === st.lvN ? "next" : ""}"><i>${st.v >= t ? "✓" : i + 1}</i><span>Рівень ${i + 1}</span><small>${W(t, ...b.u)}</small></div>`).join("")}</div>
      <div class="bs-row"><button class="bs-close" data-x>Закрити</button><button class="mh-btn3d" data-go="${b.go}">Йти</button></div></div>`;
    el.addEventListener("click", e => { if (e.target === el || e.target.closest("[data-x]")) return el.remove(); const g = e.target.closest("[data-go]"); if (g) { el.remove(); A.go(g.dataset.go); } });
    document.body.appendChild(el);
  }
  A.BADGES = { list: BADGES, state: bdState, open: bdOpen };

  /* ---------- #all: profile ---------- */
  const HELLO = ["Hi Lana! I'm so proud of you!", "Look at all your awards!", "Let's learn something new today!", "You're doing great. Keep going!", "Tap a badge to see how to get it!"];
  A.EXTRA.all = host => {
    const lv = lvl(), w = wallet(), nm = name(), j = new Date(joined() + "T00:00:00"), sN = streakN(), mn = A.MASCOT ? A.MASCOT.name() : "";
    const states = BADGES.map(b => [b, bdState(b)]), got = states.reduce((a, [, st]) => a + st.lvN, 0), total = BADGES.reduce((a, b) => a + b.tiers.length, 0);
    const list = (t, rows) => `<div class="mc-h"><b>${t}</b></div><div class="ml">${rows.map(([go, e, l]) => `<button data-go="${go}"><i>${e}</i><span>${l}</span><em>›</em></button>`).join("")}</div>`;
    host.innerHTML = `<h1 class="mp-title">Профіль</h1>
      <div class="pf-hero"><div class="pf-pet" role="button" aria-label="${esc(mn)}: поговорити">${A.MASCOT ? A.MASCOT.svg("robot") : ""}</div><div class="pf-bub"></div>
        <div class="pf-id"><b>${esc(nm)}</b><small>з Lailish з ${esc(j.toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" }))}</small><small>мій персонаж: ${esc(mn)}</small><span class="mh-lv" style="background:${LVC[lv]};color:${LVI[lv]}">Рівень ${lv}</span></div></div>
      <div class="pf-stats"><button data-go="me"><i>🔥</i><span><b>${sN}</b><small>днів серія</small></span></button><button data-go="shop"><i>🪙</i><span><b>${w.coins}</b><small>монет</small></span></button>
        <button data-go="shop"><i>⭐</i><span><b>${w.stars}</b><small>зірок</small></span></button><button data-bd-top><i>🏅</i><span><b>${got}/${total}</b><small>нагород</small></span></button></div>
      <div class="mc-h"><b>Нагороди</b><button data-go="mascot">Змінити персонажа ›</button></div>
      <div class="bd-grid">${states.map(([b, st]) => `<button class="bd ${st.lvN ? "" : "lock"}" data-bd="${b.id}"><span class="b-medal" style="${medal(b, st)}"><span>${b.e}</span>${st.lvN ? `<em>${st.lvN}</em>` : ""}</span>${esc(b.t)}<span class="b-bar"><i style="width:${st.next ? Math.round((st.v - st.prev) / (st.next - st.prev) * 100) : 100}%"></i></span></button>`).join("")}</div>
      ${secRows("all")}`;
    let k = 0; const bub = host.querySelector(".pf-bub");
    const talk = () => { const t = HELLO[k++ % HELLO.length]; bub.textContent = t; bub.classList.add("on"); clearTimeout(talk.t); talk.t = setTimeout(() => bub.classList.remove("on"), 3200);
      try { if (A.BUDDY && A.BUDDY.say) A.BUDDY.say(t); } catch (e) {} try { A.HERO3D && A.HERO3D.wave && A.HERO3D.wave(); } catch (e) {} };
    host.onclick = e => { if (e.target.closest(".pf-pet")) return talk(); const bd = e.target.closest("[data-bd]"); if (bd) return bdOpen(bd.dataset.bd);
      if (e.target.closest("[data-bd-top]")) return host.querySelector(".bd-grid").scrollIntoView({ behavior: "smooth", block: "center" }); };
    setTimeout(() => { if (host.isConnected && location.hash === "#all") { const t = HELLO[0]; bub.textContent = t; bub.classList.add("on"); setTimeout(() => bub.classList.remove("on"), 3000); } }, 700);
  };

  /* ---------- character picker: group tabs ---------- */
  /* cases: «2 розкрито з 61» plaque with a progress bar (Lana 12-19 picked it from variant A) */
  function casesHero() {
    const v = document.getElementById("view"), st = v && v.querySelector(".cs-list") && v.querySelector(".unit-head .lvl-stat"); if (!st) return;
    const n = parseInt((st.querySelector(".num") || {}).textContent, 10) || 0;
    const tot = [...v.querySelectorAll("#csF button small")].reduce((t, e) => t + (parseInt(String(e.textContent).split("/")[1], 10) || 0), 0) || n;
    const sig = n + "/" + tot; let h = v.querySelector(".cs-hero"); if (h && h.dataset.sig === sig) return;
    if (!h) { h = document.createElement("div"); h.className = "cs-hero"; st.before(h); }
    h.dataset.sig = sig; const pc = tot ? Math.round(n / tot * 100) : 0;
    h.innerHTML = `<b class="ch-n">${n}</b><div class="ch-t"><b>розкрито з ${tot}</b><div class="ch-bar"><i style="width:${Math.max(pc, 2)}%"></i></div><small>${tot - n > 0 ? `ще ${tot - n} чекають на тебе` : "усі справи розкрито!"}</small></div>`;
  }

  /* «Банк слів»: plaque «19 вивчено з 11 037» + counts on the level chips (Lana 12-19) */
  function bankTidy() {
    const v = document.getElementById("view"), st = v && v.querySelector("#bkBody") && v.querySelector(".unit-head .lvl-stat"); if (!st) return;
    const num = st.querySelector(".num"), n = parseInt(num && num.firstChild && num.firstChild.textContent, 10) || 0;
    const tot = parseInt(String((num && num.querySelector("span") || {}).textContent || "").replace(/\D/g, ""), 10) || 0;
    const sig = n + "/" + tot; let h = v.querySelector(".bk-hero");
    if (!h || h.dataset.sig !== sig) {
      if (!h) { h = document.createElement("div"); h.className = "bk-hero"; st.before(h); }
      h.dataset.sig = sig; const pc = tot ? n / tot * 100 : 0;
      h.innerHTML = `<b class="ch-n">${n}</b><div class="ch-t"><b>вивчено з ${tot.toLocaleString("uk-UA")}</b><div class="ch-bar"><i style="width:${pc.toFixed(1)}%"></i></div><small>${n ? "так тримати, нові слова чекають" : "почни зі «Слова дня»"}</small></div><button class="btn accent" data-go="daily">Слова дня</button>`;
    }
    const t3 = v.querySelector('.bk-tabs button[data-go="bank~help"]'); if (t3 && !t3.dataset.sh) { t3.dataset.sh = 1; const tn = [...t3.childNodes].reverse().find(x => x.nodeType === 3 && x.textContent.trim()); if (tn) tn.textContent = " Довідка"; }
    if (h && !h.querySelector(".bk-q")) h.insertAdjacentHTML("beforeend", `<button class="bk-q" data-go="bank~help" aria-label="Як користуватися банком" title="Як користуватися">?</button>`);
    const lad = v.querySelector("#bkBody .bk-ladder"), pick = v.querySelector("#bkBody .lv-pick");
    v.classList.toggle("bk-one", !!(lad && pick)); if (!lad || !pick || pick.dataset.cnt) return;
    pick.insertAdjacentHTML("beforeend", `<button data-go="bank~board" class="bk-brd">З дошки й курсу</button>`);
    let D = 0, T = 0;
    lad.querySelectorAll(".bk-rung").forEach(r => { const lv = r.querySelector("b").textContent.trim(), t = parseInt(r.querySelector("span").textContent.replace(/\D/g, ""), 10) || 0, d = parseInt(r.querySelector("small").textContent, 10) || 0; D += d; T += t;
      const b = [...pick.querySelectorAll("button")].find(x => x.textContent.trim() === lv); if (b) b.insertAdjacentHTML("beforeend", `<small>${d}/${t}</small>`); });
    const all = pick.querySelector("button"); if (all && !/A1|A2|B1|B2|C1|C2/.test(all.textContent)) { all.firstChild.textContent = "Усі"; all.insertAdjacentHTML("beforeend", `<small>${D}/${T}</small>`); }
    pick.dataset.cnt = 1;
  }

  /* desktop «Аврора» widgets (Lana 12-21 picked 1 серія, 2 драбина, 4 наступний крок, 5 повторення зараз) */
  function railWidgets() {
    const rail = document.querySelector("aside.rail"), first = rail && rail.querySelector(".tile.first"); if (!first || !A.S || !window.COURSE) return;
    const S = A.S, C = window.COURSE, iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const done = id => ((S.units[id] || {}).best || 0) >= 70, act = k => A.dayActive(k);
    const now = new Date(), tk0 = iso(now);
    let my0 = "A1"; try { my0 = (A.gLevel && A.gLevel()) || "A1"; } catch (e) {}
    let n = null; { const ORD = C.levels.map(l => l.id), mi0 = Math.max(0, ORD.indexOf(my0)), lid = S.lastUnit;
      for (const l of C.levels) { const u = lid && l.units.find(x => x.id === lid); if (u && !done(u.id) && ORD.indexOf(l.id) <= mi0) { n = { l, u }; break; } }
      if (!n) for (const l of C.levels.slice(mi0).concat(C.levels.slice(0, mi0))) { const u = l.units.find(x => !done(x.id)); if (u) { n = { l, u }; break; } }
      if (n) { const t = (S.units[n.u.id] || {}).tab; n.tab = t || "text"; } }
    let due = Object.values(S.words || {}).filter(x => x && x.due && x.due <= tk0).length; try { due += A.ANALYSIS && A.ANALYSIS.gramDue ? A.ANALYSIS.gramDue().length : 0; } catch (e) {}
    const mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7)); const tk = iso(now);
    const week = [...Array(7)].map((_, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); const k = iso(d); return { k, on: act(k), today: k === tk, fut: k > tk }; });
    let st = 0; { const d = new Date(now); if (!act(iso(d))) d.setDate(d.getDate() - 1); while (act(iso(d)) && st < 999) { st++; d.setDate(d.getDate() - 1); } }
    let my = "A1"; try { my = (A.gLevel && A.gLevel()) || "A1"; } catch (e) {}
    const LVC = { A1: "#fbbf24", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" }, LVS = Object.keys(LVC), mi = LVS.indexOf(my);
    const lvl = C.levels.find(l => l.id === my) || C.levels[0], tot = lvl.units.length, dn = lvl.units.filter(u => done(u.id)).length, need = Math.max(0, Math.ceil(tot * .8) - dn), nxt = LVS[mi + 1];
    const dw = st % 10 === 1 && st % 100 !== 11 ? "день" : st % 10 >= 2 && st % 10 <= 4 && (st % 100 < 12 || st % 100 > 14) ? "дні" : "днів";
    const sig = [n && n.u.id, n && n.tab, due, week.map(w => +w.on).join(""), st, my, dn].join("|");
    let w = rail.querySelector(".rl-w"); if (w && w.dataset.sig === sig) return;
    if (!w) { w = document.createElement("div"); w.className = "rl-w"; first.after(w); }
    w.dataset.sig = sig;
    const prog = rail.querySelector(".tile.dark"); if (prog && prog.parentNode === w) w.after(prog);
    const lp = n ? (() => { const L = n.l.units, d = L.filter(u => done(u.id)).length; return Math.round(d / Math.max(1, L.length) * 100); })() : 100;
    w.innerHTML =
      (n ? `<div class="rw rw-next"><small>Далі · <b style="color:${LVC[n.l.id] || "#fff"}">${esc(n.l.id)}</b></small><b class="rw-t">${esc(n.u.title || "Урок")}</b><span class="rw-bar"><i style="width:${Math.max(lp, 3)}%"></i></span><button class="rw-go" data-go="u-${esc(n.u.id)}--${esc(n.tab || "text")}">Продовжити ›</button></div>`
          : `<div class="rw rw-next"><small>Далі</small><b class="rw-t">Усі уроки пройдено!</b></div>`) +
      `<button class="rw rw-due ${due ? "on" : ""}" data-go="review"><b>${due}</b><span><b>${due ? "на повторення" : "усе повторено"}</b><small>${due ? "пора, кілька хвилин" : "нові прийдуть завтра"}</small></span></button>` +
      `<div class="rw rw-st"><div class="rw-h"><b>Серія</b><em>${st} ${dw}</em></div><div class="rw-days">${week.map((d, i) => `<span class="${d.on ? "on" : ""} ${d.today ? "now" : ""} ${d.fut ? "fut" : ""}" style="--d:${i * .25}s"><i></i>${"пнвтсрчтптсбнд".substr(i * 2, 2)}</span>`).join("")}</div><small>${act(tk) ? "сьогодні вже є, так тримати" : st ? `сьогодні 1 урок, і серія ${st + 1}` : "один урок сьогодні почне серію"}</small></div>` +
      `<div class="rw rw-lv"><div class="rw-h"><b>Мій рівень</b><em>${dn}/${tot} тем</em></div><div class="rw-lvs">${LVS.map((l, i) => `<i class="${i < mi ? "past" : i === mi ? "me" : ""}" style="--c:${LVC[l]}">${l}</i>`).join("")}</div><span class="rw-bar"><i style="width:${Math.max(tot ? dn / tot * 100 : 0, 3)}%"></i></span><small>${nxt ? (need ? `ти тут · ще ${need} ${need === 1 ? "тема" : need < 5 ? "теми" : "тем"} до ${nxt}` : `${nxt} уже близько`) : "найвищий рівень"}</small></div>`;
    [["rw-next", "next"], ["rw-due", "due"], ["rw-st", "st"], ["rw-lv", "lv"]].forEach(([c, k]) => { const e = w.querySelector("." + c); if (e) e.dataset.k = k; });
    if (prog) { prog.dataset.k = "prog"; w.appendChild(prog); }
    railOrder(w); railDrag(w);
  }
  /* Lana 12-21: she reorders the rail blocks herself by dragging; order saved in S.ui.railOrder (syncs) */
  function railOrder(w) {
    let o = null; try { o = (A.S.ui && A.S.ui.railOrder) || JSON.parse(localStorage.getItem("lana-rwo") || "null"); } catch (e) {}
    if (!Array.isArray(o)) return;
    const items = [...w.children].filter(e => e.dataset.k), pos = k => { const i = o.indexOf(k); return i < 0 ? 99 : i; };
    items.sort((a, b) => pos(a.dataset.k) - pos(b.dataset.k)).forEach(e => w.appendChild(e));
  }
  function railSave(w) {
    const o = [...w.children].map(e => e.dataset.k).filter(Boolean);
    try { localStorage.setItem("lana-rwo", JSON.stringify(o)); } catch (e) {}
    try { const S = A.S; S.ui = S.ui || {}; S.ui.railOrder = o; A.persist && A.persist(); } catch (e) {}
  }
  function railDrag(w) {
    if (w._drag) return; w._drag = 1;
    let el = null, sy = 0, py = 0, moved = false, gap = 8;
    w.addEventListener("pointerdown", e => {
      if (e.button !== 0 || phone()) return; const t = e.target.closest(".rl-w > [data-k]"); if (!t) return;
      el = t; sy = py = e.clientY; moved = false; gap = parseFloat(getComputedStyle(w).rowGap) || 8;
    });
    window.addEventListener("pointermove", e => {
      if (!el) return; py = e.clientY;
      if (!moved) { if (Math.abs(py - sy) < 6) return; moved = true; el.classList.add("rw-drag"); w.classList.add("rw-sorting"); try { el.setPointerCapture(e.pointerId); } catch (x) {} document.getSelection && document.getSelection().removeAllRanges(); }
      e.preventDefault();
      let dy = py - sy;
      const nx = el.nextElementSibling, pv = el.previousElementSibling;
      if (nx && nx.dataset.k && dy > nx.offsetHeight / 2) { nx.after(el); sy += nx.offsetHeight + gap; dy = py - sy; }
      else if (pv && pv.dataset.k && dy < -pv.offsetHeight / 2) { pv.before(el); sy -= pv.offsetHeight + gap; dy = py - sy; }
      el.style.transform = `translateY(${dy}px) scale(1.03)`;
    }, { passive: false });
    const end = () => {
      if (!el) return; const d = el, was = moved; el = null;
      if (!was) return;
      d.classList.remove("rw-drag"); w.classList.remove("rw-sorting"); d.style.transform = "";
      railSave(w);
      const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; window.addEventListener("click", stop, { capture: true, once: true }); setTimeout(() => window.removeEventListener("click", stop, true), 300);
    };
    window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
  }

  function pickerTabs() {
    const v = document.getElementById("view"), hs = v ? [...v.querySelectorAll("h2.m-gh")] : []; if (hs.length < 2 || v.querySelector(".m-gtabs")) return;
    const groups = hs.map(h => { const els = [h]; let n = h.nextElementSibling; while (n && !n.matches("h2.m-gh")) { els.push(n); n = n.nextElementSibling; } return els; });
    const tabs = document.createElement("div"); tabs.className = "m-gtabs";
    tabs.innerHTML = hs.map((h, i) => `<button data-i="${i}">${esc(h.textContent.split("·")[0].trim())}</button>`).join("");
    hs[0].before(tabs);
    const show = i => { groups.forEach((els, j) => els.forEach(e => e.classList.toggle("m-ghide", j !== i))); tabs.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === i)); };
    tabs.onclick = e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); };
    show(Math.max(0, groups.findIndex(els => els.some(e => e.querySelector && e.querySelector(".m-card.on")))));
  }

  /* ---------- quick controls: the desktop top-bar buttons, as one sheet ---------- */
  function quick() {
    let el = document.getElementById("mQuick"); if (!el) { el = document.createElement("div"); el.id = "mQuick"; document.body.appendChild(el);
      el.addEventListener("click", e => { if (e.target === el || e.target.closest("[data-qx]")) return el.remove(); const b = e.target.closest("[data-q]"); if (!b) return; const k = b.dataset.q;
        if (k === "mute") { window.setMuted && window.setMuted(!window.isMuted()); }
        else if (k === "settings") { el.remove(); A.go("settings"); return; }
        else { const t = document.getElementById(k); if (t) t.click(); if (k === "icoNotes" || k === "icoWords" || k === "syncIco") { el.remove(); return; } }
        setTimeout(draw, 180); }); }
    const pr = id => (document.getElementById(id) || {}).getAttribute?.("aria-pressed") === "true";
    const night = () => { try { return A.City && A.City.isNight && A.City.isNight(); } catch (e) { return false; } };
    const draw = () => { const mut = window.isMuted && window.isMuted();
      el.innerHTML = `<div class="q" role="dialog" aria-label="Швидкі налаштування"><h3>Швидкі налаштування</h3><div class="q-g">
        <button data-q="mute" class="${mut ? "" : "on"}"><i>${mut ? "🔇" : "🔊"}</i><span>Увесь звук<small>${mut ? "вимкнено" : "увімкнено"}</small></span></button>
        <button data-q="dayIco"><i>${night() ? "🌙" : "☀️"}</i><span>День / ніч<small>зараз ${night() ? "ніч" : "день"}</small></span></button>
        <button data-q="sndIco" class="${pr("sndIco") ? "on" : ""}"><i>🎵</i><span>Звуки міста й музика<small>${pr("sndIco") ? "грають" : "вимкнено"}</small></span></button>
        <button data-q="icoSound" class="${pr("icoSound") ? "on" : ""}"><i>🗣️</i><span>Автовимова слів<small>${pr("icoSound") ? "увімкнено" : "вимкнено"}</small></span></button>
        <button data-q="icoNotes"><i>📒</i><span>Словник з дошки<small>відкрити</small></span></button>
        <button data-q="icoWords"><i>📝</i><span>Мої слова<small>відкрити</small></span></button>
        <button data-q="syncIco"><i>☁️</i><span>Збереження прогресу<small>стан і синхронізація</small></span></button>
        <button data-qx><i>✕</i><span>Закрити</span></button></div>
        <button class="q-all" data-q="settings">⚙️ Усі налаштування</button></div>`; };
    draw();
  }
  A.MOBILE_QUICK = quick;


  /* ---------- page header component: logo mark + page title, identical on every phone page ---------- */
  const TITLE_SEL = ":scope > :is(h1, .page-h, .mp-title), :scope > :not(.m-head) :is(h1, .page-h, .mp-title)";
  function pageHead() {
    const v = document.getElementById("view"); if (!v) return;
    const home = !!v.querySelector(".home2"), playing = document.body.classList.contains("playing");
    let h = v.querySelector(":scope > .m-head");
    if (home || playing) { if (h) h.remove(); v.classList.remove("m-has-head"); return; }
    const src = [...v.querySelectorAll(TITLE_SEL)].find(e => !e.closest(".m-ghide, .lsn, [hidden]") && (e.classList.contains("m-h-src") || e.offsetParent !== null));
    const cur = curView(), pg = PAGES.find(p => p[0] === cur);
    const EXTRA_T = { account: "Акаунт", help: "Довідковий центр", start: "Як почати" }, rv = (A.route ? A.route() : {}).view || "";
    let t = src ? src.textContent.replace(/\s+/g, " ").trim() : EXTRA_T[rv] || (pg ? pg[2] : "Lailish");
    const rr = A.route ? A.route() : {}, lid = rr.view === "level" ? rr.id : rv;
    if (lid && A.C && A.C.levels.some(l => l.id === lid) && !t.includes(lid)) t = lid + " · " + t;
    if (src && !src.classList.contains("m-h-src")) src.classList.add("m-h-src");
    if (!h) { h = document.createElement("header"); h.className = "m-head";
      h.innerHTML = `<button class="mk" data-m-open aria-label="Lailish: усі сторінки">${LOGO2}</button><h1></h1><button class="mh-ic" data-quick aria-label="Швидкі налаштування: звук, день і ніч">${I(IC.gear)}</button>`;
      h.addEventListener("click", e => { if (e.target.closest("[data-quick]")) { e.stopPropagation(); quick(); } else if (e.target.closest("[data-m-open]")) { e.stopPropagation(); open(true); } });
      v.prepend(h); }
    const h1 = h.querySelector("h1"); if (h1.textContent !== t) h1.textContent = t;
    /* sub-menu = the neighbours from the same group of the 4 sections (3–5 pills), the same on every page */
    const key = routeKey(), g = GROUP_OF[key], [gs, gn] = g ? g.split("/") : [], rows = g ? (rowsOf(gs).find(([n]) => n === gn) || [, []])[1] : [];
    let hn = h.querySelector(":scope > nav");
    if (rows.length > 1) { const sig = g + "|" + key;
      if (!hn || hn.dataset.sig !== sig) { if (hn) hn.remove(); hn = document.createElement("nav"); hn.className = "subnav side m-gnav"; hn.dataset.sig = sig; hn.setAttribute("aria-label", gn);
        hn.innerHTML = rows.map(([go, e, tt]) => `<button data-go="${go}" aria-current="${go === key}">${e} ${esc(tt)}</button>`).join("");
        hn.addEventListener("click", e => { const b = e.target.closest("[data-go]"); if (b) { e.stopPropagation(); A.go(b.dataset.go); } });
        hn.addEventListener("scroll", () => navFade(hn), { passive: true }); h.appendChild(hn);
        requestAnimationFrame(() => { const c = hn.querySelector("[aria-current='true']"); if (c) hn.scrollLeft = Math.max(0, c.offsetLeft - hn.offsetLeft - 24); navFade(hn); }); } }
    else if (hn) { hn.remove(); hn = null; }
    h.classList.toggle("m-head2", !!hn);
    v.classList.add("m-has-head");
  }

  const navFade = n => { n.classList.toggle("f-l", n.scrollLeft > 4); n.classList.toggle("f-r", n.scrollLeft + n.clientWidth < n.scrollWidth - 4); };
  /* home: the city dims softly as the page scrolls down to the plan */
  const dim = document.createElement("div"); dim.id = "mDim"; dim.setAttribute("aria-hidden", "true");
  const city = document.getElementById("city"); (city && city.parentNode === document.body ? city : document.body.firstChild).after(dim);
  const dimNow = () => { const on = phone() && !!document.querySelector("#view .home2.m-app") && !document.body.classList.contains("playing");
    const y = Math.max(window.scrollY || 0, (document.scrollingElement || {}).scrollTop || 0);
    dim.style.opacity = on ? (Math.min(1, Math.max(0, (y - 40) / 260)) * .5).toFixed(3) : 0; };
  addEventListener("scroll", dimNow, { passive: true }); addEventListener("hashchange", () => setTimeout(dimNow, 60));
  /* hub tabs: keep the current tab in view */
  // Lana 12-17: scroll ONLY the chip row sideways, and only when the tab changes; scrollIntoView also moved the page up, so long lists jumped back to the start
  let lastTab = null; const centerTab = () => { if (document.querySelector("#view > .m-head nav")) return; const b = document.querySelector("#view .subnav.side [aria-current='true']"); if (!b || !phone() || b === lastTab) return; lastTab = b; const row = b.parentElement; if (!row) return; try { row.scrollLeft = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2; } catch (e) {} };

  let q = 0; const tick = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; syncBar(); pickerTabs(); casesHero(); bankTidy(); try { unitSteps(); wordBar(); } catch (e) {} if (phone()) { homeApp(); centerTab(); pageHead(); try { heroFit(); } catch (e) {} } else { try { railWidgets(); } catch (e) {} const h = document.querySelector("#view > .m-head"); if (h) { h.remove(); document.getElementById("view").classList.remove("m-has-head"); } } dimNow(); }); };
  const v = document.getElementById("view"); if (v) new MutationObserver(tick).observe(v, { childList: true, subtree: true });
  addEventListener("hashchange", () => { open(false); tick(); }); setTimeout(tick, 300);
  matchMedia(PH).addEventListener && matchMedia(PH).addEventListener("change", () => A.render && A.render());
  /* ---------- first visit on the phone (newbie test 12-17): name + how to address, then a 4-step tour of the
     real phone menu, then the level test. Replaces the desktop tour (onboard.js) on the phone only. ---------- */
  const lsg = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lss = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const freshUser = () => !lsg("lana-onb") && !Object.keys(S().units || {}).length && !Object.keys(S().words || {}).length;
  const PTOUR = [
    ["#mHome .mh-cont", "Твій наступний крок", "Тут завжди одна велика кнопка: що робити зараз. Зробила крок, і з'явиться наступний."],
    ["#mBar [data-m=learn]", "Вчитися", "Уроки A1–C2, слова, фрази й граматика. Усе, що треба вивчити, по порядку."],
    ["#mBar [data-m=practice]", "Практика", "Розмова з героями, сцени, книжки й гра в місті: тут вивчене стає живою мовою."],
    ["#mBar .mb-logo", "Усе в Lailish", "Кнопка посередині відкриває всі сторінки з пошуком. Друга іконка «Уроки» веде на вулицю уроків твого рівня. А в «Я» твій прогрес, нагороди й налаштування."]
  ];
  function ptour(k) {
    let ov = document.getElementById("tourOv"); if (!ov) { ov = document.createElement("div"); ov.id = "tourOv"; document.body.appendChild(ov); }
    const last = k >= PTOUR.length, [sel, h, txt2] = last ? [null, "Останній крок: тест рівня", "5–15 питань, і Lailish почне з твого рівня: не занудно легко і не занадто складно."] : PTOUR[k];
    const el = sel && document.querySelector(sel); if (el && el.getBoundingClientRect().bottom > innerHeight - 90 && !el.closest("#mBar")) el.scrollIntoView({ block: "center" });
    const rr = el ? el.getBoundingClientRect() : null;
    ov.innerHTML = `${rr ? `<div class="tour-hole" style="left:${rr.left - 6}px;top:${rr.top - 6}px;width:${rr.width + 12}px;height:${rr.height + 12}px"></div>` : `<div class="tour-dim"></div>`}
      <div class="tour-card" role="dialog" aria-modal="true"><div class="tour-n">${last ? "" : `${k + 1}/${PTOUR.length}`}</div><h3>${esc(h)}</h3><p>${esc(txt2)}</p>
      <div class="m-trow">${last ? `<button class="m-tb" data-t="a1">Я початківець, з A1</button><button class="m-tb on" data-t="test">Пройти тест</button>` : `<button class="m-tb" data-t="skip">Пропустити</button><button class="m-tb on" data-t="next">Далі</button>`}</div></div>`;
    const card = ov.querySelector(".tour-card");
    if (rr) { const above = rr.top > innerHeight / 2; card.style.left = "12px"; card.style.right = "12px"; card.style.width = "auto"; card.style.top = (above ? Math.max(12, rr.top - 18 - card.offsetHeight) : rr.bottom + 18) + "px"; }
    else { card.style.top = "50%"; card.style.left = "50%"; card.style.transform = "translate(-50%,-50%)"; }
    ov.onclick = e => { const b = e.target.closest("[data-t]"); if (!b) return; const a = b.dataset.t;
      if (a === "next") return ptour(k + 1);
      ov.remove(); lss("lana-onb", "1");
      if (a === "test") A.go("placement"); else if (a === "a1") { lss("lana-glevel", JSON.stringify("A1")); A.toast && A.toast("Починаємо з A1. Тест рівня є в «Вчитися»."); } };
  }
  function askName(then) {
    const ov = document.createElement("div"); ov.id = "mName";
    ov.innerHTML = `<div class="mn-card" role="dialog" aria-modal="true" aria-label="Знайомство"><div class="mn-logo">${LOGO2}</div><h3>Привіт! Як тебе звати?</h3>
      <input id="mnIn" maxlength="24" autocomplete="given-name" placeholder="Твоє ім'я"><p>Як до тебе звертатися?</p>
      <div class="mn-g"><button data-g="f" aria-pressed="true">Вона: «готова»</button><button data-g="m" aria-pressed="false">Він: «готовий»</button></div>
      <button class="mh-btn3d" data-ok>Далі</button></div>`;
    document.body.appendChild(ov); let g = "f";
    let done = false;
    const act = e => { const b = e.target.closest("[data-g]"); if (b) { g = b.dataset.g; ov.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b)); }
      if (e.target.closest("[data-ok]")) { if (done) return; const n = ov.querySelector("#mnIn").value.trim().slice(0, 24); if (!n) { ov.querySelector("#mnIn").focus(); return; }
        done = true; const s = S(); s.profile = s.profile || {}; s.profile.name = n; s.profile.g = g; try { A.persist && A.persist(); } catch (x) {}
        try { document.activeElement && document.activeElement.blur(); } catch (x) {} ov.remove(); try { A.render && A.render(); } catch (x) {} setTimeout(then, 500); } };
    // act on pointerdown: when the keyboard closes the card moves, so a later click can land on the backdrop (seen on github.io 12-22)
    ov.addEventListener("pointerdown", e => { if (e.target.closest("[data-ok], [data-g]")) { e.preventDefault(); act(e); } });
    ov.addEventListener("click", act);
    ov.querySelector("#mnIn").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); act({ target: ov.querySelector("[data-ok]") }); } });
  }
  /* daily test 12-27: on a slow phone onboard.js counted ~3.6 s and jumped to the level test before this card existed, so a new user was
     never asked for a name. Now window.LN_NAME_WAIT tells onboard.js to wait for the name card (it starts the test once the card closes),
     and the card no longer gives up when the address is not #home. */
  if (freshUser()) { lss("lana-onb", "1"); /* stop the desktop tour in onboard.js; the computer asks the name too (phone = desktop) */ window.LN_NAME_WAIT = 1;
    setTimeout(() => { if (document.getElementById("mName") || (S().profile && S().profile.name)) { window.LN_NAME_WAIT = 0; return; } askName(() => { if (phone()) ptour(0); }); }, 1700); }
  A.tour = (orig => () => phone() ? (A.go("home"), setTimeout(() => ptour(0), 700)) : orig && orig())(A.tour);

  /* ---------- no page zoom on the phone (Lana 12-17 22:08): no pinch, no double-tap, no zoom on input focus.
     The city game keeps its own pinch zoom (game.js reads pointer events on #city). Desktop is untouched. ---------- */
  (() => { const touch = matchMedia("(pointer: coarse)").matches || "ontouchstart" in window; if (!touch) return;
    let m = document.querySelector('meta[name="viewport"]'); if (!m) { m = document.createElement("meta"); m.name = "viewport"; document.head.appendChild(m); }
    m.content = "width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1,user-scalable=no,viewport-fit=cover";
    const z = document.createElement("style"); z.id = "mNoZoom"; z.textContent = `html, body { touch-action: pan-x pan-y; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
      button, a, [data-go], [role="button"] { touch-action: manipulation; }
      @media ${PH} { input, select, textarea { font-size: 16px !important; } }`; document.head.appendChild(z);
    const stop = e => { if (e.target && e.target.closest && e.target.closest("#city")) return; e.preventDefault(); };
    ["gesturestart", "gesturechange", "gestureend"].forEach(t => document.addEventListener(t, stop, { passive: false }));
    document.addEventListener("touchmove", e => { if (e.touches && e.touches.length > 1 && !(e.target.closest && e.target.closest("#city"))) e.preventDefault(); }, { passive: false });
  })();
  /* «Збережи прогрес · Увійти» (sync.js #sbNudge) was a fixed pill over the bottom of Home and covered «Почати» (daily test 12-22).
     On the phone it now sits in the page flow, centred just above the «Головне»/plan blocks, so it never covers anything. */
  (() => { const place = () => { const el = document.getElementById("sbNudge"); if (!el || !phone() || el.dataset.inflow) return; const body = document.querySelector("#mHome .mh-body"); if (!body) return;
      el.dataset.inflow = 1; for (const [k, v] of [["position", "relative"], ["left", "auto"], ["bottom", "auto"], ["transform", "none"], ["z-index", "2"], ["margin", "0 auto 16px"]]) el.style.setProperty(k, v, "important"); body.before(el); };
    new MutationObserver(place).observe(document.body, { childList: true }); })();
  /* Lana 12-24 (2nd message): the parts of a topic are STAGES — show them as numbered steps, not as a grid of tags.
     One row of numbered circles joined by a line; the open step is big and bright, its name is written under the row
     («Крок 2 з 8 · Слова»). Tapping a circle opens that step; footer «← Назад» / «Далі: …» still walk them in order. */
  function unitSteps() {
    const root = document.documentElement, tabs = document.querySelector('#view .tabs[role="tablist"]');
    if (!tabs || !tabs.querySelector('[data-go^="u-"]')) { root.classList.remove("u-flow"); return; }
    root.classList.add("u-flow");
    const bs = [...tabs.querySelectorAll("[role=tab]")], cur = Math.max(0, bs.findIndex(b => b.getAttribute("aria-selected") === "true"));
    const back = document.querySelector("#view > .back"), title = (document.querySelector("#view .unit-head h1") || {}).textContent || "";
    const uid = (bs[0].dataset.go.match(/^u-(.+?)--/) || [])[1] || "";
    // steps open one after another (Lana 12-24): moving forward marks the step she leaves as done; a locked step can't be opened
    if (upPrev.uid === uid && cur > upPrev.cur) for (let i = upPrev.cur; i < cur; i++) upMark(uid, bs[i]);
    const op = upOpen(uid, bs); if (cur > op) { A.go(bs[op].dataset.go.replace(/^#/, "")); return; }
    const fresh = upPrev.uid !== uid; upPrev = { uid, cur }; upBack = (back && back.dataset.go) || upBack || "levels";
    if (fresh) upShow(uid, bs, title);
    const sig = bs.map(b => b.dataset.go).join() + "|" + cur + "|" + title + "|" + op; let el = document.querySelector("#view > .u-steps");
    if (el && el.dataset.sig === sig) return;
    if (!el) { el = document.createElement("div"); el.className = "u-steps"; document.getElementById("view").prepend(el); }
    el.dataset.sig = sig;
    el.innerHTML = `<div class="us-top"><button class="us-x" aria-label="До стежки кроків">✕</button><b class="us-t">${esc(title)}</b></div>
      <div class="us-row">${bs.map((b, i) => `<button class="us-dot${i === cur ? " on" : ""}${upDone(uid, b) ? " past" : ""}${i > upOpen(uid, bs) ? " lock" : ""}" ${i > upOpen(uid, bs) ? "disabled" : `data-go="${b.dataset.go}"`} aria-label="Крок ${i + 1}: ${esc(b.textContent.trim())}"${i === cur ? ' aria-current="step"' : ""}>${i + 1}</button>`).join('<i class="us-ln"></i>')}</div>
      <div class="us-cap">Крок ${cur + 1} з ${bs.length} · <b>${esc(bs[cur].textContent.trim())}</b></div>`;
    // the house lesson card only on the first step (it is the big «do it all at once» option)
    const sc = document.querySelector("#view > .ls-startcard"); if (sc) sc.style.display = cur === 0 ? "" : "none";
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  /* Lana 12-24 (picked «А · Стежка кроків»): a topic opens on a small game map — the steps are crystals on a winding path, with our
     own icons. Steps open one after another: done = mint, the open one glows bright, locked ones are dim and can't be tapped.
     Done steps stay open to repeat. Saved in S.usteps[unitId] = [tab keys] (syncs with the rest of S). ✕ in the steps bar comes back here. */
  let upPrev = { uid: "", cur: -1 }, upBack = "";
  const UPI = { text: "📖", vocab: "🔤", phrases: "💬", grammar: "🧠", ex: "✏️", games: "🎮", speak: "🎤", test: "🏁", links: "🎯" };
  const tkey = b => (b.dataset.go.split("--")[1] || "");
  const upList = uid => { const S = A.S; S.usteps = S.usteps || {}; return S.usteps[uid] || (S.usteps[uid] = []); };
  const upAll = uid => { const u = (A.S.units || {})[uid]; return !!(u && u.best >= 70); };
  function upDone(uid, b) { return upAll(uid) || upList(uid).includes(tkey(b)); }
  function upMark(uid, b) { const l = upList(uid), k = tkey(b); if (k && !l.includes(k)) { l.push(k); try { A.persist(); } catch (e) {} } }
  function upOpen(uid, bs) { if (upAll(uid)) return bs.length - 1; let i = 0; while (i < bs.length - 1 && upDone(uid, bs[i])) i++; return i; }
  function upShow(uid, bs, title) {
    let el = document.getElementById("uPath"); if (!el) { el = document.createElement("div"); el.id = "uPath"; document.body.appendChild(el); }
    const op = upOpen(uid, bs), n = bs.length, X = [50, 74, 50, 26], GAP = 104;
    const pts = bs.map((b, i) => [X[i % 4], 56 + i * GAP]), H = 56 + (n - 1) * GAP + 70;
    const d = pts.map(([x, y], i) => i ? `C ${pts[i - 1][0]}% ${y - GAP / 2}, ${x}% ${pts[i - 1][1] + GAP / 2}, ${x}% ${y}` : `M ${x}% ${y}`).join(" ");
    const lv = (bs[0].dataset.go.match(/^u-([a-c][12])/i) || [])[1] || "";
    el.innerHTML = `<div class="up-in"><div class="up-top"><button class="up-x" aria-label="Закрити тему">✕</button><div class="up-tt"><b>${esc(title)}</b><small>${lv ? lv.toUpperCase() + " · " : ""}${Math.min(op + (upAll(uid) ? 1 : 0), n)} з ${n} кроків пройдено</small></div></div>
      <div class="up-map" style="height:${H}px">${(() => { const segs = pts.slice(1).map(([x, y], j) => { const [px, py] = pts[j]; return `<line x1="${px}%" y1="${py}" x2="${x}%" y2="${y}" class="${j < op ? "on" : ""}"/>`; }).join(""); return `<svg class="up-trail" width="100%" height="${H}">${segs}</svg>`; })()}
      ${bs.map((b, i) => { const st = upDone(uid, b) && i !== op ? "done" : i === op ? "cur" : i < op ? "done" : "lock"; const [x, y] = pts[i]; const nm = esc(b.textContent.trim());
        return `<button class="up-n ${st}" style="left:${x}%;top:${y}px" ${st === "lock" ? "disabled" : `data-up="${i}"`} aria-label="Крок ${i + 1}: ${nm}${st === "lock" ? " (закрито)" : ""}"><span class="up-g">${UPI[tkey(b)] || "📘"}</span>${st === "lock" ? '<i class="up-lk">🔒</i>' : st === "done" ? '<i class="up-ok">✓</i>' : ""}</button>
        <div class="up-l ${st} ${x > 50 ? "l" : "r"}" style="${x > 50 ? `right:calc(${100 - x}% + 46px)` : `left:calc(${x}% + 46px)`};top:${y - 18}px"><b>${i + 1} · ${nm}</b><small>${st === "done" ? "пройдено" : st === "cur" ? "тут ти" : "закрито"}</small></div>`; }).join("")}</div></div>
      <div class="up-foot"><button class="up-go" data-up="${op}">${upAll(uid) ? "Повторити тему" : `Почати крок ${op + 1} · ${esc(bs[op].textContent.trim())}`}</button></div>`;
    el.onclick = e => { if (e.target.closest(".up-x")) { upHide(); A.go(upBack.replace(/^#/, "")); return; }
      const t = e.target.closest("[data-up]"); if (!t) return; const i = upAll(uid) && t.classList.contains("up-go") ? 0 : +t.dataset.up; upHide(); upPrev = { uid, cur: i }; A.go(bs[i].dataset.go.replace(/^#/, "")); };
    document.documentElement.classList.add("u-path"); el.scrollTop = Math.max(0, pts[op][1] - 200);
  }
  function upHide() { document.documentElement.classList.remove("u-path"); }
  document.addEventListener("click", e => { if (!e.target.closest("#view .us-x")) return; e.preventDefault(); const tabs = [...document.querySelectorAll('#view .tabs[role="tablist"] [role=tab]')];
    if (tabs.length) upShow(upPrev.uid, tabs, (document.querySelector("#view .unit-head h1") || {}).textContent || ""); }, true);
  addEventListener("hashchange", () => { if (!/^#u-/.test(location.hash)) { upHide(); upPrev = { uid: "", cur: -1 }; } });
  { const st = document.createElement("style"); st.textContent = `
    #uPath { display: none; } html.u-path #uPath { display: flex; flex-direction: column; position: fixed; inset: 0; z-index: 2147483300; overflow: hidden; color: #fff;
      background: radial-gradient(70% 45% at 15% 0%, rgba(167,139,250,.45), transparent 70%), radial-gradient(60% 40% at 100% 40%, rgba(94,234,212,.28), transparent 70%), radial-gradient(70% 45% at 30% 100%, rgba(125,211,252,.3), transparent 70%), linear-gradient(180deg, #17142e, #100e22 55%, #0d1426); }
    html.u-path #liPeek, html.u-path #robotHost, html.u-path #buddy { visibility: hidden; }
    #uPath .up-in { flex: 1; overflow-y: auto; padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 16px; width: 100%; max-width: 560px; margin: 0 auto; }
    #uPath .up-top { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
    #uPath .up-x { flex: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.08); color: #fff; font-size: 15px; cursor: pointer; }
    #uPath .up-tt { min-width: 0; } #uPath .up-tt b { display: block; font: 700 18px Inter, system-ui, sans-serif; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } #uPath .up-tt small { font: 500 13px Inter, system-ui, sans-serif; color: rgba(255,255,255,.62); }
    #uPath .up-map { position: relative; }
    #uPath .up-trail { position: absolute; inset: 0; overflow: visible; } #uPath .up-trail line { stroke: rgba(255,255,255,.16); stroke-width: 5; stroke-linecap: round; stroke-dasharray: 1 13; } #uPath .up-trail line.on { stroke: rgba(20,240,192,.55); }
    #uPath .up-n { position: absolute; width: 66px; height: 66px; margin: -33px 0 0 -33px; padding: 0; border: 0; border-radius: 20px; transform: rotate(45deg); display: grid; place-items: center; cursor: pointer; transition: transform .2s; }
    #uPath .up-n > .up-g { position: absolute; inset: 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; line-height: 0; } #uPath .up-n > .up-g .lxw { width: 28px !important; height: 28px !important; vertical-align: 0 !important; } #uPath .up-n > .up-g svg.lx { width: 100%; height: 100%; }
    #uPath .up-n.done { background: rgba(18,52,62,.9); border: 1.5px solid rgba(20,240,192,.65); box-shadow: 0 0 18px rgba(20,240,192,.28); color: #14f0c0; }
    #uPath .up-n.cur { background: linear-gradient(135deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1a1433; box-shadow: 0 0 0 8px rgba(167,139,250,.2), 0 0 36px rgba(167,139,250,.65); animation: upGlow 2.2s ease-in-out infinite; }
    #uPath .up-n.cur svg.lx { color: #1a1433 !important; }
    #uPath .up-n.lock { background: rgba(38,34,68,.88); border: 1.5px solid rgba(255,255,255,.12); cursor: default; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); } #uPath .up-n.lock svg.lx { color: rgba(255,255,255,.35) !important; }
    #uPath .up-n:not(.lock):active { transform: rotate(45deg) scale(.94); }
    #uPath .up-n i { position: absolute; right: -6px; bottom: -6px; transform: rotate(-45deg); width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; font: 700 12px Inter, sans-serif; font-style: normal; }
    #uPath .up-ok { background: #14f0c0; color: #0d1426; } #uPath .up-n i .lxw { width: 13px !important; height: 13px !important; vertical-align: 0 !important; color: inherit !important; } #uPath .up-n i svg.lx { width: 100%; height: 100%; color: inherit !important; } #uPath .up-lk { background: rgba(23,20,46,.9); border: 1px solid rgba(255,255,255,.2); } #uPath .up-lk .lxw { width: 12px !important; height: 12px !important; }
    @keyframes upGlow { 50% { box-shadow: 0 0 0 12px rgba(167,139,250,.12), 0 0 48px rgba(125,211,252,.7); } }
    #uPath .up-l { position: absolute; max-width: calc(50% - 20px); font: 600 14px Inter, system-ui, sans-serif; line-height: 1.25; } #uPath .up-l.l { text-align: right; }
    #uPath .up-l small { display: block; margin-top: 3px; font-weight: 500; font-size: 12px; color: rgba(255,255,255,.55); } #uPath .up-l.cur small { color: #c4b5fd; } #uPath .up-l.done small { color: #14f0c0; } #uPath .up-l.lock { opacity: .5; }
    #uPath .up-foot { flex: none; width: 100%; max-width: 560px; margin: 0 auto; padding: 12px 16px calc(14px + env(safe-area-inset-bottom, 0px)); }
    #uPath .up-go { width: 100%; min-height: 54px; border: 0; border-radius: 18px; font: 700 16px Inter, system-ui, sans-serif; color: #1c1838; cursor: pointer; background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); }
    #view .us-dot.lock { opacity: .4; cursor: default; } #view .us-dot.lock:hover { transform: none; }
    @media (prefers-reduced-motion: reduce) { #uPath .up-n.cur { animation: none; } }`; document.head.appendChild(st); }
  /* Lana 12-24: on the «Слова» step the 3 buttons (Показати всі переклади · Я знаю всі слова · Додати всі до вивчення) live in ONE
     plashka pinned in the steps bar: «Усі слова ▾» opens them, the list of words is the only thing that scrolls. The real buttons are
     moved (not copied), so their handlers keep working. */
  function wordBar() {
    const st = document.querySelector("#view > .u-steps"), P = document.getElementById("unitPanel"); if (!st || !P) return;
    const rv = P.querySelector("#reveal"); if (!rv) return;
    const grp = rv.parentElement, row = grp.parentElement; let bar = st.querySelector(".us-acts"); if (bar) bar.remove();
    bar = document.createElement("div"); bar.className = "us-acts";
    bar.innerHTML = `<button class="us-tog" aria-expanded="false"><span>Усі слова</span><i>▾</i></button><div class="us-btns"></div>`;
    const box = bar.querySelector(".us-btns"); [...grp.children].forEach(b => { b.classList.remove("small"); box.appendChild(b); });
    st.appendChild(bar); row.classList.add("us-left");
    const tog = bar.querySelector(".us-tog"), set = on => { bar.classList.toggle("open", on); tog.setAttribute("aria-expanded", on); };
    tog.addEventListener("click", () => set(!bar.classList.contains("open")));
    box.addEventListener("click", () => setTimeout(() => set(false), 350));
  }
  addEventListener("hashchange", () => { if (!/^#u-/.test(location.hash)) document.documentElement.classList.remove("u-flow"); });
  { const st = document.createElement("style"); st.textContent = `
    /* focused topic flow: like the lesson player — no app header/menu, a top bar with ✕ + numbered steps, a big «Далі» at the bottom */
    html.u-flow #view > .m-head, html.u-flow #mBar, html.u-flow #mFade, html.u-flow #view > .back, html.u-flow #view > .unit-head { display: none !important; }
    html.u-flow #view { padding-top: 0 !important; }
    #view > .u-steps { position: sticky; top: 0; z-index: 30; margin: 0 calc(-1 * var(--m-gut, 16px)) 16px; padding: calc(10px + env(safe-area-inset-top, 0px)) 16px 12px;
      background: rgba(22,20,38,.82); backdrop-filter: blur(20px) saturate(1.3); -webkit-backdrop-filter: blur(20px) saturate(1.3); border-bottom: 1px solid rgba(255,255,255,.1); }
    #view .us-top { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
    #view .us-x { flex: none; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: rgba(255,255,255,.85); font-size: 15px; cursor: pointer; }
    #view .us-t { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 17px Inter, system-ui, sans-serif; color: #fff; }
    #view .us-row { display: flex; align-items: center; }
    #view .us-dot { flex: none; width: 30px; height: 30px; padding: 0; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid rgba(255,255,255,.28); background: rgba(255,255,255,.06); color: rgba(255,255,255,.8); font: 700 13px Inter, system-ui, sans-serif; cursor: pointer; transition: transform .2s, background .2s; }
    #view .us-dot.past { background: rgba(167,139,250,.22); border-color: rgba(167,139,250,.55); color: #fff; }
    #view .us-dot:hover { transform: scale(1.08); }
    #view .us-dot.on { width: 38px; height: 38px; border: 0; color: #1c1838; font-size: 15px; background: linear-gradient(135deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); box-shadow: 0 0 0 4px rgba(167,139,250,.22), 0 6px 16px rgba(125,211,252,.3); }
    #view .us-ln { flex: 1 1 0; min-width: 2px; height: 2px; margin: 0 2px; border-radius: 2px; background: rgba(255,255,255,.18); }
    #view .us-cap { margin-top: 10px; text-align: center; font: 500 13px Inter, system-ui, sans-serif; color: rgba(255,255,255,.65); } #view .us-cap b { color: #fff; font-weight: 700; }
    /* Lana 12-24: the topic flow gets its OWN calm background (our aurora glass style) instead of the busy city */
    html.u-flow body::after { content: ""; position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background: radial-gradient(70% 45% at 15% 0%, rgba(167,139,250,.45), transparent 70%), radial-gradient(60% 40% at 100% 35%, rgba(94,234,212,.3), transparent 70%),
        radial-gradient(70% 45% at 30% 100%, rgba(125,211,252,.3), transparent 70%), linear-gradient(180deg, #17142e, #100e22 55%, #0d1426); }
    html.u-flow #view > .panel { background: rgba(255,255,255,.06) !important; border: 1px solid rgba(255,255,255,.12) !important; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-radius: 24px; }
    html.u-flow #view > .u-steps, html.u-flow #unitFoot { background: rgba(23,20,46,.62) !important; }
    #view .us-acts { margin-top: 12px; }
    #view .us-tog { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 40px; border-radius: 14px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.08); color: #fff; font: 600 14px Inter, system-ui, sans-serif; cursor: pointer; }
    #view .us-tog i { font-style: normal; transition: transform .25s; } #view .us-acts.open .us-tog i { transform: rotate(180deg); }
    #view .us-btns { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; max-height: 0; overflow: hidden; opacity: 0; transition: max-height .3s, opacity .25s, margin .3s; }
    #view .us-acts.open .us-btns { max-height: 140px; opacity: 1; margin-top: 10px; }
    #view .us-btns .btn { min-height: 48px; margin: 0; padding: 6px 8px; justify-content: center; text-align: center; white-space: normal; line-height: 1.2; font-size: 13px; border-radius: 14px; }
    #view .us-left { margin-bottom: 16px !important; } #view .us-left > .hint { flex: 1 1 100%; }
    @media (max-width: 359px) { #view .us-dot { width: 26px; height: 26px; font-size: 12px; } #view .us-dot.on { width: 32px; height: 32px; font-size: 13px; } }
    /* big «Далі» at the bottom, always reachable */
    html.u-flow #unitFoot { position: sticky; bottom: 0; z-index: 30; margin: 16px calc(-1 * var(--m-gut, 16px)) 0 !important; padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px)) !important; display: flex; gap: 10px; align-items: center; flex-wrap: wrap;
      background: rgba(22,20,38,.82); backdrop-filter: blur(20px) saturate(1.3); -webkit-backdrop-filter: blur(20px) saturate(1.3); border-top: 1px solid rgba(255,255,255,.1); }
    html.u-flow #unitFoot .uf-sp { display: none; }
    html.u-flow #unitFoot .btn.accent { flex: 1 1 auto; min-height: 50px; justify-content: center; border-radius: 16px; font-size: 16px; }
    html.u-flow #unitFoot .btn.ghost { flex: none; min-height: 50px; border-radius: 16px; }
    html.u-flow #unitFoot #checkAllEx, html.u-flow #unitFoot .uf-score { flex: 1 1 100%; justify-content: center; }
    /* desktop: the same focused flow, centred */
    @media (min-width: 721px) { html.u-flow #view > .u-steps, html.u-flow #view > .panel, html.u-flow #unitFoot { max-width: 860px; margin-left: auto !important; margin-right: auto !important; }
      #view > .u-steps { margin-left: 0; margin-right: 0; border-radius: 0 0 22px 22px; padding: 16px 24px 14px; }
      #view .us-dot { width: 34px; height: 34px; font-size: 14px; } #view .us-dot.on { width: 42px; height: 42px; font-size: 16px; }
      html.u-flow #unitFoot { border-radius: 22px 22px 0 0; padding: 14px 24px !important; } }`; document.head.appendChild(st); }
  /* Lana 12-24: the lesson (topic) page shows only the part she opened — no «← Попередня»/«Наступна» buttons and no row of tags
     (Текст · Слова · Фрази · Граматика · Вправи · Ігри · Вимова · Тест). The tabs stay in the DOM (hidden), so the footer «← Назад» /
     «Далі: …» still walks through every part, and «Засвітити будинок уроку» + the home/back links stay. Phone and desktop alike. */
  { const st = document.createElement("style"); st.textContent = `#view .unit-head > .row:has(> [data-go^="u-"]), #view .tabs[role="tablist"]:has(> [data-go^="u-"]) { display: none !important; } #view .tabs[role="tablist"]:has(> [data-go^="u-"]) + #unitPanel { margin-top: 16px !important; }`; document.head.appendChild(st); }
  /* daily test 12-24: sheets and overlays must not stay over the NEXT page (back gesture or any navigation).
     «Активні дні» (#bdSheet), the tour (#tourOv) and tips (#tipOv), the «не вистачає» window (.wd-msg), the wardrobe (#wdOv),
     the delete-account confirm (#delOv) and the lessons sheet (#lpSheet) close when the page changes. The sign-out lock (#outOv) stays. */
  addEventListener("hashchange", () => {
    if (document.getElementById("tourOv")) { document.getElementById("tourOv").remove(); try { localStorage.setItem("lana-onb", "1"); } catch (e) {} }
    ["bdSheet", "tipOv", "wdOv", "delOv"].forEach(id => { const el = document.getElementById(id); if (el) el.remove(); });
    document.querySelectorAll(".wd-msg:not(#wdMsg)").forEach(el => el.remove());
    const lp = document.getElementById("lpSheet"); if (lp) lp.className = "";
    document.querySelectorAll(".ws-back.on").forEach(m => m.classList.remove("on")); // «Правило» (#ruleModal) and other .ws-back windows (daily test 12-28)
  });
  // a tap on the dim area around a .ws-back window closes it (capture, so nothing under it can swallow the tap)
  document.addEventListener("pointerdown", e => { const m = e.target.closest && e.target.closest(".ws-back.on"); if (m && !e.target.closest(".ws")) { m.classList.remove("on"); e.preventDefault(); } }, true);
  // a double tap on a locked hero opened two «не вистачає» windows, so one ✕ seemed not to close it: keep only the newest
  new MutationObserver(() => { const all = [...document.querySelectorAll(".wd-msg:not(#wdMsg)")]; all.slice(0, -1).forEach(o => o.remove()); }).observe(document.body, { childList: true, subtree: true });
  { const st = document.createElement("style"); st.textContent = `@media (min-width: 721px) { #mName { position: fixed; inset: 0; z-index: 2147483300; display: grid; place-items: center; padding: 16px; background: rgba(8,8,18,.72); } #mName .mn-card { width: 100%; max-width: 380px; box-sizing: border-box; padding: 22px 18px 18px; border-radius: 28px; background: rgba(28,25,52,.92); border: 1px solid rgba(255,255,255,.18); color: #fff; text-align: center; } #mName .mn-logo { width: 56px; height: 56px; margin: 0 auto 10px; border-radius: 16px; overflow: hidden; } #mName .mn-logo svg { width: 100%; height: 100%; display: block; } #mName h3 { margin: 0 0 14px; font: 500 18px Unbounded, Montserrat, sans-serif; } #mName p { margin: 16px 0 8px; font-size: 14px; opacity: .8; } #mName input { width: 100%; box-sizing: border-box; height: 50px; padding: 0 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; font: 500 17px Inter, sans-serif; text-align: center; } #mName .mn-g { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 18px; } #mName .mn-g button, .m-tb { height: 44px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: #fff; font: 600 14px Inter, sans-serif; cursor: pointer; } #mName .mn-g button[aria-pressed="true"], .m-tb.on { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1c1838; border-color: transparent; } #mName .mh-btn3d { position: relative; display: block; width: 100%; padding: 15px; border: 1px solid rgba(255,255,255,.55); border-radius: 999px; background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #9fe0d4); color: #1c1838; font: 600 16px Unbounded, Montserrat, sans-serif; cursor: pointer; box-shadow: 0 10px 26px -12px rgba(167,139,250,.9), inset 0 1px 0 rgba(255,255,255,.6); } }`; document.head.appendChild(st); } // name card on the computer too (12-27)
  A.MOBILE = { open, phone };
  if (/^#(me|all|learn|practice)$/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
