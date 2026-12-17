/* Lazy lists (Lana 12-12): long lists never render all at once.
   Any list below shows the first 20 cards; the next 20 come in when you scroll near the end
   (or tap «Показати ще»). Works for every page, also ones drawn later, because it watches #view.
   Search boxes show everything at once (so filtering still finds every card).
   Cards and text sections off screen use content-visibility:auto, so the browser skips drawing them. */
(function () {
  const STEP = 20, SLACK = 4;
  const SEL = [".bk-grid", ".bk-topics", ".wlist", ".lb-nb", ".lb-shelf", ".rd-shelf", ".sc-grid", ".rp-grid", ".tc-grid", ".cs-list", ".fl-grid", ".ph-grid",
    ".sl-grid", ".notebook", ".vocab", ".vtable", ".tk-grid", ".m-grid", ".notes-list", ".hw-list", ".cd-list", ".lv-list", ".hgrid", ".lb-hwl", ".chiplist", ".hs-grid"].join(",");
  const KEEP = ".next,.cur,.on,[aria-current=true],[aria-pressed=true]";
  const M = new WeakMap();
  const css = document.createElement("style");
  css.textContent = `.lz-more{grid-column:1/-1;flex:1 1 100%;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 4px;padding:12px 16px;border-radius:14px;border:1px dashed rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:14px;cursor:pointer}
  .lz-end{grid-column:1/-1;flex:1 1 100%;width:100%;text-align:center;margin:14px 0 6px;padding:10px;font-size:13px;color:rgba(255,255,255,.6);border-top:1px solid rgba(255,255,255,.12)}
  .lz-more:hover{background:rgba(255,255,255,.16)}.lz-more i{width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:lzspin 1s linear infinite;opacity:.7}
  /* text and cards outside the screen are not drawn at all until you scroll to them */
  .dict-sec,.vgroup,.wrow,.vrow,.bk-card,.lb-nbi,.hc-qa,.cd-list>li,.notes-list>div{content-visibility:auto;contain-intrinsic-size:auto 84px}
  @keyframes lzspin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.lz-more i{animation:none}}`;
  document.head.appendChild(css);

  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) more(e.target._lzBox); }), { rootMargin: "500px 0px" }) : null;
  let mo;
  const label = st => { const n = st.rest.length; st.sent.innerHTML = `<i></i>Показати ще ${Math.min(STEP, n)} · залишилось ${n}`; };

  function proc(el) {
    if (!el || !el.isConnected || el.closest("[data-nolazy]")) return;
    const old = M.get(el); if (old) { io && io.unobserve(old.sent); old.sent.remove(); M.delete(el); }
    const kids = [...el.children].filter(c => !c.classList.contains("lz-more"));
    if (kids.length <= STEP + SLACK) return;
    let keep = STEP; for (let i = kids.length - 1; i >= STEP; i--) if (kids[i].matches(KEEP)) { keep = Math.ceil((i + 1) / STEP) * STEP; break; }
    if (kids.length <= keep + SLACK) return;
    const rest = kids.slice(keep); rest.forEach(c => c.remove());
    const sent = document.createElement("button"); sent.type = "button"; sent.className = "lz-more"; sent._lzBox = el;
    sent.onclick = e => { e.stopPropagation(); more(el); };
    const st = { rest, sent }; M.set(el, st); label(st); el.appendChild(sent);
    if (io) io.observe(sent);
  }
  function more(el, all) {
    const st = M.get(el); if (!st) return;
    const batch = st.rest.splice(0, all ? st.rest.length : STEP), f = document.createDocumentFragment();
    batch.forEach(c => f.appendChild(c)); el.insertBefore(f, st.sent);
    if (mo) mo.takeRecords();
    batch.forEach(c => { if (c.nodeType === 1) { if (c.matches(SEL)) proc(c); c.querySelectorAll(SEL).forEach(proc); } });
    if (io) io.unobserve(st.sent);
    if (!st.rest.length) { st.sent.remove(); M.delete(el); if (!all) { const end = document.createElement("div"); end.className = "lz-end"; end.textContent = `✓ Це все: ${[...el.children].filter(c => !c.classList.contains("lz-end")).length}`; el.appendChild(end); } } // Lana 12-17: a clear end of the list
    else { label(st); if (io && !all) requestAnimationFrame(() => st.sent.isConnected && io.observe(st.sent)); }
    if (mo) mo.takeRecords();
    const P = window.APP && window.APP.PIC; if (P && P.autoFill) setTimeout(() => P.autoFill(), 300);
  }
  // show everything inside a root (used by search boxes and «show all» style buttons)
  function flush(root) { (root || document).querySelectorAll(SEL).forEach(el => { if (M.has(el)) more(el, true); }); (root || document).querySelectorAll(SEL).forEach(el => { if (M.has(el)) more(el, true); }); }

  function scan(nodes) {
    const set = new Set();
    nodes.forEach(n => { if (n.nodeType !== 1) return; if (n.matches(SEL)) set.add(n); n.querySelectorAll(SEL).forEach(x => set.add(x)); });
    set.forEach(proc);
  }
  function start() {
    const root = document.getElementById("view") || document.body;
    mo = new MutationObserver(recs => {
      const nodes = [];
      recs.forEach(r => { if (r.target.nodeType === 1 && r.target.matches && r.target.matches(SEL)) nodes.push(r.target); r.addedNodes.forEach(n => nodes.push(n)); });
      if (nodes.length) scan(nodes);
      mo.takeRecords();
    });
    mo.observe(root, { childList: true, subtree: true });
    scan([root]); mo.takeRecords();
    // typing in a search box (or «Показати всі переклади») needs every card in the page
    document.addEventListener("input", e => { if (e.target.matches && e.target.matches("input[type=search], #wq, #dictQ, #vQ, #bkQ")) flush(document.getElementById("view")); }, true);
    document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#nbReveal, #vHide")) flush(document.getElementById("view")); }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  (window.APP = window.APP || {}).LAZY = { STEP, more, flush, proc };
})();
