/* loader.js — Lailish starts light (Lana 12-13: «не вантаж усе одразу»).
   Big sections are NOT in index.html any more; their files load only when you open them:
     reading  = texts, 42 stories, game worlds, covers + reader   (#reading, city library / radio)
     library  = 6 books + «Мій зошит слів»                        (#library, #notebook)
     scenes   = 60 scenes                                          (#scenes)
     roleplay = role missions                                      (#roleplay)
   A bundle loads once per visit; the browser cache keeps the files for the next visit.
   API: APP.need("scenes").then(...) */
(function () {
  const A = window.APP; if (!A || !A.EXTRA) return;
  const { EXTRA } = A;
  const B = {
    library: { files: ["books-pd.js", "books-a.js", "books-b.js", "library.js", "mybooks.js"], routes: ["library", "notebook"] },
    reading: { files: ["texts.js", "stories-a.js", "stories-b.js", "stories-c.js", "games.js", "covers.js", "reading.js"], routes: ["reading"], deps: ["library"] },
    scenes: { files: ["scenes-ab.js", "scenes-c.js", "scenes.js"], routes: ["scenes"], deps: ["library"] },
    roleplay: { files: ["roleplay.js"], routes: ["roleplay"] },
    phrases: { files: ["phrases-data.js", "phrases-more.js", "phrases.js"], routes: ["phrases"] }, // «Фрази цілком» (12-17)
    speakplan: { files: ["speakplan.js"], routes: [] } // «Говоріння» → «Тема дня» (12-19)
  };
  const P = {};
  const script = src => new Promise(res => { const s = document.createElement("script"); s.src = src; s.async = false; s.onload = res; s.onerror = res; document.body.appendChild(s); });
  function need(name) {
    if (P[name]) return P[name];
    const b = B[name]; if (!b) return Promise.resolve();
    return P[name] = (async () => {
      for (const d of b.deps || []) await need(d);
      await Promise.all(b.files.map(script)); // async=false keeps the order, downloads run in parallel
    })();
  }
  const needAll = () => Promise.all(Object.keys(B).map(need));
  const spin = `<div class="ld-wait" role="status"><i></i><span>Завантажую розділ…</span></div>`;
  const css = document.createElement("style");
  css.textContent = `.ld-wait{display:flex;align-items:center;justify-content:center;gap:12px;min-height:40vh;font-size:15px;opacity:.85}
  .ld-wait i{width:22px;height:22px;border-radius:50%;border:3px solid currentColor;border-right-color:transparent;animation:ldspin .9s linear infinite}
  @keyframes ldspin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.ld-wait i{animation:none}}`;
  document.head.appendChild(css);

  // a view that needs a bundle first: show a small spinner, load, then draw the real page
  function gate(route, names, real) {
    const fn = (host, arg) => {
      const ok = names.every(n => P[n] && P[n].done);
      if (ok && real && EXTRA[route] !== fn) return EXTRA[route](host, arg);
      if (ok && real) return real(host, arg);
      host.innerHTML = spin;
      Promise.all(names.map(need)).then(() => {
        names.forEach(n => P[n].done = true);
        if (!host.isConnected || !host.querySelector(".ld-wait")) return; // module already redrew, or you went elsewhere
        const f = EXTRA[route] !== fn ? EXTRA[route] : real; if (f) f(host, arg);
      });
    };
    return fn;
  }
  Object.entries(B).forEach(([name, b]) => b.routes.forEach(r => { if (!EXTRA[r]) EXTRA[r] = gate(r, [name]); }));
  // pages that read data from those sections
  if (EXTRA.help) EXTRA.help = gate("help", Object.keys(B), EXTRA.help);     // help answers of every section
  if (EXTRA.history) EXTRA.history = gate("history", Object.keys(B), EXTRA.history); // «Моя історія» lists items of every section
  if (EXTRA.cando) EXTRA.cando = gate("cando", ["reading", "scenes"], EXTRA.cando); // «Я вмію» counts real texts and scenes
  // menu item that scenes.js used to add on start
  // menu items that scenes.js, library.js and roleplay.js used to add on start (same order: scenes, roleplay, library)
  try { const H = A.HUBS && A.HUBS.practice;
    if (H && !H.some(x => x[0] === "scenes")) H.unshift(["scenes", "🎬 Сцени"]);
    const at = () => H.findIndex(x => x[0] === "scenes") + 1;
    if (H && !H.some(x => x[0] === "library")) H.splice(at(), 0, ["library", "📚 Бібліотека"]);
    if (H && !H.some(x => x[0] === "roleplay")) H.splice(at(), 0, ["roleplay", "🗣️ Розмова з героєм"]);
    const V = A.HUBS && A.HUBS.vocab; if (V && !V.some(x => x[0] === "notebook")) V.splice(1, 0, ["notebook", "✍️ Мій зошит"]); } catch (e) {}

  // «Фрази цілком»: menu items + the lesson tab «Фрази» load the bundle on first use
  try { const add = (k, item, after) => { const H = A.HUBS && A.HUBS[k]; if (!H || H.some(x => x[0] === item[0])) return; const i = H.findIndex(x => x[0] === after); H.splice(i >= 0 ? i + 1 : H.length, 0, item); };
    add("vocab", ["phrases", "🧩 Фрази цілком"], "bank"); add("practice", ["phrases~" + "train", "🧩 Фрази цілком"], "chat"); } catch (e) {}
  if (A.UNIT_TABS) { const stub = A.UNIT_TABS.phrases = (Pn, u, l) => { Pn.innerHTML = spin; need("phrases").then(() => { if (Pn.isConnected && A.UNIT_TABS.phrases !== stub) A.UNIT_TABS.phrases(Pn, u, l); }); }; }

  // opened straight from a link (#scenes, #library…), or into the city (its library and radio use the reader)
  const first = decodeURIComponent(location.hash.slice(1)).split("~")[0];
  const hit = Object.keys(B).find(n => B[n].routes.includes(first));
  if (hit) A.reroute && A.reroute();
  addEventListener("hashchange", () => { if (location.hash.slice(1).split("~")[0] === "play") need("reading"); });
  if (first === "play") need("reading");
  A.need = need; A.needAll = needAll; A.BUNDLES = B;
})();
