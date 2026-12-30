/* sections.js — the 4 sections (Головна · Вчитися · Практика · Я) on every screen.
   Phone + computer (Lana 12-17 22:25): icons in the section lists are WHITE (one colour), and every list/plan icon has
   the same size, centred in its square.
   Computer: uses the SAME 4 sections as the phone (Lana 12-17: «на комп'ютерній версії
   теж треба об'єднати сторінки і спростити їх»).
   · Top menu: Головна · Вчитися · Практика · Я + Повторення (index.html refreshChrome, data from mobile.js A.NAV).
   · Side menu inside a page: only the neighbours of that page's group (index.html subnav / dGroup), 2–5 buttons.
   · Section pages #learn, #practice and #all («Я») get a desktop layout here: groups as glass cards in columns.
   The phone keeps mobile.js for everything else. Loaded last. */
(() => {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const PH = "(max-width: 720px)", phone = () => matchMedia(PH).matches;
  const css = document.createElement("style");
  css.textContent = `/* Lana 12-18: on her iPhone Li in «Моя серія» slid right and over the card top: centre it without translateX(-50%) (Safari lost that transform) */
.sb-card .sb-img { left: 0 !important; right: 0 !important; margin: 0 auto !important; transform: none; }
@keyframes sbBob { 0%,100% { transform: none; } 50% { transform: translateY(-6px); } }
@keyframes sbBreathe { 0%,100% { transform: none; } 50% { transform: scale(1.04, .97); } }
@keyframes sbHop { 40% { transform: translateY(-22px) scale(.95, 1.06); } 70% { transform: scale(1.06, .94); } }
@keyframes sbJump { 0%, 100% { transform: scale(1.05, .95); } 40% { transform: translateY(-16px) scale(.96, 1.04); } 70% { transform: scale(1.06, .94); } }
@keyframes sbDance { 0%,50%,100% { transform: none; } 25% { transform: rotate(-6deg) translateY(-4px); } 75% { transform: rotate(6deg) translateY(-4px); } }
@media (min-width: 721px) {
  .subnav.d-gnav .d-gh { display: block; margin: 2px 14px 10px; font: 600 11px/1.3 Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; opacity: .55; }
  #view .d-sec { max-width: 1180px; }
  #view .d-sec > .page-h, #view .d-sec > .mp-title { margin-bottom: 6px; }
  #view .m-lead { margin: 0 0 18px; font-size: 15px; line-height: 1.5; opacity: .8; max-width: 62ch; }
  #view .d-grid { columns: 3 320px; column-gap: 18px; }
  #view .d-grid > .d-grp { break-inside: avoid; margin-bottom: 18px; }
  #view .d-grp { padding: 16px 14px 10px; border-radius: 24px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12);
    backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
  #view .mc-h { display: flex; align-items: baseline; justify-content: space-between; margin: 0 6px 10px; color: #fff; }
  #view .mc-h b { font: 500 16px Unbounded, Montserrat, sans-serif; } #view .mc-h button { border: 0; background: none; color: #a5b4fc; font: 600 13px Inter, sans-serif; cursor: pointer; }
  #view .ml { display: flex; flex-direction: column; }
  #view .ml button { display: flex; align-items: center; gap: 14px; padding: 11px 8px; border: 0; border-top: 1px solid rgba(255,255,255,.07); border-radius: 14px; background: none; color: #fff; font: 600 15px Inter, system-ui, sans-serif; text-align: left; cursor: pointer; transition: background .15s; }
  #view .ml button:first-child { border-top-color: transparent; }
  #view .ml button:hover, #view .ml button:focus-visible { background: rgba(255,255,255,.08); }
  #view .ml i { font-style: normal; flex: none; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; font-size: 19px; background: rgba(255,255,255,.08); }
  #view .ml span { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  #view .ml small { font: 500 13px/1.35 Inter, system-ui, sans-serif; opacity: .65; }
  #view .ml em { font-style: normal; opacity: .4; font-size: 20px; }
  /* Lana 12-29: «Вчитися» on the computer: two big «Сьогодні» tiles, then three equal panels, full width, no holes. The phone is not touched. */
  #view .d-sec.d-learn { max-width: 1560px; container: learn / inline-size; }
  #view .d-learn .m-lead { margin-bottom: 24px; }
  #view .d-learn .d-grid { columns: auto; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 20px; }
  #view .d-learn .d-grp { grid-column: span 2; margin: 0; padding: 24px 20px 20px; display: flex; flex-direction: column; }
  #view .d-learn .d-grp .mc-h { margin: 0 4px 16px; }
  #view .d-learn .d-grp .mc-h b { font-size: 18px; }
  #view .d-learn .d-grp:not(.d-now) .ml { flex: 1; gap: 12px; }
  #view .d-learn .d-grp:not(.d-now) .ml button { flex: 1 1 0; min-height: 80px; max-height: 128px; gap: 16px; padding: 12px 16px; border: 1px solid rgba(255,255,255,.08); border-radius: 18px; background: rgba(255,255,255,.05); font-size: 16px; }
  #view .d-learn .d-grp:not(.d-now) .ml button:hover, #view .d-learn .d-grp:not(.d-now) .ml button:focus-visible { background: rgba(255,255,255,.11); border-color: rgba(255,255,255,.22); }
  #view .d-learn .ml span { gap: 4px; }
  #view .d-learn .d-grp:not(.d-now) .ml i { width: 48px; height: 48px; border-radius: 14px; }
  #view .d-learn .d-now { grid-column: 1 / -1; padding: 0; background: none; border: 0; backdrop-filter: none; -webkit-backdrop-filter: none; }
  #view .d-learn .d-now .mc-h { display: none; }
  #view .d-learn .d-now .ml { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  #view .d-learn .d-now .ml button { --c: 167,139,250; min-height: 148px; gap: 24px; padding: 24px 28px; border: 1px solid rgba(var(--c), .4); border-radius: 24px; background: rgba(var(--c), .16); font: 500 21px/1.3 Unbounded, Montserrat, sans-serif; backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); transition: background .2s, border-color .2s; }
  #view .d-learn .d-now .ml button:nth-child(2) { --c: 244,114,182; }
  #view .d-learn .d-now .ml button:hover, #view .d-learn .d-now .ml button:focus-visible { background: rgba(var(--c), .26); border-color: rgba(var(--c), .75); }
  #view .d-learn .d-now .ml i { width: 76px; height: 76px; border-radius: 22px; background: rgba(var(--c), .28); }
  html #view .d-learn .d-now .ml i .lxw, html #view .d-learn .d-now .ml i .lxw svg { width: 38px !important; height: 38px !important; }
  #view .d-learn .d-now .ml span { gap: 8px; }
  #view .d-learn .d-now .ml small { font-size: 15px; opacity: .8; }
  #view .d-learn .d-now .ml em { flex: none; opacity: 1; padding: 12px 22px; border-radius: 999px; background: #fff; color: #1e1b3a; font-size: 0; line-height: 0; }
  #view .d-learn .d-now .ml em::before { content: "Повторити"; font: 700 15px/1.2 Inter, system-ui, sans-serif; } #view .d-learn .d-now .ml [data-go="today"] em::before { content: "Почати день"; } #view .d-learn .d-now .ml [data-go="play"] em::before { content: "Грати"; } #view .d-learn .d-now .ml [data-go^="speak"] em::before { content: "Говорити"; }
  /* «Практика»: the same look; 4 panels side by side on a wide screen, else speak + read share the first column. The public site has only 2 panels. */
  #view .d-learn.d-prac .d-grid.n2 .d-grp:not(.d-now) { grid-column: span 3; }
  #view .d-learn.d-prac .d-grid.n4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  #view .d-learn.d-prac .d-grid.n4 .d-grp:not(.d-now) { grid-column: span 1; }
  #view .d-learn.d-prac .d-grp:not(.d-now) .ml button { max-height: none; }
  @container learn (min-width: 1021px) and (max-width: 1320px) {
    #view .d-learn.d-prac .d-grid.n4 { grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: auto 1fr 1fr; }
    #view .d-learn.d-prac .d-grid.n4 .p-talk { grid-area: 2 / 1; } #view .d-learn.d-prac .d-grid.n4 .p-read { grid-area: 3 / 1; }
    #view .d-learn.d-prac .d-grid.n4 .p-hear { grid-area: 2 / 2 / span 2; } #view .d-learn.d-prac .d-grid.n4 .p-play { grid-area: 2 / 3 / span 2; }
  }
  @container learn (max-width: 1020px) {
    #view .d-learn .d-grid { gap: 16px; } #view .d-learn .d-now .ml { gap: 16px; }
    #view .d-learn .d-grp { grid-column: span 3; } #view .d-learn .d-now, #view .d-learn .d-grp.d-wide { grid-column: 1 / -1; }
    #view .d-learn .d-grp.d-wide { order: 1; }
    #view .d-learn.d-prac .d-grid.n4 { grid-template-columns: repeat(6, minmax(0, 1fr)); } #view .d-learn.d-prac .d-grid.n4 .d-grp:not(.d-now) { grid-column: span 3; }
    #view .d-learn.d-prac .p-talk, #view .d-learn.d-prac .p-read { order: 1; }
    #view .d-learn .d-now .ml button { flex-wrap: wrap; align-content: space-between; gap: 16px; padding: 20px; font-size: 18px; }
    #view .d-learn .d-now .ml i { width: 56px; height: 56px; border-radius: 16px; }
    #view .d-learn .d-now .ml em { width: 100%; box-sizing: border-box; text-align: center; }
  }
  @container learn (max-width: 640px) {
    #view .d-learn .d-grp, #view .d-learn.d-prac .d-grid .d-grp.d-grp:not(.d-now) { grid-column: 1 / -1; } #view .d-learn .d-now .ml { grid-template-columns: 1fr; }
  }
  /* «Я»: profile card, numbers, awards, then the groups */
  #view .d-me-top { display: grid; grid-template-columns: minmax(300px, 1fr) minmax(300px, 1fr); gap: 18px; margin-bottom: 18px; }
  #view .pf-hero { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px; padding: 18px 20px; border-radius: 24px; color: #fff; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
  #view .pf-pet { position: relative; flex: none; width: 120px; height: 140px; cursor: pointer; } #view .pf-pet svg { width: 120px !important; height: 140px !important; position: static !important; }
  #view .pf-bub { position: absolute; left: 140px; right: 16px; top: 14px; z-index: 2; padding: 8px 12px; border-radius: 14px 14px 14px 4px; background: #fff; color: #1e1b3a; font: 600 13px/1.3 Inter, sans-serif; opacity: 0; transform: translateY(6px); transition: .25s; pointer-events: none; }
  #view .pf-bub.on { opacity: 1; transform: none; }
  #view .pf-id { flex: 1; min-width: 0; padding-top: 40px; } #view .pf-id b { display: block; font: 500 24px Unbounded, Montserrat, sans-serif; } #view .pf-id small { display: block; font-size: 13px; opacity: .72; margin-top: 4px; }
  #view .pf-id .mh-lv { display: inline-block; margin-top: 10px; padding: 4px 12px; border-radius: 999px; font: 800 12px Inter, sans-serif; }
  #view .pf-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  #view .pf-stats button { display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  #view .pf-stats button:hover { background: rgba(255,255,255,.1); }
  #view .pf-stats i { font-style: normal; font-size: 24px; } #view .pf-stats b { display: block; font: 800 20px Inter, sans-serif; } #view .pf-stats small { font-size: 12.5px; opacity: .65; }
  #view .d-aw { margin-bottom: 18px; }
  #view .bd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; }
  #view .bd { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 6px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.05); color: #fff; font: 600 12.5px/1.2 Inter, sans-serif; text-align: center; cursor: pointer; }
  #view .bd:hover { background: rgba(255,255,255,.1); }
  #view .bd .b-medal { position: relative; width: 58px; height: 58px; border-radius: 18px; transform: rotate(45deg); display: grid; place-items: center; font-size: 26px; background: var(--bg); box-shadow: 0 0 20px -4px var(--sh), inset 0 0 0 2px rgba(255,255,255,.35); margin: 6px 0 4px; }
  #view .bd .b-medal > span { transform: rotate(-45deg); }
  #view .bd .b-medal em { position: absolute; right: -4px; bottom: -4px; min-width: 22px; height: 22px; padding: 0 5px; border-radius: 11px; background: #fff; color: #1e1b3a; font: 800 11px/22px Inter, sans-serif; font-style: normal; }
  #view .bd.lock .b-medal { background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); } #view .bd.lock .b-medal span { filter: grayscale(1); opacity: .45; }
  #view .bd .b-bar { width: 80%; height: 5px; border-radius: 3px; background: rgba(255,255,255,.1); overflow: hidden; } #view .bd .b-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#fb923c); }
  /* award sheet: a centred card on a computer */
  #bdSheet { position: fixed; inset: 0; z-index: 2147483300; display: grid; place-items: center; background: rgba(8,8,18,.6); }
  #bdSheet .bs { width: min(440px, 92vw); max-height: 88vh; overflow: auto; padding: 24px 22px; border-radius: 28px; background: rgba(28,26,51,.92); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); color: #fff; text-align: center; }
  #bdSheet .b-medal { width: 92px; height: 92px; margin: 14px auto 8px; border-radius: 28px; transform: rotate(45deg); display: grid; place-items: center; font-size: 44px; background: var(--bg); box-shadow: 0 0 34px -4px var(--sh), inset 0 0 0 2px rgba(255,255,255,.35); } #bdSheet .b-medal > span { transform: rotate(-45deg); }
  #bdSheet.lock .b-medal { background: rgba(255,255,255,.06); }
  #bdSheet h3 { font: 500 20px Unbounded, sans-serif; margin: 16px 0 4px; } #bdSheet p { margin: 0 0 14px; font-size: 14px; opacity: .8; }
  #bdSheet .bs-tiers { display: flex; flex-direction: column; gap: 8px; text-align: left; margin: 14px 0 16px; }
  #bdSheet .bs-tiers div { display: flex; align-items: center; gap: 10px; padding: 7px 12px; border-radius: 16px; background: rgba(255,255,255,.05); font-size: 14px; }
  #bdSheet .bs-tiers div i { font-style: normal; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.1); font-size: 13px; flex: none; }
  #bdSheet .bs-tiers div.ok i { background: #34d399; color: #053b2a; } #bdSheet .bs-tiers div.next { box-shadow: inset 0 0 0 2px #facc15; } #bdSheet .bs-tiers span { flex: 1; } #bdSheet .bs-tiers small { opacity: .65; }
  #bdSheet .bs-prog { height: 14px; border-radius: 7px; background: rgba(255,255,255,.1); overflow: hidden; margin-bottom: 6px; } #bdSheet .bs-prog i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#fb923c); }
  #bdSheet .bs-row { display: flex; gap: 8px; margin-top: 16px; } #bdSheet .bs-row button { flex: 1; padding: 14px; border-radius: 18px; border: 0; font: 800 15px Inter, sans-serif; cursor: pointer; }
  #bdSheet .bs-close { background: rgba(255,255,255,.1); color: #fff; } #bdSheet .mh-btn3d { background: linear-gradient(100deg, #b7a6f6, #a6c8f2 55%, #a6e8d8); color: #1e1b3a; }
  #view .d-me-top + .mc-h, #view .d-aw > .mc-h { margin-top: 4px; }
}
@media (min-width: 721px) and (max-width: 1100px) { #view .d-me-top { grid-template-columns: 1fr; } }
/* all screens: section lists, «Мій план» and the all-pages sheet: one icon size, centred, white in the lists */
html #view .ml i, html #mHome .mh-step .s-ico, html #mSheet .ms-grid i { display: grid !important; place-items: center !important; line-height: 0 !important; padding: 0 !important; }
html #view .ml i .lxw, html #mHome .mh-step .s-ico .lxw, html #mSheet .ms-grid i .lxw { display: block !important; width: 24px !important; height: 24px !important; margin: 0 !important; vertical-align: 0 !important; }
html #view .ml i .lxw svg, html #mHome .mh-step .s-ico .lxw svg, html #mSheet .ms-grid i .lxw svg { display: block; width: 24px !important; height: 24px !important; }
html #view .ml i svg.lx, html #mSheet .ms-grid i svg.lx, html #mHome .mh-tile i svg.lx, html #mHome .mh-tile i { color: #fff !important; }`;
  document.head.appendChild(css);


  /* Lana 12-17 22:30/22:37: «Сцени», «Бібліотека», «Розмова з героєм» and «Фрази з кіно» stay ONLY in our demo (the Claude app). On the public site
     (github.io) they are hidden from every menu and their pages lead to «Практика». window.LAILISH_PUBLIC forces it for tests. */
  const PUBLIC = window.LAILISH_PUBLIC === true || /(^|\.)github\.io$/.test(location.hostname);
  const HIDE = ["scenes", "roleplay", "films"]; // Lana 12-24 05:04: «Бібліотека» shown on github.io too (her own books stay in her private base) // Lana 22:37: + «Розмова з героєм», «Фрази з кіно»
  // Lana 12-17 22:56: «Мій зошит забери взагалі» — gone everywhere (its words stay in hidden review)
  const drop = (list, to) => {
    try { if (A.NAV) Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => { for (let i = g[1].length - 1; i >= 0; i--) if (list.includes(g[1][i][0])) g[1].splice(i, 1); })); } catch (e) {}
    try { Object.values(A.HUBS || {}).forEach(l => { for (let i = l.length - 1; i >= 0; i--) if (list.includes(String(l[i][0]).split("~")[0])) l.splice(i, 1); }); } catch (e) {}
    const away = () => setTimeout(() => A.go(to), 0);
    list.forEach(r => { try { Object.defineProperty(A.EXTRA, r, { get: () => away, set: () => {}, configurable: true }); } catch (e) { A.EXTRA[r] = away; } });
    const st = document.createElement("style"); st.textContent = list.map(r => `[data-go="${r}"], [data-go^="${r}~"]`).join(", ") + " { display: none !important; }"; document.head.appendChild(st);
  };
  // Lana 23:06: no «Мої слова», no «Мій зошит»: every word, phrase and slang goes to ONE place, «Повторення» (+ «Моя історія»)
  drop(["notebook", "words"], "review");
  /* daily test 12-24: the old «Словник з дошки» (#notes, a core route, not EXTRA) could still be opened by address and its 🔊 was silent.
     It now leads to «Повторення» too, and every word kept only in the old notebook (S.lib.nb) is moved into «Повторення» once. */
  const notesAway = () => { if (/^#notes(~|$)/.test(location.hash)) { history.replaceState(null, "", "#review"); A.go("review"); } };
  addEventListener("hashchange", notesAway); notesAway();
  { const st = document.createElement("style"); st.textContent = '[data-go="notes"], #icoNotes { display: none !important; }'; document.head.appendChild(st); }
  const nbMove = () => { try { const S = A.S, nb = S && S.lib && S.lib.nb; if (!nb || S.lib.nbMoved) return; let n = 0;
    Object.values(nb).forEach(x => { if (x && x.en && !A.hasWord(x.en)) { A.addWord(x.en, x.uk || "", x.ctx || "", true); n++; } });
    S.lib.nbMoved = 1; if (n) A.persist(); } catch (e) {} };
  nbMove(); setTimeout(nbMove, 4000);
  try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => g[1].forEach(r => { if (r[0] === "teacher") r[4] = 0; }))); } catch (e) {} // teacher lessons visible for her on every site
  // Lana 23:04: «Мої слова» — «це які слова мої?»: one clear name for the one list of words she chose to learn
  try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => g[1].forEach(r => { if (r[0] === "review") r[3] = "усі слова, фрази й сленг в одному місці"; }))); } catch (e) {}
  { const rn = () => { const q = document.querySelector('#mQuick [data-q="icoWords"] span'); if (q && q.firstChild && q.firstChild.nodeType === 3) q.firstChild.textContent = "Повторення"; };
    let seen = null; new MutationObserver(() => { const m = document.getElementById("mQuick"); rn(); if (m && m !== seen) { seen = m; new MutationObserver(rn).observe(m, { childList: true }); } }).observe(document.body, { childList: true }); }
  if (PUBLIC) drop(HIDE, "practice");
  A.PUBLIC_SITE = PUBLIC;
  /* Home (Lana 12-17 22:42): Lailish is built around the game, so «Розділи» (Грати в місті, Банк слів, Фрази цілком, Слухати)
     stand ABOVE «Мій план». mobile.js draws the home; this only moves the block once it is there. */
  const homeOrder = () => { const t = document.querySelector("#mHome .mh-tiles"), box = t && t.closest(".mh-box"), plan = document.querySelector("#mHome .mh-plan"), pbox = plan && plan.closest(".mh-box");
    if (box && pbox && pbox.parentNode === box.parentNode && box.compareDocumentPosition(pbox) & Node.DOCUMENT_POSITION_PRECEDING) pbox.before(box);
    // Lana 23:57: Home = «Уроки з тічером», «Грати в місті» and «Мій план» only (words, phrases, listening live in Вчитися/Практика)
    if (t && !t.dataset.slim) { t.dataset.slim = 1; [...t.children].forEach(c => { if (!["teacher", "play"].includes(c.dataset.go)) c.remove(); });
      // Lana 00:05: «Уроки з тічером» always on Home (on github.io owner() could not recognise her and hid it)
      if (!t.querySelector('[data-go="teacher"]')) { const pl = t.querySelector('[data-go="play"]'); if (pl) { const tb = pl.cloneNode(true); tb.dataset.go = "teacher"; tb.style.setProperty("--t1", "#fbbf24"); tb.style.setProperty("--t2", "#fb7185");
        tb.querySelector("i").textContent = "👩‍🏫"; tb.querySelector("b").textContent = "Уроки з тічером"; tb.querySelector("small").textContent = "наші теми й слова"; t.prepend(tb); try { A.ICONS && A.ICONS.scan && A.ICONS.scan(tb); } catch (e) {} } }
      const tc = t.querySelector('[data-go="teacher"]'); if (tc) t.prepend(tc); if (t.children.length === 1) t.classList.add("one");
      const h = box.querySelector(".mc-h b"); if (h) h.textContent = "Головне"; }
    // Lana 00:01: the «Продовжити» card and «Мій план» are ONE block: header, progress bar, steps, then the button
    const cont = document.querySelector("#mHome .mh-cont");
    if (cont && pbox && !pbox.dataset.merged) { pbox.dataset.merged = 1; pbox.classList.add("mh-merged"); const lc = cont.style.getPropertyValue("--lc"); if (lc) pbox.style.setProperty("--lc", lc);
      const head = pbox.querySelector(".mc-h"), seg = cont.querySelector(".c-seg"), btn = cont.querySelector(".mh-btn3d"), row = cont.querySelector(".c-row");
      if (!pbox.querySelector(".mh-step.cur") && row) head.after(row); if (seg) (pbox.querySelector(":scope > .c-row") || head).after(seg); if (btn) plan.before(btn); cont.remove(); } };
  { const v = document.getElementById("view"); if (v) new MutationObserver(homeOrder).observe(v, { childList: true, subtree: true }); setTimeout(homeOrder, 400); }
  // hush on leave (Lana 22:39): any voice that is still reading stops the moment you open another page
  // phone: «Звук» opens as its own bottom sheet (Lana 12-17: it opened on top of «Швидкі налаштування» and looked broken)
  { const st = document.createElement("style");
    st.textContent = `@media (max-width: 720px) {
  #sndPanel { left: 0 !important; right: 0 !important; top: auto !important; bottom: 0 !important; width: 100% !important; max-height: 82vh !important; overflow-y: auto;
    z-index: 2147483400; padding: 18px 16px calc(18px + env(safe-area-inset-bottom, 0px)); border-radius: 28px 28px 0 0; border: 0; border-top: 1px solid rgba(255,255,255,.18);
    background: rgba(28,25,52,.88); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%);
    box-shadow: 0 0 0 100vmax rgba(8,8,18,.5); font-size: 15px; animation: bsUp .3s cubic-bezier(.2,.8,.2,1); }
  #sndPanel .sp-h { margin: 0 4px 14px; } #sndPanel .sp-h b { font: 500 16px Unbounded, sans-serif; }
  #sndPanel .sp-x { width: 36px; height: 36px; border-radius: 12px; background: rgba(255,255,255,.1); opacity: 1; }
  #sndPanel .sp-main { padding: 14px; border-radius: 18px; font-weight: 600; }
  #sndPanel .sp-row { padding: 14px 4px; }
  #sndPanel .sp-vol { padding: 2px 4px 0; } #sndPanel .sp-vol input { height: 28px; margin: 0; } #sndPanel .sp-vol + .sp-l { margin-top: 14px; }
  #sndPanel .sp-l { margin: 16px 4px 8px; }
  #sndPanel .sp-tracks { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  #sndPanel .sp-tracks button { padding: 12px; border-radius: 16px; background: rgba(255,255,255,.06); }
  #mHome .mh-merged > .c-seg { display: flex; gap: 5px; margin: 0 2px 12px; } #mHome .mh-merged > .c-seg i { flex: 1; height: 8px; border-radius: 4px; background: rgba(255,255,255,.12); }
  #mHome .mh-merged > .c-seg i.ok { background: #34d399; } #mHome .mh-merged > .c-seg i.cur { background: linear-gradient(90deg, var(--lc, #facc15), rgba(255,255,255,.12)); }
  #mHome .mh-merged > .mh-btn3d { margin: 0 0 12px; } #mHome .mh-merged > .c-row { display: flex; gap: 12px; align-items: center; margin: 0 2px 12px; }
  #mHome .mh-merged > .c-row .c-ico { font-size: 28px; } #mHome .mh-merged > .c-row .c-tag { display: block; font: 800 11px Inter, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: #34d399; } #mHome .mh-merged > .c-row small { display: block; opacity: .7; font-size: 13px; }
  #mHome .mh-tiles.one { grid-template-columns: 1fr; } #mHome .mh-tiles.one .mh-tile { min-height: 92px; }
  /* Lana 00:22: the word card was hidden under the bottom menu */
  /* Lana 12-18: a word picture made of icon + Лі sticker (no drawn picture yet) — the sticker sits as a small corner badge instead of being cut off */
  .ai-tile:not(.has), .bk-pic, .ls-wpic { position: relative; overflow: hidden; }
  .ai-tile:not(.has) .lxw.lxs:not(:first-child), .bk-pic .lxw.lxs:not(:first-child), .ls-wpic .lxw.lxs:not(:first-child) { position: absolute !important; right: 6%; bottom: 6%; width: 38% !important; height: 38% !important; margin: 0; }
  /* Lana 12-18 03:21: bottom menu like ChatGPT: one floating rounded pill, icons only, the open tab in a soft pill */
  html #mBar { left: 14px !important; right: 14px !important; bottom: calc(env(safe-area-inset-bottom, 0px) + 8px) !important; height: 64px !important; padding: 0 6px !important; border-radius: 32px !important;
    border: 1px solid rgba(255,255,255,.10) !important; background: rgba(22,20,36,.72) !important; backdrop-filter: blur(22px) saturate(1.3) !important; -webkit-backdrop-filter: blur(22px) saturate(1.3) !important; box-shadow: 0 10px 30px rgba(0,0,0,.45) !important; }
  html #mBar > button { width: 62px !important; height: 48px !important; border-radius: 24px !important; gap: 0 !important; color: rgba(255,255,255,.62) !important; background: none !important; box-shadow: none !important; }
  html #mBar > button span { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  html #mBar > button:not(.mb-logo) svg { width: 25px !important; height: 25px !important; } html #mBar .mb-logo i svg { width: 100% !important; height: 100% !important; }
  html #mBar > button[aria-current="true"] { background: rgba(255,255,255,.13) !important; color: #fff !important; }
  html #mBar .mb-logo { width: 52px !important; height: 52px !important; display: grid !important; place-items: center !important; border: 0 !important; outline: 0; background: none !important; box-shadow: none !important; } html #mBar .mb-logo i { margin: 0 !important; width: 42px !important; height: 42px !important; border-radius: 14px !important; box-shadow: 0 0 0 1px rgba(255,255,255,.14) !important; }
  /* Lana 12-18 04:13: no logo in the menu (a «all pages» icon instead) + a soft glass drop that glides between tabs */
  html #mBar { isolation: isolate; }
  html #mBar > button[aria-current="true"] { background: none !important; }
  html #mBar > button { transition: color .35s ease, transform .2s ease; } html #mBar > button:active { transform: scale(.9); }
  html #mBar .mb-ind { position: absolute; z-index: -1; top: calc(50% - 24px); height: 48px; left: 0; width: 62px; border-radius: 24px; pointer-events: none;
    background: linear-gradient(180deg, rgba(255,255,255,.20), rgba(255,255,255,.07)); border: 1px solid rgba(255,255,255,.18);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.35), inset 0 -6px 14px rgba(255,255,255,.05), 0 6px 18px rgba(0,0,0,.25);
    backdrop-filter: blur(10px) saturate(1.6); -webkit-backdrop-filter: blur(10px) saturate(1.6);
    transition: transform .42s cubic-bezier(.25,.8,.25,1), width .42s cubic-bezier(.25,.8,.25,1), opacity .3s ease; opacity: 0; }
  html #mBar .mb-ind.on { opacity: 1; }
  html #mBar .mb-logo i { display: none !important; } html #mBar .mb-logo .mb-all { display: block; width: 25px !important; height: 25px !important; }
  /* Lana 12-18 04:56: the page header (logo · title · ⚙) stays put, only the page content scrolls under it */
  html .stage { overflow: clip !important; } /* hidden made a scroll box, so sticky could not work */
  html #view > .m-head, html #mHome .mh-top { position: sticky !important; top: calc(env(safe-area-inset-top, 0px) + 8px) !important; z-index: 240 !important; margin-top: calc(env(safe-area-inset-top, 0px) + 8px) !important;
    background-color: rgba(24,22,40,.9) !important; backdrop-filter: blur(22px) saturate(1.4) !important; -webkit-backdrop-filter: blur(22px) saturate(1.4) !important; box-shadow: 0 10px 26px rgba(0,0,0,.35), 0 calc(-30px - env(safe-area-inset-top, 0px)) 0 24px #0e0d1a !important; }
  /* quick settings: ✕ is a round button in the top-right corner, not a tile */
  html #mQuick .q { position: relative; } html #mQuick h3 { padding-right: 52px; min-height: 40px; display: flex; align-items: center; margin: 0 4px 14px !important; } /* Lana 12-18: ✕ sat on the tiles */
  html #mQuick .q-g [data-qx] { position: absolute !important; top: 18px; right: 14px; width: 40px !important; height: 40px !important; padding: 0 !important; border-radius: 50% !important; justify-content: center !important; gap: 0 !important; }
  html #mQuick .q-g [data-qx] span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } html #mQuick .q-g [data-qx] i { font-size: 16px !important; }
  /* Lana 12-18: «Мій план» without locks; a done step gets a clear white tick on green */
  html #mHome .mh-step.ok .s-st { background: #22c55e !important; border-color: #22c55e !important; color: #fff !important; font-size: 15px !important; font-weight: 800 !important; }
  html #mHome .mh-step.ok .s-st .lxw, html #mHome .mh-step.ok .s-st svg { color: #fff !important; opacity: 1 !important; }
  /* Lana 12-18: «Уроки з тічером» on the phone: simple, even spacing, equal buttons, compact word cards */
  html #view .tc-top ~ *, html #view .tc-top { box-sizing: border-box; }
  html #view .unit-head:has(+ .tc-top) .badge { display: none; }
  html #view .unit-head:has(+ .tc-top) h1.page-h { display: none; }
  html #view .unit-head:has(+ .tc-top) .lead { margin: 4px 2px 0 !important; font-size: 14.5px !important; line-height: 1.45 !important; opacity: .8; }
  html #view .tc-top { display: flex !important; flex-direction: column !important; gap: 12px !important; margin: 16px 0 0 !important; }
  html #view .tc-add { width: 100% !important; height: 52px; justify-content: center !important; border-radius: 18px !important; font-size: 15px !important; margin: 0 !important; }
  html #view .tc-kpi { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 8px !important; width: 100% !important; margin: 0 !important; }
  html #view .tc-kpi > div { min-width: 0 !important; padding: 10px 4px !important; border-radius: 16px !important; text-align: center; }
  html #view .tc-kpi b { display: block; font-size: 19px !important; line-height: 1.1; } html #view .tc-kpi small { display: block; font-size: 10.5px !important; line-height: 1.25; margin-top: 3px; opacity: .7; }
  html #view .tc-rev { margin: 20px 0 0 !important; padding: 16px !important; border-radius: 24px !important; }
  html #view .tc-rev-h { display: block !important; } html #view .tc-rev-h h2 { font-size: 17px !important; margin: 0 0 6px !important; } html #view .tc-rev-h p { font-size: 13.5px !important; margin: 0 !important; line-height: 1.4; }
  html #view .tc-rev-h .row { display: grid !important; grid-template-columns: 1fr !important; gap: 8px !important; margin-top: 14px !important; }
  html #view .tc-rev-h .row .btn { width: 100% !important; min-height: 46px; margin: 0 !important; padding: 8px 10px !important; justify-content: center !important; text-align: center; white-space: normal !important; font-size: 13px !important; line-height: 1.2; border-radius: 16px !important; }
  html #view .tc-chips { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; margin-top: 14px !important; }
  html #view .tc-chip { position: relative !important; display: flex !important; flex-direction: column !important; align-items: flex-start !important; gap: 2px !important; min-width: 0 !important; width: auto !important; margin: 0 !important; padding: 10px !important; border-radius: 16px !important; }
  html #view .tc-chip b { font-size: 15px; max-width: 100%; line-height: 1.25; white-space: normal !important; overflow-wrap: anywhere; overflow: visible !important; text-overflow: clip !important; } html #view .tc-chip .tuk { font-size: 13px; } html #view .tc-chip small { font-size: 11px; opacity: .7; }
  html #view .tc-chip .tc-acts { display: flex !important; justify-content: center; gap: 12px; width: 100%; margin: auto 0 0 !important; padding-top: 10px; }
  html #view .tc-chip .tc-acts button { position: static !important; transform: none !important; width: 40px !important; height: 40px !important; margin: 0 !important; padding: 0 !important; border-radius: 50% !important; display: flex !important; align-items: center; justify-content: center; background: rgba(255,255,255,.07) !important; border: 1px solid rgba(255,255,255,.18) !important; color: rgba(255,255,255,.45) !important; transition: background .2s, color .2s, border-color .2s, transform .15s; } html #view .tc-chip .tc-acts svg { flex: none; width: 19px !important; height: 19px !important; } html #view .tc-chip .tc-acts button:active { transform: scale(.92) !important; } html #view .tc-chip .tc-acts button.on { background: #22c55e !important; border-color: #22c55e !important; color: #fff !important; }
  html #view .tc-grid { gap: 10px !important; } html #view .sh-h { margin: 24px 2px 10px !important; }
  #toast { bottom: calc(env(safe-area-inset-bottom, 0px) + 104px) !important; z-index: 2147483500 !important; max-width: calc(100vw - 32px); }
  #popHost { position: relative; z-index: 2147483350; } #popHost .pop { z-index: 2147483350 !important; max-height: calc(100vh - 24px - env(safe-area-inset-top, 0px)); overflow-y: auto; }
  /* Lana 23:09: character cards ran off the right edge (long «🔒 Учениця · 150 🪙» tags widened the column) */
  .m-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; }
  .m-grid > .m-card { min-width: 0; max-width: 100%; }
  .m-grid .m-tier, .m-grid .m-pick, .m-grid .m-say { white-space: normal !important; max-width: 100%; text-align: center; line-height: 1.25; }
  .m-grid .m-tier { padding: 4px 8px; font-size: 12px; }
}`;
    document.head.appendChild(st);
    document.addEventListener("click", e => { const b = phone() && e.target.closest && e.target.closest('#mQuick [data-q="sndIco"]'); if (!b) return;
      e.stopPropagation(); e.preventDefault(); const q = document.getElementById("mQuick"); q && q.remove();
      const ico = document.getElementById("sndIco"); ico && setTimeout(() => ico.click(), 0); }, true);
    addEventListener("hashchange", () => { const p = document.getElementById("sndPanel"); if (p) p.hidden = true; }); }

  addEventListener("hashchange", () => { try { window.hushAll && window.hushAll(); } catch (e) {} }, { capture: true });

  /* section page: every title + list pair becomes one glass card, the cards stand in columns */
  function layout(host, sec) {
    if (phone() || !host || host.querySelector(".d-grid")) return;
    host.classList.add("d-sec");
    const heads = [...host.querySelectorAll(":scope > .mc-h")].filter(h => h.nextElementSibling && h.nextElementSibling.classList.contains("ml"));
    if (!heads.length) return;
    const grid = document.createElement("div"); grid.className = "d-grid";
    heads[0].before(grid);
    heads.forEach(h => { const list = h.nextElementSibling, g = document.createElement("div"); g.className = "d-grp"; grid.appendChild(g); g.append(h, list); });
    // Lana 12-29: «Вчитися» on the computer has its own look (CSS .d-learn): the «Сьогодні» rows become two big tiles with a button
    if (sec === "learn") { host.classList.add("d-learn");
      grid.querySelectorAll(".d-grp").forEach(g => { const has = r => g.querySelector(`[data-go="${r}"]`);
        if (has("today")) g.classList.add("d-now");
        else if (has("phrases")) g.classList.add("d-wide"); }); }
    else if (sec === "practice") { host.classList.add("d-learn", "d-prac"); // Lana 12-29 «став»: «Практика» looks the same: «Грати в місті» and «Говоріння» are the two big tiles
      const NAME = { "Говорити": "p-talk", "Слухати": "p-hear", "Читати": "p-read", "Грати": "p-play" };
      const big = [...grid.querySelectorAll('[data-go="play"], [data-go^="speak"]')].sort(b => b.dataset.go === "play" ? -1 : 1);
      if (big.length) { const g = document.createElement("div"), l = document.createElement("div"); g.className = "d-grp d-now"; l.className = "ml m-sec"; l.append(...big); g.append(l); grid.prepend(g); }
      [...grid.children].forEach(g => { if (g.classList.contains("d-now")) return; if (![...g.querySelectorAll(".ml button")].some(b => getComputedStyle(b).display !== "none")) return g.remove(); const n = NAME[g.querySelector(".mc-h").textContent.trim()]; if (n) g.classList.add(n); });
      grid.classList.add("n" + grid.querySelectorAll(":scope > .d-grp:not(.d-now)").length); }
    if (sec !== "practice") host.classList.remove("d-prac"); if (sec === "all") host.classList.remove("d-learn");
    // «Я»: the profile card and the numbers sit side by side, awards under them in their own card
    const hero = host.querySelector(":scope > .pf-hero"), stats = host.querySelector(":scope > .pf-stats");
    if (hero && stats) { const top = document.createElement("div"); top.className = "d-me-top"; hero.before(top); top.append(hero, stats); }
    const bd = host.querySelector(":scope > .bd-grid"), bh = bd && bd.previousElementSibling;
    if (bd) { const aw = document.createElement("div"); aw.className = "d-grp d-aw"; bd.before(aw); if (bh && bh.classList.contains("mc-h")) aw.appendChild(bh); aw.appendChild(bd); }
  }
  ["learn", "practice", "all"].forEach(k => { const f = A.EXTRA[k]; if (!f) return; A.EXTRA[k] = (host, arg) => { const r = f(host, arg); layout(host, k); return r; }; });

  // Lana 12-18 04:32: the middle button opens a whole PAGE «Усі сторінки» (not a sheet), and the glass drop moves onto it like onto any tab
  A.EXTRA.menu = host => {
    const N = A.NAV; if (!N) { host.innerHTML = `<h1 class="page-h">Усі сторінки</h1>`; return; }
    host.innerHTML = `<h1 class="page-h">Усі сторінки</h1><input class="mn-q" type="search" placeholder="Знайти сторінку…" aria-label="Знайти сторінку">
      ${["learn", "practice", "all"].map(sec => `<section class="mn-sec"><h2>${A.esc(N.SECTIONS[sec].t)}</h2><div class="mn-grid">${N.rowsOf(sec).flatMap(([, r]) => r).map(([id, e, tt, hint]) => `<button data-go="${id}" data-q="${A.esc((tt + " " + hint).toLowerCase())}"><i>${e}</i><b>${A.esc(tt)}</b><small>${A.esc(hint)}</small></button>`).join("")}</div></section>`).join("")}<p class="mn-none" hidden>Нічого не знайдено</p>`;
    const q = host.querySelector(".mn-q"); q.oninput = () => { const v = q.value.trim().toLowerCase(); let any = 0; host.querySelectorAll(".mn-grid button").forEach(b => { b.hidden = !!v && !b.dataset.q.includes(v); if (!b.hidden) any = 1; }); host.querySelectorAll(".mn-sec").forEach(x => x.hidden = !x.querySelector("button:not([hidden])")); host.querySelector(".mn-none").hidden = !!any; };
    host.querySelectorAll(".mn-grid [data-go]").forEach(b => b.onclick = () => A.go(b.dataset.go));
  };
  const mnCss = document.createElement("style"); mnCss.textContent = `
  #view .mn-q { width: 100%; margin: 4px 0 18px; padding: 13px 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.07); color: #fff; font: inherit; font-size: 16px; outline: none; }
  #view .mn-sec h2 { font-size: 15px; letter-spacing: .02em; margin: 18px 2px 10px; opacity: .75; }
  #view .mn-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; } @media (min-width: 721px) { #view .mn-grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); } }
  #view .mn-grid button { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 6px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,.10); background: rgba(255,255,255,.06); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #fff; font: inherit; text-align: center; cursor: pointer; transition: transform .2s ease, background .2s ease; }
  #view .mn-grid button:active { transform: scale(.95); background: rgba(255,255,255,.12); }
  #view .mn-grid i { width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center; font-style: normal; font-size: 22px; background: rgba(255,255,255,.08); line-height: 0; }
  #view .mn-grid i .lxw { width: 24px !important; height: 24px !important; margin: 0 !important; vertical-align: 0 !important; } #view .mn-grid i .lxw svg { width: 24px; height: 24px; }
  #view .mn-grid b { font-size: 13px; font-weight: 600; line-height: 1.2; } #view .mn-grid small { font-size: 11px; opacity: .6; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  #view .mn-grid i, #view .mn-grid i svg.lx { color: #fff !important; }
  #view .mn-none { text-align: center; opacity: .6; margin-top: 30px; }`;
  document.head.appendChild(mnCss);
  // the middle button goes to #menu (capture: before mobile.js opens its sheet)
  document.addEventListener("click", e => { const lg = e.target.closest("#mBar .mb-logo"); if (!lg) return; e.preventDefault(); e.stopImmediatePropagation(); const sh = document.getElementById("mSheet"); if (sh) sh.classList.remove("on"); A.go("menu"); }, true);
  const mnCur = () => { const bar = document.getElementById("mBar"); if (!bar) return; const on = /^#menu\b/.test(location.hash); if (on) bar.querySelectorAll("button[data-m]").forEach(b => b.setAttribute("aria-current", b.classList.contains("mb-logo") ? "true" : "false")); else { const lg = bar.querySelector(".mb-logo"); if (lg && lg.getAttribute("aria-current") === "true") lg.setAttribute("aria-current", "false"); } };
  addEventListener("hashchange", () => setTimeout(mnCur, 0)); setTimeout(mnCur, 300);

  // the glass drop under the open tab + the «all pages» icon instead of the logo
  (function glassBar() {
    const bar = document.getElementById("mBar"); if (!bar) return setTimeout(glassBar, 400);
    const lg = bar.querySelector(".mb-logo"); if (lg && !lg.querySelector(".mb-all")) lg.insertAdjacentHTML("beforeend", `<svg class="mb-all" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="7" cy="7" r="3.2"/><circle cx="17" cy="7" r="3.2"/><circle cx="7" cy="17" r="3.2"/><circle cx="17" cy="17" r="3.2"/></svg>`);
    let ind = bar.querySelector(".mb-ind"); if (!ind) { ind = document.createElement("i"); ind.className = "mb-ind"; ind.setAttribute("aria-hidden", "true"); bar.prepend(ind); }
    let last = null;
    const place = (to) => { const b = (to && to.nodeType === 1 && to) || (/^#menu\b/.test(location.hash) ? bar.querySelector('.mb-logo') : bar.querySelector('button[aria-current="true"]:not(.mb-logo)')); if (!b) { ind.classList.remove("on"); return; }
      const br = bar.getBoundingClientRect(), r = b.getBoundingClientRect(); if (!r.width) return;
      ind.style.width = r.width + "px"; ind.style.transform = `translateX(${r.left - br.left}px)`; ind.classList.add("on"); last = b; };
    // Lana 12-18: the drop moves the moment a button is tapped (also to «Усі сторінки»), gently, no bounce
    bar.addEventListener("pointerdown", e => { const b = e.target.closest("button[data-m]"); if (b) place(b); });
    new MutationObserver(() => place()).observe(bar, { subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-expanded"] });
    addEventListener("resize", () => place()); setTimeout(() => place(), 60);
  })();
  // icon-only bottom menu: keep the names for screen readers and as a hover hint
  const mbl = () => document.querySelectorAll("#mBar > button[data-m]").forEach(b => { const t = (b.querySelector("span") || {}).textContent; if (t) { b.setAttribute("aria-label", t); b.title = t; } }); mbl(); setTimeout(mbl, 1500);

  // the first screen was drawn before mobile.js shared the 4 sections: draw it again once, now with the new menu
  if (!phone() && A.NAV && A.reroute) A.reroute();
  matchMedia(PH).addEventListener && matchMedia(PH).addEventListener("change", () => A.reroute && A.reroute());
})();

// ── SAFE AREA (Lana 12-18): Lailish saved to the iPhone home screen runs full-screen under the status bar,
// clock and Dynamic Island, so every fixed/floating bar keeps clear of the notch (top) and the home indicator (bottom).
// env() is 0 in a normal browser tab and on desktop, so nothing moves there.
(function () {
  const st = document.createElement("style"); st.id = "lxSafe";
  st.textContent = `
  :root { --sat: env(safe-area-inset-top, 0px); --sab: env(safe-area-inset-bottom, 0px); --sal: env(safe-area-inset-left, 0px); --sar: env(safe-area-inset-right, 0px); }
  /* city game HUD */
  #gHud .g-tools { top: calc(16px + var(--sat)) !important; right: calc(16px + var(--sar)) !important; }
  #gHud .g-stats { top: calc(16px + var(--sat)) !important; left: calc(16px + var(--sal)) !important; }
  #gHud .g-stage { top: calc(86px + var(--sat)) !important; }
  #gHud .g-hint { bottom: calc(18px + var(--sab)) !important; }
  #gHud #gPanel.gq { bottom: calc(16px + var(--sab)) !important; max-height: calc(100vh - 110px - var(--sat) - var(--sab)) !important; }
  .gh-arch { top: calc(18px + var(--sat)) !important; }
  .gh-content.gq { top: calc(18px + var(--sat)) !important; bottom: calc(18px + var(--sab)) !important; }
  #backCity, .gpu-hint { bottom: calc(18px + var(--sab)) !important; }
  #buddy { margin-bottom: var(--sab); margin-left: var(--sal); }
  @media (max-width: 720px) {
    #gHud .g-stage { top: calc(110px + var(--sat)) !important; }
  }
  @media (max-width: 640px) {
    #gHud .g-tools { top: calc(10px + var(--sat)) !important; left: calc(8px + var(--sal)) !important; right: calc(8px + var(--sar)) !important; }
    #gHud .g-stats { top: calc(66px + var(--sat)) !important; left: calc(8px + var(--sal)) !important; }
    #gHud #gPanel.gq { bottom: calc(8px + var(--sab)) !important; }
  }
  @media (max-width: 700px) {
    .gh-content.gq { top: auto !important; bottom: calc(10px + var(--sab)) !important; max-height: calc(74% - var(--sat)) !important; }
  }
  /* full-screen windows: wardrobe and park games (Lana 12-18: the wardrobe header sat under the iPhone clock) */
  .wd-top { padding-top: calc(12px + var(--sat)) !important; }
  .pk-top { padding-top: calc(14px + var(--sat)) !important; }
  #wdOv, #pkOv { padding-left: var(--sal); padding-right: var(--sar); }
  #bdSheet .bs { max-height: calc(88vh - var(--sat)) !important; padding-bottom: calc(22px + var(--sab)) !important; }
  #outOv, .ws-back, #mName, #cbBig { padding-top: calc(16px + var(--sat)) !important; padding-bottom: calc(16px + var(--sab)) !important; }
  @media (max-width: 720px) {
    .wd-bar { padding-bottom: calc(10px + var(--sab)) !important; }
    .pk-top { padding-top: calc(10px + var(--sat)) !important; }
  }
  /* Lana 12-18: no rubber-band pull past the top or bottom of a page (iOS showed empty space when held) */
  html, body { overscroll-behavior: none; }
  html { background-color: rgb(10,9,24); }
  /* phone: the page fades into darkness behind the floating bottom menu (Lana 12-18: content and the bright city
     showed through and under the menu while the rest of the page was dimmed) */
  #mFade { display: none; }
  @media (max-width: 720px) {
    #mFade { display: block; position: fixed; left: 0; right: 0; bottom: 0; height: calc(var(--sab) + 112px); z-index: 239; /* above the page, under #mSheet (240) and the menu (250) */ pointer-events: none;
      background: linear-gradient(180deg, rgba(10,9,24,0) 0%, rgba(10,9,24,.7) 34%, rgba(10,9,24,.96) 64%, rgb(10,9,24) 84%); }
    body.playing #mFade, body.lsn-open #mFade { display: none; }
  }`;
  document.head.appendChild(st);
  const fade = () => { const bar = document.getElementById("mBar"); if (!bar || document.getElementById("mFade")) return !!bar;
    const f = document.createElement("div"); f.id = "mFade"; f.setAttribute("aria-hidden", "true");
    bar.before(f); return true; };
  if (!fade()) { let n = 0; const t = setInterval(() => { if (fade() || ++n > 40) clearInterval(t); }, 250); }
})();

/* Lana 12-18 13:53: «дублі прибери і організуй в одному місці»: one menu row per page */
(function () {
  const A = window.APP; if (!A || !A.NAV) return;
  const GONE = ["reading~listen", "reading~games", "account", "start", "notes"];
  try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => { for (let i = g[1].length - 1; i >= 0; i--) {
    const r = g[1][i]; if (GONE.includes(r[0])) g[1].splice(i, 1);
    else if (r[0] === "reading") { r[2] = "Читання й слухання"; r[3] = "історії, казки, світи ігор: читай або слухай"; } } })); } catch (e) {}
  try { Object.values(A.HUBS || {}).forEach(l => { for (let i = l.length - 1; i >= 0; i--) { const k = String(l[i][0]);
    if (GONE.includes(k)) l.splice(i, 1); else if (k === "reading") l[i][1] = "📖 Читання й слухання"; } }); } catch (e) {}
  try { A.NAV.GROUP_OF["reading~listen"] = A.NAV.GROUP_OF["reading~games"] = A.NAV.GROUP_OF.reading; } catch (e) {}
  // «Як почати» lives in «Довідка»: tour button at the top of the help page
  const tourBtn = () => { if (!/^#help/.test(location.hash) || document.getElementById("hcTour")) return;
    const v = document.getElementById("view"); if (!v || !A.tour) return; const h = v.querySelector(":scope > h1.page-h, :scope > h1, .hc-wrap"); if (!h) return;
    const d = document.createElement("div"); d.id = "hcTour"; d.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 12px";
    d.innerHTML = `<button class="btn accent" type="button">▶ Екскурсія по додатку</button><button class="btn ghost" type="button" data-go="start">❓ Як почати</button>`;
    d.firstChild.onclick = () => A.tour(); if (h.matches(".hc-wrap")) h.before(d); else h.after(d); };
  window.addEventListener("hashchange", () => setTimeout(tourBtn, 400));
  new MutationObserver(() => tourBtn()).observe(document.getElementById("view") || document.body, { childList: true });
})();

// ── OWN PICKER (Lana 12-18: «там, де вибирати варіації, мають бути наші створені, а не просто кастомні»).
// Every <select> inside the page becomes a glass button; tapping it opens our own sheet (bottom sheet on phone,
// centred card on desktop) with groups, level colours, a tick on the current choice and search for long lists.
// The real <select> stays hidden underneath and still gets .value + a "change" event, so page code keeps working.
// The games page («Ігри») gets one «Слова для гри» card (sources + topics by level) and 2×2 game tiles.
(function () {
  const A = window.APP; if (!A) return;
  const LV = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CHK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CHEV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const st = document.createElement("style"); st.id = "lxPickCss";
  st.textContent = `
  .lx-hid { position: absolute !important; width: 1px !important; height: 1px !important; opacity: 0 !important; pointer-events: none !important; overflow: hidden !important; }
  .lx-sel { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; max-width: 420px; min-height: 48px; padding: 10px 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: #fff; font: 500 15px Inter, sans-serif; text-align: left; cursor: pointer; }
  .lx-sel span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .lx-sel svg { flex: none; opacity: .7; }
  .lx-sel.ph span { opacity: .6; }
  #lxPick { position: fixed; inset: 0; z-index: 2147483300; background: rgba(6,5,16,.45); display: flex; align-items: flex-end; justify-content: center; animation: lxpIn .2s ease; }
  @keyframes lxpIn { from { opacity: 0; } } @keyframes lxpUp { from { transform: translateY(40px); opacity: .4; } }
  #lxPick .lxp { width: 100%; max-height: 82vh; display: flex; flex-direction: column; padding: 18px 14px calc(14px + env(safe-area-inset-bottom, 0px)); border-radius: 28px 28px 0 0; background: rgba(28,25,52,.92); border-top: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(22px) saturate(150%); -webkit-backdrop-filter: blur(22px) saturate(150%); color: #fff; animation: lxpUp .26s cubic-bezier(.25,.8,.25,1); box-sizing: border-box; }
  @media (min-width: 721px) { #lxPick { align-items: center; } #lxPick .lxp { max-width: 520px; max-height: 80vh; border-radius: 24px; border: 1px solid rgba(255,255,255,.16); } }
  #lxPick .lxp-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 4px 14px; min-height: 40px; }
  #lxPick .lxp-top h3 { margin: 0; font: 500 16px Unbounded, sans-serif; }
  #lxPick .lxp-x { flex: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.08); color: #fff; font-size: 16px; cursor: pointer; }
  #lxPick .lxp-q { width: 100%; box-sizing: border-box; margin: 0 0 12px; padding: 12px 16px; border-radius: 14px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: #fff; font: 500 15px Inter, sans-serif; outline: none; }
  #lxPick .lxp-b { overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; margin: 0 -4px; padding: 0 4px; }
  #lxPick .lxp-g { margin: 0 0 14px; }
  #lxPick .lxp-h { display: flex; align-items: center; gap: 8px; margin: 0 4px 8px; font: 600 12px Inter, sans-serif; letter-spacing: .06em; text-transform: uppercase; color: var(--c, rgba(255,255,255,.6)); }
  #lxPick .lxp-h::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--c, rgba(255,255,255,.4)); }
  #lxPick .lxp-l { display: flex; flex-direction: column; gap: 6px; }
  #lxPick .lxp-l.chips { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  #lxPick .lxp-l button { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; min-height: 48px; padding: 10px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.05); color: #fff; font: 500 15px/1.3 Inter, sans-serif; text-align: left; cursor: pointer; }
  #lxPick .lxp-l button.on { border-color: var(--c, #a78bfa); background: rgba(167,139,250,.18); }
  #lxPick .lxp-l button svg { flex: none; color: #22c55e; }
  #lxPick .lxp-l button:active { transform: scale(.98); }
  #lxPick .lxp-none { padding: 20px 6px; opacity: .6; text-align: center; }
  /* games page */
  .gm-deck { display: flex; align-items: center; gap: 12px; width: 100%; margin: 14px 0 12px; padding: 14px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: #fff; text-align: left; cursor: pointer; box-sizing: border-box; }
  .gm-deck .gm-t { flex: 1; min-width: 0; } .gm-deck small { display: block; font: 500 12px Inter, sans-serif; opacity: .6; margin-bottom: 2px; }
  .gm-deck b { display: block; font: 600 16px Inter, sans-serif; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .gm-deck .gm-dot { flex: none; width: 12px; height: 12px; border-radius: 50%; background: var(--c, #a78bfa); }
  .gm-deck svg { flex: none; opacity: .7; }
  #gPick.gm-tiles { display: grid !important; grid-template-columns: 1fr 1fr; gap: 8px; padding: 0 !important; border: 0 !important; background: none !important; border-radius: 0 !important; }
  #gPick.gm-tiles button { display: flex !important; flex-direction: column; align-items: flex-start; gap: 2px; min-height: 64px; padding: 12px 14px !important; border-radius: 18px !important; border: 1px solid rgba(255,255,255,.12) !important; background: rgba(255,255,255,.05) !important; color: #fff !important; font: 600 14px Inter, sans-serif !important; text-align: left; white-space: normal !important; }
  #gPick.gm-tiles button small { font: 500 12px Inter, sans-serif; opacity: .6; }
  #gPick.gm-tiles button[aria-pressed="true"] { background: rgba(167,139,250,.22) !important; border-color: rgba(196,181,253,.6) !important; }
  .toolbar.gm-hide { display: none !important; }
  @media (max-width: 720px) { .lead.gm-lead { display: none; } }`;
  document.head.appendChild(st);

  let onClose = null;
  const closePick = () => { const o = document.getElementById("lxPick"); if (o) o.remove(); if (onClose) { const f = onClose; onClose = null; f(); } };
  addEventListener("hashchange", closePick);
  // groups: [{ label, c, chips, items: [{ v, t }] }]
  const pick = A.PICK = ({ title, groups, cur, onPick, search }) => {
    closePick();
    const n = groups.reduce((s, g) => s + g.items.length, 0);
    const o = document.createElement("div"); o.id = "lxPick"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", title || "Вибір");
    o.innerHTML = `<div class="lxp"><div class="lxp-top"><h3>${esc(title || "Обери")}</h3><button class="lxp-x" aria-label="Закрити">✕</button></div>
      ${search || n > 14 ? `<input class="lxp-q" type="search" placeholder="Пошук" autocomplete="off">` : ""}
      <div class="lxp-b">${groups.map(g => `<div class="lxp-g" style="${g.c ? `--c:${g.c}` : ""}">${g.label ? `<div class="lxp-h">${esc(g.label)}</div>` : ""}<div class="lxp-l${g.chips ? " chips" : ""}">${g.items.map(it => `<button data-v="${esc(it.v)}" class="${it.v === cur ? "on" : ""}"><span>${esc(it.t)}</span>${it.v === cur ? CHK : ""}</button>`).join("")}</div></div>`).join("")}<div class="lxp-none" hidden>Нічого не знайдено</div></div></div>`;
    document.body.appendChild(o);
    o.addEventListener("click", e => {
      if (e.target === o || e.target.closest(".lxp-x")) return closePick();
      const b = e.target.closest("[data-v]"); if (!b) return; const v = b.dataset.v; onClose = null; closePick(); onPick && onPick(v); });
    const q = o.querySelector(".lxp-q");
    if (q) q.addEventListener("input", () => { const t = q.value.trim().toLowerCase(); let any = false;
      o.querySelectorAll(".lxp-g").forEach(g => { let k = 0; g.querySelectorAll("[data-v]").forEach(b => { const ok = !t || b.textContent.toLowerCase().includes(t); b.hidden = !ok; if (ok) k++; }); g.hidden = !k; if (k) any = true; });
      o.querySelector(".lxp-none").hidden = any; });
    const on = o.querySelector(".lxp-l .on"); if (on) on.scrollIntoView({ block: "center" });
    return o;
  };

  // generic: every <select> in the page
  const groupsOf = sel => { const out = []; let loose = null;
    [...sel.children].forEach(ch => {
      if (ch.tagName === "OPTGROUP") out.push({ label: ch.label, c: LV[ch.label] || null, items: [...ch.children].filter(x => !x.disabled).map(x => ({ v: x.value, t: x.textContent.trim() })) });
      else if (ch.tagName === "OPTION" && !(ch.value === "" && ch.index === 0 && sel.querySelector("optgroup"))) { if (!loose) { loose = { label: "", items: [] }; out.push(loose); } if (!ch.disabled) loose.items.push({ v: ch.value, t: ch.textContent.trim() }); } });
    return out.filter(g => g.items.length); };
  const labelOf = sel => { const o = sel.options[sel.selectedIndex]; return o ? o.textContent.trim() : ""; };
  const enhance = sel => {
    if (sel.dataset.lx || sel.multiple || sel.size > 1 || sel.closest("#lxPick")) return; sel.dataset.lx = "1";
    const b = document.createElement("button"); b.type = "button"; b.className = "lx-sel";
    const sync = () => { b.innerHTML = `<span>${esc(labelOf(sel))}</span>${CHEV}`; b.classList.toggle("ph", sel.value === ""); b.disabled = sel.disabled; };
    sync(); sel.classList.add("lx-hid"); sel.tabIndex = -1; sel.after(b);
    sel.addEventListener("change", sync);
    b.onclick = () => pick({ title: sel.getAttribute("aria-label") || (sel.labels && sel.labels[0] && sel.labels[0].textContent.trim()) || labelOf(sel) || "Обери", groups: groupsOf(sel), cur: sel.value,
      onPick: v => { if (sel.value === v) return; sel.value = v; sync(); sel.dispatchEvent(new Event("input", { bubbles: true })); sel.dispatchEvent(new Event("change", { bubbles: true })); } });
  };
  const scan = root => (root || document).querySelectorAll("#view select:not([data-lx]):not(#gUnit), #sndPanel select:not([data-lx])").forEach(enhance);
  const view = document.getElementById("view");
  if (view) new MutationObserver(() => scan()).observe(view, { childList: true, subtree: true });
  scan();

  // games page: one «Слова для гри» card + game tiles with a short hint
  const HINT = { pairs: "слово + переклад", quiz: "45 секунд на швидкість", scramble: "з розсипаних літер", dict: "диктант на слух" };
  const gamesUI = host => {
    const tb = host.querySelector(".toolbar"), sel = host.querySelector("#gUnit"); if (!tb || !sel || host.querySelector(".gm-deck")) return;
    sel.dataset.lx = "skip"; tb.classList.add("gm-hide"); const ld = host.querySelector(".lead"); if (ld) ld.classList.add("gm-lead");
    const src = (location.hash.split("~")[1] || "mine");
    const mine = [...tb.querySelectorAll(".seg [data-go]")].map(b => ({ v: b.dataset.go.split("~")[1], t: b.textContent.trim() }));
    const groups = [{ label: "Мої слова", chips: true, items: mine }].concat(groupsOf(sel));
    let name = "", lv = null; groups.forEach(g => g.items.forEach(it => { if (it.v === src) { name = it.t; lv = g.c; } }));
    const d = document.createElement("button"); d.type = "button"; d.className = "gm-deck"; if (lv) d.style.setProperty("--c", lv);
    d.innerHTML = `<i class="gm-dot"></i><span class="gm-t"><small>Слова для гри</small><b>${esc(name || "Обери слова")}</b></span>${CHEV}`;
    d.onclick = () => pick({ title: "Слова для гри", groups, cur: src, search: true, onPick: v => { if (v !== src) A.go("games~" + v); } });
    tb.after(d);
    const tiles = () => { const gp = host.querySelector("#gPick"); if (!gp || gp.classList.contains("gm-tiles")) return; gp.classList.add("gm-tiles");
      gp.querySelectorAll("[data-g]").forEach(b => { if (HINT[b.dataset.g] && !b.querySelector("small")) b.insertAdjacentHTML("beforeend", `<small>${HINT[b.dataset.g]}</small>`); }); };
    tiles(); };
  const g0 = A.EXTRA && A.EXTRA.games;
  if (g0) A.EXTRA.games = function (host, src) { const r = g0.apply(this, arguments); try { gamesUI(host); } catch (e) {} return r; };
  // the «Ігри» tab inside a topic uses the same game picker
  if (view) new MutationObserver(() => { if (view.querySelector("#gUnit") && !view.querySelector(".gm-deck")) try { gamesUI(view.querySelector("#gUnit").closest(".toolbar").parentElement); } catch (e) {} const gp = view.querySelector("#gPick:not(.gm-tiles)"); if (gp) { gp.classList.add("gm-tiles"); gp.querySelectorAll("[data-g]").forEach(b => { if (HINT[b.dataset.g] && !b.querySelector("small")) b.insertAdjacentHTML("beforeend", `<small>${HINT[b.dataset.g]}</small>`); }); } }).observe(view, { childList: true, subtree: true });
})();

/* Lana 12-18 14:00 (list items 3, 5, 9, 10, 12, 14, 15) */
(function () {
  const A = window.APP; if (!A || !A.NAV) return;
  const S = () => A.S || {};
  // 15: one name for the speaking page: «Говоріння»
  try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => g[1].forEach(r => { if (r[0] === "speak") { r[2] = "Говоріння"; r[3] = "говори вголос, і кожне слово перевіряється"; } }))); } catch (e) {}
  try { Object.values(A.HUBS || {}).forEach(l => l.forEach(x => { if (String(x[0]) === "speak") x[1] = "🎙️ Говоріння"; })); } catch (e) {}
  // 3: «Як почати» is not a page any more, only «Довідка» (tour button stays on top of it)
  try { Object.defineProperty(A.EXTRA, "start", { get: () => () => setTimeout(() => A.go("help"), 0), set: () => {}, configurable: true }); } catch (e) {}
  // 12: the public site (github.io) has no AI: pages that need AI are hidden there and come back once it has AI (list: lailish-qa/return-list.md)
  const AI_PAGES = ["chat", "songs", "listen"];
  if (A.PUBLIC_SITE) {
    try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => { for (let i = g[1].length - 1; i >= 0; i--) if (AI_PAGES.includes(g[1][i][0])) g[1].splice(i, 1); })); } catch (e) {}
    try { Object.values(A.HUBS || {}).forEach(l => { for (let i = l.length - 1; i >= 0; i--) if (AI_PAGES.includes(String(l[i][0]).split("~")[0])) l.splice(i, 1); }); } catch (e) {}
    AI_PAGES.forEach(r => { try { Object.defineProperty(A.EXTRA, r, { get: () => () => setTimeout(() => A.go("practice"), 0), set: () => {}, configurable: true }); } catch (e) {} });
  }
  const css = document.createElement("style");
  css.textContent = `#view .mc-h > button[data-go="placement"], #view .ac-btns [data-go="placement"], #hcTour [data-go="start"] { display: none !important; }
    ${A.PUBLIC_SITE ? `.cs-new-h, .cs-new, ${AI_PAGES.map(r => `[data-go="${r}"], [data-go^="${r}~"]`).join(", ")} { display: none !important; }` : ""}
    #nbEmpty { margin: 4px 0 16px; padding: 18px; border-radius: 24px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
    #nbEmpty b { display: block; font-size: 17px; margin-bottom: 6px } #nbEmpty p { margin: 0 0 14px; opacity: .85 }
    @media (max-width: 720px) { #xv.nb-empty > :not(#nbEmpty) { display: none !important; } }`;
  document.head.appendChild(css);
  // 9: pages that are empty before the first lesson show ONE hint instead
  const fresh = () => { const s = S(); if (Object.keys(s.words || {}).length || Object.keys(s.phr || {}).length || Object.keys(s.gram || {}).length) return false;
    return !Object.values(s.units || {}).some(u => u && (u.best != null || (u.exs && Object.keys(u.exs).length))); };
  const EMPTY = { gramrev: "Тут будуть теми граматики, які пора повторити.", history: "Тут буде видно, що ти пройшла і що почала.", analysis: "Тут будуть твої сильні й слабкі місця.", cando: "Тут будуть галочки «Я вмію» за пройдені уроки." };
  const empty = () => { const v = (A.route ? A.route() : {}).view || "", xv = document.getElementById("xv"); if (!xv || !EMPTY[v] || !fresh()) return;
    if (xv.querySelector("#nbEmpty")) return; xv.classList.add("nb-empty");
    const d = document.createElement("div"); d.id = "nbEmpty";
    d.innerHTML = `<b>Почни з першого уроку</b><p>${EMPTY[v]} Після першого уроку все з'явиться саме.</p><button class="btn accent" type="button" data-go="levels">Перший урок →</button>`;
    xv.prepend(d); };
  // 10 + 14: texts — no praise before the first lesson; one word count everywhere
  const TXT = [[/I'm so proud of you!/, () => fresh() ? "Let's start your first lesson!" : null], [/\b10 ?0(?:00|43) (слів|слова)/g, () => wordsN()],
    [/^слів у банку$/, () => "слів у Повторенні"], [/Теми · 10 ?043/, () => "Теми · " + wordsNum()], [/(?<=разом |\/)10 ?043\b/g, () => wordsNum()],
    [/^10 043 слова у 44 темах від A1 до C2, готові фрази для ситуацій і всі слова з нашої дошки й курсу\./, () => { const t = bankTotal(); return t > 10043 ? `Усього ${t.toLocaleString("uk-UA")} слів: 10 043 у 44 темах від A1 до C2 і ${(t - 10043).toLocaleString("uk-UA")} з нашої дошки й курсу, плюс готові фрази для ситуацій.` : null; }]];
  const wordsNum = () => { const n = (A.BANK && A.BANK.BANK && A.BANK.BANK.length) || 10043; return n.toLocaleString("uk-UA").replace(/\s/g, " "); };
  const wordsN = () => { const n = (A.BANK && A.BANK.BANK && A.BANK.BANK.length) || 10043, k = n % 100, l = n % 10; return wordsNum() + " " + (k > 10 && k < 20 ? "слів" : l === 1 ? "слово" : l > 1 && l < 5 ? "слова" : "слів"); };
  const bankTotal = () => { for (const e of document.querySelectorAll("#view small, #view span, #view b, #view div")) { if (e.children.length) continue; const m = /^\/\s*(\d{5,6})$/.exec(e.textContent.trim()); if (m) return +m[1]; } return 0; };
  const fixText = root => { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = tw.nextNode())) { const v = n.nodeValue; if (!v || v.length > 400) continue; let t = v; for (const [re, f] of TXT) if (re.test(t)) { const r = f(); if (r != null) t = t.replace(re, r); re.lastIndex = 0; } if (t !== v) n.nodeValue = t; } };
  let sch = false; const run = () => { sch = false; try { empty(); fixText(document.getElementById("view") || document.body); const k = document.getElementById("kpiWords"); if (k) fixText(k.parentElement); } catch (e) {} };
  new MutationObserver(() => { if (!sch) { sch = true; requestAnimationFrame(run); } }).observe(document.body, { childList: true, subtree: true });
  setTimeout(run, 0);
  // «слів у Повторенні» opens «Повторення», not «Банк слів»
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest('.mp-stat[data-go="bank"]'); if (b && /Повторенні/.test(b.textContent)) { e.preventDefault(); e.stopImmediatePropagation(); A.go("review"); } }, true);
})();

// ── NOTICES (Lana 12-18 14:14): every pop-up message (toast, «Сайт може гальмувати», voices download, library toast)
// on the phone is one full-width glass strip sitting just ABOVE the floating bottom menu, never on top of it.
// Where the menu is hidden (lesson player, city game) the strip goes to the bottom edge.
(function () {
  const st = document.createElement("style"); st.id = "lxNotice";
  st.textContent = `@media (max-width: 720px) {
  html :is(#toast, .toast, .gpu-hint, #vdl, #lbToast) { left: calc(14px + env(safe-area-inset-left, 0px)) !important; right: calc(14px + env(safe-area-inset-right, 0px)) !important; width: auto !important; max-width: none !important; transform: none !important; translate: none !important;
    bottom: calc(env(safe-area-inset-bottom, 0px) + 84px) !important; box-sizing: border-box; margin: 0 !important; padding: 14px 16px !important; border-radius: 20px !important; text-align: left !important;
    background: rgba(28,25,52,.94) !important; border: 1px solid rgba(255,255,255,.16) !important; color: #fff !important; box-shadow: 0 12px 30px rgba(0,0,0,.35) !important; font: 500 14px/1.4 Inter, sans-serif !important; z-index: 2147483500 !important; }
  html :is(.gpu-hint, #vdl) button { margin-top: 10px; }
  html body:is(.playing, .lsn-open) :is(#toast, .toast, .gpu-hint, #vdl, #lbToast) { bottom: calc(env(safe-area-inset-bottom, 0px) + 12px) !important; }
  }`;
  document.head.appendChild(st);
})();

/* Lana 12-18 14:25: «Я» = ONE page, variant A (account mockup): her chosen character IS the avatar in the first card (✎ Змінити, no second
   character block), 4 numbers (серія · мета дня · монети · зірки), «Мій прогрес» with Li (Li lives only here and on #me), one row of awards + «Усі»,
   3 tiles (Моя історія · Я вмію · Аналіз знань), «Акаунт» list (Налаштування, Довідка, Перенести прогрес, Вийти, Видалити). #account → #all. */
(function () {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const S = () => A.S || {}, esc = A.esc || (s => String(s));
  try { Object.defineProperty(A.EXTRA, "account", { get: () => () => setTimeout(() => A.go("all"), 0), set: () => {}, configurable: true }); } catch (e) {}
  try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => { for (let i = g[1].length - 1; i >= 0; i--) if (g[1][i][0] === "account") g[1].splice(i, 1); })); } catch (e) {}
  const css = document.createElement("style");
  css.textContent = `#view .ac-card [data-go="account"], #view [data-to="account"] { display: none !important; }
  #view .pf-hero { position: relative; } #view .pf-hero .pf-id small + small { display: none; }
  #view .pf-edit { position: absolute; top: 12px; right: 12px; z-index: 3; display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.1); color: #fff; font: inherit; font-size: 13px; font-weight: 800; cursor: pointer; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
  #view .pf-prog { display: flex; align-items: center; gap: 12px; width: 100%; margin: 12px 0 0; padding: 14px 16px; border-radius: 24px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.07); color: #fff; font: inherit; text-align: left; cursor: pointer; -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
  #view .pf-prog .pf-li { width: 78px; height: 78px; flex: none; position: relative; }
  #view .pf-prog .pf-li .sb-art { position: relative; width: 100%; height: 100%; } #view .pf-prog .pf-li .sb-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; } #view .pf-prog .pf-li .sb-fx { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); overflow: visible; } #view .pf-prog .pf-li .sb-shadow, #view .pf-prog .pf-li .sb-halo { display: none; }
  #view .pf-prog .pf-pt { flex: 1; min-width: 0 } #view .pf-prog b { display: block; font-size: 16px } #view .pf-prog small { display: block; opacity: .7; font-size: 13px; margin-top: 2px }
  #view .pf-prog .pf-bar { display: block; height: 8px; border-radius: 9px; background: rgba(255,255,255,.12); overflow: hidden; margin: 8px 0 4px } #view .pf-prog .pf-bar i { display: block; height: 100%; background: linear-gradient(90deg,#8b5cf6,#ec4899) }
  #view .pf-prog em { font-style: normal; opacity: .6; font-size: 20px }
  #view .bd-grid:not(.pf-open) > .bd:nth-child(n+4) { display: none !important; }
  #view .pf-t3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 12px; }
  #view .pf-t3 button { padding: 14px 6px 12px; border-radius: 20px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.07); color: #fff; font: inherit; font-size: 13px; font-weight: 800; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; }
  #view .pf-t3 button i { font-style: normal; font-size: 22px; line-height: 1; }
  #view .pf-gone { display: none !important; }`;
  document.head.appendChild(css);
  const after = (host, ref, el) => { const top = ref && ref.closest(".d-me-top"); (top || ref).after(el); };
  function shape(host) {
    if (!host || host.querySelector(".pf-prog")) return;
    const s = S(), hero = host.querySelector(".pf-hero"), stats = host.querySelector(".pf-stats"); if (!hero || !stats) return;
    // 1. the chosen character is the avatar; one small «Змінити» on the card
    const ed = document.createElement("button"); ed.type = "button"; ed.className = "pf-edit"; ed.innerHTML = "✎ Змінити"; ed.setAttribute("aria-label", "Змінити персонажа");
    ed.onclick = e => { e.stopPropagation(); A.go("mascot"); }; hero.appendChild(ed);
    // 2. numbers: серія · мета дня · монети · зірки (awards count moves to the awards row)
    const top = stats.querySelector("[data-bd-top]");
    if (top) { const d = (s.days || {})[A.today ? A.today() : ""] || {}, goal = s.goal || 15, rev = Math.min(d.rev || 0, goal);
      const nb = document.createElement("button"); nb.dataset.go = "review"; nb.innerHTML = `<i>🎯</i><span><b>${rev}/${goal}</b><small>мета дня</small></span>`;
      nb.onclick = () => A.go("review"); top.replaceWith(nb); const sh = stats.querySelector('[data-go="shop"]'); if (sh) stats.insertBefore(nb, sh); }
    // 3. «Мій прогрес» with Li
    const units = (A.C && A.C.levels || []).flatMap(l => l.units), doneU = units.filter(u => (((s.units || {})[u.id] || {}).best || 0) >= 70).length, pct = Math.round(doneU / Math.max(1, units.length) * 100);
    const sN = parseInt(((document.getElementById("streakTxt") || {}).textContent || "").replace(/^Серія:\s*/, ""), 10) || 0;
    const pr = document.createElement("button"); pr.type = "button"; pr.className = "pf-prog";
    const liT = document.createElement("div"); liT.innerHTML = A.BUDDY_STREAK ? A.BUDDY_STREAK.html(sN) : ""; const liArt = liT.querySelector(".sb-art");
    pr.innerHTML = `<span class="pf-li">${liArt ? liArt.outerHTML : ""}</span><span class="pf-pt"><b>Мій прогрес · серія ${sN}</b><small>${sN ? "Лі радіє: так тримати!" : "Лі спить. Один урок сьогодні, і серія почнеться."}</small><span class="pf-bar"><i style="width:${Math.max(pct, 2)}%"></i></span><small>Курс A1–C2: ${pct}%</small></span><em>›</em>`;
    pr.onclick = () => A.go("me"); after(host, stats, pr);
    // 4. awards: one row + «Усі N ›»
    const bd = host.querySelector(".bd-grid"), bh = bd && (bd.previousElementSibling && bd.previousElementSibling.classList.contains("mc-h") ? bd.previousElementSibling : null);
    if (bd && bh) { const b = bh.querySelector("button"); const n = bd.children.length; if (b) { b.removeAttribute("data-go"); b.textContent = `Усі ${n} ›`;
      b.onclick = e => { e.stopPropagation(); const o = bd.classList.toggle("pf-open"); b.textContent = o ? "Згорнути" : `Усі ${n} ›`; }; } }
    // 5. lists → 3 tiles + «Акаунт»
    host.querySelectorAll(".d-grid, :scope > .mc-h, :scope > .ml").forEach(el => { if (el.contains(bd) || el === bh) return; el.classList.add("pf-gone"); });
    const t3 = document.createElement("div"); t3.className = "pf-t3";
    t3.innerHTML = [["history", "🕘", "Моя історія"], ["cando", "🎓", "Я вмію"], ["analysis", "📊", "Аналіз знань"]].map(([g, e, t]) => `<button data-go="${g}"><i>${e}</i>${t}</button>`).join("");
    t3.querySelectorAll("button").forEach(b => b.onclick = () => A.go(b.dataset.go));
    const ah = document.createElement("div"); ah.className = "mc-h"; ah.innerHTML = "<b>Акаунт</b>";
    const al = document.createElement("div"); al.className = "ml";
    const ROWS = [["settings", "⚙", "Налаштування", ""], ["help", "❓", "Довідка", ""], ["settings", "📦", "Перенести прогрес", "#stExp"], ["settings", "🚪", "Вийти", "#stOut"]]; // Lana 12-19: «Видалити акаунт» lives only in Налаштування (here it got mixed up with «Вийти»)
    al.innerHTML = ROWS.map(([g, e, t, sel], i) => `<button data-i="${i}" ><i>${e}</i><span>${t}</span><em>›</em></button>`).join("");
    al.onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; const [g, , , sel] = ROWS[+b.dataset.i]; A.go(g);
      if (sel) { let n = 0; const t = setInterval(() => { const el = document.querySelector("#view " + sel); if (el || ++n > 30) { clearInterval(t); if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); if (sel !== "#stExp") el.click(); else el.focus(); } } }, 100); } };
    const last = bd ? (bd.closest(".d-aw") || bd) : pr; last.after(t3); t3.after(ah); ah.after(al);
    if (A.ICONS && A.ICONS.scan) try { A.ICONS.scan(host); } catch (e) {}
  }
  const f = A.EXTRA.all; if (typeof f === "function") A.EXTRA.all = (host, arg) => { const r = f(host, arg); try { shape(host); } catch (e) { console.warn(e); } return r; };
  // the page may already be on screen (direct load of #all before this file ran): shape whatever profile is showing
  const late = () => { const h = document.querySelector("#view .pf-hero"); if (h && !document.querySelector("#view .pf-prog")) { const host = h.closest(".d-me-top") ? h.closest(".d-me-top").parentElement : h.parentElement; try { shape(host); } catch (e) { console.warn(e); } } };
  setTimeout(late, 0); window.addEventListener("hashchange", () => setTimeout(late, 300));
  new MutationObserver(() => { if (/^#all/.test(location.hash)) late(); }).observe(document.getElementById("view") || document.body, { childList: true });
})();

// ── DESKTOP HOME like the phone (Lana 12-18 17:45): top-nav icons = the phone bottom-bar icons (bigger, same stroke),
// «Повторення» shows only the number of things waiting for review (no green tick), and «Уроки з тічером» +
// «Грати в місті» are two tiles like the phone «Головне» tiles (gradient icon square, title, short line).
(function () {
  const A = window.APP; if (!A) return;
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    learn: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    practice: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
    all: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    review: '<path d="M20 12a8 8 0 0 1-13.7 5.7M4 12a8 8 0 0 1 13.7-5.7"/><path d="M18 3v4h-4M6 21v-4h4"/>'
  };
  const svg = k => `<svg class="nav-i dk-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
  const st = document.createElement("style"); st.id = "lxDesk";
  st.textContent = `@media (min-width: 721px) {
  #nav .dk-i { width: 20px !important; height: 20px !important; flex: none; }
  #nav button { gap: 9px !important; font-size: 14px !important; }
  #nav .rev-btn .rev-n, #nav .rev-btn .rev-n.zero { min-width: 24px; height: 24px; padding: 0 7px; background: #fff !important; color: #e11d48 !important; box-shadow: none !important; font: 800 12.5px Inter, sans-serif; }
  html #view .hp-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 0 0 10px; width: 430px; max-width: 100%; box-sizing: border-box; }
  html #view .hp-tiles .play-btn { position: relative !important; display: flex !important; flex-direction: column !important; align-items: flex-start !important; justify-content: flex-start !important; gap: 10px !important; width: auto !important; min-height: 116px; margin: 0 !important; padding: 14px !important; border-radius: 24px !important;
    border: 1px solid rgba(255,255,255,.12) !important; background: linear-gradient(150deg, color-mix(in srgb, var(--t1) 30%, transparent), transparent 75%), rgba(22,19,42,.72) !important; backdrop-filter: blur(14px) saturate(140%); -webkit-backdrop-filter: blur(14px) saturate(140%); color: #fff !important; text-align: left !important; box-shadow: none !important; transform: none !important; animation: none !important; }
  html #view .hp-tiles .play-btn:hover { border-color: rgba(255,255,255,.28) !important; }
  html #view .hp-tiles .pb-ico { width: 44px !important; height: 44px !important; min-width: 0 !important; border-radius: 15px !important; display: grid !important; place-items: center; margin: 0 !important; background: linear-gradient(135deg, var(--t1), var(--t2)) !important; box-shadow: 0 6px 16px -6px var(--t1), inset 0 1px 0 rgba(255,255,255,.4) !important; color: #fff !important; }
  html #view .hp-tiles .pb-ico svg { width: 24px !important; height: 24px !important; color: #fff !important; }
  html #view .hp-tiles .play-btn > span:last-child { display: flex; flex-direction: column; gap: 3px; }
  html #view .hp-tiles .play-btn b { font: 600 15px/1.2 Inter, sans-serif !important; }
  html #view .hp-steps .hp-ico { width: 40px !important; height: 40px !important; flex: none; border-radius: 13px !important; display: grid !important; place-items: center; background: rgba(255,255,255,.08) !important; }
  html #view .hp-steps .hp-ico svg { width: 22px !important; height: 22px !important; }
  html #view .hp-tiles .play-btn small { font: 500 12px/1.3 Inter, sans-serif !important; opacity: .75; }
  }`;
  document.head.appendChild(st);
  const desk = () => matchMedia("(min-width: 721px)").matches;
  const navFix = () => { const n = document.getElementById("nav"); if (!n) return;
    n.querySelectorAll("button[data-go]").forEach(b => { const k = b.dataset.go; if (!IC[k] || b.querySelector(".dk-i")) return; const old = b.querySelector("svg"); if (old) old.outerHTML = svg(k); else b.insertAdjacentHTML("afterbegin", svg(k)); });
    const r = n.querySelector(".rev-btn .rev-n"); if (r && r.classList.contains("zero") && r.textContent.trim() !== "0") r.textContent = "0"; };
  const TILE = { play: ["#38bdf8", "#818cf8", "game", "райони A1–C2"], teacher: ["#fbbf24", "#fb7185", "teacher", "наші теми й слова"] };
  const tiles = () => { const v = document.getElementById("view"); if (!v || !desk()) return; const home = v.querySelector(".home2"); if (!home || home.querySelector(".hp-tiles")) return;
    const p = home.querySelector(".hp-play"), t = home.querySelector(".home-tc"); if (!p || !t) return;
    const w = document.createElement("div"); w.className = "hp-tiles"; p.before(w); w.append(t, p);
    [[t, "teacher"], [p, "play"]].forEach(([b, k]) => { const c = TILE[k]; b.style.setProperty("--t1", c[0]); b.style.setProperty("--t2", c[1]);
      const ico = b.querySelector(".pb-ico"); if (ico && A.ic) ico.innerHTML = A.ic(c[2]); const sm = b.querySelector("small"); if (sm) sm.textContent = c[3]; }); };
  const run = () => { try { navFix(); tiles(); } catch (e) {} };
  run(); const mo = new MutationObserver(run); ["nav", "view"].forEach(id => { const el = document.getElementById(id); if (el) mo.observe(el, { childList: true }); });
  addEventListener("hashchange", () => setTimeout(run, 50));
})();

/* Lana 12-22: «Уроки» in the menu as the 2nd icon, same style as the others («Ні, має бути 2 іконка. Однакові всі»).
   Phone: the «Вчитися» tab becomes «Уроки» and opens the lessons street of her level (#A1…); the rest of «Вчитися»
   (words, grammar, review) stays one tap away in the middle «Усі сторінки». Desktop: a same-style «Уроки» button after «Головна» («Вчитися» stays there, desktop has room). */
(function lessonsInMenu() {
  const A = window.APP; if (!A) return setTimeout(lessonsInMenu, 300);
  const ICO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.6v6.8l5.4-3.4z"/></svg>`;
  const myLv = () => { try { return (A.gLevel && A.gLevel()) || "A1"; } catch (e) { return "A1"; } };
  const goLes = () => A.go(myLv()); // the lessons street of her level (crystal path)
  const isLes = () => { try { const r = (A.route && A.route()) || {}, v = r.view || ""; return v === "levels" || v === "level" || v === "unit" || /^u-/.test(v) || (A.C && A.C.levels.some(l => l.id === v)); } catch (e) { return false; } };
  window.addEventListener("click", e => { const b = e.target.closest('#mBar button[data-m="learn"], #nav .nav-les'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); const sh = document.getElementById("mSheet"); if (sh) sh.classList.remove("on"); goLes(); }, true);
  const swap = b => { if (!b || b.dataset.les) return; b.dataset.les = 1; const svg = b.querySelector("svg"); if (svg) svg.outerHTML = ICO.replace("<svg ", `<svg class="${svg.getAttribute("class") || ""}" `);
    const sp = b.querySelector("span"); if (sp) sp.textContent = "Уроки"; else { const t = [...b.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()); if (t) t.textContent = "Уроки"; }
    b.setAttribute("aria-label", "Уроки"); b.title = "Уроки"; };
  const fix = () => {
    const on = isLes();
    const mb = document.querySelector('#mBar button[data-m="learn"]'); if (mb) { swap(mb); if ((mb.getAttribute("aria-current") === "true") !== on) mb.setAttribute("aria-current", on ? "true" : "false"); }
    const nav = document.getElementById("nav"), home = nav && nav.querySelector('[data-go="home"]'); // desktop has room: «Уроки» added after «Головна», «Вчитися» stays
    if (home) { let nb = nav.querySelector(".nav-les"); if (!nb) { nb = document.createElement("button"); nb.className = "nav-les"; nb.dataset.go = "levels"; nb.innerHTML = ICO.replace("<svg ", '<svg class="nav-i dk-i" ') + "Уроки"; home.after(nb); }
      if ((nb.getAttribute("aria-current") === "true") !== on) nb.setAttribute("aria-current", on ? "true" : "false");
      const lb = nav.querySelector('[data-go="learn"]'); if (on && lb && lb.getAttribute("aria-current") === "true") lb.setAttribute("aria-current", "false"); }
  };
  // «Рівень A1» pill on the profile card opens «Мій рівень» too (the profile hides its list rows on the phone)
  document.addEventListener("click", e => { if (e.target.closest("#view .pf-id .mh-lv")) { e.preventDefault(); A.go("placement"); } });
  { const st = document.createElement("style"); st.textContent = `#view .pf-id .mh-lv { cursor: pointer; } #view .pf-id .mh-lv::after { content: " ›"; }`; document.head.appendChild(st); }
  // Lana 12-22: «Мій рівень» (#placement) is a menu button of its own: one place, top of «Я» → «Мій шлях» (no longer under «Вчитися»)
  (function movePl() { const N = A.NAV; if (!N || !N.SECTIONS) return setTimeout(movePl, 300); let row = null;
    for (const [k, sec] of Object.entries(N.SECTIONS)) for (const g of sec.groups) { const i = g[1].findIndex(r => r[0] === "placement"); if (i >= 0 && !(k === "all" && g === N.SECTIONS.all.groups[0])) row = g[1].splice(i, 1)[0]; }
    const g0 = N.SECTIONS.all && N.SECTIONS.all.groups[0]; if (!g0) return;
    if (!g0[1].some(r => r[0] === "placement")) { row = row || ["placement", "🧭", "Мій рівень", "за пройденими уроками й тестом"]; row[2] = "Мій рівень"; row[3] = "за пройденими уроками й тестом"; g0[1].unshift(row); }
    N.GROUP_OF.placement = "all/" + g0[0]; N.SEC_OF.placement = "all";
    try { Object.entries(A.HUBS || {}).forEach(([k, l]) => { const i = l.findIndex(r => String(r[0]) === "placement"); if (i >= 0 && k !== "all") l.splice(i, 1); }); } catch (e) {}
  })();
  addEventListener("hashchange", () => { setTimeout(fix, 0); setTimeout(fix, 400); }); setTimeout(fix, 300); setTimeout(fix, 1500);
  for (const id of ["mBar", "nav"]) (function obs() { const el = document.getElementById(id); if (!el) return setTimeout(obs, 400); let q = 0; new MutationObserver(() => { if (q) return; q = 1; requestAnimationFrame(() => { q = 0; fix(); }); }).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-current"] }); })();
})();

/* Big first-time-user test 12-29 (thread «Test Lailish as a first-time user»): interface fixes, phone and computer alike */
(function () {
  const A = window.APP; if (!A) return;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"], my = () => { try { return (A.gLevel ? A.gLevel() : "A1") || "A1"; } catch (e) { return "A1"; } };
  /* 3 · no manual level pickers (rule 12-19): the page uses HER level; the chips are hidden */
  const PICK = "#gLv, #lsL, #chL, #csLv, #csF, #view .rp-lvls, #view .ph-lvs";
  const lvOf = b => (b.textContent.trim().match(/^(A1|A2|B1|B2|C1|C2)/) || [])[1];
  const pickers = () => document.querySelectorAll(PICK).forEach(g => {
    const bs = [...g.querySelectorAll("button")].filter(lvOf); if (!bs.length) return;
    const want = my(), wi = LV.indexOf(want); let best = bs[0], bd = 9;
    bs.forEach(b => { const d = Math.abs(LV.indexOf(lvOf(b)) - wi); if (d < bd) { bd = d; best = b; } });
    const on = b => b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-selected") === "true" || b.classList.contains("on") || b.classList.contains("active");
    if (!on(best) && g.dataset.lvAuto !== lvOf(best)) { g.dataset.lvAuto = lvOf(best); best.click(); }
    g.classList.add("lv-auto"); });
  /* 5 · one place for words: no «мої слова» lists — everything she saves is in «Повторення» (nothing is deleted) */
  const words = () => {
    document.querySelectorAll('#view .wsd[data-wplay="mine"] .wsd-t b').forEach(b => { if (b.textContent !== "Слова з Повторення") b.textContent = "Слова з Повторення"; });
    document.querySelectorAll("#view [data-wadd], #view button").forEach(b => { if (/^＋ У мої слова$/.test(b.textContent.trim())) b.textContent = "＋ У Повторення"; });
    document.querySelectorAll('#view [data-go="words"]').forEach(b => { if (b.textContent.trim() === "Мої слова") { b.dataset.go = "review"; b.textContent = "Повторення"; } });
    if (!/^#help/.test(location.hash)) { const tw = document.createTreeWalker(document.getElementById("view") || document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = tw.nextNode())) { const v = n.nodeValue; if (v && /^\s*мої слова\s*$/i.test(v)) n.nodeValue = v.replace(/мої слова/i, "у Повторенні"); } }
  };
  /* 9 · a player opened on a page (e.g. «Слова дня») closes when she leaves that page or goes back */
  let lsnAt = null;
  new MutationObserver(() => { const open = document.body.classList.contains("lsn-open"); if (open && !lsnAt) lsnAt = location.hash; if (!open) lsnAt = null; }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  addEventListener("hashchange", () => { if (lsnAt && location.hash !== lsnAt && document.body.classList.contains("lsn-open")) { lsnAt = null; try { A.LESSON && A.LESSON.close(); } catch (e) {} } });
  let q = 0; const run = () => { q = 0; try { pickers(); words(); } catch (e) {} };
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(run); }).observe(document.body, { childList: true, subtree: true }); setTimeout(run, 0);
  const st = document.createElement("style"); st.textContent = `
    .lv-auto { display: none !important; }
    /* 6 · «Слухати й розуміти»: icons above the cards in a proper icon block, not a tiny glyph */
    #view .hr-card .hr-e { display: inline-flex !important; align-items: center; justify-content: center; width: 44px !important; height: 44px !important; border-radius: 14px; background: rgba(255,255,255,.08); }
    #view .hr-card .hr-e .lxw { width: 24px !important; height: 24px !important; vertical-align: 0 !important; }
    /* 7 · «Пригадай»: cards readable even before there are words (no 50% fade) */
    #view .rc-mode { opacity: 1 !important; } #view .rc-mode span, #view .rc-mode small { color: rgba(245,243,240,.86) !important; }
    #view .rc-mode[disabled], #view .rc-mode.off { opacity: .85 !important; }
    /* 8 · tap areas at least 44 px tall without moving the layout */
    #view .mc-h > button, #view .mc-h > a { position: relative; } #view .mc-h > button::after, #view .mc-h > a::after { content: ""; position: absolute; left: -10px; right: -10px; top: 50%; height: 44px; transform: translateY(-50%); }
    #view .ph-say, #view .ph-en, #view .fl-en, #view .sl-w, #view .tr-line { position: relative; } #view .ph-say::after, #view .ph-en::after, #view .fl-en::after, #view .sl-w::after, #view .tr-line::after { content: ""; position: absolute; left: -4px; right: -4px; top: 50%; min-height: 40px; height: calc(100% + 16px); transform: translateY(-50%); }`;
  document.head.appendChild(st);
})();

/* Interface faults from the daily test 12-30. */
(function () {
  const A = window.APP; if (!A) return;
  /* (a) #gramrev, #help, #settings, #teacher, #analysis, #shop, #placement, #menu opened by link or after a refresh showed Головна:
     the first render runs before the add-on scripts register these pages, so draw the page again once they exist. */
  const fix = () => { try { const h = decodeURIComponent(location.hash.slice(1)).split("~")[0]; if (!h || h === "home") return;
    const r = A.route && A.route(); if (r && r.view === "home" && A.EXTRA && A.EXTRA[h]) A.reroute(); } catch (e) {} };
  fix(); setTimeout(fix, 0); addEventListener("DOMContentLoaded", fix); addEventListener("load", fix); setTimeout(fix, 1500);
  /* (c) the hero's bubble in the profile covered «✎ Змінити»: it now sits under the button, above the date line */
  /* #cases: the level chips are gone (rule 12-19), so the texts no longer say «обери рівень» */
  const CT = [[/^обери рівень, і AI за 10–20 секунд напише нову справу$/, "AI за 10–20 секунд напише нову справу твого рівня"], [/ Обери рівень нижче\.$/, ""]];
  const ctx = () => { if (!/^#cases/.test(location.hash)) return; const v = document.getElementById("view"); if (!v) return; const tw = document.createTreeWalker(v, NodeFilter.SHOW_TEXT); let n;
    while ((n = tw.nextNode())) { const x = n.nodeValue; if (!x || x.length > 300) continue; let t = x; for (const [re, r] of CT) t = t.replace(re, r); if (t !== x) n.nodeValue = t; } };
  let cq = false; new MutationObserver(() => { if (!cq) { cq = true; requestAnimationFrame(() => { cq = false; ctx(); }); } }).observe(document.body, { childList: true, subtree: true });
  const css = document.createElement("style"); css.textContent = `#view .pf-hero .pf-bub { top: 52px; } @media (min-width: 721px) { #view .pf-hero .pf-bub { top: 14px; right: 114px; } }`;
  document.head.appendChild(css);
})();
