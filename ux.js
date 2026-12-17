/* Small helpers everywhere: a hidden (blurred) translation under every exercise sentence, hover translation of words. */
(function () {
  const A = window.APP; if (!A) return;
  const { esc, lookup, wordKey } = A;
  let TR = {}; try { TR = JSON.parse(localStorage.getItem("lana-tr") || "{}"); } catch (e) {}
  const saveTR = () => { try { localStorage.setItem("lana-tr", JSON.stringify(TR)); } catch (e) { TR = {}; } };
  // ready translations (tr-pack.js), loaded on the first tap: they work on github.io too, where there is no AI
  let packP = null; const pack = () => packP || (packP = window.TR_PACK ? Promise.resolve() : new Promise(ok => { const sc = document.createElement("script"); sc.src = "tr-pack.js"; sc.onload = sc.onerror = () => ok(); document.head.appendChild(sc); }));
  async function translate(en) {
    if (TR[en]) return TR[en];
    await pack(); const P = window.TR_PACK || {}; if (P[en]) return P[en];
    const s = await A.getSample(); if (!s) throw { code: "unavailable" };
    const r = await s(`Translate this English sentence into natural Ukrainian. Answer with only the translation.\n\n${en}`, { modelTier: "quick" });
    const t = String(r.text || "").trim().replace(/^["«]|["»]$/g, ""); if (!t) throw 0; TR[en] = t; saveTR(); return t;
  }
  const SEL = ".ex .sent[data-s], .gq-q, .test-q[data-s], .cs-story p, .fn-q";
  function addLines(root) {
    root.querySelectorAll(SEL).forEach(el => {
      if (el.dataset.trAdded) return; const en = (el.dataset.s || el.textContent || "").replace(/^🔊\s*/, "").trim();
      if (!en || en.length < 8 || !/[A-Za-z]{3}/.test(en)) return; el.dataset.trAdded = 1;
      const b = document.createElement("button"); b.type = "button"; b.className = "tr-line"; b.dataset.en = en;
      b.innerHTML = TR[en] ? `<span class="blur">${esc(TR[en])}</span>` : `<span class="blur">Тут переклад речення українською</span>`; b.title = "Натисни, щоб побачити переклад";
      el.after(b);
    });
  }
  document.addEventListener("click", async e => {
    const b = e.target.closest(".tr-line"); if (!b) return; e.preventDefault();
    const sp = b.querySelector("span");
    if (!sp.classList.contains("blur")) { sp.classList.add("blur"); return; }
    if (TR[b.dataset.en]) { sp.textContent = TR[b.dataset.en]; sp.classList.remove("blur"); return; }
    sp.classList.remove("blur"); sp.textContent = "Перекладаю…";
    try { sp.textContent = await translate(b.dataset.en); } catch (er) { if (er && er.code === "unavailable") { sp.textContent = "Для цього речення перекладу ще немає"; } else { sp.textContent = "Не вийшло, натисни ще раз"; sp.classList.add("blur"); } }
  });
  // LANA (12-16): every translation is hidden until tapped. Mark it with class "tuk"; [data-tuk-all] shows/hides all on the page.
  document.addEventListener("click", e => {
    const all = e.target.closest("[data-tuk-all]");
    if (all) { const root = all.closest("#view, .page, body") || document; const show = !all.classList.contains("on"); all.classList.toggle("on", show);
      root.querySelectorAll(".tuk").forEach(x => x.classList.toggle("on", show)); all.textContent = show ? "🙈 Сховати переклад" : "👁 Показати переклад"; return; }
    const t = e.target.closest(".tuk"); if (!t) return;
    if (!t.classList.contains("on")) { e.preventDefault(); e.stopPropagation(); t.classList.add("on"); } else if (t.tagName === "BUTTON") t.classList.remove("on");
  }, true);
  let pend = false; new MutationObserver(() => { if (pend) return; pend = true; setTimeout(() => { pend = false; addLines(document); }, 250); }).observe(document.body, { childList: true, subtree: true });
  addLines(document);

  // hover a word (mouse only): quick translation tip
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const tip = document.createElement("div"); tip.className = "w-tip"; document.body.appendChild(tip); let t;
    document.addEventListener("mouseover", e => { const w = e.target.closest(".w"); clearTimeout(t); if (!w) { tip.classList.remove("on"); return; }
      t = setTimeout(() => { const k = w.textContent, s = (A.S.words[wordKey(k)] || {}).uk || (lookup(k) || {}).uk; if (!s) { tip.textContent = "натисни для перекладу"; } else tip.textContent = s; const r = w.getBoundingClientRect(); tip.style.left = r.left + r.width / 2 + "px"; tip.style.top = r.top - 6 + "px"; tip.classList.add("on"); }, 350); });
  }
  const css = document.createElement("style"); css.textContent = `
  .tr-line { display: block; margin: 2px 0 8px; padding: 2px 8px; border: 0; border-left: 2px solid rgba(250,204,21,.5); background: none; color: inherit; font: inherit; font-size: 13.5px; text-align: left; cursor: pointer; opacity: .85; }
  .tr-line .blur { filter: blur(5px); user-select: none; }
  .tuk { cursor: pointer; transition: filter .2s; } .tuk:not(.on) { filter: blur(6px); user-select: none; -webkit-user-select: none; }
  button.tuk { border: 0; background: none; font: inherit; color: inherit; padding: 0; text-align: left; }
  .tr-line::before { content: "🇺🇦 "; }
  .w-tip { position: fixed; z-index: 300; transform: translate(-50%, -100%); padding: 4px 10px; border-radius: 8px; background: #17162a; color: #fde68a; font-size: 13px; pointer-events: none; opacity: 0; transition: opacity .15s; white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,.4); } .w-tip.on { opacity: 1; }
  .cs-story .tr-line, .fn-q + .tr-line { font-family: Inter, sans-serif; color: inherit; }
  `; document.head.appendChild(css);
})();
