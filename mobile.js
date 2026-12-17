/* mobile.js — Lailish on a phone (≤720px), Lana 12-17 (v2, after her reference apps):
   simple app layout, one thing per card, everything in order.
   Home: greeting header → city + mascot → «Продовжити» card → today's progress ring → plan list → 2-column section tiles.
   Bottom tab bar with an active pill: Головна · Уроки · Lailish logo (all pages) · Прогрес · Профіль.
   #me = progress screen, #all = profile + every page as tidy lists. Desktop is untouched. */
(() => {
  const A = window.APP; if (!A) return;
  const PH = "(max-width: 720px)", phone = () => matchMedia(PH).matches, esc = A.esc;
  const LOGO = '<svg viewBox="0 0 26 26" aria-hidden="true" fill="currentColor"><circle cx="7" cy="7" r="4.4"/><circle cx="19" cy="7" r="4.4"/><circle cx="7" cy="19" r="4.4"/><circle cx="19" cy="19" r="4.4"/><rect x="9" y="9" width="8" height="8" rx="1"/></svg>';
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    levels: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    me: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    all: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  const LVC = { A1: "#facc15", A2: "#fb923c", B1: "#ef4444", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const LVI = { A1: "#3a2c00", A2: "#3b1600", B1: "#fff", B2: "#fff", C1: "#fff", C2: "#fff" };
  const S = () => A.S, lvl = () => { try { return (A.gLevel && A.gLevel()) || "A1"; } catch (e) { return "A1"; } };
  const name = () => (S().profile && S().profile.name) || "Лана";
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
  @media ${PH} {
    body { padding: 0 0 calc(92px + env(safe-area-inset-bottom, 0px)) !important; }
    .frame { padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: none !important; gap: 0 !important; min-height: 100dvh; }
    .frame::before, .frame::after { display: none !important; }
    .stage, .stage.inner { outline: none !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
    .stage.inner { min-height: calc(100dvh - 92px) !important; }
    .stage.inner #view { padding-top: calc(16px + env(safe-area-inset-top, 0px)) !important; }
    .frame > .main > .top, header.top, .rail { display: none !important; }
    body.playing #mBar { display: none !important; }

    /* ---- bottom tab bar: icons, active pill, logo in the middle ---- */
    #mBar { display: grid; grid-template-columns: repeat(5, 1fr); align-items: center; position: fixed; z-index: 250; left: 12px; right: 12px; bottom: calc(10px + env(safe-area-inset-bottom, 0px)); height: 70px; padding: 0 6px; border-radius: 26px;
      background: rgba(20,19,36,.92); border: 1px solid rgba(255,255,255,.16); backdrop-filter: blur(22px) saturate(170%); -webkit-backdrop-filter: blur(22px) saturate(170%); box-shadow: 0 18px 40px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.14); }
    #mBar > button { justify-self: center; position: relative; width: 64px; height: 54px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; padding: 0; border: 0; border-radius: 18px; background: none; color: rgba(255,255,255,.6); font: 600 10.5px Inter, system-ui, sans-serif; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: background .25s, color .25s; }
    #mBar > button svg { width: 22px; height: 22px; flex: none; }
    #mBar > button span { white-space: nowrap; }
    #mBar > button[aria-current="true"] { background: linear-gradient(135deg, rgba(167,139,250,.34), rgba(94,234,212,.22)); color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
    #mBar .mb-logo { width: 64px; height: 70px; }
    #mBar .mb-logo i { width: 54px; height: 54px; margin-top: -30px; border-radius: 19px; display: grid; place-items: center; color: #17142b;
      background: linear-gradient(135deg,#a78bfa,#7dd3fc 55%,#5eead4); border: 3px solid rgba(20,19,36,.95); box-shadow: 0 10px 24px rgba(125,211,252,.4); transition: transform .25s; }
    #mBar .mb-logo i svg { width: 26px; height: 26px; }
    #mBar .mb-logo[aria-expanded="true"] i { transform: rotate(45deg) scale(.94); }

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
    .mh-top { position: relative; z-index: 2; display: flex; align-items: center; gap: 12px; padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 0; }
    .mh-ava { width: 46px; height: 46px; flex: none; border-radius: 50%; display: grid; place-items: center; font: 600 18px Unbounded, sans-serif; color: #17142b; background: linear-gradient(135deg,#a78bfa,#7dd3fc 55%,#5eead4); border: 2px solid rgba(255,255,255,.7); cursor: pointer; }
    .mh-hi { flex: 1; min-width: 0; text-shadow: 0 2px 10px rgba(0,0,0,.6); } .mh-hi b { display: block; font: 500 17px Unbounded, Montserrat, sans-serif; } .mh-hi small { font-size: 12.5px; opacity: .85; }
    .mh-lv { flex: none; padding: 5px 11px; border-radius: 999px; font: 700 13px Inter, sans-serif; border: 0; cursor: pointer; }
    .mh-ic { flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.25); background: rgba(20,19,36,.55); color: #fff; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); cursor: pointer; } .mh-ic svg { width: 20px; height: 20px; }
    .mh-city { height: 30vh; min-height: 200px; }
    .mh-body { position: relative; padding: 0 14px 18px; }
    .mh-body::before { content: ""; position: absolute; z-index: -1; left: 0; right: 0; top: 60px; bottom: -200px; background: linear-gradient(180deg, rgba(14,13,26,0), rgba(14,13,26,.92) 90px, #0e0d1a 220px); pointer-events: none; }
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
    .mh-step.lock { opacity: .5; }
    .mh-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .mh-tile { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; min-height: 108px; padding: 14px; border-radius: 24px; border: 1px solid rgba(255,255,255,.1); color: #fff; font: inherit; text-align: left; cursor: pointer; background: var(--tb, rgba(26,24,46,.88)); }
    .mh-tile i { font-style: normal; width: 44px; height: 44px; border-radius: 15px; display: grid; place-items: center; font-size: 22px; background: rgba(255,255,255,.18); }
    .mh-tile b { font-size: 14.5px; font-weight: 600; line-height: 1.2; } .mh-tile small { font-size: 11.5px; opacity: .75; margin-top: -6px; }
    .robot-host.floating { width: 112px !important; top: calc(76px + env(safe-area-inset-top, 0px)) !important; left: auto !important; right: 6vw !important; }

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

    /* ---- character picker: two columns, one group at a time ---- */
    .m-gtabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 14px 0 4px; } .m-gtabs::-webkit-scrollbar { display: none; }
    .m-gtabs button { flex: none; padding: 8px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font: 500 13px Inter, sans-serif; cursor: pointer; }
    .m-gtabs button[aria-pressed="true"] { background: var(--grad, linear-gradient(135deg,#a78bfa,#5eead4)); color: #17142b; border-color: transparent; }
    .m-ghide { display: none !important; } .m-gs { display: none; } .m-gtabs ~ h2.m-gh { display: none !important; }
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
  }`;
  document.head.appendChild(css);

  /* ---------- pages: all of them, for the logo sheet and the profile screen ---------- */
  const PAGES = [
    ["home", "🏠", "Головна"], ["play", "🎮", "Грати в місті"], ["teacher", "👩‍🏫", "Уроки з тічером"], ["levels", "📘", "Уроки A1–C2"],
    ["today", "📅", "Мій день"], ["review", "🔁", "Повторення"], ["phrases", "🧩", "Фрази"], ["bank", "📚", "Банк слів"],
    ["chat", "💬", "Практика"], ["hear", "🎧", "Слухати"], ["me", "📊", "Мій прогрес"], ["history", "🕘", "Моя історія"],
    ["mascot", "🤖", "Персонаж"], ["shop", "🪙", "Монети й зірки"], ["all", "👤", "Профіль"], ["settings", "⚙️", "Налаштування"]
  ];

  /* ---------- bottom bar ---------- */
  const bar = document.createElement("nav"); bar.id = "mBar"; bar.setAttribute("aria-label", "Меню");
  bar.innerHTML = `<button data-m="home">${I(IC.home)}<span>Головна</span></button><button data-m="levels">${I(IC.levels)}<span>Уроки</span></button>
    <button class="mb-logo" data-m="menu" aria-expanded="false" aria-label="Lailish: усі сторінки"><i>${LOGO}</i></button>
    <button data-m="me">${I(IC.me)}<span>Прогрес</span></button><button data-m="all">${I(IC.all)}<span>Профіль</span></button>`;
  const sheet = document.createElement("div"); sheet.id = "mSheet"; sheet.innerHTML = `<div class="ms-bg"></div><div class="ms-card" role="dialog" aria-label="Усі сторінки"></div>`;
  document.body.append(sheet, bar);
  const curView = () => { const r = A.route ? A.route() : {}; const v = r.view || "home";
    if (v === "level" || v === "unit" || v === "leveltest" || (A.C && A.C.levels.some(l => l.id === v))) return "levels";
    const HT = { vocab: "bank", practice: "chat", day: "today", guide: "start" }; let hub = null; try { for (const [k, list] of Object.entries(A.HUBS || {})) if (list.some(([id]) => id.split("~")[0] === v)) { hub = k; break; } } catch (e) {}
    return HT[hub] || v; };
  const fillSheet = () => { const cur = curView();
    sheet.querySelector(".ms-card").innerHTML = `<div class="ms-h">Усе в Lailish</div><div class="ms-grid">${PAGES.map(([id, e, t]) => `<button data-go="${id}" aria-current="${cur === id}"><i>${e}</i>${t}</button>`).join("")}</div>`; };
  const open = v => { if (v) fillSheet(); sheet.classList.toggle("on", v); bar.querySelector(".mb-logo").setAttribute("aria-expanded", v); };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; const m = b.dataset.m;
    if (m === "menu") { open(!sheet.classList.contains("on")); return; } open(false); A.go(m); });
  sheet.addEventListener("click", e => { if (e.target.classList.contains("ms-bg")) return open(false); const g = e.target.closest("[data-go]"); if (g) { open(false); A.go(g.dataset.go); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) open(false); });
  const syncBar = () => { const cur = curView(), tab = ["home", "levels", "me", "all"].includes(cur) ? cur : null; bar.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-current", b.dataset.m === tab)); };

  /* ---------- home ---------- */
  const steps = hp => [...hp.querySelectorAll(".hp-steps li > button")].map(b => ({ go: b.dataset.go, ico: (b.querySelector(".hp-ico") || {}).textContent || "•", t: (b.querySelector(".hp-t b") || {}).textContent || "", sub: [...b.querySelectorAll(".hp-t small")].pop()?.textContent || "", ok: b.classList.contains("ok"), lock: b.classList.contains("lock"), cur: !!b.closest(".hp-cur") }));
  function homeApp() {
    const home = document.querySelector("#view .home2"); if (!home || home.querySelector("#mHome")) return; const hp = home.querySelector(":scope > .hp"); if (!hp) return;
    const st = steps(hp), doneN = st.filter(s => s.ok).length, cur = st.find(s => s.cur), w = wallet(), d = due(), lv = lvl(), nm = name(), night = A.City && A.City.isNight && A.City.isNight();
    const streak = txt("streakTxt").replace(/^Серія:\s*/, "") || "0 днів";
    const tiles = [["play", "🎮", "Грати в місті", "райони A1–C2", "linear-gradient(150deg,#0ea5e9,#6366f1)"], ["teacher", "👩‍🏫", "Уроки з тічером", "наші теми й слова", "linear-gradient(150deg,#f59e0b,#ef4444)"],
      ["phrases", "🧩", "Фрази цілком", "жива розмовна", "linear-gradient(150deg,#10b981,#0d9488)"], ["hear", "🎧", "Слухати", "історії й сцени", "linear-gradient(150deg,#ec4899,#8b5cf6)"]];
    const m = document.createElement("div"); m.id = "mHome";
    m.innerHTML = `<div class="mh-top"><button class="mh-ava" data-go="all" aria-label="Профіль">${esc(nm[0].toUpperCase())}</button>
        <div class="mh-hi"><b>${night ? "Добрий вечір" : "Привіт"}, ${esc(nm)} 👋</b><small>${esc(new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }))}</small></div>
        <button class="mh-lv" data-go="me" style="background:${LVC[lv]};color:${LVI[lv]}">${lv}</button><button class="mh-ic" data-go="settings" aria-label="Налаштування">${I(IC.gear)}</button></div>
      <div class="mh-city" aria-hidden="true"></div>
      <div class="mh-body">
        ${cur ? `<button class="mh-go" data-go="${esc(cur.go)}"><span class="g-ico">${esc(cur.ico)}</span><span class="g-t"><small>Продовжити · крок ${st.indexOf(cur) + 1} з ${st.length}</small><b>${esc(cur.t)}</b><em>${esc(cur.sub)}</em></span><span class="g-btn">▶</span></button>`
          : `<button class="mh-go" data-go="play"><span class="g-ico">🎉</span><span class="g-t"><small>План на сьогодні виконано</small><b>Грати в місті</b><em>або відпочити</em></span><span class="g-btn">▶</span></button>`}
        <div class="mc mh-day">${ring(doneN / Math.max(1, st.length), 84, 9, `${doneN}/${st.length}`)}<div class="d-t"><b>Сьогодні</b><small>${doneN === st.length ? "усе виконано 🎉" : `ще ${st.length - doneN} ${plural(st.length - doneN, "крок", "кроки", "кроків")} до плану`}</small>
          <div class="mh-chips"><button data-go="review" class="${d ? "hot" : ""}">🔁 ${d ? d + " на повторення" : "повторено ✓"}</button><button data-go="me">🔥 ${esc(streak)}</button><button data-go="shop">🪙 ${w.coins}</button></div></div></div>
        <div class="mc-h"><b>Мій план</b><button data-go="today">Мій день ›</button></div>
        <div class="mh-plan">${st.map((s, i) => `<button class="mh-step ${s.ok ? "ok" : ""} ${s.cur ? "cur" : ""} ${s.lock ? "lock" : ""}" data-go="${esc(s.go)}"><span class="s-ico">${esc(s.ico)}</span><span class="s-t"><b>${esc(s.t)}</b><small>${esc(s.lock ? "після кроку " + i : s.sub)}</small></span><span class="s-st">${s.ok ? "✓" : s.lock ? "🔒" : i + 1}</span></button>`).join("")}</div>
        <div class="mc-h"><b>Розділи</b><button data-m-open>Усе ›</button></div>
        <div class="mh-tiles">${tiles.map(([go, e, t, s, bg]) => `<button class="mh-tile" data-go="${go}" style="--tb:${bg}"><i>${e}</i><b>${t}</b><small>${s}</small></button>`).join("")}</div>
      </div>`;
    home.classList.add("m-app"); home.prepend(m);
    m.addEventListener("click", e => { if (e.target.closest("[data-m-open]")) { open(true); return; } const g = e.target.closest("[data-go]"); if (g) { e.stopPropagation(); A.go(g.dataset.go); } });
  }

  /* ---------- #me: progress ---------- */
  A.EXTRA.me = host => {
    const s = S(), lv = lvl(), w = wallet(), d = due(), all = Object.values(s.words || {}), mastered = all.filter(x => x.box >= (A.MASTER || 5)).length;
    const units = A.C.levels.flatMap(l => l.units), doneU = units.filter(u => ((s.units[u.id] || {}).best || 0) >= 70).length, pct = Math.round(doneU / Math.max(1, units.length) * 100);
    const dd = (s.days || {})[A.today()] || {}, rev = dd.rev || 0, goal = s.goal || 15, ORD = A.C.levels.map(l => l.id), myI = ORD.indexOf(lv);
    const streak = txt("streakTxt").replace(/^Серія:\s*/, "") || "0 днів";
    host.innerHTML = `<h1 class="mp-title">Мій прогрес</h1>
      <div class="mc mp-hero">${ring(Math.min(1, rev / goal), 96, 10, `${rev}/${goal}`)}<div class="h-t"><small>Мета на сьогодні</small><b>${rev >= goal ? "Виконано 🎉" : `ще ${goal - rev} ${plural(goal - rev, "слово", "слова", "слів")}`}</b><small>повтори слова, і кільце заповниться</small></div></div>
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
      <div class="ml"><button data-go="history"><i>🕘</i><span>Моя історія</span><em>›</em></button><button data-go="analysis"><i>📊</i><span>Аналіз знань</span><em>›</em></button><button data-go="cando"><i>🎓</i><span>Я вмію</span><em>›</em></button></div>`;
  };

  /* ---------- #all: profile + every page ---------- */
  A.EXTRA.all = host => {
    const lv = lvl(), w = wallet(), nm = name();
    const list = (t, rows) => `<div class="mc-h"><b>${t}</b></div><div class="ml">${rows.map(([go, e, l]) => `<button data-go="${go}"><i>${e}</i><span>${l}</span><em>›</em></button>`).join("")}</div>`;
    host.innerHTML = `<h1 class="mp-title">Профіль</h1>
      <div class="mc"><div class="mpf"><span class="mh-ava">${esc(nm[0].toUpperCase())}</span><div style="flex:1"><b>${esc(nm)}</b><small>Мій рівень зараз</small></div><span class="mh-lv" style="background:${LVC[lv]};color:${LVI[lv]}">${lv}</span></div>
        <div class="mpf-w"><button data-go="shop">🪙 ${w.coins}</button><button data-go="shop">⭐ ${w.stars}</button><button data-go="mascot">🤖 Персонаж</button></div></div>
      ${list("Вчитися", [["levels", "📘", "Уроки A1–C2"], ["today", "📅", "Мій день"], ["teacher", "👩‍🏫", "Уроки з тічером"], ["phrases", "🧩", "Фрази цілком"], ["review", "🔁", "Повторення"]])}
      ${list("Грати й практикуватись", [["play", "🎮", "Грати в місті"], ["chat", "💬", "Практика й чат"], ["hear", "🎧", "Слухати"], ["bank", "📚", "Банк слів"]])}
      ${list("Я", [["account", "👤", "Акаунт"], ["settings", "⚙️", "Налаштування"], ["help", "📖", "Довідка"], ["start", "❓", "Як почати"]])}`;
  };

  /* ---------- character picker: group tabs ---------- */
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

  let q = 0; const tick = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; syncBar(); if (phone()) { homeApp(); pickerTabs(); } }); };
  const v = document.getElementById("view"); if (v) new MutationObserver(tick).observe(v, { childList: true, subtree: true });
  addEventListener("hashchange", () => { open(false); tick(); }); setTimeout(tick, 300);
  matchMedia(PH).addEventListener && matchMedia(PH).addEventListener("change", () => A.render && A.render());
  A.MOBILE = { open, phone };
  if (/^#(me|all)$/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
