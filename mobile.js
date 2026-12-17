/* mobile.js — Lailish on a phone (≤720px), Lana 12-17:
   no frames (desktop keeps them), the top menu becomes a bottom icon bar with the Lailish logo in the middle
   (the logo opens every page), compact frosted «Грати в місті» / «Уроки з тічером» tiles, «Smart English» as a
   small strip that opens on tap, bigger mascot, character picker in 2 columns split into group tabs,
   and the city game opens step by step (no auto legend, small level chip, no keyboard hint). */
(() => {
  const A = window.APP; if (!A) return;
  const PH = "(max-width: 720px)", phone = () => matchMedia(PH).matches;
  const LOGO = '<svg viewBox="0 0 26 26" aria-hidden="true" fill="currentColor"><circle cx="7" cy="7" r="4.4"/><circle cx="19" cy="7" r="4.4"/><circle cx="7" cy="19" r="4.4"/><circle cx="19" cy="19" r="4.4"/><rect x="9" y="9" width="8" height="8" rx="1"/></svg>';
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    levels: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    review: '<rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10.5A2.5 2.5 0 0 1 21 6.5V17"/><path d="M10.2 10.5l-2.4 3.4h3l-1.6 3.4"/>'
  };
  /* everything the old top menu, the «⋯» tray and the side tiles had, as one grid behind the logo */
  const PAGES = [
    ["home", "🏠", "Головна"], ["play", "🎮", "Грати в місті"], ["teacher", "👩‍🏫", "Уроки з тічером"], ["levels", "📘", "Уроки A1–C2"],
    ["today", "📅", "Мій день"], ["review", "🔁", "Повторення"], ["phrases", "🧩", "Фрази"], ["bank", "📚", "Банк слів"],
    ["chat", "💬", "Практика"], ["hear", "🎧", "Слухати"], ["history", "🕘", "Моя історія"], ["analysis", "📊", "Мій прогрес"],
    ["mascot", "🤖", "Персонаж"], ["shop", "🪙", "Монети й зірки"], ["account", "👤", "Акаунт"], ["settings", "⚙️", "Налаштування"],
    ["start", "❓", "Як почати"], ["help", "📖", "Довідка"]
  ];

  const css = document.createElement("style"); css.id = "mobileCss"; css.textContent = `
  #mBar, #mSheet, .m-hpbar, .m-gtabs { display: none; }
  @media ${PH} {
    /* no frames on the phone: the city and the cards sit edge to edge */
    body { padding: 0 0 calc(86px + env(safe-area-inset-bottom, 0px)) !important; }
    .frame { padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: none !important; gap: 0 !important; min-height: 100dvh; }
    .frame::before, .frame::after { display: none !important; }
    .stage, .stage.inner { outline: none !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
    .stage.inner { min-height: calc(100dvh - 86px) !important; }
    .stage.inner #view { padding-top: calc(16px + env(safe-area-inset-top, 0px)) !important; }
    .frame > .main > .top, header.top { display: none !important; }
    .rail { display: none !important; }
    body.playing #mBar { display: none !important; }

    /* bottom icon bar, logo in the middle */
    #mBar { display: grid; grid-template-columns: repeat(5, 1fr); align-items: end; position: fixed; z-index: 250; left: 10px; right: 10px; bottom: calc(8px + env(safe-area-inset-bottom, 0px)); height: 64px; padding: 0 6px; border-radius: 24px;
      background: rgba(22,22,40,.86); border: 1px solid rgba(255,255,255,.28); backdrop-filter: blur(22px) saturate(180%); -webkit-backdrop-filter: blur(22px) saturate(180%);
      box-shadow: 0 18px 40px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.25); }
    #mBar > button { position: relative; height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; border: 0; background: none; color: rgba(255,255,255,.72); font: 500 10.5px Inter, system-ui, sans-serif; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    #mBar > button svg { width: 23px; height: 23px; }
    #mBar > button[aria-current="true"] { color: #fff; } #mBar > button[aria-current="true"] svg { filter: drop-shadow(0 0 8px rgba(167,139,250,.9)); }
    #mBar > button[aria-current="true"]::before { content: ""; position: absolute; top: 6px; width: 5px; height: 5px; border-radius: 50%; background: #5eead4; box-shadow: 0 0 8px #5eead4; }
    #mBar .mb-rev { color: #fdba74; }
    #mBar .mb-n { position: absolute; top: 7px; left: calc(50% + 6px); min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: #f43f5e; color: #fff; font: 700 10.5px Inter, sans-serif; display: grid; place-items: center; }
    #mBar .mb-n.zero { background: #22c55e; }
    #mBar .mb-logo { align-self: center; height: 64px; }
    #mBar .mb-logo i { width: 58px; height: 58px; margin-top: -26px; border-radius: 20px; display: grid; place-items: center; color: #17142b;
      background: linear-gradient(135deg,#a78bfa,#7dd3fc 55%,#5eead4); border: 3px solid rgba(255,255,255,.75); box-shadow: 0 10px 26px rgba(125,211,252,.45), 0 0 0 5px rgba(22,22,40,.35); transition: transform .25s; }
    #mBar .mb-logo i svg { width: 28px; height: 28px; }
    #mBar .mb-logo[aria-expanded="true"] i { transform: rotate(45deg) scale(.94); }
    #mBar .mb-logo span { margin-top: 2px; font-weight: 600; color: #fff; }

    /* logo sheet: every page as an icon */
    #mSheet { display: block; position: fixed; inset: 0; z-index: 240; pointer-events: none; }
    #mSheet .ms-bg { position: absolute; inset: 0; background: rgba(8,8,18,.6); opacity: 0; transition: opacity .25s; }
    #mSheet .ms-card { position: absolute; left: 10px; right: 10px; bottom: calc(82px + env(safe-area-inset-bottom, 0px)); max-height: calc(100dvh - 120px); overflow: auto; padding: 16px 14px 14px; border-radius: 26px;
      background: rgba(24,22,44,.9); border: 1px solid rgba(255,255,255,.26); backdrop-filter: blur(26px) saturate(180%); -webkit-backdrop-filter: blur(26px) saturate(180%); box-shadow: 0 24px 60px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.22);
      transform: translateY(24px) scale(.97); opacity: 0; transition: transform .3s cubic-bezier(.2,.8,.2,1), opacity .2s; color: #fff; }
    #mSheet.on { pointer-events: auto; } #mSheet.on .ms-bg { opacity: 1; } #mSheet.on .ms-card { transform: none; opacity: 1; }
    .ms-me { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
    .ms-ava { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; background: linear-gradient(135deg,#a78bfa,#5eead4); color: #17142b; }
    .ms-me b { display: block; font-size: 15px; } .ms-me small { font-size: 12px; opacity: .75; }
    .ms-lv { margin-left: auto; padding: 3px 10px; border-radius: 999px; font: 700 12.5px Inter, sans-serif; color: #1b1530; }
    .ms-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .ms-grid button { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 10px 2px 9px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.07); color: #fff; font: 500 11px/1.2 Inter, system-ui, sans-serif; text-align: center; cursor: pointer; }
    .ms-grid button i { font-style: normal; font-size: 24px; line-height: 1; }
    .ms-grid button[aria-current="true"] { border-color: #5eead4; background: rgba(94,234,212,.16); }
    .ms-row { display: flex; gap: 8px; margin-top: 10px; }
    .ms-row button { flex: 1; padding: 10px 6px; border-radius: 14px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #fff; font: 500 12.5px Inter, sans-serif; cursor: pointer; }

    /* home: two compact frosted tiles + the Smart English strip */
    .home.home2 { display: grid !important; grid-template-columns: 1fr 1fr; align-content: end; gap: 10px !important; padding: 46vh 12px 14px !important; min-height: calc(100dvh - 86px); box-sizing: border-box; }
    .home2 > .play-btn { margin: 0 !important; width: auto !important; max-width: none !important; min-height: 60px; flex-direction: row; align-items: center; justify-content: flex-start; gap: 10px; padding: 10px 12px 10px 10px !important; border-radius: 22px;
      background: linear-gradient(160deg, rgba(255,255,255,.24), rgba(255,255,255,.08)) !important; border: 1px solid rgba(255,255,255,.42) !important;
      backdrop-filter: blur(18px) saturate(190%) !important; -webkit-backdrop-filter: blur(18px) saturate(190%) !important;
      box-shadow: 0 14px 30px -10px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(255,255,255,.08) !important; animation: none !important; }
    .home2 > .play-btn .pb-ico { width: 38px; height: 38px; font-size: 16px; box-shadow: 0 4px 14px rgba(125,211,252,.45); }
    .home2 > .play-btn b { font-size: 13px !important; line-height: 1.2; white-space: normal; } .home2 > .play-btn small { display: none !important; }
    .home2 > .m-hpbar, .home2 > .hp { grid-column: 1 / -1; }
    .m-hpbar { display: flex; align-items: center; gap: 10px; width: 100%; padding: 12px 14px; border-radius: 20px; color: #fff; font: inherit; text-align: left; cursor: pointer;
      background: rgba(22,22,40,.5); border: 1px solid rgba(255,255,255,.3); backdrop-filter: blur(18px) saturate(170%); -webkit-backdrop-filter: blur(18px) saturate(170%); box-shadow: inset 0 1px 0 rgba(255,255,255,.22); }
    .m-hpbar .hb-t { flex: 1; min-width: 0; display: flex; flex-direction: column; }
    .m-hpbar .hb-t b { font: 400 14px/1.2 Unbounded, Montserrat, sans-serif; } .m-hpbar .hb-t small { font-size: 11.5px; background: linear-gradient(90deg,#fde68a,#f9a8d4,#c4b5fd); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .m-hpbar .hb-p { flex: none; padding: 5px 10px; border-radius: 999px; background: rgba(250,204,21,.18); color: #fde68a; font-size: 12px; font-weight: 600; }
    .m-hpbar .hb-c { flex: none; font-size: 18px; transition: transform .25s; opacity: .8; } .m-hpbar[aria-expanded="true"] .hb-c { transform: rotate(180deg); }
    .home2 .hp.m-closed { display: none !important; }
    .home2 .hp .hp-hello, .home2 .hp .hp-title { display: none; }

    /* mascot: bigger on the phone (size only, its place logic stays in mascots.js) */
    .robot-host.floating { width: 118px !important; top: 18vh !important; }

    /* character picker: two columns, one group at a time */
    .m-gtabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 14px 0 4px; } .m-gtabs::-webkit-scrollbar { display: none; }
    .m-gtabs button { flex: none; padding: 8px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font: 500 13px Inter, sans-serif; cursor: pointer; }
    .m-gtabs button[aria-pressed="true"] { background: var(--grad, linear-gradient(135deg,#a78bfa,#5eead4)); color: #17142b; border-color: transparent; }
    .m-ghide { display: none !important; }
    .m-grid { grid-template-columns: 1fr 1fr !important; gap: 8px !important; margin-top: 8px !important; }
    .m-card { padding: 10px 6px 10px !important; border-radius: 18px !important; contain-intrinsic-size: auto 240px !important; }
    .m-card .m-pic { width: 100px; height: 112px; } .m-card .m-pic svg, .m-card .m-old svg { width: 96px; }
    .m-card > .muted, .m-card .m-perk { display: none !important; }
    .m-card b { font-size: 14px; } .m-card .m-n { width: 22px; height: 22px; font-size: 11px; border-radius: 8px; left: 8px; top: 8px; }
    .m-card .m-pick { padding: 5px 10px; font-size: 12px; } .m-card .m-say { font-size: 11.5px; }
    .m-gs { display: none; } .m-gtabs ~ h2.m-gh { display: none !important; }

    /* city game: one thing at a time */
    #gHud .g-hint { display: none !important; }
    #gHud .g-tools { padding: 4px !important; gap: 4px !important; }
    #gHud .g-tools button:not(.g-exit) { width: 36px !important; height: 36px !important; min-width: 0 !important; font-size: 16px !important; } #gHud .g-tools .g-exit { height: 36px !important; padding: 0 12px !important; }
    #gHud .g-stats { padding: 6px 12px 6px 6px !important; transform: scale(.86); transform-origin: left top; }
    #gHud .g-stage { top: 110px !important; bottom: auto !important; left: 8px !important; right: auto !important; width: auto !important; max-width: 80vw; padding: 7px 12px !important; border-radius: 14px !important; }
    #gHud .g-stage .gs-t { font-size: 12px !important; line-height: 1.3; } #gHud .g-stage .gs-bar { height: 4px !important; margin-top: 4px !important; } #gHud .g-stage .gs-more { display: none !important; }
  }`;
  document.head.appendChild(css);

  /* ---------- bottom bar ---------- */
  const bar = document.createElement("nav"); bar.id = "mBar"; bar.setAttribute("aria-label", "Меню");
  bar.innerHTML = `<button data-m="home">${I(IC.home)}<span>Головна</span></button><button data-m="levels">${I(IC.levels)}<span>Уроки</span></button>
    <button class="mb-logo" data-m="menu" aria-expanded="false" aria-label="Lailish: усі сторінки"><i>${LOGO}</i><span>Lailish</span></button>
    <button data-m="today">${I(IC.today)}<span>Мій день</span></button><button data-m="review" class="mb-rev">${I(IC.review)}<span>Повторення</span><b class="mb-n zero">✓</b></button>`;
  const sheet = document.createElement("div"); sheet.id = "mSheet"; sheet.innerHTML = `<div class="ms-bg"></div><div class="ms-card" role="dialog" aria-label="Усі сторінки"></div>`;
  document.body.append(sheet, bar);
  const curView = () => { const r = A.route ? A.route() : {}; const v = r.view || "home";
    if (v === "level" || v === "unit" || v === "leveltest" || (A.C && A.C.levels.some(l => l.id === v))) return "levels";
    const HT = { vocab: "bank", practice: "chat", day: "today", guide: "start" }; let hub = null; try { for (const [k, list] of Object.entries(A.HUBS || {})) if (list.some(([id]) => id.split("~")[0] === v)) { hub = k; break; } } catch (e) {}
    return HT[hub] || v; };
  const LVC = { A1: "#facc15", A2: "#fb923c", B1: "#ef4444", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  function fillSheet() {
    const S = A.S, nm = (S.profile && S.profile.name) || "Лана", lv = (A.gLevel && A.gLevel()) || "A1", g = S.game || {}, stars = Object.values(g.stars || {}).reduce((a, b) => a + (+b || 0), 0), cur = curView();
    sheet.querySelector(".ms-card").innerHTML = `<div class="ms-me"><span class="ms-ava">${A.esc(nm[0].toUpperCase())}</span><span><b>${A.esc(nm)}</b><small>🪙 ${g.coins || 0} · ★ ${stars}</small></span><span class="ms-lv" style="background:${LVC[lv] || "#facc15"}">${lv}</span></div>
      <div class="ms-grid">${PAGES.map(([id, e, t]) => `<button data-go="${id}" aria-current="${cur === id}"><i>${e}</i>${t}</button>`).join("")}</div>
      <div class="ms-row"><button data-ico="dayIco">🌗 День / ніч</button><button data-ico="sndIco">🎵 Звуки міста</button></div>`;
  }
  const open = v => { if (v) fillSheet(); sheet.classList.toggle("on", v); bar.querySelector(".mb-logo").setAttribute("aria-expanded", v); };
  bar.addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (!b) return; const m = b.dataset.m;
    if (m === "menu") { open(!sheet.classList.contains("on")); return; } open(false); A.go(m); });
  sheet.addEventListener("click", e => { if (e.target.classList.contains("ms-bg")) return open(false);
    const g = e.target.closest("[data-go]"); if (g) { open(false); A.go(g.dataset.go); return; }
    const ic = e.target.closest("[data-ico]"); if (ic) { const t = document.getElementById(ic.dataset.ico); t && t.click(); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) open(false); });
  function syncBar() {
    const cur = curView(); bar.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-current", b.dataset.m === cur));
    let due = 0; try { due = A.dueWords().length; } catch (e) {} const n = bar.querySelector(".mb-n"); n.textContent = due ? (due > 99 ? "99+" : due) : "✓"; n.classList.toggle("zero", !due);
  }

  /* ---------- home: Smart English strip ---------- */
  const HPK = "lana-m-hpopen";
  function homeStrip() {
    const home = document.querySelector("#view .home2"); if (!home) return; const hp = home.querySelector(":scope > .hp"); if (!hp || home.querySelector(".m-hpbar")) return;
    const prog = (hp.querySelector(".hp-sub span") || {}).textContent || "", isOpen = (() => { try { return localStorage.getItem(HPK) === "1"; } catch (e) { return false; } })();
    const b = document.createElement("button"); b.className = "m-hpbar"; b.setAttribute("aria-expanded", isOpen);
    b.innerHTML = `<span class="hb-t"><b>Smart English</b><small>for a Digital Life</small></span><span class="hb-p">План ${A.esc(prog.replace(/^виконано\s*/, ""))}</span><span class="hb-c">⌄</span>`;
    hp.before(b); hp.classList.toggle("m-closed", !isOpen);
    b.onclick = () => { const o = hp.classList.toggle("m-closed") === false; b.setAttribute("aria-expanded", o); try { localStorage.setItem(HPK, o ? "1" : "0"); } catch (e) {} if (o) setTimeout(() => hp.scrollIntoView({ behavior: "smooth", block: "nearest" }), 30); };
  }

  /* ---------- character picker: group tabs ---------- */
  function pickerTabs() {
    const v = document.getElementById("view"), hs = v ? [...v.querySelectorAll("h2.m-gh")] : []; if (hs.length < 2 || v.querySelector(".m-gtabs")) return;
    const groups = hs.map(h => { const els = [h]; let n = h.nextElementSibling; while (n && !n.matches("h2.m-gh")) { els.push(n); n = n.nextElementSibling; } return els; });
    let sel = Math.max(0, groups.findIndex(els => els.some(e => e.querySelector && e.querySelector(".m-card.on"))));
    const tabs = document.createElement("div"); tabs.className = "m-gtabs";
    tabs.innerHTML = hs.map((h, i) => `<button data-i="${i}">${A.esc(h.textContent.split("·")[0].trim())}</button>`).join("");
    hs[0].before(tabs);
    const show = i => { sel = i; groups.forEach((els, j) => els.forEach(e => e.classList.toggle("m-ghide", j !== i))); tabs.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === i)); };
    tabs.onclick = e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); };
    show(sel);
  }

  let q = 0; const tick = () => { if (q) return; q = requestAnimationFrame(() => { q = 0; syncBar(); if (phone()) { homeStrip(); pickerTabs(); } }); };
  const v = document.getElementById("view"); if (v) new MutationObserver(tick).observe(v, { childList: true, subtree: true });
  addEventListener("hashchange", () => { open(false); tick(); }); setTimeout(tick, 300); setInterval(() => { if (!document.hidden && phone()) syncBar(); }, 15000);
  A.MOBILE = { open, phone };
})();
