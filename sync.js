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
  function applyLS(remNewer) { const o = S().ls; if (!isObj(o)) return; try { for (const k in o) if (/^lana-/.test(k) && (remNewer || localStorage.getItem(k) == null)) localStorage.setItem(k, o[k]); } catch (e) {} }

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
  function show(t) { try { const el = document.getElementById("saveState"); if (el) el.textContent = t; const b = document.getElementById("syncIco"); if (b) { b.classList.toggle("cloud-ok", st.mode === "cloud" && /✓/.test(t)); b.title = st.mode === "cloud" ? "Прогрес синхронізується між пристроями: комп'ютер і телефон бачать одне й те саме. Остання синхронізація: " + fmt(st.lastSync) : "Прогрес зараз лише на цьому пристрої. Щоб він був і на телефоні, і на комп'ютері, відкривай Lailish у Claude під своїм акаунтом."; } } catch (e) {} document.dispatchEvent(new CustomEvent("lailish-sync", { detail: info() })); }
  const info = () => ({ mode: st.mode, lastSync: st.lastSync, dev: DEV, when: fmt(st.lastSync) });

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
  function dirty() { if (st.mode !== "cloud") return; show("Зберігаю…"); clearTimeout(st.timer); st.timer = setTimeout(() => cycle({ quiet: true }), 1500); }

  /* ---------- start ---------- */
  async function start() {
    show("Збережено на пристрої");
    try {
      if (!window.claude || !window.claude.use) { st.mode = "site"; show("Збережено на пристрої"); return; }
      const t = setTimeout(() => { if (st.mode === "off") { st.mode = "local"; show("Збережено на пристрої"); } }, 12000);
      const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
      const id = user && await user.id(); clearTimeout(t);
      if (!db || !id) { st.mode = "local"; show("Збережено на пристрої"); return; }
      st.db = db; st.base = "data/users/" + id + "/"; st.mode = "cloud";
      // one-time move from the old single-document save (v1)
      const ms = await doc("sync").get();
      if (!ms.exists) { try { const old = await doc("state").get(); if (old.exists) { const o = old.data(); if (o && o.words) { absorb(Object.assign({}, o)); refreshUI(""); } } } catch (e) {} }
      await cycle({ full: true });
      st.unsub = doc("sync").onSnapshot(sn => { if (!sn.exists || sn.metadata.hasPendingWrites) return; const m = sn.data(); if (m.dev === DEV || (st.man && m.at === st.man.at)) return; cycle(); }, () => { st.unsub = null; });
      const back = () => { if (!document.hidden && Date.now() - st.lastSync > 4000) cycle(); };
      document.addEventListener("visibilitychange", back); addEventListener("focus", back); addEventListener("online", () => cycle());
      addEventListener("pagehide", () => { if (st.timer) { clearTimeout(st.timer); cycle({ quiet: true }); } });
    } catch (e) { if (st.mode !== "cloud") { st.mode = "local"; show("Збережено на пристрої"); } }
  }

  A.SYNC = { dirty, now: () => cycle({ full: true }), info, mode: () => st.mode,
    // wipe everywhere: bump epoch so the other device replaces instead of merging the old progress back
    wipe: async () => { const s = S(); s.epoch = Date.now(); if (st.mode === "cloud") { try { await push(); } catch (e) {} } },
    tomb: (col, k, on) => { const s = S(); s.tomb = s.tomb || {}; const id = col + "|" + k; if (on) s.tomb[id] = Date.now(); else delete s.tomb[id]; } };
  start();
})();
