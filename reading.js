/* reading.js — «Тексти»: reading and listening tasks on texts A1–C2.
   Page #reading (tabs Читання / Слухання), also inside the city: Бібліотека (reading) and Радіо-студія (listening).
   Every word of a text is tappable (word card). After each answer: an explanation that quotes the text. */
(() => {
  const A = window.APP; if (!A || !window.READ_TEXTS) return;
  const { esc, EXTRA } = A, $ = (s, r = document) => r.querySelector(s);
  const T = window.READ_TEXTS, LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const KIND = { main: "🎯 Головна думка", tf: "✅ Правда чи ні", find: "🔎 Знайди слово", detail: "📌 Деталі", mean: "💡 Значення", why: "🤔 Чому" };
  const LCOL = { A1: "#facc15", A2: "#fb923c", B1: "#f87171", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const myLv = () => { try { return (A.gLevel && A.gLevel()) || JSON.parse(localStorage.getItem("lana-glevel") || '"A1"') || "A1"; } catch (e) { return "A1"; } };
  const st = () => { const S = A.S; S.reading = S.reading || {}; return S.reading; };
  const best = (id, mode) => (st()[id] || {})[mode];
  const sents = s => String(s).match(/[^.!?]+[.!?]+["”]?|\S[^.!?]*$/g) || [s];
  const textHTML = t => `<div class="rd-text">${t.text.split(/\n+/).map(p => `<p>${sents(p).map(x => `<span class="sent" data-s="${esc(x.trim())}">${A.tokenize(x)}</span>`).join("")}</p>`).join("")}</div>`;
  /* Lana 12-17 22:39: read-aloud can be PAUSED and continued, and it stops as soon as you leave the text.
     The text is spoken in short pieces (~1–3 sentences); pause stops the voice and remembers the piece, ▶ goes on from it. */
  let saying = 0; const POS = {};
  const pieces = text => { const out = []; let cur = ""; (String(text).match(/[^.!?]+[.!?]+["”’']?|\S[^.!?]*$/g) || [text]).forEach(x => { if ((cur + x).length > 260 && cur) { out.push(cur.trim()); cur = ""; } cur += x; }); if (cur.trim()) out.push(cur.trim()); return out; };
  const hush = () => { try { window.hushAll && window.hushAll(); } catch (e) {} };
  const label = (b, st) => { if (!b) return; if (!b.dataset.l) b.dataset.l = b.innerHTML; b.innerHTML = st === "play" ? "⏸ Пауза" : st === "paused" ? "▶ Продовжити" : b.dataset.l; };
  function stopVoice() { saying++; hush(); document.querySelectorAll(".rd-play.on").forEach(b => { b.classList.remove("on"); label(b, POS[b.dataset.k] ? "paused" : ""); }); }
  async function voice(text, slow, btn) {
    const key = (slow ? "s|" : "n|") + text.length + "|" + text.slice(0, 40);
    if (btn) btn.dataset.k = key;
    if (btn && btn.classList.contains("on")) { stopVoice(); return; } // second tap = pause
    stopVoice(); const my = saying; if (btn) { btn.classList.add("on"); label(btn, "play"); }
    const v = A.MASCOT ? A.MASCOT.voice() : ["buttery", 1], ps = pieces(text);
    let i = POS[key] || 0; if (i >= ps.length) i = 0;
    for (; i < ps.length; i++) {
      POS[key] = i;
      try { await (slow && A.L && A.L.sayOne ? A.L.sayOne(ps[i], v[0], .75) : A.speak(ps[i], false)); } catch (e) {}
      if (my !== saying || !(btn ? btn.isConnected : true)) { if (btn && !btn.isConnected) { delete POS[key]; hush(); } return; }
    }
    delete POS[key]; if (btn) { btn.classList.remove("on"); label(btn, ""); }
  }
  addEventListener("hashchange", () => { if (document.querySelector(".rd-play.on")) stopVoice(); });

  /* ---------- book helpers: covers, stickers, pages ---------- */
  const hueOf = id => { let x = 0; for (const c of id) x = (x * 31 + c.charCodeAt(0)) % 360; return x; };
  const EMO = { cat:"🐈",cats:"🐈",dog:"🐕",bear:"🐻",fox:"🦊",bird:"🐦",birds:"🐦",owl:"🦉",rabbit:"🐇",horse:"🐎",fish:"🐟",dragon:"🐉",dragons:"🐉",giraffe:"🦒",goat:"🐐",puffins:"🐧",
    music:"🎵",song:"🎶",songs:"🎶",piano:"🎹",guitar:"🎸",drums:"🥁",bass:"🎸",sing:"🎤",sang:"🎤",band:"🎤",concert:"🎼",violin:"🎻",radio:"📻",
    paint:"🎨",paints:"🎨",painted:"🎨",painter:"🎨",drew:"✏️",draw:"✏️",drawing:"✏️",pencils:"✏️",brush:"🖌️",picture:"🖼️",pictures:"🖼️",mural:"🧱",wall:"🧱",
    computer:"💻",laptop:"💻",website:"🌐",code:"💻",app:"📱",phone:"📱",screen:"🖥️",robot:"🤖",button:"🔘",email:"📧",
    rain:"🌧️",raining:"🌧️",snow:"❄️",winter:"⛄",sun:"☀️",sunny:"☀️",moon:"🌙",star:"⭐",stars:"⭐",sky:"🌌",clouds:"☁️",sea:"🌊",lake:"🏞️",river:"🏞️",beach:"🏖️",mountain:"⛰️",mountains:"⛰️",forest:"🌲",tree:"🌳",trees:"🌳",flower:"🌸",flowers:"🌸",garden:"🌿",island:"🏝️",fire:"🔥",ice:"🧊",
    tea:"🍵",coffee:"☕",cake:"🍰",cakes:"🍰",bread:"🍞",pancakes:"🥞",pizza:"🍕",soup:"🍲",milk:"🥛",honey:"🍯",eggs:"🥚",tomatoes:"🍅",dumplings:"🥟",cookies:"🍪",chocolate:"🍫",
    house:"🏠",flat:"🏢",city:"🏙️",town:"🏘️",village:"🏡",shop:"🏪",bakery:"🥐",school:"🏫",library:"📚",hospital:"🏥",palace:"🏰",tower:"🗼",lighthouse:"🗼",bridge:"🌉",café:"☕",office:"🏢",kitchen:"🍳",garage:"🚗",
    book:"📖",books:"📚",letter:"✉️",letters:"✉️",envelope:"✉️",notebook:"📓",notebooks:"📓",map:"🗺️",maps:"🗺️",key:"🗝️",clock:"🕰️",umbrella:"☂️",lantern:"🏮",mirror:"🪞",shoes:"👟",gift:"🎁",present:"🎁",boat:"⛵",bus:"🚌",train:"🚆",car:"🚗",sledge:"🛷",candle:"🕯️",
    birthday:"🎂",heart:"❤️",love:"❤️",friends:"🤝",friend:"🤝",baby:"👶",grandmother:"👵",grandma:"👵",grandpa:"👴",doctor:"🩺",teacher:"👩‍🏫",ghost:"👻",king:"👑",chess:"♟️",money:"💰",silver:"🥈",gold:"🥇",run:"🏃",running:"🏃",dream:"💭",dreams:"💭",night:"🌃",morning:"🌅", sword:"⚔️",swords:"⚔️",blade:"🗡️",monster:"👹",monsters:"👹",spirit:"👻",hunter:"🏹",wolf:"🐺",sheep:"🐑",neon:"🌃",hacker:"💻",netrunner:"🧠",drone:"🛸",implants:"🦾",noodle:"🍜",jungle:"🌴",crocodile:"🐊",plane:"✈️",camera:"📷",stream:"📡",microphone:"🎙️",palm:"🌴",cars:"🏎️",trailer:"🎬",dome:"⛪",rooftops:"🏘️",cathedral:"⛪",straw:"🌾",notebook:"📓",preacher:"📜",game:"🎮",games:"🎮",controller:"🎮",radio:"📻",tower:"🗼" };
  function stick(text, n) { const seen = new Set(), out = []; (String(text).toLowerCase().match(/[a-zé']+/g) || []).forEach(w => { const e = EMO[w]; if (e && !seen.has(e) && out.length < n) { seen.add(e); out.push([w, e]); } }); return out; }
  function pages(t) {
    const out = []; let cur = [], n = 0, LIM = 78;
    t.text.split(/\n+/).forEach(par => { let p = []; sents(par).forEach(x => { const c = x.split(/\s+/).length; if (n + c > LIM && n > 25) { if (p.length) cur.push(p.join(" ")); out.push(cur); cur = []; p = []; n = 0; } p.push(x.trim()); n += c; }); if (p.length) cur.push(p.join(" ")); });
    if (cur.length) out.push(cur); return out;
  }
  function pageHTML(t, paras, k, total) {
    const st = stick(paras.join(" "), 3);
    return `<div class="bk-pg"><div class="bk-vig">${st.length ? st.map((e, i) => `<button class="bk-st" data-say="${esc(e[0])}" style="--k:${i}"><i>${e[1]}</i><small>${esc(e[0])}</small></button>`).join("") : `<span class="bk-orn">${t.emo}</span>`}</div>
      <div class="bk-txt">${paras.map((p, i) => `<p${k === 0 && i === 0 ? ' class="bk-dc"' : ""}>${sents(p).map(x => `<span class="sent" data-s="${esc(x.trim())}">${A.tokenize(x)}</span>`).join("")}</p>`).join("")}</div>
      <div class="bk-foot"><span>${k + 1}</span>${k + 1 === total ? `<b>The End ✨</b>` : ""}</div></div>`;
  }
  function coverHTML(t) {
    const st = stick(t.text, 6);
    return `<div class="bk-pg bk-cover ${t.genre ? "gn-" + t.genre : ""}">${A.COVER ? `<div class="cv-pic cv-big">${A.COVER(t)}</div>` : `<div class="cv-sky">${st.map((e, i) => `<u style="--k:${i}">${e[1]}</u>`).join("")}<i>${t.emo}</i></div>`}<span class="rd-badge">${t.lvl}</span><h2>${esc(t.title)}</h2><p>${t.story ? "Історія для читання" : "Текст для читання"} · ${t.text.split(/\s+/).length} слів</p><small>Гортай сторінки ›  Торкнись слова, щоб побачити переклад</small></div>`;
  }
  /* the book widget: cover + pages, one page on phone, a spread on wide screens */
  function book(host, t, onEnd) {
    const P = pages(t), all = [coverHTML(t)].concat(P.map((p, k) => pageHTML(t, p, k, P.length))); let at = 0;
    const wide = () => host.clientWidth > 760, step = () => wide() ? 2 : 1;
    host.innerHTML = `<div class="bk"><div class="bk-stage"></div><div class="bk-nav"><button class="bk-b" data-b="prev" aria-label="Попередня сторінка">‹</button><div class="bk-mid"><span class="bk-num"></span><div class="bk-bar"><i></i></div></div><button class="bk-b say" data-b="say" aria-label="Прочитати сторінку вголос">🔊</button><button class="bk-b" data-b="next" aria-label="Наступна сторінка">›</button></div></div>`;
    const stage = host.querySelector(".bk-stage");
    const show = dir => {
      const s = step(); at = Math.max(0, Math.min(at, all.length - 1)); if (s === 2) at -= at % 2;
      stage.className = "bk-stage" + (s === 2 ? " spread" : "") + (dir ? " turn-" + dir : "");
      stage.innerHTML = all.slice(at, at + s).join("") + (s === 2 && at + 1 >= all.length ? '<div class="bk-pg bk-blank"></div>' : "");
      const last = at + s >= all.length; host.querySelector(".bk-num").textContent = at === 0 ? (s === 2 ? `Обкладинка · сторінка 1 з ${P.length}` : "Обкладинка") : `Сторінка ${at}${s === 2 && at + 1 < all.length ? "–" + (at + 1) : ""} з ${P.length}`;
      host.querySelector(".bk-bar i").style.width = Math.round(Math.min(1, (at + s) / all.length) * 100) + "%";
      host.querySelector('[data-b="prev"]').disabled = at === 0;
      const nx = host.querySelector('[data-b="next"]'); nx.textContent = last && onEnd ? "✓" : "›"; nx.classList.toggle("end", !!(last && onEnd)); nx.disabled = last && !onEnd;
      void stage.offsetWidth;
    };
    const go = d => { const s = step(); if (d > 0 && at + s >= all.length) { if (onEnd) onEnd(); return; } at += d * s; saying++; show(d > 0 ? "next" : "prev"); };
    host.querySelector(".bk").onclick = e => {
      const b = e.target.closest("[data-b]"); if (b) { if (b.dataset.b === "prev") go(-1); else if (b.dataset.b === "next") go(1); else { const txt = [...stage.querySelectorAll(".bk-txt")].map(x => x.textContent).join(" ") || t.title; voice(txt, false, b); } return; }
      const st = e.target.closest(".bk-st"); if (st) { A.speak(st.dataset.say, false); st.classList.remove("pop"); void st.offsetWidth; st.classList.add("pop"); return; }
      if (e.target.closest(".bk-cover")) go(1);
    };
    let x0 = null; stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true });
    host.tabIndex = -1; host.onkeydown = e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    show(); return { show };
  }

  /* ---------- list ---------- */
  function list(box, mode, opts = {}) {
    const gq0 = box.closest(".gq"); if (gq0) gq0.classList.remove("rd-wide");
    const lv = opts.lv || myLv(), kind = opts.kind || "story", byLv = T.filter(t => t.lvl === lv), games = T.filter(t => t.game), items = kind === "game" ? games : byLv.filter(t => kind === "story" ? t.story && !t.game : !t.story);
    box.innerHTML = `${opts.city ? "" : `<div class="rd-tabs"><button data-mode="read" aria-pressed="${mode === "read"}">📖 Читання</button><button data-mode="listen" aria-pressed="${mode === "listen"}">🎧 Слухання</button></div>`}
      <p class="rd-lead">${mode === "read" ? "Прочитай текст і виконай 6 завдань: головна думка, правда чи ні, знайти слово, деталі, значення. Натисни на будь-яке слово, щоб побачити переклад." : "Персонаж прочитає текст, а ти відповідаєш на питання. Текст з'явиться в кінці. Можна слухати скільки завгодно разів, повільно теж."}</p>
      <div class="rd-lv">${LV.map(l => `<button data-lv="${l}" style="--c:${LCOL[l]}" aria-pressed="${l === lv}">${l}</button>`).join("")}</div>
      <div class="rd-kinds"><button data-kind="story" aria-pressed="${kind === "story"}">🧚 Історії й казки <b>${byLv.filter(t => t.story && !t.game).length}</b></button><button data-kind="game" class="k-game" aria-pressed="${kind === "game"}">🎮 Світи ігор <b>${games.length}</b></button><button data-kind="short" aria-pressed="${kind === "short"}">📄 Короткі тексти <b>${byLv.filter(t => !t.story).length}</b></button></div>
      ${kind === "game" ? `<p class="rd-gnote">Історії в стилі популярних ігор: велике місто як у GTA 6, мисливці на чудовиськ як у «Відьмаку», неоновий кіберпанк, дикий острів як у Far Cry, паркур історією як в Assassin's Creed. Усі герої й сюжети тут власні. Усі рівні разом, рівень видно на обкладинці.</p>` : ""}
      <div class="rd-shelf">${items.map((t, n) => { const b = best(t.id, mode), wc = t.text.split(/\s+/).length; return `<button class="rd-card rd-book ${t.genre ? "gn-" + t.genre : ""}" data-id="${t.id}" style="--c:${LCOL[t.lvl]};--h:${hueOf(t.id)}"><span class="cv-pic">${A.COVER ? A.COVER(t) : `<i>${t.emo}</i>`}<span class="cv-lv">${t.lvl}</span>${t.game ? '<span class="cv-gm">🎮 світ гри</span>' : ""}</span><span class="cv-t"><b>${esc(t.title)}</b><span class="cv-meta"><small>${wc} слів · ~${Math.max(1, Math.round(wc / 120))} хв</small><em class="${b == null ? "" : b >= 5 ? "ok" : "mid"}">${b == null ? "✨ нова" : `✓ ${b}/6`}</em></span></span></button>`; }).join("")}</div>`;
    box.onclick = e => {
      const m = e.target.closest("[data-mode]"); if (m) return list(box, m.dataset.mode, opts);
      const k = e.target.closest("[data-kind]"); if (k) return list(box, mode, Object.assign({}, opts, { kind: k.dataset.kind }));
      const l = e.target.closest("[data-lv]"); if (l) return list(box, mode, Object.assign({}, opts, { lv: l.dataset.lv }));
      const c = e.target.closest(".rd-card"); if (c) return run(box, T.find(t => t.id === c.dataset.id), mode, opts);
    };
  }

  /* ---------- runner ---------- */
  function run(box, t, mode, opts = {}) {
    let i = 0, right = 0, plays = 0, phase = mode === "read" && !opts.noBook ? "book" : "q"; const res = [];
    /* Lana 12-17 22:40: tasks keep their place. Leave the text (or the app) and come back: you continue at the same task
       with the same answers. Saved in S.rdrun["<id>|<mode>"] = { i, right, res, phase }, removed when the result is shown. */
    const SK = t.id + "|" + mode, RUNS = () => (A.S.rdrun = A.S.rdrun || {});
    { const sv = RUNS()[SK]; if (sv && sv.i < t.q.length) { i = sv.i; right = sv.right; res.push(...(sv.res || [])); phase = sv.phase || "q"; } }
    const saving = () => save();
    const save = () => { RUNS()[SK] = { i, right, res: res.slice(), phase }; try { A.persist(); } catch (e) {} };
    try { A.HIST && A.HIST.touch(`rd:${t.id}:${mode === "listen" ? "listen" : "read"}`); } catch (e) {}
    box.onclick = null; box.innerHTML = ""; const gq = box.closest(".gq"); if (gq) gq.classList.add("rd-wide"); if (opts.city) { const n = box.parentElement && box.parentElement.querySelector(".gq-npc"); if (n) n.remove(); }
    const head = () => `<div class="rd-head" style="--c:${LCOL[t.lvl]}"><button class="rd-back" type="button">‹ Усі тексти</button><span class="rd-badge">${t.lvl}</span><b>${t.emo} ${esc(t.title)}</b></div>`;
    const media = () => mode === "read"
      ? `<div class="rd-tools"><button class="rd-play rd-ob" data-a="book">📖 Відкрити книжку</button><button class="rd-play" data-a="all">🔊 Прочитати все</button><button class="rd-play" data-a="slow">🐢 Повільно</button></div><div class="rd-bookbox" hidden></div>`
      : `<div class="rd-radio"><div class="rd-wave">${"<i></i>".repeat(18)}</div><div class="rd-tools"><button class="rd-play big" data-a="all">▶ Слухати</button><button class="rd-play" data-a="slow">🐢 Повільно</button></div><small>Прослухано: <b id="rdPlays">${plays}</b> · текст з'явиться після завдань</small><button class="rd-peek" data-a="peek">👀 Підглянути текст</button><div class="rd-peekbox" hidden>${textHTML(t)}</div></div>`;
    const draw = () => {
      if (phase === "book") { box.innerHTML = head() + `<div class="rd-bookwrap"></div><p class="rd-hint">Прочитай книжку до кінця, а потім будуть 6 завдань. Торкнись слова, щоб побачити переклад, а наліпки вгорі сторінки скажуть слово вголос.</p>`;
        $(".rd-back", box).onclick = () => { stopVoice(); list(box, mode, opts); };
        book($(".rd-bookwrap", box), t, () => { phase = "q"; saving(); saying++; draw(); const q = box.querySelector(".rd-qbox"); q && q.scrollIntoView && q.scrollIntoView({ block: "start", behavior: "smooth" }); }); return; }
      if (i >= t.q.length) return finish();
      const q = t.q[i], opts2 = q[2];
      // the text / book / voice stay as they are between tasks (only the task box changes), so an open book or a playing voice is not cut off
      let qw = box.querySelector(":scope > .rd-qwrap"); if (!qw) { box.innerHTML = head() + `<div class="rd-mwrap">${media()}</div><div class="rd-qwrap"></div>`; bind(); qw = box.querySelector(":scope > .rd-qwrap"); }
      qw.innerHTML = `<div class="rd-qbox"><div class="rd-dots">${t.q.map((_, k) => `<i class="${k < i ? (res[k] ? "ok" : "no") : k === i ? "cur" : ""}"></i>`).join("")}</div>
        <span class="rd-kind">${KIND[q[0]] || ""} · ${i + 1}/${t.q.length}</span><div class="rd-q gq-q">${esc(q[1])}</div>
        <div class="rd-opts">${opts2.map((o, j) => `<button class="rd-opt gq-opt" data-j="${j}">${esc(o)}</button>`).join("")}</div><div class="rd-next"></div></div>`;
      const qb = $(".rd-qbox", box); let sel = -1;
      qb.querySelector(".rd-opts").onclick = e => { const b = e.target.closest(".rd-opt"); if (!b || qb.dataset.lock) return; sel = +b.dataset.j; qb.querySelectorAll(".rd-opt").forEach(x => x.classList.toggle("sel", x === b)); { const tx = b.textContent.trim(); if (/[a-z]/i.test(tx) && !/[а-яіїєґ]/i.test(tx)) A.speak(tx, false); }
        qb.querySelector(".rd-next").innerHTML = `<button class="btn accent rd-check">Перевірити</button>`;
        qb.querySelector(".rd-check").onclick = () => { qb.dataset.lock = 1; const ok = sel === q[3]; if (ok) right++; res.push(ok); i++; save(); i--;
          qb.querySelectorAll(".rd-opt").forEach((x, j) => { x.classList.remove("sel"); if (j === q[3]) x.classList.add("ok"); else if (j === sel) x.classList.add("no"); });
          qb.querySelector(".rd-next").innerHTML = `<div class="rd-why ${ok ? "ok" : "no"}"><b>${ok ? "Правильно ✓" : "Неправильно"}</b><span>${esc(q[4] || "")}</span></div><button class="btn accent rd-go">${i + 1 < t.q.length ? "Далі →" : "Результат"}</button>`;
          qb.querySelector(".rd-go").onclick = () => { i++; save(); draw(); qb.scrollIntoView && box.querySelector(".rd-qbox")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }; }; };
    };
    const bind = () => {
      $(".rd-back", box).onclick = () => { stopVoice(); list(box, mode, opts); };
      box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
        const a = b.dataset.a;
        if (a === "all" || a === "slow") { voice(t.text, a === "slow", b); if (mode === "listen") { plays++; const p = $("#rdPlays", box); if (p) p.textContent = plays; } }
        if (a === "book") { const bb = $(".rd-bookbox", box); bb.hidden = !bb.hidden; b.textContent = bb.hidden ? "📖 Відкрити книжку" : "📕 Закрити книжку"; if (!bb.hidden && !bb.firstChild) book(bb, t, null); return; }
        if (a === "peek") { const pb = $(".rd-peekbox", box); pb.hidden = !pb.hidden; b.textContent = pb.hidden ? "👀 Підглянути текст" : "🙈 Сховати текст"; }
      });
    };
    const finish = () => {
      delete RUNS()[SK];
      const s = st(), was = (s[t.id] || {})[mode]; s[t.id] = Object.assign({}, s[t.id], { [mode]: Math.max(was || 0, right) });
      const coins = right + (right === t.q.length && (was || 0) < t.q.length ? 3 : 0);
      try { if (A.GAME && A.GAME.addCoins) A.GAME.addCoins(coins); } catch (e) {}
      try { A.ANALYSIS && A.ANALYSIS.skill(mode === "read" ? "read" : "listen", right, t.q.length); } catch (e) {}
      A.bump && A.bump(mode === "read" ? "read" : "listen"); A.persist(); A.refreshChrome && A.refreshChrome();
      const nxt = T.filter(x => (t.game ? x.game : x.lvl === t.lvl && !x.game) && x.id !== t.id && !!x.story === !!t.story && best(x.id, mode) == null)[0];
      box.innerHTML = head() + `<div class="rd-res gq-result"><div class="rd-big gq-big">${right} / ${t.q.length}</div><p>${right === t.q.length ? "Ідеально! Усе правильно." : right >= 4 ? "Добре! Подивись пояснення до помилок нижче." : "Гарна спроба! Перечитай текст і спробуй ще раз."} +${coins} 🪙</p></div>
        ${mode === "listen" ? `<div class="rd-lab">Ось текст, який ти слухала. Натисни на слово, щоб побачити переклад:</div>${textHTML(t)}` : ""}
        ${res.some(x => !x) ? `<div class="rd-miss">${t.q.map((q, k) => res[k] ? "" : `<div><b>${esc(q[1])}</b><span>✓ ${esc(q[2][q[3]])}</span><small>${esc(q[4] || "")}</small></div>`).join("")}</div>` : ""}
        <div class="rd-row">${nxt ? `<button class="btn accent" id="rdNext">Наступний текст: ${esc(nxt.title)} →</button>` : ""}<button class="btn ${nxt ? "ghost" : "accent"}" id="rdAgain">Ще раз</button><button class="btn ghost" id="rdOther">${mode === "read" ? "🎧 Цей текст на слух" : "📖 Прочитати цей текст"}</button><button class="btn ghost" id="rdList">Усі тексти</button></div>`;
      $(".rd-back", box).onclick = () => list(box, mode, opts);
      if (nxt) $("#rdNext", box).onclick = () => run(box, nxt, mode, opts);
      $("#rdAgain", box).onclick = () => run(box, t, mode, opts);
      $("#rdOther", box).onclick = () => run(box, t, mode === "read" ? "listen" : "read", opts);
      $("#rdList", box).onclick = () => list(box, mode, opts);
    };
    draw();
  }

  /* ---------- page ---------- */
  EXTRA.reading = (host, arg) => {
    const [mode0, id] = String(arg || "").split("~"), mode = mode0 === "listen" ? "listen" : "read";
    host.innerHTML = `<div class="rd-page"><span class="eyebrow">Читання й аудіювання · ${T.length} текстів A1–C2</span><h1 class="h1">Тексти із завданнями</h1><div id="rdBox"></div></div>`;
    const box = $("#rdBox", host), t = id && T.find(x => x.id === id);
    const KD = { games: "game", stories: "story", short: "short" };
    if (t) run(box, t, mode); else list(box, mode, KD[mode0] ? { kind: KD[mode0] } : {});
  };
  A.READ = { list, run, texts: T };

  const css = document.createElement("style"); css.textContent = `
  .rd-page .h1 { margin: 6px 0 14px; }
  .rd-tabs { display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); margin-bottom: 10px; }
  .rd-tabs button { height: 38px; padding: 0 16px; border-radius: 999px; border: 0; background: none; color: inherit; font: 600 14px Inter, sans-serif; }
  .rd-tabs button[aria-pressed="true"] { background: linear-gradient(135deg, #a78bfa, #f472b6); color: #fff; }
  .rd-lead { font-size: 13.5px; opacity: .8; margin: 4px 0 12px; max-width: 640px; line-height: 1.45; }
  .rd-kinds { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
  .rd-kinds button { height: 36px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: inherit; font: 600 13px Inter, sans-serif; cursor: pointer; }
  .rd-kinds button b { margin-left: 4px; opacity: .7; }
  .rd-kinds button[aria-pressed="true"] { background: linear-gradient(135deg,#a78bfa,#5eead4); color: #1a1530; border-color: transparent; }
  .rd-text p + p { margin-top: .7em; }
  .rd-lv { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px; }
  .rd-lv button { width: 46px; height: 34px; border-radius: 999px; border: 1.5px solid var(--c); background: none; color: var(--c); font: 700 13px Inter, sans-serif; }
  .rd-lv button[aria-pressed="true"] { background: var(--c); color: #1a1530; }
  .rd-shelf { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 14px; padding: 6px 2px 18px; background: linear-gradient(transparent calc(100% - 12px), rgba(120,80,40,.55) calc(100% - 12px)); }
  .rd-book { position: relative; display: flex; flex-direction: column; align-items: stretch; gap: 0; padding: 0; min-height: 218px; border-radius: 6px 14px 14px 6px; border: 0; overflow: hidden; text-align: left; color: #fff; cursor: pointer;
    background: linear-gradient(160deg, hsl(var(--h) 70% 52%), hsl(calc(var(--h) + 40) 65% 32%)); box-shadow: 0 10px 22px rgba(0,0,0,.35), inset -2px 0 0 rgba(255,255,255,.15); transition: transform .2s, box-shadow .2s; }
  .rd-book:hover { transform: translateY(-5px) rotate(-1deg); box-shadow: 0 16px 30px rgba(0,0,0,.45); }
  .cv-spine { position: absolute; left: 0; top: 0; bottom: 0; width: 10px; background: linear-gradient(90deg, rgba(0,0,0,.35), rgba(255,255,255,.12), rgba(0,0,0,.2)); }
  .cv-art { position: relative; height: 118px; display: grid; place-items: center; background: radial-gradient(circle at 50% 60%, rgba(255,255,255,.35), transparent 62%); }
  .cv-art i { font-style: normal; font-size: 54px; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); animation: cvBob 4s ease-in-out infinite; }
  .cv-art u { position: absolute; text-decoration: none; font-size: 20px; top: calc(14px + var(--k) * 26px); right: calc(10px + var(--k) * 6px); opacity: .9; animation: cvBob 3s calc(var(--k) * -.8s) ease-in-out infinite; }
  .cv-art u:nth-child(odd) { right: auto; left: calc(18px + var(--k) * 6px); }
  @keyframes cvBob { 50% { transform: translateY(-5px); } }
  .cv-t { padding: 8px 12px 12px 18px; display: grid; gap: 4px; } .cv-t b { font: 700 14.5px/1.2 Georgia, "Times New Roman", serif; } .cv-t small { font-size: 11.5px; opacity: .85; }
  .rd-book em { position: absolute; top: 8px; right: -2px; font-style: normal; font-size: 11px; font-weight: 800; padding: 3px 10px 3px 8px; border-radius: 999px 0 0 999px; background: var(--c); color: #1a1530; }
  .rd-book em.ok { background: #5eead4; } .rd-book em.mid { background: #fde047; }
  .rd-kinds button.k-game[aria-pressed="true"] { background: linear-gradient(135deg,#22d3ee,#a855f7,#f43f5e); color: #fff; }
  .rd-gnote { font-size: 12.5px; opacity: .75; margin: 0 0 10px; max-width: 680px; line-height: 1.45; }
  .rd-page .rd-shelf { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; padding: 8px 0 24px; background: none; margin-top: 14px; }
  .rd-page .rd-book, .rd-page .rd-book[class*="gn-"] { display: flex; flex-direction: column; align-items: stretch; padding: 0; min-height: 0; border-radius: 20px; border: 1px solid rgba(255,255,255,.16); border-left: 1px solid rgba(255,255,255,.16); background: rgba(20,16,40,.72); box-shadow: 0 12px 28px rgba(0,0,0,.35); overflow: hidden; color: #fff; text-align: left; }
  .rd-page .rd-book::after { content: none !important; }
  .rd-page .rd-book:hover { transform: translateY(-4px); box-shadow: 0 18px 36px rgba(0,0,0,.45), 0 0 0 2px var(--c); }
  .cv-pic { position: relative; display: block; flex: none; width: 100%; overflow: hidden; background: #1e1b4b; }
  .rd-book .cv-pic { flex: none; } .rd-book .cv-t { flex: 1; align-content: space-between; } .rd-book .cv-lv, .rd-book .cv-gm { flex: none; }
  .cv-pic .cv-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; animation: cvIn .5s ease; } @keyframes cvIn { from { opacity: 0; } }
  .cv-pic svg { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; }
  .cv-pic > i { display: grid; place-items: center; height: 100%; font-style: normal; font-size: 64px; }
  .cv-lv, .cv-gm { z-index: 2; }
  .cv-lv { position: absolute; left: 10px; top: 10px; padding: 3px 10px; border-radius: 999px; background: var(--c); color: #1a1530; font: 800 12px Inter, sans-serif; box-shadow: 0 2px 6px rgba(0,0,0,.3); }
  .cv-gm { position: absolute; right: 10px; top: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(15,10,31,.75); color: #f0abfc; font: 700 11.5px Inter, sans-serif; }
  .rd-page .cv-t { padding: 14px 16px 16px; display: grid; gap: 10px; }
  .rd-page .cv-t b { font: 700 18px/1.25 Georgia, "Times New Roman", serif; color: #fff; text-shadow: none; }
  .cv-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .cv-meta small { font-size: 12.5px; opacity: .75; }
  .rd-page .rd-book .cv-meta em { position: static; border-radius: 999px; padding: 4px 10px; font: 800 11.5px Inter, sans-serif; font-style: normal; background: var(--c); color: #1a1530; white-space: nowrap; }
  .rd-page .rd-book .cv-meta em.ok { background: #5eead4; } .rd-page .rd-book .cv-meta em.mid { background: #fde047; }
  .rd-page .rd-kinds { margin: 4px 0 6px; gap: 8px; } .rd-page .rd-lv { margin: 10px 0 12px; } .rd-page .rd-lead { margin-bottom: 14px; } .rd-page .rd-gnote { margin: 10px 0 4px; line-height: 1.5; }
  .cv-big { width: min(100%, 420px); border-radius: 16px; box-shadow: 0 10px 24px rgba(0,0,0,.35); margin-bottom: 6px; }
  @media (max-width: 1100px) { .rd-page .rd-shelf { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; } }
  @media (max-width: 560px) { .rd-page .rd-shelf { grid-template-columns: minmax(0, 1fr); gap: 16px; } .rd-page .cv-t b { font-size: 17px; } }
  .rd-book.gn-city, .bk-cover.gn-city, .spread .bk-pg.bk-cover.gn-city:first-child { background: linear-gradient(170deg, #f472b6 0%, #fb923c 45%, #0ea5e9 100%); }
  .rd-book.gn-fantasy, .bk-cover.gn-fantasy, .spread .bk-pg.bk-cover.gn-fantasy:first-child { background: linear-gradient(170deg, #334155, #1e293b 55%, #7f1d1d); }
  .rd-book.gn-cyber, .bk-cover.gn-cyber, .spread .bk-pg.bk-cover.gn-cyber:first-child { background: linear-gradient(170deg, #0f0c29, #302b63 55%, #ff00cc); box-shadow: 0 0 22px rgba(255,0,204,.35), inset 0 0 0 1px rgba(34,211,238,.6); }
  .rd-book.gn-jungle, .bk-cover.gn-jungle, .spread .bk-pg.bk-cover.gn-jungle:first-child { background: linear-gradient(170deg, #84cc16, #15803d 55%, #0e7490); }
  .rd-book.gn-history, .bk-cover.gn-history, .spread .bk-pg.bk-cover.gn-history:first-child { background: linear-gradient(170deg, #b45309, #7c2d12 55%, #1e1b4b); }
  .rd-book.gn-stream, .bk-cover.gn-stream, .spread .bk-pg.bk-cover.gn-stream:first-child { background: linear-gradient(170deg, #8b5cf6, #ec4899 55%, #22d3ee); }
  .rd-book.gn-design, .bk-cover.gn-design, .spread .bk-pg.bk-cover.gn-design:first-child { background: linear-gradient(170deg, #06b6d4, #6366f1 55%, #111827); }
  .gn-cyber .cv-t b, .bk-cover.gn-cyber h2 { color: #f0abfc; text-shadow: 0 0 10px #ff00cc, 0 0 2px #22d3ee; }
  .gn-fantasy .cv-t b, .bk-cover.gn-fantasy h2 { color: #fde68a; }
  .rd-book[class*="gn-"]::after { content: "🎮"; position: absolute; left: 14px; top: 8px; font-size: 14px; opacity: .9; }
  .rd-hint { font-size: 12.5px; opacity: .7; margin: 8px 2px 0; text-align: center; }
  .bk { display: grid; gap: 10px; outline: none; }
  .bk-stage { perspective: 1600px; display: grid; grid-template-columns: 1fr; min-height: 430px; }
  .bk-stage.spread { grid-template-columns: 1fr 1fr; }
  .bk-pg { position: relative; display: flex; flex-direction: column; padding: 18px 22px 14px; color: #2b2238; border-radius: 6px 16px 16px 6px; min-height: 430px; box-sizing: border-box;
    background: linear-gradient(90deg, #efe6d4 0, #fbf6ea 22px, #fffaf0 60%, #f7efde 100%); box-shadow: 0 14px 34px rgba(0,0,0,.35), inset 0 0 0 1px rgba(120,90,50,.15); transform-origin: left center; }
  .spread .bk-pg:first-child { border-radius: 16px 6px 6px 16px; background: linear-gradient(270deg, #efe6d4 0, #fbf6ea 22px, #fffaf0 60%, #f7efde 100%); transform-origin: right center; }
  .turn-next .bk-pg:last-child, .turn-next:not(.spread) .bk-pg { animation: pgIn .55s cubic-bezier(.2,.7,.2,1); }
  .turn-prev .bk-pg:first-child { animation: pgInR .55s cubic-bezier(.2,.7,.2,1); }
  @keyframes pgIn { from { transform: rotateY(-75deg); opacity: .3; } to { transform: none; opacity: 1; } }
  @keyframes pgInR { from { transform: rotateY(75deg); opacity: .3; } to { transform: none; opacity: 1; } }
  .bk-vig { display: flex; justify-content: center; gap: 14px; padding: 10px; margin: -4px -6px 12px; border-radius: 14px; background: linear-gradient(135deg, rgba(167,139,250,.22), rgba(251,146,60,.2)); min-height: 64px; align-items: center; }
  .bk-st { display: grid; justify-items: center; gap: 2px; border: 0; background: none; cursor: pointer; color: #5b4a6e; animation: cvBob 3.2s calc(var(--k) * -.9s) ease-in-out infinite; }
  .bk-st i { font-style: normal; font-size: 34px; filter: drop-shadow(0 4px 6px rgba(0,0,0,.18)); } .bk-st small { font: 600 11px Inter, sans-serif; }
  .bk-st.pop i { animation: stPop .5s; } @keyframes stPop { 40% { transform: scale(1.35) rotate(-8deg); } }
  .bk-orn { font-size: 34px; opacity: .8; }
  .bk-txt { font: 17px/1.75 Georgia, "Times New Roman", serif; flex: 1; } .bk-txt p { margin: 0 0 .7em; text-indent: 1.2em; } .bk-txt p.bk-dc { text-indent: 0; }
  .bk-txt p.bk-dc::first-letter { float: left; font-size: 3.3em; line-height: .9; padding: 4px 8px 0 0; color: #7c3aed; font-weight: 700; }
  .bk-txt .sent { font: inherit !important; line-height: inherit !important; letter-spacing: 0; display: inline !important; position: static !important; }
  .bk-txt .w { color: inherit; border-radius: 4px; } .bk-txt .w:hover { background: rgba(167,139,250,.25); }
  .bk-foot { display: flex; justify-content: space-between; align-items: center; font: italic 13px Georgia, serif; color: #8a7a68; border-top: 1px solid rgba(120,90,50,.18); padding-top: 8px; } .bk-foot b { color: #7c3aed; font-style: normal; }
  .bk-cover { justify-content: center; align-items: center; text-align: center; gap: 8px; color: #fff; cursor: pointer; background: linear-gradient(160deg, #7c3aed, #db2777 55%, #f59e0b); }
  .spread .bk-pg.bk-cover:first-child { background: linear-gradient(160deg, #7c3aed, #db2777 55%, #f59e0b); }
  .bk-cover .rd-badge { background: rgba(255,255,255,.92); color: #1a1530; }
  .bk-cover h2 { font: 700 28px/1.15 Georgia, serif; margin: 6px 0 0; } .bk-cover p { margin: 0; opacity: .9; } .bk-cover small { opacity: .75; margin-top: 10px; }
  .cv-sky { position: relative; width: 220px; height: 170px; display: grid; place-items: center; } .cv-sky i { font-style: normal; font-size: 92px; filter: drop-shadow(0 10px 16px rgba(0,0,0,.35)); animation: cvBob 4s ease-in-out infinite; }
  .cv-sky u { position: absolute; text-decoration: none; font-size: 26px; animation: cvBob 3s calc(var(--k) * -.6s) ease-in-out infinite; }
  .cv-sky u:nth-child(1) { left: 0; top: 10px; } .cv-sky u:nth-child(2) { right: 0; top: 20px; } .cv-sky u:nth-child(3) { left: 14px; bottom: 6px; } .cv-sky u:nth-child(4) { right: 10px; bottom: 0; } .cv-sky u:nth-child(5) { left: 50%; top: -6px; } .cv-sky u:nth-child(6) { left: 46%; bottom: -10px; }
  .bk-blank { background: linear-gradient(90deg, #efe6d4, #f7efde); }
  .bk-nav { display: flex; align-items: center; gap: 10px; }
  .bk-b { width: 46px; height: 46px; border-radius: 50%; border: 0; background: linear-gradient(135deg, #a78bfa, #f472b6); color: #fff; font-size: 24px; font-weight: 700; cursor: pointer; flex: none; box-shadow: 0 6px 16px rgba(167,139,250,.4); }
  .bk-b.say { background: rgba(255,255,255,.1); font-size: 18px; box-shadow: none; border: 1px solid rgba(255,255,255,.2); } .bk-b.say.on { box-shadow: 0 0 0 2px #5eead4; }
  .bk-b.end { background: linear-gradient(135deg, #22c55e, #5eead4); }
  .bk-b:disabled { opacity: .35; cursor: default; }
  .bk-mid { flex: 1; display: grid; gap: 6px; text-align: center; font-size: 12.5px; opacity: .9; } .bk-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,.15); overflow: hidden; } .bk-bar i { display: block; height: 100%; background: linear-gradient(90deg, #fde047, #fb923c, #f472b6); transition: width .4s; }
  .rd-bookbox { margin-top: 8px; } .rd-bookbox .bk-stage, .rd-bookbox .bk-pg { min-height: 360px; }
  .rd-ob { background: linear-gradient(135deg, #fb923c, #f472b6); border: 0; color: #fff; }
  @media (max-width: 640px) { .rd-shelf { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px; } .bk-pg { padding: 14px 16px 12px; min-height: 0; } .bk-stage { min-height: 0; } .bk-txt { font-size: 16.5px; line-height: 1.7; } .bk-cover { min-height: 420px; } }
  .rd-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 8px; }
  .rd-card { display: flex; align-items: center; gap: 12px; text-align: left; padding: 12px 14px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); border-left: 4px solid var(--c); background: rgba(255,255,255,.06); color: inherit; }
  .rd-card:hover { background: rgba(255,255,255,.12); } .rd-card i { font-style: normal; font-size: 26px; } .rd-card span { flex: 1; } .rd-card b { display: block; font-size: 15px; } .rd-card small { font-size: 12px; opacity: .65; }
  .rd-card em { font-style: normal; font-size: 12px; font-weight: 700; padding: 4px 9px; border-radius: 999px; background: rgba(255,255,255,.1); } .rd-card em.ok { background: rgba(94,234,212,.25); color: #5eead4; } .rd-card em.mid { background: rgba(253,224,71,.2); color: #fde68a; }
  .rd-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; } .rd-head b { font-size: 17px; }
  .rd-back { height: 32px; padding: 0 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: none; color: inherit; font-size: 13px; }
  .rd-badge { padding: 3px 9px; border-radius: 999px; background: var(--c); color: #1a1530; font-weight: 700; font-size: 12px; }
  .rd-text { font-family: Inter, system-ui, sans-serif; letter-spacing: 0; padding: 14px 16px; border-radius: 18px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); font-size: 16px; line-height: 1.7; max-height: 42vh; overflow: auto; }
  .rd-text p { margin: 0; } .rd-text .w { border-radius: 4px; }
  .rd-tools { display: flex; gap: 8px; flex-wrap: wrap; margin: 10px 0; }
  .rd-play { height: 38px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: inherit; font: 600 13.5px Inter, sans-serif; }
  .rd-play.big { background: linear-gradient(135deg, #a78bfa, #f472b6); border: 0; color: #fff; padding: 0 22px; font-size: 15px; height: 44px; }
  .rd-play.on { box-shadow: 0 0 0 2px #5eead4; }
  .rd-radio { padding: 16px; border-radius: 20px; background: linear-gradient(135deg, rgba(167,139,250,.18), rgba(94,234,212,.12)); border: 1px solid rgba(255,255,255,.14); display: grid; gap: 6px; justify-items: start; }
  .rd-radio small { opacity: .75; font-size: 12.5px; }
  .rd-wave { display: flex; gap: 4px; align-items: center; height: 34px; } .rd-wave i { width: 5px; border-radius: 3px; background: linear-gradient(#5eead4, #a78bfa); height: 30%; }
  .rd-radio:has(.rd-play.on) .rd-wave i { animation: rdWave .9s ease-in-out infinite alternate; } .rd-wave i:nth-child(3n) { animation-delay: -.3s !important; } .rd-wave i:nth-child(3n+1) { animation-delay: -.6s !important; }
  @keyframes rdWave { from { height: 20%; } to { height: 100%; } }
  .rd-peek { border: 0; background: none; color: inherit; opacity: .7; font-size: 12.5px; text-decoration: underline; padding: 4px 0; } .rd-peekbox { width: 100%; }
  .rd-qbox { margin-top: 12px; padding: 14px 16px; border-radius: 20px; background: rgba(18,16,34,.55); border: 1px solid rgba(255,255,255,.14); }
  .rd-dots { display: flex; gap: 5px; margin-bottom: 8px; } .rd-dots i { width: 22px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.18); } .rd-dots i.cur { background: #fff; } .rd-dots i.ok { background: #5eead4; } .rd-dots i.no { background: #fb7185; }
  .rd-kind { font-size: 11.5px; letter-spacing: .05em; text-transform: uppercase; opacity: .7; }
  .rd-q { font-size: 17px; font-weight: 600; margin: 6px 0 10px; line-height: 1.35; }
  .rd-opts { display: grid; gap: 7px; }
  .rd-opt { text-align: left; min-height: 46px; padding: 10px 14px; border-radius: 14px; border: 1.5px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: inherit; font-size: 15px; }
  .rd-opt.sel { border-color: #a78bfa; background: rgba(167,139,250,.2); } .rd-opt.ok { border-color: #5eead4; background: rgba(94,234,212,.18); } .rd-opt.no { border-color: #fb7185; background: rgba(251,113,133,.16); }
  .rd-next { margin-top: 10px; display: grid; gap: 10px; justify-items: start; }
  .rd-why { display: grid; gap: 3px; padding: 10px 12px; border-radius: 14px; font-size: 13.5px; line-height: 1.45; width: 100%; box-sizing: border-box; } .rd-why.ok { background: rgba(94,234,212,.12); } .rd-why.no { background: rgba(251,113,133,.12); } .rd-why.ok b { color: #5eead4; } .rd-why.no b { color: #fda4af; }
  .rd-res { text-align: center; padding: 14px; } .rd-big { font-size: 44px; font-weight: 800; }
  .rd-lab { font-size: 13px; opacity: .8; margin: 6px 0; }
  .rd-miss { display: grid; gap: 8px; margin: 12px 0; } .rd-miss div { display: grid; gap: 2px; padding: 10px 12px; border-radius: 14px; background: rgba(255,255,255,.06); font-size: 13.5px; } .rd-miss span { color: #5eead4; } .rd-miss small { opacity: .75; }
  .rd-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
  #gHud .rd-text { max-height: 30vh; font-size: 15px; } #gHud .rd-list { grid-template-columns: 1fr; } #gHud .rd-shelf { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); } #gHud .bk-pg { min-height: 0; } #gHud .bk-stage { min-height: 0; } #gHud .rd-qbox { background: rgba(255,255,255,.04); }
  #gHud .gq.rd-wide { background: rgba(18,16,34,.95); }
  @media (max-width: 700px) { #gHud .gh-content.gq.rd-wide, #gHud #gPanel.rd-wide { top: 10px; max-height: none; } }
  @media (max-width: 640px) { .rd-text { font-size: 15px; max-height: 36vh; } .rd-q { font-size: 16px; } }`;
  document.head.appendChild(css);
})();
