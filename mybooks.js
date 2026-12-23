/* mybooks.js — «📥 Мої книжки» (Lana 12-17): open your OWN book files (EPUB, PDF, TXT) inside Lailish.
   The file is read on the device (IndexedDB "lailish-mybooks") and, when she is signed in, also kept in HER private base rows (Lana 12-19), never published.
   The book is split into chapters and opens in the library reader (library.js): pages, new-word highlight, notebook, review.
   Book object = { id: "my-…", mine: true, lvl, style: "mine", emo, title, by, uk, img (cover blob), ch: [{ t, text }] } */
(() => {
  const A = window.APP; if (!A || !A.LIB) return;
  const { esc, EXTRA } = A, BOOKS = A.LIB.books, LV = ["A1", "A2", "B1", "B2", "C1", "C2"];

  /* ---------- storage: IndexedDB, memory fallback ---------- */
  const MEM = new Map();
  const db = () => new Promise((res, rej) => { try { const r = indexedDB.open("lailish-mybooks", 1); r.onupgradeneeded = () => r.result.createObjectStore("books", { keyPath: "id" }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } });
  const tx = (mode, fn) => db().then(d => new Promise((res, rej) => { const t = d.transaction("books", mode), s = t.objectStore("books"), out = fn(s); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }));
  const dbAll = () => tx("readonly", s => s.getAll()).catch(() => [...MEM.values()]);
  const dbPut = b => tx("readwrite", s => s.put(b)).catch(() => { MEM.set(b.id, b); });
  const dbDel = id => tx("readwrite", s => s.delete(id)).catch(() => { MEM.delete(id); });

  /* ---------- zip (EPUB) reader with the browser's own inflate ---------- */
  async function unzip(buf) {
    const v = new DataView(buf), u8 = new Uint8Array(buf), files = {};
    let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error("not a zip");
    let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true), td = new TextDecoder();
    for (let i = 0; i < n; i++) {
      const meth = v.getUint16(p + 10, true), csz = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), off = v.getUint32(p + 42, true);
      const name = td.decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
      const ds = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true), raw = u8.subarray(ds, ds + csz);
      files[name] = { meth, raw };
    }
    const get = async name => { const f = files[name] || files[decodeURIComponent(name)]; if (!f) return null; if (f.meth === 0) return f.raw;
      const s = new Blob([f.raw]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return new Uint8Array(await new Response(s).arrayBuffer()); };
    return { names: Object.keys(files), get, text: async n => { const b = await get(n); return b ? new TextDecoder().decode(b) : null; } };
  }
  const xml = (s, type) => new DOMParser().parseFromString(s, type || "application/xml");
  const join = (base, rel) => { const parts = (base.replace(/[^/]*$/, "") + rel.split("#")[0]).split("/"), out = []; parts.forEach(x => { if (x === "..") out.pop(); else if (x && x !== ".") out.push(x); }); return out.join("/"); };
  const words = t => (String(t).match(/\S+/g) || []).length;
  function blockText(doc) { // paragraphs of a chapter page, headings dropped into title
    const body = doc.body || doc.documentElement; body.querySelectorAll("script,style,nav,sup.noteref,aside").forEach(x => x.remove());
    const out = []; body.querySelectorAll("p,h1,h2,h3,h4,li,blockquote,pre,div").forEach(el => { if (el.querySelector("p,div,li,h1,h2,h3")) return; const t = el.textContent.replace(/\s+/g, " ").trim(); if (t) out.push(t); });
    if (!out.length) { const t = body.textContent.replace(/\s+/g, " ").trim(); if (t) out.push(t); }
    return out;
  }
  async function readEpub(buf) {
    const z = await unzip(buf);
    const opfPath = xml(await z.text("META-INF/container.xml")).querySelector("rootfile").getAttribute("full-path"), opf = xml(await z.text(opfPath));
    const meta = k => { const el = opf.getElementsByTagName("dc:" + k)[0] || opf.getElementsByTagName(k)[0]; return el ? el.textContent.trim() : ""; };
    const man = {}; [...opf.getElementsByTagName("item")].forEach(it => man[it.getAttribute("id")] = { href: join(opfPath, it.getAttribute("href")), type: it.getAttribute("media-type"), props: it.getAttribute("properties") || "" });
    // titles from the table of contents (nav.xhtml or toc.ncx)
    const tocT = {};
    try { const nav = Object.values(man).find(m => /\bnav\b/.test(m.props)); if (nav) xml(await z.text(nav.href), "text/html").querySelectorAll("nav a[href]").forEach(a => { const h = join(nav.href, a.getAttribute("href")); if (!tocT[h]) tocT[h] = a.textContent.replace(/\s+/g, " ").trim(); });
      const ncx = Object.values(man).find(m => /ncx/.test(m.type)); if (ncx) [...xml(await z.text(ncx.href)).getElementsByTagName("navPoint")].forEach(np => { const c = np.getElementsByTagName("content")[0], l = np.getElementsByTagName("text")[0]; if (c && l) { const h = join(ncx.href, c.getAttribute("src")); if (!tocT[h]) tocT[h] = l.textContent.trim(); } }); } catch (e) {}
    const ch = [];
    for (const ref of opf.getElementsByTagName("itemref")) {
      const m = man[ref.getAttribute("idref")]; if (!m || !/html/.test(m.type)) continue;
      const html = await z.text(m.href); if (!html) continue;
      const doc = xml(html, "text/html"), h = doc.querySelector("h1,h2,h3"), paras = blockText(doc), text = paras.join("\n");
      const t = tocT[m.href] || (h ? h.textContent.replace(/\s+/g, " ").trim() : "");
      if (words(text) < 60) continue; // cover, title page, copyright notes
      if (/^(copyright|contents|table of contents|title page|cover|dedication|also by|by the same author|about the (author|publisher)|acknowledg|praise for|newsletter)/i.test(t || (h ? h.textContent.trim() : "")) && words(text) < 600) continue;
      // short heading lines at the top ("Chapter one", "Prince Zigfried") go into the title, not the text
      let tt = t, k = 0; const extra = [];
      while (k < 3 && paras[k] && words(paras[k]) <= 8 && !/[.,;!?]$/.test(paras[k])) { const x = paras[k++]; if (x !== t && !/^(chapter|part)\b/i.test(x) && !/^[0-9ivxlc]+$/i.test(x)) extra.push(x); }
      if (extra.length && !(tt || "").includes(extra[0])) tt = (tt ? tt + ": " : "") + extra.join(" · ");
      ch.push({ t: tt || "Chapter " + (ch.length + 1), text: paras.slice(k).join("\n") });
    }
    // cover picture
    let img = null; try { const cm = opf.querySelector('meta[name="cover"]'), cid = cm && cm.getAttribute("content"); const c = Object.values(man).find(m => /cover-image/.test(m.props)) || (cid && man[cid]) || Object.values(man).find(m => /image/.test(m.type) && /cover/i.test(m.href));
      if (c) { const b = await z.get(c.href); if (b) img = new Blob([b], { type: c.type || "image/jpeg" }); } } catch (e) {}
    return { title: meta("title"), by: meta("creator"), ch, img };
  }
  async function readPdf(buf) {
    const lib = await import(new URL("pdfjs/pdf.min.mjs", location.href).href);
    lib.GlobalWorkerOptions.workerSrc = new URL("pdfjs/pdf.worker.min.mjs", location.href).href;
    const pdf = await lib.getDocument({ data: buf }).promise, lines = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const pg = await pdf.getPage(i), tc = await pg.getTextContent(); let line = "", lastY = null;
      tc.items.forEach(it => { const y = Math.round(it.transform[5]); if (lastY != null && Math.abs(y - lastY) > 2) { lines.push(line); line = ""; } line += it.str; lastY = y; if (it.hasEOL) { lines.push(line); line = ""; lastY = null; } });
      if (line) lines.push(line); lines.push("\f"); tick(`Читаю PDF: сторінка ${i} з ${pdf.numPages}`);
    }
    let info = {}; try { info = (await pdf.getMetadata()).info || {}; } catch (e) {}
    return { title: info.Title || "", by: info.Author || "", ch: splitPlain(lines.join("\n")) };
  }
  // plain text → paragraphs → chapters ("CHAPTER ONE", "Chapter 3", "PART II", "I. TITLE"), else parts of ~2500 words
  function splitPlain(raw) {
    const L = String(raw).replace(/\r/g, "").replace(/\f/g, "\n\n").split("\n").map(x => x.replace(/\s+/g, " ").trim())
      .filter(x => !/^\d{1,4}$/.test(x)); // page numbers
    const lens = L.filter(x => x.length > 20).map(x => x.length).sort((a, b) => a - b), full = lens[Math.floor(lens.length * .6)] || 60;
    const paras = []; let cur = "", prevLen = 0;
    const seenH = new Set(); // running page headers repeat the same "Chapter 3" on every page
    const isHead0 = x => !/\s\.*\s*\d{1,4}$/.test(x) && /^(chapter|part|book|section|story)\b[\s.:-]*([0-9ivxlc]+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|twenty[\w-]*|thirty[\w-]*)\b/i.test(x) && x.length < 80;
    const isHead = x => { if (!isHead0(x)) return false; const k = x.toLowerCase().replace(/[^a-z0-9]+/g, ""); if (seenH.has(k)) return "dup"; seenH.clear(); seenH.add(k); return true; }; // same heading as the chapter we're in = page header
    L.forEach(x => { if (!x) { if (cur) paras.push(cur); cur = ""; return; } const hh = isHead(x); if (hh === "dup") return; if (hh) { if (cur) paras.push(cur); paras.push("§" + x); cur = ""; return; }
      // a short line that ends a sentence closes the paragraph (PDFs have no blank lines between paragraphs)
      if (cur && prevLen < full * .8 && /[.!?"”’:]$/.test(cur) && /^[A-Z"“‘'(]/.test(x)) { paras.push(cur); cur = x; prevLen = x.length; return; }
      cur = cur ? (cur.endsWith("-") ? cur.slice(0, -1) + x : cur + " " + x) : x; prevLen = x.length; });
    if (cur) paras.push(cur);
    let ch = [], c = null;
    paras.forEach(p => { if (p[0] === "§") { c = { t: p.slice(1), ps: [] }; ch.push(c); return; } if (!c) { c = { t: "", ps: [] }; ch.push(c); } c.ps.push(p); });
    // the next short line after "CHAPTER ONE" is often its name
    ch.forEach(x => { x.h = x.t; if (x.t && x.ps[0] && x.ps[0].length < 60 && !/[.!?]$/.test(x.ps[0])) x.t += ": " + x.ps.shift(); });
    ch.forEach(x => { x.t = x.t.replace(/[\s.·•…\uFFFD]*\d{1,4}\s*$/, "").trim(); x.n = words(x.ps.join(" ")); });
    // a contents page lists every chapter once more: keep only the longest copy of each heading
    const best = {};
    const hk = x => x.h ? (x.h + " " + x.t.slice(x.h.length).split(/\s+/).slice(0, 3).join(" ")).toLowerCase().replace(/[^a-z0-9]+/g, "") : "";
    ch.forEach(x => { const k = hk(x); if (k && (!best[k] || best[k].n < x.n)) best[k] = x; });
    ch = ch.filter(x => { const k = hk(x); return (!k || best[k] === x) && x.n >= 60; });
    if (ch.length < 2) { const all = paras.filter(p => p[0] !== "§"); ch = []; let part = []; all.forEach(p => { part.push(p); if (words(part.join(" ")) > 2500) { ch.push({ t: "", ps: part }); part = []; } }); if (part.length) ch.push({ t: "", ps: part }); }
    return ch.map((x, i) => ({ t: x.t || "Part " + (i + 1), text: x.ps.join("\n") }));
  }

  /* ---------- level guess from the 10 000-word bank ---------- */
  // share of DIFFERENT words at B2 or above (graded readers stay low, real novels high)
  function guessLvl(ch) {
    const seen = new Map(); (ch.map(c => c.text).join(" ").slice(0, 80000).match(/[A-Za-z][a-z'’]+/g) || []).forEach(w => { const f = A.LIB.info(w); if (f && !seen.has(f.base)) seen.set(f.base, LV.indexOf(f.lvl)); });
    if (seen.size < 30) return "B1"; const hi = [...seen.values()].filter(i => i >= 3).length / seen.size * 100;
    return hi < 1.5 ? "A1" : hi < 5 ? "A2" : hi < 9 ? "B1" : hi < 13 ? "B2" : hi < 19 ? "C1" : "C2";
  }

  /* ---------- import ---------- */
  let tickEl = null; const tick = t => { if (tickEl) tickEl.textContent = t; };
  async function importFile(file) {
    const buf = await file.arrayBuffer(), ext = (file.name.split(".").pop() || "").toLowerCase();
    let r;
    if (ext === "epub") r = await readEpub(buf);
    else if (ext === "pdf") r = await readPdf(buf);
    else if (ext === "txt") r = { title: "", by: "", ch: splitPlain(new TextDecoder().decode(buf)) };
    else if (ext === "json" || ext === "lailish") return importBundle(new TextDecoder().decode(buf));
    else throw new Error("Цей формат я ще не відкриваю. Підійде EPUB, PDF або TXT.");
    if (!r.ch.length) throw new Error("У файлі не знайшлося тексту. Можливо, це сканований PDF (картинки сторінок).");
    const name = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
    if (!r.title || /^(page\s*\d+|untitled|document|microsoft word)|\.(indd|docx?|pdf|qxd)$|^\d+_/i.test(r.title) || !/[a-z]/i.test(r.title)) r.title = "";
    const b = { id: "my-" + Date.now().toString(36), mine: true, file: file.name, title: (r.title || name).slice(0, 90), by: (r.by || "").slice(0, 60), img: r.img || null,
      lvl: guessLvl(r.ch), ch: r.ch.map(c => ({ t: c.t.slice(0, 80), text: c.text })), added: Date.now() };
    await dbPut(b); add(b); cloudPut(b); return b;
  }
  // Lana 12-23: one file with MANY ready books ({lailishBooks:1, books:[{title,by,lvl,file,ch:[{t,text}],cover}]}); books already there (same title) are skipped
  async function importBundle(txt) {
    let o; try { o = JSON.parse(txt); } catch (e) { throw new Error("Файл пошкоджений. Скачай його ще раз."); }
    if (!o || !o.lailishBooks || !Array.isArray(o.books)) throw new Error("Це не файл книжок Lailish.");
    const have = new Set(BOOKS.filter(x => x.mine).map(x => (x.title || "").toLowerCase())); let last = null, n = 0, i = 0;
    for (const x of o.books) { i++; if (!x || !Array.isArray(x.ch) || !x.ch.length || have.has(String(x.title || "").toLowerCase())) continue;
      if (tickEl) tickEl.textContent = `Додаю книжки: ${i} з ${o.books.length}…`;
      const b = { id: "my-" + Date.now().toString(36) + i.toString(36), mine: true, file: String(x.file || x.title || "книжка").slice(0, 120), title: String(x.title || x.file || "Книжка").slice(0, 90), by: String(x.by || "").slice(0, 60),
        img: toBlob(x.cover), lvl: /^[ABC][12]$/.test(x.lvl) ? x.lvl : guessLvl(x.ch), ch: x.ch.map(c => ({ t: String(c.t || "").slice(0, 80), text: String(c.text || "") })), added: Date.now() + i };
      await dbPut(b); add(b); cloudPut(b); have.add(b.title.toLowerCase()); last = b; n++; }
    if (!last) throw new Error("Усі книжки з цього файлу вже є в «Моїх книжках».");
    last.bundle = n; return last;
  }
  const add = b => { const o = Object.assign({}, b, { style: "mine", emo: "📥", by: (b.by || "Моя книжка") + " · мій файл", uk: `Твоя книжка з файлу «${b.file}». Вона зберігається в твоїй базі й відкриється на всіх твоїх пристроях.` });
    if (b.img) try { o.imgUrl = URL.createObjectURL(b.img); } catch (e) {}
    const i = BOOKS.findIndex(x => x.id === b.id); if (i >= 0) BOOKS[i] = o; else BOOKS.push(o); };
  const ready = dbAll().then(list => (list || []).sort((a, b) => a.added - b.added).forEach(add)).catch(() => {});

  /* ---------- shelf block on top of the library ---------- */
  const mine = () => BOOKS.filter(b => b.mine);
  function block() {
    const L = mine();
    return `<section class="mb-box"><div class="mb-head"><div><h3>📥 Мої книжки <small>${L.length}</small></h3><p>Відкрий свою книжку з файлу (EPUB, PDF або TXT). Lailish розіб'є її на розділи, підсвітить нові слова й запише їх у зошит. Книжка зберігається у твоїй особистій базі (бачиш її тільки ти) і відкривається на всіх твоїх пристроях. Нікуди не публікується.</p></div>
      <label class="btn accent mb-add">＋ Додати книжку<input type="file" accept=".epub,.pdf,.txt,.json,.lailish,application/epub+zip,application/pdf,text/plain,application/json" multiple hidden></label></div>
      <div class="mb-status" role="status"></div>
      ${L.length ? `<div class="mb-list">${L.map(b => { const s = ((A.S.lib || {}).b || {})[b.id] || { ch: {} }, d = Object.keys(s.ch || {}).length;
        return `<div class="mb-card"><button class="mb-open" data-go="library~${b.id}">${b.imgUrl ? `<img src="${b.imgUrl}" alt="">` : `<span class="mb-cv">📥<b>${esc(b.title)}</b></span>`}<span class="mb-i"><b>${esc(b.title)}</b><small>${esc(b.by)}</small><small>${b.lvl} · ${b.ch.length} розділів${d ? ` · прочитано ${d}` : ""}</small></span></button><button class="mb-del" data-del="${b.id}" aria-label="Прибрати книжку ${esc(b.title)}">✕</button></div>`; }).join("")}</div>` : ""}</section>`;
  }
  const css = document.createElement("style"); css.textContent = `
  .mb-box { margin: 16px 0 18px; padding: 16px; border-radius: 22px; border: 1px dashed rgba(250,204,21,.55); background: rgba(250,204,21,.07); }
  .mb-head { display: flex; gap: 14px; align-items: center; justify-content: space-between; flex-wrap: wrap; } .mb-head h3 { margin: 0 0 4px; font-size: 18px; } .mb-head h3 small { opacity: .6; font-size: 14px; } .mb-head p { margin: 0; max-width: 64ch; opacity: .85; font-size: 13.5px; line-height: 1.5; }
  .mb-add { cursor: pointer; flex: none; } .mb-status { font-size: 13.5px; margin-top: 8px; } .mb-status:empty { display: none; } .mb-status.err { color: #fca5a5; }
  .mb-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 10px; margin-top: 12px; }
  .mb-card { position: relative; } .mb-open { width: 100%; display: flex; gap: 12px; align-items: center; text-align: left; color: inherit; font: inherit; padding: 10px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); cursor: pointer; }
  .mb-open img, .mb-cv { flex: none; width: 54px; height: 80px; object-fit: cover; border-radius: 4px 8px 8px 4px; box-shadow: 0 6px 14px rgba(0,0,0,.35); }
  .mb-cv { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; padding: 4px; background: linear-gradient(160deg, #fbbf24, #f472b6); font-size: 18px; overflow: hidden; } .mb-cv b { font: 700 7.5px/1.1 Georgia, serif; text-align: center; color: #1d1410; }
  .mb-i { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-right: 22px; } .mb-i b { font-weight: 700; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; } .mb-i small { opacity: .7; font-size: 12px; }
  .mb-del { position: absolute; top: 6px; right: 6px; width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,.1); color: inherit; cursor: pointer; }
  .st-mine.lb-cv { background: linear-gradient(160deg, #fbbf24, #f472b6 60%, #8b5cf6); } .lb-cv.has-img { padding: 0; } .lb-cv.has-img img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  @media (max-width: 560px) { .mb-head .mb-add { width: 100%; text-align: center; } .mb-list { grid-template-columns: 1fr; } }`;
  document.head.appendChild(css);

  // draw the block on the library shelf (not on a book page), and wire the file input + delete
  const base = EXTRA.library;
  EXTRA.library = (host, arg) => {
    const id = String(arg || "").split("~")[0];
    if (/^my-/.test(id) && !BOOKS.some(b => b.id === id)) { host.innerHTML = `<div class="ld-wait" role="status"><i></i><span>Відкриваю твою книжку…</span></div>`; return ready.then(() => host.isConnected && EXTRA.library(host, arg)); }
    base(host, arg);
    if (id && !["A1", "A2", "B1", "B2", "C1", "C2", "all", "for"].includes(id)) return;
    const at = host.querySelector(".lb-wrap .h1"); if (!at) return;
    at.insertAdjacentHTML("afterend", block()); wire(host, arg); // right under the title: easy to find
  };
  function wire(host, arg) {
    const box = host.querySelector(".mb-box"); if (!box) return;
    const st = box.querySelector(".mb-status"); tickEl = st;
    box.querySelector("input[type=file]").onchange = async e => {
      const files = [...e.target.files]; e.target.value = ""; let last = null;
      for (const f of files) { st.className = "mb-status"; st.textContent = `Відкриваю «${f.name}»…`;
        try { last = await importFile(f); } catch (er) { if (/^Усі книжки/.test(er && er.message)) { st.className = "mb-status"; st.textContent = "✓ " + er.message; continue; } st.className = "mb-status err"; st.textContent = `Не вдалося відкрити «${f.name}». ${er && er.message && /[а-яі]/i.test(er.message) ? er.message : "Спробуй інший файл (EPUB, PDF або TXT)."}`; return; } }
      if (last) { if (files.length === 1 && !last.bundle) A.go("library~" + last.id); else { EXTRA.library(host, arg); if (last.bundle) try { A.toast(`📥 Додано книжок: ${last.bundle}`); } catch (e) {} } }
    };
    box.onclick = async e => { const d = e.target.closest("[data-del]"); if (!d) return; e.stopPropagation(); const b = BOOKS.find(x => x.id === d.dataset.del); if (!b) return;
      if (d.dataset.sure !== "1") { d.dataset.sure = "1"; d.textContent = "Так?"; d.style.width = "auto"; d.style.padding = "0 10px"; d.style.borderRadius = "99px"; d.style.background = "#f43f5e"; setTimeout(() => { if (d.isConnected) { d.dataset.sure = ""; d.textContent = "✕"; d.removeAttribute("style"); } }, 3000); return; }
      await dbDel(b.id); cloudDel(b.id); BOOKS.splice(BOOKS.indexOf(b), 1); EXTRA.library(host, arg); };
  }
  ready.then(() => { const h = location.hash.slice(1); if (h.startsWith("library") && A.reroute) A.reroute(); });

  /* ---------- Lana 12-19: own books are kept in her base too (private rows, only she can read them), so they open on every device ----------
     doc "mybooks" = { ids: { id: { n, h, title, added } }, del: { id: ts } }, each book = pieces "mb_<id>_<i>" (cover as a data URL) */
  const toUrl = blob => new Promise(r => { if (!blob) return r(null); try { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(null); fr.readAsDataURL(blob); } catch (e) { r(null); } });
  const toBlob = url => { try { if (!url) return null; const [h, d] = url.split(","), t = (h.match(/data:([^;]+)/) || [])[1] || "image/jpeg", bin = atob(d), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: t }); } catch (e) { return null; } };
  const ST = () => A.SYNC && A.SYNC.store && A.SYNC.store.on() ? A.SYNC.store : null;
  let busy = Promise.resolve();
  const q = fn => (busy = busy.then(fn).catch(() => {}));
  const index = async T => Object.assign({ ids: {}, del: {} }, (await T.get("mybooks")) || {});
  async function upload(T, idx, b) { const o = Object.assign({}, b, { img: await toUrl(b.img) }); const r = await T.putBig("mb_" + b.id, o, (idx.ids[b.id] || {}).n); idx.ids[b.id] = { n: r.n, h: r.h, title: b.title, added: b.added || Date.now() }; }
  function cloudPut(b) { q(async () => { const T = ST(); if (!T) return; const idx = await index(T); delete idx.del[b.id]; await upload(T, idx, b); await T.set("mybooks", idx); }); }
  function cloudDel(id) { q(async () => { const T = ST(); if (!T) return; const idx = await index(T); const m = idx.ids[id]; delete idx.ids[id]; idx.del[id] = Date.now(); await T.set("mybooks", idx); if (m) await T.delBig("mb_" + id, m.n); }); }
  function syncBooks() { q(async () => {
    const T = ST(); if (!T) return; await ready; const idx = await index(T); let changed = false, got = 0;
    const local = (await dbAll()) || [];
    for (const b of local) { if (idx.del[b.id]) { await dbDel(b.id); const i = BOOKS.findIndex(x => x.id === b.id); if (i >= 0) BOOKS.splice(i, 1); continue; } if (!idx.ids[b.id]) { await upload(T, idx, b); changed = true; } }
    for (const id of Object.keys(idx.ids)) { if (local.some(b => b.id === id)) continue; const o = await T.getBig("mb_" + id, idx.ids[id].n); if (!o) continue; o.img = toBlob(o.img); await dbPut(o); add(o); got++; }
    if (changed) await T.set("mybooks", idx);
    if (got) { try { A.toast(`📥 Твої книжки з іншого пристрою: ${got}`); } catch (e) {} const h = location.hash.slice(1); if (h.startsWith("library") && A.reroute) A.reroute(); }
  }); }
  document.addEventListener("lailish-cloud", syncBooks); document.addEventListener("visibilitychange", () => { if (!document.hidden) syncBooks(); });
  syncBooks();

  A.MYBOOKS = { importFile, importBundle, splitPlain, readEpub, list: mine };

  /* Help center (Lana's rule): news + answer */
  try { const HP = A.HELP; if (HP && !HP.news.some(n => /Мої книжки/.test(n[1]))) {
      const line = ["17 грудня", "📥 «Мої книжки» в Бібліотеці: відкрий свою книжку з файлу (EPUB, PDF або TXT). Lailish розбиває її на розділи, підсвічує нові слова, записує їх у зошит і на повторення. Файл зберігається тільки на твоєму пристрої і нікуди не публікується. І перша справжня книжка в оригіналі: «The Curious Case of Benjamin Button» Фіцджеральда (C1), її можна скачати кнопкою «⬇️ Скачати книжку»."];
      HP.news.unshift(line); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(line);
      const pr = HP.sections.find(x => x[0] === "practice") || HP.sections.find(x => x[0] !== "news");
      if (pr) pr[3].unshift(["Як додати свою книжку?", "Практика → 📚 Бібліотека → «＋ Додати книжку» у блоці «📥 Мої книжки». Обери файл EPUB, PDF або TXT. Lailish сам знайде розділи (у PDF шукає «Chapter…», інакше ділить на частини), визначить приблизний рівень і відкриє книжку в читалці: сторінки, 🔊 озвучення, підсвітка нових слів, зошит. Файл лишається у твоїй особистій базі: на іншому телефоні чи комп'ютері, де ти ввійшла, книжка з'явиться сама. Сканований PDF (сторінки-картинки) відкрити не вийде. Прибрати книжку: ✕ на її картці."]);
    }
    if (HP && !HP.news.some(n => /кількох книжок одразу|усі книжки одним файлом/.test(n[1]))) {
      const l2 = ["23 грудня", "📥 «Мої книжки»: усі книжки одним файлом. Файл «lailish-my-books.json» додає одразу всі твої книжки з обкладинками й розділами: «＋ Додати книжку» → обери цей файл. Книжки, що вже є, не дублюються."];
      HP.news.unshift(l2); const ns = HP.sections.find(x => x[0] === "news"); if (ns && ns[3] !== HP.news) ns[3].unshift(l2);
      const pr = HP.sections.find(x => x[0] === "practice") || HP.sections.find(x => x[0] !== "news");
      if (pr) pr[3].unshift(["Як додати багато книжок одразу?", "Збережи файл «lailish-my-books.json» у «Файли» на телефоні (або в Завантаження на комп'ютері). Потім Практика → 📚 Бібліотека → «＋ Додати книжку» і обери цей файл. За кілька секунд усі книжки з'являться в «📥 Мої книжки» і самі перейдуть на інші твої пристрої. Якщо додати файл ще раз, нічого не задвоїться."]);
    } } catch (e) {}
})();
