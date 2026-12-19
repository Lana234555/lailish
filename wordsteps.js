/* Words, step by step (Lana 12-17).
   Cards, my words, recent lessons and irregular verbs open as their own step-by-step page (the lesson player),
   one card per screen: «Знаю» / «Ще не знаю». Pages themselves stay short and clear:
   - «Картки»: a list of decks, tap one to start;
   - «Мої слова»: clear «add a word» card, rows = translation (hidden until tap) above the English word, progress on the right;
   - «Останні уроки»: one card per lesson, words folded away;
   - «Неправильні дієслова»: a start card on top, groups folded (one open at a time). */
(function () {
  const A = window.APP; if (!A) return;
  const { esc, norm, shuffle, EXTRA } = A;
  const S = () => A.S;
  const ld = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const split = s => { const i = String(s).indexOf("|"); return { en: i < 0 ? s : s.slice(0, i), uk: i < 0 ? "" : s.slice(i + 1) }; };
  const RECENT = () => window.RECENT || [];
  const VERBS = () => (window.IRREGULAR || []).flatMap(([, , vs]) => vs);
  const ENR = () => ld("lana-enrich", {});
  function pic(en) { const V = window.VIS || {}, n = norm(en).replace(/^to /, ""); if (V[n]) return V[n]; const e = ENR()[n]; if (e && e.e) return e.e;
    for (const w of n.split(/[\s\/—–-]+/).filter(w => w.length > 2).sort((a, b) => b.length - a.length)) if (V[w]) return V[w]; return ""; }
  const ipa = en => { const w = S().words[A.wordKey(en)]; return (w && w.ipa) || (ENR()[norm(en).replace(/^to /, "")] || {}).ipa || ""; };
  const ex = en => (ENR()[norm(en).replace(/^to /, "")] || {}).ex || "";

  const DECKS = [
    ["due", "🔁", "На сьогодні", "Слова, яким пора повторитися"],
    ["mine", "⭐", "Слова на вивчення", "Усі слова, які ти вирішила вчити"],
    ["weak", "💪", "Підтягнути", "Слова, які часто забуваються"],
    ["recent", "🧑‍🏫", "Останні уроки", "Слова з уроків з тічером"],
    ["verbs", "🔤", "Неправильні дієслова", "go - went - gone"]
  ];
  function deck(src) {
    const W = Object.values(S().words);
    if (src === "due") return A.dueWords().map(w => ({ en: w.en, uk: w.uk }));
    if (src === "weak") return W.filter(w => w.weak).map(w => ({ en: w.en, uk: w.uk }));
    if (src === "recent") return RECENT().flatMap(r => r.words.map(split));
    if (/^r\d+$/.test(src)) return ((RECENT()[+src.slice(1)] || {}).words || []).map(split);
    if (src === "verbs") return VERBS().map(v => ({ en: v.slice(0, 3).join(" - "), uk: v[3], say: v.slice(0, 3).join(", ") }));
    if (/^g\d+$/.test(src)) return (((window.IRREGULAR || [])[+src.slice(1)] || [])[2] || []).map(v => ({ en: v.slice(0, 3).join(" - "), uk: v[3], say: v.slice(0, 3).join(", ") }));
    if (src && src.startsWith("u-")) { const f = A.findUnit(src.slice(2)); return f ? f.unit.vocab.map(split) : []; }
    return W.sort((a, b) => (b.added || "").localeCompare(a.added || "")).map(w => ({ en: w.en, uk: w.uk }));
  }
  const name = src => { const d = DECKS.find(x => x[0] === src); if (d) return d[2]; if (/^r\d+$/.test(src)) return (RECENT()[+src.slice(1)] || {}).title || "Урок";
    if (/^g\d+$/.test(src)) return ((window.IRREGULAR || [])[+src.slice(1)] || [])[0] || "Дієслова"; return "Слова на вивчення"; };
  // words that need it most come first: due today, then learning, then the rest
  function pickCards(src, n) {
    const t = A.today(), sc = w => { const s = S().words[A.wordKey(w.en)]; return !s ? 1 : s.due <= t ? 0 : s.box < A.MASTER ? 2 : 3; };
    const d = deck(src).filter(w => w.en); const sorted = shuffle(d).sort((a, b) => sc(a) - sc(b)); return sorted.slice(0, n || 10);
  }

  /* ---------- start a step-by-step session (the lesson player) ---------- */
  function play(src, opt) {
    if (!A.LESSON || !A.LESSON.openSet) { A.toast("Оновлюю сторінку…"); return; }
    const cards = pickCards(src, (opt && opt.n) || 10); if (!cards.length) { A.toast("У цій колоді поки немає слів"); return; }
    const items = cards.map(w => ({ card: true, en: w.en, uk: w.uk, say: w.say || w.en.split(/\s*[—|]\s*/)[0], pic: pic(w.en), ipa: ipa(w.en), ex: ex(w.en),
      onGrade: ok => { try { const k = A.wordKey(w.en), s = S().words[k]; if (s) A.grade(s, ok ? "good" : "again"); else { if (!ok) A.addWord(w.en, w.uk, "", "auto"); A.bump && A.bump("rev"); } A.persist(); } catch (e) {} } }));
    A.LESSON.openSet({ lvl: "A1", col: "#f472b6", title: `Картки · ${name(src)}`, ask: name(src), items, seed: 4,
      again: () => play(src, opt), done: (r, n) => { try { A.refreshChrome(); } catch (e) {} return { msg: r === n ? "Усі картки знаєш!" : `Знаєш ${r} з ${n}. Інші повернуться пізніше` }; },
      next: () => ({ label: "Ще 10 карток", go: () => play(src, opt) }) });
  }

  /* ---------- «Картки»: list of decks ---------- */
  EXTRA.cards = (host, src) => {
    const rows = DECKS.map(([k, e, t, d]) => { const n = deck(k).length; return `<button class="wsd${n ? "" : " off"}" data-wplay="${k}"><span class="wsd-e">${e}</span><span class="wsd-t"><b>${esc(t)}</b><small>${esc(d)}</small></span><span class="wsd-n">${n}</span><span class="wsd-go">${n ? "▶" : ""}</span></button>`; }).join("");
    const rc = RECENT().map((r, k) => `<button class="wsd sm" data-wplay="r${k}"><span class="wsd-e">📅</span><span class="wsd-t"><b>${esc(r.title)}</b><small>${esc(r.date)}</small></span><span class="wsd-n">${r.words.length}</span><span class="wsd-go">▶</span></button>`).join("");
    host.innerHTML = `<div class="ws-page"><h1 class="page-h">Картки</h1><p class="lead">Обери колоду. Картки відкриються по одній, як урок: подивись слово, послухай, згадай переклад і натисни «Знаю» або «Ще не знаю».</p>
      <div class="wsd-list">${rows}</div>${rc ? `<h2 class="ws-h">Уроки з тічером</h2><div class="wsd-list">${rc}</div>` : ""}</div>`;
    if (src && deck(src).length && !EXTRA.cards._auto) { EXTRA.cards._auto = 1; setTimeout(() => { EXTRA.cards._auto = 0; play(src); }, 250); }
  };

  /* ---------- «Останні уроки»: one card per lesson ---------- */
  EXTRA.recent = host => {
    const R = RECENT();
    host.innerHTML = `<div class="ws-page"><h1 class="page-h">Останні уроки</h1><p class="lead">Слова з уроків з тічером. Натисни «Вчити», і вони підуть по одній картці.</p>
      <div class="wr-list">${R.map((r, k) => { const ws = r.words.map(split), have = ws.filter(w => A.hasWord(w.en)).length;
        return `<section class="wr-card"><div class="wr-top"><span class="wr-date">${esc(r.date)}</span><b>${esc(r.title)}</b><small>${ws.length} слів · ${have} у моїх словах</small></div>
          <div class="wr-acts"><button class="ls-check sm" data-wplay="r${k}"><span>▶ Вчити</span></button><button class="ws-btn" data-wadd="${k}">＋ У мої слова</button><button class="ws-btn" data-wfold="${k}">Слова</button></div>
          <div class="wr-words" hidden>${ws.map(w => `<button class="wr-w" data-say="${esc(w.en)}"><b>${esc(w.en)}</b><small class="tuk">${esc(w.uk)}</small></button>`).join("")}</div></section>`; }).join("")}</div></div>`;
  };

  /* ---------- «Мої слова» and «Неправильні дієслова»: tidy the existing pages ---------- */
  function tidyWords(v) {
    const f = v.querySelector("#addForm"); if (f && !f.dataset.ws) { f.dataset.ws = 1;
      f.insertAdjacentHTML("beforebegin", `<button class="ws-start" data-wplay="mine"><span class="wss-e">▶</span><span><b>Вчити слова зі списку</b><small>По одній картці, як урок. Спершу ті, яким пора повторитися</small></span></button>`);
      f.classList.add("ws-add"); f.insertAdjacentHTML("afterbegin", `<div class="ws-addh"><b>＋ Додати своє слово</b><small>Напиши англійське слово або фразу. Переклад можна не писати: ми підставимо його самі.</small></div>`);
      const en = f.querySelector("#newEn"), uk = f.querySelector("#newUk"), b = f.querySelector("button");
      if (en) en.placeholder = "Англійською, напр. take a break"; if (uk) uk.placeholder = "Переклад (можна пусто)"; if (b) b.textContent = "Додати в мої слова"; }
    v.classList.add("ws-hide-rv");
    const l = v.querySelector("#wlist"); if (l) l.querySelectorAll(".wrow").forEach(r => { if (r.dataset.ws) return; r.dataset.ws = 1; const i = r.querySelector("input"), en = r.querySelector(".en"); if (i) { i.classList.add("tuk"); r.insertBefore(i, en); } });
  }
  function tidyVerbs(v) {
    v.querySelectorAll(".vd-q .muted:not(.tuk), .vrow .vuk:not(.tuk)").forEach(x => x.classList.add("tuk"));
    if (v.querySelector(".ws-start")) return; const h = v.querySelector(".vprog") || v.querySelector(".unit-head"); if (!h) return;
    h.insertAdjacentHTML("afterend", `<button class="ws-start" data-wplay="verbs"><span class="wss-e">▶</span><span><b>Вчити дієслова по кроках</b><small>10 карток: три форми, звук і переклад. Або відкрий групу нижче</small></span></button>`);
    v.querySelectorAll(".vgroup").forEach((g, k) => { g.classList.add("ws-fold"); if (k) g.classList.add("shut"); const h3 = g.querySelector("h3"); if (h3 && !h3.querySelector("[data-wplay]")) h3.insertAdjacentHTML("beforeend", `<button class="ws-btn sm" data-wplay="g${k}">▶ Вчити</button>`); });
  }
  const view = document.getElementById("view");
  function scan() { const r = (A.route() || {}).view; if (!view) return; if (r !== "words") view.classList.remove("ws-hide-rv"); if (r === "words") tidyWords(view); if (r === "verbs") tidyVerbs(view); }
  if (view) { let q = 0; new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; scan(); }); }).observe(view, { childList: true, subtree: true }); }

  document.addEventListener("click", e => {
    const p = e.target.closest("[data-wplay]"); if (p) { e.preventDefault(); e.stopPropagation(); play(p.dataset.wplay); return; }
    const a = e.target.closest("[data-wadd]"); if (a) { let n = 0; (RECENT()[+a.dataset.wadd] || { words: [] }).words.map(split).forEach(w => { if (A.addWord(w.en, w.uk, "", true)) n++; }); A.toast(n ? `Додано ${n} ${A.plural(n, "слово", "слова", "слів")}` : "Усі вже в моїх словах"); A.persist(); A.render(); return; }
    const fo = e.target.closest("[data-wfold]"); if (fo) { const w = fo.closest(".wr-card").querySelector(".wr-words"); w.hidden = !w.hidden; fo.textContent = w.hidden ? "Слова" : "Сховати"; return; }
    const s = e.target.closest(".wr-w[data-say]"); if (s && !e.target.closest(".tuk")) { A.speak(s.dataset.say); return; }
    const g = e.target.closest(".ws-fold > h3"); if (g && !e.target.closest("button")) { const sec = g.parentElement; const was = sec.classList.contains("shut"); document.querySelectorAll(".ws-fold").forEach(x => x.classList.add("shut")); sec.classList.toggle("shut", !was); }
  }, true);

  const css = document.createElement("style");
  css.textContent = `
  .ws-page .lead { max-width: 60ch; } .ws-h { font-size: 15px; font-weight: 600; margin: 22px 0 10px; color: rgba(255,255,255,.8); }
  .wsd-list { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
  .wsd { display: grid; grid-template-columns: 46px minmax(0,1fr) auto 28px; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .wsd:active { transform: scale(.99); } .wsd.off { opacity: .55; } .wsd.sm { padding: 10px 14px; }
  .wsd-e { width: 46px; height: 46px; display: grid; place-items: center; border-radius: 14px; background: rgba(255,255,255,.08); font-size: 24px; }
  .wsd-t { display: flex; flex-direction: column; gap: 2px; min-width: 0; } .wsd-t b { font-weight: 600; font-size: 16px; } .wsd-t small { font-size: 12.5px; color: rgba(255,255,255,.62); }
  .wsd-n { font-size: 15px; font-weight: 600; color: rgba(255,255,255,.75); } .wsd-go { font-size: 16px; color: #5eead4; text-align: center; }
  .ws-start { display: flex; align-items: center; gap: 14px; width: 100%; margin: 14px 0 6px; padding: 14px 16px; border-radius: 20px; border: 1px solid rgba(94,234,212,.4); background: linear-gradient(135deg, rgba(94,234,212,.16), rgba(167,139,250,.14)); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .ws-start b { display: block; font-weight: 600; font-size: 16px; } .ws-start small { display: block; font-size: 12.5px; color: rgba(255,255,255,.7); margin-top: 2px; }
  .wss-e { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; background: #5eead4; color: #10233a; font-size: 18px; }
  .ws-add { display: grid !important; grid-template-columns: 1fr; gap: 8px; padding: 14px; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); }
  .ws-addh b { display: block; font-weight: 600; font-size: 15px; } .ws-addh small { display: block; font-size: 12.5px; color: rgba(255,255,255,.65); margin-top: 2px; line-height: 1.4; }
  .ws-add button { justify-self: stretch; justify-content: center; background: rgba(94,234,212,.16) !important; border: 1px solid rgba(94,234,212,.45) !important; color: #fff !important; }
  .ws-hide-rv .unit-head [data-go="review"] { display: none; }
  #wlist .wrow { grid-template-columns: minmax(0,1fr) auto auto; grid-template-areas: "uk box act" "en box act"; row-gap: 2px; border-radius: 18px; padding: 10px 12px 10px 16px; }
  #wlist .wrow input { grid-area: uk; padding: 2px 0; font-size: 13px; color: rgba(255,255,255,.7); border-radius: 8px; }
  #wlist .wrow .en { grid-area: en; font-size: calc(1em + 2px); }
  #wlist .wrow .boxcell { grid-area: box; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } #wlist .wrow .boxcell .due-lbl { font-size: 11px; color: rgba(255,255,255,.55); }
  #wlist .wrow > .row { grid-area: act; }
  .wr-list { display: flex; flex-direction: column; gap: 12px; margin-top: 16px; }
  .wr-card { padding: 14px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
  .wr-top { display: flex; flex-direction: column; gap: 2px; } .wr-top b { font-weight: 600; font-size: 16px; } .wr-top small { font-size: 12.5px; color: rgba(255,255,255,.6); }
  .wr-date { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #f9a8d4; }
  .wr-acts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; } .ls-check.sm { min-height: 40px; padding: 0 18px; }
  .ws-btn { min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.05); color: #fff; font: inherit; font-size: 14px; cursor: pointer; } .ws-btn.sm { min-height: 30px; font-size: 12.5px; margin-left: auto; }
  .wr-words[hidden] { display: none !important; } .wr-words { display: flex; flex-direction: column; gap: 6px; margin-top: 12px; }
  .wr-w { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 8px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); color: #fff; font: inherit; text-align: left; cursor: pointer; } .wr-w b { font-weight: 500; font-size: 15px; } .wr-w small { font-size: 12.5px; color: rgba(255,255,255,.65); }
  .ws-fold > h3 { cursor: pointer; display: flex; align-items: center; gap: 8px; } .ws-fold > h3::before { content: "▾"; font-size: 13px; opacity: .7; transition: transform .2s; }
  /* Lana 12-19: group rows like a table: name · pattern and count · the same «Вчити» button on every row, nothing wraps */
  .vgroup.ws-fold > h3 { display: grid; grid-template-columns: 14px minmax(0, 1fr) 84px 104px; column-gap: 8px; align-items: center; }
  .vgroup.ws-fold > h3 .src { white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }
  .vgroup.ws-fold > h3 .ws-btn.sm { width: 104px; margin-left: 0; white-space: nowrap; justify-self: end; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
  .vgroup .vrow .acts { align-items: center; } .vgroup .vrow .know-btn { min-width: 64px; min-height: 30px; }
  .ws-fold.shut > h3::before { transform: rotate(-90deg); } .ws-fold.shut > .vtable { display: none; }`;
  document.head.appendChild(css);
  A.WORDSTEPS = { play, deck, name };
})();
