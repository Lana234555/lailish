/* phrases.js — «🧩 Фрази цілком» (Lana 12-17): stop translating word by word, learn ready-made chunks.
   #phrases~LV          cards of a level: phrase, 🔊 / 🐢, «Дослівно ❌» trap vs «Насправді ✅» meaning (both hidden until tapped), example
   #phrases~LV~train    10 mixed questions: what does it mean (the literal trap is a wrong option), which phrase fits the situation,
                        build the phrase, fill the gap. Select → «Перевірити» → feedback → «Далі».
   Lessons: unit tab «Фрази» (UNIT_TABS.phrases) shows 4 phrases of the unit's level + a mini check.
   Progress: S.phr[en] = { ok, at }; a phrase is learned after 2 right answers (verified, nothing is counted for opening). */
(() => {
  const A = window.APP; if (!A || !window.PHRASES) return;
  const { $, esc, shuffle, EXTRA, persist, toast } = A;
  const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const COL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const DATA = {};
  // register: 💬 talk = everyday spoken (the main focus, Lana 12-17), 🔥 slang, 🎩 book = formal / written
  const BOOK = new Set(["By and large", "by and large", "To cut a long story short,", "Bear in mind that…", "As a matter of fact,", "Be that as it may,", "Needless to say,", "all things considered", "Far be it from me to…", "to all intents and purposes", "by the same token", "lo and behold", "The writing is on the wall.", "Mind you,", "It goes without saying.", "When it comes to…"]);
  const REG = { talk: ["💬", "Розмовні"], slang: ["🔥", "Сленг"], book: ["🎩", "Книжні"] };
  const parse = (l, s, i, reg0) => { const [en, uk, lit, ex, exuk, when] = s.split("|"); return { id: l + (reg0 ? "-s" : "-") + i, lv: l, en, uk, lit: lit || "", ex, exuk, when, reg: reg0 || (BOOK.has(en) ? "book" : "talk") }; };
  const seenK = new Set(), uniq = p => { const k = p.en.toLowerCase().replace(/[^a-z ]/g, "").trim(); if (seenK.has(k)) return false; seenK.add(k); return true; };
  const get = (o, l) => ((window[o] || {})[l] || []);
  LV.forEach(l => { const main = get("PHRASES", l).map((s, i) => parse(l, s, i)).concat(get("PHRASES_TALK2", l).map((s, i) => Object.assign(parse(l, s, i), { id: l + "-t" + i }))),
      sl = get("PHRASES_SLANG", l).map((s, i) => parse(l, s, i, "slang")).concat(get("PHRASES_SLANG2", l).map((s, i) => Object.assign(parse(l, s, i, "slang"), { id: l + "-z" + i })));
    DATA[l] = main.filter(p => p.reg === "talk").concat(sl, main.filter(p => p.reg === "book")).filter(uniq); });
  const ALL = LV.flatMap(l => DATA[l]);
  const P = () => { const S = A.S; S.phr = S.phr || {}; return S.phr; };
  const learned = p => ((P()[p.en] || {}).ok || 0) >= 2;
  const mark = (p, good) => { const r = P()[p.en] = P()[p.en] || { ok: 0 }; if (good) { r.ok = (r.ok || 0) + 1; r.at = A.today(); } else r.ok = Math.max(0, (r.ok || 0) - 1); r.seen = 1; persist(); };
  const myLv = () => { try { const l = A.gLevel ? A.gLevel() : "A2"; return LV.includes(l) ? l : "A2"; } catch (e) { return "A2"; } };
  const say = t => A.speak(t);
  const slow = t => (A.L && A.L.sayOne ? A.L.sayOne(t, null, .7) : A.speak(t));
  const core = en => en.replace(/[.,!?…]+$/g, "").replace(/…/g, "").trim();
  const words = en => core(en).split(/\s+/);
  const coins = n => { try { if (n && A.GAME && A.GAME.addCoins) A.GAME.addCoins(n); } catch (e) {} };

  /* ---------- the idea, shown on top (Lana's example) ---------- */
  const IDEA = `<div class="ph-idea">
    <div class="ph-idea-t">Не перекладай кожне слово. Фраза це одне ціле.</div>
    <div class="ph-cmp">
      <div class="ph-bad"><b>❌ Слово за словом</b><span>I'll · <i class="tuk">я буду</i></span><span>get · <i class="tuk">отримати</i></span><span>back · <i class="tuk">назад</i></span><span>to you · <i class="tuk">тобі</i></span><em>і смисл губиться 😢</em></div>
      <div class="ph-good"><b>✅ Цілою фразою</b><button class="ph-say" data-say="I'll get back to you.">🔊 I'll get back to you.</button><span class="tuk">Я з тобою зв'яжуся пізніше.</span><em>слухай, повторюй, вживай цілком 🙌</em></div>
    </div></div>`;

  const lvChips = (lv, mode) => `<div class="ph-lvs" role="tablist">${LV.map(l => { const n = DATA[l].length, d = DATA[l].filter(learned).length;
    return `<button role="tab" aria-selected="${l === lv}" style="--c:${COL[l]}" data-go="phrases~${l}${mode ? "~" + mode : ""}"><b>${l}</b><small>${d}/${n}</small></button>`; }).join("")}</div>`;

  const card = p => `<div class="ph-card${learned(p) ? " done" : ""}" style="--c:${COL[p.lv]}">
    <div class="ph-top"><button class="ph-en" data-say="${esc(p.en)}">${esc(p.en)}</button><span class="ph-reg r-${p.reg}" title="${REG[p.reg][1]}">${REG[p.reg][0]} ${REG[p.reg][1]}</span>${learned(p) ? `<span class="ph-ok" title="Засвоєно: 2 правильні відповіді">✓</span>` : ""}</div>
    <div class="ph-row"><button class="ph-ic" data-say="${esc(p.en)}" title="Послухати">🔊</button><button class="ph-ic" data-slow="${esc(p.en)}" title="Повільно">🐢</button><small>${esc(p.when)}</small></div>
    ${p.lit ? `<div class="ph-lit"><b>❌ Дослівно:</b> <span class="tuk">${esc(p.lit)}</span></div>` : p.reg === "slang" ? `<div class="ph-lit"><b>🔥</b> Сленг: так говорять у житті, у підручниках цього майже немає.</div>` : `<div class="ph-lit"><b>💡</b> Тут дослівно майже збігається, але кажуть саме так, цілком.</div>`}
    <div class="ph-mean"><b>✅ Насправді:</b> <span class="tuk">${esc(p.uk)}</span></div>
    <div class="ph-ex"><button class="ph-ic" data-say="${esc(p.ex)}" title="Послухати приклад">🔊</button><span>${A.tokenize ? A.tokenize(p.ex) : esc(p.ex)}</span></div>
    <div class="ph-exuk tuk">${esc(p.exuk)}</div>
    <div class="ph-btns"><button class="btn small ghost" data-learn="${esc(p.id)}">${A.hasWord && A.hasWord(p.en) ? "✓ Уже вчу" : "＋ Вчити (у повторення)"}</button></div>
  </div>`;

  const bindCards = host => host.addEventListener("click", e => {
    const s = e.target.closest("[data-say]"); if (s) { say(s.dataset.say); return; }
    const w = e.target.closest("[data-slow]"); if (w) { slow(w.dataset.slow); return; }
    const l = e.target.closest("[data-learn]"); if (l) { const p = ALL.find(x => x.id === l.dataset.learn); if (p && A.addWord(p.en, p.uk, p.ex, true)) toast(`«${p.en}» додано в повторення`); l.textContent = "✓ Уже вчу"; l.disabled = true; }
  });

  /* ---------- questions ---------- */
  function makeQ(p, pool) {
    // distractors must MEAN something else (Lana 12-17: two options were both right, e.g. Me too / Same here)
    const segs = x => x.uk.toLowerCase().replace(/\([^)]*\)/g, "").split(/[.,!?;/…—–]+/).map(t => t.replace(/[«»"']/g, "").trim()).filter(t => t.length > 1);
    const mine = new Set(segs(p)), kw = new Set([...mine].flatMap(t => t.split(/\s+/)).filter(w => w.length > 4));
    const clash = x => segs(x).some(t => mine.has(t) || t.split(/\s+/).some(w => kw.has(w))) || core(x.en).toLowerCase() === core(p.en).toLowerCase();
    const others = shuffle(pool.filter(x => x !== p && !clash(x))).concat(shuffle(ALL.filter(x => x.lv !== p.lv && !clash(x)))); // same level first
    const types = ["mean", "sit"]; if (words(p.en).length >= 3 && words(p.en).length <= 9) types.push("build");
    const c = core(p.en), at = p.ex.toLowerCase().indexOf(c.toLowerCase()); if (at >= 0 && p.ex.replace(new RegExp(c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "").trim().split(/\s+/).length >= 2) types.push("gap");
    const t = types[Math.floor(Math.random() * types.length)];
    if (t === "mean") { const wrong = [p.lit, ...others.map(x => x.uk)].filter(x => x && x !== p.uk).slice(0, 2);
      return { t, p, q: p.en, hint: "Що означає ця фраза цілком?", say: p.en, opts: shuffle([p.uk, ...wrong]), a: p.uk }; }
    if (t === "sit") return { t, p, q: p.when, hint: "Яка фраза підходить? (" + p.uk.split(/[.!?/]/)[0].trim() + ")", opts: shuffle([p.en, ...others.slice(0, 2).map(x => x.en)]), a: p.en, blurHint: true };
    if (t === "gap") { const re = new RegExp(c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), m = p.ex.match(re)[0];
      return { t, p, q: p.ex.replace(re, "_____"), hint: "Встав фразу, яка пасує", opts: shuffle([core(p.en), ...others.slice(0, 2).map(x => core(x.en))]), a: core(p.en), full: p.ex, m }; }
    return { t: "build", p, q: p.uk, hint: "Збери фразу англійською (цілком, а не слово в слово)", parts: shuffle(words(p.en)), a: words(p.en).join(" ") };
  }

  /* the end screen lists every question: what you chose, the right answer, ✅ / ❌ */
  const KIND = { mean: "Що означає", sit: "Ситуація", gap: "Встав фразу", build: "Збери фразу" };
  const review = log => `<div class="ph-rev"><h3>Твої відповіді</h3>${log.map(({ q, pick, good }, k) => `<div class="ph-ri ${good ? "ok" : "no"}">
      <div class="ph-rh"><span>${good ? "✅" : "❌"} ${k + 1}. ${KIND[q.t]}</span><button class="ph-ic" data-say="${esc(q.p.en)}" title="Послухати">🔊</button></div>
      <div class="ph-rq">${q.t === "mean" ? `<b>${esc(q.p.en)}</b>` : q.t === "gap" ? esc(q.q) : q.t === "sit" ? `«${esc(q.p.uk)}»` : `«${esc(q.q)}»`}</div>
      ${good ? `<div>Твоя відповідь: <b>${esc(pick)}</b></div>` : `<div>Твоя відповідь: <s>${esc(pick || "—")}</s></div><div>Правильно: <b>${esc(q.a)}</b></div>`}
      <small>${esc(q.p.en)} = <span class="tuk">${esc(q.p.uk)}</span></small></div>`).join("")}</div>`;

  /* run a list of questions in host; done(right, n) at the end */
  function quiz(host, qs, done) {
    let i = 0, right = 0; const log = [];
    const draw = () => {
      if (i >= qs.length) { done(right, qs.length, log); const end = host.querySelector(".ph-end"); if (end) end.insertAdjacentHTML("beforeend", review(log)); return; }
      const q = qs[i], p = q.p;
      const head = `<div class="ph-qn"><span>${i + 1} / ${qs.length}</span><span class="ph-lvb" style="--c:${COL[p.lv]}">${p.lv}</span></div>`;
      let body;
      if (q.t === "build") body = `<div class="ph-qh">${esc(q.hint)}</div><div class="ph-qq tuk on">${esc(q.q)}</div><div class="ph-built" id="phBuilt"></div><div class="ph-parts">${q.parts.map((w, k) => `<button class="ph-part" data-k="${k}">${esc(w)}</button>`).join("")}</div>`;
      else body = `<div class="ph-qh">${q.t === "sit" ? `Ситуація: <b>${esc(q.q)}</b>` : esc(q.hint)}</div>
        ${q.t === "mean" ? `<button class="ph-qq ph-big" data-say="${esc(q.q)}">🔊 ${esc(q.q)}</button>` : q.t === "gap" ? `<div class="ph-qq">${esc(q.q)}</div>` : `<div class="ph-qq">Треба сказати: «${esc(p.uk)}»</div><div class="ph-qh">Яка фраза підходить?</div>`}
        <div class="ph-opts">${q.opts.map((o, k) => `<button class="ph-opt" data-i="${k}">${esc(o)}</button>`).join("")}</div>`;
      host.innerHTML = `<div class="ph-quiz">${head}${body}<div class="ph-fb" id="phFb" aria-live="polite"></div>
        <div class="ph-act"><button class="btn accent" id="phChk" disabled>Перевірити</button><button class="btn accent" id="phNext" hidden>Далі →</button></div></div>`;
      if (q.t === "mean") say(q.q);
      let pick = null; const chk = $("#phChk", host);
      if (q.t === "build") {
        const built = [];
        const redraw = () => { $("#phBuilt", host).innerHTML = built.map((k, j) => `<button class="ph-part on" data-j="${j}">${esc(q.parts[k])}</button>`).join("") || `<span class="muted">торкайся слів нижче по черзі</span>`;
          host.querySelectorAll(".ph-parts .ph-part").forEach(b => b.disabled = built.includes(+b.dataset.k)); chk.disabled = built.length !== q.parts.length; pick = built.map(k => q.parts[k]).join(" "); };
        host.querySelector(".ph-parts").onclick = e => { const b = e.target.closest(".ph-part"); if (b && !b.disabled) { built.push(+b.dataset.k); redraw(); } };
        $("#phBuilt", host).onclick = e => { const b = e.target.closest("[data-j]"); if (b && !chk.hidden) { built.splice(+b.dataset.j, 1); redraw(); } };
        redraw();
      } else {
        host.querySelector(".ph-opts").onclick = e => { const b = e.target.closest(".ph-opt"); if (!b || b.disabled) return; host.querySelectorAll(".ph-opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); pick = q.opts[+b.dataset.i]; chk.disabled = false; };
      }
      host.querySelector(".ph-big")?.addEventListener("click", () => say(q.q));
      chk.onclick = () => {
        const good = pick === q.a; if (good) right++; mark(p, good); try { A.learned(); } catch (e) {} if (good) coins(1);
        host.querySelectorAll(".ph-opt").forEach(x => { x.disabled = true; if (q.opts[+x.dataset.i] === q.a) x.classList.add("ok"); else if (x.classList.contains("sel")) x.classList.add("no"); });
        log.push({ q, pick, good });
        host.querySelectorAll(".ph-part").forEach(x => x.disabled = true);
        const trap = q.t === "mean" && !good && pick === p.lit;
        $("#phFb", host).innerHTML = `<div class="${good ? "good" : "bad"}">${good ? "✅ Так!" : trap ? "❌ Це пастка: так виходить, якщо перекладати слово за словом." : "❌ Не зовсім."}${good ? "" : `<div class="ph-your">Твоя відповідь: <s>${esc(pick || "—")}</s><br>Правильно: <b>${esc(q.a)}</b></div>`}</div>
          <div class="ph-fbx"><b>${esc(p.en)}</b> = ${esc(p.uk)}${p.lit ? `<br><small>Дослівно було б «${esc(p.lit)}», але фраза означає інше. Запам'ятай її цілком.</small>` : ""}</div>`;
        say(q.t === "gap" ? q.full : p.en);
        chk.hidden = true; $("#phNext", host).hidden = false; $("#phNext", host).focus();
      };
      $("#phNext", host).onclick = () => { i++; draw(); };
    };
    draw();
  }

  const pickFor = (L, n) => { const notYet = shuffle(L.filter(p => !learned(p))), yes = shuffle(L.filter(learned)); return notYet.concat(yes).slice(0, n); };

  /* ---------- page ---------- */
  EXTRA.phrases = (host, arg) => {
    const parts = String(arg || "").split("~"), lv = LV.includes(parts[0]) ? parts[0] : myLv(), mode = parts.includes("train") ? "train" : "", f = Object.keys(REG).find(k => parts.includes(k)) || "";
    const L = DATA[lv].filter(p => !f || p.reg === f), d = L.filter(learned).length, sfx = (f ? "~" + f : "");
    host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">🧩 Фрази цілком</h1><p class="lead">Жива англійська, як говорять у житті: розмовні фрази, сленг і трохи книжної мови. Вчи кожну фразу цілком, як одне слово: так швидше розумієш людей і говориш природно.</p></div></div>
      ${mode ? "" : IDEA}${lvChips(lv, [mode, f].filter(Boolean).join("~"))}
      <div class="ph-regs"><button data-go="phrases~${lv}${mode ? "~train" : ""}" aria-pressed="${!f}">Усі</button>${Object.entries(REG).filter(([k]) => DATA[lv].some(p => p.reg === k)).map(([k, [e, t]]) => `<button data-go="phrases~${lv}${mode ? "~train" : ""}~${k}" aria-pressed="${f === k}">${e} ${t} <small>${DATA[lv].filter(p => p.reg === k).length}</small></button>`).join("")}</div>
      <div class="ph-bar"><div class="ph-prog" title="Засвоєна фраза = 2 правильні відповіді в тренуванні"><i style="width:${Math.round(d / L.length * 100)}%;background:${COL[lv]}"></i></div><span>Засвоєно ${d}/${L.length}</span>
        <button class="btn small ghost" data-tuk-all>👁 Показати переклад</button></div>
      <div class="bk-tabs"><button data-go="phrases~${lv}${sfx}" aria-pressed="${!mode}">📜 Фрази ${lv}</button><button data-go="phrases~${lv}~train${sfx}" aria-pressed="${!!mode}">🎯 Тренування${f ? " · " + REG[f][1].toLowerCase() : ""}</button></div>
      <div id="phB" style="margin-top:12px"></div>`;
    bindCards(host);
    const B = $("#phB", host);
    if (!mode) { B.innerHTML = `<div class="ph-grid">${L.map(card).join("")}</div>`; return; }
    quiz(B, pickFor(L, 10).map(p => makeQ(p, L)), (r, n) => {
      const now = L.filter(learned).length;
      B.innerHTML = `<div class="ph-quiz ph-end"><div class="ph-endb">🧩</div><h2>${r} / ${n}</h2><p>Засвоєно фраз ${lv}: <b>${now}/${L.length}</b>${r ? ` · +${r} 🪙` : ""}</p>
        <p class="muted">Фраза засвоєна після 2 правильних відповідей. Ті, що ще ні, прийдуть у наступному тренуванні першими.</p>
        <div class="ph-act"><button class="btn accent" data-go="phrases~${lv}~train${sfx}">Ще 10 фраз</button><button class="btn ghost" data-go="phrases~${lv}${sfx}">📜 До карток</button></div></div>`;
      try { A.refreshChrome && A.refreshChrome(); } catch (e) {}
    });
  };

  /* ---------- lesson tab: 4 phrases of the unit's level ---------- */
  const unitPick = (unit, level) => { const lv = LV.includes(level && level.id) ? level.id : "A1", idx = Math.max(0, (level.units || []).indexOf(unit)), out = [];
    const M = DATA[lv].filter(p => p.reg !== "slang"), SL = DATA[lv].filter(p => p.reg === "slang");
    for (let k = 0; k < Math.min(3, M.length); k++) out.push(M[(idx * 3 + k) % M.length]); if (SL.length) out.push(SL[idx % SL.length]); return { lv, list: out }; };
  A.UNIT_TABS.phrases = (Pn, unit, level) => {
    const { lv, list } = unitPick(unit, level);
    Pn.innerHTML = `<h2 style="font-size:20px;font-weight:500;margin:0 0 6px">🧩 Фрази цілком</h2>
      <p class="muted" style="margin:0 0 10px">Не перекладай кожне слово: ці фрази запам'ятовуються цілком. Остання це сленг, як говорять у житті. Послухай, повтори вголос, потім перевір себе.</p>
      <div class="ph-grid">${list.map(card).join("")}</div>
      <div class="ph-act" style="margin-top:12px"><button class="btn accent" id="phUnitGo">🎯 Перевірити ці 4 фрази</button><button class="btn ghost" data-go="phrases~${lv}">Усі фрази ${lv} →</button></div><div id="phUnitQ"></div>`;
    bindCards(Pn);
    $("#phUnitGo", Pn).onclick = () => { const Q = $("#phUnitQ", Pn); Pn.querySelector(".ph-grid").hidden = true; $("#phUnitGo", Pn).parentNode.hidden = true;
      quiz(Q, list.map(p => makeQ(p, DATA[lv])), (r, n) => { Q.innerHTML = `<div class="ph-quiz ph-end"><div class="ph-endb">🧩</div><h2>${r} / ${n}</h2><div class="ph-act"><button class="btn accent" data-go="u-${unit.id}--phrases">Ще раз</button><button class="btn ghost" data-go="phrases~${lv}~train">🎯 Тренування ${lv}</button></div></div>`; }); };
  };

  A.PHR = { DATA, ALL, learned, levelDone: lv => DATA[lv].filter(learned).length, levelN: lv => DATA[lv].length };

  const css = document.createElement("style"); css.textContent = `
  .ph-idea { margin: 10px 0 4px; padding: 14px 16px; border-radius: 20px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.14); }
  .ph-idea-t { font: 600 16px Montserrat, sans-serif; margin-bottom: 10px; }
  .ph-cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .ph-cmp > div { display: flex; flex-direction: column; gap: 4px; padding: 12px; border-radius: 16px; font-size: 14px; }
  .ph-bad { background: rgba(248,113,113,.12); border: 1px solid rgba(248,113,113,.4); } .ph-good { background: rgba(52,211,153,.12); border: 1px solid rgba(52,211,153,.45); }
  .ph-cmp em { font-style: normal; opacity: .75; font-size: 12.5px; margin-top: 2px; } .ph-cmp i { font-style: normal; }
  .ph-say { text-align: left; border: 0; background: none; color: inherit; font: 600 16px Montserrat, sans-serif; padding: 0; cursor: pointer; }
  .ph-lvs { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 4px; }
  .ph-lvs button { display: flex; flex-direction: column; align-items: center; min-width: 58px; padding: 7px 12px; border-radius: 14px; border: 1px solid color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 14%, transparent); color: inherit; font: inherit; cursor: pointer; }
  .ph-lvs button b { color: var(--c); font-size: 15px; } .ph-lvs button small { font-size: 11px; opacity: .75; }
  .ph-lvs button[aria-selected="true"] { background: var(--c); color: #1b1530; } .ph-lvs button[aria-selected="true"] b { color: #1b1530; }
  .ph-regs { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 0; } .ph-regs button { padding: 7px 13px; border-radius: 999px; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13.5px; cursor: pointer; } .ph-regs button[aria-pressed="true"] { background: #fff; color: #1b1530; } .ph-regs small { opacity: .65; }
  .ph-reg { flex: none; font-size: 11px; padding: 3px 8px; border-radius: 99px; white-space: nowrap; } .r-talk { background: rgba(94,234,212,.16); color: #5eead4; } .r-slang { background: rgba(251,146,60,.18); color: #fdba74; } .r-book { background: rgba(167,139,250,.18); color: #c4b5fd; }
  .ph-bar { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 8px 0 0; font-size: 13px; }
  .ph-prog { flex: 1; min-width: 120px; height: 8px; border-radius: 99px; background: rgba(255,255,255,.1); overflow: hidden; } .ph-prog i { display: block; height: 100%; border-radius: 99px; }
  .ph-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 10px; }
  .ph-card { display: flex; flex-direction: column; gap: 6px; padding: 14px; border-radius: 20px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.13); border-top: 3px solid var(--c); }
  .ph-card.done { border-color: rgba(52,211,153,.5); border-top-color: var(--c); }
  .ph-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
  .ph-en { text-align: left; border: 0; background: none; color: inherit; font: 600 18px Montserrat, sans-serif; padding: 0; cursor: pointer; line-height: 1.25; }
  .ph-ok { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; background: #34d399; color: #062; font-weight: 700; font-size: 13px; }
  .ph-row { display: flex; align-items: center; gap: 6px; } .ph-row small { opacity: .7; font-size: 12.5px; }
  .ph-ic { border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: inherit; border-radius: 10px; padding: 3px 7px; cursor: pointer; font-size: 14px; flex: none; }
  .ph-lit, .ph-mean { font-size: 14px; } .ph-lit b { color: #fca5a5; font-weight: 600; } .ph-mean b { color: #6ee7b7; font-weight: 600; }
  .ph-ex { display: flex; gap: 6px; align-items: flex-start; font-style: italic; font-size: 14.5px; margin-top: 2px; } .ph-exuk { font-size: 13px; opacity: .8; }
  .ph-btns { margin-top: auto; padding-top: 4px; }
  .ph-quiz { max-width: 600px; margin: 0 auto; padding: 22px; border-radius: 26px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); display: flex; flex-direction: column; gap: 10px; }
  .ph-qn { display: flex; justify-content: space-between; align-items: center; font-size: 13px; opacity: .85; }
  .ph-lvb { padding: 2px 10px; border-radius: 99px; background: var(--c); color: #1b1530; font-weight: 700; font-size: 12px; }
  .ph-qh { font-size: 14.5px; opacity: .9; } .ph-qq { font: 500 19px Montserrat, sans-serif; line-height: 1.35; }
  .ph-big { text-align: left; border: 0; background: none; color: inherit; cursor: pointer; padding: 0; font-size: 23px; }
  .ph-opts { display: grid; gap: 8px; } .ph-opt { text-align: left; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 15px; cursor: pointer; }
  .ph-opt.sel { border-color: #facc15; background: rgba(250,204,21,.16); } .ph-opt.ok { background: rgba(52,211,153,.25); border-color: #34d399; } .ph-opt.no { background: rgba(248,113,113,.2); border-color: #f87171; }
  .ph-built { min-height: 50px; display: flex; flex-wrap: wrap; gap: 6px; padding: 8px; border-radius: 14px; border: 1px dashed rgba(255,255,255,.25); align-items: center; }
  .ph-parts { display: flex; flex-wrap: wrap; gap: 6px; } .ph-part { padding: 9px 13px; border-radius: 12px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.07); color: inherit; font: inherit; font-size: 15px; cursor: pointer; }
  .ph-part.on { background: rgba(250,204,21,.18); border-color: #facc15; } .ph-part:disabled:not(.on) { opacity: .3; cursor: default; }
  .ph-fb .good { color: #34d399; font-weight: 600; } .ph-fb .bad { color: #fca5a5; font-weight: 600; } .ph-fbx { margin-top: 4px; font-size: 14.5px; } .ph-fbx small { opacity: .8; }
  .ph-your { margin-top: 4px; font-size: 14px; color: inherit; font-weight: 400; } .ph-your s { opacity: .75; }
  .ph-rev { align-self: stretch; text-align: left; display: flex; flex-direction: column; gap: 8px; margin-top: 6px; } .ph-rev h3 { margin: 4px 0 0; font-size: 17px; }
  .ph-ri { padding: 10px 12px; border-radius: 14px; border: 1px solid; font-size: 14px; display: flex; flex-direction: column; gap: 3px; } .ph-ri.ok { border-color: rgba(52,211,153,.5); background: rgba(52,211,153,.1); } .ph-ri.no { border-color: rgba(248,113,113,.5); background: rgba(248,113,113,.1); }
  .ph-rh { display: flex; justify-content: space-between; align-items: center; font-weight: 600; } .ph-rq { font-size: 15px; } .ph-ri small { opacity: .75; } .ph-ri s { opacity: .75; }
  .ph-act { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .ph-end { text-align: center; align-items: center; } .ph-endb { font-size: 48px; } .ph-end h2 { margin: 0; font-size: 30px; } .ph-end p { margin: 0; }
  @media (max-width: 600px) { .ph-cmp { grid-template-columns: 1fr; } .ph-grid { grid-template-columns: 1fr; } .ph-quiz { padding: 16px; border-radius: 20px; } .ph-big { font-size: 20px; } .ph-lvs { flex-wrap: nowrap; gap: 4px; } .ph-lvs button { flex: 1; min-width: 0; padding: 6px 2px; } }
  `; document.head.appendChild(css);
})();
