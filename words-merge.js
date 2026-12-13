/* Joins TOPIC_BANK entries that share a topic id (bank1-3 + words-*.js) into one topic, so the bank shows one card per topic.
   Runs before daily.js. A word already listed at a lower level in the same topic is skipped. */
(function () {
  const B = window.TOPIC_BANK || [], LV = ["A1", "A2", "B1", "B2", "C1", "C2"], by = {}, out = [];
  B.forEach(t => { const [id, emo, title, lv, sits] = t; let m = by[id];
    if (!m) { m = by[id] = [id, emo || "📘", title || id, {}, (sits || []).slice()]; out.push(m); }
    else { if (!m[1] || m[1] === "📘") m[1] = emo || m[1]; if (m[2] === id && title) m[2] = title; m[4] = m[4].concat(sits || []); }
    LV.forEach(L => { if (lv && lv[L]) m[3][L] = m[3][L] ? m[3][L] + ";" + lv[L] : lv[L]; }); });
  out.forEach(m => { const seen = new Set(); LV.forEach(L => { if (!m[3][L]) return;
    m[3][L] = m[3][L].split(";").filter(p => { const k = p.split("|")[0].trim().toLowerCase(); if (!k || seen.has(k)) return false; seen.add(k); return true; }).join(";"); }); });
  window.TOPIC_BANK = out;
  const u = {}, byLevel = {}; LV.forEach(L => { byLevel[L] = 0; out.forEach(m => (m[3][L] || "").split(";").forEach(p => { const k = p.split("|")[0].trim().toLowerCase(); if (k && !u[k]) { u[k] = L; byLevel[L]++; } })); });
  window.WORDS_10K = { topics: out.length, total: Object.keys(u).length, byLevel };
})();
