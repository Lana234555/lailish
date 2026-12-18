/* teacher.js — «Уроки з тічером»: every lesson with the teacher in one place.
   Sources: lessons Lana adds herself (photos / screenshots / pasted notes → AI reads topic, grammar, highlighted words),
   the latest dated lessons (window.RECENT) and every topic from the Miro board (window.BOARD_WORDS).
   Highlighted words go to review automatically; "На повторення" picks the words that need practice now. */
(() => {
  const A = window.APP; if (!A) return;
  const { $, esc, persist, toast, EXTRA, getSample, addWord, wordKey, plural, today } = A, L = A.L || {};
  const T = () => { const S = A.S; S.teacher = S.teacher || { list: [] }; return S.teacher; };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const known = en => typeof window.isKnown === "function" ? window.isKnown(en) : false;
  const setKnown = (en, uk, on) => typeof window.setKnown === "function" ? window.setKnown(en, uk, on) : on;
  const split = s => { const [en, uk] = String(s).split("|"); return { en: (en || "").trim(), uk: (uk || "").trim() }; };
  let pending = [];

  /* ---------- all lessons, newest first ---------- */
  function lessons() {
    const mine = T().list.map(l => Object.assign({ src: "me" }, l));
    const recent = (window.RECENT || []).map((r, i) => ({ id: "r" + i, src: "recent", date: r.date, title: r.title, unit: r.unit, words: r.words.map(split) }));
    const board = (window.BOARD_WORDS || []).map(([t, note, ws], i) => ({ id: "b" + i, src: "board", n: i + 1, date: note, title: t, words: ws.map(split) })).reverse();
    return [...mine, ...recent, ...board];
  }
  const byId = id => lessons().find(l => l.id === id);
  const kpi = s => `<div><b>${s.n}</b><small>${plural(s.n, "слово", "слова", "слів")}</small></div><div class="k"><b>${s.k}</b><small>знаю ✓</small></div><div><b>${s.s - s.m}</b><small>вчу зараз</small></div><div><b>${s.m}</b><small>вивчено</small></div><div class="p"><b>${s.n ? Math.round(s.done / s.n * 100) : 0}%</b><small>уроку знаю</small></div>`;
  const stat = l => { const ws = l.words.filter(w => w.en); let k = 0, s = 0, m = 0; ws.forEach(w => { if (known(w.en)) k++; else { const x = A.S.words[wordKey(w.en)]; if (x) { s++; if ((x.box || 0) >= A.MASTER) m++; } } }); return { n: ws.length, k, s, m, done: k + m }; };

  /* ---------- which words need review now ---------- */
  function toReview(max = 14) {
    const seen = new Set(), out = [];
    const ls = lessons();
    ls.forEach((l, li) => l.words.forEach(w => {
      if (!w.en) return; const key = wordKey(w.en); if (seen.has(key) || known(w.en)) return; seen.add(key);
      const x = A.S.words[key]; let score;
      if (x) { if ((x.box || 0) >= A.MASTER) return; const miss = (x.seen || 0) - (x.right || 0); score = 50 + miss * 15 - (x.box || 0) * 6 + (x.due <= today() ? 20 : 0); }
      else score = 40 - li * 1.5 + (w.hl ? 25 : 0);
      out.push({ w, l, x, score, why: x ? ((x.seen || 0) - (x.right || 0) > 0 ? "були помилки" : x.due <= today() ? "час повторити" : "ще вчиш") : w.hl ? "виділено в уроці" : "ще не в повторенні" });
    }));
    return out.sort((a, b) => b.score - a.score).slice(0, max);
  }

  /* ---------- pages ---------- */
  EXTRA.teacher = (host, arg) => {
    if (arg === "new") return addView(host);
    if (arg) { const l = byId(arg); if (l) return lessonView(host, l); }
    const ls = lessons(), all = new Map(); ls.forEach(l => l.words.forEach(w => w.en && all.set(wordKey(w.en), w)));
    const words = [...all.values()], kn = words.filter(w => known(w.en)).length, inRev = words.filter(w => !known(w.en) && A.S.words[wordKey(w.en)]).length;
    const rv = toReview();
    const card = l => { const s = stat(l), pct = s.n ? Math.round(s.done / s.n * 100) : 0; return `<button class="tc-card ${l.src}" data-t="${l.id}"><span class="tc-date">${l.src === "me" ? "🆕 " : ""}${esc(l.date || "")}</span><b>${esc(l.title)}</b>${l.grammar ? `<small class="tc-gr">📘 ${esc(l.grammar)}</small>` : ""}<span class="tc-meta">${s.n} ${plural(s.n, "слово", "слова", "слів")} · знаю ${s.k} · вчу ${s.s - s.m}</span><span class="tc-bar"><i style="width:${pct}%"></i></span></button>`; };
    const mine = ls.filter(l => l.src !== "board"), board = ls.filter(l => l.src === "board");
    host.innerHTML = `<div class="unit-head"><div><span class="badge">з вчителькою Наталією</span><h1 class="page-h" style="margin-top:12px">Уроки з тічером</h1><p class="lead" style="max-width:64ch">Усі наші уроки: теми, граматика і слова. Додай новий урок фото, скріншотом або текстом, і я сама витягну тему, виділені слова й поставлю їх на повторення.</p></div></div>
      <div class="tc-top"><button class="btn accent tc-add" data-go="teacher~new">➕ Додати урок</button>
        <div class="tc-kpi"><div><b>${ls.length}</b><small>уроків і тем</small></div><div><b>${words.length}</b><small>слів і фраз</small></div><div><b>${kn}</b><small>знаю</small></div><div><b>${inRev}</b><small>у повторенні</small></div></div></div>
      ${rv.length ? `<section class="tc-rev"><div class="tc-rev-h"><div><h2>🎯 На повторення зараз</h2><p class="muted">Я переглянула слова з усіх уроків: ось ті, що зараз найважливіше повторити.</p></div><div class="row tc-one" style="gap:6px"><button class="btn accent small" id="tcRevAdd">🔁 Повторити ці слова</button></div></div>
        <div class="tc-chips">${rv.map((r, i) => `<span class="tc-chip ${r.x ? "in" : ""}" title="${esc(r.l.title)}"><b>${esc(r.w.en)}</b>${r.w.uk ? ` <span class="tuk">${esc(r.w.uk)}</span>` : ""}<small>${esc(r.why)}</small><span class="tc-acts"><button data-k="${i}" class="tc-know" title="Я це знаю"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Знаю</span></button><button data-l="${i}" class="tc-learn${r.x ? " on" : ""}" title="Вчити: поставити на повторення">${r.x ? `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Вчу</span>` : `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Вчити</span>`}</button></span></span>`).join("")}</div></section>` : ""}
      <h2 class="sh-h">Останні уроки</h2><div class="tc-grid">${mine.map(card).join("") || `<p class="muted">Поки немає. Натисни «Додати урок».</p>`}</div>
      <h2 class="sh-h">Усі теми з дошки <small class="muted">(${board.length})</small></h2><div class="tc-grid">${board.map(card).join("")}</div>`;
    host.querySelectorAll("[data-t]").forEach(b => b.onclick = () => A.go("teacher~" + b.dataset.t));
    const ra = $("#tcRevAdd"); if (ra) ra.onclick = () => { rv.forEach(r => addWord(r.w.en, r.w.uk, r.l.title, true)); A.go("review"); }; // Lana 12-18: ONE button: words go to «Повторення» and it opens
    host.querySelectorAll(".tc-chip [data-l]").forEach(b => b.onclick = () => { const r = rv[+b.dataset.l]; addWord(r.w.en, r.w.uk, r.l.title, true); toast(`«${r.w.en}»: вчу, вже в «Повторенні»`); EXTRA.teacher(host); }); // Lana 12-18: both marks on every word
    host.querySelectorAll(".tc-chip [data-k]").forEach(b => b.onclick = () => { const r = rv[+b.dataset.k]; setKnown(r.w.en, r.w.uk, true); toast(`«${r.w.en}»: знаю ✓`); EXTRA.teacher(host); });
  };

  function lessonView(host, l) {
    const draw = () => {
      const s = stat(l);
      host.innerHTML = `<button class="back" data-go="teacher">← Уроки з тічером</button>
        <div class="unit-head"><div><span class="badge">${esc(l.date || "")}${l.src === "board" ? " · з дошки" : ""}</span><h1 class="page-h" style="margin-top:12px">${esc(l.title)}</h1>${l.summary ? `<p class="lead" style="max-width:64ch">${esc(l.summary)}</p>` : ""}</div></div>
        ${l.grammar ? `<div class="rulebox" style="margin-bottom:12px"><b>📘 Граматика уроку</b><div>${esc(l.grammar)}</div></div>` : ""}
        ${l.notes ? `<details class="tc-notes"><summary>Нотатки уроку</summary><pre>${esc(l.notes)}</pre></details>` : ""}
        <div class="row" style="gap:6px;margin:8px 0 6px;flex-wrap:wrap">${l.unit ? `<button class="btn accent small" data-go="u-${esc(l.unit)}">📖 Відкрити урок з вправами</button>` : ""}<button class="btn small" id="tlAdd">Додати всі до вивчення</button><button class="btn ghost small" id="tlKnow">Я знаю всі слова</button><button class="btn ghost small" data-tuk-all>👁 Показати переклад</button>${l.src === "me" ? `<button class="btn ghost small" id="tlDel">🗑 Видалити урок</button>` : ""}</div>
        <div class="tc-kpi tl-kpi" id="tlKpi">${kpi(s)}</div>
        <div class="vocab">${l.words.map((w, i) => `<div class="vcard ${known(w.en) ? "known" : ""}"><span class="en">${w.hl ? "⭐ " : ""}${esc(w.en)}</span><span class="acts"><button class="mini" data-say="${i}" aria-label="Вимова">${A.ICON.speak}</button><button class="mini ${A.hasWord(w.en) ? "on" : ""}" data-add="${i}" title="Додати до вивчення">${A.hasWord(w.en) ? A.ICON.check : A.ICON.plus}</button><button class="know-btn ${known(w.en) ? "on" : ""}" data-know="${i}">${known(w.en) ? "✓ Знаю" : "Знаю"}</button></span><button class="uk tuk" type="button">${esc(w.uk)}</button></div>`).join("")}</div>`;
      host.querySelectorAll("[data-say]").forEach(b => b.onclick = () => A.speak(l.words[b.dataset.say].en.split(/[\/—]/)[0]));
      host.querySelectorAll("[data-add]").forEach(b => b.onclick = e => { e.preventDefault(); const w = l.words[b.dataset.add]; addWord(w.en, w.uk, l.title); b.classList.add("on"); b.innerHTML = A.ICON.check; upd(); });
      // Lana 12-16: «Знаю» updates the card in place (no page redraw / jump) and the counters at the top
      const upd = () => { const k = $("#tlKpi"); if (k) k.innerHTML = kpi(stat(l)); };
      host.querySelectorAll("[data-know]").forEach(b => b.onclick = e => { e.preventDefault(); const w = l.words[b.dataset.know]; const on = setKnown(w.en, w.uk, !known(w.en)); b.classList.toggle("on", on); b.textContent = on ? "✓ Знаю" : "Знаю"; b.closest(".vcard").classList.toggle("known", on); upd(); toast(on ? `«${w.en}»: знаю ✓` : "Відмітку знято"); });
      $("#tlAdd").onclick = () => { let n = 0; l.words.forEach(w => { if (!known(w.en) && addWord(w.en, w.uk, l.title, true)) n++; }); toast(n ? `Додано ${n} ${plural(n, "слово", "слова", "слів")}` : "Усі слова вже у списку"); draw(); };
      $("#tlKnow").onclick = () => { l.words.forEach(w => setKnown(w.en, w.uk, true)); toast("Усі слова уроку: знаю ✓"); draw(); };
      const d = $("#tlDel"); if (d) d.onclick = () => { if (!confirm("Видалити цей урок? Слова в повторенні залишаться.")) return; T().list = T().list.filter(x => x.id !== l.id); persist(); A.go("teacher"); };
    };
    draw();
  }

  /* ---------- add a lesson ---------- */
  const shrink = file => new Promise(res => { const img = new Image(), u = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); c.toBlob(b => { URL.revokeObjectURL(u); res(b || file); }, "image/jpeg", .85); }; img.onerror = () => res(file); img.src = u; });
  async function addFiles(files) { for (const f of files) { if (/^image\//.test(f.type)) { const b = await shrink(f); pending.push({ name: f.name, kind: "img", blob: b, url: URL.createObjectURL(b) }); } else if (/^text\/|\.(txt|md|csv)$/i.test(f.name)) pending.push({ name: f.name, kind: "text", text: (await f.text()).slice(0, 12000) }); else toast(`«${f.name}»: зроби фото або скріншот`); } }
  function parseText(t) { // offline: "word - переклад" / "word — переклад" / "word | переклад" / "word: переклад"
    return t.split(/\n+/).map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^(.+?)\s*(?:\||—|–| - |:|=)\s*(.+)$/); return m && /[a-z]/i.test(m[1]) ? { en: m[1].replace(/^[\d.)\-•*\s]+/, "").trim(), uk: m[2].trim() } : /^[a-z][a-z '’\-\/?!.,]*$/i.test(s) ? { en: s, uk: "" } : null; }).filter(Boolean).slice(0, 80);
  }
  function addView(host) {
    const dflt = new Date().toISOString().slice(0, 10);
    host.innerHTML = `<button class="back" data-go="teacher">← Уроки з тічером</button>
      <h1 class="page-h">Додати урок</h1><p class="muted" style="max-width:62ch">Додай скріншоти дошки, фото зошита або встав текст. Я знайду тему, граматику і всі виділені слова й фрази, перекладу їх і одразу поставлю на повторення.</p>
      <div class="tc-form"><label>Дата уроку<input type="date" id="tcDate" value="${dflt}"></label><label>Тема (можна не писати, я визначу сама)<input id="tcTitle" placeholder="Наприклад: Present Perfect, подорожі"></label></div>
      <label class="hw-drop" id="tcDrop"><input type="file" id="tcFile" accept="image/*,.txt,.md,.csv" multiple hidden><span class="hw-big">📎</span><b>Додати скріншоти або фото</b><span class="muted">або перетягни сюди, або встав Ctrl+V</span></label>
      <div class="hw-atts" id="tcAtts"></div>
      <textarea id="tcText" rows="6" placeholder="Або встав текст: слова з дошки, нотатки, речення. Формат «word - переклад» теж підходить."></textarea>
      <div class="row" style="gap:10px;margin-top:10px"><button class="btn accent" id="tcGo">Зберегти і розібрати урок</button><span class="muted" id="tcSt" style="font-size:13px"></span></div>`;
    const atts = $("#tcAtts"), drop = $("#tcDrop");
    const ui = () => { atts.innerHTML = pending.map((p, i) => `<span class="hw-att">${p.kind === "img" ? `<img src="${p.url}" alt="">` : "📄"} ${esc(p.name)} <button data-x="${i}" aria-label="Прибрати">×</button></span>`).join(""); atts.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { pending.splice(+b.dataset.x, 1); ui(); }); };
    $("#tcFile").onchange = async e => { await addFiles([...e.target.files]); ui(); e.target.value = ""; };
    drop.ondragover = e => { e.preventDefault(); drop.classList.add("on"); }; drop.ondragleave = () => drop.classList.remove("on");
    drop.ondrop = async e => { e.preventDefault(); drop.classList.remove("on"); await addFiles([...e.dataTransfer.files]); ui(); };
    $("#tcText").onpaste = async e => { const fs = [...(e.clipboardData && e.clipboardData.files || [])]; if (fs.length) { e.preventDefault(); await addFiles(fs); ui(); } };
    ui();
    $("#tcGo").onclick = async () => {
      const text = $("#tcText").value.trim(), title = $("#tcTitle").value.trim(), dv = $("#tcDate").value;
      if (!text && !pending.length) { toast("Додай скріншот, фото або текст уроку"); return; }
      const st = $("#tcSt"), btn = $("#tcGo"); btn.disabled = true; st.textContent = "Читаю урок…";
      const date = dv ? new Date(dv + "T12:00").toLocaleDateString("uk-UA", { day: "numeric", month: "long", year: "numeric" }) : "";
      const imgs = pending.filter(p => p.kind === "img").map(p => p.blob), files = pending.filter(p => p.kind === "text").map(p => `--- ${p.name} ---\n${p.text}`).join("\n\n");
      let r = null;
      try {
        if (!L.ai) throw { code: "unavailable" };
        if (imgs.length) { const s = await getSample(); const ok = s && s.limits && (await s.limits()).images; if (!ok) throw { code: "noimg" }; }
        r = await L.ai(`Lana (Ukrainian, level about A2) is saving notes from her private English lesson with her teacher Наталія. ${imgs.length ? `${imgs.length} screenshot(s)/photo(s) of the lesson board or notebook are attached.` : ""}
${files ? "Files:\n" + files + "\n" : ""}${text ? "Pasted text / notes:\n" + text + "\n" : ""}${title ? "Lana's title for the lesson: " + title + "\n" : ""}
Read everything. Return JSON only:
{"title": "short lesson topic in Ukrainian with the English topic if any (3-8 words)", "grammar": "the grammar point(s) of the lesson in Ukrainian, one short sentence with an example, or empty", "summary": "1-2 sentences in Ukrainian: what the lesson was about",
 "words": [{"en": "English word or phrase exactly as in the lesson", "uk": "Ukrainian translation", "hl": true if this word/phrase is visually highlighted in the lesson (coloured, underlined, bold, circled, marked by the teacher, or written in a vocabulary list), else false}],
 "review": ["en of the 5-12 words or phrases most worth reviewing: new, tricky, highlighted or useful"],
 "notes": "a clean plain-text transcription of the useful lesson content (rules, example sentences), max 1500 chars"}
Include every vocabulary item and useful phrase (up to 80). No song lyrics.`, { modelTier: "default", images: imgs.length ? imgs : undefined });
      } catch (e) {
        if (e && e.code === "noimg") { st.textContent = "Фото тут поки не читаються. Встав текст уроку."; btn.disabled = false; return; }
        if (!text) { st.textContent = e && e.code === "unavailable" ? "AI тут недоступний. Встав слова текстом (word - переклад)." : "Не вдалося прочитати. Спробуй ще раз або встав текст."; btn.disabled = false; return; }
        r = null;
      }
      const words = r && Array.isArray(r.words) ? r.words.filter(w => w && w.en).map(w => ({ en: String(w.en).trim().slice(0, 80), uk: String(w.uk || "").trim().slice(0, 80), hl: !!w.hl })) : parseText(text).map(w => Object.assign(w, { hl: true }));
      const review = new Set((r && r.review || []).map(x => wordKey(String(x))));
      words.forEach(w => { if (review.has(wordKey(w.en))) w.rv = 1; });
      const l = { id: uid(), date, title: title || (r && r.title) || "Урок " + date, grammar: r && r.grammar || "", summary: r && r.summary || "", notes: (r && r.notes) || (r ? "" : text.slice(0, 3000)), words, added: today() };
      T().list.unshift(l); T().list = T().list.slice(0, 200);
      let n = 0; words.forEach(w => { if ((w.hl || w.rv) && !known(w.en) && addWord(w.en, w.uk, l.title, true)) n++; });
      pending = []; persist(); A.refreshChrome && A.refreshChrome();
      toast(`Урок збережено: ${words.length} ${plural(words.length, "слово", "слова", "слів")}, на повторення +${n}`);
      A.go("teacher~" + l.id);
    };
  }

  A.TEACHER = { lessons, toReview };
  const css = document.createElement("style");
  css.textContent = `
  .tc-top { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 4px 0 16px; }
  .tc-add { padding: 14px 22px; font-size: 15px; }
  .tl-kpi { margin: 6px 0 12px; } .tl-kpi .k b { color: #6ee7b7; } .tl-kpi .p b { color: #fde68a; }
  .tc-kpi { display: flex; gap: 8px; flex-wrap: wrap; } .tc-kpi div { padding: 8px 14px; border-radius: 14px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); } .tc-kpi b { display: block; font-size: 20px; font-weight: 500; } .tc-kpi small { font-size: 11.5px; opacity: .7; }
  .tc-rev { padding: 16px 18px; border-radius: 22px; background: linear-gradient(135deg, rgba(250,204,21,.1), rgba(244,114,182,.08)); border: 1px solid rgba(250,204,21,.35); margin-bottom: 16px; }
  .tc-rev-h { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; align-items: flex-start; } .tc-rev h2 { margin: 0 0 4px; font-size: 18px; } .tc-rev p { margin: 0 0 10px; font-size: 13px; }
  .tc-chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .tc-chip { display: inline-flex; align-items: baseline; gap: 6px; padding: 6px 6px 6px 12px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); font-size: 13px; } .tc-chip.in { border-color: rgba(94,234,212,.5); }
  .tc-chip .tc-acts { display: inline-flex; gap: 6px; opacity: 1 !important; margin-left: 6px; } .tc-chip .tc-acts button { width: auto !important; height: 26px !important; border-radius: 13px !important; padding: 0 10px; font-size: 12px; white-space: nowrap; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; } .tc-chip .tc-know { background: rgba(52,211,153,.14); border: 1px solid rgba(52,211,153,.45); color: #6ee7b7; } .tc-chip .tc-learn { background: rgba(167,139,250,.16); border: 1px solid rgba(167,139,250,.5); color: #c4b5fd; } .tc-chip .tc-learn.on { background: rgba(167,139,250,.42); color: #fff; }
  .tc-chip span { opacity: .75; } .tc-chip small { font-size: 10.5px; color: #fde68a; } .tc-chip button { width: 22px; height: 22px; border-radius: 50%; border: 1px solid rgba(52,211,153,.5); background: transparent; color: #6ee7b7; cursor: pointer; font-size: 11px; padding: 0; }
  .tc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 8px; margin-bottom: 18px; }
  .tc-card { display: flex; flex-direction: column; gap: 4px; align-items: flex-start; padding: 14px 16px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .tc-card:hover { border-color: #fb923c; } .tc-card.me { border-color: rgba(251,146,60,.55); background: rgba(251,146,60,.08); } .tc-card b { font-size: 15px; line-height: 1.3; }
  .tc-date { font-size: 11.5px; color: #fdba74; } .tc-gr { font-size: 12px; opacity: .8; } .tc-meta { font-size: 12px; opacity: .65; }
  .tc-bar { align-self: stretch; height: 4px; border-radius: 2px; background: rgba(255,255,255,.1); margin-top: 4px; overflow: hidden; } .tc-bar i { display: block; height: 100%; background: linear-gradient(90deg,#facc15,#34d399); }
  .tc-form { display: grid; grid-template-columns: 180px 1fr; gap: 10px; margin: 10px 0; } .tc-form label { display: flex; flex-direction: column; gap: 4px; font-size: 12.5px; opacity: .9; }
  .tc-form input, #tcText { padding: 10px 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); color: inherit; font: inherit; font-size: 16px; } #tcText { width: 100%; box-sizing: border-box; margin-top: 8px; resize: vertical; }
  .tc-notes { margin-bottom: 10px; } .tc-notes pre { white-space: pre-wrap; font: inherit; font-size: 14px; line-height: 1.55; opacity: .9; }
  .home-tc { margin: 0; width: 100%; max-width: 430px; animation: none; } .home-tc .pb-ico { background: linear-gradient(135deg,#fb923c,#f472b6); font-size: 20px; }
  @media (max-width: 640px) { .tc-form { grid-template-columns: 1fr; } .tc-add { width: 100%; } }`;
  document.head.appendChild(css);
})();
