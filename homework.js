/* "Домашка": a separate chat for homework from lessons with the teacher.
   Lana attaches photos, files or text of a task; AI reads it, then works through it with her step by step,
   checks every answer, explains mistakes in Ukrainian and can give more similar exercises. */
(function () {
  const A = window.APP; if (!A) return;
  const { $, esc, persist, toast, EXTRA, HUBS, getSample, addWord } = A, L = A.L || {};
  const HW = () => { const S = A.S; S.hw = S.hw || { list: [], cur: null }; return S.hw; };
  const uid = () => Math.random().toString(36).slice(2, 9);
  let pending = []; // files attached to the next message: {name, kind:'img'|'text', blob, text, url}

  async function imagesOk() { try { const s = await getSample(); return !!(s && s.limits && (await s.limits()).images); } catch (e) { return false; } }
  // shrink a photo before sending: long side 1600px, jpeg
  const shrink = file => new Promise(res => { const img = new Image(), u = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); c.toBlob(b => { URL.revokeObjectURL(u); res(b || file); }, "image/jpeg", .85); }; img.onerror = () => res(file); img.src = u; });
  const thumb = blob => new Promise(res => { const img = new Image(), u = URL.createObjectURL(blob); img.onload = () => { const k = Math.min(1, 220 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL("image/jpeg", .7)); }; img.onerror = () => res(""); img.src = u; });

  async function addFiles(files) {
    for (const f of files) {
      if (/^image\//.test(f.type)) { const b = await shrink(f); pending.push({ name: f.name, kind: "img", blob: b, url: await thumb(b) }); }
      else if (/^text\/|\.(txt|md|csv)$/i.test(f.name)) pending.push({ name: f.name, kind: "text", text: (await f.text()).slice(0, 12000) });
      else if (/\.docx$/i.test(f.name)) { pending.push({ name: f.name, kind: "text", text: await docxText(f) }); }
      else toast(`«${f.name}»: такий формат поки не читається. Зроби фото або скріншот сторінки.`);
    }
  }
  // .docx is a zip with word/document.xml; read it without libraries via DecompressionStream
  async function docxText(f) {
    try { const buf = new Uint8Array(await f.arrayBuffer()); let i = 0; while (i < buf.length - 30) { if (buf[i] === 0x50 && buf[i + 1] === 0x4b && buf[i + 2] === 3 && buf[i + 3] === 4) { const dv = new DataView(buf.buffer, i); const method = dv.getUint16(8, true), csize = dv.getUint32(18, true), nlen = dv.getUint16(26, true), xlen = dv.getUint16(28, true), name = new TextDecoder().decode(buf.slice(i + 30, i + 30 + nlen)), start = i + 30 + nlen + xlen;
          if (name === "word/document.xml") { const data = buf.slice(start, start + csize); let xml; if (method === 0) xml = new TextDecoder().decode(data); else { const ds = new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))); xml = await ds.text(); } return xml.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").slice(0, 12000); }
          i = start + csize; } else i++; } } catch (e) {} return "(не вдалося прочитати файл)";
  }

  const SYS = h => `You are a warm, patient English tutor for Lana, a Ukrainian woman (around A2-B1) who has private lessons with her teacher Наталія. She loves music, web development and drawing.
This is her homework from the teacher. Work through it WITH her, one exercise or item at a time: give her the item, wait for her answer, check it, praise what's right, explain each mistake briefly in Ukrainian (why, the rule), give the correct version, then move on. Never do the whole homework for her at once unless she asks. If she asks for an explanation, explain the rule simply in Ukrainian with 2-3 English examples. If she asks for more practice, make 3-5 NEW similar exercises.
${h.task ? `The homework (as read from her photos/files):\n${h.task}\n` : ""}`;
  const FORMAT = `Return JSON only: {"reply": "your message to Lana (Ukrainian for explanations, English for exercises; use \\n for new lines)", "fixes": [{"wrong": "fragment from Lana's last answer", "right": "correct fragment", "note": "short Ukrainian reason"}], "progress": "short status like 'Вправа 2 · питання 3 з 8' or ''", "words": [{"en": "useful word", "uk": "переклад"}]}. "fixes" is [] when her answer is correct or when she didn't answer an exercise.`;

  EXTRA.homework = host => {
    const hw = HW(); let h = hw.list.find(x => x.id === hw.cur) || null;
    host.innerHTML = `<div class="hw"><aside class="hw-side"><button class="btn accent" id="hwNew" style="width:100%">+ Нове завдання</button><div class="hw-list">${hw.list.map(x => `<button class="hw-it ${h && x.id === h.id ? "on" : ""}" data-h="${x.id}"><b>${esc(x.title || "Завдання")}</b><small>${esc(x.date || "")} · ${x.msgs.length} повідомл.</small></button>`).join("") || `<p class="muted" style="font-size:13px">Тут збиратимуться всі домашки від вчителя.</p>`}</div></aside>
      <section class="hw-main" id="hwMain"></section></div>`;
    const main = $("#hwMain");
    $("#hwNew").onclick = () => { hw.cur = null; persist(); EXTRA.homework(host); };
    host.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { hw.cur = b.dataset.h; persist(); EXTRA.homework(host); });
    h ? chatView(main, h, host) : startView(main, host);
  };

  function attachUI(box, onChange) {
    box.innerHTML = pending.map((p, i) => `<span class="hw-att">${p.kind === "img" ? `<img src="${p.url}" alt="">` : "📄"} ${esc(p.name)} <button data-x="${i}" aria-label="Прибрати">×</button></span>`).join("");
    box.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { pending.splice(+b.dataset.x, 1); attachUI(box, onChange); onChange && onChange(); });
  }

  function startView(main, host) {
    main.innerHTML = `<h1 class="page-h">Домашка з вчителем</h1><p class="muted" style="max-width:62ch">Сфотографуй або завантаж завдання з уроку (фото сторінки, скріншот, .txt чи .docx), або встав текст. AI прочитає його і пройде з тобою кожну вправу: перевірить відповіді, пояснить помилки українською і дасть ще схожих вправ.</p>
      <label class="hw-drop" id="hwDrop"><input type="file" id="hwFile" accept="image/*,.txt,.md,.csv,.docx" multiple hidden><span class="hw-big">📎</span><b>Додати фото або файл</b><span class="muted">або перетягни сюди</span></label>
      <div class="hw-atts" id="hwAtts"></div>
      <textarea id="hwText" rows="5" placeholder="Або встав текст завдання сюди. Можна дописати, що сказав вчитель: «зробити вправи 3 і 5, вивчити слова»…"></textarea>
      <div class="row" style="gap:10px;margin-top:10px"><button class="btn accent" id="hwGo">Почати відпрацювання</button><span class="muted" id="hwSt" style="font-size:13px"></span></div>`;
    const atts = $("#hwAtts"), drop = $("#hwDrop");
    $("#hwFile").onchange = async e => { await addFiles([...e.target.files]); attachUI(atts); e.target.value = ""; };
    drop.ondragover = e => { e.preventDefault(); drop.classList.add("on"); }; drop.ondragleave = () => drop.classList.remove("on");
    drop.ondrop = async e => { e.preventDefault(); drop.classList.remove("on"); await addFiles([...e.dataTransfer.files]); attachUI(atts); };
    $("#hwText").onpaste = async e => { const fs = [...(e.clipboardData && e.clipboardData.files || [])]; if (fs.length) { e.preventDefault(); await addFiles(fs); attachUI(atts); } };
    attachUI(atts);
    $("#hwGo").onclick = async () => {
      const text = $("#hwText").value.trim(); if (!text && !pending.length) { toast("Додай фото, файл або текст завдання"); return; }
      const st = $("#hwSt"), btn = $("#hwGo"); btn.disabled = true; st.textContent = "Читаю завдання…";
      try {
        const imgs = pending.filter(p => p.kind === "img").map(p => p.blob), texts = pending.filter(p => p.kind === "text").map(p => `--- ${p.name} ---\n${p.text}`).join("\n\n");
        if (imgs.length && !(await imagesOk())) { st.textContent = "Фото тут поки не читаються. Встав текст завдання або спробуй ще раз пізніше."; btn.disabled = false; return; }
        const r = await L.ai(`Lana is sending her English homework from her private teacher. ${imgs.length ? `There ${imgs.length > 1 ? "are " + imgs.length + " photos" : "is a photo"} of it attached.` : ""}
${texts ? "Files:\n" + texts + "\n" : ""}${text ? "Her note / pasted text:\n" + text + "\n" : ""}
Read everything carefully. Return JSON only: {"title": "short title in Ukrainian (2-5 words)", "task": "a faithful plain-text transcription of all exercises and instructions (keep numbering, gaps as ___, options, word lists)", "summary_uk": "1-2 sentences in Ukrainian: what the homework is about and which grammar/vocabulary it practises", "first": "your first chat message to Lana in Ukrainian: say what you see (exercises list) and give her the FIRST item to do"}`, { modelTier: "default", images: imgs.length ? imgs : undefined });
        const hw = HW(), h = { id: uid(), date: new Date().toLocaleDateString("uk-UA", { day: "numeric", month: "short" }), title: r.title || "Домашка", task: String(r.task || text).slice(0, 15000), summary: r.summary_uk || "", thumbs: pending.filter(p => p.url).map(p => p.url).slice(0, 4), msgs: [{ r: "ai", t: String(r.first || "Готово! Почнімо з першої вправи.") }] };
        hw.list.unshift(h); hw.list = hw.list.slice(0, 40); hw.cur = h.id; pending = []; persist(); EXTRA.homework(host);
      } catch (e) { st.textContent = e && e.code === "unavailable" ? "AI тут недоступний. Відкрий сторінку в claude.ai." : "Не вдалося прочитати. Спробуй ще раз або встав текст."; btn.disabled = false; }
    };
  }

  function chatView(main, h, host) {
    main.innerHTML = `<div class="hw-head"><div><h1 class="page-h" style="font-size:clamp(20px,2.4vw,28px)">${esc(h.title)}</h1>${h.summary ? `<p class="muted" style="margin:2px 0 0;font-size:13px">${esc(h.summary)}</p>` : ""}</div>
      <div class="row" style="gap:6px">${(h.thumbs || []).map(u => `<img class="hw-th" src="${u}" alt="Фото завдання">`).join("")}<button class="btn small ghost" id="hwTask">Текст завдання</button><button class="btn small ghost" id="hwDel" title="Видалити">🗑</button></div></div>
      <pre class="hw-task" id="hwTaskBox" hidden>${esc(h.task || "")}</pre>
      <div class="row hw-quick"><button class="wchip" data-q="Поясни, будь ласка, правило з цього завдання простими словами.">📘 Поясни правило</button><button class="wchip" data-q="Дай мені ще 5 схожих вправ для практики.">➕ Ще схожі вправи</button><button class="wchip" data-q="Перейдімо до наступної вправи.">⏭ Наступна вправа</button><button class="wchip" data-q="Підсумуй, будь ласка, мої помилки в цій домашці і що варто повторити.">📝 Підсумок помилок</button></div>
      <div class="msgs hw-msgs" id="hwMsgs" aria-live="polite"></div>
      <div class="hw-atts" id="hwAtts"></div>
      <form class="composer" id="hwF"><label class="micbtn" title="Додати фото або файл" style="cursor:pointer">📎<input type="file" id="hwFile" accept="image/*,.txt,.md,.csv,.docx" multiple hidden></label><button type="button" class="micbtn" id="hwMic" aria-label="Говорити" ${L.hasMic && L.hasMic() ? "" : "hidden"}>${L.MIC || "🎤"}</button><textarea id="hwT" rows="1" placeholder="Твоя відповідь або питання… (Enter — надіслати)"></textarea><button class="micbtn" style="background:var(--grad);color:var(--acc-ink);border:0" aria-label="Надіслати">➤</button></form>`;
    const M = $("#hwMsgs"), T = $("#hwT"), atts = $("#hwAtts");
    const draw = () => { M.innerHTML = h.msgs.map((m, k) => m.r === "me" ? `<div class="msg me">${esc(m.t)}${m.att ? `<div class="muted" style="font-size:12px">📎 ${esc(m.att)}</div>` : ""}</div>${m.fix && m.fix.length ? `<div class="fixes">${m.fix.map(f => `<div><s>${esc(f.wrong)}</s> → <ins>${esc(f.right)}</ins>${f.note ? ` <span class="muted">· ${esc(f.note)}</span>` : ""}</div>`).join("")}</div>` : ""}`
        : `<div class="msg ai">${m.p ? `<div class="hw-prog">${esc(m.p)}</div>` : ""}<div style="white-space:pre-wrap;line-height:1.55">${esc(m.t)}</div><div class="row" style="gap:6px;margin-top:6px"><button class="mini" data-say="${k}" aria-label="Озвучити">🔊</button>${m.w && m.w.length ? m.w.map(w => `<button class="wchip" data-add="${esc(w.en)}" data-uk="${esc(w.uk)}">+ ${esc(w.en)} <small>${esc(w.uk)}</small></button>`).join("") : ""}</div></div>`).join(""); M.scrollTop = M.scrollHeight; };
    draw();
    $("#hwTask").onclick = () => { const b = $("#hwTaskBox"); b.hidden = !b.hidden; };
    $("#hwDel").onclick = () => { if (!confirm("Видалити цю домашку з усіма повідомленнями?")) return; const hw = HW(); hw.list = hw.list.filter(x => x !== h); hw.cur = null; persist(); EXTRA.homework(host); };
    $("#hwFile").onchange = async e => { await addFiles([...e.target.files]); attachUI(atts); e.target.value = ""; };
    const send = async text => {
      text = text.trim(); if (!text && !pending.length) return;
      const imgs = pending.filter(p => p.kind === "img").map(p => p.blob), texts = pending.filter(p => p.kind === "text").map(p => `--- ${p.name} ---\n${p.text}`).join("\n\n"), attName = pending.map(p => p.name).join(", ");
      if (imgs.length && !(await imagesOk())) { toast("Фото тут поки не читаються, напиши відповідь текстом"); return; }
      h.msgs.push({ r: "me", t: text || "(фото)", att: attName || undefined }); pending = []; attachUI(atts); persist(); draw();
      const wait = document.createElement("div"); wait.className = "typing"; wait.textContent = "Перевіряю…"; M.appendChild(wait); M.scrollTop = M.scrollHeight;
      const hist = h.msgs.slice(-20).map(m => (m.r === "me" ? "Lana: " : "Tutor: ") + m.t).join("\n");
      try {
        const r = await L.ai(`${SYS(h)}\nConversation so far:\n${hist}\n${texts ? "\nShe also attached files:\n" + texts : ""}${imgs.length ? "\nShe attached a photo (probably her written answers or another page): read it and check it." : ""}\n\nReply to Lana's last message. ${FORMAT}`, { modelTier: "default", images: imgs.length ? imgs : undefined });
        wait.remove(); const me = h.msgs[h.msgs.length - 1]; me.fix = Array.isArray(r.fixes) ? r.fixes.filter(f => f && f.wrong && f.right).slice(0, 6) : [];
        h.msgs.push({ r: "ai", t: String(r.reply || "…"), p: r.progress || "", w: Array.isArray(r.words) ? r.words.filter(w => w && w.en).slice(0, 3) : [] }); h.msgs = h.msgs.slice(-120); persist(); draw(); A.bump && A.bump("chat");
      } catch (e) { wait.textContent = e && e.code === "unavailable" ? "AI тут недоступний." : "Не вдалося отримати відповідь. Спробуй ще раз."; }
    };
    $("#hwF").onsubmit = e => { e.preventDefault(); const t = T.value; T.value = ""; send(t); };
    T.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#hwF").requestSubmit(); } };
    T.onpaste = async e => { const fs = [...(e.clipboardData && e.clipboardData.files || [])]; if (fs.length) { e.preventDefault(); await addFiles(fs); attachUI(atts); } };
    main.querySelector(".hw-quick").onclick = e => { const b = e.target.closest("[data-q]"); if (b) send(b.dataset.q); };
    M.onclick = e => { const s = e.target.closest("[data-say]"); if (s && L.sayOne) { const t = h.msgs[s.dataset.say].t.replace(/[Ѐ-ӿ][^\n]*/g, " ").trim(); L.sayOne(t || h.msgs[s.dataset.say].t, (A.mascotVoice && A.mascotVoice()[0]) || "buttery"); }
      const a = e.target.closest("[data-add]"); if (a && addWord) { addWord(a.dataset.add, a.dataset.uk); a.classList.add("on"); } };
    if (L.bindMic) L.bindMic($("#hwMic"), { partial: t => { T.value = t; }, done: t => { T.value = t; T.focus(); } });
    attachUI(atts);
  }

  if (HUBS && HUBS.practice && !HUBS.practice.some(([id]) => id === "homework")) HUBS.practice.splice(1, 0, ["homework", "Домашка з вчителем"]);

  const css = document.createElement("style"); css.textContent = `
  .chatbox { max-width: none !important; height: calc(100vh - 215px) !important; min-height: 460px; } .chatbox .msgs { max-height: none !important; }
  .hw { display: grid; grid-template-columns: 240px 1fr; gap: 18px; height: calc(100vh - 190px); min-height: 520px; } @media (max-width: 860px) { .hw { grid-template-columns: 1fr; height: auto; } .hw-side { max-height: 180px; } }
  .hw-side { display: flex; flex-direction: column; gap: 10px; min-height: 0; } .hw-list { display: flex; flex-direction: column; gap: 6px; overflow: auto; }
  .hw-it { text-align: left; padding: 10px 12px; border-radius: 14px; border: 1px solid var(--line-soft, rgba(255,255,255,.12)); background: var(--glass-in, rgba(255,255,255,.05)); color: inherit; cursor: pointer; display: flex; flex-direction: column; gap: 2px; } .hw-it.on { border-color: #f472b6; } .hw-it small { opacity: .6; font-size: 11.5px; }
  .hw-main { display: flex; flex-direction: column; gap: 10px; min-height: 0; } .hw-msgs { flex: 1; max-height: none !important; min-height: 200px; }
  .hw-drop { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 26px; border-radius: 22px; border: 2px dashed rgba(255,255,255,.25); cursor: pointer; text-align: center; } .hw-drop.on, .hw-drop:hover { border-color: #f472b6; background: rgba(244,114,182,.08); } .hw-big { font-size: 34px; }
  .hw-main textarea#hwText { width: 100%; border-radius: 18px; border: 1px solid var(--line, rgba(255,255,255,.2)); background: rgba(255,255,255,.06); color: inherit; font: inherit; padding: 12px 14px; resize: vertical; }
  .hw-atts { display: flex; flex-wrap: wrap; gap: 6px; } .hw-att { display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px; border-radius: 12px; background: rgba(255,255,255,.08); font-size: 12px; } .hw-att img { width: 34px; height: 34px; object-fit: cover; border-radius: 8px; } .hw-att button { border: 0; background: none; color: inherit; cursor: pointer; font-size: 16px; }
  .hw-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; } .hw-th { width: 40px; height: 40px; object-fit: cover; border-radius: 10px; border: 1px solid rgba(255,255,255,.2); }
  .hw-task { white-space: pre-wrap; max-height: 30vh; overflow: auto; padding: 12px 14px; border-radius: 16px; background: rgba(0,0,0,.25); font: 13px/1.5 Inter, sans-serif; margin: 0; } .hw-quick { gap: 6px; flex-wrap: wrap; }
  .hw-prog { font-size: 11.5px; color: #fde68a; margin-bottom: 4px; }
  `; document.head.appendChild(css);
  if (/^#(homework|chat)/.test(location.hash)) setTimeout(() => dispatchEvent(new HashChangeEvent("hashchange")), 0);
})();

/* ---------- ONE PAGE «Уроки з тічером» (Lana 12-19 06:43: «Домашка з вчителем і уроки з тічером мають бути поєднані») ----------
   «Домашка» is no longer its own menu row: it is the second tab of «Уроки з тічером» (#teacher~hw). Old #homework links lead there. */
(function () {
  const A = window.APP; if (!A) return;
  const run = () => {
    const E = A.EXTRA, hwView = E.homework, tView = E.teacher; if (!hwView || !tView || tView.__merged) return;
    const tabs = cur => `<div class="tc-tabs" role="tablist"><button role="tab" data-go="teacher" aria-pressed="${cur === "t"}">Уроки</button><button role="tab" data-go="teacher~hw" aria-pressed="${cur === "hw"}">Домашка</button></div>`;
    const merged = (host, arg) => {
      if (arg === "hw") {
        host.innerHTML = `<div class="unit-head tc-hw-head"><div><h1 class="page-h">Уроки з тічером</h1></div></div>${tabs("hw")}<div id="tcHw"></div>`;
        hwView(host.querySelector("#tcHw"));
        const h = host.querySelector("#tcHw h1.page-h"); if (h) h.classList.add("tc-hw-h");
        return;
      }
      const r = tView(host, arg);
      if (!arg && !host.querySelector(".tc-tabs")) { // phone: tabs right under the page header (same place on both tabs); desktop: under the title
        const head = host.querySelector(".unit-head"), phone = matchMedia("(max-width: 720px)").matches;
        if (head) head.insertAdjacentHTML(phone ? "beforebegin" : "afterend", tabs("t")); }
      return r;
    };
    merged.__merged = true; E.teacher = merged;
    // homework renders itself again after each action: keep it inside the tab
    E.homework = host => (host && host.id === "tcHw") ? hwView(host) : setTimeout(() => A.go("teacher~hw"), 0);
    const strip = l => { for (let i = l.length - 1; i >= 0; i--) if (String(l[i][0]).split("~")[0] === "homework") l.splice(i, 1); };
    try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => strip(g[1]))); } catch (e) {}
    try { Object.values(A.HUBS || {}).forEach(strip); } catch (e) {}
    try { Object.values(A.NAV.SECTIONS).forEach(sec => sec.groups.forEach(g => g[1].forEach(r => { if (r[0] === "teacher") r[3] = "наші уроки, слова й домашка"; }))); } catch (e) {}
    if (/^#homework/.test(location.hash)) A.go("teacher~hw");
  };
  addEventListener("hashchange", () => { if (/^#homework/.test(location.hash)) { run(); A.go("teacher~hw"); } });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else setTimeout(run, 0);
  const st = document.createElement("style");
  st.textContent = `
  .tc-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; margin: 0 0 16px; max-width: 420px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
  .tc-tabs button { min-height: 40px; border: 0; border-radius: 999px; background: none; color: inherit; font: 600 14px Inter, sans-serif; cursor: pointer; }
  .tc-tabs button[aria-pressed="true"] { background: linear-gradient(135deg, #a78bfa, #5eead4); color: #14112a; }
  #tcHw .tc-hw-h { display: none; }
  [data-go="homework"], [data-go^="homework~"] { display: none !important; }
  .tc-hw-head .page-h { margin-top: 0; }
  @media (max-width: 720px) { .tc-tabs { max-width: none; } .tc-hw-head { display: none !important; } }`;
  document.head.appendChild(st);
})();
