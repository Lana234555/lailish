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
    #mBar > button[aria-current="true"] { background: linear-gradient(135deg, rgba(167,139,250,.34), rgba(94,234,212,.22)); color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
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
    .robot-host.floating:not(.moved):not(.dragging) { top: calc(150px + env(safe-area-inset-top, 0px)) !important; left: auto !important; right: 6vw !important; bottom: auto !important; }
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
    .m-head > nav.subnav.side::-webkit-scrollbar { display: none; }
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
    ["mascot", "🤖", "Персонаж"], ["shop", "🪙", "Монети й зірки"], ["all", "👤", "Профіль"], ["settings", "⚙️", "Налаштування"]
  ];

  /* ---------- bottom bar ---------- */
  const bar = document.createElement("nav"); bar.id = "mBar"; bar.setAttribute("aria-label", "Меню");
  bar.innerHTML = `<button data-m="home">${I(IC.home)}<span>Головна</span></button><button data-m="levels">${I(IC.levels)}<span>Уроки</span></button>
    <button class="mb-logo" data-m="menu" aria-expanded="false" aria-label="Lailish: усі сторінки"><i>${LOGO2}</i></button>
    <button data-m="me">${I(IC.me)}<span>Прогрес</span></button><button data-m="all">${I(IC.all)}<span>Профіль</span></button>`;
  const sheet = document.createElement("div"); sheet.id = "mSheet"; sheet.innerHTML = `<div class="ms-bg"></div><div class="ms-card" role="dialog" aria-label="Усі сторінки"></div>`;
  document.body.append(sheet, bar);
  const curView = () => { const r = A.route ? A.route() : {}; const v = r.view || "home";
    if (v === "level" || v === "unit" || v === "leveltest" || (A.C && A.C.levels.some(l => l.id === v))) return "levels";
    const HT = { vocab: "bank", practice: "chat", day: "today", guide: "start" }; let hub = null; try { for (const [k, list] of Object.entries(A.HUBS || {})) if (list.some(([id]) => id.split("~")[0] === v)) { hub = k; break; } } catch (e) {}
    return HT[hub] || v; };
  const fillSheet = () => { const cur = curView();
    sheet.querySelector(".ms-card").innerHTML = `<div class="ms-h" style="display:flex;justify-content:space-between;align-items:center">Усе в Lailish<button data-quick style="border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:7px 12px;font:600 12.5px Inter,sans-serif">🔊 Звук · 🌗 День/ніч</button></div><div class="ms-grid">${PAGES.map(([id, e, t]) => `<button data-go="${id}" aria-current="${cur === id}"><i>${e}</i>${t}</button>`).join("")}</div>`; };
  const open = v => { if (v) fillSheet(); sheet.classList.toggle("on", v); bar.querySelector(".mb-logo").setAttribute("aria-expanded", v); };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; const m = b.dataset.m;
    if (m === "menu") { open(!sheet.classList.contains("on")); return; } open(false); A.go(m); });
  sheet.addEventListener("click", e => { if (e.target.classList.contains("ms-bg")) return open(false); if (e.target.closest("[data-quick]")) { open(false); quick(); return; } const g = e.target.closest("[data-go]"); if (g) { open(false); A.go(g.dataset.go); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) open(false); });
  const syncBar = () => { const cur = curView(), tab = ["home", "levels", "me", "all"].includes(cur) ? cur : null; bar.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-current", b.dataset.m === tab)); };

  /* ---------- home ---------- */
  const steps = hp => [...hp.querySelectorAll(".hp-steps li > button")].map(b => ({ go: b.dataset.go, ico: ((b.querySelector(".hp-ico") || {}).innerHTML || "").trim() || "•", t: (b.querySelector(".hp-t b") || {}).textContent || "", sub: [...b.querySelectorAll(".hp-t small")].pop()?.textContent || "", ok: b.classList.contains("ok"), lock: b.classList.contains("lock"), cur: !!b.closest(".hp-cur") }));
  function homeApp() {
    const home = document.querySelector("#view .home2"); if (!home || home.querySelector("#mHome")) return; const hp = home.querySelector(":scope > .hp"); if (!hp) return;
    const st = steps(hp), doneN = st.filter(s => s.ok).length, cur = st.find(s => s.cur), w = wallet(), d = due(), lv = lvl(), nm = name(), night = A.City && A.City.isNight && A.City.isNight();
    const streak = txt("streakTxt").replace(/^Серія:\s*/, "") || "0 днів", sN = parseInt(streak, 10) || 0;
    const rev = ((S().days || {})[A.today()] || {}).rev || 0, goal = S().goal || 15;
    const tiles = [["play", "🎮", "Грати в місті", "райони A1–C2", "#38bdf8|#818cf8"], ["teacher", "👩‍🏫", "Уроки з тічером", "наші теми й слова", "#fbbf24|#fb7185"],
      ["phrases", "🧩", "Фрази цілком", "жива розмовна", "#34d399|#2dd4bf"], ["hear", "🎧", "Слухати", "історії й сцени", "#f472b6|#a78bfa"]];
    const m = document.createElement("div"); m.id = "mHome";
    m.innerHTML = `<div class="mh-top mh-glass"><button class="mh-ava" data-go="all" aria-label="Профіль">${esc(nm[0].toUpperCase())}<em style="background:${LVC[lv]};color:${LVI[lv]}">${lv}</em></button>
        <div class="mh-hi"><b>${night ? "Добрий вечір" : "Привіт"}, ${esc(nm)} 👋</b><small>${esc(new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }))}</small></div>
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
    host.innerHTML = `<h1 class="mp-title">Мій прогрес</h1>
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
      <div class="ml"><button data-go="history"><i>🕘</i><span>Моя історія</span><em>›</em></button><button data-go="analysis"><i>📊</i><span>Аналіз знань</span><em>›</em></button><button data-go="cando"><i>🎓</i><span>Я вмію</span><em>›</em></button></div>`;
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
    { id: "streak", e: "🔥", t: "Вогник", how: "Займайся щодня без перерви. Рахується твоя найдовша серія.", u: ["день", "дні", "днів"], tiers: [3, 7, 30, 100, 365], v: bestStreak, go: "today", c: ["#fb923c", "#c2410c"] },
    { id: "months", e: "🗓️", t: "Разом з Lailish", how: "Залишайся з Lailish місяць за місяцем.", u: ["місяць", "місяці", "місяців"], tiers: [1, 3, 6, 12, 24], v: monthsWith, go: "home", c: ["#a78bfa", "#6d28d9"] },
    { id: "days", e: "☀️", t: "Активні дні", how: "Кожен день, коли ти щось вчиш, додає один день.", u: ["день", "дні", "днів"], tiers: [7, 30, 100, 200, 365], v: () => Object.keys(S().days || {}).length, go: "today", c: ["#facc15", "#a16207"] },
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
      ${list("Вчитися", [["levels", "📘", "Уроки A1–C2"], ["today", "📅", "Мій день"], ["teacher", "👩‍🏫", "Уроки з тічером"], ["phrases", "🧩", "Фрази цілком"], ["review", "🔁", "Повторення"]])}
      ${list("Грати й практикуватись", [["play", "🎮", "Грати в місті"], ["chat", "💬", "Практика й чат"], ["hear", "🎧", "Слухати"], ["bank", "📚", "Банк слів"]])}
      ${list("Я", [["account", "👤", "Акаунт"], ["settings", "⚙️", "Налаштування"], ["help", "📖", "Довідка"], ["start", "❓", "Як почати"]])}`;
    let k = 0; const bub = host.querySelector(".pf-bub");
    const talk = () => { const t = HELLO[k++ % HELLO.length]; bub.textContent = t; bub.classList.add("on"); clearTimeout(talk.t); talk.t = setTimeout(() => bub.classList.remove("on"), 3200);
      try { if (A.BUDDY && A.BUDDY.say) A.BUDDY.say(t); } catch (e) {} try { A.HERO3D && A.HERO3D.wave && A.HERO3D.wave(); } catch (e) {} };
    host.onclick = e => { if (e.target.closest(".pf-pet")) return talk(); const bd = e.target.closest("[data-bd]"); if (bd) return bdOpen(bd.dataset.bd);
      if (e.target.closest("[data-bd-top]")) return host.querySelector(".bd-grid").scrollIntoView({ behavior: "smooth", block: "center" }); };
    setTimeout(() => { if (host.isConnected && location.hash === "#all") { const t = HELLO[0]; bub.textContent = t; bub.classList.add("on"); setTimeout(() => bub.classList.remove("on"), 3000); } }, 700);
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
  const TITLE_SEL = ":scope > :not(.m-head) :is(h1, .page-h, .mp-title)";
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
    const nav = v.querySelector(":scope > .hub2 > nav.subnav.side"), old = h.querySelector(":scope > nav");
    if (nav) { if (old !== nav) { if (old) old.remove(); h.appendChild(nav); nav.addEventListener("scroll", () => navFade(nav), { passive: true }); }
      requestAnimationFrame(() => { const c = nav.querySelector("[aria-current='true']"); if (c && !nav.dataset.c) { nav.dataset.c = 1; nav.scrollLeft = Math.max(0, c.offsetLeft - nav.offsetLeft - 24); } navFade(nav); }); }
    else if (old && !v.querySelector(":scope > .hub2")) old.remove();
    h.classList.toggle("m-head2", !!h.querySelector(":scope > nav"));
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

  let q = 0; const tick = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; syncBar(); if (phone()) { homeApp(); pickerTabs(); centerTab(); pageHead(); } else { const h = document.querySelector("#view > .m-head"); if (h) { h.remove(); document.getElementById("view").classList.remove("m-has-head"); } } dimNow(); }); };
  const v = document.getElementById("view"); if (v) new MutationObserver(tick).observe(v, { childList: true, subtree: true });
  addEventListener("hashchange", () => { open(false); tick(); }); setTimeout(tick, 300);
  matchMedia(PH).addEventListener && matchMedia(PH).addEventListener("change", () => A.render && A.render());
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
  A.MOBILE = { open, phone };
  if (/^#(me|all)$/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();
