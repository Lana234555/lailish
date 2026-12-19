/* Small helpers everywhere: a hidden (blurred) translation under every exercise sentence, hover translation of words. */
(function () {
  const A = window.APP; if (!A) return;
  const { esc, lookup, wordKey } = A;
  let TR = {}; try { TR = JSON.parse(localStorage.getItem("lana-tr") || "{}"); } catch (e) {}
  const saveTR = () => { try { localStorage.setItem("lana-tr", JSON.stringify(TR)); } catch (e) { TR = {}; } };
  // ready translations (tr-pack.js), loaded on the first tap: they work on github.io too, where there is no AI
  let packP = null; const pack = () => packP || (packP = window.TR_PACK ? Promise.resolve() : new Promise(ok => { const sc = document.createElement("script"); sc.src = "tr-pack.js"; sc.onload = sc.onerror = () => ok(); document.head.appendChild(sc); }));
  async function translate(en) {
    if (TR[en]) return TR[en];
    await pack(); const P = window.TR_PACK || {}; if (P[en]) return P[en];
    const s = await A.getSample(); if (!s) throw { code: "unavailable" };
    const r = await s(`Translate this English sentence into natural Ukrainian. Answer with only the translation.\n\n${en}`, { modelTier: "quick" });
    const t = String(r.text || "").trim().replace(/^["«]|["»]$/g, ""); if (!t) throw 0; TR[en] = t; saveTR(); return t;
  }
  const SEL = ".ex .sent[data-s], .gq-q, .test-q[data-s], .cs-story p, .fn-q";
  function addLines(root) {
    root.querySelectorAll(SEL).forEach(el => {
      if (el.dataset.trAdded) return; const en = (el.dataset.s || el.textContent || "").replace(/^🔊\s*/, "").trim();
      if (!en || en.length < 8 || !/[A-Za-z]{3}/.test(en)) return; el.dataset.trAdded = 1;
      const b = document.createElement("button"); b.type = "button"; b.className = "tr-line"; b.dataset.en = en;
      b.innerHTML = TR[en] ? `<span class="blur">${esc(TR[en])}</span>` : `<span class="blur">Тут переклад речення українською</span>`; b.title = "Натисни, щоб побачити переклад";
      el.after(b);
    });
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest(".tr-line"); if (!b) return; e.preventDefault();
    const sp = b.querySelector("span");
    if (!sp.classList.contains("blur")) { sp.classList.add("blur"); return; }
    if (TR[b.dataset.en]) { sp.textContent = TR[b.dataset.en]; sp.classList.remove("blur"); return; }
    sp.classList.remove("blur"); sp.textContent = "Перекладаю…";
    try { sp.textContent = await translate(b.dataset.en); } catch (er) { if (er && er.code === "unavailable") { sp.textContent = "Для цього речення перекладу ще немає"; } else { sp.textContent = "Не вийшло, натисни ще раз"; sp.classList.add("blur"); } }
  });
  // LANA (12-16): every translation is hidden until tapped. Mark it with class "tuk"; [data-tuk-all] shows/hides all on the page.
  document.addEventListener("click", e => {
    const all = e.target.closest("[data-tuk-all]");
    if (all) { const root = all.closest("#view, .page, body") || document; const show = !all.classList.contains("on"); all.classList.toggle("on", show);
      root.querySelectorAll(".tuk").forEach(x => x.classList.toggle("on", show)); all.textContent = show ? "🙈 Сховати переклад" : "👁 Показати переклад"; return; }
    const t = e.target.closest(".tuk"); if (!t) return;
    if (!t.classList.contains("on")) { e.preventDefault(); e.stopPropagation(); t.classList.add("on"); } else if (t.tagName === "BUTTON") t.classList.remove("on");
  }, true);
  let pend = false; new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; addLines(document); }, 250); }).observe(document.body, { childList: true, subtree: true });
  addLines(document);

  // hover a word (mouse only): quick translation tip
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const tip = document.createElement("div"); tip.className = "w-tip"; document.body.appendChild(tip); let t;
    document.addEventListener("mouseover", e => { const w = e.target.closest(".w"); clearTimeout(t); if (!w) { tip.classList.remove("on"); return; }
      t = setTimeout(() => { const k = w.textContent, s = (A.S.words[wordKey(k)] || {}).uk || (lookup(k) || {}).uk; if (!s) { tip.textContent = "натисни для перекладу"; } else tip.textContent = s; const r = w.getBoundingClientRect(); tip.style.left = r.left + r.width / 2 + "px"; tip.style.top = r.top - 6 + "px"; tip.classList.add("on"); }, 350); });
  }
  const css = document.createElement("style"); css.textContent = `
  .tr-line { display: block; margin: 2px 0 8px; padding: 2px 8px; border: 0; border-left: 2px solid rgba(250,204,21,.5); background: none; color: inherit; font: inherit; font-size: 13.5px; text-align: left; cursor: pointer; opacity: .85; }
  .tr-line .blur { filter: blur(5px); user-select: none; }
  .tuk { cursor: pointer; transition: filter .2s; } .tuk:not(.on) { filter: blur(6px); user-select: none; -webkit-user-select: none; }
  button.tuk { border: 0; background: none; font: inherit; color: inherit; padding: 0; text-align: left; }
  .tr-line::before { content: "🇺🇦 "; }
  .w-tip { position: fixed; z-index: 300; transform: translate(-50%, -100%); padding: 4px 10px; border-radius: 8px; background: #17162a; color: #fde68a; font-size: 13px; pointer-events: none; opacity: 0; transition: opacity .15s; white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,.4); } .w-tip.on { opacity: 1; }
  .cs-story .tr-line, .fn-q + .tr-line { font-family: Inter, sans-serif; color: inherit; }
  `; document.head.appendChild(css);
})();

/* ---------- Lana 12-19: «клавіатура має відкриватися англійською» ----------
   A web page can't switch the phone's own keyboard language, so on touch screens every English answer field gets
   Lailish's own English keyboard (the phone keyboard is kept away with inputmode="none"). Settings → «Клавіатура для
   відповідей» or the «Звичайна» key gives the phone keyboard back (lana-enkb = "sys"). Fields: answer inputs
   (autocapitalize=off + spellcheck=false), gaps, lesson/recall/chat/roleplay boxes, or anything with data-en. */
(function () {
  const coarse = () => matchMedia("(pointer: coarse)").matches;
  /* Lana 12-19 03:51: «клавіатура має бути тільки там, де пишеться ім'я, все інше стандартна телефона»: the Lailish keyboard
     opens ONLY in the name fields (first-visit name card, Settings, account). Every answer field uses the phone keyboard. */
  const SEL = '#mnIn, #stName, #acName, [data-enkb]';
  const own = () => { try { return localStorage.getItem("lana-enkb") !== "sys"; } catch (e) { return true; } };
  const isEn = el => !!el && el.nodeType === 1 && (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && /^(text|)$/.test(el.getAttribute("type") || ""))) && el.matches(SEL);
  const on = () => coarse() && own();
  function mark(root) {
    (root.querySelectorAll ? root : document).querySelectorAll(SEL).forEach(el => { if (!isEn(el)) return;
      
      if (on()) { if (el.getAttribute("inputmode") !== "none") { el.dataset.ekIm = el.getAttribute("inputmode") || ""; el.setAttribute("inputmode", "none"); } }
      else if (el.getAttribute("inputmode") === "none" && "ekIm" in el.dataset) { if (el.dataset.ekIm) el.setAttribute("inputmode", el.dataset.ekIm); else el.removeAttribute("inputmode"); } });
  }
  let mq = 0; new MutationObserver(() => { if (!mq) mq = requestAnimationFrame(() => { mq = 0; mark(document); }); }).observe(document.documentElement, { childList: true, subtree: true });

  const L1 = ["qwertyuiop", "asdfghjkl", "⇧zxcvbnm⌫"], L2 = ["1234567890", "-/:;()!\"&", "@#?,.'%⌫"];
  let kb = null, cur = null, layer = 0, shift = false, fx = null, fxOld = null;
  const css = document.createElement("style"); css.textContent = `
  #enKb { position: fixed; left: 0; right: 0; bottom: 0; z-index: 2147483000; padding: 6px 4px calc(6px + env(safe-area-inset-bottom, 0px)); box-sizing: border-box;
    background: var(--glass-bg, rgba(24,21,46,.38)); -webkit-backdrop-filter: var(--glass-blur, blur(6px) saturate(140%)); backdrop-filter: var(--glass-blur, blur(6px) saturate(140%));
    border-top: var(--glass-border, 1px solid rgba(255,255,255,.18)); color: #fff; font-family: var(--f-ui, system-ui, -apple-system, sans-serif);
    transform: translateY(105%); transition: transform .18s ease; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  #enKb.on { transform: none; }
  #enKb .ek-top { display: flex; align-items: center; gap: 8px; padding: 0 6px 6px; font: 600 12px/1 inherit; }
  #enKb .ek-top i { font-style: normal; opacity: .9; text-shadow: 0 1px 3px rgba(0,0,0,.55); flex: 1; letter-spacing: .04em; }
  #enKb .ek-top b { padding: 7px 12px; border-radius: 999px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.18); font-weight: 600; }
  #enKb .ek-row { display: flex; justify-content: center; gap: 5px; margin: 0 0 7px; }
  #enKb .ek-row:last-child { margin-bottom: 0; }
  #enKb .ek-k { flex: 1 1 0; max-width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 10px;
    background: rgba(255,255,255,.16); border: 1px solid rgba(255,255,255,.16); font: 500 21px/1 inherit; text-shadow: 0 1px 3px rgba(0,0,0,.55); box-sizing: border-box; }
  #enKb .ek-k.w { max-width: 62px; flex-grow: 1.45; font-size: 17px; background: rgba(255,255,255,.09); }
  #enKb .ek-k.sp { max-width: none; flex-grow: 5; font-size: 14px; opacity: .95; }
  #enKb .ek-k.go { max-width: 86px; flex-grow: 1.9; background: #8b5cf6; border-color: #a78bfa; font-size: 15px; font-weight: 700; }
  #enKb .ek-k.sh.on { background: #fff; color: #1e1b3a; text-shadow: none; }
  #enKb .ek-k.dn { background: rgba(255,255,255,.4); transform: scale(.94); }
  #enKb .ek-k.go.dn { background: #a78bfa; }
  html.ekb-on #mBar { visibility: hidden !important; }
  html.ekb-on body { padding-bottom: var(--ekb, 0px) !important; }
  @media (min-width: 560px) { #enKb .ek-k { max-width: 56px; height: 50px; } #enKb .ek-k.w { max-width: 80px; } #enKb .ek-k.go { max-width: 110px; } }`;
  document.head.appendChild(css);
  const k = (t, c = "", lbl) => `<b class="ek-k ${c}" data-k="${t.replace(/"/g, "&quot;")}">${lbl || t}</b>`;
  function draw() {
    if (!kb) return; const L = layer ? L2 : L1;
    const rows = L.map(r => [...r].map(ch => ch === "⇧" ? k("⇧", "w sh" + (shift ? " on" : "")) : ch === "⌫" ? k("⌫", "w") : k(ch, "", shift && !layer ? ch.toUpperCase() : ch)).join(""));
    kb.innerHTML = `<div class="ek-top"><i>EN · English</i><b data-k="sys">Звичайна</b><b data-k="hide">Сховати ▾</b></div>` +
      rows.map(r => `<div class="ek-row">${r}</div>`).join("") +
      `<div class="ek-row">${k("lay", "w", layer ? "ABC" : "123")}${k("'", "", "'")}${k(" ", "sp", "space")}${k(",")}${k(".")}${k("enter", "go", "Готово")}</div>`;
  }
  function build() { if (kb) return; kb = document.createElement("div"); kb.id = "enKb"; kb.setAttribute("aria-label", "Англійська клавіатура"); document.body.appendChild(kb);
    kb.addEventListener("pointerdown", down); kb.addEventListener("mousedown", e => e.preventDefault()); kb.addEventListener("touchstart", e => e.preventDefault(), { passive: false });
    ["pointerup", "pointercancel", "pointerleave"].forEach(ev => kb.addEventListener(ev, up)); }
  const fire = (el, data, type) => { try { el.dispatchEvent(new InputEvent("input", { bubbles: true, data, inputType: type })); } catch (e) { el.dispatchEvent(new Event("input", { bubbles: true })); } };
  function ins(t) { const el = cur; if (!el || el.readOnly || el.disabled) return;
    let s = el.selectionStart, e = el.selectionEnd; if (s == null) s = e = el.value.length;
    if (el.maxLength > 0 && el.value.length - (e - s) + t.length > el.maxLength) return;
    el.setRangeText(t, s, e, "end"); fire(el, t, "insertText"); }
  function del() { const el = cur; if (!el || el.readOnly || el.disabled) return; let s = el.selectionStart, e = el.selectionEnd; if (s == null) s = e = el.value.length;
    if (s === e) { if (!s) return; s = s - 1; if (s > 0 && /[\uDC00-\uDFFF]/.test(el.value[s])) s--; } el.setRangeText("", s, e, "end"); fire(el, null, "deleteContentBackward"); }
  function enter() { const el = cur; if (!el) return; const o = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
    const ev = new KeyboardEvent("keydown", o); const ok = el.dispatchEvent(ev); el.dispatchEvent(new KeyboardEvent("keyup", o));
    if (ok && !ev.defaultPrevented) { if (el.form && el.form.requestSubmit) el.form.requestSubmit(); else hide(true); } }
  let rep = 0, repT = 0, dn = null;
  function down(e) { e.preventDefault(); const b = e.target.closest("[data-k]"); if (!b) return; const v = b.dataset.k;
    if (dn) dn.classList.remove("dn"); dn = b; b.classList.add("dn");
    if (v === "hide") return hide(true);
    if (v === "sys") { try { localStorage.setItem("lana-enkb", "sys"); } catch (x) {} const el = cur; hide(false); mark(document); if (el) { el.blur(); setTimeout(() => el.focus(), 60); } window.APP && APP.toast && APP.toast("Звичайна клавіатура. Повернути англійську: Налаштування → Звук"); return; }
    if (v === "lay") { layer = layer ? 0 : 1; shift = false; return draw(); }
    if (v === "⇧") { shift = !shift; return draw(); }
    if (v === "enter") return enter();
    if (v === "⌫") { del(); repT = setTimeout(() => { rep = setInterval(del, 70); }, 420); return; }
    ins(shift && !layer ? v.toUpperCase() : v);
    if (shift) { shift = false; draw(); } }
  function up() { clearTimeout(repT); clearInterval(rep); if (dn) { const d = dn; setTimeout(() => d.classList.remove("dn"), 70); dn = null; } }
  function lift() { const h = kb.offsetHeight; document.documentElement.style.setProperty("--ekb", h + "px");
    let p = cur && cur.parentElement; fx = null; while (p && p !== document.body) { if (getComputedStyle(p).position === "fixed") { fx = p; break; } p = p.parentElement; }
    if (fx) { const cs = getComputedStyle(fx); fxOld = [fx.style.getPropertyValue("bottom"), fx.style.getPropertyPriority("bottom"), fx.style.getPropertyValue("height"), fx.style.getPropertyPriority("height")];
      fx.style.setProperty("bottom", h + "px", "important"); if (parseFloat(cs.top) <= 1) fx.style.setProperty("height", "auto", "important"); }
    setTimeout(() => { try { cur && cur.scrollIntoView({ block: fx ? "nearest" : "center", behavior: "smooth" }); } catch (e) {} }, 200); }
  function unlift() { if (fx && fxOld) { fx.style.setProperty("bottom", fxOld[0], fxOld[1]); fx.style.setProperty("height", fxOld[2], fxOld[3]); } fx = fxOld = null; }
  function show(el) { build(); const same = cur === el; if (cur && !same) unlift(); cur = el; layer = 0; shift = false; draw();
    document.documentElement.classList.add("ekb-on"); kb.classList.add("on"); if (!same || !fx) lift(); }
  function hide(blur) { if (!kb) return; kb.classList.remove("on"); document.documentElement.classList.remove("ekb-on"); unlift(); const el = cur; cur = null; if (blur && el) el.blur(); }
  /* a tap must find inputmode="none" already there (iOS reads it when the field gets focus), and a page that focuses a field
     by itself (verbs trainer after «Додати всі») must not throw a keyboard over the screen: the keyboard opens on a tap,
     or by itself only inside a full-screen task (lesson player, city task panel) */
  let touchEl = null, touchT = 0;
  const inFixed = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === "fixed") return true; return false; };
  ["pointerdown", "touchstart"].forEach(ev => document.addEventListener(ev, e => { const t = e.target; if (isEn(t) && on()) { if (t.getAttribute("inputmode") !== "none") mark(document); touchEl = t; touchT = Date.now(); } }, { capture: true, passive: true }));
  document.addEventListener("click", e => { const t = e.target; if (isEn(t) && on() && t === document.activeElement && !t.readOnly && !t.disabled && cur !== t) show(t); }, true);
  document.addEventListener("focusin", e => { const t = e.target;
    if (!(isEn(t) && on() && !t.readOnly && !t.disabled)) { if (cur) hide(false); return; }
    if (t.getAttribute("inputmode") !== "none") { mark(document); t.blur(); setTimeout(() => { try { t.focus({ preventScroll: true }); } catch (x) {} }, 30); return; } // drop the phone keyboard that already opened
    if ((touchEl === t && Date.now() - touchT < 1500) || inFixed(t)) show(t); });
  document.addEventListener("focusout", () => setTimeout(() => { const a = document.activeElement; if (cur && !(isEn(a) && a === cur)) hide(false); }, 150));
  // a field turned read-only (answer checked) → the keyboard goes away by itself
  setInterval(() => { if (cur && (!cur.isConnected || cur.readOnly || cur.disabled)) hide(false); }, 400);
  // key taps must never reach the app's word handlers (tap = word card, double tap = add word) or the tap sounds
  ["click", "dblclick", "mouseup", "pointerup"].forEach(ev => window.addEventListener(ev, e => { if (e.target && e.target.closest && e.target.closest("#enKb")) { if (ev !== "pointerup") e.preventDefault(); e.stopImmediatePropagation(); if (ev === "pointerup") up(); } }, true));
  window.LailishKB = { own, set(v) { try { localStorage.setItem("lana-enkb", v ? "own" : "sys"); } catch (e) {} if (!v) hide(false); mark(document); }, mark };
  if (document.readyState !== "loading") mark(document); else document.addEventListener("DOMContentLoaded", () => mark(document));
})();

/* ---------- PHONE FIT (Lana 12-19 04:51: «теги виглядають зліплено… пройдись по всім екранам») ----------
   Small layout fixes that must hold on every phone width (320–430). Loaded after mobile.js rules, so html-prefixed. */
(function () {
  const st = document.createElement("style"); st.id = "phoneFit"; st.textContent = `
  @media (max-width: 720px) {
    /* «Моя історія»: the counts are already in the three tiles above, so the tabs keep just the words with air around them;
       filter chips wrap onto a second line instead of running off the screen edge */
    html #view .hs-tabs { padding: 5px !important; gap: 5px !important; }
    html #view .hs-tabs button small { display: none !important; }
    html #view .hs-tabs button { font-size: 13.5px !important; padding: 0 8px !important; }
    html #view .hs-chips { flex-wrap: wrap !important; overflow: visible !important; margin-left: 0 !important; margin-right: 0 !important; padding: 0 !important; gap: 8px !important; }
    /* «Говоріння» · «Вільна розмова» fits one screen: timer ring and mic side by side, a bit smaller */
    /* same 16px gap under the page header on hub pages (an empty hidden title kept a 12px margin) */
    html #view #xv > .unit-head { margin-bottom:0 !important; }
    html #view .gm-hide { margin:0 !important; } html #view .gm-hide + .gm-deck { margin-top:0 !important; }
    html #view .chatbox .row > div:empty { display:none; }
    html #view #spMode { margin-top:0 !important; display:flex !important; width:100%; box-sizing:border-box; flex-wrap:nowrap !important; }
    html #view #spMode > button { flex:1 1 0; min-width:0; white-space:nowrap; padding-left:4px !important; padding-right:4px !important; font-size:13px !important; }
    html #spP .ft2 { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; column-gap: 28px; }
    html #spP .ft2 > * { flex: 0 0 100%; }
    html #spP .ft2 > .ft2-ring { flex: none; width: 96px; height: 96px; margin: 12px 0 0; }
    html #spP .ft2 > .ft2-ring > div { width: 80px; height: 80px; } html #spP .ft2-ring b { font-size: 20px; } html #spP .ft2-ring small { font-size: 9.5px; }
    html #spP .ft2 > .ft2-mic { flex: none; width: auto; margin: 12px 0 0; gap: 6px; } html #spP .ft2-mic i { width: 72px; height: 72px; } html #spP .ft2-mic span { font-size: 12.5px; }
    html #spP .ft2 > .ft2-go { margin: 12px 0 4px; }
    html #spP .ft2-who { margin-bottom: 10px; } html #spP .ft2-card { padding: 12px 14px; }
  }
  @media (max-width: 360px) {
    html #view #spMode > button { font-size: 11.5px !important; padding: 0 2px !important; letter-spacing: -.2px; }
    html #view .m-gtabs button, html #view .ac-seg button { font-size: 12px !important; padding-left: 6px !important; padding-right: 6px !important; letter-spacing: -.2px; white-space: nowrap; }
    html #view .hs-tabs button { font-size: 12.5px !important; padding: 0 4px !important; }
  }`;
  (document.head || document.documentElement).appendChild(st);
})();
