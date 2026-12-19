/* sync.js — Lana 12-17: progress made on the computer must show up on the phone by itself (and back).
   Cloud = the artifact's private per-person store (data/users/<id>/…), only inside claude.ai when she is signed in.
   - State is split by top-level key into small documents (one document is capped at 256 KB, the whole state is bigger).
     A manifest doc "sync" lists every key with a hash; only keys that changed are written.
   - Two devices never overwrite each other: remote and local are MERGED (union of words, lessons, days, history…;
     a value both changed comes from the newer side; best scores and day counters keep the higher number).
   - Live: a listener on the manifest pulls changes from the other device while the app is open; also on return to the tab.
   - Deleted words/known marks travel as tombstones (S.tomb). "Видалити акаунт" / import bump S.epoch = whole-state replace. */
(function () {
  const A = window.APP; if (!A) return;
  const DEV = (() => { try { let d = localStorage.getItem("lana-dev"); if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem("lana-dev", d); } return d; } catch (e) { return "x" + Math.random().toString(36).slice(2, 8); } })();
  const PIECE = 60000;                // chars per document piece: even all-Cyrillic text stays well under the 256 KB document cap
  const SKIP = new Set(["updatedAt", "dev", "v"]);
  const MAXK = new Set(["best", "stars", "score", "bestScore", "ok", "streakBest", "maxStreak"]);
  const st = { mode: "off", db: null, base: "", lastSync: 0, remote: {}, rh: {}, man: null, busy: false, again: false, timer: 0, unsub: null, ready: false };
  const h = s => { let a = 0xdeadbeef ^ s.length, b = 0x41c6ce57 ^ s.length; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  const clone = v => v === undefined ? v : JSON.parse(JSON.stringify(v));
  const S = () => A.S;
  const safeKey = k => /^[A-Za-z0-9_\-.~:@+]{1,60}$/.test(k) && k !== "." && k !== "..";

  /* ---------- merge ---------- */
  function mergeInto(loc, rem, remNewer, path) {
    for (const k of Object.keys(rem)) {
      const lv = loc[k], rv = rem[k];
      if (isObj(lv) && isObj(rv)) { mergeInto(lv, rv, remNewer, path.concat(k)); continue; }
      if (lv === undefined) { loc[k] = clone(rv); continue; }
      if (typeof lv === "number" && typeof rv === "number" && (MAXK.has(k) || path[0] === "days" || path[0] === "tomb")) { loc[k] = Math.max(lv, rv); continue; }
      if (remNewer && JSON.stringify(lv) !== JSON.stringify(rv)) loc[k] = clone(rv);
    }
  }
  function applyTombs(s) {
    const t = s.tomb; if (!isObj(t)) return;
    for (const id in t) { const i = id.indexOf("|"), col = id.slice(0, i), k = id.slice(i + 1); const box = s[col]; if (!isObj(box) || !(k in box)) continue;
      const v = box[k]; const born = isObj(v) ? (v.at || 0) : (typeof v === "number" ? v : 0); if (born && born > t[id]) continue; delete box[k]; }
  }
  function replaceState(rem) { const s = S(); for (const k of Object.keys(s)) delete s[k]; Object.assign(s, clone(rem)); }
  // after a merge, settings that follow her (level, mascot, sound…) go back into this device's storage
  // Lana 12-19: EVERYTHING she does must be in the base, not only on the device. All lana-* keys travel with the progress,
  // except the few that really belong to one device (screen positions, speed/quality, downloads, this device's id…)
  const DEVICE = new Set(["lana-english-v1", "lana-dev", "lana-q", "lana-out", "lana-splash", "lana-gpuhint", "lana-sbnudge", "lana-kokoro-fail", "lana-voices-dl", "lana-voices-later", "lana-mascot-pos", "lana-cardpos", "lana-fromcity", "lana-nohear-until"]);
  const personal = k => /^lana-/.test(k) && !DEVICE.has(k);
  function packAll() { const o = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!personal(k)) continue; const v = localStorage.getItem(k); if (v != null && v.length < 400000) o[k] = v; } } catch (e) {} return o; }
  // a module that writes its own lana-* key (without persist) still reaches the base
  try { const LS = Storage.prototype, set0 = LS.setItem, rm0 = LS.removeItem;
    LS.setItem = function (k, v) { set0.call(this, k, v); if (this === window.localStorage && personal(String(k)) && !st.applying) dirty(); };
    LS.removeItem = function (k) { rm0.call(this, k); if (this === window.localStorage && personal(String(k)) && !st.applying) dirty(); }; } catch (e) {}
  function applyLS(remNewer) { const o = S().ls; if (!isObj(o)) return; st.applying = true; try { for (const k in o) if (personal(k) && (remNewer || localStorage.getItem(k) == null)) localStorage.setItem(k, o[k]); } catch (e) {} st.applying = false; }

  /* ---------- cloud io ---------- */
  const doc = name => st.db.doc(st.base + name);
  async function readKey(k, meta) {
    if (!meta) return undefined;
    if (meta.n <= 1) { const sn = await doc("k_" + k).get(); if (!sn.exists) return undefined; const d = sn.data(); return d.j != null ? JSON.parse(d.j) : d.v; }
    let str = ""; for (let i = 0; i < meta.n; i++) { const sn = await doc("k_" + k + "_" + i).get(); if (!sn.exists) throw new Error("piece"); str += sn.data().j; }
    return JSON.parse(str);
  }
  async function writeKey(k, json, oldMeta) {
    if (json.length <= PIECE) { await doc("k_" + k).set({ j: json }); return 1; }
    const n = Math.ceil(json.length / PIECE);
    for (let i = 0; i < n; i++) await doc("k_" + k + "_" + i).set({ j: json.slice(i * PIECE, (i + 1) * PIECE) });
    if (oldMeta && oldMeta.n > n) for (let i = n; i < oldMeta.n; i++) { try { await doc("k_" + k + "_" + i).delete(); } catch (e) {} }
    return n;
  }
  // pull every key whose hash differs from what we already hold
  async function pull(man) {
    const out = {};
    for (const k of Object.keys(man.keys || {})) {
      if (!safeKey(k)) continue; const m = man.keys[k];
      if (st.rh[k] !== m.h || !(k in st.remote)) {
        let v; try { v = await readKey(k, m); } catch (e) { v = undefined; }
        // the other device was writing at the same moment: don't trust this key, our push will rewrite it from the merged state
        if (v === undefined || h(JSON.stringify(v)) !== m.h) { man.keys[k] = { h: "?", n: m.n }; delete st.remote[k]; delete st.rh[k]; continue; }
        st.remote[k] = v; st.rh[k] = m.h; }
      out[k] = st.remote[k];
    }
    for (const k of Object.keys(st.remote)) if (!(k in (man.keys || {}))) { delete st.remote[k]; delete st.rh[k]; }
    out.updatedAt = man.updatedAt || 0; out.epoch = man.epoch || 0;
    return out;
  }
  // fold a remote state into the live one; returns true if anything visible changed
  function absorb(rem) {
    const s = S(); const before = JSON.stringify(s);
    const le = s.epoch || 0, re = rem.epoch || 0;
    if (re > le) { replaceState(rem); applyLS(true); }
    else if (le > re) { /* local was wiped/imported later: keep local whole, it will overwrite the cloud */ }
    else { const remNewer = (rem.updatedAt || 0) > (s.updatedAt || 0); const r = Object.assign({}, rem); delete r.updatedAt; mergeInto(s, r, remNewer, []); applyTombs(s); s.updatedAt = Math.max(s.updatedAt || 0, rem.updatedAt || 0); applyLS(remNewer); }
    try { localStorage.setItem("lana-english-v1", JSON.stringify(s)); } catch (e) {}
    return JSON.stringify(s) !== before;
  }
  // write keys that differ from the cloud, then the manifest
  async function push() {
    const s = S(); if (!s) return;
    s.ls = Object.assign({}, s.ls || {}, packAll());
    const keys = {}, man = st.man || { keys: {} }; let changed = false;
    for (const k of Object.keys(s)) {
      if (SKIP.has(k) || !safeKey(k) || s[k] === undefined) continue;
      const json = JSON.stringify(s[k]); const hh = h(json); const old = man.keys && man.keys[k];
      if (old && old.h === hh) { keys[k] = old; continue; }
      const n = await writeKey(k, json, old); keys[k] = { h: hh, n }; st.remote[k] = JSON.parse(json); st.rh[k] = hh; changed = true;
    }
    for (const k of Object.keys(man.keys || {})) if (!(k in keys)) changed = true;
    if (!changed && st.man && (st.man.epoch || 0) === (s.epoch || 0)) return false;
    const nm = { v: 2, keys, updatedAt: s.updatedAt || Date.now(), epoch: s.epoch || 0, dev: DEV, at: Date.now() };
    await doc("sync").set(nm); st.man = nm; return true;
  }

  /* ---------- status ---------- */
  const fmt = t => { if (!t) return "ще ні"; const d = new Date(t); return d.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" }) + (d.toDateString() !== new Date().toDateString() ? ", " + d.toLocaleDateString("uk-UA") : ""); };
  function show(t) { try { const el = document.getElementById("saveState"); if (el) el.textContent = t; const b = document.getElementById("syncIco"); if (b) { b.classList.toggle("cloud-ok", st.mode === "cloud" && /✓/.test(t)); b.title = st.mode === "cloud" ? "Прогрес синхронізується між пристроями: комп'ютер і телефон бачать одне й те саме. Остання синхронізація: " + fmt(st.lastSync) : (st.mode === "signin" ? "Прогрес зараз лише в цьому браузері. Увійди (Налаштування → ☁️ Синхронізація), і він збережеться в базі та буде на всіх пристроях." : "Прогрес зараз лише на цьому пристрої. Щоб він був і на телефоні, і на комп'ютері, відкривай Lailish у Claude під своїм акаунтом."); } } catch (e) {} document.dispatchEvent(new CustomEvent("lailish-sync", { detail: info() })); }
  const info = () => ({ mode: st.mode, lastSync: st.lastSync, dev: DEV, when: fmt(st.lastSync), user: st.user, site: !!st.sb });

  /* ---------- run loop (one write at a time) ---------- */
  async function cycle(opts = {}) {
    if (st.mode !== "cloud") return;
    if (st.busy) { st.again = true; return; }
    st.busy = true; show("Синхронізую…");
    try {
      const ms = await doc("sync").get();
      if (ms.exists) { const man = clone(ms.data()); if (!st.man || man.at !== st.man.at || opts.full) { const rem = await pull(man); st.man = man; if (absorb(rem)) refreshUI(opts.quiet ? "" : "🔄 Прогрес підтягнувся з іншого пристрою"); } }
      await push(); st.lastSync = Date.now(); show("Збережено ✓");
    } catch (e) { show(st.mode === "cloud" ? "Не вдалося синхронізувати, спробую ще" : "Збережено на пристрої"); clearTimeout(st.retry); st.retry = setTimeout(() => cycle({ quiet: true }), 15000); }
    st.busy = false; if (st.again) { st.again = false; setTimeout(() => cycle({ quiet: true }), 300); }
  }
  const QUIET_VIEWS = new Set(["home", "account", "history", "settings", "shop", "analysis", "words"]);
  function refreshUI(msg) {
    try { A.refreshChrome && A.refreshChrome(); } catch (e) {}
    try { const r = A.route && A.route(); const v = r && r.view; const typing = document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if (!typing && (!v || QUIET_VIEWS.has(v))) A.render && A.render(); } catch (e) {}
    if (msg) try { A.toast(msg); } catch (e) {}
  }
  function dirty() { if (st.mode !== "cloud") return; show("Зберігаю…"); clearTimeout(st.timer); st.timer = setTimeout(() => { st.timer = 0; cycle({ quiet: true }); }, 1500); }

  /* ---------- start ---------- */
  /* ---------- Supabase (own site github.io): same doc interface as Claude's db ---------- */
  // table public.lailish_docs(user_id default auth.uid(), name, body jsonb) with row-level security: each person sees only own rows
  // Lailish's Supabase project (12-19). URL + publishable key are public by design; row-level security keeps rows private
  const SB_DEFAULT = { url: "https://fxwiipwqqwabeainodsl.supabase.co", key: "sb_publishable_Izi96ziFhjLoRQPey-QlWQ_jFIBFGpx" };
  const SBC = () => { const c = window.LAILISH_SB || SB_DEFAULT; return c && c.url && c.key ? c : null; };
  const SB_SRC = ["supabase.js", "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js"];
  function loadSB(i = 0) { return new Promise((ok, no) => { if (window.supabase && window.supabase.createClient) return ok(); if (i >= SB_SRC.length) return no(); const sc = document.createElement("script"); sc.src = SB_SRC[i]; sc.onload = () => ok(); sc.onerror = () => { sc.remove(); loadSB(i + 1).then(ok, no); }; document.head.appendChild(sc); }); }
  function sbDB(cl) {
    const T = () => cl.from("lailish_docs");
    const doc = name => ({
      get: async () => { const { data, error } = await T().select("body").eq("name", name).maybeSingle(); if (error) throw error; return { exists: !!data, data: () => data ? data.body : undefined, metadata: {} }; },
      set: async body => { const { error } = await T().upsert({ name, body, updated_at: new Date().toISOString() }, { onConflict: "user_id,name" }); if (error) throw error; },
      delete: async () => { const { error } = await T().delete().eq("name", name); if (error) throw error; },
      // no realtime subscription needed: a light poll of the small manifest row, only while the page is visible
      onSnapshot: (next) => { let last = null, on = true; const tick = async () => { if (!on) return; if (!document.hidden && !window.appPaused) { try { const { data } = await T().select("body,updated_at").eq("name", name).maybeSingle(); const k = data ? data.updated_at : null; if (k !== last) { last = k; if (data) next({ exists: true, data: () => data.body, metadata: { hasPendingWrites: false } }); } } catch (e) {} } setTimeout(tick, 20000); }; setTimeout(tick, 20000); return () => { on = false; }; }
    });
    return { doc };
  }
  async function startSB() {
    const c = SBC(); if (!c) { st.mode = "site"; show("Збережено на пристрої"); return false; }
    try { await loadSB(); } catch (e) { st.mode = "site"; show("Збережено на пристрої"); return false; }
    const cl = st.sb = window.supabase.createClient(c.url, c.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" } });
    cl.auth.onAuthStateChange((ev, ses) => { if (ev === "SIGNED_IN" && st.mode !== "cloud" && ses) goCloud(sbDB(cl), "", ses.user); if (ev === "SIGNED_OUT") { st.mode = "signin"; st.user = null; if (st.unsub) { st.unsub(); st.unsub = null; } show("Збережено на пристрої"); } });
    const { data } = await cl.auth.getSession();
    if (data && data.session) { await goCloud(sbDB(cl), "", data.session.user); }
    else { st.mode = "signin"; show("Збережено на пристрої"); }
    // clean the ?code=… from the address after Google sends her back
    try { if (/[?&]code=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
    return true;
  }
  let wired = false;
  async function goCloud(db, base, user) {
    if (st.mode === "cloud") return; st.db = db; st.base = base; st.mode = "cloud"; st.man = null; st.user = user ? { email: user.email || "", name: (user.user_metadata || {}).full_name || "" } : null;
    // one-time move from the old single-document save (Claude v1)
    try { const ms = await doc("sync").get(); if (!ms.exists && base) { const old = await doc("state").get(); if (old.exists) { const o = old.data(); if (o && o.words) { absorb(Object.assign({}, o)); refreshUI(""); } } } } catch (e) {}
    await cycle({ full: true });
    try { document.dispatchEvent(new CustomEvent("lailish-cloud")); } catch (e) {}
    st.unsub = doc("sync").onSnapshot(sn => { if (!sn.exists || sn.metadata.hasPendingWrites) return; const m = sn.data(); if (m.dev === DEV || (st.man && m.at === st.man.at)) return; cycle(); }, () => { st.unsub = null; });
    if (wired) return; wired = true;
    const back = () => { if (st.mode === "cloud" && !document.hidden && Date.now() - st.lastSync > 4000) cycle(); };
    document.addEventListener("visibilitychange", back); addEventListener("focus", back); addEventListener("online", () => cycle());
    const flush = () => { if (st.timer) { clearTimeout(st.timer); st.timer = 0; cycle({ quiet: true }); } };
    addEventListener("pagehide", flush); document.addEventListener("visibilitychange", () => { if (document.hidden) flush(); });
  }
  async function start() {
    show("Збережено на пристрої");
    try {
      if (!window.claude || !window.claude.use) { await startSB(); return; }
      const t = setTimeout(() => { if (st.mode === "off") { st.mode = "local"; show("Збережено на пристрої"); } }, 12000);
      const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
      const id = user && await user.id(); clearTimeout(t);
      if (!db || !id) { st.mode = "local"; show("Збережено на пристрої"); return; }
      await goCloud(db, "data/users/" + id + "/", null);
    } catch (e) { if (st.mode !== "cloud") { st.mode = st.sb ? "signin" : "local"; show("Збережено на пристрої"); } }
  }

  function loginSheet() {
    if (!st.sb) return false; let m = document.getElementById("sbLogin"); if (m) m.remove();
    m = document.createElement("div"); m.id = "sbLogin";
    m.innerHTML = `<form class="sbl" autocomplete="on"><button type="button" class="sbl-x" aria-label="Закрити">✕</button>
      <b class="sbl-h">☁️ Вхід у Lailish</b><p class="sbl-p">Твій прогрес зберігатиметься в базі й буде на всіх пристроях, де ти ввійдеш.</p>
      <input class="sbl-in" type="email" name="email" autocomplete="username" placeholder="Пошта" required>
      <input class="sbl-in" type="password" name="password" autocomplete="current-password" placeholder="Пароль (від 6 символів)" minlength="6" required>
      <div class="sbl-msg" aria-live="polite"></div>
      <button class="sbl-go" type="submit" data-a="in">Увійти</button><button class="sbl-new" type="submit" data-a="up">Я тут уперше: створити акаунт</button></form>`;
    const css = { m: "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(8,6,20,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(6px);padding:16px",
      f: "position:relative;width:min(380px,100%);display:flex;flex-direction:column;gap:10px;padding:22px 18px 18px;border-radius:24px;background:rgb(24,20,48);border:1px solid rgba(255,255,255,.16);color:#fff;font:500 14px Inter,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.45)",
      in: "width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font:500 16px Inter,system-ui,sans-serif;outline:none",
      go: "border:0;border-radius:14px;padding:12px;background:linear-gradient(135deg,#a78bfa,#60a5fa);color:#fff;font:600 15px Inter,system-ui,sans-serif;cursor:pointer",
      nw: "border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:11px;background:none;color:#fff;font:500 14px Inter,system-ui,sans-serif;cursor:pointer" };
    m.style.cssText = css.m; const f = m.querySelector("form"); f.style.cssText = css.f;
    f.querySelectorAll(".sbl-in").forEach(i => i.style.cssText = css.in); f.querySelector(".sbl-go").style.cssText = css.go; f.querySelector(".sbl-new").style.cssText = css.nw;
    f.querySelector(".sbl-x").style.cssText = "position:absolute;top:10px;right:12px;border:0;background:none;color:#fff;opacity:.7;font-size:16px;cursor:pointer";
    f.querySelector(".sbl-h").style.cssText = "font:600 18px Unbounded,Inter,system-ui,sans-serif"; f.querySelector(".sbl-p").style.cssText = "margin:0;opacity:.8;font-size:13px;line-height:1.4";
    const msg = f.querySelector(".sbl-msg"); msg.style.cssText = "min-height:18px;font-size:13px;color:#fda4af";
    const close = () => m.remove(); f.querySelector(".sbl-x").onclick = close; m.addEventListener("click", e => { if (e.target === m) close(); });
    let act = "in"; f.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => act = b.dataset.a));
    f.onsubmit = async e => { e.preventDefault(); const email = f.email.value.trim(), password = f.password.value; msg.style.color = "#c4b5fd"; msg.textContent = "Хвилинку…";
      f.querySelectorAll("button[type=submit]").forEach(b => b.disabled = true);
      try {
        const r = act === "up" ? await st.sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } }) : await st.sb.auth.signInWithPassword({ email, password });
        if (r.error) throw r.error;
        if (act === "up" && !r.data.session) { msg.style.color = "#86efac"; msg.textContent = "Акаунт створено! Відкрий лист на пошті й натисни посилання, потім увійди тут."; }
        else { close(); try { A.toast("Ти ввійшла ✓ Прогрес зберігається в базі"); } catch (e2) {} }
      } catch (er) { const t = String((er && er.message) || "");
        msg.style.color = "#fda4af"; msg.textContent = /invalid login/i.test(t) ? "Пошта або пароль не підходять. Якщо ти тут уперше, натисни «створити акаунт»." : /already registered|already exists/i.test(t) ? "Такий акаунт уже є. Натисни «Увійти»." : /not confirmed/i.test(t) ? "Спершу підтверди пошту: відкрий лист і натисни посилання." : /password/i.test(t) ? "Пароль має бути від 6 символів." : "Не вдалося. Перевір інтернет і спробуй ще раз."; }
      f.querySelectorAll("button[type=submit]").forEach(b => b.disabled = false); };
    document.body.appendChild(m); setTimeout(() => f.email.focus(), 50); return true;
  }
  function nudge() {
    try { if (st.mode !== "signin" || sessionStorage.getItem("lana-sbnudge")) return; } catch (e) { return; }
    if (document.getElementById("sbNudge")) return;
    // only on the home screen, and only when no first-visit card, splash or panel is open (never over the city or its panels)
    const r = (A.route && A.route()) || {}; if (r.view && r.view !== "home") { setTimeout(nudge, 8000); return; }
    if (document.querySelector('[aria-modal="true"], #mName, .onb, .ob-wrap, #lSplash, #vdl')) { setTimeout(nudge, 6000); return; }
    const el = document.createElement("div"); el.id = "sbNudge";
    el.innerHTML = `<span>☁️ Збережи прогрес</span><button class="sbn-go">Увійти</button><button class="sbn-x" aria-label="Закрити">✕</button>`;
    // one compact single-line pill just above the bottom bar, never wraps into a tall box
    el.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:9000;display:flex;gap:6px;align-items:center;width:max-content;max-width:calc(100vw - 24px);white-space:nowrap;padding:5px 5px 5px 12px;border-radius:999px;background:rgba(24,21,46,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.18);color:#fff;font:500 12.5px/1 Inter,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3)";
    el.querySelector(".sbn-go").style.cssText = "flex:none;border:0;border-radius:999px;padding:6px 11px;background:linear-gradient(135deg,#a78bfa,#60a5fa);color:#fff;font:600 12.5px/1 Inter,system-ui,sans-serif;cursor:pointer";
    el.querySelector(".sbn-x").style.cssText = "flex:none;border:0;background:none;color:#fff;opacity:.7;font-size:13px;cursor:pointer;padding:4px 6px";
    const bye = () => { try { sessionStorage.setItem("lana-sbnudge", "1"); } catch (e) {} el.remove(); };
    el.querySelector(".sbn-go").onclick = () => { bye(); A.SYNC.signIn(); }; el.querySelector(".sbn-x").onclick = bye;
    document.body.appendChild(el);
    // leaves with the home screen and goes away by itself after 15 s; the same button stays in Налаштування → ☁️ Синхронізація
    const off = () => { if (!el.isConnected) return; const v = ((A.route && A.route()) || {}).view; if (st.mode === "cloud" || (v && v !== "home")) el.remove(); };
    addEventListener("hashchange", () => setTimeout(off, 0)); document.addEventListener("lailish-sync", off); setTimeout(() => el.remove(), 15000);
  }
  setTimeout(nudge, 4000);

  const store = {
    on: () => st.mode === "cloud",
    get: async name => { const sn = await doc(name).get(); return sn.exists ? sn.data() : null; },
    set: (name, body) => doc(name).set(body),
    del: name => doc(name).delete(),
    // big objects (a whole book) are split into pieces like progress keys
    putBig: async (name, obj, oldN) => { const json = JSON.stringify(obj), n = Math.max(1, Math.ceil(json.length / PIECE)); for (let i = 0; i < n; i++) await doc(name + "_" + i).set({ j: json.slice(i * PIECE, (i + 1) * PIECE) }); for (let i = n; i < (oldN || 0); i++) { try { await doc(name + "_" + i).delete(); } catch (e) {} } return { n, h: h(json) }; },
    getBig: async (name, n) => { let str = ""; for (let i = 0; i < n; i++) { const sn = await doc(name + "_" + i).get(); if (!sn.exists) return null; str += sn.data().j; } return JSON.parse(str); },
    delBig: async (name, n) => { for (let i = 0; i < n; i++) { try { await doc(name + "_" + i).delete(); } catch (e) {} } },
    hash: v => h(typeof v === "string" ? v : JSON.stringify(v))
  };
  A.SYNC = { store, dirty, now: () => cycle({ full: true }), info, mode: () => st.mode, user: () => st.user,
        // own site: simple sign-in with email + password (Supabase). New email = new account, same email later = her progress
    signIn: () => loginSheet(),
    signOut: async () => { if (st.sb) { try { await st.sb.auth.signOut(); } catch (e) {} } },
    // wipe everywhere: bump epoch so the other device replaces instead of merging the old progress back
    wipe: async () => { const s = S(); s.epoch = Date.now(); if (st.mode === "cloud") { try { await push(); } catch (e) {} } },
    tomb: (col, k, on) => { const s = S(); s.tomb = s.tomb || {}; const id = col + "|" + k; if (on) s.tomb[id] = Date.now(); else delete s.tomb[id]; } };
  start();
})();
