/* lesson.js — step-by-step lessons in Lailish's own look (Lana 12-17: as clear as the big apps, but NOT copied).
   Idea: every lesson is a house on the level's night street. Answer right and its windows light up.
   1) Level street (phone level page): districts = grammar groups (neon number sign), houses on both sides of a dashed
      street, lit windows = done, the character stands at «ти тут». Tap a house → glass card → «Засвітити будинок».
   2) Player (everywhere): street lamps light up as progress, the character asks every task in a speech bubble and answers
      it (voice), glass pill answers with gradient/neon glow, own soft e-piano sounds, mistakes come back once at the end.
      Result = the house lights up window by window. Score = first-try answers, so a unit is «пройдено» (best ≥ 70) only by real work.
   A.LESSON = { open(unitId), steps(unit), house() } · [data-lesson="unit-id"] buttons open the player. */
(() => {
  const A = window.APP; if (!A) return;
  try { if (window.splitPairs) window.splitPairs(A.C); } catch (e) {} // pairs → two words (tasks.js), again for units added later
  // words already saved to «Повторення» with a pair translation («big» = «великий — маленький») get their own one: «великий»
  const fixSaved = () => { try { const W = (A.S || {}).words || {}; let n = 0; Object.values(W).forEach(w => { if (w && typeof w.uk === "string" && / — /.test(w.uk) && !/ — /.test(w.en || "")) { w.uk = w.uk.split(/\s+—\s+/)[0].trim(); n++; } }); if (n && A.persist) A.persist(); return n; } catch (e) { return 0; } };
  fixSaved(); setTimeout(fixSaved, 6000); // again after cloud sync pulls her words
  const esc = A.esc, PH = "(max-width: 720px)", phone = () => matchMedia(PH).matches;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => (A.norm ? A.norm(s) : String(s).toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim());
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const LVC = { A1: "#facc15", A2: "#fb923c", B1: "#ef4444", B2: "#f472b6", C1: "#a78bfa", C2: "#60a5fa" };
  const LVI = { A1: "#3a2c00", A2: "#3b1600", B1: "#fff", B2: "#fff", C1: "#fff", C2: "#fff" };
  const S = () => A.S;
  const best = id => ((S().units || {})[id] || {}).best;
  const done = id => (best(id) || 0) >= 70;
  const say = t => { try { if (!(window.isMuted && window.isMuted())) A.speak(t); } catch (e) {} };

  /* ---------- own UI sounds (Web Audio, nothing copied) ---------- */
  let ac = null;
  const sndOn = () => { try { return localStorage.getItem("lana-lsnd") !== "0" && !(window.isMuted && window.isMuted()); } catch (e) { return true; } };
  const ctx = () => { if (!sndOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); return ac; } catch (e) { return null; } };
  function tone(f, t0, dur, vol, type = "sine", to) {
    const c = ctx(); if (!c) return; const t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur * .8);
    lp.type = "lowpass"; lp.frequency.value = 5200; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(lp); lp.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + .05);
  }
  const SND0 = {
    tap: () => tone(1320, 0, .06, .05, "triangle"),
    ok: () => { [659.25, 987.77].forEach((f, k) => { tone(f, k * .08, .5, .09, "sine"); tone(f * 2.003, k * .08, .25, .025, "triangle"); }); tone(1975.5, .16, .4, .02, "sine"); },
    no: () => { tone(392, 0, .22, .07, "triangle", 370); tone(311.1, .14, .4, .07, "triangle", 294); },
    pair: () => tone(1046.5 + Math.random() * 200, 0, .14, .07, "triangle"),
    combo: () => [659.25, 783.99, 987.77, 1318.5].forEach((f, k) => { tone(f, k * .07, .45, .07, "sine"); tone(f * 2, k * .07, .2, .02, "triangle"); }),
    done: () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, k) => tone(f, k * .11, .35, .1, "triangle")); [523.25, 659.25, 783.99].forEach(f => tone(f, .5, 1.1, .05, "sine")); tone(2093, .55, .6, .02, "sine"); }
  };

  const SFXMAP = { tap: "tap", ok: "ok", no: "no", pair: "toggle", combo: "streak", done: "levelup" };
  const SND = {}; Object.keys(SND0).forEach(k => SND[k] = () => { const F = window.LailishSFX; if (!sndOn()) return; if (F && F.on()) return F.play(SFXMAP[k]); SND0[k](); });

  /* ---------- steps from a unit ---------- */
  /* Lana 12-22 picked «Сходинки + більше писати»: every word climbs a ladder over lessons:
     0 choose the meaning → 1 choose the English → 2 write it (first letters shown) → 3+ write it with no hint.
     After a lesson ≥90% everything starts one step higher (hard()). S.wl[en] = step. */
  const WL = () => (S().wl = S().wl || {}), wlKey = en => String(en || "").toLowerCase().trim();
  const wlGet = en => WL()[wlKey(en)] || 0, hard = () => (S().lsHard || 0) >= 90;
  function wlMark(s, ok) { const en = s.en || (s.w && s.a); if (!en) return; const W = WL(), k = wlKey(en), v = W[k] || 0; W[k] = ok ? Math.min(5, v + 1) : Math.max(0, v - 1); }
  const hintOf = a => String(a).split(/\s+/).map(w => w.replace(/[A-Za-z]/g, (c, i) => i === 0 ? c : "_")).join("   ");
  const wtype = (en, uk, hint) => { const a = String(en).replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim() || en; return { k: "type", w: 1, en, uk, a, say: a, hint: hint ? hintOf(a) : "" }; };
  // Lana 12-22 «до граматик має бути просте зрозуміле пояснення»: rule words are marked inside the examples, and every grammar task has a «📘 Правило» hint to open
  function hlRule(line, title) { let h = esc(line); const toks = (String(title).match(/-?[A-Za-z']+/g) || []).filter(t => t.replace("-", "").length >= 1).slice(0, 8);
    toks.forEach(t => { const suf = t[0] === "-", w = t.replace(/^-/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); const re = suf ? new RegExp("\\b([A-Za-z]+" + w + ")\\b(?![^<]*>)", "gi") : new RegExp("\\b(" + w + ")\\b(?![^<]*>)", "gi"); h = h.replace(re, '<mark class="ls-mk">$1</mark>'); }); return h; }
  function ruleHint(s) { if (!s.gm) return ""; const R = gmOf(s.gm[0]), r = R && R[s.gm[1]]; if (!r) return ""; const [t, x, ex] = r;
    return `<details class="ls-rhint"><summary>📘 Правило: ${esc(t)}</summary><p>${esc(x)}</p>${(ex || []).slice(0, 2).map(l => `<div class="ls-rl"><span>${hlRule(l, t)}</span></div>`).join("")}</details>`; }
  const vocabPairs = vocab => (vocab || []).map(s => s.split("|")).filter(v => v[0] && v[1]).flatMap(([en, uk]) => { const E = en.split(/\s+—\s+/), K = uk.split(/\s+—\s+/); return E.length > 1 && E.length === K.length ? E.map((e, i) => [e, K[i]]) : [[en, uk]]; }).map(([en, uk]) => [en.split(/[\/—]/)[0].trim(), uk.replace(/\([^)]*\)/g, m => m.replace(/,/g, "\u0001").replace(/;/g, "\u0002").replace(/—/g, "\u0003")).split(/[;,—]/)[0].replace(/\u0001/g, ",").replace(/\u0002/g, ";").replace(/\u0003/g, "—").trim()]).filter(v => v[0] && v[1]);
  // test 12-30: distractors came from the lesson's 5–6 words only, so «came / caught / come / sat» repeated step after step and
  // «перепрошую» got «come / came». Now: any word she has already seen anywhere in the course can be a look-alike option, each at most twice per lesson
  let seenDict = null; const seenPool = uid => { if (!seenDict) { seenDict = new Map(); try { A.C.levels.forEach(l => l.units.forEach(u => vocabPairs(u.vocab).forEach(([e, k]) => { const key = wlKey(e); if (!seenDict.has(key)) seenDict.set(key, [e, k, u.id]); }))); } catch (e) {} }
    const W = WL(), out = []; seenDict.forEach((v, key) => { if (v[2] !== uid && key in W) out.push([v[0], v[1]]); }); return out; };
  // test 12-31: «a benefit» offered both «вигода» and «перевага» (benefit = «вигода, перевага» elsewhere in the course). Two words are
  // synonyms when ANY of their meanings anywhere in the course share a word; a synonym is never a wrong option.
  let mnMap = null; const mnOf = en => { if (!mnMap) { mnMap = new Map(); try { A.C.levels.forEach(l => l.units.forEach(u => (u.vocab || []).forEach(v => { const i = v.indexOf("|"); if (i < 0) return;
      v.slice(0, i).split(/\s*[\/—]\s*/).forEach(e => { const k = wlKey(e.replace(/\([^)]*\)/g, "")); if (!k) return; const set = mnMap.get(k) || new Set(); (v.slice(i + 1).toLowerCase().replace(/[()]/g, " ").match(/[а-яіїєґ'’]{4,}/g) || []).forEach(t => set.add(t.slice(0, Math.max(4, t.length - 2)))); mnMap.set(k, set); }); }))); } catch (e) {} }
    return mnMap.get(wlKey(String(en).replace(/\([^)]*\)/g, ""))) || new Set(); };
  const synOf = (a, b, ua, ub) => { const A1 = new Set([...mnOf(a)]), B1 = new Set([...mnOf(b)]); [ua, ub].forEach((u, j) => (String(u || "").toLowerCase().match(/[а-яіїєґ'’]{4,}/g) || []).forEach(t => (j ? B1 : A1).add(t.slice(0, Math.max(4, t.length - 2)))));
    for (const t of A1) if (B1.has(t)) return true; return false; };
  function wordSteps(unit) {
    // Lana 12-21: pairs like «busy — quiet|людний — тихий» are TWO words (busy = людний), never «busy = людний — тихий»
    const all = vocabPairs(unit.vocab);
    const isKnown = en => { try { return window.isKnown ? window.isKnown(en) : false; } catch (e) { return false; } };
    const fresh = all.filter(([en]) => !isKnown(en)), pool = (fresh.length >= 3 ? fresh : all);
    const unmet = shuffle(pool.filter(([en]) => !(wlKey(en) in WL()))), pickW = [...unmet, ...shuffle(pool.filter(([en]) => wlKey(en) in WL()))].slice(0, pool.length >= 6 ? 6 : 5), out = [], used = {}, seenX = seenPool(unit.id); // Lana 12-19: 5–6 words per lesson
    pickW.forEach(([en, uk], i) => {
      const k1 = t => String(t).toLowerCase().replace(/\([^)]*\)/g, "").trim().split(/[\s,;/]+/)[0], OF0 = [...all, ...seenX].filter(w => !synOf(w[0], en, w[1], uk) && !(window.isSib && window.isSib(w[0], en)) && (pickW.some(x => x[0] === w[0]) || wlKey(w[0]) in WL()) && w[0] !== en && k1(w[1]) !== k1(uk) && k1(w[0]) !== k1(en)), OF1 = OF0.filter(w => (used[wlKey(w[0])] || 0) < 2), OF = OF1.length >= 4 ? OF1 : OF0, LA = window.lookAlike, others = LA ? LA(en, OF, 2, w => w[0]) : shuffle(OF).slice(0, 2), othersUk0 = LA ? LA(uk, OF, 2, w => w[1]) : others, othersUk = othersUk0.length >= 2 ? othersUk0 : others; // QA 12-21: no second right option («мусити» / «мусити (обставини)»)
      if (others.length < 2) return;
      [...others, ...othersUk].forEach(w => { const k = wlKey(w[0]); used[k] = (used[k] || 0) + 1; });
      const st = wlGet(en) + (hard() ? 1 : 0);
      if (st >= 3) out.push(wtype(en, uk, false));
      else if (st === 2) out.push(wtype(en, uk, true));
      else if (st === 1 || i >= pickW.length - 2) out.push({ k: "wordrev", en, uk, o: shuffle([en, ...others.map(w => w[0])]), a: en, say: en });
      else out.push({ k: "word", en, uk, o: shuffle([uk, ...othersUk.map(w => w[1])]), a: uk, say: en });
    });
    return out;
  }
  /* Lana 12-21 (picked A + C): words with several meanings. A = card «Тут означає» + «Ще значення» (phrases, uk hidden),
     C = task «Що тут означає …?» on a phrase with ANOTHER meaning, then the lesson's meaning again. Data: meanings.js (window.MEANINGS). */
  const MN = w => { const M = window.MEANINGS || {}, k = String(w || "").toLowerCase().replace(/^to\s+/, "").trim(); return M[k] && M[k].length > 1 ? M[k] : null; };
  const mnStem = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, " ").split(/[^а-яіїєґʼ'’]+/).filter(x => x.length > 2).map(x => x.slice(0, 4));
  const mnHere = (list, uk) => { const u = mnStem(uk); let bi = 0, bs = 0; list.forEach((m, i) => { const sc = mnStem(m[1]).filter(x => u.includes(x)).length; if (sc > bs) { bs = sc; bi = i; } }); return bi; };
  const hlW = (t, w) => esc(t).replace(new RegExp("\\b(" + String(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\w*)", "i"), '<mark class="ls-mk">$1</mark>');
  const mnRow = (m, w, on, n) => `<div class="ls-mnr${on ? " on" : ""}"><i class="ls-mnn">${n}</i><button class="ls-hear sm" data-say="${esc(m[0])}" aria-label="Послухати">${spk()}</button><div class="ls-mnt"><b>${hlW(m[0], w)}</b><span class="tuk">${esc(m[1])} · ${esc(m[2])}</span></div></div>`;
  const mnBlock = (w, here) => { const M = MN(w); if (!M) return ""; return `<div class="ls-card ls-mn"><div class="ls-mnl">Тут означає</div>${mnRow(M[here], w, 1, here + 1)}<div class="ls-mnl">Ще значення</div>${M.map((m, i) => i === here ? "" : mnRow(m, w, 0, i + 1)).join("")}</div>`; };
  function mnSteps(words) {
    const out = [];
    words.filter(x => x.mn != null).slice(0, 2).forEach(x => { const M = MN(x.en), here = x.mn, oth = M.map((_, i) => i).filter(i => i !== here); if (!oth.length) return;
      const j = pick(oth), right = M[j][1], wrong = [M[here][1], ...oth.filter(i => i !== j).map(i => M[i][1]), ...words.filter(y => y.en !== x.en && y.uk).map(y => y.uk)];
      const seen = new Set([right.toLowerCase()]), o = [right]; wrong.forEach(t => { const k = String(t).toLowerCase(); if (o.length < 3 && !seen.has(k)) { seen.add(k); o.push(t); } });
      out.push({ k: "choice", q: M[j][0], mnw: x.en, h: `Що тут означає «${x.en}»?`, o: shuffle(o), a: right, say: M[j][0], mnShow: { w: x.en, here } }); });
    return out;
  }
  const morph = w => { if (/\s/.test(w) || w.length < 2) return []; const v = /s$/.test(w) ? [w.replace(/e?s$/, "")] : [w + (/(sh|ch|x|o)$/.test(w) ? "es" : "s")]; if (/^[a-z]+$/.test(w) && !/(ed|ing|s)$/.test(w) && w.length > 2) v.push(w.replace(/e$/, "") + "ing"); if (w === "do") v.push("does", "did"); if (w === "does") v.push("do", "did"); if (/^(is|are|am)$/.test(w)) v.push("is", "are", "am", "be"); if (/^(was|were)$/.test(w)) v.push("was", "were"); return v; };
  function gapSteps(x) {
    const listed = ((x.q || "").match(/\((?:слова|words?)\s*:\s*([^)]*)\)/i) || [])[1], given = listed ? listed.split(",").map(w => w.trim()).filter(Boolean) : [];
    const label = listed ? (x.q || "").replace(/\s*\([^)]*\)\s*\.?$/, "").trim() || "Заповни пропуски" : x.q;
    const items = (x.items || []).slice(0, 4), allAns = (x.items || []).flatMap(s => (s.match(/\{([^}]*)\}/g) || []).map(m => m.slice(1, -1).split("/")[0]));
    return items.map(s => {
      const blanks = (s.match(/\{([^}]*)\}/g) || []).map(m => m.slice(1, -1).split("/"));
      if (!blanks.length) return null;
      const right = blanks.map(b => b[0]), lowR = new Set(blanks.flat().map(w => w.toLowerCase()));
      const dis = shuffle([...new Set([...given, ...allAns, ...right.flatMap(morph)])].filter(w => w && !lowR.has(w.toLowerCase()) && !/\s/.test(w) === !/\s/.test(right[0]))).slice(0, Math.max(2, 5 - right.length));
      return { k: "gap", q: label, s, blanks, bank: shuffle([...right, ...dis]), say: s.replace(/\{([^}]*)\}/g, (m, a) => a.split("/")[0]).replace(/\s*\([^)]*\)\s*$/, "") };
    }).filter(Boolean);
  }
  const unbr = t => String(t || "").replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim(); // «I am (I'm)» → «I am»: brackets can't be built from tiles
  const noHear = () => { try { return +(localStorage.getItem("lana-nohear-until") || 0) > Date.now(); } catch (e) { return false; } };
  window.lailishNoHear = noHear; // other screens can skip their listening steps too
  const laterStep = () => { const H = S().hearLater || []; if (!H.length || noHear()) return null; const h = H[0]; return { k: "order", hear: 1, later: 1, h: "🎧 Відкладене слухання", tiles: shuffle(String(h.a).replace(/[.!?]+$/, "").split(/\s+/)), a: String(h.a).replace(/[.!?]+$/, ""), say: h.say || h.a }; };
  const ruleEn = l => { if (!/[A-Za-z]/.test(l)) return ""; let t = l.replace(/\([^)]*\)/g, " ").replace(/«[^»]*»/g, " ").replace(/[\u0400-\u04FFʼ]+[\u0400-\u04FFʼ'\-]*/g, " ").replace(/\s*(→|—|·)\s*/g, ". ").replace(/\s*\/\s*/g, ", ").replace(/[+]/g, " ").replace(/\s+/g, " ").replace(/(\s*[.,]\s*){2,}/g, ". ").replace(/([?!])\./g, "$1").replace(/^[\s.,]+|[\s,]+$/g, ""); return /[A-Za-z]{2}|\bI\b/.test(t) ? t : ""; };
  // Lana 12-18: lesson = words → rule of the topic → grammar practice → everything mixed
  function ruleSteps(unit, again) {
    const rows = (unit.grammar || []).filter(r => r && r[0] && r[1]).map(([t, x]) => [String(t).replace(/<[^>]*>/g, ""), String(x).split(/<br\s*\/?>/i).map(l => l.replace(/<[^>]*>/g, "").trim()).filter(Boolean)]);
    if (!rows.length) return [];
    const en = ruleEn;
    const card = (rs, k, n) => ({ k: "card", intro: 1, rule: { rows: rs, k, n, again }, en: "", uk: "", sec: "rule", say: rs.flatMap(r => r[1].map(en)).filter(Boolean).slice(0, 3).join(". ") });
    if (again) return [card(rows.slice(0, 4), 1, 1)];
    const cs = []; for (let i = 0; i < rows.length && cs.length < 3; i += 2) cs.push(rows.slice(i, i + 2));
    return cs.map((rs, k) => card(rs, k + 1, cs.length));
  }
  function drillSteps(unit) {
    const out = [], ex = unit.ex || [];
    ex.filter(x => x.t === "gap").forEach(x => out.push(...gapSteps(x)));
    ex.filter(x => x.t === "choice").forEach(x => (x.items || []).slice(0, 3).forEach(([q, o, a]) => out.push({ k: "choice", q: q || x.q, h: x.q, o, a: o[a], say: q && q.includes("_") ? q.replace(/_{2,}/, o[a]) : "" })));
    ex.filter(x => x.t === "order").forEach(x => (x.items || []).filter(([sc]) => sc.includes(" / ")).slice(0, 2).forEach(([sc, ans]) => out.push({ k: "order", tiles: shuffle(sc.split(" / ").map(unbr).filter(Boolean)), a: unbr(ans), say: unbr(ans) })));
    try { const D = window.DRILL; if (D) {
      const ts = D.has(unit.id) ? D.tasksFor(unit, 99) : [], take = (key, n, h) => { const t = ts.find(x => x.key === key); if (t) t.items().slice(0, n).forEach(it => out.push({ k: "choice", q: it.q, h, o: shuffle(it.o), a: it.o[it.a], say: it.say })); };
      take("d-pick0", 2, "Правильно чи помилка?"); take("d-form0", 3, "Заперечення і питання");
      if (!ts.length) { const ap = (D.autoPick(unit)[0] || { items: () => [] }).items().slice(0, 3); ap.forEach(it => out.push({ k: "choice", q: it.q, h: "Правильно чи помилка?", o: shuffle(it.o), a: it.o[it.a], say: it.say })); }
    } } catch (e) {}
    const kinds = ["gap", "choice", "order"], pick = [], seen = new Set();
    // keep a mix of kinds when trimming: take round-robin from each kind
    const by = kinds.map(k => out.filter(x => x.k === k)); for (let r = 0; pick.length < 8 && by.some(b => b[r]); r++) by.forEach(b => { if (b[r] && pick.length < 8 && !seen.has(b[r])) { seen.add(b[r]); pick.push(b[r]); } });
    return pick.map(x => Object.assign(x, { sec: "drill" }));
  }
  // Lana 12-18 «розбий граматику по максимум»: grammar-max.js = small rules per topic, loaded lazily
  const gmMet = id => !window.GRAM_MAX || !(window.GRAM_MAX[id] || []).length || Object.keys((S().gm || {})[id] || {}).some(k => (S().gm[id][k] || {}).b || (S().gm[id][k] || {}).at); // met at least one rule of this topic
  // QA 12-21: each test question belongs to one small rule (best word match with the rule's title, examples and drill answers); asked only when that rule was met
  function testMet(unit) { const T = unit.test || [], R = gmOf(unit.id); if (!window.GRAM_MAX || !R || !R.length) return T; if (!gmMet(unit.id)) return [];
    const wd = x => String(x).toLowerCase().match(/[a-z']+/g) || [], STOP = new Set(["the", "a", "an", "to", "of", "in", "on", "at", "and", "i", "you", "it", "my", "is", "are"]);
    const bag = R.map(([t, , ex, items]) => { const B = new Map(); const add = (str, w) => wd(str).forEach(x => { if (!STOP.has(x)) B.set(x, (B.get(x) || 0) + w); }); add(t, 3); (items || []).forEach(i => { add(i[1], 3); add(i[0], 1); }); (ex || []).forEach(e => add(e, 1)); return B; });
    return T.filter(([q, o, a]) => { const ans = wd(o[a]), qs = wd(q); let bi = -1, bs = 0; bag.forEach((B, k) => { const sc = ans.reduce((n, x) => n + (B.get(x) || 0) * 2, 0) + qs.reduce((n, x) => n + (B.has(x) ? 1 : 0), 0); if (sc > bs) { bs = sc; bi = k; } }); return bi < 0 ? true : gmIn(unit.id, bi); }); }
  function gmLoad() { if (window.GRAM_MAX && window.MEANINGS) return Promise.resolve(); if (!gmLoad.p) { const ld = src => new Promise(res => { const sc = document.createElement("script"); sc.src = src; sc.async = true; sc.onload = sc.onerror = () => res(); document.head.appendChild(sc); }); gmLoad.p = Promise.all([window.GRAM_MAX ? 0 : ld("grammar-max.js"), window.MEANINGS ? 0 : ld("meanings.js")]); } return gmLoad.p; }
  const gmOf = id => (window.GRAM_MAX || {})[id] || null;
  const gmSt = id => { const G = S().gm = S().gm || {}; return G[id] = G[id] || {}; };
  const gmFill = (q, a) => q.replace(/_{2,}/, a === "—" ? "" : a).replace(/\s+/g, " ").replace(/\s([.,!?])/g, "$1").trim();
  /* Lana 12-18: every small rule is met 8 times like words (0, 1, 3, 5, 7, 14, 21, 30 days, then monthly),
     and ONE grammar topic is learned over 5 days: its rules come in portions over 4 days, day 5 = consolidation, then the next topic. */
  const GI = [0, 1, 3, 5, 7, 14, 21, 30], DAY = 864e5, GD = 5;
  const d0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const gmR = (u, k) => { const g = gmSt(u), r = g[k] = g[k] || {}; if (r.at && !r.b) { r.b = 1; r.t0 = r.at; r.n = d0(r.at) + DAY; } return r; };
  const gmIn = (u, k) => !!((gmSt(u)[k] || {}).b || (gmSt(u)[k] || {}).at);
  const gmUnits = lv => { const out = [], L0 = lv || (A.gLevel ? A.gLevel() : "A1"); try { const ls = A.C.levels, i = Math.max(0, ls.findIndex(l => l.id === L0)); [...ls.slice(i), ...ls.slice(0, i)].forEach(l => l.units.forEach(u => { if (gmOf(u.id)) out.push(u.id); })); } catch (e) {} return out; };
  function gmDue() { const now = d0(), out = []; Object.keys(S().gm || {}).forEach(u => { const R = gmOf(u); if (!R) return; Object.keys(S().gm[u]).forEach(k => { if (!R[k]) return; const r = gmR(u, k); if (r.b && r.n <= now && r.rv !== now) out.push([u, +k, r.n]); }); }); return out.sort((a, b) => a[2] - b[2]); }
  /* Lana 12-19: easy topic = practised 3–4 times and done; hard topic = longer, judged from her first-try answers */
  const gmAcc = u => { let ok = 0, n = 0; Object.values(gmSt(u)).forEach(r => { ok += r.ok || 0; n += r.tot || 0; }); return n ? { a: ok / n, n } : { a: null, n: 0 }; };
  // Lana 12-19 07:50: a topic lasts until it is practised, not a number of days. Mastered rule = enough first-try right answers
  const gmMast = (u, k) => { const r = gmSt(u)[k] || {}, ok = r.ok || 0, n = r.tot || 0, a = n ? ok / n : 0; return (ok >= 3 && a >= .85) || (ok >= 5 && a >= .7) || ok >= 8; };
  const gmReady = (u, k) => ((gmSt(u)[k] || {}).ok || 0) >= 2; // practised enough to bring the next rules
  function gmFocus(want, lv) { // the one topic of these days
    const P = S().gmPlan = S().gmPlan || {}, now = d0();
    const allIn = u => (gmOf(u) || []).every((_, k) => gmIn(u, k));
    if (P.u && gmOf(P.u) && !(allIn(P.u) && (gmOf(P.u) || []).every((_, k) => gmMast(P.u, k)))) return P;
    const pick = (want && gmOf(want) && !(allIn(want) && gmOf(want).every((_, k) => gmMast(want, k)))) ? want : gmUnits(lv).find(u => !allIn(u));
    if (!pick) return P; if (P.u !== pick || !P.start) { P.u = pick; P.start = now; P.days = {}; }
    return P;
  }
  function gmToday(P) { // new rules allowed today for the focus topic
    if (!P || !P.u) return []; const R = gmOf(P.u) || [], ks = R.map((_, k) => k);
    if (!ks.filter(k => gmIn(P.u, k)).every(k => gmReady(P.u, k))) return []; // first practise the rules already met
    return ks.filter(k => !gmIn(P.u, k)).slice(0, 2);
  }
  const gmMeet = r => Math.min(8, r.b || 0); // meetings done (intro = 1)
  function gmRuleSteps(u, k, mode) { // mode: new | rev | prac
    const R = gmOf(u); if (!R || !R[k]) return []; const [t, x, ex, items] = R[k], f = A.findUnit(u), r = (gmSt(u)[k] || {}), out = [];
    out.push({ k: "card", intro: 1, en: "", uk: "", sec: "rule", rule: { gm: { t, x, ex }, k: k + 1, n: R.length, again: mode !== "new", mode, meet: mode === "rev" ? gmMeet(r) + 1 : mode === "new" ? 1 : gmMeet(r), topic: f && f.unit.title }, say: ex.join(". "), gmk: [u, k], gmNew: mode === "new" });
    const its = shuffle(items).slice(0, 2);
    its.forEach(([q, a, ...w], j) => { if ((mode !== "new" || hard()) && (r.ok || 0) >= 2 && (j === 0 || hard()) && /___/.test(q) && String(a).split(/\s+/).length <= 3) { out.push({ k: "type", g: 1, q, a, say: gmFill(q, a), h: `Правило ${k + 1} · ${t}`, sec: "drill", gm: [u, k], gmRev: mode === "rev", gmN: its.length }); return; }
      const say = /___/.test(q) ? gmFill(q, a) : (/^[A-Z][^:]*[.?!]$/.test(a) ? a : ""); out.push({ k: "choice", q, h: `Правило ${k + 1} · ${t}`, o: shuffle([a, ...w]), a, say, sec: "drill", gm: [u, k], gmRev: mode === "rev", gmN: its.length }); });
    const e = (ex || []).map(unbr).find(z => /^[A-Za-z][A-Za-z' ,]*[.?!]?$/.test(z) && z.split(/\s+/).length >= 3 && z.split(/\s+/).length <= 9);
    if (e && mode === "new") { const a = e.replace(/[.!?]+$/, ""); out.push({ k: "order", tiles: shuffle(a.split(/\s+/)), a, say: e, h: `Правило ${k + 1} · склади речення`, sec: "drill", gm: [u, k] }); }
    return out;
  }
  function gmPlanSteps(unitId, maxRev, lv) {
    if (!window.GRAM_MAX) return null;
    const out = [], due = gmDue().slice(0, maxRev || 3), P = gmFocus(unitId, lv), nw = gmToday(P);
    due.forEach(([u, k]) => out.push(...gmRuleSteps(u, k, "rev")));
    nw.forEach(k => out.push(...gmRuleSteps(P.u, k, "new")));
    if (P.u && !nw.length && out.filter(x => x.sec === "rule").length < 3) { const R = gmOf(P.u) || [], seenK = R.map((_, k) => k).filter(k => gmIn(P.u, k) && !gmMast(P.u, k) && !nw.includes(k) && !due.some(d => d[0] === P.u && d[1] === k)); shuffle(seenK).sort((a, b) => ((gmSt(P.u)[a] || {}).ok || 0) - ((gmSt(P.u)[b] || {}).ok || 0)).slice(0, 2).forEach(k => out.push(...gmRuleSteps(P.u, k, "prac").map(x => Object.assign(x, { gmPrac: 1 })))); }
    if (unitId && P.u && P.u !== unitId && gmOf(unitId) && !gmIn(unitId, 0)) { const fu = A.findUnit(P.u), R = gmOf(P.u) || [], m = R.filter((_, k) => gmMast(P.u, k)).length; out.unshift({ k: "card", intro: 1, en: "", uk: "", sec: "rule", info: { t: fu ? fu.unit.title : "", m, n: R.length } }); }
    return out;
  }
  function gmMark(s, ok) { // called once per step on the first answer
    if (!s.gm) return; const [u, k] = s.gm, r = gmR(u, k); r.at = Date.now(); r.tot = (r.tot || 0) + 1; if (ok) r.ok = (r.ok || 0) + 1;
    if (!s.gmRev) { try { A.persist(); } catch (e) {} return; }
    L.gmr = L.gmr || {}; const key = u + "|" + k, g = L.gmr[key] = L.gmr[key] || { n: 0, bad: 0 }; g.n++; if (!ok) g.bad = 1;
    if (g.n >= (s.gmN || 1) && r.rv !== d0()) { r.rv = d0(); if (!g.bad) { r.b = Math.min(9, (r.b || 1) + 1); r.n = d0() + (r.b >= 8 ? 30 : GI[r.b] || 30) * DAY; } else { r.b = Math.max(1, (r.b || 1) - 1); r.n = d0() + DAY; r.w = 1; } }
    try { A.persist(); } catch (e) {}
  }
  function gmIntro(s) { if (!s.gmNew) return; const [u, k] = s.gmk, r = gmR(u, k); if (r.b) return; r.b = 1; r.t0 = r.at = Date.now(); r.n = d0() + DAY; const P = S().gmPlan || {}; if (P.u === u) { P.days = P.days || {}; P.days[d0()] = (P.days[d0()] || 0) + 1; } try { A.persist(); } catch (e) {} }
  function gmPracUsed(steps) { if (!steps.some(x => x.gmPrac)) return; const P = S().gmPlan = S().gmPlan || {}; P.pd = P.pd || {}; P.pd[d0()] = 1; Object.keys(P.pd).forEach(k => { if (+k < d0() - 10 * DAY) delete P.pd[k]; }); }
  function gmSession(lvl) {
    const steps = gmPlanSteps(null, 8, lvl); if (steps) gmPracUsed(steps); if (!steps || !steps.length) { A.toast("На сьогодні з граматикою все. Завтра будуть нові правила й повторення 🌙"); return; }
    openSet({ lvl: lvl || "A1", title: "Граматика на сьогодні", ask: "Граматика", items: steps.map(raw => ({ raw })), col: LVC[lvl] || "#ffd60a", seed: 9, done: (r, n) => ({ stars: r >= n * .9 ? 3 : r >= n * .7 ? 2 : r >= n * .5 ? 1 : 0 }) });
  }
  function gmCount(lv) { if (!window.GRAM_MAX) return null; const P = gmFocus(null, lv); return { due: gmDue().length, nw: gmToday(P).length, u: P.u }; }
  function gmSteps(unit) { const g = gmPlanSteps(unit.id, 3); return g || null; } // [] = grammar already practised today: no old-style drills instead
  // QA 12-24: no option may give itself away by repeating the question's word (window.fixObvious in tasks.js)
  const unObv = st => { try { (st || []).forEach(s => { if (!window.fixObvious || !Array.isArray(s.o) || s.o.length < 2) return; if (s.k === "choice") { const n = window.fixObvious(s.q, s.o, s.a); if (n !== s.o && n.join() !== s.o.join()) s.o = shuffle(n); } else if (s.k === "word") { const n = window.fixObvious(s.en, s.o, s.a); if (n.join() !== s.o.join()) s.o = shuffle(n); } else if (s.k === "wordrev") { const n = window.fixObvious(s.uk, s.o, s.a); if (n.join() !== s.o.join()) s.o = shuffle(n); } }); } catch (e) {} return st; };
  function build(unit) { return unObv(build0(unit)); }
  function build0(unit) {
    const U0 = (S().units || {})[unit.id] || null, fresh = !U0 || U0.best == null;
    const words = wordSteps(unit).map(x => Object.assign(x, { sec: "words" }));
    words.forEach(x => { const M = MN(x.en); if (M) x.mn = mnHere(M, x.uk); });
    const m = (unit.ex || []).find(x => x.t === "match"); if (m && m.pairs && m.pairs.length >= 3) words.push({ k: "match", q: m.q, pairs: shuffle(m.pairs).slice(0, 5), sec: "words" });
    const gm = gmSteps(unit), rules = gm ? gm.filter(x => x.sec === "rule") : ruleSteps(unit, !fresh), drills = gm ? gm.filter(x => x.sec === "drill") : drillSteps(unit), gmAll = gm || [...rules, ...drills];
    // Lana 12-21 («Any and some це має бути тема»): no grammar questions of a topic whose rules she hasn't met yet
    const mix = testMet(unit).slice(0, gm ? 2 : 3).map(([q, o, a]) => ({ k: "choice", q, o: shuffle(o), a: o[a], test: 1, say: q.includes("_") ? q.replace(/_{2,}/, o[a]) : (/=\s*$/.test(q) ? q.replace(/=\s*$/, "").trim() : "") }));
    try { const f = A.findUnit(unit.id), ps = f ? phrasesOf(f.level.id, unit.id).slice(0, 2) : []; const plv = f ? f.level.id : "A1"; phItems(plv, gm ? ps.slice(0, 1) : ps).forEach((it, j) => { const at = Math.min(j * 3, mix.length), q = { k: "choice", q: it.q, o: shuffle(it.o), a: it.o[0], say: it.say, ph: it.ph, h: "Фраза цілком" }, c = phNew(it.ph) && phCard(plv, it.ph); mix.splice(at, 0, ...(c ? [c, q] : [q])); }); } catch (e) {}
    // Lana 12-17: listening: a phrase plays, she builds it from words or types it
    const seen = new Set(), sents = [...drills, ...mix].map(x => x.k === "order" ? x.a : x.say).filter(t => t && /[a-z]/i.test(t) && !/_/.test(t)).map(t => unbr(t)).filter(t => { const n = t.split(/\s+/).length; if (n < 3 || n > 10 || seen.has(t)) return false; seen.add(t); return true; });
    if (sents[0]) mix.splice(Math.min(2, mix.length), 0, { k: "order", hear: 1, tiles: shuffle(sents[0].replace(/[.!?]+$/, "").split(/\s+/)), a: sents[0].replace(/[.!?]+$/, ""), say: sents[0] });
    if (sents[1]) mix.push({ k: "type", a: sents[1], say: sents[1] });
    { const lt = laterStep(); if (lt) mix.splice(Math.min(1, mix.length), 0, lt); }
    // ladder inside the lesson: words met by choice now come back to be written (first letters shown)
    words.filter(x => x.k === "word" || x.k === "wordrev").slice(0, hard() ? 4 : 3).forEach((x, j) => mix.splice(Math.min(2 + j * 3, mix.length), 0, wtype(x.en, x.uk, true)));
    // phrases she has met: build them in English from the Ukrainian, with 2 extra tiles
    try { const f = A.findUnit(unit.id), lv = f ? f.level.id : "A1", D = (PHD() || {})[lv] || [], ps = f ? phrasesOf(lv, unit.id) : [];
      ps.filter(p => !phNew(p.en)).slice(0, hard() ? 2 : 1).forEach(p => { const a = unbr(p.en).replace(/[.!?]+$/, ""), ws = a.split(/\s+/); if (ws.length < 2 || ws.length > 9) return;
        const low = new Set(ws.map(x => x.toLowerCase())), ext = shuffle([...new Set(D.filter(x => x.en !== p.en).flatMap(x => unbr(x.en).replace(/[.!?,]+/g, "").split(/\s+/)))].filter(x => x && !low.has(x.toLowerCase()))).slice(0, 2);
        mix.push({ k: "order", tr: p.uk, tiles: shuffle([...ws, ...ext]), xn: ext.length, a, say: p.en }); }); } catch (e) {}
    try { mix.splice(Math.min(1, mix.length), 0, ...mnSteps(words)); } catch (e) {}
    mix.forEach(x => { x.sec = "mix"; });
    // first-time-user test 12-18: a never-seen topic starts with «look and listen» cards of the words it will ask, then the quiz
    const intro = words.filter(x => x.en && x.uk && (fresh || !(wlKey(x.en) in WL()))).slice(0, 6).map(w => ({ k: "card", intro: 1, en: w.en, uk: w.uk, say: w.en, sec: "words", mn: w.mn }));
    return [...intro, ...words, ...gmAll, ...mix];
  }

  /* ---------- Lailish look: night houses that light up ---------- */
  // isometric house: lit = 0..1 share of windows on, state: done / cur / next
  function house(seed, state, lit, big) {
    const h = 44 + (seed * 37 % 4) * 9, roof = seed % 3, cols = 2, rows = Math.max(2, Math.floor((h - 12) / 15));
    const W = [], L = big ? 1 : 0; let n = 0, tot = cols * rows * 2;
    const win = (pts, k) => { const on = n++ < Math.round(tot * lit); return `<polygon class="hw${on ? " on" : ""}" style="--d:${(k * .13).toFixed(2)}s" points="${pts}"/>`; };
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = 30 + c * 13, y = 102 + (x - 24) * .5 - h + 9 + r * 15; W.push(win(`${x},${y} ${x + 8},${y + 4} ${x + 8},${y + 12} ${x},${y + 8}`, r * 4 + c)); }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = 66 + c * 13, y = 120 - (x - 60) * .5 - h + 9 + r * 15; W.push(win(`${x},${y} ${x + 8},${y - 4} ${x + 8},${y + 4} ${x},${y + 8}`, r * 4 + c + 2)); }
    const t = 102 - h, top = roof === 0 ? `<polygon class="hr" points="24,${t} 60,${t - 18} 96,${t} 60,${t + 18}"/><rect class="hr2" x="52" y="${t - 16}" width="16" height="10" rx="2"/>`
      : roof === 1 ? `<polygon class="hr" points="24,${t} 60,${t + 18} 60,${t - 14} 42,${t - 23}"/><polygon class="hr2" points="60,${t + 18} 96,${t} 78,${t - 23} 60,${t - 14}"/>`
      : `<polygon class="hr" points="24,${t} 60,${t - 18} 96,${t} 60,${t + 18}"/><line class="ha" x1="70" y1="${t - 4}" x2="70" y2="${t - 26}"/><circle class="hb" cx="70" cy="${t - 27}" r="2.6"/>`;
    return `<svg class="hs ${state}" viewBox="0 ${t - 32} 120 ${158 - t}" aria-hidden="true"><ellipse class="hg" cx="60" cy="121" rx="46" ry="12"/>
      <polygon class="hl" points="24,${t} 60,${t + 18} 60,120 24,102"/><polygon class="hrt" points="60,${t + 18} 96,${t} 96,102 60,120"/>${top}${W.join("")}
      <polygon class="hdoor" points="64,118 72,114 72,101 64,105"/></svg>`;
  }
  const LAMP = on => `<i class="lm${on ? " on" : ""}"><b></b></i>`;
  const ASK = { wtype: ["Write it in English!", "Напиши англійською"], gtype: ["Write the missing word!", "Впиши пропущене слово"], trorder: ["Say it in English: build it!", "Склади англійською"], speak: ["Listen, then say it!", "Послухай і скажи"], type: ["Listen and type it!", "Послухай і напиши"], card: ["Do you know this one?", "Знаєш це слово?"], word: ["What does it mean?", "Що означає?"], wordrev: ["How do you say it?", "Як сказати англійською?"], choice: ["Pick the right one!", "Обери відповідь"], gap: ["Fill the gaps!", "Заповни пропуски"], order: ["Build the sentence!", "Склади речення"], match: ["Find the pairs!", "Знайди пари"] };
  const SEC = { words: "① Нові слова", rule: "② Правило", drill: "③ Відпрацювання", mix: "④ Усе разом" };
  const HAPPY = [["Nice one!", "Влучно!"], ["Yes! The window is lit!", "Так! Вікно засвітилось!"], ["Great job!", "Чудово!"], ["You got it!", "Саме так!"], ["Perfect!", "Ідеально!"]];
  const OOPS = [["Almost! Look:", "Майже! Дивись:"], ["Not this time. Here it is:", "Цього разу ні. Ось як:"]];

  /* ---------- player ---------- */
  let L = null;
  // Lana 12-17: other characters greet her in each topic, but her chosen character leads and talks the most
  const GUESTS = [["Ruby", "#f472b6"], ["Leo", "#60a5fa"], ["Grace", "#fbbf24"], ["Oscar", "#4ade80"], ["Ivy", "#c084fc"], ["Noah", "#fb923c"], ["Chloe", "#2dd4bf"], ["Henry", "#f87171"]];
  const VOICES = ["buttery", "airy", "glassy", "rounded"];
  // Lana 12-18: the guest resident speaks in another hero's own live voice, never the same as her character
  const guestHero = () => { let me = ""; try { me = String(A.MASCOT.id()).replace(/^3d-/, ""); } catch (e) {} const hs = ["sol", "bea", "tom", "mira", "kai", "zara", "pip", "lumi", "leo", "nova"].filter(h => h !== me); return hs[new Date().getDate() % hs.length]; };
  const guestVoice = () => { let v = "buttery"; try { v = A.MASCOT.voice()[0]; } catch (e) {} return VOICES[(VOICES.indexOf(v) + 2) % 4]; };
  function talkAnim(on) { const w = document.querySelector("#lsn .ls-who:not(.gst)"); if (w) w.classList.toggle("talk", on); }
  // Lana 12-19: on result screens our own mascot Li cheers (not the chosen hero), with Li's own voice
  // Lana 12-22: praise must match the result. tier 3 great (party) · 2 good (thumbs) · 1 passed weakly (think) · 0 not yet (hug)
  const tierOf = (pct, s) => s != null ? Math.max(0, Math.min(3, s)) : pct >= .9 ? 3 : pct >= .8 ? 2 : pct >= .6 ? 1 : 0;
  const liPic = t => `<img class="ls-li" src="stickers/li-${t === true || t >= 3 ? "party" : t >= 2 ? "thumbs" : t >= 1 ? "think" : "hug"}.webp" alt="Лі" data-raw-emoji>`;
  const STAR = on => `<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="${on ? "#ffd60a" : "rgba(255,255,255,.08)"}" stroke="${on ? "#ffe680" : "rgba(255,255,255,.28)"}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  async function leadLi(text) { if (!text) return; const m = document.querySelector("#lsn .ls-endm"); if (m) m.classList.add("talk"); try { if (!(window.isMuted && window.isMuted())) { if (window.sayHero) await window.sayHero(text, "li"); else await say(text); } } catch (e) {} setTimeout(() => { if (m) m.classList.remove("talk"); }, 1600); }
  async function lead(text) { if (!text) return; talkAnim(true); try { await say(text); } catch (e) {} setTimeout(() => talkAnim(false), 1600); }
  async function greet(g, then) { const gw = document.querySelector("#lsn .ls-who.gst"); if (gw) gw.classList.add("talk");
    try { if (!(window.isMuted && window.isMuted()) && window.sayOne) await window.sayOne(g.en, guestVoice(), 1, true, guestHero()); } catch (e) {}
    if (gw) gw.classList.remove("talk"); if (L && L.guest === g) { if (gw && gw.isConnected && L.askB) gw.outerHTML = bubble(L.askB[0], L.askB[1]); lead(then); } }
  function open(id, opt) {
    const f = A.findUnit(id); if (!f) return; opt = opt || {};
    { const run = runOf(id); if (run && !opt.go && !opt.steps) { chooser(run, f.unit.title, () => open(id, { steps: run.steps }), () => open(id, { go: 1 })); return; } }
    if (!(window.GRAM_MAX && window.MEANINGS) && !open.w) { open.w = 1; const t = setTimeout(() => { open.w = 0; open(id); }, 2500); gmLoad().then(() => { clearTimeout(t); if (open.w) { open.w = 0; open(id); } }); return; }
    const steps = opt.steps ? JSON.parse(JSON.stringify(opt.steps)) : build(f.unit); if (!steps.length) { A.go("u-" + id); return; } if (!opt.steps) gmPracUsed(steps);
    L = { f, steps, queue: steps.map((s, i) => i), i: 0, first: {}, solved: {}, right: 0, combo: 0, t0: Date.now(), seed: f.idx + 3, log: [], logged: {} };
    let o = document.getElementById("lsn"); if (!o) { o = document.createElement("div"); o.id = "lsn"; document.body.appendChild(o); bind(o); }
    o.style.setProperty("--lc", LVC[f.level.id] || "#a78bfa"); o.style.setProperty("--li", LVI[f.level.id] || "#fff");
    document.body.classList.add("lsn-open"); o.className = "on";
    S().units[id] = S().units[id] || {}; S().lastUnit = id; A.persist();
    const gn = GUESTS[(f.idx + f.level.units.length) % GUESTS.length]; let gh = ""; try { gh = guestHero(); } catch (e) {} if (gh) gn[0] = gh[0].toUpperCase() + gh.slice(1); L.guest = { name: gn[0], col: gn[1], hero: gh, en: `Hi${nmEn()}! I'm ${gn[0]}. Today's topic is "${f.unit.title}".`, uk: `Привіт${nmUk()}! Я ${gn[0]}. Сьогодні тема «${f.unit.title}».` };
    draw();
  }
  // a set of ready questions {q,o,a,say} (city tasks, residents, week hero) in the same player
  function openSet(cfg) {
    const steps = (cfg.items || []).map(it => it.raw ? Object.assign({}, it.raw) : it.card ? Object.assign({ k: "card" }, it) : ({ k: "choice", ph: it.ph, q: it.q, o: shuffle(window.fixObvious ? window.fixObvious(it.q, it.o, it.o[it.a]) : it.o), a: it.o[it.a], say: it.say || (/_{2,}/.test(it.q) ? it.q.replace(/_{2,}/, it.o[it.a]) : ""), h: it.h || cfg.ask }));
    if (!steps.length) { A.toast("Тут поки немає питань"); return; }
    if (cfg.mix) { // Lana 12-17: every task mixes practice with listening (build what you hear, type what you hear)
      const seen = new Set(), sents = steps.map(x => x.say).filter(t => t && /[a-z]/i.test(t) && !/_/.test(t) && /\s/.test(t)).map(t => unbr(t)).filter(t => { const n = t.split(/\s+/).length; if (n < 3 || n > 10 || seen.has(t)) return false; seen.add(t); return true; });
      if (sents[0]) steps.splice(Math.min(2, steps.length), 0, { k: "order", hear: 1, tiles: shuffle(sents[0].replace(/[.!?]+$/, "").split(/\s+/)), a: sents[0].replace(/[.!?]+$/, ""), say: sents[0] });
      if (sents[1]) steps.push({ k: "type", a: sents[1], say: sents[1] });
      { const lt = laterStep(); if (lt) steps.splice(Math.min(1, steps.length), 0, lt); }
    }
    const lvl = cfg.lvl || "A1", fake = { level: { id: lvl, units: [] }, unit: { id: "" }, idx: 0 };
    L = { f: fake, cfg, steps, queue: steps.map((s, i) => i), i: 0, first: {}, solved: {}, right: 0, combo: 0, t0: Date.now(), seed: cfg.seed || 5, guest: cfg.guest || null, log: [], logged: {} };
    let o = document.getElementById("lsn"); if (!o) { o = document.createElement("div"); o.id = "lsn"; document.body.appendChild(o); bind(o); }
    o.style.setProperty("--lc", cfg.col || LVC[lvl] || "#a78bfa"); o.style.setProperty("--li", LVI[lvl] || "#fff");
    document.body.classList.add("lsn-open"); o.className = "on"; draw();
  }
  function finishSet() {
    const o = document.getElementById("lsn"), c = L.cfg, n = L.steps.filter((x, i) => !x.intro && !(L.skipped || {})[i]).length || 1, r = L.right, out = (c.done && c.done(r, n)) || {}, s = out.stars;
    if (c.rid) saveRun(c.rid, c.title, Math.round(r / n * 100), c.lvl);
    try { A.bump("ex"); } catch (e) {}
    try { A.persist(); A.refreshChrome(); } catch (e) {}
    SND.done(); const ok = !out.redo && (s == null ? r >= Math.ceil(n * .6) : s >= 1), nx = c.next && c.next(), tr = out.redo ? 0 : tierOf(r / n, s);
    o.innerHTML = `${skyline()}<div class="ls-end"><div class="ls-flies">${Array.from({ length: 14 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--y:${(k * 59) % 70}%;--d:${(k % 6) * .4}s"></i>`).join("")}</div>
      <div class="ls-endh sm">${house(L.seed, ok ? "done lighting" : "cur", r / n, 1)}<div class="ls-endm${tr >= 2 ? " dance" : ""}">${liPic(tr)}</div></div>${party(tr)}
      ${s != null ? `<div class="ls-stars" data-raw-emoji role="img" aria-label="${s} з 3 зірок">${[0, 1, 2].map(k => `<i class="${k < s ? "on" : ""}" style="--d:${.3 + k * .18}s">${STAR(k < s)}</i>`).join("")}</div>` : ""}
      <div class="ls-sign">${esc(out.msg || (ok ? "Вікно засвічено!" : "Майже вийшло"))}</div><p class="ls-endp">${esc(c.title || "")}</p>
      <div class="ls-stats"><div style="--c:#5eead4"><b>${r}/${n}</b><span>правильно</span></div><div style="--c:#facc15"><b>+${out.earn != null ? out.earn : r}</b><span>монет</span></div><div style="--c:#f472b6"><b>${s != null ? s + "★" : "✓"}</b><span>${s != null ? "зірок" : "зараховано"}</span></div></div>
      <div class="ls-endb">${(L.cardHist || []).length && L.steps.every(x => x.k === "card") ? `<button class="ls-ghost" data-lundo><span>↶ Повернути останню</span></button>` : ""}${nx ? `<button class="ls-check" data-lnextset><span>${esc(nx.label)}</span></button>` : ""}<button class="${nx ? "ls-ghost" : "ls-check"}" data-lagain><span>Ще раз</span></button>${L.log && L.log.length ? `<button class="ls-ghost" data-lrev><span>📋 Відповіді</span></button>` : ""}<button class="ls-ghost" data-lfin>На вулицю ${esc(L.f.level.id)}</button></div></div>`;
    L.nx = nx; { const ch = L.cheer; setTimeout(() => leadLi(ch), 450); }
  }
  function close() { const hs = document.querySelector("body > .ls-hsheet"); if (hs) hs.remove(); const o = document.getElementById("lsn"); if (o) o.className = ""; document.body.classList.remove("lsn-open"); L = null; try { const v = (A.route() || {}).view; if (v !== "play" && v !== "home") A.render(); } catch (e) {} }
  // the city: every course unit has buildings (stages) in its level's district
  function cityTask(uid, lvl) { const T = (A.GAME && A.GAME.tasks && A.GAME.tasks()) || {}; const ts = T[lvl] || []; return uid ? ts.find(t => t.unit && t.unit.id === uid) : (ts.find(t => A.GAME.unitStars(t) < 1) || ts[0]); }
  function toCity(uid, lvl) { cityGo(() => {}, lvl); }
  // from the city: a lesson stage opens its house on the street (Lana 12-17 evening)
  function focus(lvl, uid, tid) {
    if (L) close(); back = null; backPill();
    const show = () => { const h = uid && document.querySelector(`#view .lp-st[data-lp="${CSS.escape(uid)}"]`); if (!h) return false; h.scrollIntoView({ block: "center", behavior: "smooth" }); h.classList.add("lp-focus"); setTimeout(() => h.classList.remove("lp-focus"), 2400);
      const w = tid && document.querySelector(`#view .lp-w[data-task="${CSS.escape(tid)}"]`); if (w) { w.classList.add("lp-focus"); setTimeout(() => w.classList.remove("lp-focus"), 2400); } return true; };
    if ((A.route() || {}).id === lvl && (A.route() || {}).view === "level" && show()) return;
    A.go(lvl); let n = 0; const t = setInterval(() => { if (show() || ++n > 20) clearInterval(t); }, 150);
  }
  // Lana 12-17: a task from the street opens in its own place in the city (school, library, teacher hall…), then she comes back to the street
  let back = null, backSeen = false, backT = 0;
  function cityGo(fn, lvl) {
    const run = () => { try { fn(); } catch (e) {} }; if (L) close(); back = lvl || null; backSeen = false; backPill();
    if ((A.route() || {}).view === "play") run(); else { A.go("play"); setTimeout(run, 700); }
  }
  function backPill() { let p = document.getElementById("lsBack"); if (!back) { if (p) p.remove(); return; } if (!p) { p = document.createElement("button"); p.id = "lsBack"; p.type = "button"; document.body.appendChild(p); p.onclick = () => goBack(); } p.innerHTML = `<span>‹</span> Вулиця ${esc(back)}`; }
  function goBack() { const lv = back; back = null; backPill(); try { const h = document.querySelector("#gHouse.on .gq-x, #gPanel.on .gq-x"); if (h) h.click(); } catch (e) {} if (lv) setTimeout(() => A.go(lv), 120); }
  setInterval(() => { if (!back) return; const v = (A.route() || {}).view; if (v !== "play") { back = null; backPill(); return; }
    const open = !!document.querySelector("#gHouse.on, #gPanel.on"); if (open) { backSeen = true; backT = 0; return; }
    if (backSeen && ++backT >= 2) goBack(); }, 400);
  const cur = () => L.steps[L.queue[L.i]];
  const mas = cls => A.MASCOT ? A.MASCOT.svg("robot " + (cls || "")) : "";
  const skyline = () => `<div class="ls-sky" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--h:${30 + (k * 53 % 70)}px;--w:${22 + (k * 31 % 26)}px"></i>`).join("")}</div>`;
  function lamps() { return L.steps.map((_, k) => LAMP(L.solved[k])).join(""); }
  function bubble(en, uk, mood) { return `<div class="ls-who ${mood || ""}"><div class="ls-av">${mas()}</div><div class="ls-bub"><b>${esc(en)}</b><span class="tuk">${esc(uk)}</span></div></div>`; }
  function draw() {
    const o = document.getElementById("lsn"), s = cur(); L.sel = null; L.locked = false;
    if (Array.isArray(s.o) && s.a != null) { const key = t => String(t).trim().toLowerCase(), seen = new Set([key(s.a)]); let had = 0; s.o = s.o.filter(t => { if (t === s.a) { if (had) return false; had = 1; return true; } const k = key(t); if (seen.has(k)) return false; seen.add(k); return true; }).map(t => typeof t === "string" ? t.trim() : t); if (typeof s.a === "string") s.a = s.a.trim(); if (s.o.length < 3 && typeof s.a === "string" && /^[A-Za-z]{4,}$/.test(s.a)) { const w = s.a, vs = [w.slice(0, 1) + w.slice(2, 3) + w.slice(1, 2) + w.slice(3), w.replace(/([aeiou])/, "$1$1"), w.slice(0, -1), w.replace(/(.)(.)$/, "$2$1")]; vs.forEach(v => { if (s.o.length < 3 && v !== w && !s.o.some(x => String(x).toLowerCase() === v.toLowerCase())) s.o.push(v); }); s.o = shuffle(s.o); } } // QA 12-21: no twin options («Are»/«are», «headphones »); a spelling task keeps 3 options
    if (noHear()) { if (!o.querySelector(".ls-nohear")) o.insertAdjacentHTML("beforeend", `<button class="ls-nohear" data-hon type="button">🔇 Слухання вимкнено на годину · <u>увімкнути</u></button>`);
      if ((s.k === "order" && s.hear) || (s.k === "type" && !s.w && !s.g)) { const qi = L.queue[L.i]; L.skipped = L.skipped || {}; L.skipped[qi] = 1; if (!s.later) { const H = (S().hearLater || []).filter(x => x.a !== s.a); H.unshift({ a: s.a, say: s.say, at: Date.now() }); S().hearLater = H.slice(0, 20); try { A.persist(); } catch (e) {} } L.i++; if (L.i >= L.queue.length) { (L.cfg ? finishSet : finish)(); return; } return draw(); } }
    else { const p = o.querySelector(".ls-nohear"); if (p) p.remove(); }
    const blank = q => esc(q).replace(/_{2,}/g, '<span class="ls-blank"></span>');
    let body = "", label = s.intro ? (s.phr ? "Нова фраза: подивись і послухай" : "Подивись і послухай нове слово") : "";
    if (s.k === "word") body = `<div class="ls-card"><button class="ls-hear" data-say="${esc(s.en)}" aria-label="Послухати">${spk()}</button><div class="ls-big">${esc(s.en)}</div></div>${opts(s.o)}`;
    if (s.k === "wordrev") body = `<div class="ls-card"><div class="ls-big uk">${esc(s.uk)}</div></div>${opts(s.o)}`;
    if (s.k === "choice") { if (!s.test && s.h) label = s.h; body = `<div class="ls-card ls-q">${s.q && /[A-Za-z]/.test(s.q) ? `<button class="ls-hear sm" data-say="${esc(/_{2,}/.test(s.q) ? s.q.replace(/_{2,}/g, "…") : (s.say || s.q))}" aria-label="Послухати">${spk()}</button>` : ""}<span>${s.mnw ? hlW(s.q, s.mnw) : blank(s.q)}</span></div>${ruleHint(s)}${opts(s.o)}`; }
    if (s.k === "gap") { label = s.q; L.fill = s.blanks.map(() => null); body = `<div class="ls-card ls-gapq">${gapHtml(s)}</div><div class="ls-bank">${s.bank.map((w, j) => `<button class="ls-tile" data-t="${j}">${esc(w)}</button>`).join("")}</div>`; }
    const hearBox = t => `<div class="ls-card ls-hearbox"><button class="ls-hear" data-say="${esc(t)}" aria-label="Послухати ще раз">${spk()}</button><button class="ls-slow" data-slow="${esc(t)}" type="button">🐢 Повільно</button></div><button class="ls-hskip" data-hskip type="button">🔇 Не можу зараз слухати</button>`;
    if (s.k === "type" && s.w) body = `<div class="ls-card"><div class="ls-big uk">${esc(s.uk)}</div>${s.hint ? `<div class="ls-hint" aria-label="Підказка">${esc(s.hint)}</div>` : ""}</div><input class="ls-type" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Напиши англійською" aria-label="Напиши англійською">`;
    else if (s.k === "type" && s.g) { label = s.h || ""; body = `<div class="ls-card ls-q"><span>${blank(s.q)}</span></div>${ruleHint(s)}<input class="ls-type" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${String(s.a).split(/\s+/).length > 1 ? `Впиши пропущені слова (${String(s.a).split(/\s+/).length})` : "Впиши пропущене слово"}" aria-label="Впиши пропущене">`; }
    else if (s.k === "type") body = `${hearBox(s.say)}<input class="ls-type" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Напиши, що ${fm("почула", "почув")}" aria-label="Напиши, що ${fm("почула", "почув")}">`;
    if (s.k === "speak") { L.heard = ""; const mic = A.L && A.L.hasMic && A.L.hasMic(); label = "Прочитай речення вголос"; // Lana 12-19: speaking as the same cards as the game
      body = `<div class="ls-card ls-q ls-spk"><button class="ls-hear sm" data-say="${esc(s.say)}" aria-label="Послухати">${spk()}</button><span class="ls-spt">${esc(s.say)}</span></div><div class="ls-spbar"><button class="ls-slow" data-slow="${esc(s.say)}" type="button">🐢 Повільно</button></div>${mic ? `<button class="ls-mic" type="button"><i><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></i><span>Натисни і скажи</span></button><p class="ls-heard"></p>` : ""}<input class="ls-type ls-sptype" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" lang="en" placeholder="${mic ? `Або впиши, що ${fm("сказала", "сказав")}` : "Мікрофона немає: впиши речення"}">`; }
    if (s.k === "order") { L.line = []; body = `${s.hear ? hearBox(s.say) : s.tr ? `<div class="ls-card"><div class="ls-big uk">${esc(s.tr)}</div>${s.xn ? `<small class="ls-xn">є ${s.xn} зайві слова</small>` : ""}</div>` : ""}<div class="ls-card ls-line" aria-label="Твоє речення"></div><div class="ls-bank">${s.tiles.map((w, j) => `<button class="ls-tile" data-t="${j}">${esc(w)}</button>`).join("")}</div>`; }
    if (s.k === "card" && s.info) { label = "Граматика по черзі"; body = `<div class="ls-card ls-rule"><div class="ls-rh">🗓 Одна граматика за раз</div><div class="ls-rrow"><p class="ls-rx">Зараз ти закріплюєш граматику теми «${esc(s.info.t)}». Відпрацьовано правил: ${s.info.m} з ${s.info.n}. Щойно відпрацюєш їх усі, почнеться граматика наступної теми. Слова й завдання цієї теми можна проходити вже зараз.</p></div></div>`; }
    else if (s.k === "card" && s.rule) { label = s.rule.gm ? `${s.rule.mode === "rev" ? "Повторення" : s.rule.mode === "prac" ? "Ще раз" : "Нове правило"} · зустріч ${Math.min(8, s.rule.meet || 1)} з 8` : s.rule.again ? "Пригадай правило теми" : "Правило теми" + (s.rule.n > 1 ? ` · ${s.rule.k}/${s.rule.n}` : "");
      if (s.rule.gm) { const g = s.rule.gm, M = s.rule.mode; body = `<div class="ls-card ls-rule"><div class="ls-rh">📘 ${M === "rev" ? "Повторення правила" : M === "prac" ? "Ще раз відпрацюй" : "Нове правило"} <small>правило ${s.rule.k}/${s.rule.n}</small></div>${s.rule.topic ? `<div class="ls-rtopic">${esc(s.rule.topic)}</div>` : ""}<div class="ls-rrow"><b>${esc(g.t)}</b><p class="ls-rx">${esc(g.x)}</p>${g.ex.map(l => `<div class="ls-rl"><button class="ls-hear xs" data-say="${esc(unbr(l).replace(/[✗]/g, ""))}" aria-label="Послухати">${spk()}</button><span>${hlRule(l, g.t)}</span></div>`).join("")}</div></div>`; }
      else body = `<div class="ls-card ls-rule"><div class="ls-rh">📘 ${s.rule.again ? "Пригадай правило" : "Правило"}${s.rule.n > 1 ? ` <small>${s.rule.k}/${s.rule.n}</small>` : ""}</div>${s.rule.rows.map(([t, ls]) => `<div class="ls-rrow"><b>${esc(t)}</b>${ls.map(l => { const e = ruleEn(l); return `<div class="ls-rl">${e ? `<button class="ls-hear xs" data-say="${esc(e)}" aria-label="Послухати">${spk()}</button>` : ""}<span>${esc(l)}</span></div>`; }).join("")}</div>`).join("")}</div>`; }
    else if (s.k === "card") body = `<div class="ls-card ls-wcard sw" data-swipe><i class="sw-st k" aria-hidden="true">ЗНАЮ ✓</i><i class="sw-st l" aria-hidden="true">ВЧИТИ ＋</i><div class="sw-in"><div class="sw-face sw-front">${s.pic ? `<div class="ls-wpic">${s.pic}</div>` : ""}<button class="ls-hear" data-say="${esc(s.say || s.en)}" aria-label="Послухати">${spk()}</button><div class="ls-big">${esc(s.en)}</div>${s.ipa ? `<div class="ls-ipa">${esc(s.ipa)}</div>` : ""}<small class="ls-rhint">Згадай ${fm("сама", "сам")}, потім торкнись картки: там переклад</small></div><div class="sw-face sw-back"><button class="ls-hear sm" data-say="${esc(s.say || s.en)}" aria-label="Послухати">${spk()}</button><div class="sw-en">${esc(s.en)}</div><div class="sw-uk">${esc(s.uk || "переклад ще не додано")}</div>${s.ex ? `<div class="ls-ex">${esc(s.ex)}</div>` : ""}<small class="ls-rhint">Торкнись, щоб перевернути назад</small></div></div></div>`;
    if (s.k === "match") { L.m = { l: null, r: null, ok: 0 }; const R = shuffle(s.pairs.map((p, j) => [p[1], j]));
      body = `<div class="ls-match"><div>${s.pairs.map((p, j) => `<button class="ls-mt" data-ml="${j}">${esc(p[0])}</button>`).join("")}</div><div>${R.map(([t, j]) => `<button class="ls-mt" data-mr="${j}">${esc(t)}</button>`).join("")}</div></div>`; }
    const again = L.i >= L.steps.length, ask = s.info ? ["One grammar at a time!", "Граматика по черзі"] : s.rule && s.rule.mode === "rev" ? ["Do you remember this rule?", "Пам'ятаєш це правило?"] : s.rule ? ["Here is the rule. Read and listen!", "Правило теми. Прочитай і послухай"] : s.intro ? (s.phr ? ["A live phrase! Look and listen.", "Жива фраза! Подивись і послухай."] : ["A new word! Look and listen.", "Нове слово! Подивись і послухай."]) : s.hear ? ["Listen and build it!", "Послухай і склади речення"] : s.tr ? ASK.trorder : s.w ? ASK.wtype : s.g ? ASK.gtype : (ASK[s.k] || ASK.choice); L.askB = [again ? "One more time!" : ask[0], again ? "Ще раз ця помилка" : (label || ask[1])];
    if (s.k === "card" && s.intro && s.mn != null) body += mnBlock(s.en, s.mn);
    o.innerHTML = `${skyline()}<div class="ls-top"><button class="ls-x" data-lx aria-label="Закрити урок">✕</button><div class="ls-lamps" aria-label="Прогрес уроку">${lamps()}</div><span class="ls-combo${L.combo >= 3 ? " on" : ""}">×${L.combo}</span>${topicUnit() ? `<button class="ls-snd ls-help" data-lhelp aria-label="Не пам'ятаю тему">?</button>` : ""}<button class="ls-snd${sndOn() ? " on" : ""}" data-lsnd aria-pressed="${sndOn()}" aria-label="Звуки уроку">${sndOn() ? "🔊" : "🔇"}</button></div>
      <div class="ls-body">${s.sec && SEC[s.sec] ? `<div class="ls-secp sp-${s.sec}">${SEC[s.sec]}</div>` : ""}${L.i === 0 && L.guest && !L.greeted ? `<div class="ls-who gst"><div class="ls-av ls-gav" style="--g:${L.guest.col}">${L.guest.hero ? `<img src="heroes/${esc(L.guest.hero)}-0.webp" alt="" onerror="this.remove()">` : ""}<b>${esc(L.guest.name[0])}</b></div><div class="ls-bub"><small class="ls-gname">${esc(L.guest.name)}</small><b>${esc(L.guest.en)} ${esc(again ? "One more time!" : ask[0])}</b><span class="tuk">${esc(L.guest.uk)} ${esc(label || ask[1])}</span></div></div>` : bubble(again ? "One more time!" : ask[0], again ? "Ще раз ця помилка" : (label || ask[1]))}${body}</div>
      <div class="ls-foot"><div class="ls-ans"></div><button class="ls-check" data-lcheck disabled><span>Перевірити</span></button></div>`;
    const kk = s.k + (s.w ? "w" : s.g ? "g" : s.tr ? "t" : "") + (s.rule ? "r" : s.sec === "drill" ? "d" : ""), lineMe = again ? "One more time!" : L.lastK !== kk ? ask[0] : ""; L.lastK = kk;
    if (L.i === 0 && L.guest && !L.greeted) { L.greeted = 1; const g = L.guest; setTimeout(() => greet(g, s.k === "word" ? s.en : lineMe), 300); }
    if (s.k === "speak") { const mb = o.querySelector(".ls-mic"), hp = o.querySelector(".ls-heard");
      if (mb && A.L && A.L.bindMic) A.L.bindMic(mb, { partial: t => { if (hp) hp.textContent = "Слухаю: " + t; }, done: h => { if (!L || cur() !== s) return; L.heard = h || ""; if (hp) hp.textContent = h ? "Почуто: " + h : "Не почула, спробуй ще раз"; ready(!!h); if (h) check(); } }); }
    if (s.k === "speak") setTimeout(async () => { if (lineMe) await lead(lineMe); if (L && cur() === s) say(s.say); }, 250);
    else if ((s.k === "type" && !s.w && !s.g) || s.hear) setTimeout(async () => { if (lineMe) await lead(lineMe); if (L && cur() === s) say(s.say); }, 250);
    else if (s.k === "word") setTimeout(() => lead(s.en), 250);
    else if (lineMe) setTimeout(() => lead(lineMe), 250);
    if (s.k === "match") o.querySelector(".ls-foot").innerHTML = `<p class="ls-tip">Торкнись слова, потім його пару</p>`;
    if (s.k === "card" && s.intro) o.querySelector(".ls-foot").innerHTML = `<button class="ls-check" data-lcard="1"><span>${s.info ? "Зрозуміло →" : s.rule ? (s.rule.gm || s.rule.k >= s.rule.n ? "Зрозуміло, до вправ →" : "Далі →") : "Далі →"}</span></button>`;
    else if (s.k === "card") { const H = L.cardHist || [], kn = H.filter(x => x.ok).length, lr = H.length - kn; // Lana 12-18: swipe cards «переверни і в купку»
      o.querySelector(".ls-foot").innerHTML = `<div class="sw-btns"><button class="sw-b l" data-lcard="0" aria-label="Вчити"><i><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></i><span>Вчити <b>${lr}</b></span></button><button class="sw-b u" data-lundo type="button" aria-label="Повернути останню картку"${H.length ? "" : " disabled"}><i><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></i><span>Назад</span></button><button class="sw-b k" data-lcard="1" aria-label="Знаю"><i><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17 19 7"/></svg></i><span>Знаю <b>${kn}</b></span></button></div>`;
      if (L.undoFrom) { const c = o.querySelector(".ls-wcard"); c.style.transition = "none"; c.style.transform = `translateX(${L.undoFrom * 110}vw) rotate(${L.undoFrom * 20}deg)`; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = ""; c.style.transform = ""; })); L.undoFrom = 0; } }
    try { o.querySelectorAll(".ls-q > span, .ls-gapq").forEach(wrapW); } catch (e) {}
  }
  // Lana 12-19: tap any English word in a task → card with translation + «＋ Вчити» (index.html openWordPop on .w)
  function wrapW(el) { if (!el) return; const tok = t => String(t).split(/([A-Za-z][A-Za-z'’]*(?:-[A-Za-z]+)*)/).map((x, i) => i % 2 ? `<span class="w">${esc(x)}</span>` : esc(x)).join(""); const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), ns = []; while (tw.nextNode()) ns.push(tw.currentNode);
    ns.forEach(n => { const pe = n.parentElement; if (!/[A-Za-z]{2}/.test(n.nodeValue) || !pe || pe.closest(".w, .tuk, button.ls-hear, .ls-tile, [data-say], .ls-mk")) return; const sp = document.createElement("span"); sp.innerHTML = tok(n.nodeValue); n.replaceWith(...sp.childNodes); }); }
  const spk = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const opts = o => `<div class="ls-pick">Обери правильний варіант</div><div class="ls-opts">${o.map((t, j) => `<button class="ls-opt" data-o="${j}"><span>${esc(t)}</span><i class="ls-mark"></i></button>`).join("")}</div>`;
  function gapHtml(s) { let b = -1; return s.s.split(/(\{[^}]*\})/).map(p => p.startsWith("{") ? (b++, `<button class="ls-slot${L.fill[b] != null ? " full" : ""}" data-slot="${b}">${L.fill[b] != null ? esc(s.bank[L.fill[b]]) : "&nbsp;"}</button>`) : esc(p)).join(""); }
  function ready(v) { const b = document.querySelector("#lsn [data-lcheck]"); if (b) b.disabled = !v; }

  function bind(o) {
    // Lana 12-18: placed words in «склади речення» can be dragged to a new place (tap still takes a word back)
    let dg = null;
    o.addEventListener("pointerdown", e => { const t = e.target.closest(".ls-line .ls-tile"); if (!t || !L || L.locked) return; const s = cur(); if (!s || s.k !== "order") return;
      dg = { t, id: +t.dataset.t, x: e.clientX, y: e.clientY, on: false, pid: e.pointerId }; });
    o.addEventListener("pointermove", e => { if (!dg || e.pointerId !== dg.pid) return; const dx = e.clientX - dg.x, dy = e.clientY - dg.y;
      if (!dg.on) { if (Math.hypot(dx, dy) < 8) return; dg.on = true; dg.t.classList.add("drag"); try { dg.t.setPointerCapture(dg.pid); } catch (er) {} }
      e.preventDefault(); dg.t.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`;
      const line = o.querySelector(".ls-line"), others = [...line.querySelectorAll(".ls-tile")].filter(x => x !== dg.t); let at = others.length;
      for (let i = 0; i < others.length; i++) { const r = others[i].getBoundingClientRect(); if (e.clientY < r.top - 4) { at = i; break; } if (e.clientY <= r.bottom + 4 && e.clientX < r.left + r.width / 2) { at = i; break; } }
      dg.at = at; others.forEach((x, i) => x.classList.toggle("ins", i === at)); line.classList.toggle("ins-end", at === others.length); });
    const drop = e => { if (!dg) return; const d = dg; dg = null; if (!d.on) return; o._noClick = Date.now();
      const line = L && o.querySelector(".ls-line"); if (!line) return; line.classList.remove("ins-end");
      if (d.at != null) { const arr = L.line.filter(j => j !== d.id); arr.splice(d.at, 0, d.id); L.line = arr; }
      redrawLine(); try { SND.tap(); } catch (er) {} };
    o.addEventListener("pointerup", drop); o.addEventListener("pointercancel", drop);
    o.addEventListener("click", e => { if (o._noClick && Date.now() - o._noClick < 350) { e.stopPropagation(); e.preventDefault(); } }, true);
    // Lana 12-18: swipe a word card: right = Знаю, left = Вчити; a tap flips it (translation only after you try to recall)
    let sw = null;
    o.addEventListener("pointerdown", e => { const c = e.target.closest("[data-swipe]"); if (!c || !L || L.locked || e.target.closest("button")) return; sw = { c, x: e.clientX, y: e.clientY, dx: 0, id: e.pointerId }; try { c.setPointerCapture(e.pointerId); } catch (er) {} c.classList.add("drag"); });
    o.addEventListener("pointermove", e => { if (!sw || e.pointerId !== sw.id) return; sw.dx = e.clientX - sw.x; const d = sw.dx, f = Math.max(-1, Math.min(1, d / 90));
      sw.c.style.transform = `translate(${d}px, ${Math.abs(d) * .06}px) rotate(${d / 18}deg)`; sw.c.style.setProperty("--k", Math.max(0, f)); sw.c.style.setProperty("--l", Math.max(0, -f));
      o.querySelectorAll(".sw-b").forEach(p => p.classList.toggle("hot", p.classList.contains(d > 0 ? "k" : "l") && Math.abs(d) > 90)); });
    const swEnd = e => { if (!sw || (e && e.pointerId !== sw.id)) return; const { c, dx } = sw; sw = null; c.classList.remove("drag"); o.querySelectorAll(".sw-b").forEach(p => p.classList.remove("hot"));
      if (L && !L.locked && Math.abs(dx) > 90) { swFly(c, dx > 0 ? 1 : -1); cardAnswer(dx > 0); return; }
      c.style.transform = ""; c.style.setProperty("--k", 0); c.style.setProperty("--l", 0);
      if (Math.abs(dx) < 6 && e && e.type === "pointerup") { c.classList.toggle("flip"); SND.tap(); } };
    o.addEventListener("pointerup", swEnd); o.addEventListener("pointercancel", swEnd);
    o.addEventListener("click", e => {
      const t = e.target;
      if (t.closest("[data-lx]")) { if (!L || L.i === 0 || confirm("Вийти з уроку? Прогрес цього уроку не збережеться.")) close(); return; }
      if (t.closest("[data-lhelp]")) { helpSheet(); return; }
      if (t.closest("[data-lsnd]")) { const on = !sndOn(); try { localStorage.setItem("lana-lsnd", on ? "1" : "0"); } catch (er) {} const sb = t.closest("[data-lsnd]"); sb.textContent = on ? "🔊" : "🔇"; sb.classList.toggle("on", on); sb.setAttribute("aria-pressed", String(on)); if (on) SND.tap(); A.toast && A.toast(on ? "🔊 Звуки уроку увімкнено" : "🔇 Звуки уроку вимкнено"); return; }
      // Lana 12-18: can't listen now → «Без звуку» for this session: every listening task is put aside in «Відкладене слухання» and she keeps playing
      if (t.closest("[data-hskip]") && !L.locked) { try { localStorage.setItem("lana-nohear-until", String(Date.now() + 3600e3)); } catch (e) {} A.toast && A.toast("🔇 Вправи на слух вимкнено на 1 годину. Повернемо їх, коли знову зможеш слухати"); SND.tap(); draw(); return; }
      if (t.closest("[data-hon]")) { try { localStorage.removeItem("lana-nohear-until"); } catch (e) {} A.toast && A.toast("🔊 Звук увімкнено, завдання на слух знову в грі"); const p = document.querySelector("#lsn .ls-nohear"); if (p) p.remove(); return; }
      const sl = t.closest("[data-slow]"); if (sl) { try { if (window.sayOne && !(window.isMuted && window.isMuted())) window.sayOne(sl.dataset.slow, undefined, .7); else say(sl.dataset.slow); } catch (er) {} return; }
      const h = t.closest("[data-say]"); if (h) { say(h.dataset.say); h.classList.add("pulse"); setTimeout(() => h.classList.remove("pulse"), 900); return; }
      if (t.closest("[data-lnext]")) { next(); return; }
      if (t.closest("[data-lfin]")) { const lv = L && L.f.level.id; close(); if (lv && (A.route() || {}).view !== lv) A.go(lv); return; }
      if (t.closest("[data-lredo]")) { open(L.f.unit.id, { go: 1 }); return; }
      if (t.closest("[data-lrev]")) { const k = L.cfg ? L.cfg.rid : L.f.unit.id; showReview(runOf(k) || (L.log && { at: Date.now(), p: 0, t: "", log: L.log })); return; }
      if (t.closest("[data-lagain]")) { const c = L.cfg; openSet(Object.assign({}, c, { items: c.again ? c.again() : c.items })); return; }
      if (t.closest(".ls-end [data-lundo]")) { cardUndo(); return; }
      if (t.closest("[data-lnextset]")) { const nx = L && L.nx; if (nx) nx.go(); return; }
      if (!L || L.locked) return; const s = cur();
      if (t.closest("[data-lundo]")) { cardUndo(); return; }
      const cb = t.closest("[data-lcard]"); if (cb && s.k === "card") { if (!s.intro) { const c = o.querySelector(".ls-wcard.sw"); if (c) swFly(c, cb.dataset.lcard === "1" ? 1 : -1); } cardAnswer(cb.dataset.lcard === "1"); return; }
      const op = t.closest(".ls-opt"); if (op) { o.querySelectorAll(".ls-opt").forEach(x => x.classList.toggle("sel", x === op)); L.sel = +op.dataset.o; SND.tap(); ready(true); return; }
      const tile = t.closest(".ls-tile");
      if (tile && tile.closest(".ls-bank") && !tile.classList.contains("used")) { const j = +tile.dataset.t;
        if (s.k === "gap") { const e2 = L.fill.indexOf(null); if (e2 < 0) return; L.fill[e2] = j; }
        if (s.k === "order") L.line.push(j);
        tile.classList.add("used"); SND.tap(); redrawLine(); return; }
      const slot = t.closest(".ls-slot"); if (slot && s.k === "gap") { const k = +slot.dataset.slot; if (L.fill[k] == null) return; o.querySelector(`.ls-bank .ls-tile[data-t="${L.fill[k]}"]`).classList.remove("used"); L.fill[k] = null; redrawLine(); return; }
      if (tile && s.k === "order") { const j = +tile.dataset.t; L.line = L.line.filter(x => x !== j); o.querySelector(`.ls-bank .ls-tile[data-t="${j}"]`).classList.remove("used"); redrawLine(); return; }
      const mt = t.closest(".ls-mt"); if (mt && s.k === "match" && !mt.classList.contains("gone")) matchTap(mt);
      if (t.closest("[data-lcheck]")) check();
    });
    o.addEventListener("input", e => { if (e.target.classList.contains("ls-type") && L && !L.locked) ready(!!e.target.value.trim()); });
    document.addEventListener("keydown", e => {
      if (!L || !document.body.classList.contains("lsn-open")) return;
      const o2 = document.getElementById("lsn");
      if (e.key === "Enter") { const b = o2.querySelector("[data-lnext], [data-lfin]") || o2.querySelector("[data-lcheck]:not([disabled])"); if (b) { e.preventDefault(); b.click(); } }
      if (/^[1-6]$/.test(e.key)) { const b = o2.querySelectorAll(".ls-opt")[+e.key - 1]; if (b) b.click(); }
      if (e.key === "Escape") o2.querySelector("[data-lx]").click();
    });
  }
  function redrawLine() {
    const o = document.getElementById("lsn"), s = cur();
    if (s.k === "gap") { o.querySelector(".ls-gapq").innerHTML = gapHtml(s); ready(L.fill.every(v => v != null)); }
    if (s.k === "order") { o.querySelector(".ls-line").innerHTML = L.line.map(j => `<button class="ls-tile" data-t="${j}">${esc(s.tiles[j])}</button>`).join(""); ready(L.line.length >= s.tiles.length - (s.xn || 0)); }
  }
  function matchTap(b) {
    const o = document.getElementById("lsn"), s = cur(), side = b.dataset.ml != null ? "l" : "r";
    o.querySelectorAll(`[data-m${side}]`).forEach(x => x.classList.toggle("sel", x === b)); L.m[side] = b; SND.tap();
    if (L.m.l && L.m.r) {
      const a = L.m.l, c = L.m.r; L.m.l = L.m.r = null;
      if (a.dataset.ml === c.dataset.mr) { [a, c].forEach(x => { x.classList.remove("sel"); x.classList.add("ok"); setTimeout(() => x.classList.add("gone"), 420); }); SND.pair(); say(s.pairs[+a.dataset.ml][0] + " " + s.pairs[+a.dataset.ml][1]); L.m.ok++;
        if (L.m.ok === s.pairs.length) setTimeout(() => result(!L.m.miss, true), 500); }
      else { L.m.miss = 1; [a, c].forEach(x => { x.classList.remove("sel"); x.classList.add("no"); setTimeout(() => x.classList.remove("no"), 550); }); SND.no(); }
    }
  }
  function check() {
    const s = cur(); let ok = false;
    if (s.k === "word" || s.k === "wordrev" || s.k === "choice") ok = s.o[L.sel] === s.a;
    if (s.k === "gap") ok = L.fill.every((j, k) => s.blanks[k].some(a => norm(a) === norm(s.bank[j])));
    if (s.k === "order") ok = norm(L.line.map(j => s.tiles[j]).join(" ")) === norm(s.a);
    if (s.k === "type") { const cl = t => norm(String(t).replace(/[’‘`]/g, "'").replace(/[.,!?;:"«»]/g, " ")).replace(/\s+/g, " ").trim(); const inp = document.querySelector("#lsn .ls-type"); ok = !!inp && (cl(inp.value) === cl(s.a) || (window.ansEq && window.ansEq(inp.value, s.a))); }
    if (s.k === "speak") { const inp = document.querySelector("#lsn .ls-sptype"), h = L.heard || (inp ? inp.value : ""), cmp = A.SPEAK_CMP;
      const r = cmp ? cmp(s.say, h) : { pct: norm(h) === norm(s.say) ? 100 : 0 }; L.spr = r; ok = r.pct >= 80; }
    if (ok && s.later) { try { S().hearLater = (S().hearLater || []).filter(x => x.a !== s.a); A.persist(); } catch (e) {} }
    result(ok);
  }
  function result(ok, matchDone) {
    const o = document.getElementById("lsn"), s = cur(), qi = L.queue[L.i]; L.locked = true;
    if (L.first[qi] === undefined && s.gm) try { gmMark(s, ok); } catch (e) {}
    if (L.first[qi] === undefined && (s.k === "word" || s.k === "wordrev" || s.w)) try { wlMark(s, ok); } catch (e) {}
    if (L.first[qi] === undefined) { L.first[qi] = ok; if (ok) L.right++; if (s.ph) try { phMark(s.ph, ok); A.persist(); } catch (e) {} }
    if (ok) { L.solved[qi] = 1; L.combo++; } else { L.combo = 0; L.req = L.req || {}; if (!L.req[qi]) { L.req[qi] = 1; L.queue.push(qi); } else L.solved[qi] = 1; }
    if (s.k === "word" || s.k === "wordrev" || s.k === "choice") o.querySelectorAll(".ls-opt").forEach((x, j) => { x.classList.remove("sel"); if (s.o[j] === s.a) x.classList.add("ok"); else if (j === L.sel) x.classList.add("no"); });
    if (s.k === "gap") o.querySelectorAll(".ls-slot").forEach((x, k) => x.classList.add(s.blanks[k].some(a => norm(a) === norm(s.bank[L.fill[k]])) ? "ok" : "no"));
    if (s.k === "order") o.querySelector(".ls-line").classList.add(ok ? "ok" : "no");
    if (s.k === "type") { const inp = o.querySelector(".ls-type"); if (inp) { inp.classList.add(ok ? "ok" : "no"); inp.readOnly = true; } }
    if (s.k === "speak" && L.spr) { const t = o.querySelector(".ls-spt"); if (t && L.spr.html) t.innerHTML = L.spr.html + ` <em class="ls-pct">${L.spr.pct}%</em>`; const inp = o.querySelector(".ls-sptype"); if (inp) inp.readOnly = true; const mb = o.querySelector(".ls-mic"); if (mb) mb.disabled = true; }
    o.querySelector(".ls-lamps").innerHTML = lamps(); if (ok) { const lm = o.querySelectorAll(".ls-lamps .lm")[qi]; if (lm) lm.classList.add("lmx"); }
    const cb = o.querySelector(".ls-combo"); if (cb) { cb.textContent = "×" + L.combo; cb.classList.toggle("on", L.combo >= 3); }
    const right = s.k === "gap" ? s.say : s.k === "match" ? "" : s.k === "type" ? s.say : s.a;
    if (L.log && !L.logged[qi] && !s.intro) { L.logged[qi] = 1; try { L.log.push({ q: qText(s), me: myAns(s), r: right || "", ok: !!ok }); } catch (e) {} }
    const [en, uk] = ok ? (L.combo >= 3 ? [`${L.combo} in a row!`, `${L.combo} поспіль!`] : pick(HAPPY)) : matchDone ? ["Pairs found!", fm("Пари знайдено, одну переплутала", "Пари знайдено, одну переплутав")] : pick(OOPS);
    const who = o.querySelector(".ls-who:not(.gst)") || o.querySelector(".ls-who.gst"); o.querySelectorAll(".ls-who.gst").forEach(x => { if (x !== who) x.remove(); }); if (who) who.outerHTML = bubble(en, uk, ok ? "good" : "bad"); // Lana 12-18: one character bubble, never two in a row
    if (ok) { (L.combo >= 3 && L.combo % 3 === 0 ? SND.combo : SND.ok)(); setTimeout(() => say(s.k !== "match" && s.say ? s.say : en), 200); }
    else { SND.no(); o.querySelector(".ls-body").classList.add("shake"); setTimeout(() => say(right || en), 350); }
    const ans = !ok && right ? `<div class="ls-ans on bad"><span>Правильно</span><b>${esc(right)}</b>${L.req[qi] && !L.solved[qi] ? `<small>повернеться в кінці уроку</small>` : ""}</div>` : ok && s.k === "word" ? `<div class="ls-ans on good"><span>${esc(s.en)}</span><b class="tuk">${esc(s.uk)}</b></div>` : `<div class="ls-ans"></div>`;
    o.querySelector(".ls-foot").innerHTML = `${ans}<button class="ls-check ls-next ${ok ? "good" : "bad"}" data-lnext><span>${ok ? "Далі" : "Зрозуміло, далі"}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
    if (s.k === "word" && ok) try { if (A.addWord && !(window.isKnown && window.isKnown(s.en))) A.addWord(s.en, s.uk, "", true); } catch (e) {}
    // Lana 12-19: a word or phrase she didn't know goes to «Повторення» by itself
    if (!ok) try { if (A.addWord) { if ((s.k === "word" || s.k === "wordrev" || s.w) && s.en) A.addWord(s.en, s.uk, "", true); else if (s.ph) { const lv = (L.f && L.f.level && L.f.level.id) || (L.cfg && L.cfg.lvl) || "A1", p = ((PHD() || {})[lv] || []).find(x => x.en === s.ph); if (p) A.addWord(p.en, p.uk, p.ex || "", true); } } } catch (e) {}
    try { o.querySelectorAll(".ls-opts .ls-opt > span, .ls-ans b:not(.tuk), .ls-ans > span").forEach(wrapW); } catch (e) {}
    try { const bd = o.querySelector(".ls-body"); if (bd && s.mn != null && (s.k === "word" || s.k === "wordrev")) bd.insertAdjacentHTML("beforeend", mnBlock(s.en, s.mn));
      if (bd && s.mnShow) { const M = MN(s.mnShow.w); if (M) bd.insertAdjacentHTML("beforeend", `<div class="ls-card ls-mn"><div class="ls-mnl">Те саме слово, інше значення</div>${mnRow(M[s.mnShow.here], s.mnShow.w, 0, s.mnShow.here + 1)}</div>`); } } catch (e) {}
  }
  // word cards (Lana 12-17): one card per screen, «Знаю» / «Ще не знаю», «не знаю» comes back once at the end
  function cardAnswer(ok) {
    const o = document.getElementById("lsn"), s = cur(), qi = L.queue[L.i]; L.locked = true;
    if (s.intro) { try { gmIntro(s); } catch (e) {} try { if (s.en && s.uk && !s.phr && !s.rule && !s.info && !(wlKey(s.en) in WL())) WL()[wlKey(s.en)] = 0; } catch (e) {} L.solved[qi] = 1; SND.tap(); const r = o.querySelector(".ls-reveal"); if (r) r.classList.add("on"); setTimeout(next, 250); return; }
    try { const k = A.wordKey ? A.wordKey(s.en) : s.en, w = S().words[k], kn = (S().known || {})[k]; (L.cardHist = L.cardHist || []).push({ ok, k, queue: L.queue.slice(), i: L.i, first: Object.assign({}, L.first), solved: Object.assign({}, L.solved), req: Object.assign({}, L.req || {}), right: L.right, combo: L.combo, w: w ? JSON.stringify(w) : null, kn }); } catch (e) {}
    if (L.first[qi] === undefined) { L.first[qi] = ok; if (ok) L.right++; }
    if (ok) { L.solved[qi] = 1; L.combo++; SND.ok(); } else { L.combo = 0; L.req = L.req || {}; if (!L.req[qi]) { L.req[qi] = 1; L.queue.push(qi); } else L.solved[qi] = 1; SND.no(); }
    try { s.onGrade && s.onGrade(ok); } catch (e) {}
    o.querySelector(".ls-lamps").innerHTML = lamps(); const r = o.querySelector(".ls-reveal"); if (r) r.classList.add("on");
    o.querySelector(".ls-wcard").classList.add(ok ? "ok" : "no");
    { const H = L.cardHist || [], p = o.querySelector(`.sw-b.${ok ? "k" : "l"} b`); if (p) { p.textContent = H.filter(x => !!x.ok === ok).length; p.parentNode.classList.add("bump"); } }
    setTimeout(() => say(ok ? s.say || s.en : s.say || s.en), 150); setTimeout(next, o.querySelector(".ls-wcard.sw") ? 420 : ok ? 650 : 1300);
  }
  function swFly(c, dir) { c.classList.remove("drag"); c.classList.add("fly"); c.style.setProperty(dir > 0 ? "--k" : "--l", 1); c.style.transform = `translate(${dir * 110}vw, 40px) rotate(${dir * 24}deg)`; }
  // ↶ «Повернути»: the last swiped card comes back, as if it was never answered (its word goes back to how it was)
  function cardUndo() {
    const H = L && L.cardHist; if (!H || !H.length) return; const p = H.pop();
    Object.assign(L, { queue: p.queue, i: p.i, first: p.first, solved: p.solved, req: p.req, right: p.right, combo: p.combo, locked: false, undoFrom: p.ok ? 1 : -1 });
    try { const W = S().words; if (p.w) { W[p.k] = JSON.parse(p.w); try { A.SYNC && A.SYNC.tomb("words", p.k, false); } catch (e) {} } else if (W[p.k]) { delete W[p.k]; try { A.SYNC && A.SYNC.tomb("words", p.k, true); } catch (e) {} }
      const K = S().known = S().known || {}; if (p.kn) K[p.k] = p.kn; else if (K[p.k]) { delete K[p.k]; try { A.SYNC && A.SYNC.tomb("known", p.k, true); } catch (e) {} } A.persist(); A.refreshChrome && A.refreshChrome(); } catch (e) {}
    SND.tap(); const o = document.getElementById("lsn"); if (o) o.className = "on"; draw();
  }
  // Lana 12-17: a cute «task complete» moment: her character dances and cheers, confetti in bright colours
  /* Lana 12-22: «після кожного уроку я хочу переглянути відповіді» + a past lesson reopens as the SAME lesson.
     S.runs[key] = {at, p, t (title), log:[{q, me, r, ok}], steps (the exact steps), lvl}; key = unit id (lesson) or task id (street task). Max 40 kept. */
  function qText(s) { if (s.k === "word") return s.en; if (s.k === "wordrev" || (s.k === "type" && s.w)) return s.uk; if (s.k === "type" && s.g) return s.q; if (s.k === "type") return "🎧 Послухай і напиши"; if (s.k === "order") return s.tr ? s.tr : s.hear ? "🎧 Послухай і склади речення" : (s.h || "Склади речення"); if (s.k === "speak") return "🎤 " + s.say; if (s.k === "match") return "Знайди пари"; return s.q || s.h || ""; }
  function myAns(s) { const o = document.getElementById("lsn"); if (s.k === "word" || s.k === "wordrev" || s.k === "choice") return L.sel != null ? String(s.o[L.sel]) : ""; if (s.k === "type") { const i = o && o.querySelector(".ls-type"); return i ? i.value.trim() : ""; } if (s.k === "speak") { const i = o && o.querySelector(".ls-sptype"); return L.heard || (i ? i.value : ""); } if (s.k === "order") return (L.line || []).map(j => s.tiles[j]).join(" "); if (s.k === "gap") return (L.fill || []).map(j => j == null ? "…" : s.bank[j]).join(" / "); return ""; }
  function saveRun(key, title, p, lvl) { if (!key || !L || !L.log || !L.log.length) return; try { const R = S().runs = S().runs || {}; const steps = JSON.parse(JSON.stringify(L.steps.filter(x => !x.later))); R[key] = { at: Date.now(), p, t: title, log: L.log.slice(0, 60), steps, lvl };
    const ks = Object.keys(R); if (ks.length > 40) ks.sort((a, b) => R[a].at - R[b].at).slice(0, ks.length - 40).forEach(k => delete R[k]); A.persist(); } catch (e) {} }
  const runOf = key => ((S().runs || {})[key]) || null;
  function reviewHtml(run) { const d = new Date(run.at), when = d.toLocaleDateString("uk-UA", { day: "numeric", month: "long" }) + ", " + d.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
    const bad = run.log.filter(x => !x.ok).length;
    return `<div class="ls-rv" role="dialog" aria-label="Мої відповіді"><div class="ls-rvc"><div class="ls-rvh"><div><b>Мої відповіді</b><small>${esc(run.t || "")} · ${when} · ${run.p}%</small></div><button class="ls-x" data-rvx aria-label="Закрити">✕</button></div>
      <div class="ls-rvs"><span class="ok">✓ ${run.log.length - bad}</span><span class="no">✗ ${bad}</span></div>
      <div class="ls-rvl">${run.log.map((x, i) => `<div class="ls-rvr ${x.ok ? "ok" : "no"}"><i>${x.ok ? "✓" : "✗"}</i><div><p><small>${i + 1}.</small> ${esc(x.q)}</p>${x.ok ? `<span class="me">${esc(x.me || x.r)}</span>` : `<span class="me">Твоя відповідь: <s>${esc(x.me || "—")}</s></span><span class="rt">Правильно: <b>${esc(x.r)}</b></span>`}</div></div>`).join("")}</div></div></div>`; }
  function showReview(run) { if (!run) return; let h = document.querySelector("body > .ls-rvh0"); if (h) h.remove(); h = document.createElement("div"); h.className = "ls-rvh0"; h.innerHTML = reviewHtml(run); document.body.appendChild(h);
    h.addEventListener("click", e => { if (e.target.closest("[data-rvx]") || e.target === h.firstElementChild) h.remove(); }); }
  // a past lesson or task: choose to see the answers, replay the SAME one, or get a new one
  function chooser(run, title, same, fresh) { let h = document.querySelector("body > .ls-rvh0"); if (h) h.remove(); h = document.createElement("div"); h.className = "ls-rvh0";
    h.innerHTML = `<div class="ls-rv"><div class="ls-rvc ls-ch"><div class="ls-rvh"><div><b>${esc(title)}</b><small>Ти вже ${fm("проходила", "проходив")}: ${run.p}%</small></div><button class="ls-x" data-rvx aria-label="Закрити">✕</button></div>
      <button class="ls-check" data-chs="rev"><span>📋 Переглянути відповіді</span></button><button class="ls-ghost" data-chs="same"><span>↻ Пройти той самий ще раз</span></button><button class="ls-ghost" data-chs="new"><span>✨ Нові питання з цієї теми</span></button></div></div>`;
    document.body.appendChild(h);
    h.addEventListener("click", e => { const b = e.target.closest("[data-chs]"); if (e.target.closest("[data-rvx]") || e.target === h.firstElementChild) { h.remove(); return; } if (!b) return; const k = b.dataset.chs; if (k === "rev") { h.innerHTML = reviewHtml(run); return; } h.remove(); (k === "same" ? same : fresh)(); }); }
  // QA 12-29: other people test Lailish too: greet by the name in the profile, never a hard-coded «Lana»
  const myNm = () => { try { return String((A.S.profile && A.S.profile.name) || "").trim(); } catch (e) { return ""; } };
  const nmEn = () => { const n = myNm(); return n && /^[A-Za-z' -]+$/.test(n) ? ", " + n : n ? ", " + n : ""; };
  const nmUk = () => { const n = myNm(); return !n ? "" : /^(lana|лана)$/i.test(n) ? ", Лано" : ", " + n; };
  // test 12-30 (user «Олег», male): texts addressed to the user follow the form chosen on the first-visit card (S.profile.g = "m")
  const fm = (f, m) => { try { return A.S.profile && A.S.profile.g === "m" ? m : f; } catch (e) { return f; } };
  function party(t) { if (t === true) t = 3; else if (t === false) t = 0; const ok = t >= 2; const [en, uk] = t === 2 ? pick([["Good job! Just a few slips.", "Добре! Лише кілька помилок."], ["Nice work! Almost perfect.", "Гарно! Майже ідеально."]]) : t === 1 ? pick([["Done, but let's practise a bit more.", "Пройдено, але варто ще потренуватися."], ["You passed! Try again for more stars.", "Зараховано! Спробуй ще раз, щоб отримати більше зірок."]]) : t >= 3 ? pick([[`Task complete! You're amazing${nmEn()}!`, `Завдання виконано! Ти ${fm("неймовірна", "неймовірний")}${nmUk()}!`], ["Woohoo! Another one done!", "Ура! Ще одне готово!"], ["You did it! I'm so proud of you!", fm("Ти зробила це! Я так тобою пишаюся!", "Ти зробив це! Я так тобою пишаюся!")]]) : ["Good try! We'll get it next time!", "Гарна спроба! Наступного разу вийде!"];
    if (L) L.cheer = en;
    return `<div class="ls-party${ok ? " on" : ""}">${ok ? Array.from({ length: t >= 3 ? 26 : 10 }, (_, k) => `<i style="--x:${(k * 41) % 100}%;--d:${(k % 9) * .12}s;--r:${(k * 67) % 360}deg;--c:${["#5eead4", "#f472b6", "#facc15", "#a78bfa", "#60a5fa"][k % 5]}">${["★", "♥", "●", "▲", "✦"][k % 5]}</i>`).join("") : ""}</div>
      <div class="ls-cheer"><b>${esc(en)}</b><span class="tuk">${esc(uk)}</span></div>`; }
  // Lana 12-17: «I don't remember this topic»: Знаю → quick rule, back to the task; Не знаю → the lesson / all of the topic first
  function topicUnit() { if (!L) return null; const u = (L.cfg && L.cfg.unit) || (L.f && L.f.unit); return u && u.id && A.findUnit(u.id) ? A.findUnit(u.id).unit : null; }
  function helpSheet(mode) {
    const o = document.getElementById("lsn"), u = topicUnit(); if (!o || !u) return; let h = document.querySelector("body > .ls-hsheet");
    if (!h) { h = document.createElement("div"); h.className = "ls-hsheet"; document.body.appendChild(h);
      h.addEventListener("click", e => { const t = e.target;
        if (t === h || t.closest("[data-lhx]")) { h.remove(); return; }
        if (t.closest("[data-lhrule]")) { helpSheet("rule"); return; }
        if (t.closest("[data-lhno]")) { helpSheet("no"); return; }
        const hl = t.closest("[data-lhgo]"); if (hl) { const uu = topicUnit(), how = hl.dataset.lhgo; h.remove(); close(); if (uu) { if (how === "lesson") open(uu.id); else A.go("u-" + uu.id); } } }); }
    const inLesson = !L.cfg && L.f && L.f.unit && L.f.unit.id === u.id, G = u.grammar || [];
    h.innerHTML = `<div class="ls-hs"><button class="ls-x" data-lhx aria-label="Закрити">✕</button><small>Тема</small><b class="ls-hst">${esc(u.title)}</b>${u.gram ? `<span class="ls-hsg">${esc(u.gram)}</span>` : ""}
      ${mode === "rule" && gmOf(u.id) ? `<div class="ls-hsr">${gmOf(u.id).map(([t, x, ex], k) => `<div><i>${k + 1}. ${esc(t)} <em class="ls-meet">${(() => { const r = gmSt(u.id)[k]; return r && (r.b || r.at) ? (r.b >= 8 ? "8/8 ✓" : Math.min(8, r.b || 1) + "/8") : "нове"; })()}</em></i><p>${esc(x)}<br>${ex.map(esc).join("<br>")}</p></div>`).join("")}</div><button class="ls-check" data-lhx><span>Зрозуміло, назад до завдання</span></button>`
      : mode === "rule" ? `<div class="ls-hsr">${G.length ? G.map(([k, v]) => `<div><i>${esc(k)}</i><p>${String(v).split("<br>").map(esc).join("<br>")}</p></div>`).join("") : `<p>Тут немає окремого правила. Подивись слова теми у вікні уроку.</p>`}</div><button class="ls-check" data-lhx><span>Зрозуміло, назад до завдання</span></button>`
      : mode === "no" ? `<p class="ls-hsp">Спершу розберемось із темою, а потім повернешся до завдань.</p>${inLesson ? "" : `<button class="ls-check" data-lhgo="lesson"><span>💡 Пройти урок цієї теми</span></button>`}<button class="ls-ghost" data-lhgo="unit"><span>📘 Відкрити всю тему: текст, правило, вправи</span></button><button class="ls-ghost" data-lhx><span>Назад до завдання</span></button>`
      : `<p class="ls-hsp">Не пам'ятаєш цю тему?</p><button class="ls-hopt" data-lhrule><span>💡</span><span><b>Знаю, просто нагадай</b><small>Коротке правило, і одразу назад до завдання</small></span></button><button class="ls-hopt" data-lhno><span>🤔</span><span><b>Не знаю цю тему</b><small>Пройти урок або відкрити всю тему</small></span></button>`}</div>`;
  }
  function next() { L.i++; if (L.i >= L.queue.length) (L.cfg ? finishSet : finish)(); else draw(); }
  function finish() {
    const o = document.getElementById("lsn"), n = L.steps.filter((x, i) => !x.intro && !(L.skipped || {})[i]).length || 1, p = Math.round(L.right / n * 100), id = L.f.unit.id, U = S().units[id] = S().units[id] || {}, was = done(id);
    const sec = Math.round((Date.now() - L.t0) / 1000), mm = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    U.best = Math.max(U.best || 0, p); U.lsn = { p, at: Date.now(), n }; S().lsHard = p; saveRun(id, L.f.unit.title, p, L.f.level.id); try { if (U.best >= 70) syncLit(L.f.level.id); } catch (e) {}
    if (p >= 70) { const d = A.today(); S().days[d] = S().days[d] || {}; S().days[d].lesson = 1; }
    try { A.bump("test"); A.bump("ex"); if (A.ANALYSIS) A.ANALYSIS.skill("grammar", L.right, n); } catch (e) {}
    A.persist(); try { A.refreshChrome(); } catch (e) {}
    SND.done(); const nu = L.f.level.units[L.f.idx + 1], pass = p >= 70;
    o.innerHTML = `${skyline()}<div class="ls-end"><div class="ls-flies">${Array.from({ length: 18 }, (_, k) => `<i style="--x:${(k * 37) % 100}%;--y:${(k * 59) % 70}%;--d:${(k % 6) * .4}s"></i>`).join("")}</div>
      <div class="ls-endh">${house(L.seed, pass ? "done lighting" : "cur", pass ? 1 : p / 100, 1)}<div class="ls-endm${p >= 80 ? " dance" : ""}">${liPic(tierOf(p / 100))}</div></div>${party(tierOf(p / 100))}
      <div class="ls-sign">${pass ? "Будинок засвічено!" : "Ще кілька вікон"}</div><p class="ls-endp">${pass ? (was ? fm("Ти пройшла тему ще раз,", "Ти пройшов тему ще раз,") + " і вона краще запам'яталась." : "Тема зарахована в прогрес курсу. На вулиці стало світліше.") : "Щоб засвітити будинок, потрібно 70% правильних відповідей з першої спроби."}</p>
      <div class="ls-stats"><div style="--c:#5eead4"><b>${p}%</b><span>з першої спроби</span></div><div style="--c:#facc15"><b>${L.right}/${n}</b><span>вікон світиться</span></div><div style="--c:#f472b6"><b>${mm}</b><span>час</span></div></div>
      <div class="ls-endb">${pass && nu ? `<button class="ls-check" data-lesson="${esc(nu.id)}"><span>Наступний будинок: ${esc(nu.title)}</span></button>` : `<button class="ls-check" data-lredo><span>${pass ? "Пройти ще раз" : "Спробувати ще раз"}</span></button>`}${L.log && L.log.length ? `<button class="ls-ghost" data-lrev><span>📋 Відповіді</span></button>` : ""}<button class="ls-ghost" data-lfin>На вулицю ${esc(L.f.level.id)}</button></div></div>`;
    { const ch = L.cheer; setTimeout(() => leadLi(ch), 500); }
  }

  /* ---------- the city's tasks, residents and week hero, playable here ---------- */
  const GX = () => (A.GAME && A.GAME.ext) || null;
  const allTasks = lvl => (A.GAME && A.GAME.tasks && (A.GAME.tasks()[lvl] || [])) || [];
  const tasksOf = (lvl, uid) => allTasks(lvl).filter(t => t.unit && t.unit.id === uid);
  // Lana 12-22 «Якщо мала оцінка то урок потрібно перепройти, не пускати далі»: a street task counts as passed only with ≥70% (or 2★+); S.tpct[id] = best %
  const tpWeak = (t, raw) => { const P = (S().tpct || {})[t.id]; return P != null && P < 70 && raw < 2; };
  const tStars = t => { try { const raw = A.GAME.unitStars(t) || 0; return raw >= 1 && tpWeak(t, raw) ? 0 : raw; } catch (e) { return 0; } };
  // Lana 12-18: Duolingo-like path: tasks open one by one, a done task stays open, the next one waits for the previous
  const lvlOf = t => { try { const T = A.GAME.tasks(); for (const k in T) if ((T[k] || []).indexOf(t) >= 0) return k; } catch (e) {} return t.lvl || ""; };
  const curN = lvl => { const ts = allTasks(lvl); const c = ts.find(x => tStars(x) < 1); return c ? c.n : Infinity; };
  const tOpen = t => { try { return tStars(t) >= 1 || t.n <= curN(lvlOf(t)); } catch (e) { return true; } };
  // Lana 12-17: every task is a mix: its own questions + a phrase, a grammar question and a short reading from the same topic (listening is added by openSet mix)
  function mixIn(lvl, unit, base, seed) {
    const out = (base || []).slice(0, 6), add = []; if (!unit) return out;
    try { const ps = phrasesOf(lvl, unit.id); if (ps.length) { const it = Object.assign(phItems(lvl, [ps[(seed || 0) % ps.length]])[0], { h: "💬 Фраза цілком" }), c = phNew(it.ph) && phCard(lvl, it.ph); add.push(c ? [Object.assign({ card: 1 }, c), it] : it); } } catch (e) {}
    const T = testMet(unit); if (T.length) { const [q, o, a] = T[(seed || 0) % T.length]; add.push({ q, o, a, h: "📐 Граматика", say: /_{2,}/.test(q) ? q.replace(/_{2,}/, o[a]) : "" }); }
    const P = ((unit.text || {}).paras || []).map(p => String(p[0] || "").replace(/^[A-Z]:\s*/, "")).filter(p => p.split(/\s+/).length >= 5);
    if (P.length) { const p = P[(seed || 0) % P.length], ws = p.match(/[A-Za-z']{4,}/g) || [], pool = [...new Set(P.join(" ").match(/[A-Za-z']{4,}/g) || [])];
      const w = ws[(seed || 0) % Math.max(1, ws.length)]; const other = shuffle(pool.filter(x => x.toLowerCase() !== (w || "").toLowerCase())).slice(0, 2);
      if (w && other.length === 2) add.push({ q: p.replace(new RegExp("\\b" + w + "\\b"), "___"), o: [w, ...other], a: 0, h: `📖 Прочитай з тексту «${(unit.text || {}).title || unit.title}» і встав слово`, say: p }); }
    add.forEach((x, j) => out.splice(Math.min(1 + j * 2, out.length), 0, ...(Array.isArray(x) ? x : [x]))); return out;
  }
  function playTask(t, lvl, opt) {
    if (!GX()) return; opt = opt || {}; if (!tOpen(t)) { { const c = curN(lvlOf(t)); A.toast(`Спершу пройди завдання ${c}. Після нього відкриється наступне 🔓`); const w = document.querySelector(`#view .lp-w.now`); if (w) { w.scrollIntoView({ block: "center", behavior: "smooth" }); } }; return; }
    // Lana 12-21 «Перевір все, де є такі провтики»: a grammar task of a topic whose rules she hasn't met starts with those rules (they join the 8 meetings)
    const pre = (() => { try { if (!t.unit || gmMet(t.unit.id) || !/^(gram|gap|ord|d-)/.test(t.key || "") || !gmOf(t.unit.id)) return []; const R = gmOf(t.unit.id), its0 = JSON.stringify(t.items ? t.items() : []).toLowerCase(), wd = x => (String(x).toLowerCase().match(/[a-z']{2,}/g) || []), tw = new Set(wd(its0)), STOP = new Set(["the", "and", "you", "are", "is", "a", "to", "it", "in", "of", "on", "at", "do", "be"]);
      const sc = k => { const [tt, , ex, items] = R[k]; return [...new Set(wd(tt + " " + (ex || []).join(" ") + " " + (items || []).map(i => i[1]).join(" ")))].filter(w => !STOP.has(w) && tw.has(w)).length; }; // rules that match this task's sentences
      return R.map((_, k) => k).filter(k => !gmIn(t.unit.id, k)).sort((x, y) => sc(y) - sc(x) || x - y).slice(0, 2).sort((x, y) => x - y).flatMap(k => gmRuleSteps(t.unit.id, k, "new").filter(x => x.k === "card")).map(raw => ({ raw })); } catch (e) { return []; } })();
    // Lana 12-22 «уроки мають починатися з нових слів»: words of this topic used in the task that she never met come first as cards
    const nw = (() => { try { if (!t.unit) return []; const its0 = JSON.stringify(t.items ? t.items() : []).toLowerCase(); return (t.unit.vocab || []).map(v => v.split("|")).filter(v => v[0] && v[1]).map(([en, uk]) => [en.split(/[\/—]/)[0].trim(), uk.split(/\s+[—\/]\s+/)[0].trim()]).filter(([en]) => !(wlKey(en) in WL()) && its0.includes(en.toLowerCase().replace(/\s*\([^)]*\)/g, ""))).slice(0, 6).map(([en, uk]) => ({ raw: { k: "card", intro: 1, en, uk, say: en, sec: "words" } })); } catch (e) { return []; } })();
    const its = () => [...nw.filter(x => !(wlKey(x.raw.en) in WL())), ...pre, ...mixIn(lvl, t.unit, t.items(), t.n)];
    const run = runOf(t.id), title = `Завдання ${t.n} · ${t.kind}: ${t.title}`;
    if (run && !opt.go && !opt.same) { chooser(run, title, () => playTask(t, lvl, { same: 1 }), () => playTask(t, lvl, { go: 1 })); return; }
    openSet({ lvl, mix: !opt.same, unit: t.unit, title, rid: t.id, ask: t.kind, items: opt.same && run ? run.steps.map(raw => ({ raw })) : its(), again: its, seed: t.n,
      done: (r, n) => { const pc = Math.round(r / (n || 1) * 100), TP = S().tpct = S().tpct || {}; TP[t.id] = Math.max(TP[t.id] || 0, pc); const out = GX().finishTask(t.id, r, n) || {};
        if (tStars(t) < 1) { out.redo = 1; out.msg = `Завдання ${t.n} ще не зараховано: потрібно 70% і більше. Спробуй ще раз!`; } try { A.persist(); } catch (e) {} return out; },
      next: () => { const nt = allTasks(lvl).find(x => x.n === t.n + 1); return nt && tOpen(nt) ? { label: `Далі: завдання ${nt.n} · ${nt.kind}`, go: () => playTask(nt, lvl) } : null; } });
  }
  function playResident(r, lvl) { if (!GX()) return; openSet({ lvl, col: "#fde68a", title: `${r.name}: ${r.en}`, ask: r.name, items: GX().residentItems(r.type), again: () => GX().residentItems(r.type), seed: r.name.length,
    done: (a, n) => { GX().residentDone(r.name, a, n); return { earn: a, msg: a >= Math.ceil(n * .6) ? `${r.name} дякує!` : "Гарна спроба!" }; } }); }
  function playHero(h, i, lvl) { if (!GX()) return; openSet({ lvl, col: "#fde047", title: `${h.name} · завдання ${i} з 3`, ask: h.name, items: GX().heroItems(i), again: () => GX().heroItems(i), seed: 7 + i,
    done: (a, n) => { const o = GX().heroDone(i, a, n) || {}; return { earn: o.earn, msg: o.all ? `Ти ${fm("подружилась", "подружився")} з героєм ${h.name}!` : `${h.name} дякує! Завдання ${i} з 3 ✓` }; },
    next: () => { const p = (GX().hero() || {}).prog || {}, j = [1, 2, 3].find(k => p[k] == null); return j ? { label: `Далі: завдання героя ${j}`, go: () => playHero(h, j, lvl) } : null; } }); }
  function extrasHtml(lvl) {
    const X = GX(); if (!X) return ""; const h = X.hero(), rs = X.residents();
    const HT = [[1, "Слова героя"], [2, "Речення"], [3, "Що це означає?"]];
    return `<section class="lp-sec lp-extra"><div class="lp-ban"><span class="lp-no">✦</span><div><b>Додаткові завдання</b><span>Жителі міста з «?» і герой тижня. Натисни, і вони зустрінуть тебе в місті</span></div><button class="lx-city" data-city="" data-lvl="${lvl}">🏙 Місто</button></div>
      ${h ? `<div class="lx-card hero"><div class="lx-h"><span class="lx-emo">${h.emo}</span><div><small>Герой тижня</small><b>${esc(h.name)}</b><span class="tuk">${esc(h.say[1])}</span></div></div>
        <div class="lx-row">${HT.map(([i, n]) => `<button class="lx-b${h.prog[i] != null ? " done" : ""}" data-hero="${i}"><i>${h.prog[i] != null ? "✓" : i}</i>${n}${h.prog[i] != null ? `<small>${h.prog[i]}/5</small>` : ""}</button>`).join("")}</div></div>` : ""}
      <div class="lx-card"><div class="lx-h"><span class="lx-emo">❓</span><div><small>Жителі міста</small><b>Допоможи сусідам</b><span>Нові завдання щодня</span></div></div>
        <div class="lx-list">${rs.map((r, k) => `<button class="lx-res${r.done ? " done" : ""}" data-res="${k}"><span><b>${esc(r.name)}</b><small class="tuk">${esc(r.uk)}</small></span><i>${r.done ? "✓" : "?"}</i></button>`).join("")}</div></div></section>`;
  }

  /* ---------- phrases & slang in every lesson, reading/listening stops between topics (Lana 12-17) ---------- */
  const PHD = () => A.PHR && A.PHR.DATA;
  const phLearned = p => (((S().phr || {})[p.en] || {}).ok || 0) >= 2;
  function phrasesOf(lvl, uid) { const D = PHD(); const l = A.C.levels.find(x => x.id === lvl); if (!D || !D[lvl] || !l) return []; const n = l.units.length, k = l.units.findIndex(u => u.id === uid); if (k < 0) return [];
    return D[lvl].filter((p, j) => j % n === k); }
  function phMark(en, good) { const P = S().phr = S().phr || {}, r = P[en] = P[en] || { ok: 0 }; r.ok = good ? (r.ok || 0) + 1 : Math.max(0, (r.ok || 0) - 1); if (good) r.at = A.today(); r.seen = 1; }
  // Lana 12-19: a phrase she never met is shown first (look & listen card), only then asked
  const phNew = en => !((S().phr || {})[en]);
  const phCard = (lvl, en) => { const p = ((PHD() || {})[lvl] || []).find(x => x.en === en); return p ? { k: "card", intro: 1, phr: 1, en: p.en, uk: p.uk, ex: p.ex || "", say: p.ex || p.en } : null; };
  const withIntro = (lvl, its) => its.flatMap(it => { const c = it.ph && phNew(it.ph) ? phCard(lvl, it.ph) : null; return c ? [Object.assign({ card: 1 }, c), it] : [it]; });
  function phItems(lvl, ps) { const D = (PHD() || {})[lvl] || [];
    return ps.map(p => { const other = shuffle(D.filter(x => x.en !== p.en)).slice(0, 2).map(x => x.uk); const o = [p.uk, p.lit && p.lit !== p.uk ? p.lit : other[1], other[0]].filter(Boolean);
      return { q: `Що насправді означає «${p.en}»?`, o, a: 0, say: p.ex || p.en, ph: p.en }; }); }
  function phChip(lvl, uid) { const ps = phrasesOf(lvl, uid); if (!ps.length) return ""; const d = ps.filter(phLearned).length, sl = ps.filter(p => p.reg === "slang").length;
    return `<button class="lp-ph${d === ps.length ? " on" : ""}" data-lph="${esc(uid)}" data-lvl="${lvl}"><span>💬</span><b>Фрази${sl ? " і сленг" : ""}</b><small>${d}/${ps.length}</small></button>`; }
  function playPhrases(lvl, uid) { const ps = phrasesOf(lvl, uid); if (!ps.length) return;
    openSet({ lvl, mix: true, col: "#5eead4", title: `Фрази й сленг · ${(A.findUnit(uid) || { unit: {} }).unit.title || lvl}`, ask: "Фраза цілком", items: withIntro(lvl, phItems(lvl, ps)), again: () => phItems(lvl, ps), seed: 9,
      done: (r, n) => ({ earn: r, msg: r === n ? "Усі фрази твої!" : `Правильно ${r} з ${n}. Фраза вивчена після 2 правильних відповідей` }) }); }
  function textsOf(lvl) { const T = (window.READ_TEXTS || []).filter(t => t.lvl === lvl && !t.game); return T.filter(t => !t.story).concat(T.filter(t => t.story)); }
  function stopHtml(lvl, gi) { const T = textsOf(lvl); if (!T.length) return ""; const t = T[Math.floor(gi / 2) % T.length], listen = gi % 2 === 1, r = (S().reading || {})[t.id] || {}, dn = !!r[listen ? "listen" : "read"];
    return `<button class="lp-stop${dn ? " done" : ""}${listen ? " hear" : ""}" data-go="reading~${listen ? "listen" : "read"}~${esc(t.id)}"><span class="lp-stop-i">${listen ? "🎧" : "📖"}</span><span><small>${listen ? "Слухання" : "Читання"}${t.story ? " · казка" : ""}${dn ? " · пройдено ✓" : ""}</small><b>${esc(t.emo || "")} ${esc(t.title)}</b></span><i>›</i></button>`; }
  // Lana 12-18: the extra tasks (week hero + «?» residents) stand on the path between sections, not hidden at the end
  function extraItems() { const X = GX(); if (!X) return []; let h = null, rs = []; try { h = X.hero(); rs = X.residents() || []; } catch (e) {}
    const HT = [[1, "Слова героя"], [2, "Речення"], [3, "Що це означає?"]], out = [];
    if (h) HT.forEach(([i, n]) => out.push(`<button class="lp-stop xt${h.prog[i] != null ? " done" : ""}" data-hero="${i}"><span class="lp-stop-i">${h.emo || "⭐"}</span><span><small>Герой тижня · ${esc(h.name)}${h.prog[i] != null ? ` · ${h.prog[i]}/5 ✓` : ""}</small><b>${n}</b></span><i>›</i></button>`));
    rs.forEach((r, k) => out.push(`<button class="lp-stop xt res${r.done ? " done" : ""}" data-res="${k}"><span class="lp-stop-i">${r.done ? "✓" : "?"}</span><span><small>Житель міста${r.done ? " · допомогла ✓" : " · додаткове завдання"}</small><b>${esc(r.name)}</b></span><i>›</i></button>`));
    return out; }
  function extraStop(gi, gaps) { const it = extraItems(); if (!it.length || gaps < 1) return ""; const per = Math.ceil(it.length / gaps); return it.slice(gi * per, gi * per + per).join(""); }
  let needAsked = false;
  function needData() { if (needAsked || !A.need) return; needAsked = true; Promise.all(["phrases", "reading"].map(n => A.need(n).catch(() => {}))).then(() => { try { if ((A.route() || {}).view === "level") A.render(); } catch (e) {} }); }

  /* ---------- my character talks on the street (Lana 12-17) ---------- */
  function streetLine(u) { const t = u.title, d = done(u.id), b = best(u.id);
    return d ? [`This house is lit! Try the city tasks under it.`, `Цей будинок світиться! Спробуй завдання міста під ним.`]
      : b != null ? [`Let's finish "${t}" together. You can do it!`, `Давай доробимо «${t}» разом. У тебе вийде!`]
      : [`Hi${nmEn()}! Next stop: "${t}". Tap the house!`, `Привіт${nmUk()}! Наступна зупинка: «${t}». Торкнись будинку!`]; }
  const talked = {};
  function streetTalk(force) { const m = document.querySelector(".lp-talk"); if (!m) return; const lv = (A.route() || {}).id || ""; if (!force && talked[lv]) return; talked[lv] = 1;
    const t = m.querySelector(".lp-say b"); if (!t) return; m.classList.add("talk"); setTimeout(() => m.classList.remove("talk"), 2600); say(t.textContent); }

  /* ---------- level street (phone level page) ---------- */
  const ZZ = [0, 52, 78, 52, 0, -52, -78, -52];
  // Lana 12-18: each topic its own bright colour, white tick that never blends in
  const TC = [["#ffb020", "#c07800"], ["#ff5fa2", "#c02f6e"], ["#8b6cff", "#5a3fd0"], ["#22b8ff", "#0a7fc0"], ["#2fd38a", "#16925a"], ["#ff7a45", "#c44a1a"], ["#e05cff", "#a02cc0"], ["#ffd23f", "#c09a00"]];
  const CHK = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // neon thread that winds through the crystals of each topic (drawn after layout)
  function links(root) {
    (root || document).querySelectorAll("#view .lp-ws").forEach(ws => {
      const old = ws.querySelector(".lp-lk"); if (old) old.remove();
      const r0 = ws.getBoundingClientRect(), pts = [...ws.querySelectorAll(".lp-w")].map(b => { const r = b.getBoundingClientRect(); return [r.left - r0.left + r.width / 2, r.top - r0.top + r.height / 2, b.classList.contains("on")]; });
      if (pts.length < 2) return; let dOn = "", dOff = "";
      for (let n = 1; n < pts.length; n++) { const [x1, y1] = pts[n - 1], [x2, y2, on2] = pts[n], dx = x2 - x1, dy = y2 - y1; if (dx < -40 && dy > 30) continue; const hz = Math.abs(dx) > Math.abs(dy), f = v => v.toFixed(1), seg = hz ? `M${f(x1)} ${f(y1)} C${f(x1 + dx / 2)} ${f(y1)} ${f(x2 - dx / 2)} ${f(y2)} ${f(x2)} ${f(y2)} ` : `M${f(x1)} ${f(y1)} C${f(x1)} ${f(y1 + dy / 2)} ${f(x2)} ${f(y2 - dy / 2)} ${f(x2)} ${f(y2)} `; if (on2) dOn += seg; else dOff += seg; }
      ws.insertAdjacentHTML("afterbegin", `<svg class="lp-lk" aria-hidden="true"><path d="${dOff}" fill="none" stroke="var(--tc)" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" opacity=".45"/><path d="${dOn}" fill="none" stroke="var(--tc)" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round" style="filter:drop-shadow(0 0 4px var(--tc))"/></svg>`);
    });
  }
  let lastDesk = null;
  function snake(root) {
    (root || document).querySelectorAll("#view .lp-snake").forEach(sn => {
      const its = [...sn.children].filter(x => x.classList.contains("lp-sn")), W = sn.clientWidth || 900, cols = Math.max(5, Math.min(9, Math.floor(W / 118)));
      sn.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      its.forEach((el, i) => { const r = Math.floor(i / cols), c = i % cols; el.style.gridRow = r + 1; el.style.gridColumn = (r % 2 ? cols - c : c + 1); });
      const old = sn.querySelector(".lp-lk"); if (old) old.remove();
      const r0 = sn.getBoundingClientRect(), mid = r0.width / 2;
      const P = its.map(el => { const t = el.querySelector(".lp-w, .lp-h"), r = t.getBoundingClientRect(); return { x: r.left - r0.left + r.width / 2, y: r.top - r0.top + r.height / 2, on: !!el.querySelector(".lp-w.on, .lp-st.done"), c: getComputedStyle(el).getPropertyValue("--tc").trim() || "#fff" }; });
      let out = ""; const f = v => v.toFixed(1);
      for (let n = 1; n < P.length; n++) { const a = P[n - 1], z = P[n]; let d;
        if (Math.abs(z.y - a.y) < 30) d = `M${f(a.x)} ${f(a.y)} L${f(z.x)} ${f(z.y)}`;
        else { const sx = a.x > mid ? Math.max(a.x, z.x) + 62 : Math.min(a.x, z.x) - 62; d = `M${f(a.x)} ${f(a.y)} C${f(sx)} ${f(a.y)} ${f(sx)} ${f(z.y)} ${f(z.x)} ${f(z.y)}`; }
        out += `<path d="${d}" fill="none" stroke="${z.c}" stroke-width="${z.on ? 4 : 3}" stroke-dasharray="1 10" stroke-linecap="round" opacity="${z.on ? 1 : .45}"${z.on ? ` style="filter:drop-shadow(0 0 4px ${z.c})"` : ""}/>`; }
      sn.insertAdjacentHTML("afterbegin", `<svg class="lp-lk sn" aria-hidden="true">${out}</svg>`);
    });
  }
  window.addEventListener("resize", () => { if (!document.querySelector("#view .lp")) return; const dk = matchMedia("(min-width: 900px)").matches; if (lastDesk !== null && dk !== lastDesk) { try { A.route(); } catch (e) {} return; } links(); snake(); });
  // Lana 12-18: «перескочити» topics: a test on every unlit topic before this section; 85%+ lights them as passed, less keeps them locked
  function jumpTest(lvl, toUid) {
    const l = A.C.levels.find(x => x.id === lvl); if (!l) return; const k = l.units.findIndex(u => u.id === toUid); if (k < 0) return;
    const us = l.units.slice(0, k).filter(u => !done(u.id)); if (!us.length) { A.toast("Тут уже все пройдено"); return; }
    const per = Math.max(1, Math.ceil(15 / us.length)), items = [];
    us.forEach(u => shuffle(u.test || []).slice(0, per).forEach(([q, o, a]) => items.push({ q, o, a, h: `Тест-перескок · ${u.title}` })));
    const pick = shuffle(items).slice(0, Math.max(15, us.length)); if (!pick.length) { A.toast("Для цих тем ще немає питань"); return; }
    openSet({ lvl, title: "Тест, щоб перескочити", ask: "Перескок", items: pick, col: LVC[lvl], seed: 7,
      done: (r, n) => { const p = Math.round(r / n * 100);
        if (p >= 85) { us.forEach(u => { const U = S().units[u.id] = S().units[u.id] || {}; U.best = Math.max(U.best || 0, p); U.skip = Date.now(); tasksOf(lvl, u.id).forEach(t => { try { const G = S().game = S().game || { stars: {} }; G.stars = G.stars || {}; if (!G.stars[t.id]) G.stars[t.id] = 1; } catch (e) {} }); }); try { A.persist(); } catch (e) {}
          setTimeout(() => A.toast && A.toast(`✨ ${p}%: ${us.length} тем засвітились як пройдені`), 400); return { stars: 3 }; }
        setTimeout(() => A.toast && A.toast(`${p}%: потрібно 85%, щоб перескочити. Теми лишаються закритими, спробуй пізніше`), 400); return { stars: 0 }; },
      next: () => ({ label: "До вулиці уроків", go: () => { try { close(); if ((A.route() || {}).view !== lvl) A.go(lvl); setTimeout(() => { const n = document.querySelector("#view .lp-w.now"); if (n) n.scrollIntoView({ block: "center" }); }, 500); } catch (e) {} } }) });
  }
  function gdayHtml(id) { const c = gmCount(id); if (!c) { gmLoad().then(() => { const h = document.querySelector("#view .lp-head"); if (h && !document.querySelector("#view .lp-gday")) h.insertAdjacentHTML("afterend", gdayHtml(id)); }); return ""; } const fu = c.u && A.findUnit(c.u); return `<button class="lp-gday" data-gday="${id}" type="button"><span>📘</span><span><b>Граматика на сьогодні</b><small>${c.due ? `повторити правил: ${c.due}` : "повторень немає"} · ${c.nw ? `нових: ${c.nw}` : "нові завтра"}${fu ? ` · тема, поки не опануєш: «${esc(fu.unit.title)}»` : ""}</small></span><i>›</i></button>`; }
  // Lana 12-19: a passed topic lesson (verified, best ≥ 70) also counts its street tasks as passed, so the crystals light up
  // Lana 12-22 (card): street tasks count only when she passed them herself, so syncLit no longer gives stars (old ones are kept)
  function syncLit(lvl) { return; let ch = 0; try { const l = A.C.levels.find(x => x.id === lvl); if (!l) return; l.units.forEach(u => { if (!done(u.id)) return; tasksOf(lvl, u.id).forEach(t => { const G = S().game = S().game || { stars: {} }; G.stars = G.stars || {}; if (!G.stars[t.id]) { G.stars[t.id] = 1; ch = 1; } }); }); if (ch) A.persist(); } catch (e) {} }
  function pathHtml(id) {
    syncLit(id);
    const l = A.C.levels.find(x => x.id === id); if (!l) return "";
    const us = l.units, dn = us.filter(u => done(u.id)).length, curU = us.find(u => !done(u.id));
    const gr = [...document.querySelectorAll("#view .ggroup")].map(g => ({ name: g.querySelector("h2").textContent, desc: (g.querySelector(".gd") || {}).textContent || "", ids: [...g.querySelectorAll(".unit-card")].map(c => c.dataset.go.slice(2)) }));
    const DESK = matchMedia("(min-width: 900px)").matches; lastDesk = DESK;
    const curSec = curU ? gr.findIndex(g => g.ids.includes(curU.id)) : -1;
    let k = 0; const AT = allTasks(id), cn = curN(id), tDone = AT.filter(x => tStars(x) >= 1).length;
    return `<div class="lp" style="--lc:${LVC[id]};--li:${LVI[id]}">
      <div class="lp-head"><div><span class="lp-chip">${id}</span><h1>${esc(l.title)}</h1></div></div>
      ${gdayHtml(id)}
      <div class="lp-sum"><div class="lp-win">${us.map(u => `<i class="${done(u.id) ? "on" : ""}"></i>`).join("")}</div><span><b>${dn}</b> з ${us.length} будинків світиться</span></div>
      <div class="lp-count"><span>📘 <b>${us.length}</b> уроків</span><span class="lp-tdone">✓ <b>${tDone}</b> з ${AT.length} завдань</span><span>✦ жителі й герой тижня</span></div>
      ${gr.map((g, gi) => { let dTalk = ""; return `<section class="lp-sec"><div class="lp-ban"><span class="lp-no">${String(gi + 1).padStart(2, "0")}</span><div><b>${esc(g.name)}</b><span>${esc(g.desc)}</span></div>${curSec >= 0 && gi > curSec ? `<button class="lp-jump" data-jump="${esc(g.ids[0])}" data-lvl="${id}" title="Тест, щоб перескочити сюди">⏩</button>` : ""}<button data-go="u-${esc(g.ids[0])}--grammar" aria-label="Правило розділу">📘</button></div>
        <div class="lp-road${DESK ? " lp-snake" : ""}">${g.ids.map(uid => { const f = A.findUnit(uid); if (!f) return ""; const u = f.unit, isC = curU && curU.id === uid, d = done(uid), side = k++ % 2 ? "r" : "l", b = best(uid), ts = tasksOf(id, uid), td = ts.filter(x => tStars(x) >= 1).length, lit = ((d ? 1 : 0) + td) / (1 + ts.length);
          const tcs = `--tc:${TC[f.idx % TC.length][0]};--td:${TC[f.idx % TC.length][1]}`;
          const stB = `<button class="lp-st ${side}${d ? " done" : ""}${isC ? " cur" : ""}" data-lp="${esc(uid)}"><span class="lp-dot"></span><span class="lp-h">${house(f.idx + 3, d ? "done" : isC ? "cur" : "next", Math.max(lit, isC ? .2 : 0))}</span><span class="lp-t"><small>${f.idx + 1} · ${d ? "світиться" : isC ? "ти тут" : b != null ? b + "%" : "темно"}</small><b>${esc(u.title)}</b>${ts.length ? `<em class="lp-tc">урок + ${ts.length} завдань · 🪟 ${td + (d ? 1 : 0)}/${ts.length + 1}</em>` : ""}</span></button>`;
          const talk = isC ? `<div class="lp-talk ${side}" data-lmsay title="Поговорити"><span class="lp-mas">${mas()}</span><span class="lp-say"><b>${esc(streetLine(u)[0])}</b><small class="tuk">${esc(streetLine(u)[1])}</small></span></div>` : "";
          const nodes = ts.map(x => { const s = tStars(x), dn2 = s >= 1, cur = !dn2 && x.n === cn, op = dn2 || cur; return `<div class="lp-nw" style="--ox:${ZZ[(x.n - 1) % ZZ.length]}px"><button class="lp-w${dn2 ? " on" : ""}${cur ? " now" : ""}${op ? "" : " lock"}" data-task="${esc(x.id)}" data-lvl="${id}" title="${esc(x.kind + ": " + x.title)}" aria-label="Завдання ${x.n}${dn2 ? ", пройдено" : cur ? ", наступне" : ", закрите"}"><span class="lp-c">${dn2 ? CHK : cur ? x.n : "🔒"}</span>${cur ? `<em class="lp-go">Почати</em>` : ""}</button><small class="lp-wl"><b>${x.n}</b> ${esc(x.kind)}${dn2 ? ` <i>${"★".repeat(s)}</i>` : ""}</small></div>`; });
          if (DESK) { if (talk) dTalk = talk; return `<div class="lp-sn lp-snh" style="${tcs}">${stB}${phChip(id, uid)}</div>` + nodes.map(n => `<div class="lp-sn" style="${tcs}">${n}</div>`).join(""); }
          return `<div class="lp-u" style="${tcs}">${stB}${talk}${ts.length ? `<div class="lp-ws" aria-label="Завдання на цю тему"><div class="lp-tt"><i></i>Тема ${f.idx + 1} · ${esc(u.title)}<b>${td}/${ts.length}</b></div>${nodes.join("")}</div>` : ""}${phChip(id, uid)}</div>`; }).join("")}</div>${DESK && dTalk ? `<div class="lp-dtalk">${dTalk}</div>` : ""}</section>${gi < gr.length - 1 ? `<div class="lp-stops">${stopHtml(id, gi)}${extraStop(gi, gr.length - 1)}</div>` : ""}`; }).join("")}
      <div class="lp-trophy"><span>🎓</span><b>Кінець вулиці ${id}</b><small>Тест рівня відкриє наступний район</small><button class="ls-check" data-go="test-${id}"><span>Пройти тест</span></button></div></div>`;
  }
  function nodeSheet(uid) {
    const f = A.findUnit(uid); if (!f) return; const u = f.unit, b = best(uid), n = build(u).length, d = done(uid);
    let m = document.getElementById("lpSheet"); if (!m) { m = document.createElement("div"); m.id = "lpSheet"; document.body.appendChild(m); m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-lpx]")) m.className = ""; if (e.target.closest("[data-go], [data-lesson]")) m.className = ""; if (e.target.closest("[data-go]")) A.go(e.target.closest("[data-go]").dataset.go); }); }
    m.style.setProperty("--lc", LVC[f.level.id]); m.style.setProperty("--li", LVI[f.level.id]);
    m.innerHTML = `<div class="lps"><button class="lps-x" data-lpx aria-label="Закрити">✕</button><div class="lps-top"><div class="lps-h">${house(f.idx + 3, d ? "done" : "cur", d ? 1 : (b || 0) / 100 || .2, 1)}</div><div><span class="lp-chip">${f.level.id} · будинок ${f.idx + 1}</span><h2>${esc(u.title)}</h2><p class="tuk">${esc(u.uk || "")}</p></div></div>
      <div class="lps-meta"><span>🧩 урок: ${n} кроків</span><span>⏱ ~${Math.max(3, Math.round(n * .3))} хв</span>${b != null ? `<span>${d ? "💡" : "🌙"} ${b}%</span>` : ""}</div>
      <button class="ls-check" data-lesson="${esc(uid)}"><span>${d ? "Зайти ще раз" : b != null ? "Засвітити до кінця" : "Засвітити будинок"}</span></button>
      
      ${(() => { const ts = tasksOf(f.level.id, uid); if (!ts.length) return ""; const td = ts.filter(x => tStars(x) >= 1).length;
        return `<div class="lps-tl"><div class="lps-th"><b>Завдання з міста на цю тему</b><span>${td}/${ts.length}</span></div><div class="lps-list">${ts.map(x => { const s = tStars(x), op = tOpen(x); return `<button class="lps-task${s >= 1 ? " done" : ""}${op ? "" : " lock"}" data-task="${esc(x.id)}" data-lvl="${f.level.id}"><i>${x.n}</i><span><small>${esc(x.kind)}</small>${esc(x.title)}</span><b>${op ? "★".repeat(s) + "☆".repeat(3 - s) : "🔒"}</b></button>`; }).join("")}</div></div>`; })()}
      <div class="lps-more"><button data-go="u-${esc(uid)}--text">📖 Текст</button><button data-go="u-${esc(uid)}--vocab">🔤 Слова</button><button data-go="u-${esc(uid)}--grammar">📘 Правило</button></div></div>`;
    requestAnimationFrame(() => m.className = "on");
  }

  /* ---------- hooks: replace phone level page, add start buttons ---------- */
  const view = document.getElementById("view");
  function enhance() {
    const r = A.route ? A.route() : {};
    if (r.view === "level" && view && !view.querySelector(".lp") && view.querySelector(".ggroup")) {
      needData(); const h = pathHtml(r.id); if (h) { view.innerHTML = h; requestAnimationFrame(() => { links(view); snake(view); }); setTimeout(() => { links(view); snake(view); }, 400); const c = view.querySelector(".lp-st.cur"); if (c) setTimeout(() => c.scrollIntoView({ block: "center", behavior: "smooth" }), 120); setTimeout(() => streetTalk(false), 900); }
    }
    if (r.view === "unit" && view && !view.querySelector(".ls-startcard") && view.querySelector(".unit-head")) {
      const f = A.findUnit(r.id); if (!f) return; const b = best(r.id);
      view.querySelector(".unit-head").insertAdjacentHTML("afterend", `<button class="ls-startcard" data-lesson="${esc(r.id)}" style="--lc:${LVC[f.level.id]};--li:${LVI[f.level.id]}"><span class="i">${house(f.idx + 3, b >= 70 ? "done" : "cur", b >= 70 ? 1 : (b || 0) / 100 || .3)}</span><span><b>${b >= 70 ? "Зайти в урок ще раз" : "Засвітити будинок уроку"}</b><small>${build(f.unit).length} завдань по одному${b != null ? ` · найкраще ${b}%` : ""}</small></span></button>`);
    }
  }
  if (view) new MutationObserver(() => enhance()).observe(view, { childList: true });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lesson]"); if (b) { e.preventDefault(); e.stopPropagation(); const lp = document.getElementById("lpSheet"); if (lp) lp.className = ""; open(b.dataset.lesson); return; }
    const n = e.target.closest("[data-lp]"); if (n) { SND.tap(); nodeSheet(n.dataset.lp); }
    const gd = e.target.closest("[data-gday]"); if (gd) { e.preventDefault(); e.stopPropagation(); SND.tap(); gmSession(gd.dataset.gday); return; }
    const jp = e.target.closest("[data-jump]"); if (jp) { e.preventDefault(); e.stopPropagation(); SND.tap(); jumpTest(jp.dataset.lvl, jp.dataset.jump); return; }
    const tk = e.target.closest("[data-task]"); if (tk) { e.preventDefault(); e.stopPropagation(); const x = allTasks(tk.dataset.lvl).find(q => q.id === tk.dataset.task); if (x) { if (tOpen(x)) { const lp = document.getElementById("lpSheet"); if (lp) lp.className = ""; } SND.tap(); playTask(x, tk.dataset.lvl); } return; }
    const hb = e.target.closest("[data-hero]"); if (hb && GX()) { const h = GX().hero(), lv = (A.route() || {}).id || "A1"; if (h) { SND.tap(); if (GX().openHero) cityGo(() => { if (!GX().openHero()) playHero(h, +hb.dataset.hero, lv); }, lv); else playHero(h, +hb.dataset.hero, lv); } return; }
    const rb = e.target.closest("[data-res]"); if (rb && GX()) { const r = GX().residents()[+rb.dataset.res], lv = (A.route() || {}).id || "A1"; if (r) { SND.tap(); if (GX().openRes) cityGo(() => { if (!GX().openRes(r.name)) playResident(r, lv); }, lv); else playResident(r, lv); } return; }
    const lph = e.target.closest("[data-lph]"); if (lph) { e.preventDefault(); e.stopPropagation(); SND.tap(); playPhrases(lph.dataset.lvl, lph.dataset.lph); return; }
    const ls = e.target.closest("[data-lstreet]"); if (ls) { e.preventDefault(); e.stopPropagation(); back = null; backPill(); A.go(ls.dataset.lstreet); return; }
    const ms = e.target.closest("[data-lmsay]"); if (ms) { e.preventDefault(); e.stopPropagation(); streetTalk(true); return; }
    const c = e.target.closest("[data-city]"); if (c) { e.preventDefault(); e.stopPropagation(); const lp = document.getElementById("lpSheet"); if (lp) lp.className = ""; toCity(c.dataset.city, c.dataset.lvl); }
    const gl = e.target.closest("#gLesson"); if (gl) { const cu = document.querySelector(".gq-unit.cur"), uid = cu && cu.dataset.u.split(":")[0]; if (uid && A.findUnit(uid)) { e.preventDefault(); e.stopPropagation(); open(uid); } }
  }, true);
  matchMedia(PH).addEventListener && matchMedia(PH).addEventListener("change", () => { try { if ((A.route() || {}).view === "level") A.render(); } catch (e) {} });
  enhance();

  /* ---------- styles ---------- */
  const css = document.createElement("style"); css.id = "lessonCss"; css.textContent = `
  #lsn { display: none; }
  .ls-mn { padding: 14px 14px 10px !important; display: flex !important; flex-direction: column; align-items: stretch !important; justify-content: flex-start !important; gap: 8px; text-align: left !important; min-height: 0 !important; flex: none !important; }
  .ls-mnr { width: 100%; box-sizing: border-box; }
  .ls-body:has(.ls-mn) .ls-wcard { min-height: 0 !important; flex: none !important; height: auto !important; padding-top: 18px; padding-bottom: 18px; }
  .ls-mnl { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.55); margin: 2px 4px 0; }
  .ls-mnr { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); }
  .ls-mnr.on { border-color: rgba(94,234,212,.7); background: rgba(94,234,212,.08); box-shadow: 0 0 16px rgba(94,234,212,.18); }
  .ls-mnn { flex: none; width: 24px; height: 24px; border-radius: 8px; display: grid; place-items: center; font: 700 12.5px/1 Inter, system-ui, sans-serif; font-style: normal; background: rgba(255,214,10,.16); color: #ffd60a; }
  .ls-mnr.on .ls-mnn { background: rgba(94,234,212,.2); color: #5eead4; }
  .ls-mnr .ls-hear.sm { flex: none; width: 34px; height: 34px; }
  .ls-mnt { display: flex; flex-direction: column; gap: 3px; min-width: 0; } .ls-mnt b { font-weight: 600; font-size: 15.5px; } .ls-mnt .tuk { font-size: 13px; color: rgba(255,255,255,.72); }
  .ls-mk { background: none; color: #ffd60a; font-weight: 700; border-bottom: 2px solid #ffd60a; } body.lsn-open #popHost .pop { z-index: 2147483350 !important; } /* word card above the lesson (Lana 12-19) */
  #lsn.on { display: flex; flex-direction: column; position: fixed; inset: 0; z-index: 400; color: #fff; font-family: var(--f-ui, system-ui); overflow: hidden;
    background: radial-gradient(90% 50% at 85% 0%, rgba(167,139,250,.28), transparent 60%), radial-gradient(70% 40% at 0% 30%, rgba(94,234,212,.12), transparent 60%), linear-gradient(180deg, #141230, #0d0c1f 75%); animation: lsIn .3s ease; }
  @keyframes lsIn { from { opacity: 0; transform: scale(.98); } }
  body.lsn-open { overflow: hidden; } body.lsn-open #mBar { display: none !important; }
  .ls-sky { position: absolute; left: 0; right: 0; bottom: 0; height: 120px; display: flex; align-items: flex-end; gap: 4px; padding: 0 6px; opacity: .55; pointer-events: none; z-index: 0; }
  .ls-sky i { flex: none; width: var(--w); height: var(--h); background: #1b1838; border-radius: 3px 3px 0 0; background-image: radial-gradient(circle, rgba(255,210,122,.9) 1.2px, transparent 1.8px); background-size: 8px 10px; background-position: 2px 4px; }
  #lsn > *:not(.ls-sky) { position: relative; z-index: 1; }
  .ls-top { display: flex; align-items: center; gap: 10px; padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 4px; max-width: 680px; width: 100%; margin: 0 auto; box-sizing: border-box; }
  /* Lana 12-19: the sound button must show at a glance whether lesson sounds are on (glows) or off (dim, crossed) */
  #lsn .ls-snd[data-lsnd].on { color: #5eead4 !important; border-color: rgba(94,234,212,.8) !important; background: rgba(94,234,212,.16) !important; box-shadow: 0 0 14px rgba(94,234,212,.5), inset 0 0 8px rgba(94,234,212,.25); }
  #lsn .ls-snd[data-lsnd]:not(.on) { color: rgba(255,255,255,.45) !important; border-style: dashed; }
  .ls-x, .ls-snd { flex: none; width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); color: rgba(255,255,255,.8); font-size: 15px; cursor: pointer; backdrop-filter: blur(10px); }
  .ls-lamps { flex: 1; display: flex; align-items: flex-end; gap: 3px; height: 30px; padding: 0 4px; border-bottom: 2px solid rgba(255,255,255,.12); }
  .lm { flex: 1; height: 100%; position: relative; display: flex; justify-content: center; }
  .lm::before { content: ""; position: absolute; bottom: 0; width: 2px; height: 70%; background: rgba(255,255,255,.18); border-radius: 2px; }
  .lm b { position: absolute; top: 2px; width: 9px; height: 9px; border-radius: 50%; background: #26234a; border: 1px solid rgba(255,255,255,.2); transition: .3s; }
  .lm.on b { background: #ffd27a; border-color: #ffe7b0; box-shadow: 0 0 8px 2px rgba(255,210,122,.8), 0 0 18px 6px rgba(255,210,122,.25); }
  .lm.lmx b { animation: lmFlash .7s; } @keyframes lmFlash { 0% { transform: scale(.4); } 50% { transform: scale(1.5); } }
  .ls-combo { flex: none; font-family: var(--f-head, inherit); font-weight: 700; font-size: 15px; color: #f9a8d4; text-shadow: 0 0 6px #f472b6, 0 0 16px rgba(244,114,182,.7); opacity: 0; width: 0; overflow: hidden; transition: .3s; }
  .ls-combo.on { opacity: 1; width: auto; animation: neonOn .6s; } @keyframes neonOn { 0%, 30%, 60% { opacity: .2; } 15%, 45%, 100% { opacity: 1; } }
  .ls-body { flex: 1; overflow-y: auto; padding: 12px 18px 16px; max-width: 620px; width: 100%; margin: 0 auto; box-sizing: border-box; display: flex; flex-direction: column; gap: 16px; }
  .ls-body.shake { animation: lsShake .4s; } @keyframes lsShake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
  .ls-who { display: flex; align-items: flex-end; gap: 8px; }
  .ls-av { flex: none; width: 62px; height: 62px; } .ls-av svg { width: 100%; height: 100%; }
  .ls-who.good .ls-av { animation: lsHop .6s; } .ls-who.bad .ls-av { animation: lsTilt .6s; }
  @keyframes lsHop { 40% { transform: translateY(-12px) rotate(-5deg); } } @keyframes lsTilt { 30% { transform: rotate(-8deg); } 60% { transform: rotate(6deg); } }
  .ls-bub { position: relative; padding: 10px 14px; border-radius: 18px 18px 18px 6px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: 2px; animation: bubIn .35s cubic-bezier(.3,1.4,.5,1); transform-origin: bottom left; }
  @keyframes bubIn { from { transform: scale(.7); opacity: 0; } }
  .ls-bub b { font-family: var(--f-head, inherit); font-weight: 600; font-size: 17px; } .ls-bub span { font-size: 13px; color: rgba(255,255,255,.7); }
  .ls-hearbox { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 18px; } .ls-hearbox .ls-hear { width: 72px; height: 72px; }
  .ls-slow { min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.06); color: #fff; font: 600 14px/1 inherit; cursor: pointer; }
  .ls-spk .ls-spt { font: 500 22px/1.35 inherit; } .ls-spt span.ok { color: #5eead4; } .ls-spt span.miss { color: #fb7185; text-decoration: underline wavy rgba(251,113,133,.6); text-underline-offset: 4px; } .ls-pct { font-style: normal; font: 800 14px Inter, sans-serif; color: #fde68a; }
  .ls-spbar { display: flex; justify-content: center; margin: 10px 0 4px; }
  .ls-mic { display: flex; flex-direction: column; align-items: center; gap: 8px; margin: 14px auto 6px; border: 0; background: none; color: #fff; font: 600 14px inherit; cursor: pointer; }
  .ls-mic i { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; background: var(--lc, #a78bfa); color: var(--li, #fff); box-shadow: 0 0 0 6px rgba(255,255,255,.08), 0 0 28px color-mix(in srgb, var(--lc, #a78bfa) 60%, transparent); }
  .ls-mic.rec i, .ls-mic.on i, .ls-mic.listening i { animation: lsMicP 1s ease-in-out infinite; } @keyframes lsMicP { 50% { transform: scale(1.08); } }
  .ls-mic:disabled { opacity: .45; } .ls-heard { min-height: 20px; margin: 0 0 10px; text-align: center; font-size: 13.5px; opacity: .8; }
  .ls-sptype { margin-top: 4px; min-height: 48px !important; font-size: 16px !important; }
  .ls-type { width: 100%; min-height: 56px; padding: 0 18px; border-radius: 18px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.06); color: #fff; font: 500 18px/1.3 inherit; outline: none; }
  body.lsn-open #sbNudge { display: none !important; }
  .ls-rhint { margin: -4px 0 4px; padding: 10px 14px; border-radius: 16px; background: rgba(250,204,21,.07); border: 1px solid rgba(250,204,21,.25); font-size: 15px; line-height: 1.4; color: rgba(255,255,255,.88); }
  .ls-rhint summary { cursor: pointer; font-weight: 600; color: #fde68a; list-style: none; }
  .ls-rhint summary::-webkit-details-marker { display: none; }
  #lsn .ls-rhint p { margin: 8px 0 6px; font-size: 15px; color: rgba(255,255,255,.9); opacity: 1; }
  .ls-rhint .ls-rl { margin-top: 4px; opacity: .9; }
  .ls-rvh0 { position: fixed; inset: 0; z-index: 2147483400; }
  .ls-rv { position: absolute; inset: 0; background: rgba(8,6,20,.55); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display: flex; align-items: flex-end; justify-content: center; padding: 12px 12px calc(12px + env(safe-area-inset-bottom)); }
  @media (min-width: 721px) { .ls-rv { align-items: center; } }
  .ls-rvc { width: min(560px, 100%); max-height: min(86vh, 760px); display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 24px; background: rgba(24,21,46,.92); border: 1px solid rgba(255,255,255,.18); color: #fff; box-shadow: 0 20px 60px rgba(0,0,0,.5); }
  .ls-rvc.ls-ch .ls-check, .ls-rvc.ls-ch .ls-ghost { width: 100%; }
  .ls-rvh { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; } .ls-rvh b { display: block; font: 700 18px/1.3 inherit; } .ls-rvh small { display: block; margin-top: 2px; font-size: 13px; color: rgba(255,255,255,.6); }
  .ls-rvh .ls-x { flex: none; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: #fff; font-size: 16px; }
  .ls-rvs { display: flex; gap: 8px; } .ls-rvs span { padding: 4px 12px; border-radius: 999px; font-weight: 700; font-size: 14px; } .ls-rvs .ok { background: rgba(20,240,192,.14); color: #5eead4; } .ls-rvs .no { background: rgba(251,146,60,.14); color: #fdba74; }
  .ls-rvl { overflow-y: auto; display: flex; flex-direction: column; gap: 8px; -webkit-overflow-scrolling: touch; }
  .ls-rvr { display: flex; gap: 12px; padding: 12px; border-radius: 16px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); } .ls-rvr.no { border-color: rgba(251,146,60,.35); }
  .ls-rvr > i { flex: none; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 700; font-size: 14px; background: rgba(20,240,192,.18); color: #5eead4; } .ls-rvr.no > i { background: rgba(251,146,60,.18); color: #fdba74; }
  .ls-rvr p { margin: 0 0 4px; font-size: 15px; line-height: 1.35; } .ls-rvr p small { color: rgba(255,255,255,.5); }
  .ls-rvr span { display: block; font-size: 14px; line-height: 1.35; color: rgba(255,255,255,.75); } .ls-rvr s { color: #fdba74; } .ls-rvr .rt b { color: #5eead4; }
  .ls-hint { margin-top: 10px; font: 600 20px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .12em; color: rgba(255,255,255,.7); text-align: center; }
  .ls-xn { display: block; margin-top: 8px; font-size: 13px; color: rgba(255,255,255,.6); text-align: center; }
  .ls-type:focus { border-color: rgba(94,234,212,.6); } .ls-type.ok { border-color: #5eead4; box-shadow: 0 0 16px rgba(94,234,212,.3); } .ls-type.no { border-color: #fb923c; }
  .ls-endm.dance { animation: lsDance 1.1s ease-in-out infinite; transform-origin: 50% 100%; }
  @keyframes lsDance { 0%,100% { transform: translateY(0) rotate(0) scale(1); } 20% { transform: translateY(-18px) rotate(-8deg) scale(1.04,.96); } 40% { transform: translateY(0) rotate(0) scale(1.08,.92); } 60% { transform: translateY(-14px) rotate(8deg) scale(.97,1.04); } 80% { transform: translateY(0) scale(1.05,.95); } }
  .ls-party { position: absolute; inset: 0; pointer-events: none; overflow: hidden; } .ls-party i { position: absolute; top: -20px; left: var(--x); color: var(--c); font-size: 16px; font-style: normal; animation: lsConf 2.6s var(--d) ease-in forwards; text-shadow: 0 0 8px var(--c); }
  @keyframes lsConf { from { transform: translateY(0) rotate(0); opacity: 1; } to { transform: translateY(105vh) rotate(var(--r)); opacity: .2; } }
  .ls-cheer { position: relative; z-index: 2; margin: 6px auto 0; max-width: 300px; padding: 10px 16px; border-radius: 18px; background: rgba(255,255,255,.1); border: 1px solid rgba(94,234,212,.45); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); text-align: center; display: flex; flex-direction: column; gap: 2px; animation: bubIn .5s .6s both cubic-bezier(.3,1.4,.5,1); }
  .ls-cheer b { font-weight: 600; font-size: 16px; } .ls-cheer span { font-size: 13px; color: rgba(255,255,255,.7); }
  @media (prefers-reduced-motion: reduce) { .ls-endm.dance, .ls-party i { animation: none; } }
  .ls-wcard { display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; transition: border-color .2s, box-shadow .2s; }
  .ls-wcard.ok { border-color: rgba(94,234,212,.6); box-shadow: 0 0 22px rgba(94,234,212,.22); } .ls-wcard.no { border-color: rgba(251,146,60,.6); }
  .ls-wpic { font-size: 54px; line-height: 1; } .ls-wpic svg { width: 84px; height: 84px; } .ls-ipa { font-size: 14px; color: rgba(255,255,255,.6); }
  .ls-reveal { margin-top: 4px; padding: 10px 16px; border-radius: 14px; border: 1px dashed rgba(255,255,255,.3); background: rgba(255,255,255,.05); color: #fff; font: 500 18px/1.3 inherit; cursor: pointer; }
  .ls-rhint { font-size: 12px; color: rgba(255,255,255,.5); margin-top: -4px; } .ls-wcard.ok .ls-rhint, .ls-wcard.no .ls-rhint { visibility: hidden; }
  .ls-ex { font-size: 14px; color: rgba(255,255,255,.75); font-style: italic; max-width: 32ch; }
  .ls-wcard.sw { perspective: 900px; position: relative; touch-action: pan-y; user-select: none; -webkit-user-select: none; cursor: grab; transition: transform .3s cubic-bezier(.2,.8,.2,1), border-color .2s, box-shadow .2s; min-height: max(300px, 44vh); justify-content: center; }
  .ls-wcard.sw.drag { transition: none; cursor: grabbing; } .ls-wcard.sw.fly { transition: transform .4s ease-in, opacity .4s; opacity: 0; }
  .sw-st { position: absolute; top: 14px; font-weight: 700; font-size: 15px; line-height: 1; font-style: normal; padding: 6px 10px; border-radius: 10px; border: 2.5px solid; pointer-events: none; opacity: var(--k, 0); }
  .sw-st.k { left: 14px; color: #22c55e; border-color: #22c55e; transform: rotate(-10deg); } .sw-st.l { right: 14px; color: #f472b6; border-color: #f472b6; transform: rotate(10deg); opacity: var(--l, 0); }
  .sw-in { display: grid; width: 100%; transition: transform .45s cubic-bezier(.2,.8,.2,1); transform-style: preserve-3d; } .sw.flip .sw-in { transform: rotateY(180deg); }
  .sw-face { grid-area: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; backface-visibility: hidden; -webkit-backface-visibility: hidden; } .sw-back { transform: rotateY(180deg); }
  .sw-en { font-weight: 600; font-size: 22px; line-height: 1.2; color: rgba(255,255,255,.85); } .sw-uk { font-weight: 700; font-size: 26px; line-height: 1.3; color: #fde68a; } .sw .ls-ex { font-size: 16px; } .sw .ls-rhint { margin-top: 6px; }
  .sw-btns { display: flex; align-items: flex-start; justify-content: center; gap: 22px; width: 100%; }
  .sw-b { display: flex; flex-direction: column; align-items: center; gap: 6px; background: none; border: 0; padding: 0; color: #fff; font-weight: 600; font-size: 13px; line-height: 1; font-family: inherit; cursor: pointer; }
  .sw-b i { display: flex; align-items: center; justify-content: center; width: 66px; height: 66px; border-radius: 50%; transition: transform .15s; } .sw-b.l i { background: #f472b6; } .sw-b.k i { background: #22c55e; }
  .sw-b.u i { width: 48px; height: 48px; margin-top: 9px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.25); } .sw-b.u:disabled i { opacity: .45; } .sw-b.u:disabled { cursor: default; }
  /* Lana 12-18 14:02: city behind the cards too bright, «Назад» looked see-through */
  #lsn:has(.ls-wcard.sw) .ls-sky { opacity: .12; } .sw-b.u i { background: #2a2650; border-color: rgba(255,255,255,.35); } .sw-b span { text-shadow: 0 1px 3px rgba(0,0,0,.7); }
  .sw-b.hot i { transform: scale(1.15); } .sw-b.bump i { animation: swBump .35s ease; } @keyframes swBump { 50% { transform: scale(1.15); } }
  @media (prefers-reduced-motion: reduce) { .ls-wcard.sw, .ls-wcard.sw.fly, .sw-b i { transition: none; } .sw-in { transition: none; } .sw-b.bump i { animation: none; } }
  .ls-two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%; } .ls-two .ls-ghost, .ls-two .ls-check { width: 100%; justify-content: center; }
  .ls-who.gst { margin-bottom: 2px; opacity: .95; } .ls-who.gst .ls-bub b { font-size: 15px; }
  .ls-who.gst .ls-av.ls-gav { width: 46px; height: 46px; margin-left: 8px; position: relative; overflow: hidden; } .ls-gav img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 50%; z-index: 1; }
  .ls-gav { display: grid; place-items: center; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff8, transparent 60%), var(--g); border: 2px solid rgba(255,255,255,.7); box-shadow: 0 0 14px color-mix(in srgb, var(--g) 50%, transparent); } .ls-gav b { font-size: 20px; color: #1b1530; font-weight: 800; }
  .ls-gname { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.6); }
  .ls-who.talk .ls-av { animation: lsTalk .28s ease-in-out infinite alternate; } .ls-who.talk .ls-bub { border-color: rgba(94,234,212,.55); }
  .ls-who.good .ls-bub { border-color: rgba(94,234,212,.6); box-shadow: 0 0 18px rgba(94,234,212,.25); } .ls-who.good .ls-bub b { color: #5eead4; }
  .ls-who.bad .ls-bub { border-color: rgba(251,146,60,.6); box-shadow: 0 0 18px rgba(251,146,60,.2); } .ls-who.bad .ls-bub b { color: #fdba74; }
  .ls-card { position: relative; padding: 20px 18px; border-radius: 26px; background: linear-gradient(160deg, rgba(255,255,255,.1), rgba(255,255,255,.03)); border: 1px solid rgba(255,255,255,.14); backdrop-filter: blur(14px); box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 20px 40px rgba(0,0,0,.25); display: flex; flex-direction: column; align-items: center; gap: 12px; }
  .ls-card::before { content: ""; position: absolute; left: 24px; right: 24px; top: -1px; height: 2px; border-radius: 2px; background: linear-gradient(90deg, transparent, var(--lc), transparent); }
  .ls-big { font-family: var(--f-head, inherit); font-size: 30px; font-weight: 500; text-align: center; line-height: 1.2; } .ls-big.uk { font-size: 24px; }
  .ls-hear { position: relative; width: 70px; height: 70px; border-radius: 50%; border: 0; cursor: pointer; display: grid; place-items: center; color: #17142b; background: linear-gradient(135deg, #a78bfa, #7dd3fc 55%, #5eead4); box-shadow: 0 8px 24px rgba(125,211,252,.35); flex: none; }
  .ls-hear svg { width: 30px; height: 30px; }
  .ls-hear::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid rgba(125,211,252,.5); opacity: 0; }
  .ls-hear.pulse::after { animation: ring .9s ease-out; } @keyframes ring { from { transform: scale(.85); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }
  .ls-hear.sm { width: 42px; height: 42px; } .ls-hear.sm svg { width: 19px; height: 19px; }
  .ls-hear.xs { width: 30px; height: 30px; box-shadow: none; } .ls-hear.xs svg { width: 15px; height: 15px; }
  .ls-secp { align-self: flex-start; width: fit-content; max-width: 100%; min-height: 0; box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; line-height: 1.2; font-size: 12px; font-weight: 700; letter-spacing: .02em; padding: 5px 11px; border-radius: 999px; color: #fff; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); backdrop-filter: blur(8px); }
  .ls-secp.sp-words { color: #7dd3fc; } .ls-secp.sp-rule { color: #ffd60a; } .ls-secp.sp-drill { color: #ff8a1a; } .ls-secp.sp-mix { color: #5eead4; }
  .ls-rule { display: flex; flex-direction: column; align-items: stretch; gap: 14px; text-align: left; border-color: rgba(255,214,10,.35); }
  .ls-rh { font-weight: 800; font-size: 18px; color: #ffd60a; } .ls-rh small { font-weight: 600; color: rgba(255,255,255,.6); font-size: 13px; margin-left: 6px; }
  .ls-rrow { align-self: stretch; text-align: left; display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border-radius: 16px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); }
  .ls-rrow > b { font-size: 15px; color: #fff; } .ls-meet { margin-left: auto; font-weight: 700; font-size: 12px; line-height: 1; font-style: normal; padding: 5px 9px; border-radius: 999px; color: #14f0c0; background: rgba(20,240,192,.12); border: 1px solid rgba(20,240,192,.35); } .ls-rh { display: flex; align-items: center; gap: 6px; } .ls-rtopic { font-size: 12px; color: rgba(255,255,255,.6); margin-top: -8px; }
  .lp-gday { font: inherit; display: flex; align-items: center; gap: 10px; width: 100%; margin: 10px 0 4px; padding: 12px 16px; border-radius: 20px; color: #fff; cursor: pointer; text-align: left; background: rgba(255,214,10,.1); border: 1px solid rgba(255,214,10,.4); backdrop-filter: blur(8px); } .lp-gday b { color: #ffd60a; } .lp-gday small { display: block; color: rgba(255,255,255,.7); font-size: 12.5px; margin-top: 2px; } .lp-gday i { margin-left: auto; font-style: normal; font-size: 20px; }
  .ls-rx { margin: 0; font-size: 15px; line-height: 1.5; color: rgba(255,255,255,.85); }
  .ls-rl { display: flex; align-items: center; gap: 10px; font-size: 16px; line-height: 1.4; color: rgba(255,255,255,.92); } .ls-rl span { flex: 1; }
  .ls-q { flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 12px; min-height: 118px; padding: 24px 20px; font-size: 22px; line-height: 1.4; font-weight: 500; }
  .ls-q span { flex: none; }
  .ls-card:not(.ls-line):not(.ls-mn):not(.ls-rule) { background: linear-gradient(160deg, rgba(167,139,250,.22), rgba(125,211,252,.08)); border-color: rgba(167,139,250,.38); }
  .ls-pick { margin: 10px 4px -2px; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgba(255,255,255,.55); }
  .ls-opts { counter-reset: lso; }
  /* test 12-30: on short phones (664 px) the options slid under «Перевірити»: a tighter question card and options there */
  @media (max-height: 740px) { .ls-q { min-height: 76px; padding: 16px 16px; font-size: 20px; } .ls-card .ls-big { font-size: 26px; } .ls-card .ls-big.uk { font-size: 21px; } .ls-card:has(.ls-big) { padding: 14px 16px; gap: 8px; } .ls-card .ls-hear:not(.sm):not(.xs) { width: 52px; height: 52px; }
    .ls-opts { gap: 8px; } .ls-opts .ls-opt { min-height: 48px; padding-top: 7px; padding-bottom: 7px; font-size: 16px; } .ls-pick { margin-top: 2px; } .ls-body { gap: 12px; padding-top: 8px; } }
  .ls-opt::before { counter-increment: lso; content: counter(lso); flex: none; display: grid; place-items: center; width: 28px; height: 28px; margin-left: -6px; border-radius: 9px; font-size: 13px; font-weight: 700; color: rgba(255,255,255,.7); border: 1px solid rgba(255,255,255,.18); }
  .ls-opts .ls-opt { background: rgba(255,255,255,.035); }
  .ls-blank { display: inline-block; width: 54px; height: 1em; border-bottom: 2px dashed var(--lc); margin: 0 4px; vertical-align: -3px; }
  .ls-opts { display: flex; flex-direction: column; gap: 10px; }
  .ls-opt, .ls-tile, .ls-mt { font: inherit; color: #fff; cursor: pointer; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.06); backdrop-filter: blur(10px); transition: transform .12s, background .2s, border-color .2s, box-shadow .2s; -webkit-tap-highlight-color: transparent; }
  .ls-opt { display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 10px 14px 10px 20px; border-radius: 18px; font-size: 17px; text-align: left; }
  .ls-opt span { flex: 1; } .ls-opt:active, .ls-tile:active, .ls-mt:active { transform: scale(.97); }
  .ls-mark { flex: none; width: 24px; height: 24px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.25); display: grid; place-items: center; font-style: normal; font-size: 13px; font-weight: 800; }
  .ls-opt.sel, .ls-mt.sel, .ls-tile.sel { border-color: transparent; background: linear-gradient(#1c1a38, #1c1a38) padding-box, linear-gradient(135deg, #a78bfa, #7dd3fc, #5eead4) border-box; border: 1.5px solid transparent; box-shadow: 0 0 20px rgba(125,211,252,.25); }
  .ls-opt.sel .ls-mark { border: 0; background: linear-gradient(135deg, #a78bfa, #5eead4); }
  .ls-opt.ok, .ls-mt.ok { border-color: #5eead4; background: rgba(94,234,212,.14); box-shadow: 0 0 0 1px #5eead4, 0 0 22px rgba(94,234,212,.45); }
  .ls-opt.ok .ls-mark { border: 0; background: #5eead4; color: #062a24; } .ls-opt.ok .ls-mark::before { content: "✓"; }
  .ls-opt.no, .ls-mt.no { border-color: #fb923c; background: rgba(251,146,60,.12); box-shadow: 0 0 0 1px #fb923c, 0 0 18px rgba(251,146,60,.3); }
  .ls-opt.no .ls-mark { border: 0; background: #fb923c; color: #2a1200; } .ls-opt.no .ls-mark::before { content: "✕"; }
  .ls-mt.no { animation: lsShake .35s; }
  .ls-bank { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px; margin-top: auto; padding: 18px 0 6px; }
  .ls-tile { padding: 9px 16px; border-radius: 14px; font-size: 17px; min-height: 44px; }
  .ls-bank .ls-tile.used { color: transparent; background: rgba(255,255,255,.03); border-style: dashed; pointer-events: none; box-shadow: none; }
  .ls-body > * { flex-shrink: 0; }
  .ls-line .ls-tile { touch-action: none; transition: transform .12s; } .ls-line .ls-tile.drag { transition: none; position: relative; z-index: 5; box-shadow: 0 10px 28px rgba(0,0,0,.45); cursor: grabbing; background: #3a3466; border-color: #ffd60a; }
  .ls-line .ls-tile.ins { box-shadow: -4px 0 0 -1px #ffd60a; } .ls-line.ins-end::after { content: ""; width: 3px; align-self: stretch; border-radius: 2px; background: #ffd60a; }
  .ls-line { height: auto; flex-direction: row; flex-wrap: wrap; align-items: flex-start; align-content: flex-start; gap: 8px; min-height: 110px; justify-content: flex-start; }
  .ls-line:empty::after { content: "Торкайся слів унизу, щоб скласти речення. Слова в рядку можна перетягувати"; color: rgba(255,255,255,.4); font-size: 14px; }
  .ls-line.ok { box-shadow: 0 0 0 1px #5eead4, 0 0 24px rgba(94,234,212,.35); } .ls-line.no { box-shadow: 0 0 0 1px #fb923c; }
  .ls-gapq { display: block; font-size: 19px; line-height: 2.4; align-items: stretch; }
  .ls-slot { font: inherit; font-size: 17px; color: #fff; min-width: 66px; height: 38px; padding: 0 12px; margin: 0 3px; border-radius: 12px; cursor: pointer; vertical-align: middle;
    border: 1.5px dashed color-mix(in srgb, var(--lc) 80%, #fff); background: color-mix(in srgb, var(--lc) 10%, transparent); }
  .ls-slot.full { border-style: solid; border-color: rgba(255,255,255,.3); background: rgba(255,255,255,.1); }
  .ls-slot.ok { border-color: #5eead4; background: rgba(94,234,212,.16); box-shadow: 0 0 14px rgba(94,234,212,.4); } .ls-slot.no { border-color: #fb923c; background: rgba(251,146,60,.14); }
  .ls-match { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .ls-match > div { display: flex; flex-direction: column; gap: 10px; }
  .ls-mt { min-height: 54px; padding: 8px 12px; border-radius: 18px; font-size: 15.5px; }
  .ls-mt.gone { opacity: .2; pointer-events: none; transition: opacity .4s; box-shadow: none; }
  .ls-foot { padding: 10px 18px calc(16px + env(safe-area-inset-bottom, 0px)); max-width: 620px; width: 100%; margin: 0 auto; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; }
  .ls-ans { display: none; } .ls-ans.on { display: flex; flex-direction: column; gap: 2px; padding: 10px 16px; border-radius: 18px; background: rgba(13,12,31,.75); backdrop-filter: blur(14px); animation: bubIn .3s; }
  .ls-ans span { font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.6); } .ls-ans b { font-size: 17px; } .ls-ans small { color: rgba(255,255,255,.5); font-size: 12px; }
  .ls-ans.bad { border: 1px solid rgba(251,146,60,.5); } .ls-ans.bad b { color: #fdba74; } .ls-ans.good { border: 1px solid rgba(94,234,212,.5); } .ls-ans.good b { color: #5eead4; }
  .ls-tip { margin: 4px 0; text-align: center; color: rgba(255,255,255,.55); font-size: 14px; }
  .ls-check { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 54px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-size: 16.5px; font-weight: 700; color: #17142b;
    background: linear-gradient(135deg, #a78bfa, #7dd3fc 55%, #5eead4); box-shadow: 0 10px 28px rgba(125,211,252,.3), inset 0 1px 0 rgba(255,255,255,.5); transition: transform .12s, filter .2s, opacity .2s; position: relative; overflow: hidden; }
  .ls-check::after { content: ""; position: absolute; top: 0; bottom: 0; width: 40%; left: -50%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.45), transparent); animation: shine 3.2s ease-in-out infinite; }
  @keyframes shine { 60%, 100% { left: 120%; } }
  .ls-check:active:not([disabled]) { transform: scale(.98); }
  .ls-check[disabled] { opacity: .35; filter: saturate(.4); cursor: default; box-shadow: none; } .ls-check[disabled]::after { display: none; }
  .ls-check.good { background: linear-gradient(135deg, #5eead4, #7dd3fc); } .ls-check.bad { background: linear-gradient(135deg, #fdba74, #f9a8d4); }
  .ls-end { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 8px; padding: 20px 22px calc(22px + env(safe-area-inset-bottom, 0px)); max-width: 500px; margin: 0 auto; width: 100%; box-sizing: border-box; }
  .ls-flies { position: absolute; inset: 0; pointer-events: none; } .ls-flies i { position: absolute; left: var(--x); top: var(--y); width: 4px; height: 4px; border-radius: 50%; background: #ffd27a; box-shadow: 0 0 8px 2px rgba(255,210,122,.7); animation: fly 3.4s var(--d) ease-in-out infinite; opacity: 0; }
  @keyframes fly { 30%, 70% { opacity: 1; } 50% { transform: translate(10px, -16px); } }
  .ls-endh { position: relative; width: 200px; height: 210px; } .ls-endh .hs { width: 100%; height: 100%; }
  .ls-endm { position: absolute; right: -54px; bottom: 6px; width: 86px; height: 86px; animation: lsHop 1s .9s 2; } .ls-endm svg { width: 100%; height: 100%; } .ls-endm .ls-li { width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 6px 14px rgba(0,0,0,.35)); } .ls-endm.talk .ls-li { animation: lsTalk .28s ease-in-out infinite alternate; }
  .ls-sign { font-family: var(--f-head, inherit); font-size: 26px; font-weight: 600; color: #fff3d0; text-shadow: 0 0 6px rgba(255,210,122,.9), 0 0 22px rgba(255,170,60,.6); animation: neonOn 1s .6s both; }
  .ls-endp { margin: 0 0 8px; color: rgba(255,255,255,.72); font-size: 14.5px; max-width: 34ch; }
  .ls-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: 100%; margin-bottom: 14px; }
  .ls-stats div { padding: 12px 6px; border-radius: 18px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(10px); display: flex; flex-direction: column; gap: 2px; }
  .ls-stats b { font-family: var(--f-head, inherit); font-size: 22px; font-weight: 600; color: var(--c); text-shadow: 0 0 12px color-mix(in srgb, var(--c) 60%, transparent); } .ls-stats span { font-size: 11.5px; color: rgba(255,255,255,.6); }
  .ls-endb { width: 100%; display: flex; flex-direction: column; gap: 10px; }
  .ls-ghost { min-height: 48px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.04); color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
  .ls-startcard { display: flex; align-items: center; gap: 14px; width: 100%; margin: 14px 0 4px; padding: 12px 16px 12px 12px; border-radius: 24px; cursor: pointer; text-align: left; font: inherit; color: #fff;
    border: 1px solid rgba(255,255,255,.16); background: linear-gradient(135deg, color-mix(in srgb, var(--lc) 22%, rgba(255,255,255,.06)), rgba(255,255,255,.04)); backdrop-filter: blur(14px); }
  .ls-startcard .i { flex: none; width: 64px; height: 64px; } .ls-startcard .i svg { width: 100%; height: 100%; }
  .ls-startcard b { display: block; font-size: 16.5px; } .ls-startcard small { color: rgba(255,255,255,.7); font-size: 12.5px; }

  /* houses */
  .hs { overflow: visible; } .hs .hg { fill: rgba(0,0,0,.35); }
  .hs .hl { fill: #2b2754; } .hs .hrt { fill: #1f1c40; } .hs .hr { fill: color-mix(in srgb, var(--lc) 75%, #2b2754); } .hs .hr2 { fill: color-mix(in srgb, var(--lc) 45%, #1f1c40); } .hs .ha { stroke: rgba(255,255,255,.4); stroke-width: 1.5; } .hs .hb { fill: #f472b6; }
  .hs .hw { fill: #15132c; stroke: rgba(255,255,255,.08); stroke-width: .6; } .hs .hdoor { fill: #15132c; }
  .hs .hw.on { fill: #ffd27a; filter: drop-shadow(0 0 3px rgba(255,200,100,.9)); }
  .hs.done .hdoor { fill: #ffb44d; }
  .hs.next { opacity: .78; } .hs.next .hl { fill: #221f44; } .hs.next .hrt { fill: #1a1836; } .hs.next .hr { fill: color-mix(in srgb, var(--lc) 35%, #221f44); }
  .hs.cur .hw.on { animation: twk 2.4s var(--d) ease-in-out infinite; } @keyframes twk { 50% { fill: #ffe9b8; } }
  .hs.lighting .hw.on { animation: lightUp .4s calc(var(--d) * 2 + .3s) both; } @keyframes lightUp { from { fill: #15132c; filter: none; } }

  /* level street */
  .lp { padding-bottom: 30px; max-width: 760px; margin: 0 auto; }
  .lp-head { display: flex; align-items: flex-end; gap: 12px; } .lp-head h1 { font-size: 26px; font-weight: 500; margin: 6px 0 0; } .lp-head > div { flex: 1; }
  .lp-chip { display: inline-block; padding: 3px 11px; border-radius: 99px; background: var(--lc); color: var(--li); font-weight: 800; font-size: 12px; letter-spacing: .04em; }
  .lp-test { border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); color: #fff; border-radius: 999px; padding: 9px 14px; font: inherit; font-weight: 600; cursor: pointer; backdrop-filter: blur(10px); }
  .lp-sum { display: flex; align-items: center; gap: 12px; margin: 14px 0 4px; padding: 12px 14px; border-radius: 20px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); color: rgba(255,255,255,.75); font-size: 13px; }
  .lp-sum b { color: #ffd27a; } .lp-sum > span { flex: none; }
  .lp-win { flex: 1; display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; } .lp-win i { height: 7px; border-radius: 2px; background: #26234a; } .lp-win i.on { background: #ffd27a; box-shadow: 0 0 6px rgba(255,210,122,.7); }
  .lp-sec { margin-top: 22px; }
  .lp-ban { position: sticky; top: 0; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 10px 10px 10px 12px; border-radius: 20px; background: rgba(20,18,42,.86); backdrop-filter: blur(16px); border: 1px solid color-mix(in srgb, var(--lc) 45%, transparent); box-shadow: 0 0 22px color-mix(in srgb, var(--lc) 18%, transparent); }
  .lp-no { flex: none; font-family: var(--f-head, inherit); font-size: 22px; font-weight: 600; color: var(--lc); text-shadow: 0 0 10px color-mix(in srgb, var(--lc) 70%, transparent); width: 38px; text-align: center; }
  .lp-ban > div { flex: 1; display: flex; flex-direction: column; } .lp-ban b { font-size: 15.5px; line-height: 1.25; } .lp-ban div span { font-size: 12px; color: rgba(255,255,255,.6); }
  .lp-ban button { flex: none; width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(255,255,255,.16); background: rgba(255,255,255,.06); font-size: 17px; cursor: pointer; }
  .lp-road { position: relative; display: flex; flex-direction: column; padding: 14px 0 0; }
  .lp-road::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 20px; width: 4px; margin-left: -2px; border-radius: 4px; background: repeating-linear-gradient(180deg, rgba(255,255,255,.2) 0 10px, transparent 10px 20px); }
  .lp-st { position: relative; display: flex; align-items: center; gap: 4px; width: 100%; min-height: 128px; padding: 0; border: 0; background: none; color: #fff; font: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .lp-st.r { flex-direction: row-reverse; text-align: right; }
  .lp-dot { position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #26234a; border: 2px solid rgba(255,255,255,.3); z-index: 1; }
  .lp-st.done .lp-dot { background: #ffd27a; border-color: #fff3d0; box-shadow: 0 0 10px rgba(255,210,122,.9); }
  .lp-st.cur .lp-dot { background: #5eead4; border-color: #fff; box-shadow: 0 0 0 6px rgba(94,234,212,.2), 0 0 14px #5eead4; }
  .lp-h { flex: none; width: 46%; display: flex; justify-content: center; } .lp-h .hs { width: 112px; height: 124px; transition: transform .15s; }
  .lp-st:active .lp-h .hs { transform: scale(.95); }
  .lp-st.done .lp-h .hs { filter: drop-shadow(0 0 16px rgba(255,200,100,.25)); }
  .lp-t { width: 46%; margin-left: auto; display: flex; flex-direction: column; gap: 2px; padding: 0 6px; } .lp-st.r .lp-t { margin-left: 0; margin-right: auto; }
  .lp-t small { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.5); } .lp-t b { font-size: 14.5px; font-weight: 600; line-height: 1.25; }
  .lp-st.done .lp-t small { color: #ffd27a; } .lp-st.cur .lp-t small { color: #5eead4; }
  .lp-st.cur .lp-t b { font-size: 16px; }
  #lsBack { position: fixed; z-index: 60; left: 12px; top: calc(env(safe-area-inset-top, 0px) + 124px); display: none; align-items: center; gap: 6px; padding: 8px 14px 8px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,.22); background: rgba(24,21,46,.45); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); color: #fff; font: 600 14px/1 Inter, system-ui, sans-serif; cursor: pointer; }
  #lsBack span { font-size: 20px; line-height: 14px; } body.playing #lsBack { display: inline-flex; }
  @media (min-width: 900px) { #lsBack { top: auto; bottom: 24px; left: 50%; transform: translateX(-50%); } }
  .lp-st.lp-focus .lp-h .hs, .lp-w.lp-focus { animation: lpFocus .8s ease-in-out 3; } @keyframes lpFocus { 50% { transform: scale(1.08); filter: drop-shadow(0 0 18px #ffd27a); } }
  .ls-help { font: 700 18px/1 inherit; color: #fff; }
  .ls-hsheet { position: fixed; inset: 0; z-index: 10050; display: flex; align-items: flex-end; justify-content: center; background: rgba(8,6,20,.55); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); animation: bubIn .3s; }
  .ls-hs { position: relative; width: min(560px, 100%); max-height: 86%; overflow: auto; display: flex; flex-direction: column; gap: 10px; padding: 20px 18px calc(18px + env(safe-area-inset-bottom, 0px)); border-radius: 26px 26px 0 0; background: rgba(36,30,70,.92); border: 1px solid rgba(255,255,255,.16); }
  .ls-hs .ls-x { position: absolute; right: 14px; top: 14px; } .ls-hs small { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.55); }
  .ls-hst { font-size: 20px; font-weight: 600; padding-right: 44px; } .ls-hsg { font-size: 13px; color: rgba(255,255,255,.7); } .ls-hsp { margin: 4px 0; color: rgba(255,255,255,.85); }
  .ls-hopt { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 18px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.06); color: #fff; font: inherit; text-align: left; cursor: pointer; } .ls-hopt > span:first-child { font-size: 26px; }
  .ls-hopt b { display: block; font-weight: 600; } .ls-hopt small { display: block; text-transform: none; letter-spacing: 0; font-size: 12.5px; margin-top: 2px; }
  .ls-hsr { display: flex; flex-direction: column; gap: 8px; } .ls-hsr > div { padding: 10px 12px; border-radius: 14px; background: rgba(255,255,255,.06); } .ls-hsr i { font-style: normal; font-size: 12px; color: #5eead4; } .ls-hsr p { margin: 4px 0 0; font-size: 15px; line-height: 1.45; }
  .ls-hs .ls-check, .ls-hs .ls-ghost { width: 100%; justify-content: center; }
  .lp-ph { display: flex; align-items: center; gap: 8px; margin: 6px auto 2px; padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(94,234,212,.35); background: rgba(94,234,212,.08); color: #fff; font: inherit; font-size: 13px; cursor: pointer; }
  .lp-ph b { font-weight: 600; } .lp-ph small { color: rgba(255,255,255,.65); } .lp-ph.on { border-color: #5eead4; box-shadow: 0 0 12px rgba(94,234,212,.3); }
  .lp-stop { position: relative; z-index: 1; display: flex; align-items: center; gap: 12px; width: min(100%, 440px); margin: 14px auto; padding: 12px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.07); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .lp-stop-i { flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 14px; background: rgba(250,204,21,.16); font-size: 20px; } .lp-stop.hear .lp-stop-i { background: rgba(96,165,250,.18); }
  .lp-stop small { display: block; font-size: 11.5px; letter-spacing: .04em; color: rgba(255,255,255,.6); } .lp-stop b { display: block; font-weight: 600; font-size: 15px; margin-top: 2px; } .lp-stop i { margin-left: auto; font-style: normal; font-size: 22px; opacity: .6; }
  .ls-nohear { position: fixed; left: 50%; bottom: calc(96px + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 5; padding: 6px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.22); background: rgba(24,21,46,.7); backdrop-filter: blur(8px); color: #fff; font: 600 12.5px/1.2 inherit; cursor: pointer; } .ls-nohear u { color: #5eead4; }
  .ls-hskip { display: block; margin: 10px auto 0; padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); color: rgba(255,255,255,.8); font: 600 13px/1.2 inherit; cursor: pointer; }
  .lp-jump { flex: none; width: 40px; height: 40px; margin-right: 6px; border-radius: 50%; border: 1px solid rgba(255,255,255,.25); background: rgba(94,234,212,.16); color: #fff; font-size: 16px; cursor: pointer; }
  .lp-stops { position: relative; z-index: 1; } .lp-stop.xt .lp-stop-i { background: rgba(244,114,182,.18); font-weight: 800; } .lp-stop.xt.res .lp-stop-i { background: rgba(167,139,250,.2); color: #fff; }
  @media (min-width: 900px) { .lp-stops { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin: 10px 0; } .lp-stops .lp-stop { margin: 0; width: 330px; } }
  .lp-stop.done { border-color: rgba(255,210,122,.55); box-shadow: 0 0 14px rgba(255,210,122,.18); }
  .lx-city { margin-left: auto; flex: none; padding: 8px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.08); color: #fff; font: 600 13px/1 inherit; cursor: pointer; }
  /* Lana 12-17: my character stands next to the house (never on the path dots) and talks to me */
  .lp-talk { position: relative; z-index: 2; display: flex; align-items: flex-end; gap: 8px; margin: -6px 0 6px; padding: 0 4px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .lp-talk.r { flex-direction: row-reverse; }
  .lp-mas { flex: none; width: 60px; height: 60px; animation: lsHop 2.6s ease-in-out infinite; } .lp-mas svg { width: 100%; height: 100%; }
  .lp-say { position: relative; max-width: min(78%, 420px); padding: 8px 12px; border-radius: 16px 16px 16px 5px; background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.16); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: 2px; margin-bottom: 18px; }
  .lp-talk.r .lp-say { border-radius: 16px 16px 5px 16px; text-align: right; }
  .lp-say b { font-weight: 600; font-size: 14px; line-height: 1.3; } .lp-say small { font-size: 12px; color: rgba(255,255,255,.7); }
  .lp-talk.talk .lp-mas { animation: lsTalk .28s ease-in-out infinite alternate; } .lp-talk.talk .lp-say { border-color: rgba(94,234,212,.55); box-shadow: 0 0 16px rgba(94,234,212,.2); }
  @keyframes lsTalk { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-3px) rotate(2deg); } }
  .lp-trophy { margin: 26px auto 0; max-width: 320px; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; padding: 18px; border-radius: 26px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); }
  .lp-trophy > span { font-size: 34px; } .lp-trophy b { font-size: 16px; } .lp-trophy small { color: rgba(255,255,255,.6); margin-bottom: 8px; }
  #lpSheet { position: fixed; inset: 0; z-index: 390; pointer-events: none; }
  #lpSheet::before { content: ""; position: absolute; inset: 0; background: rgba(8,8,18,.6); backdrop-filter: blur(3px); opacity: 0; transition: opacity .25s; }
  #lpSheet.on { pointer-events: auto; } #lpSheet.on::before { opacity: 1; }
  .lps { position: absolute; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px)); transform: translateY(120%); transition: transform .32s cubic-bezier(.3,1.2,.5,1); padding: 16px 16px 16px; border-radius: 30px; color: #fff;
    background: linear-gradient(160deg, color-mix(in srgb, var(--lc) 16%, #201d3d), #171530 70%); border: 1px solid rgba(255,255,255,.16); box-shadow: 0 24px 60px rgba(0,0,0,.5); display: flex; flex-direction: column; gap: 12px; max-width: 520px; margin: 0 auto; }
  #lpSheet.on .lps { transform: none; }
  .lps-x { position: absolute; top: 12px; right: 12px; width: 34px; height: 34px; border-radius: 50%; border: 0; background: rgba(255,255,255,.08); color: #fff; cursor: pointer; }
  .lps-top { display: flex; gap: 12px; align-items: center; } .lps-h { flex: none; width: 84px; height: 92px; } .lps-h .hs { width: 100%; height: 100%; }
  .lps h2 { font-size: 21px; font-weight: 500; margin: 6px 0 2px; } .lps p { margin: 0; color: rgba(255,255,255,.7); font-size: 13px; }
  .lps-meta { display: flex; gap: 6px; flex-wrap: wrap; } .lps-meta span { padding: 6px 11px; border-radius: 99px; background: rgba(255,255,255,.07); font-size: 12.5px; }
  .lps-city { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 20px; border: 1px solid rgba(255,210,122,.35); background: linear-gradient(135deg, rgba(255,210,122,.12), rgba(255,255,255,.03)); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .lps-city > span:first-child { font-size: 24px; } .lps-city b { display: block; font-size: 14.5px; } .lps-city small { color: rgba(255,255,255,.65); font-size: 12px; }
  .lps { max-height: 88dvh; overflow-y: auto; }
  .lps-tl { display: flex; flex-direction: column; gap: 8px; } .lps-th { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; } .lps-th span { color: #ffd27a; font-weight: 700; }
  .lps-list { display: flex; flex-direction: column; gap: 6px; max-height: 236px; overflow-y: auto; padding-right: 2px; }
  .lps-task { display: flex; align-items: center; gap: 10px; padding: 8px 12px; border-radius: 16px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .lps-task i { flex: none; width: 30px; height: 30px; border-radius: 10px; display: grid; place-items: center; font-style: normal; font-weight: 700; font-size: 13px; background: color-mix(in srgb, var(--lc) 30%, #1c1a38); }
  .lps-task.done i { background: #ffd27a; color: #3a2600; box-shadow: 0 0 10px rgba(255,210,122,.5); } .lps-task.lock { opacity: .55; }
  .lps-task span { flex: 1; display: flex; flex-direction: column; font-size: 14px; line-height: 1.25; } .lps-task small { font-size: 11px; color: rgba(255,255,255,.55); text-transform: uppercase; letter-spacing: .06em; }
  .lps-task b { flex: none; color: #ffd27a; font-size: 12px; letter-spacing: 1px; }
  .lp-count { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0 0; } .lp-count span { padding: 5px 10px; border-radius: 99px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.1); font-size: 12px; color: rgba(255,255,255,.75); } .lp-count b { color: #fff; }
  .lp-tc { font-style: normal; font-size: 11.5px; color: rgba(255,255,255,.55); margin-top: 2px; } .lp-st.done .lp-tc { color: rgba(255,210,122,.8); }
  .lp-extra .lp-no { font-size: 20px; }
  .lp-ws { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 30px; padding: 10px 0 22px; }
  .lp-nw:has(.now) { margin-top: 30px; }
  .lp-nw { display: flex; flex-direction: column; align-items: center; gap: 4px; transform: translateX(var(--ox, 0)); }
  .lp-w { position: relative; width: 66px; height: 66px; border: 0; padding: 0; background: none; color: #fff; font: inherit; cursor: pointer; --gb: rgba(255,255,255,.1); --gl: rgba(255,255,255,.28); --gs: 0 6px 0 rgba(0,0,0,.3); transition: transform .12s; }
  .lp-w::before { content: ""; position: absolute; inset: 8px; border-radius: 14px; transform: rotate(45deg); background: var(--gb); border: 2px solid var(--gl); box-shadow: var(--gs); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
  .lp-w::after { content: ""; position: absolute; left: 22px; top: 12px; width: 12px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.45); transform: rotate(-45deg); pointer-events: none; }
  .lp-w:active { transform: translateY(3px); }
  .lp-c { position: relative; z-index: 1; display: grid; place-items: center; width: 100%; height: 100%; font-size: 22px; font-weight: 800; }
  .lp-w.lock .lp-c { font-size: 16px; opacity: .6; } .lp-w.lock { cursor: default; --gb: color-mix(in srgb, var(--tc) 14%, rgba(20,18,42,.55)); --gl: color-mix(in srgb, var(--tc) 45%, rgba(255,255,255,.15)); } .lp-w.lock::after { opacity: .35; }
  .lp-w.on { --gb: var(--tc, #ffb020); --gl: rgba(255,255,255,.55); --gs: 0 6px 0 var(--td, #c07800), 0 0 18px color-mix(in srgb, var(--tc) 70%, transparent); } .lp-w.on .lp-c svg { filter: drop-shadow(0 1px 1px rgba(0,0,0,.35)); }
  .lp-tt { display: flex; align-items: center; gap: 8px; padding: 6px 12px 6px 8px; border-radius: 99px; background: rgba(20,18,42,.7); border: 1.5px solid var(--tc); color: #fff; font-size: 12.5px; font-weight: 700; backdrop-filter: blur(8px); max-width: 92%; position: relative; z-index: 1; } .lp-tt i { width: 11px; height: 11px; border-radius: 3px; transform: rotate(45deg); background: var(--tc); flex: none; } .lp-tt b { color: var(--tc); margin-left: 4px; }
  .lp-w.now { --gb: var(--tc, #2fd3b4); --gl: #fff; --gs: 0 6px 0 var(--td, #14917a), 0 0 0 7px color-mix(in srgb, var(--tc) 28%, transparent), 0 0 30px var(--tc); animation: lpNow 1.8s ease-in-out infinite; } .lp-w.now::before { border-width: 3px; } .lp-w.now .lp-c { color: #fff; text-shadow: 0 1px 2px rgba(0,0,0,.35); }
  @keyframes lpNow { 50% { transform: translateY(-3px) scale(1.04); } }
  .lp-lk { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: visible; }
  .lp-nw { position: relative; z-index: 1; }
  /* desktop (Lana 12-18, picked «змійка»): one snake path across the whole width; the topic's house stands in the path, then its crystals; rows turn at the edges */
  @media (min-width: 900px) {
    .lp { max-width: 1100px; }
    .lp-ban { background: rgba(22,19,46,.97); }
    .lp-snake { position: relative; display: grid; gap: 40px 0; padding: 34px 0 20px; } .lp-snake::before { display: none; }
    .lp-sn { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; min-width: 0; }
    .lp-sn .lp-nw { width: 100%; transform: none; gap: 8px; margin-top: 18px; } .lp-sn .lp-nw:has(.now) { margin-top: 18px; }
    .lp-sn .lp-wl { white-space: normal; max-width: 96px; line-height: 1.25; text-align: center; } .lp-sn .lp-wl i { display: block; }
    .lp-snh .lp-st, .lp-snh .lp-st.r { flex-direction: column; text-align: center; min-height: 0; width: auto; gap: 0; } .lp-snh .lp-dot { display: none; }
    .lp-snh .lp-st .lp-t, .lp-snh .lp-st.r .lp-t { width: auto; margin: 0; align-items: center; } .lp-snh .lp-t small { color: var(--tc); }
    .lp-snh .lp-h { transform: scale(.78); margin: -14px 0 -18px; } .lp-snh .lp-tc { display: none; } .lp-snh .lp-t b { font-size: 14px; line-height: 1.2; max-width: 120px; }
    .lp-snh > :not(.lp-st) { margin-top: 4px; transform: scale(.8); transform-origin: top center; margin-bottom: -10px; }
    .lp-dtalk { display: flex; justify-content: center; margin: -6px 0 10px; } .lp-dtalk .lp-talk { margin: 0; max-width: 560px; }
    .lp-lk.sn { z-index: 0; }
  }
  .lp-go { position: absolute; left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); padding: 5px 11px; border-radius: 10px; background: #fff; color: var(--td, #14917a); font: 800 12px/1 inherit; font-style: normal; white-space: nowrap; box-shadow: 0 3px 10px rgba(0,0,0,.25); animation: lpBob 1.6s ease-in-out infinite; }
  .lp-go::after { content: ""; position: absolute; left: 50%; top: 100%; margin-left: -6px; border: 6px solid transparent; border-top-color: #fff; }
  @keyframes lpBob { 50% { transform: translate(-50%, -4px); } }
  .lp-wl { font-size: 10.5px; color: rgba(255,255,255,.7); text-shadow: 0 1px 3px rgba(0,0,0,.7); max-width: 110px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .lp-wl b { color: #fff; } .lp-wl i { font-style: normal; color: #ffd27a; }
  .lp-tdone { border-color: rgba(255,201,77,.5) !important; } .lp-tdone b { color: #ffc94d !important; }
  .lx-card { margin-top: 12px; padding: 14px; border-radius: 24px; background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: 10px; }
  .lx-card.hero { border-color: rgba(253,224,71,.4); background: linear-gradient(135deg, rgba(253,224,71,.1), rgba(255,255,255,.03)); }
  .lx-h { display: flex; gap: 12px; align-items: center; } .lx-emo { flex: none; width: 48px; height: 48px; border-radius: 16px; display: grid; place-items: center; font-size: 26px; background: rgba(255,255,255,.08); }
  .lx-h div { display: flex; flex-direction: column; } .lx-h small { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.55); } .lx-h b { font-size: 16px; } .lx-h span { font-size: 12.5px; color: rgba(255,255,255,.7); }
  .lx-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .lx-b { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 16px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: #fff; font: inherit; font-size: 12.5px; cursor: pointer; text-align: center; }
  .lx-b i { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 800; background: #fde047; color: #2a2100; } .lx-b.done i { background: #5eead4; color: #062a24; } .lx-b small { color: rgba(255,255,255,.55); }
  .lx-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
  .lx-res { display: flex; align-items: center; gap: 8px; padding: 9px 10px; border-radius: 16px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); color: #fff; font: inherit; text-align: left; cursor: pointer; }
  .lx-res span { flex: 1; display: flex; flex-direction: column; min-width: 0; } .lx-res b { font-size: 13px; } .lx-res small { font-size: 11px; color: rgba(255,255,255,.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .lx-res i { flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-weight: 800; background: #fff; color: #17142b; } .lx-res.done i { background: #5eead4; color: #062a24; }
  .ls-endh.sm { width: 150px; height: 160px; }
  /* Lana 12-22 «Тест завеликий, всі кнопки не поміщаються»: compact result screen, every button visible without scrolling */
  #lsn .ls-end { justify-content: flex-start; gap: 6px; padding-top: calc(10px + env(safe-area-inset-top, 0px)); min-height: 0; overflow-y: auto; }
  #lsn .ls-endh { width: 128px; height: 136px; flex: none; } #lsn .ls-endh.sm { width: 108px; height: 116px; }
  #lsn .ls-endm { width: 64px; height: 64px; right: -46px; }
  #lsn .ls-cheer { margin-top: 0; padding: 8px 14px; } #lsn .ls-cheer b { font-size: 15px; }
  #lsn .ls-stars svg { width: 30px; height: 30px; }
  #lsn .ls-sign { font-size: 20px; line-height: 1.25; max-width: 30ch; }
  #lsn .ls-endp { font-size: 13px; margin: 0 0 4px; }
  #lsn .ls-stats { margin-bottom: 4px; } #lsn .ls-stats div { padding: 8px 6px; border-radius: 16px; } #lsn .ls-stats b { font-size: 19px; }
  #lsn .ls-endb { margin-top: auto; display: flex; flex-direction: row; flex-wrap: wrap; gap: 8px; }
  #lsn .ls-endb > .ls-check { flex: 1 1 100%; }
  #lsn .ls-endb > .ls-ghost { flex: 1 1 0; min-width: 0; min-height: 46px; padding: 0 6px; font-size: 13px; line-height: 1.2; white-space: normal; }
  @media (min-height: 760px) { #lsn .ls-endh { width: 160px; height: 170px; } #lsn .ls-endh.sm { width: 130px; height: 140px; } #lsn .ls-sign { font-size: 22px; } }
  .ls-stars { display: flex; gap: 8px; font-size: 34px; } .ls-stars i { font-style: normal; color: rgba(255,255,255,.15); } .ls-stars i.on { color: #ffd27a; text-shadow: 0 0 14px rgba(255,210,122,.8); animation: starIn .5s var(--d) both; } .ls-stars i svg { display: block; } .ls-stars i.on svg { filter: drop-shadow(0 0 10px rgba(255,214,10,.6)); }
  @keyframes starIn { from { transform: scale(0) rotate(-40deg); opacity: 0; } }
  .lps-more { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .lps-more button { min-height: 44px; border-radius: 999px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.05); color: #fff; font: inherit; font-weight: 600; font-size: 13px; cursor: pointer; }
  @media (prefers-reduced-motion: reduce) { #lsn *, .lp *, #lpSheet * { animation: none !important; } }
  `;
  document.head.appendChild(css);
  setTimeout(() => { try { gmLoad(); } catch (e) {} }, 4000);
  A.LESSON = { testMet, gmMet, focus, gmLoad, gm: gmOf, gmSession, gmCount, gmDue, open, openSet, playTask, steps: build, close, sound: SND, state: () => L, house, toCity, lit: uid => done(uid) };
})();
