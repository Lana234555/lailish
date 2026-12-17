/* In-app word sheet: AI-drawn picture (SVG drawn by Claude), meaning, example, voices, a mini movie scene.
   Replaces every outside link: nothing leaves the app. Pictures and explanations are cached on this device. */
(function () {
  const A = window.APP; if (!A || !A.L) return;
  const { esc, norm, speak, toast } = A, L = A.L;
  const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const PICS = load("lana-svg", {}), EXP = load("lana-explain", {}), SCN = load("lana-scene", {});
  const store = (k, obj) => { for (let n = 0; n < 4; n++) { try { localStorage.setItem(k, JSON.stringify(obj)); return; } catch (e) { const ks = Object.keys(obj); if (ks.length < 4) return; ks.slice(0, ks.length >> 2).forEach(x => delete obj[x]); } } };
  const key = en => norm(String(en)).replace(/^to /, "").replace(/\s*\(.*?\)\s*/g, " ").trim();

  /* ---- keep only safe SVG: shapes, gradients, no scripts, no outside references ---- */
  const OK = new Set("svg g defs path rect circle ellipse line polyline polygon lineargradient radialgradient stop clippath title".split(" "));
  function clean(src) {
    if (typeof src !== "string" || !/<svg[\s>]/i.test(src)) return "";
    let doc; try { doc = new DOMParser().parseFromString(src.slice(src.search(/<svg[\s>]/i)), "image/svg+xml"); } catch (e) { return ""; }
    const root = doc.documentElement; if (!root || root.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) return "";
    const walk = el => { [...el.children].forEach(c => { if (!OK.has(c.nodeName.toLowerCase())) { c.remove(); return; } [...c.attributes].forEach(a => { const n = a.name.toLowerCase(), v = a.value; if (n.startsWith("on") || n === "style" && /url\(|expression|@import/i.test(v) || /href$/.test(n) && !v.startsWith("#") || /url\((?!\s*#)/i.test(v)) c.removeAttribute(a.name); }); walk(c); }); };
    [...root.attributes].forEach(a => { if (a.name.toLowerCase().startsWith("on")) root.removeAttribute(a.name); });
    walk(root);
    if (!root.getAttribute("viewBox")) root.setAttribute("viewBox", "0 0 200 200");
    root.removeAttribute("width"); root.removeAttribute("height"); root.setAttribute("class", "ai-pic"); root.setAttribute("role", "img");
    const s = new XMLSerializer().serializeToString(root);
    return s.length > 60 && s.length < 30000 ? s : "";
  }

  const busy = {};
  function draw(en, uk) {
    const k = key(en); if (PICS[k]) return Promise.resolve(PICS[k]); if (busy[k]) return busy[k];
    busy[k] = (async () => {
      const r = await L.ai(`You are an illustrator for a vocabulary app. Draw ONE clear picture that explains the meaning of the English word or phrase "${en}"${uk ? ` (Ukrainian: "${uk}")` : ""}, so that a learner looking at it immediately understands the meaning without any words.
Rules: return JSON {"svg":"<svg ...>...</svg>"}. viewBox="0 0 200 200". Flat, friendly, colourful cartoon style with soft rounded shapes and a light rounded-rectangle background. Show a concrete scene: people, objects, faces with clear emotions, arrows or motion lines when the meaning is an action. Abstract words: show a typical everyday situation. Absolutely no text, letters or numbers. Use only path, rect, circle, ellipse, line, polygon, polyline, g, linearGradient, radialGradient, stop. No style tags, no images, no filters. At most 60 elements. Keep it under 7000 characters.`, { modelTier: "default" });
      const s = clean(r && r.svg); if (!s) throw new Error("bad svg");
      PICS[k] = s; store("lana-svg", PICS); return s;
    })().finally(() => { delete busy[k]; });
    return busy[k];
  }
  async function explain(en, uk) {
    const k = key(en); if (EXP[k]) return EXP[k];
    const r = await L.ai(`English word or phrase: "${en}" (Ukrainian: "${uk || ""}"). For a Ukrainian learner, return JSON: {"uk":"short Ukrainian translation, 1-4 words","emoji":"one emoji for the meaning","ipa":"British IPA in slashes","meaning_uk":"short simple explanation in Ukrainian (1 sentence)","example":"one natural everyday English sentence using it","example_uk":"Ukrainian translation of the example","tip_uk":"a short funny memory tip or association in Ukrainian","collocations":["2-3 common word combinations with it"]}`, { modelTier: "quick" });
    EXP[k] = r; store("lana-explain", EXP); return r;
  }
  async function scene(en, uk) {
    const k = key(en); if (SCN[k]) return SCN[k];
    const g = ["comedy", "detective story", "romantic comedy", "sci-fi adventure", "cartoon for kids", "office sitcom"][Math.floor(Math.random() * 6)];
    const r = await L.ai(`Write an ORIGINAL very short movie scene (a ${g}) that uses the English "${en}" (${uk || ""}) naturally at least once. 4 to 6 lines of dialogue between two characters, simple modern spoken English, a little humour. Do not quote or imitate any real film. Return JSON {"genre_uk":"жанр українською","setting_uk":"де відбувається, 1 коротке речення","lines":[{"who":"A or B","name":"short character name","en":"line","uk":"Ukrainian translation"}]}`, { modelTier: "quick" });
    if (!r || !Array.isArray(r.lines) || !r.lines.length) throw new Error("bad scene");
    SCN[k] = r; store("lana-scene", SCN); return r;
  }

  /* ---- the word sheet (modal) ---- */
  let sheet;
  function open(en, uk) {
    en = String(en || "").trim(); if (!en) return; const k = key(en);
    if (!sheet) { sheet = document.createElement("div"); sheet.className = "ws-back"; document.body.appendChild(sheet);
      sheet.addEventListener("click", e => { if (e.target === sheet || e.target.closest(".ws-x")) close(); });
      addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("on")) close(); }); }
    const close = () => { sheet.classList.remove("on"); L.stopVoice && L.stopVoice(); };
    sheet.innerHTML = `<div class="ws" role="dialog" aria-modal="true" aria-label="${esc(en)}"><button class="ws-x" aria-label="Закрити">✕</button>
      <div class="ws-pic" id="wsPic">${PICS[k] || `<div class="ws-wait"><span class="ws-spin"></span>Малюю картинку…</div>`}</div>
      <div class="ws-en">${esc(en)}</div><div class="ws-ipa" id="wsIpa"></div>${uk ? `<div class="ws-uk tuk">${esc(uk)}</div>` : ""}
      <div class="ws-row"><button class="btn small accent" data-v="1">🔊 Послухати</button><button class="btn small ghost" data-v=".7">🐢 Повільно</button><button class="btn small ghost" data-v="all">👥 Різні голоси</button><button class="btn small ghost" id="wsAdd">＋ У мої слова</button></div>
      <div class="ws-ex" id="wsEx"><div class="ws-wait"><span class="ws-spin"></span>Пояснення…</div></div>
      <div class="ws-scene" id="wsScene"><button class="btn small ghost" id="wsSc">🎬 Сцена з кіно з цим словом</button></div>
      <button class="btn small ghost" id="wsRe" style="margin-top:4px">🎨 Намалювати інакше</button></div>`;
    requestAnimationFrame(() => sheet.classList.add("on"));
    const $s = s => sheet.querySelector(s);
    sheet.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { const v = b.dataset.v; if (v === "all") L.sayLines(["buttery", "airy", "glassy", "rounded"].map(voice => ({ text: en, voice })), 1); else L.sayOne(en, "buttery", +v, true); });
    $s("#wsAdd").onclick = () => { A.addWord && A.addWord(en, uk || "", ""); toast("Додано на повторення"); };
    const paint = () => draw(en, uk).then(s => { if ($s("#wsPic")) $s("#wsPic").innerHTML = s; document.querySelectorAll(`[data-pic="${CSS.escape(k)}"]`).forEach(x => { x.innerHTML = s; x.classList.add("has"); }); })
      .catch(e => { if ($s("#wsPic")) $s("#wsPic").innerHTML = `<div class="ws-wait">${e && e.code === "unavailable" ? "Картинки малює AI, він працює, коли сторінка відкрита в claude.ai." : "Не вийшло намалювати. Натисни «Намалювати інакше»."}</div>`; });
    if (!PICS[k]) paint();
    $s("#wsRe").onclick = () => { delete PICS[k]; $s("#wsPic").innerHTML = `<div class="ws-wait"><span class="ws-spin"></span>Малюю…</div>`; paint(); };
    explain(en, uk).then(x => { if (!$s("#wsEx")) return; $s("#wsIpa").textContent = x.ipa || ""; if (!uk && x.uk && !$s(".ws-uk")) $s("#wsIpa").insertAdjacentHTML("afterend", `<div class="ws-uk tuk">${esc(x.uk)}</div>`);
      $s("#wsEx").innerHTML = `${x.meaning_uk ? `<p>${esc(x.meaning_uk)}</p>` : ""}${x.example ? `<p class="ws-s"><button class="ws-say" data-say="${esc(x.example)}">🔊</button> ${esc(x.example)}</p><p class="muted">${esc(x.example_uk || "")}</p>` : ""}${Array.isArray(x.collocations) && x.collocations.length ? `<p class="ws-col">${x.collocations.map(c => `<span>${esc(c)}</span>`).join("")}</p>` : ""}${x.tip_uk ? `<p class="ws-tip">💡 ${esc(x.tip_uk)}</p>` : ""}`;
      $s("#wsEx").querySelectorAll("[data-say]").forEach(b => b.onclick = () => L.sayOne(b.dataset.say, "airy", .95)); })
      .catch(() => { if ($s("#wsEx")) $s("#wsEx").innerHTML = ""; });
    $s("#wsSc").onclick = async e => { const b = e.currentTarget; b.disabled = true; b.textContent = "Пишу сцену…";
      try { const sc = await scene(en, uk), lines = sc.lines.slice(0, 8);
        $s("#wsScene").innerHTML = `<div class="ws-sc-h">🎬 ${esc(sc.genre_uk || "Сцена")} <span class="muted">· ${esc(sc.setting_uk || "")}</span></div>${lines.map((l, i) => `<div class="ws-ln ${l.who === "B" ? "b" : ""}" data-i="${i}"><b>${esc(l.name || l.who || "")}</b><span>${esc(l.en || "")}</span><small class="tuk">${esc(l.uk || "")}</small></div>`).join("")}<button class="btn small accent" id="wsPlay">▶ Програти сцену голосами</button>`;
        $s("#wsPlay").onclick = () => L.sayLines(lines.map(l => ({ text: l.en, voice: l.who === "B" ? "glassy" : "airy" })), 1, i => sheet.querySelectorAll(".ws-ln").forEach((x, j) => x.classList.toggle("on", j === i)));
      } catch (er) { b.disabled = false; b.textContent = "Не вийшло, спробувати ще"; } };
  }

  // a tile that shows the AI picture if it exists, else the emoji or letter; tap opens the sheet
  function tile(en, uk, size, fallback) {
    const k = key(en), p = PICS[k];
    return `<button class="ai-tile ${p ? "has" : ""}" data-pic="${esc(k)}" data-sheet="${esc(en)}" data-uk="${esc(uk || "")}" style="width:${size}px;height:${size}px;font-size:${size * .55}px" title="Картинка й пояснення">${p || fallback || `<span class="let">${esc((k[0] || "?").toUpperCase())}</span>`}</button>`;
  }
  document.addEventListener("click", e => { const t = e.target.closest("[data-sheet]"); if (t) { e.preventDefault(); e.stopPropagation(); open(t.dataset.sheet, t.dataset.uk || ""); } }, true);

  addEventListener("hashchange", () => { if (sheet) sheet.classList.remove("on"); });
  // draw pictures for the word tiles on screen, one after another (stops quietly if AI is not available)
  let filling = false, aiOff = false;
  async function autoFill(root, max = 16) {
    if (filling || aiOff) return; filling = true; let n = 0;
    try {
      while (n < max) {
        const t = [...(root || document).querySelectorAll(".ai-tile:not(.has):not(.fail)")].find(x => { const r = x.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight * 1.5 && r.width; });
        if (!t) break; n++;
        try { const svg = await draw(t.dataset.sheet, t.dataset.uk); document.querySelectorAll(`[data-pic="${CSS.escape(t.dataset.pic)}"]`).forEach(x => { x.innerHTML = svg; x.classList.add("has"); }); }
        catch (e) { t.classList.add("fail"); if (e && (e.code === "unavailable" || e.code === "not_granted" || e.code === "rate_limited")) { aiOff = e.code !== "rate_limited"; break; } }
      }
    } finally { filling = false; }
  }
  let st; addEventListener("scroll", () => { clearTimeout(st); st = setTimeout(() => autoFill(), 600); }, true);
  A.PIC = { autoFill, open, draw, explain, scene, tile, has: en => !!PICS[key(en)], get: en => PICS[key(en)], key, EXP };

  const css = document.createElement("style"); css.textContent = `
  .ai-pic { width: 100%; height: 100%; display: block; }
  .ai-tile { flex: none; display: grid; place-items: center; padding: 0; border: 0; border-radius: 16px; overflow: hidden; cursor: pointer; line-height: 1; color: #fff; background: linear-gradient(135deg, rgba(250,204,21,.28), rgba(244,114,182,.28), rgba(167,139,250,.3)); }
  .ai-tile.has { background: #fff; } .ai-tile .let { font-family: Unbounded, sans-serif; font-size: .7em; }
  .ai-tile:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .ws-back { position: fixed; inset: 0; z-index: 200; display: grid; place-items: center; padding: 16px; background: rgba(8,8,20,.6); backdrop-filter: blur(6px); opacity: 0; pointer-events: none; transition: opacity .2s; }
  .ws-back.on { opacity: 1; pointer-events: auto; }
  .ws { position: relative; width: min(460px, 100%); max-height: calc(100dvh - 32px); overflow: auto; padding: 22px 20px; border-radius: 26px; background: #17162a; color: #fff; border: 1px solid rgba(255,255,255,.14); display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; box-shadow: 0 30px 80px rgba(0,0,0,.5); }
  .ws-x { position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: #fff; cursor: pointer; }
  .ws-pic { width: min(240px, 70vw); aspect-ratio: 1; border-radius: 22px; overflow: hidden; background: #fff; display: grid; place-items: center; color: #334; }
  .ws-wait { display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 13px; padding: 14px; color: inherit; opacity: .8; }
  .ws-spin { width: 28px; height: 28px; border-radius: 50%; border: 3px solid rgba(120,110,200,.25); border-top-color: #a78bfa; animation: wsSpin 1s linear infinite; } @keyframes wsSpin { to { transform: rotate(360deg); } }
  .ws-en { font: 500 28px Montserrat, sans-serif; margin-top: 4px; } .ws-ipa { opacity: .7; min-height: 1em; } .ws-uk { font-size: 19px; color: #fde68a; }
  .ws-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 6px 0; }
  .ws-ex { max-width: 44ch; font-size: 15px; } .ws-ex p { margin: 5px 0; } .ws-s { font-style: italic; } .ws-tip { color: #a7f3d0; } .ws-say { border: 0; background: none; cursor: pointer; font-size: 15px; }
  .ws-col { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; } .ws-col span { padding: 4px 10px; border-radius: 999px; background: rgba(167,139,250,.18); font-size: 13px; }
  .ws-scene { align-self: stretch; display: flex; flex-direction: column; gap: 6px; align-items: center; } .ws-sc-h { font-weight: 600; }
  .ws-ln { align-self: flex-start; max-width: 88%; text-align: left; padding: 8px 12px; border-radius: 16px 16px 16px 4px; background: rgba(255,255,255,.07); display: flex; flex-direction: column; gap: 2px; font-size: 14px; }
  .ws-ln.b { align-self: flex-end; border-radius: 16px 16px 4px 16px; background: rgba(94,234,212,.14); } .ws-ln b { font-size: 11px; opacity: .7; } .ws-ln small { opacity: .65; } .ws-ln.on { outline: 2px solid #facc15; }
  `; document.head.appendChild(css);
})();
