/* library.js — «Бібліотека»: real public-domain books in the original (LIB_BOOKS manifest from books.js, chapter texts
   in books/<id>.js, loaded only when you open that book), i+1 shelf,
   hard words above your level highlighted, «Мій зошит слів» (#notebook) and auto-review:
   every word you tap in a book or a scene goes into the notebook and into spaced review.
   State: S.lib = { b: { id: { ch: {n: score}, at: n } }, nb: { key: {en, uk, lvl, ctx, src, d} }, hl: bool } */
(() => {
  const A = window.APP; if (!A) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const BOOKS = window.LIB_BOOKS || [], LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f43f5e", B2: "#ec4899", C1: "#a855f7", C2: "#3b82f6" };
  const LI = L => LV.indexOf(L);
  const myLv = () => { try { return (A.gLevel && A.gLevel()) || JSON.parse(localStorage.getItem("lana-glevel") || '"A1"') || "A1"; } catch (e) { return "A1"; } };
  const nextLv = L => LV[Math.min(5, LI(L) + 1)];
  const st = () => { const S = A.S; S.lib = S.lib || {}; const l = S.lib; l.b = l.b || {}; l.nb = l.nb || {}; if (l.hl == null) l.hl = true; return l; };
  const bs = id => { const l = st(); l.b[id] = l.b[id] || { ch: {}, at: 0 }; return l.b[id]; };

  /* ---------- word levels from the 10 000-word bank ---------- */
  const WL = {}, WU = {};
  (window.TOPIC_BANK || []).forEach(t => LV.forEach(L => String((t[3] || {})[L] || "").split(";").forEach(p => { const i = p.indexOf("|"); if (i < 0) return; const k = p.slice(0, i).trim().toLowerCase(); if (k && !WL[k]) { WL[k] = L; WU[k] = p.slice(i + 1).trim(); } })));
  const IRR = {}; (window.IRREGULAR || []).forEach(([, , vs]) => (vs || []).forEach(v => { if (!Array.isArray(v)) return; const b = String(v[0]).toLowerCase(); [v[1], v[2]].forEach(f => String(f || "").toLowerCase().split(/[\/,\s]+/).forEach(x => { if (x && !IRR[x]) IRR[x] = b; })); }));
  function lemmas(w) {
    const o = [w]; if (IRR[w]) o.push(IRR[w]);
    if (w.endsWith("'s") || w.endsWith("’s")) o.push(w.slice(0, -2));
    if (w.endsWith("ies")) o.push(w.slice(0, -3) + "y"); if (w.endsWith("es")) o.push(w.slice(0, -2)); if (w.endsWith("s")) o.push(w.slice(0, -1));
    if (w.endsWith("ied")) o.push(w.slice(0, -3) + "y"); if (w.endsWith("ed")) { o.push(w.slice(0, -2), w.slice(0, -1)); if (/(.)\1ed$/.test(w)) o.push(w.slice(0, -3)); }
    if (w.endsWith("ing")) { const b = w.slice(0, -3); o.push(b, b + "e"); if (/(.)\1$/.test(b)) o.push(b.slice(0, -1)); }
    if (w.endsWith("er")) o.push(w.slice(0, -2), w.slice(0, -1)); if (w.endsWith("est")) o.push(w.slice(0, -3), w.slice(0, -2)); if (w.endsWith("ly")) o.push(w.slice(0, -2));
    return o;
  }
  const info = word => { const w = String(word).toLowerCase().replace(/[’]/g, "'"); for (const l of lemmas(w)) if (WL[l]) return { base: l, lvl: WL[l], uk: WU[l] }; return null; };
  const ukOf = en => { const f = A.lookup && A.lookup(en); return (f && f.uk) || (info(en) || {}).uk || ""; };

  /* ---------- notebook + auto-review ---------- */
  const STOP = new Set("the a an and or but is are was were be been am i you he she it we they me him her us them my your his its our their this that these those to of in on at for with from by as not no do does did have has had will would can could shall should may might must so if then than there here what who when where why how all any some very just also too up down out off over into about".split(" "));
  function note(en, ctx, src) {
    en = String(en).trim().replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, ""); const k = en.toLowerCase(); if (!en || en.length < 3 || STOP.has(k)) return false;
    const l = st(), f = info(en), key = f ? f.base : k;
    if (l.nb[key]) { l.nb[key].n = (l.nb[key].n || 1) + 1; if (ctx && !l.nb[key].ctx) l.nb[key].ctx = ctx; A.persist(); return false; }
    const uk = ukOf(en);
    l.nb[key] = { en: f ? f.base : en, uk, lvl: f ? f.lvl : "", ctx: ctx || "", src: src || "", d: A.today(), n: 1 };
    try { A.addWord(f ? f.base : en, uk, ctx || "", "auto"); } catch (e) {}
    A.persist(); return true;
  }
  // Every tap on a word inside a book, a library chapter, a reading text or a scene: into the notebook and review.
  document.addEventListener("click", e => {
    const w = e.target.closest && e.target.closest(".w"); if (!w || e.detail > 1) return;
    const box = w.closest(".lb-read, .sc-wrap, .bk, .rd-text, .rd-peekbox"); if (!box) return;
    let src = "";
    if (box.classList.contains("lb-read")) src = box.dataset.src || "📚 Бібліотека";
    else if (box.classList.contains("sc-wrap")) { const t = box.querySelector("h1, h2, .sc-title"); src = "🎬 Сцена" + (t ? ": " + t.textContent.trim().slice(0, 40) : ""); }
    else { const h = document.querySelector(".rd-head b"); src = "📖 " + (h ? h.textContent.trim().slice(0, 44) : "Тексти"); }
    const se = w.closest(".sent"); if (note(w.textContent, se ? se.dataset.s || "" : "", src)) { w.classList.add("saved", "lb-new"); toastSoft("✍️ У зошит і на повторення: " + w.textContent); }
  }, true);
  let tsT; function toastSoft(t) { let el = $("#lbToast"); if (!el) { el = document.createElement("div"); el.id = "lbToast"; document.body.appendChild(el); } el.textContent = t; el.classList.add("on"); clearTimeout(tsT); tsT = setTimeout(() => el.classList.remove("on"), 1800); }

  /* ---------- text helpers ---------- */
  const sents = s => String(s).match(/[^.!?]+[.!?]+["”’]?|\S[^.!?]*$/g) || [s];
  const wc = t => String(t).split(/\s+/).length;
  const cw = c => c.w || wc(c.text || "");
  const bookWords = b => b.ch.reduce((a, c) => a + cw(c), 0);
  /* book texts live in books/<id>.js (window.LIB_TEXT[id] = [chapter texts]) and load on first open */
  const TX = {};
  function loadText(b) {
    if (b.ch.every(c => c.text != null)) return Promise.resolve(b);
    return TX[b.id] = TX[b.id] || new Promise((res, rej) => { const s = document.createElement("script"); s.src = "books/" + b.id + ".js";
      s.onload = () => { const T = (window.LIB_TEXT || {})[b.id]; if (!T) { TX[b.id] = null; return rej(); } b.ch.forEach((c, i) => { c.text = T[i] || ""; }); res(b); };
      s.onerror = () => { TX[b.id] = null; rej(); }; document.body.appendChild(s); });
  }
  const HC = new Map(); // hard-word cache: chapter text + level
  const hardC = (b, i, L) => { const k = b.id + "|" + i + "|" + L; if (!HC.has(k)) HC.set(k, hardOf(b.ch[i].text, L)); return HC.get(k); };
  function hardOf(text, L) { const seen = new Map(); (String(text).match(/[A-Za-z][A-Za-z'’]*/g) || []).forEach(x => { const f = info(x); if (f && LI(f.lvl) > LI(L) && !STOP.has(f.base) && !seen.has(f.base)) seen.set(f.base, f); }); return [...seen.values()]; }
  function mark(root) {
    const L = myLv(), on = st().hl;
    root.classList.toggle("lb-hlon", on);
    root.querySelectorAll(".w").forEach(el => { const f = info(el.textContent); el.classList.remove("lb-hard"); el.style.removeProperty("--hc"); if (f && LI(f.lvl) > LI(L)) { el.classList.add("lb-hard"); el.style.setProperty("--hc", LCOL[f.lvl]); el.dataset.lv = f.lvl; } });
  }
  function paginate(text, lim) {
    const out = []; let cur = [], n = 0;
    String(text).split(/\n+/).forEach(par => { let p = []; sents(par).forEach(x => { const c = wc(x); if (n + c > lim && n > lim * .35) { if (p.length) cur.push(p.join(" ")); out.push(cur); cur = []; p = []; n = 0; } p.push(x.trim()); n += c; }); if (p.length) cur.push(p.join(" ")); });
    if (cur.length) out.push(cur); return out;
  }
  const paraHTML = (p, dc) => `<p${dc ? ' class="lb-dc"' : ""}>${sents(p).map(x => `<span class="sent" data-s="${esc(x.trim())}">${A.tokenize(x)}</span>`).join("")}</p>`;
  const shuffleQ = q => { const o = q[1].map((t, i) => ({ t, ok: i === q[2] })); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  let saying = 0;
  function voice(text, slow, btn) { const my = ++saying; document.querySelectorAll(".lb-say.on").forEach(b => b.classList.remove("on")); if (btn) btn.classList.add("on"); const end = () => { if (my === saying && btn) btn.classList.remove("on"); };
    const v = A.MASCOT ? A.MASCOT.voice() : ["buttery", 1]; const p = slow && A.L && A.L.sayOne ? A.L.sayOne(text, v[0], .75) : A.speak(text, false); Promise.resolve(p).then(end, end); }

  /* ---------- covers (designed in CSS, no pictures needed) ---------- */
  const STYLE = { fairy: "Казка", fable: "Байки", classic: "Класика", adventure: "Пригоди", detective: "Детектив", cyber: "Кібер-детектив", gothic: "Готичний роман", jungle: "Пригоди", mystery: "Містика", mine: "Моя книжка" };
  const cover = (b, big) => b.imgUrl ? `<div class="lb-cv has-img ${big ? "big" : ""}" style="--lc:${LCOL[b.lvl]}"><img src="${b.imgUrl}" alt=""><span class="lb-cv-lv">${b.lvl}</span></div>` : `<div class="lb-cv st-${b.style} ${big ? "big" : ""}" style="--lc:${LCOL[b.lvl]}"><span class="lb-orn"></span><span class="lb-cv-lv">${b.lvl}</span><i class="lb-cv-emo">${b.emo}</i><b class="lb-cv-t">${esc(b.title)}</b><small class="lb-cv-by">${esc(b.by.split("·")[0].trim())}</small><span class="lb-cv-st">${STYLE[b.style] || ""}</span>${b.pg || b.free ? `<span class="lb-cv-og">оригінал</span>` : ""}</div>`;
  const prog = b => { const s = bs(b.id), d = Object.keys(s.ch).length; return { d, n: b.ch.length, done: d >= b.ch.length }; };
  const fit = b => { const L = myLv(); return b.lvl === L ? "mine" : b.lvl === nextLv(L) ? "plus" : LI(b.lvl) < LI(L) ? "easy" : "hard"; };
  const FIT = { mine: "Твій рівень", plus: "✨ i+1 · рекомендуємо", easy: "Легше за твій рівень", hard: "Складніше, для виклику" };

  /* ---------- shelf ---------- */
  function shelf(host, f) {
    const L = myLv(), N = nextLv(L); f = f || "for";
    const list = f === "for" ? BOOKS.filter(b => b.lvl === L || b.lvl === N).sort((a, b) => (a.lvl === N) - (b.lvl === N)) : f === "all" ? BOOKS : BOOKS.filter(b => b.lvl === f);
    const nb = Object.keys(st().nb).length;
    host.innerHTML = `<div class="lb-wrap"><span class="eyebrow">Бібліотека · ${BOOKS.length} справжніх книжок</span><h1 class="h1">Справжні книжки</h1>
      <p class="lb-lead">Цілі книжки з обкладинкою, змістом і розділами, а в «📥 Мої книжки» можна відкрити свою книжку з файлу. Читай на своєму рівні або на крок вище (<b>i+1</b>): суть зрозуміла, а нові слова підсвічені кольором їхнього рівня. Торкнись слова, і воно саме потрапить у <button class="lb-link" data-go="notebook">✍️ Мій зошит слів</button> і на повторення.</p>
      <div class="lb-tabs"><button data-f="for" aria-pressed="${f === "for"}">✨ Для тебе: ${L} + ${N}</button>${LV.map(x => `<button data-f="${x}" style="--lc:${LCOL[x]}" class="lv" aria-pressed="${f === x}">${x} <small>${BOOKS.filter(b => b.lvl === x).length}</small></button>`).join("")}<button data-f="all" aria-pressed="${f === "all"}">Усі</button></div>
      <div class="lb-shelf">${list.map(b => { const p = prog(b); return `<button class="lb-card" data-id="${b.id}">${cover(b)}<span class="lb-ci"><b>${esc(b.title)}</b><small>${b.ch.length} розділів · ${bookWords(b).toLocaleString("uk-UA")} слів</small><em class="fit-${fit(b)}">${FIT[fit(b)]}</em><span class="lb-pbar"><i style="width:${p.d / p.n * 100}%"></i></span><small>${p.done ? "✓ Прочитано" : p.d ? `Розділ ${p.d + 1} з ${p.n}` : "Ще не почато"}</small></span></button>`; }).join("") || `<p class="muted">На цьому рівні книжок ще немає. Скоро будуть.</p>`}</div>
      <div class="lb-more"><button class="btn ghost" data-go="notebook">✍️ Мій зошит слів · ${nb}</button><button class="btn ghost" data-go="reading~stories">🧚 Ще історії й казки з завданнями</button></div></div>`;
    host.onclick = e => { const t = e.target.closest("[data-f]"); if (t) return shelf(host, t.dataset.f); const c = e.target.closest(".lb-card"); if (c) A.go("library~" + c.dataset.id); };
  }

  /* ---------- book: cover + contents ---------- */
  function bookPage(host, b) {
    const L = myLv(), s = bs(b.id), p = prog(b), first = b.ch.findIndex((_, i) => s.ch[i] == null);
    const hc = b.ch.map((_, i) => hardC(b, i, L)), hard = new Set(hc.flat().map(f => f.base));
    host.innerHTML = `<div class="lb-wrap"><button class="lb-back" data-go="library">‹ Уся бібліотека</button>
      <div class="lb-book">${cover(b, true)}<div class="lb-bi"><span class="lb-lvb" style="--lc:${LCOL[b.lvl]}">${b.lvl}</span> <em class="fit-${fit(b)}">${FIT[fit(b)]}</em><h2>${esc(b.title)}</h2><p class="muted">${esc(b.by)}</p><p>${esc(b.uk)}</p>
        ${b.mine ? `<p class="lb-src">📥 Твій файл «${esc(b.file || "")}». Зберігається тільки на цьому пристрої.</p>` : b.src ? `<p class="lb-src">📜 ${esc(b.src)}</p>` : !b.pg ? "" : `<p class="lb-src">📜 Оригінальний текст${b.year ? ` (${b.year})` : ""}, без змін. Суспільне надбання, джерело: Project Gutenberg${b.pg ? ` №${b.pg}` : ""}.</p>`}
        <p class="lb-stat">${b.ch.length} розділів · ${bookWords(b).toLocaleString("uk-UA")} слів · ~${Math.round(bookWords(b) / 120)} хв · нових для тебе слів: <b>${hard.size}</b></p>
        <button class="btn accent" data-go="library~${b.id}~${first < 0 ? 0 : first}">${p.done ? "Прочитати знову" : p.d ? `Продовжити: розділ ${first + 1}` : "📖 Почати читати"}</button>${b.free || b.pg ? `<button class="btn ghost lb-dl" data-dl="${b.id}">⬇️ Скачати книжку</button>` : ""}</div></div>
      <h3 class="lb-h">Зміст</h3><ol class="lb-toc">${b.ch.map((c, i) => `<li><button data-go="library~${b.id}~${i}" class="${s.ch[i] != null ? "ok" : ""}"><span class="n">${i + 1}</span><b>${esc(c.t)}</b><small>${cw(c)} слів · нових ${hc[i].length}</small><em>${s.ch[i] != null ? "✓" : "›"}</em></button></li>`).join("")}</ol></div>`;
    host.onclick = e => { if (!e.target.closest("[data-dl]")) return; // free books only: the whole original text as a .txt file
      const txt = `${b.title}\n${b.by}${b.year ? ", " + b.year : ""}\n\n` + b.ch.map(c => `${c.t}\n\n${String(c.text).replace(/\n/g, "\n\n")}`).join("\n\n\n") + "\n";
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain;charset=utf-8" })); a.download = b.title.replace(/[^\w\s-]+/g, "").trim().replace(/\s+/g, "_") + ".txt";
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); };
  }

  /* ---------- chapter reader ---------- */
  function chapter(host, b, n) {
    const c = b.ch[n]; if (!c) return bookPage(host, b);
    const s = bs(b.id); s.at = n; A.persist();
    const wide = () => host.clientWidth > 820, lim = () => wide() ? 150 : 95;
    let P = paginate(c.text, lim()), at = 0, phase = "read";
    host.innerHTML = `<div class="lb-wrap lb-rwrap"><div class="lb-rhead"><button class="lb-back" data-go="library~${b.id}">‹ ${esc(b.title)}</button><span class="lb-lvb" style="--lc:${LCOL[b.lvl]}">${b.lvl}</span><b>Розділ ${n + 1}. ${esc(c.t)}</b></div>
      <div class="lb-tools"><button class="lb-say" data-a="page">🔊 Сторінка</button><button class="lb-say" data-a="slow">🐢 Повільно</button><button class="lb-tg ${st().hl ? "on" : ""}" data-a="hl">✨ Нові слова</button><span class="lb-legend">${LV.filter(x => LI(x) > LI(myLv())).map(x => `<i style="--hc:${LCOL[x]}">${x}</i>`).join("")}</span></div>
      <div class="lb-read" data-src="📚 ${esc(b.title)} · розд. ${n + 1}"><div class="lb-stage"></div></div>
      <div class="lb-nav"><button class="lb-b" data-a="prev" aria-label="Назад">‹</button><div class="lb-mid"><span class="lb-num"></span><div class="lb-bar"><i></i></div></div><button class="lb-b" data-a="next" aria-label="Далі">›</button></div>
      <p class="lb-hint">Торкнись слова: переклад, а слово само піде в «Мій зошит слів» і на повторення. Підсвічені слова вищі за твій рівень ${myLv()}.</p><div class="lb-end"></div></div>`;
    const stage = $(".lb-stage", host), read = $(".lb-read", host);
    const draw = dir => {
      const sp = wide() ? 2 : 1; if (sp === 2) at -= at % 2; at = Math.max(0, Math.min(at, P.length - 1));
      stage.className = "lb-stage" + (sp === 2 ? " spread" : "") + (dir ? " turn-" + dir : "");
      stage.innerHTML = P.slice(at, at + sp).map((pg, k) => `<div class="lb-pg st-${b.style}">${at + k === 0 ? `<div class="lb-cht"><small>Chapter ${n + 1}</small><h3>${esc(c.t)}</h3></div>` : ""}${pg.map((p, j) => paraHTML(p, at + k === 0 && j === 0)).join("")}<span class="lb-pn">${at + k + 1}</span></div>`).join("") + (sp === 2 && at + 1 >= P.length ? `<div class="lb-pg lb-blank st-${b.style}"><span>${b.emo}</span></div>` : "");
      mark(read);
      const last = at + sp >= P.length;
      $(".lb-num", host).textContent = `Сторінка ${at + 1}${sp === 2 && at + 1 < P.length ? "–" + (at + 2) : ""} з ${P.length}`;
      $(".lb-bar i", host).style.width = Math.round(Math.min(1, (at + sp) / P.length) * 100) + "%";
      $('[data-a="prev"]', host).disabled = at === 0; const nx = $('[data-a="next"]', host); nx.textContent = last ? "✓" : "›"; nx.classList.toggle("end", last);
    };
    const go = d => { const sp = wide() ? 2 : 1; if (d > 0 && at + sp >= P.length) return end(); at += d * sp; saying++; draw(d > 0 ? "next" : "prev"); };
    function end() {
      if (phase !== "read") return; phase = "end";
      const hard = hardC(b, n, myLv()), o = c.q ? shuffleQ(c.q) : null;
      const box = $(".lb-end", host);
      box.innerHTML = `<div class="lb-endc"><h3>🎉 Розділ ${n + 1} прочитано</h3>
        ${hard.length ? `<div class="lb-hw"><div class="lb-hwh"><b>✍️ Нові слова розділу · ${hard.length}</b><button class="btn small accent" data-a="all">＋ Усі в зошит</button></div><div class="lb-hwl">${hard.map(f => `<button class="lb-hwi ${st().nb[f.base] ? "in" : ""}" data-w="${esc(f.base)}" style="--hc:${LCOL[f.lvl]}"><span>${esc(f.base)}</span><small class="tuk">${esc(f.uk)}</small><i>${f.lvl}</i></button>`).join("")}</div></div>` : `<p>У цьому розділі для тебе немає слів вищого рівня. Спробуй книжку на крок складнішу.</p>`}
        ${o ? `<div class="lb-q"><span class="lb-qk">🤔 Чи зрозуміла ти розділ?</span><div class="lb-qq sent" data-s="${esc(c.q[0])}">${A.tokenize(c.q[0])}</div><div class="lb-opts">${o.map((x, j) => `<button class="lb-opt" data-j="${j}">${esc(x.t)}</button>`).join("")}</div><div class="lb-qr"></div></div>`
          : `<div class="lb-q"><span class="lb-qk">📖 Цю частину розділу дочитано. Питання буде в кінці розділу.</span><div class="lb-row"><button class="btn accent" data-a="part">✓ Позначити прочитаною</button></div><div class="lb-qr"></div></div>`}</div>`;
      box.scrollIntoView && box.scrollIntoView({ block: "start", behavior: "smooth" });
      const addW = f => { const ctx = sents(c.text).find(x => new RegExp("\\b" + f.base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(x)) || ""; note(f.base, ctx.trim(), `📚 ${b.title} · розд. ${n + 1}`); };
      box.onclick = e => {
        const w = e.target.closest(".lb-hwi"); if (w) { const f = hard.find(x => x.base === w.dataset.w); if (f) { addW(f); w.classList.add("in"); A.speak(f.base, false); } return; }
        if (e.target.closest('[data-a="all"]')) { hard.forEach(addW); box.querySelectorAll(".lb-hwi").forEach(x => x.classList.add("in")); toastSoft(`✍️ ${hard.length} слів у зошиті й на повторенні`); return; }
        const op = e.target.closest(".lb-opt") || e.target.closest('[data-a="part"]'); if (op && !box.dataset.lock) { box.dataset.lock = 1; const j = +op.dataset.j, ok = o ? o[j].ok : true;
          if (o) box.querySelectorAll(".lb-opt").forEach((x, k) => { if (o[k].ok) x.classList.add("ok"); else if (k === j) x.classList.add("no"); }); else op.disabled = true;
          const was = s.ch[n] != null; s.ch[n] = Math.max(s.ch[n] || 0, ok ? 1 : 0); const doneBook = Object.keys(s.ch).length >= b.ch.length && !s.fin;
          const coins = (was ? 0 : 3) + (ok ? 1 : 0) + (doneBook ? 15 : 0); if (doneBook) s.fin = A.today();
          try { if (coins && A.GAME && A.GAME.addCoins) A.GAME.addCoins(coins); } catch (er) {}
          try { A.ANALYSIS && A.ANALYSIS.skill("read", ok ? 1 : 0, 1); } catch (er) {}
          A.bump && A.bump("read"); A.persist(); A.refreshChrome && A.refreshChrome();
          const nx = b.ch[n + 1];
          $(".lb-qr", box).innerHTML = `<p class="${ok ? "ok" : "no"}">${!o ? "Частину прочитано ✓" : ok ? "Правильно ✓" : "Не зовсім. Правильна відповідь підсвічена."}${coins ? ` +${coins} 🪙` : ""}</p>${doneBook ? `<p class="lb-fin">📕 Книжку прочитано повністю! Так тримати.</p>` : ""}
            <div class="lb-row">${nx ? `<button class="btn accent" data-go="library~${b.id}~${n + 1}">Розділ ${n + 2}: ${esc(nx.t)} →</button>` : `<button class="btn accent" data-go="library">📚 Обрати нову книжку</button>`}<button class="btn ghost" data-go="notebook">✍️ Мій зошит</button><button class="btn ghost" data-go="library~${b.id}">Зміст</button></div>`;
        }
      };
    }
    host.onclick = e => {
      const a = e.target.closest("[data-a]"); if (!a || a.closest(".lb-end")) return; const k = a.dataset.a;
      if (k === "prev") go(-1); else if (k === "next") go(1);
      else if (k === "page" || k === "slow") voice([...stage.querySelectorAll(".lb-pg p")].map(x => x.textContent).join(" "), k === "slow", a);
      else if (k === "hl") { st().hl = !st().hl; A.persist(); a.classList.toggle("on", st().hl); mark(read); }
    };
    let x0 = null; stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true });
    host.tabIndex = -1; host.onkeydown = e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    let rw = wide(); const onR = () => { if (!host.isConnected) return removeEventListener("resize", onR); if (wide() !== rw) { rw = wide(); P = paginate(c.text, lim()); draw(); } }; addEventListener("resize", onR);
    draw();
  }

  /* ---------- notebook page ---------- */
  function notebook(host, f) {
    const l = st(), all = Object.entries(l.nb).map(([k, v]) => Object.assign({ k }, v)).sort((a, b) => (b.d || "").localeCompare(a.d || "") || (b.n || 0) - (a.n || 0));
    const srcK = x => (x.src || "").startsWith("🎬") ? "scene" : (x.src || "").startsWith("📚") ? "book" : "text";
    const list = f && f !== "all" ? all.filter(x => srcK(x) === f) : all;
    const due = (A.dueWords ? A.dueWords().length : 0);
    host.innerHTML = `<div class="lb-wrap"><span class="eyebrow">Слова з книжок, сцен і текстів</span><h1 class="h1">✍️ Мій зошит слів</h1>
      <p class="lb-lead">Сюди саме записується кожне слово, яке ти торкаєшся в книжці, сцені чи тексті, разом з реченням, де воно було. Усі ці слова вже стоять на повторенні: 8 зустрічей (сьогодні, через 1, 3, 5, 7, 14, 21 і 30 днів), потім раз на місяць.</p>
      <div class="lb-nbtop"><div><span class="num">${all.length}</span><small>слів у зошиті</small></div><button class="btn accent" data-go="review">🔁 Повторити зараз${due ? ` · ${due}` : ""}</button><button class="btn ghost" data-go="library">📚 Бібліотека</button></div>
      <div class="lb-tabs">${[["all", "Усі", all.length], ["book", "📚 Книжки", all.filter(x => srcK(x) === "book").length], ["scene", "🎬 Сцени", all.filter(x => srcK(x) === "scene").length], ["text", "📖 Тексти", all.filter(x => srcK(x) === "text").length]].map(([k, t, n]) => `<button data-f="${k}" aria-pressed="${(f || "all") === k}">${t} <small>${n}</small></button>`).join("")}</div>
      ${list.length ? `<div class="lb-nb">${list.map(x => { const uk = x.uk || ukOf(x.en); const re = new RegExp("\\b(" + x.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*)", "i"); const ctx = x.ctx ? esc(x.ctx.length > 170 ? x.ctx.slice(0, 170) + "…" : x.ctx).replace(re, "<mark>$1</mark>") : ""; return `<div class="lb-nbi" style="--hc:${LCOL[x.lvl] || "#94a3b8"}"><div class="lb-nbw"><button class="lb-nbs" data-say="${esc(x.en)}">🔊</button><b>${esc(x.en)}</b>${x.lvl ? `<i>${x.lvl}</i>` : ""}<span class="tuk">${esc(uk || "переклад у картці слова")}</span><button class="lb-nbx" data-del="${esc(x.k)}" aria-label="Прибрати із зошита">×</button></div>${ctx ? `<div class="lb-nbc">${ctx}</div>` : ""}<small>${esc(x.src || "")} · ${esc(x.d || "")}${x.n > 1 ? ` · торкалась ${x.n} рази` : ""}</small></div>`; }).join("")}</div>`
        : `<div class="lb-empty"><b>Зошит поки порожній</b><p>Відкрий книжку в Бібліотеці або сцену й торкнись незнайомого слова. Воно з'явиться тут.</p><button class="btn accent" data-go="library">📚 Відкрити бібліотеку</button></div>`}</div>`;
    host.onclick = e => { const t = e.target.closest("[data-f]"); if (t) return notebook(host, t.dataset.f); const s = e.target.closest("[data-say]"); if (s) A.speak(s.dataset.say, false);
      const d = e.target.closest("[data-del]"); if (d) { delete l.nb[d.dataset.del]; A.persist(); notebook(host, f); } };
  }

  EXTRA.library = (host, arg) => { saying++; const [id, ch] = String(arg || "").split("~"), b = BOOKS.find(x => x.id === id);
    if (!b) return shelf(host, LV.includes(id) || id === "all" ? id : "for");
    const draw = () => (ch != null && ch !== "") ? chapter(host, b, +ch) : bookPage(host, b);
    if (b.ch.every(c => c.text != null)) return draw();
    host.innerHTML = `<div class="ld-wait" role="status"><i></i><span>Відкриваю книжку «${esc(b.title)}»…</span></div>`; const my = location.hash;
    loadText(b).then(() => { if (host.isConnected && location.hash === my) draw(); }, () => { if (host.isConnected) host.innerHTML = `<div class="lb-wrap"><button class="lb-back" data-go="library">‹ Уся бібліотека</button><div class="lb-empty"><b>Не вдалося відкрити книжку</b><p>Перевір інтернет і спробуй ще раз.</p><button class="btn accent" data-go="library~${b.id}">Спробувати ще раз</button></div></div>`; }); };
  EXTRA.notebook = (host, arg) => notebook(host, arg);
  A.LIB = { books: BOOKS, info, note, hardOf, loadText };

  /* menus: Практика → Бібліотека (after Сцени), Слова → Мій зошит */
  try { const P = A.HUBS && A.HUBS.practice; if (P && !P.some(x => x[0] === "library")) { const i = P.findIndex(x => x[0] === "scenes"); P.splice(i + 1, 0, ["library", "📚 Бібліотека"]); }
    const V = A.HUBS && A.HUBS.vocab; if (V && !V.some(x => x[0] === "notebook")) V.splice(1, 0, ["notebook", "✍️ Мій зошит"]); } catch (e) {}

  /* Help center (Lana's rule): news + answers */
  try { const HP = A.HELP; if (HP && !HP.news.some(n => /Бібліотека/.test(n[1]))) {
      const line = ["12 грудня", "📚 Нова «Бібліотека» справжніх книжок: 6 книжок з обкладинкою, змістом і розділами (Аліса в Країні чудес, Чарівник країни Оз, Пітер Пен, Шерлок Голмс, наша «The Ghost in the Stylesheet» про веброзробницю, Портрет Доріана Грея). Полиця «Для тебе» показує твій рівень і крок вище (i+1). Нові слова підсвічені кольором рівня. Кожне слово, якого торкаєшся в книжці, сцені чи тексті, само йде в «✍️ Мій зошит слів» і на повторення."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const pr = HP.sections.find(x => x[0] === "practice") || HP.sections.find(x => x[0] !== "news");
      if (pr) pr[3].unshift(["Що таке «Бібліотека» і принцип i+1?", "Практика → 📚 Бібліотека. Це цілі книжки з розділами, а не уривки. Вкладка «Для тебе» показує книжки твого рівня і на крок вище (i+1): суть зрозуміла, а нових слів якраз стільки, щоб рости. Слова вищі за твій рівень підсвічені кольором їхнього рівня (кнопка «✨ Нові слова» вмикає і вимикає підсвітку). 🔊 читає сторінку голосом твого героя, 🐢 повільно. Після розділу: список нових слів, кнопка «＋ Усі в зошит» і одне питання на розуміння. За розділ +3 🪙, за всю книжку +15 🪙."],
        ["Що таке «Мій зошит слів»?", "Слова → ✍️ Мій зошит (або кнопка в Бібліотеці). Коли ти торкаєшся слова в книжці, сцені чи тексті, воно само записується в зошит разом з реченням і джерелом, і одразу стає на повторення (8 зустрічей, потім раз на місяць). У зошиті можна послухати слово, відфільтрувати книжки, сцени чи тексти і прибрати зайве хрестиком."]);
    } } catch (e) {}

  /* ---------- styles ---------- */
  const css = document.createElement("style"); css.textContent = `
  .lb-wrap { display: flex; flex-direction: column; gap: 14px; max-width: 1060px; }
  .lb-lead { margin: 0; max-width: 70ch; opacity: .9; line-height: 1.6; } .lb-link { background: none; border: 0; color: #fbbf24; font: inherit; font-weight: 700; padding: 0; cursor: pointer; text-decoration: underline; }
  .lb-tabs { display: flex; flex-wrap: wrap; gap: 8px; } .lb-tabs button { border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.07); color: inherit; font: inherit; font-weight: 600; border-radius: 999px; padding: 8px 14px; cursor: pointer; min-height: 40px; }
  .lb-tabs button.lv { border-color: var(--lc); } .lb-tabs button[aria-pressed=true] { background: linear-gradient(135deg, #f472b6, #fb923c); border-color: transparent; color: #fff; } .lb-tabs button.lv[aria-pressed=true] { background: var(--lc); color: #1d1410; } .lb-tabs small { opacity: .7; }
  .lb-shelf { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; } @media (max-width: 900px) { .lb-shelf { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (max-width: 560px) { .lb-shelf { grid-template-columns: 1fr; } }
  .lb-card { display: flex; gap: 14px; align-items: stretch; text-align: left; color: inherit; font: inherit; padding: 12px; border-radius: 22px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); cursor: pointer; transition: transform .2s; } .lb-card:hover { transform: translateY(-3px); border-color: #f472b6; }
  .lb-ci { display: flex; flex-direction: column; gap: 5px; min-width: 0; flex: 1; } .lb-ci b { font-size: 15.5px; line-height: 1.25; } .lb-ci small { opacity: .72; font-size: 12px; } .lb-ci em, .lb-bi em { font-style: normal; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 99px; align-self: flex-start; background: rgba(255,255,255,.1); }
  em.fit-plus { background: linear-gradient(135deg, #fde047, #f472b6); color: #2a1020; } em.fit-mine { background: #34d399; color: #062a1d; } em.fit-hard { background: rgba(168,85,247,.35); }
  .lb-pbar { height: 5px; border-radius: 9px; background: rgba(255,255,255,.12); overflow: hidden; margin-top: auto; } .lb-pbar i { display: block; height: 100%; background: linear-gradient(90deg, #34d399, #fde047); }
  .lb-more { display: flex; flex-wrap: wrap; gap: 10px; }
  /* covers */
  .lb-cv { position: relative; flex: none; width: 112px; aspect-ratio: 2 / 3; border-radius: 6px 14px 14px 6px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 14px 10px; text-align: center; color: #fff; box-shadow: inset 7px 0 0 rgba(0,0,0,.22), inset 9px 0 0 rgba(255,255,255,.12), 0 10px 26px rgba(0,0,0,.35); font-family: Georgia, "Times New Roman", serif; }
  .lb-cv.big { width: 220px; padding: 22px 16px 34px; gap: 10px; } .lb-cv { padding-bottom: 24px; } .lb-cv-emo { font-style: normal; font-size: 38px; filter: drop-shadow(0 4px 10px rgba(0,0,0,.35)); } .lb-cv.big .lb-cv-emo { font-size: 74px; }
  .lb-cv-t { font-size: 13px; line-height: 1.15; font-weight: 700; } .lb-cv.big .lb-cv-t { font-size: 22px; } .lb-cv-by { max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 9.5px; opacity: .85; letter-spacing: .06em; text-transform: uppercase; } .lb-cv.big .lb-cv-by { font-size: 12px; }
  .lb-cv-lv { position: absolute; top: 7px; right: 8px; background: var(--lc); color: #1d1410; font: 800 10px system-ui, sans-serif; padding: 2px 7px; border-radius: 99px; } .lb-cv.big .lb-cv-lv { font-size: 13px; }
  .lb-cv-st { position: absolute; bottom: 7px; font: 700 8.5px system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; opacity: .8; } .lb-cv.big .lb-cv-st { font-size: 11px; bottom: 12px; }
  .lb-orn { position: absolute; inset: 7px 7px 7px 12px; border: 1.5px solid rgba(255,255,255,.45); border-radius: 4px 10px 10px 4px; pointer-events: none; }
  .st-fairy.lb-cv { background: radial-gradient(circle at 30% 20%, #fbcfe8 0 6%, transparent 7%), radial-gradient(circle at 75% 35%, #fff 0 2%, transparent 3%), radial-gradient(circle at 20% 70%, #fff 0 1.5%, transparent 2.5%), linear-gradient(160deg, #a855f7, #ec4899 60%, #f97316); }
  .st-classic.lb-cv { background: radial-gradient(circle at 50% 30%, rgba(253,224,71,.5), transparent 45%), linear-gradient(170deg, #065f46, #047857 50%, #0f766e); } .st-classic .lb-orn { border: 3px double #fde68a; }
  .st-adventure.lb-cv { background: radial-gradient(circle at 80% 15%, #fde68a 0 5%, transparent 6%), radial-gradient(circle at 20% 25%, #fff 0 1.5%, transparent 2.5%), radial-gradient(circle at 60% 60%, #fff 0 1%, transparent 2%), linear-gradient(180deg, #1e3a8a, #312e81 55%, #0f172a); } .st-adventure .lb-orn { border-color: #fbbf24; }
  .st-detective.lb-cv { background: repeating-linear-gradient(45deg, rgba(255,255,255,.04) 0 6px, transparent 6px 12px), linear-gradient(170deg, #7f1d1d, #3b0d0d 70%, #1c0a0a); } .st-detective .lb-orn { border: 2px solid #d4a64a; } .st-detective .lb-cv-t { color: #f5d28a; }
  .st-cyber.lb-cv { background: linear-gradient(rgba(34,211,238,.18) 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(90deg, rgba(236,72,153,.18) 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(180deg, #0b1020, #1e1b4b); font-family: ui-monospace, Menlo, monospace; } .st-cyber .lb-orn { border-color: #22d3ee; box-shadow: 0 0 12px #22d3ee88; } .st-cyber .lb-cv-t { color: #67e8f9; text-shadow: 0 0 8px #22d3ee; }
  .st-gothic.lb-cv { background: radial-gradient(ellipse at 50% 40%, rgba(220,38,38,.35), transparent 60%), linear-gradient(180deg, #18181b, #3f0d12 60%, #0a0a0a); } .st-gothic .lb-orn { border: 3px double #b8860b; } .st-gothic .lb-cv-t { color: #fecaca; font-style: italic; }
  /* book page */
  .lb-back { align-self: flex-start; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); color: inherit; font: inherit; font-weight: 600; border-radius: 999px; padding: 7px 14px; cursor: pointer; }
  .lb-book { display: flex; gap: 24px; align-items: flex-start; flex-wrap: wrap; } .lb-bi p.lb-sub { opacity: .7; } .lb-bi { flex: 1; min-width: 240px; display: flex; flex-direction: column; gap: 8px; } .lb-bi h2 { font-size: 30px; font-family: Georgia, serif; } .lb-bi p { margin: 0; line-height: 1.6; } .lb-bi .btn { align-self: flex-start; margin-top: 6px; }
  .lb-lvb { background: var(--lc); color: #1d1410; font-weight: 800; border-radius: 99px; padding: 2px 10px; font-size: 13px; align-self: flex-start; } .lb-stat { opacity: .8; font-size: 13px; }
  .lb-h { font-size: 18px; margin: 6px 0 0; } .lb-toc { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .lb-toc button { width: 100%; display: grid; grid-template-columns: 36px 1fr auto; grid-template-rows: auto auto; align-items: center; column-gap: 12px; text-align: left; color: inherit; font: inherit; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); border-radius: 16px; padding: 10px 14px; cursor: pointer; }
  .lb-toc .n { grid-row: span 2; width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.12); font-weight: 800; } .lb-toc button.ok .n { background: #34d399; color: #062a1d; } .lb-toc small { opacity: .65; } .lb-toc em { grid-row: 1 / span 2; grid-column: 3; font-style: normal; font-size: 18px; }
  /* reader */
  .lb-rhead { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; } .lb-rhead b { font-size: 16px; }
  .lb-tools { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; } .lb-say, .lb-tg { border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: inherit; font: inherit; font-weight: 600; border-radius: 999px; padding: 7px 13px; cursor: pointer; min-height: 38px; } .lb-say.on { background: #fb923c; color: #1d1410; } .lb-tg.on { background: linear-gradient(135deg, #fde047, #f472b6); color: #2a1020; border-color: transparent; }
  .lb-legend { display: flex; gap: 4px; } .lb-legend i { font-style: normal; font-size: 11px; font-weight: 800; padding: 2px 7px; border-radius: 6px; background: color-mix(in srgb, var(--hc) 30%, transparent); border-bottom: 2px solid var(--hc); }
  .lb-stage { display: grid; grid-template-columns: 1fr; gap: 0; } .lb-stage.spread { grid-template-columns: 1fr 1fr; }
  .lb-stage.turn-next .lb-pg { animation: lbIn .35s ease both; } .lb-stage.turn-prev .lb-pg { animation: lbIn2 .35s ease both; } @keyframes lbIn { from { opacity: 0; transform: translateX(24px) rotateY(-8deg); } } @keyframes lbIn2 { from { opacity: 0; transform: translateX(-24px) rotateY(8deg); } }
  .lb-pg { position: relative; min-height: 420px; padding: 30px 32px 40px; background: linear-gradient(90deg, rgba(0,0,0,.06), transparent 6%), #fdf8ef; color: #2b2118; font-family: Georgia, "Times New Roman", serif; font-size: 17.5px; line-height: 1.75; box-shadow: 0 14px 34px rgba(0,0,0,.35); border-radius: 4px 14px 14px 4px; }
  .lb-stage.spread .lb-pg:first-child { border-radius: 14px 2px 2px 14px; background: linear-gradient(270deg, rgba(0,0,0,.08), transparent 6%), #fdf8ef; }
  .st-fable.lb-cv { background: radial-gradient(circle at 70% 22%, #fef08a 0 7%, transparent 8%), linear-gradient(165deg, #f59e0b, #ea580c 55%, #9a3412); } .st-fable .lb-orn { border: 2px dashed #fef3c7; }
  .st-jungle.lb-cv { background: radial-gradient(circle at 25% 80%, rgba(163,230,53,.55), transparent 40%), radial-gradient(circle at 80% 20%, #fde047 0 5%, transparent 6%), linear-gradient(170deg, #15803d, #14532d 60%, #052e16); } .st-jungle .lb-orn { border-color: #bef264; }
  .st-mystery.lb-cv { background: radial-gradient(circle at 50% 25%, rgba(148,163,184,.45), transparent 45%), linear-gradient(180deg, #1e293b, #312e81 55%, #020617); } .st-mystery .lb-orn { border: 3px double #a5b4fc; } .st-mystery .lb-cv-t { color: #e0e7ff; }
  .lb-cv-og { position: absolute; top: 7px; left: 8px; background: rgba(255,255,255,.92); color: #1d1410; font: 800 8.5px system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; padding: 2px 6px; border-radius: 99px; } .lb-cv.big .lb-cv-og { font-size: 11px; }
  .lb-src { font-size: 13px; opacity: .85; padding: 8px 12px; border-radius: 12px; background: rgba(250,204,21,.1); border: 1px solid rgba(250,204,21,.3); }
  .lb-pg.st-gothic { background-color: #f3ece0; } .lb-pg.st-cyber { background: #0f1424; color: #d8e6ff; } .lb-pg.st-detective { background-color: #f6efe2; }
  .lb-pg p { margin: 0 0 14px; font-family: Georgia, "Times New Roman", serif; } .lb-pg p .w, .lb-pg p .sent { font-family: inherit; } .lb-dc::first-letter { float: left; font-size: 3.4em; line-height: .9; padding: 4px 8px 0 0; color: #b45309; font-weight: 700; } .st-cyber .lb-dc::first-letter { color: #22d3ee; }
  .lb-cht { text-align: center; margin-bottom: 16px; } .lb-cht small { letter-spacing: .2em; text-transform: uppercase; font-size: 11px; opacity: .6; } .lb-cht h3 { font-family: Georgia, serif; font-size: 24px; font-weight: 700; margin-top: 4px; }
  .lb-pn { position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; font-size: 12px; opacity: .5; } .lb-blank { display: grid; place-items: center; font-size: 64px; opacity: .9; }
  .lb-read .w { border-radius: 3px; } .lb-pg .w:hover { background: rgba(251,146,60,.22); } .st-cyber .w:hover { background: rgba(34,211,238,.2); }
  .lb-read.lb-hlon .w.lb-hard { background: color-mix(in srgb, var(--hc) 22%, transparent); box-shadow: inset 0 -2px 0 var(--hc); }
  .lb-pg .w.saved { text-decoration: none; } .lb-read.lb-hlon .w.saved, .lb-pg .w.saved { box-shadow: inset 0 -2px 0 #16a34a; }
  .lb-nav { display: flex; align-items: center; gap: 12px; } .lb-b { width: 52px; height: 52px; border-radius: 50%; border: 0; background: rgba(255,255,255,.14); color: inherit; font-size: 26px; cursor: pointer; flex: none; } .lb-b:disabled { opacity: .3; } .lb-b.end { background: linear-gradient(135deg, #34d399, #fde047); color: #062a1d; }
  .lb-mid { flex: 1; display: flex; flex-direction: column; gap: 6px; align-items: center; font-size: 13px; } .lb-bar { width: 100%; height: 6px; border-radius: 9px; background: rgba(255,255,255,.12); overflow: hidden; } .lb-bar i { display: block; height: 100%; background: linear-gradient(90deg, #f472b6, #fb923c); transition: width .3s; }
  .lb-hint { margin: 0; font-size: 12.5px; opacity: .72; }
  .lb-endc { display: flex; flex-direction: column; gap: 14px; padding: 18px; border-radius: 22px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.14); } .lb-endc h3 { font-size: 20px; }
  .lb-hwh { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; } .lb-hwl { display: flex; flex-wrap: wrap; gap: 8px; }
  .lb-hwi { display: flex; align-items: baseline; gap: 6px; border: 1px solid color-mix(in srgb, var(--hc) 60%, transparent); background: color-mix(in srgb, var(--hc) 14%, transparent); color: inherit; font: inherit; border-radius: 12px; padding: 7px 10px; cursor: pointer; } .lb-hwi span { font-weight: 700; } .lb-hwi small { opacity: .75; } .lb-hwi i { font-style: normal; font-size: 10px; font-weight: 800; color: var(--hc); } .lb-hwi.in { background: rgba(52,211,153,.22); border-color: #34d399; } .lb-hwi.in span::after { content: " ✓"; color: #34d399; }
  .lb-qk { font-size: 12px; opacity: .75; font-weight: 700; } .lb-qq { font-size: 17px; font-weight: 600; margin: 6px 0 10px; } .lb-opts { display: flex; flex-direction: column; gap: 8px; }
  .lb-opt { text-align: left; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: inherit; font: inherit; border-radius: 14px; padding: 11px 14px; cursor: pointer; min-height: 46px; } .lb-opt.ok { background: rgba(52,211,153,.25); border-color: #34d399; } .lb-opt.no { background: rgba(244,63,94,.22); border-color: #f43f5e; }
  .lb-qr p.ok { color: #6ee7b7; font-weight: 700; } .lb-qr p.no { color: #fda4af; font-weight: 700; } .lb-fin { font-size: 16px; } .lb-row { display: flex; flex-wrap: wrap; gap: 10px; }
  /* notebook */
  .lb-nbtop { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; } .lb-nbtop > div { display: flex; flex-direction: column; margin-right: 8px; } .lb-nbtop small { opacity: .7; }
  .lb-nb { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } @media (max-width: 700px) { .lb-nb { grid-template-columns: 1fr; } }
  .lb-nbi { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); border-left: 4px solid var(--hc); }
  .lb-nbw { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; } .lb-nbw b { font-size: 16px; } .lb-nbw i { font-style: normal; font-size: 10.5px; font-weight: 800; padding: 1px 7px; border-radius: 99px; background: var(--hc); color: #1d1410; } .lb-nbw span { opacity: .8; flex: 1; min-width: 60px; }
  .lb-nbs, .lb-nbx { border: 0; background: rgba(255,255,255,.1); color: inherit; border-radius: 50%; width: 32px; height: 32px; cursor: pointer; flex: none; } .lb-nbc { font-family: Georgia, serif; font-size: 14px; opacity: .9; line-height: 1.5; } .lb-nbc mark { background: color-mix(in srgb, var(--hc) 40%, transparent); color: inherit; border-radius: 3px; padding: 0 2px; } .lb-nbi > small { opacity: .6; font-size: 11.5px; }
  .lb-empty { padding: 26px; border-radius: 22px; background: rgba(255,255,255,.06); text-align: center; display: flex; flex-direction: column; gap: 8px; align-items: center; } .lb-empty p { margin: 0; opacity: .8; }
  #lbToast { position: fixed; left: 50%; bottom: 84px; transform: translate(-50%, 20px); background: #1f2937; color: #fde68a; padding: 9px 16px; border-radius: 99px; font-size: 13.5px; font-weight: 600; opacity: 0; pointer-events: none; transition: .25s; z-index: 400; box-shadow: 0 8px 24px rgba(0,0,0,.4); } #lbToast.on { opacity: 1; transform: translate(-50%, 0); }
  @media (max-width: 560px) { .lb-pg { padding: 22px 18px 36px; font-size: 16.5px; min-height: 360px; } .lb-cv { width: 92px; } .lb-cv.big { width: 160px; } .lb-cv.big .lb-cv-emo { font-size: 54px; } .lb-cv.big .lb-cv-t { font-size: 17px; } .lb-bi h2 { font-size: 24px; } }
  @media (prefers-reduced-motion: reduce) { .lb-stage .lb-pg { animation: none !important; } .lb-card { transition: none; } }
  `;
  document.head.appendChild(css);
  const h0 = location.hash.replace(/^#/, "").split("~")[0]; if ((h0 === "library" || h0 === "notebook") && A.reroute) A.reroute();
})();
