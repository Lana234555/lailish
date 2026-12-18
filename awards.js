/* awards.js — Lailish award models in the profile (Lana 12-17: every award is its own 3D model, with 2D versions).
   Grid (#all .bd): the flat diamond medal becomes a 2D badge picture rendered from the model:
   badges/<model>-<tier>.webp (tier = reached level - 1; locked = tier 0, greyed).
   Bottom sheet (A.BADGES.open): a live 3D model (award3d.js + three.min.js, loaded on demand) you can spin;
   tap it to replay the "new award" moment. Loaded after icons.js. Keeps mobile.js untouched. */
(() => {
  const A = window.APP; if (!A) return;
  const KEY = { streak: "fire", months: "months", days: "days", units: "units", words: "words", memory: "brain", phr: "phr", city: "city", read: "read", cases: "case", levels: "levels", teacher: "teacher" };
  const css = document.createElement("style");
  css.textContent = `
.b-medal.aw3{transform:none!important;background:none!important;box-shadow:none!important;border-radius:22px;overflow:visible}
.b-medal.aw3>span{display:none}
.bd .b-medal.aw3{width:84px;height:84px;margin:0}
.bd .b-medal.aw3 img{width:100%;height:100%;display:block;border-radius:22px;box-shadow:0 0 22px -6px var(--sh,#8b5cf6),inset 0 0 0 1px rgba(255,255,255,.12)}
.bd .b-medal.aw3 em{transform:none!important;right:-6px;bottom:-6px}
.bd.lock .b-medal.aw3 img{filter:grayscale(1) brightness(.75);opacity:.55}
#bdSheet .b-medal.aw3{width:min(100%,340px);height:300px;margin:0 auto}
#bdSheet .b-medal.aw3 canvas{width:100%;height:100%;display:block;touch-action:pan-y;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 70%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 70%,transparent 100%)}
#bdSheet .b-medal.aw3 img{width:170px;height:170px;margin:60px auto 0;display:block;border-radius:30px}
#bdSheet.lock .b-medal.aw3 canvas{filter:grayscale(.85) brightness(.8)}
.aw3-hint{display:block;margin:-6px 0 4px;font-size:12px;opacity:.6}`;
  document.head.appendChild(css);
  const tierOf = id => { try { const b = A.BADGES.list.find(x => x.id === id), st = A.BADGES.state(b); return { t: Math.max(0, st.lvN - 1), lock: !st.lvN }; } catch (e) { return { t: 0, lock: true }; } };

  /* grid: swap medal for the 2D badge */
  const paint = root => (root.querySelectorAll ? root.querySelectorAll(".bd[data-bd] .b-medal:not(.aw3)") : []).forEach(m => {
    const id = m.closest(".bd").dataset.bd, k = KEY[id]; if (!k) return; const { t } = tierOf(id);
    m.classList.add("aw3"); const img = document.createElement("img"); img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.src = `badges/${k}-${t}.webp`; m.prepend(img);
  });

  /* live 3D in the sheet */
  let libs = null;
  const load = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const need3d = () => libs || (libs = (window.THREE ? Promise.resolve() : load("three.min.js")).then(() => window.AWARD3D ? 0 : load("award3d.js")));
  let live = null;
  const sheet = id => {
    const el = document.getElementById("bdSheet"), m = el && el.querySelector(".b-medal"), k = KEY[id]; if (!m || !k || m.classList.contains("aw3")) return;
    const { t } = tierOf(id); m.classList.add("aw3");
    m.insertAdjacentHTML("afterbegin", `<img src="badges/${k}-${t}.webp" alt="">`);
    m.insertAdjacentHTML("afterend", `<small class="aw3-hint">покрути пальцем · торкнись, щоб побачити момент нагороди</small>`);
    need3d().then(() => {
      if (!m.isConnected) return; const c = document.createElement("canvas"); c.setAttribute("aria-label", "3D-нагорода");
      const img = m.querySelector("img"); if (img) img.remove(); m.prepend(c);
      try { live && live.dispose(); } catch (e) {}
      live = window.AWARD3D.mount(c, { emblem: k, tier: t });
      const mo = new MutationObserver(() => { if (!c.isConnected) { mo.disconnect(); try { live.dispose(); } catch (e) {} live = null; } }); mo.observe(document.body, { childList: true });
    }).catch(() => {});
  };
  const wrap = () => {
    if (!A.BADGES || A.BADGES._aw3) return !!(A.BADGES && A.BADGES._aw3);
    const open = A.BADGES.open; A.BADGES.open = id => { open(id); sheet(id); }; A.BADGES._aw3 = 1; return true;
  };
  /* mobile.js binds the grid clicks to its own bdOpen, so also catch the sheet when it appears */
  const mo = new MutationObserver(ms => { wrap(); for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; paint(n); if (n.id === "bdSheet") { const id = lastBd; if (id) sheet(id); } }); });
  let lastBd = null;
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-bd]"); if (b) lastBd = b.dataset.bd; }, true);
  const start = () => { wrap(); paint(document); mo.observe(document.body, { childList: true, subtree: true }); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
  A.AWARDS3D = { KEY, sheet, need3d };
})();
