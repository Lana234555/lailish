/* Live features, part 1: levels hub, daily grammar, visual word cards, weak words, recent lessons, games, courses, robot.
   Uses window.APP exported by the main script. */
(() => {
"use strict";
const A = window.APP; if (!A) return;
const { C, $, esc, norm, shuffle, today, persist, bump, addWord, wordKey, lookup, speak, toast, plural, ICON, getSample, go, EXTRA, UNIT_TABS } = A;
const VIS = window.VIS || {};
const enc = encodeURIComponent;
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const split = s => { const i = s.indexOf("|"); return { en: i < 0 ? s : s.slice(0, i), uk: i < 0 ? "" : s.slice(i + 1) }; };
const dayNum = () => Math.floor(new Date(today() + "T12:00:00").getTime() / 864e5);

/* ---------- AI helper ---------- */
async function ai(prompt, opts = {}) {
  const s = await getSample();
  if (!s) throw { code: "unavailable" };
  try { return await s.json(prompt, Object.assign({ cache: false, modelTier: "default" }, opts)); }
  catch (e) {
    if (e && e.code === "not_granted") toast("AI вимкнено в дозволах цієї сторінки");
    else if (e && e.code === "rate_limited") toast("AI зараз зайнятий. Спробуй за хвилинку");
    throw e;
  }
}
function aiErr(host, e) { host.innerHTML = `<p class="muted">${e && e.code === "unavailable" ? "AI тут недоступний. Відкрий сторінку в claude.ai." : "Не вдалося отримати відповідь. Спробуй ще раз."}</p>`; }

/* ---------- Voice: TTS with voices, browser speech as fallback ---------- */
let ttsP;
const tts = () => ttsP || (ttsP = (window.claude && claude.use ? claude.use("tts").catch(() => null) : Promise.resolve(null)));
tts();
let stopFlag = false;
let sayGen = 0;
const chunks = text => { const out = []; let cur = ""; (String(text).match(/[^.!?]+[.!?]+["”']?|\S[^.!?]*$/g) || [text]).forEach(s => { if ((cur + s).length > 1400 && cur) { out.push(cur.trim()); cur = ""; } cur += s; }); if (cur.trim()) out.push(cur.trim()); return out; };
A.chunks = chunks;
async function sayOne(text, voice, rate = 1, keep, hero) {
  if (!keep && A.MASCOT) { const v = A.MASCOT.voice(); voice = v[0]; rate = Math.min(1.4, Math.max(.7, rate * (v[1] || 1))); hero = A.MASCOT.id(); }
  // Lana 12-18: lines named only by a Claude voice (listening dialogues, songs, word sheets) get a live hero voice too
  if (keep && !hero && window.KOKORO) { hero = ({ buttery: "tom", airy: "mira", glassy: "leo", rounded: "bea" })[voice || "buttery"] || (A.MASCOT && A.MASCOT.id()); rate = rate * heroRate(hero); }
  const my = ++sayGen; try { speechSynthesis.cancel(); } catch (e) {} try { window.KOKORO && KOKORO.stop(); } catch (e) {}
  if (window.isMuted && window.isMuted()) return false;
  // only the one who speaks moves its mouth: a scene/dialog line (keep) does not make the home buddy talk too
  const T0 = !keep && A.BUDDY && A.BUDDY.talk; T0 && T0(true); try { return await (hero ? sayHero(text, voice, rate, my, hero) : sayOne0(text, voice, rate, my)); } finally { if (my === sayGen && T0) T0(false); }
}
/* Lana 12-18: every hero speaks in its OWN live voice (kokoro.js, on the device, same on phone and computer).
   English parts → the hero's live voice; Ukrainian parts → a Ukrainian voice (sayOne0). Until the live voices have loaded,
   or if they fail, the old way speaks. */
const heroKey = id => { id = String(id || "").replace(/^3d-/, ""); const K = window.KOKORO; return K && K.heroes.includes(id) ? id : (K ? "li" : null); };
const heroRate = id => { try { const h = A.HERO3D && A.HERO3D.get(String(id).replace(/^3d-/, "")); if (h && h.voice) return h.voice[1] || 1; const v = A.mascotVoice && String(id) === A.MASCOT.id() ? A.mascotVoice() : null; return (v && v[1]) || 1; } catch (e) { return 1; } };
const NOB = () => { try { return !!(window.isPhone && window.isPhone()); } catch (e) { return false; } }; // phones: recordings (or Claude's own voice) only
async function sayHero(text, voice, rate, my, hero) {
  const K = window.KOKORO, hk = heroKey(hero);
  if (!K || !hk || !window.LVOICE) return sayOne0(text, voice, rate, my, hero);
  K.start && K.start();
  let rel = Math.min(1.35, Math.max(.65, rate / heroRate(hero))); rel = Math.abs(rel - 1) <= .06 ? 1 : Math.round(rel * 20) / 20; // normal pace = 1, so words prepared ahead (kokoro prefetch) play at once
  for (const p of LVOICE.segs(text)) {
    if (my !== sayGen) return false;
    if (!/[\p{L}\d]/u.test(p.text)) continue; // nothing to say (a stray space or dash)
    if (p.lang !== "en") { if (K.ukLine && await K.ukLine(p.text, genderOf(hero) || "f")) continue; if (my !== sayGen) return false; await sayOne0(p.text, voice, rate, my, hero, NOB()); continue; }
    if (K.line && (rel === 1 || !K.ready()) && await K.line(p.text, hk, rel)) continue; // the hero's own recorded line (slowed in place for «Повільно» when the live voice is not on this device)
    if (my !== sayGen) return false;
    if (K.ready()) { const ok = await K.say(p.text, hk, rel); if (!ok && my === sayGen) await sayOne0(p.text, voice, rate, my, hero, NOB()); }
    else await sayOne0(p.text, voice, rate, my, hero, NOB());
  }
  return my === sayGen;
}
window.sayOne = sayOne; // Lana 12-21: lesson «Повільно» and the lesson guest call window.sayOne; it was never set, so «Повільно» played at normal speed
window.sayHero = (text, hero, rate = 1) => sayOne(text, null, rate * heroRate(hero), true, hero);
const MALE_H = { sol: 1, kai: 1, leo: 1, tom: 1, pip: 1, bip: 1, fox: 1, owl: 1, music: 1, dino: 1, panda: 1, classic: 1 };
const genderOf = h => h ? (MALE_H[String(h).replace(/^3d-/, "")] ? "m" : "f") : null;
async function sayOne0(text, voice, rate, my, hero, noBrowser) {
  const t = await (window.isPhone && window.isPhone() ? Promise.race([tts(), new Promise(r => setTimeout(() => r(null), 2500))]) : tts());
  if (t) { try { const parts = chunks(text); await t.speak(window.LVOICE ? window.LVOICE.lines(text, voice, rate) : parts.map(p => ({ text: p, voice: voice || "buttery", language: "en", rate })), { voice: voice || "buttery", rate }); return true; } catch (e) { if (my !== sayGen || (e && /stop|interrupt|replac|cancel|busy/i.test(e.code || ""))) return false; } } // any other failure (e.g. on the phone) → the phone's own natural voice
  if (my !== sayGen) return false;
  // Lana 12-18: each English / Ukrainian part in a natural voice of its own language, no pitch tricks (voice.js)
  const idx = Math.max(0, ["buttery", "airy", "glassy", "rounded"].indexOf(voice || "buttery"));
  if (noBrowser) return false; // Lana 12-23: on a phone the phone's own voice is never used for hero speech; no recording = silence
  if (!window.browserVoiceOK || !window.browserVoiceOK()) { window.noVoiceHint && window.noVoiceHint(); return false; } // never a robot voice
  return window.LVOICE.browserSay(text, idx, rate, genderOf(hero));
}
let sayRun = 0;
async function sayLines(lines, rate, onLine) {
  const my = ++sayRun; stopFlag = false;
  try { const t = await tts(); t && t.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {}
  for (let i = 0; i < lines.length; i++) {
    if (stopFlag || my !== sayRun) break; onLine && onLine(i);
    await sayOne(lines[i].text, lines[i].voice, rate, true); if (stopFlag || my !== sayRun) break;
  }
  if (my === sayRun) onLine && onLine(-1);
}
addEventListener("hashchange", () => { if (sayRun) stopVoice(); });
A.isSaying = () => !stopFlag && sayRun > 0;
async function stopVoice() { stopFlag = true; sayRun++; try { const t = await tts(); t && t.stop(); } catch (e) {} try { speechSynthesis.cancel(); } catch (e) {} try { window.LVOICE && LVOICE.stopBrowser(); } catch (e) {} try { window.KOKORO && KOKORO.stop(); } catch (e) {} }

/* ---------- Microphone: dictation capability, Web Speech as fallback ---------- */
let D = null, micCb = null, rec = null;
(window.claude && claude.use ? claude.use("dictation").catch(() => null) : Promise.resolve(null)).then(d => {
  D = d; if (!d) return;
  d.onPartial(({ text }) => micCb && micCb.partial && micCb.partial(text));
  d.onFinal(({ text }) => micCb && micCb.final && micCb.final(text));
  d.onState(({ state, reason }) => micCb && micCb.state && micCb.state(state, reason));
});
const hasMic = () => !!(D || window.SpeechRecognition || window.webkitSpeechRecognition);
function micStart(cb) {
  micCb = cb;
  if (D) {
    D.start().catch(e => { cb.state && cb.state("idle", (e && e.code) || "error"); if (e && e.code === "not_granted") toast("Мікрофон не дозволено. Можна написати текстом."); });
    return true;
  }
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) { toast("Мікрофон тут недоступний. Напиши текстом."); return false; }
  rec = new R(); rec.lang = "en-GB"; rec.interimResults = true; rec.continuous = true;
  rec.onresult = ev => { let fin = "", part = ""; for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) fin += r[0].transcript; else part += r[0].transcript; } if (part) cb.partial && cb.partial(part); if (fin) cb.final && cb.final(fin); };
  rec.onstart = () => cb.state && cb.state("listening");
  rec.onend = () => cb.state && cb.state("idle", "stopped");
  rec.onerror = () => cb.state && cb.state("idle", "error");
  try { rec.start(); } catch (e) { return false; }
  return true;
}
function micStop() { try { if (D) D.stop(); else if (rec) rec.stop(); } catch (e) {} }
const MIC = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`;
/* Bind a mic button: collects the whole utterance and calls done(text) when listening stops. */
function bindMic(btn, { partial, done }) {
  let acc = "", on = false;
  btn.onclick = () => {
    if (on) { micStop(); return; }
    acc = "";
    const ok = micStart({
      partial: t => partial && partial((acc + " " + t).trim()),
      final: t => { acc = (acc + " " + t).trim(); partial && partial(acc); },
      state: (st) => { on = st === "listening"; btn.classList.toggle("rec", on); btn.setAttribute("aria-label", on ? "Зупинити запис" : "Говорити"); if (st === "idle") { if (acc) done(acc); } }
    });
    if (ok) { on = true; btn.classList.add("rec"); }
  };
}

/* ---------- Pictures for words ---------- */
const ENR = load("lana-enrich", {});
function pic(en) {
  const n = norm(en).replace(/^to /, "");
  if (VIS[n]) return VIS[n];
  const e = ENR[n]; if (e && e.e) return e.e;
  const ws = n.split(/[\s\/—–-]+/).filter(w => w.length > 2).sort((a, b) => b.length - a.length);
  for (const w of ws) { if (VIS[w]) return VIS[w]; const l = lookup(w); if (l && VIS[l.key]) return VIS[l.key]; }
  return "";
}
function remember(en, data) {
  const n = norm(en).replace(/^to /, ""); ENR[n] = Object.assign(ENR[n] || {}, data); save("lana-enrich", ENR);
  const w = A.S.words[wordKey(en)]; if (w) { if (data.ipa) w.ipa = data.ipa; if (data.e) w.pic = data.e; persist(); }
}
const ipaOf = en => { const w = A.S.words[wordKey(en)]; return (w && w.ipa) || (ENR[norm(en).replace(/^to /, "")] || {}).ipa || ""; };
const mediaLinks = (en, uk) => `<div class="media-links"><button class="btn small ghost" data-sheet="${esc(en)}" data-uk="${esc(uk || "")}">🖼 Картинка, пояснення й сцена з кіно</button></div>`;

/* ---------- Weak words ---------- */
function toggleWeak(en, uk) {
  const k = wordKey(en); let w = A.S.words[k];
  if (!w) { addWord(en, uk, "", true); w = A.S.words[k]; }
  w.weak = !w.weak; if (!w.weak) w.miss = 0; persist(); A.refreshChrome(); return w.weak;
}
const isWeak = en => !!(A.S.words[wordKey(en)] || {}).weak;

/* ---------- Decks ---------- */
const RECENT = window.RECENT || [];
function deckFrom(src) {
  const S = A.S;
  if (src === "weak") return Object.values(S.words).filter(w => w.weak).map(w => ({ en: w.en, uk: w.uk }));
  if (src === "recent") return RECENT.flatMap(r => r.words.map(split));
  if (/^r\d+$/.test(src)) return (RECENT[+src.slice(1)] || { words: [] }).words.map(split);
  if (src === "verbs") return (window.IRREGULAR || []).flatMap(([, , vs]) => vs).map(v => ({ en: v.slice(0, 3).join(" - "), uk: v[3] }));
  if (src.startsWith("u-")) { const f = A.findUnit(src.slice(2)); return f ? f.unit.vocab.map(split) : []; }
  if (src === "due") return A.dueWords().map(w => ({ en: w.en, uk: w.uk }));
  return Object.values(S.words).filter(w => !w.auto).sort((a, b) => (b.added || "").localeCompare(a.added || "")).map(w => ({ en: w.en, uk: w.uk }));
}
function deckName(src) {
  if (src === "weak") return "Підтягнути"; if (src === "recent") return "Останні уроки"; if (src === "verbs") return "Неправильні дієслова"; if (src === "due") return "На сьогодні";
  if (/^r\d+$/.test(src)) return (RECENT[+src.slice(1)] || {}).title || "Урок";
  if (src.startsWith("u-")) { const f = A.findUnit(src.slice(2)); return f ? f.unit.title : "Тема"; }
  return "З Повторення";
}
const SOURCES = [["mine", "З Повторення"], ["weak", "Підтягнути"], ["recent", "Останні уроки"], ["due", "На сьогодні"], ["verbs", "Дієслова"]];
const srcSeg = (cur, view) => `<div class="seg">${SOURCES.map(([k, t]) => `<button data-go="${view}~${k}" aria-pressed="${cur === k}">${t}</button>`).join("")}</div>`;

/* ================= Levels hub ================= */
EXTRA.levels = host => {
  const prog = l => { const d = l.units.filter(u => (A.S.units[u.id] || {}).best >= 70).length; return [d, l.units.length]; };
  const myLv = A.gLevel ? A.gLevel() : "A1"; /* newbie test 12-18: «ти тут» only on the real level, no «з дошки» */
  host.innerHTML = `<h1 class="page-h">Рівні <span class="gtxt">A1 → C2</span></h1>
  <p class="lead">Кожен рівень розбитий за граматикою. У кожній темі є текст, слова, граматика, вправи, ігри, вимова і тест. Тексти B1–C2 про музику, створення сайтів і малювання.</p>
  <div class="hgrid" style="margin-top:22px">${C.levels.map(l => { const [d, n] = prog(l); const groups = new Set(l.units.map(u => u.group || u.gram)).size; return `<button class="hcard${l.id === myLv ? " lv-here" : ""}" data-go="${l.id}"${l.id === myLv ? ' style="border-color:rgba(250,204,21,.7);box-shadow:0 0 0 1px rgba(250,204,21,.5)"' : ""}>
    <span class="row" style="justify-content:space-between"><span class="big gtxt">${l.id}</span>${l.id === myLv ? `<span class="badge" style="background:#facc15;color:#1b1530;border-color:#facc15">ти тут</span>` : ""}</span>
    <h3>${esc(l.title)}</h3><span class="muted" style="font-size:12.5px">${esc((l.note || "").replace(/\s*—\s*твій поточний рівень\.?/, ".").replace(/\s*Частина з дошки, частина нова\.?/, ""))}</span>
    <span class="row" style="justify-content:space-between;margin-top:auto;font-size:12px"><span>${n} ${plural(n, "тема", "теми", "тем")}</span><span class="muted">${d} пройдено</span></span>
    <span class="meter"><i style="width:${n ? d / n * 100 : 0}%"></i></span></button>`; }).join("")}</div>`;
};

/* ================= Daily grammar ================= */
// Comparatives every day: [sentence with {answer}, hint]
const COMP = [
["My new laptop is {faster} than my old one.", "fast"], ["This song is {more beautiful} than the original.", "beautiful"], ["Drawing with ink is {harder} than drawing with a pencil.", "hard"],
["Today is {hotter} than yesterday.", "hot"], ["Her second album is {better} than her first.", "good"], ["The traffic this morning was {worse} than usual.", "bad"],
["CSS Grid is {easier} than floats for layouts.", "easy"], ["This is the {best} concert I've ever been to.", "good"], ["It was the {worst} day of the week.", "bad"],
["Figma is {more popular} than Photoshop for web design now.", "popular"], ["My sister is {younger} than me.", "young"], ["Which is the {biggest} city in Ukraine?", "big"],
["This is the {most expensive} guitar in the shop.", "expensive"], ["Watercolour dries {more quickly} than oil paint.", "quickly"], ["The new version of the site loads {much faster}.", "much + fast"],
["My code is {cleaner} now than a month ago.", "clean"], ["He sings {louder} than the drummer plays!", "loud"], ["This sketch is {not as good as} the last one.", "not as ... as, good"],
["The café is {as cosy as} my flat.", "as ... as, cosy"], ["Kyiv is {further} from the sea than Odesa.", "far"], ["That was the {funniest} film of the year.", "funny"],
["Learning React is {more difficult} than learning HTML.", "difficult"], ["The {more} you practise, the {better} you play.", "much / good"], ["Her voice is {lower} than mine.", "low"],
["This is the {most useful} app on my phone.", "useful"], ["My brushes are {thinner} than yours.", "thin"], ["Is English {more difficult} than Ukrainian?", "difficult"],
["It's {less expensive} to stream music than to buy CDs.", "less + expensive"], ["She is the {most talented} illustrator I know.", "talented"], ["Today I feel {happier} than last week.", "happy"],
["The bass is too quiet. Make it {louder}, please.", "loud"], ["Dark mode is {easier} on my eyes.", "easy"], ["Who is the {oldest} person in your family?", "old"],
["The second version of the logo looks {more modern}.", "modern"], ["Mobile users are {more important} for us than desktop users.", "important"], ["That was the {longest} meeting ever!", "long"]
];
const COMP_CHOICE = [
["My website is ___ than yours.", ["more fast", "faster", "fastest"], 1], ["This is ___ song on the album.", ["the better", "the best", "best"], 1],
["Drawing hands is ___ than drawing faces.", ["more hard", "harder", "hardest"], 1], ["She's ___ singer in the band.", ["the most talented", "more talented", "the talentedest"], 0],
["My English is ___ than last year.", ["gooder", "better", "more good"], 1], ["The weather is ___ today than yesterday.", ["worse", "badder", "worst"], 0],
["The new phone isn't ___ the old one.", ["as cheap than", "as cheap as", "so cheap like"], 1], ["The ___ you sleep, the better you feel.", ["most", "more", "much"], 1],
["It's ___ expensive to learn online.", ["less", "fewer", "least than"], 0], ["Kyiv is ___ than Lviv.", ["more big", "bigger", "biger"], 1]
];
const COMP_RULE = `<div class="rulebox"><b>Як утворювати порівняння</b>
<div>1 склад: <b>fast → faster → the fastest</b> · big → bigger → the biggest (подвоюємо приголосну)</div>
<div>2 склади на -y: <b>easy → easier → the easiest</b> · happy → happier</div>
<div>2+ склади: <b>beautiful → more beautiful → the most beautiful</b></div>
<div>Винятки: <b>good → better → the best</b> · bad → worse → the worst · far → further → the furthest</div>
<div>Рівність: <b>as cosy as</b> · not as good as. Менше: less expensive. Посилити: <b>much</b> faster.</div>
<div class="muted" style="font-size:12.5px">Після порівняння завжди <b>than</b>, не «then». Перед найвищим ступенем завжди <b>the</b>.</div></div>`;
const LVLS = ["A1", "A2", "B1", "B2", "C1", "C2"];
/* My level = what was CHECKED: the level test (or the level saved before) and what is really completed.
   A level counts as finished when 80% of its lessons are done (test ≥ 70%); then the next level becomes mine.
   Choosing a level in the menus only opens it, it never changes my level. */
function gLevel() {
  const S = A.S, pl = S.placement && LVLS.includes(S.placement.level) ? S.placement.level : null, saved = load("lana-glevel", "");
  let base = pl || (LVLS.includes(saved) ? saved : "A1"), bi = LVLS.indexOf(base);
  C.levels.forEach((lv, i) => { const n = lv.units.length, d = lv.units.filter(u => ((S.units[u.id] || {}).best || 0) >= 70).length; if (n && d / n >= .8 && i + 1 > bi) bi = Math.min(LVLS.length - 1, i + 1); });
  return LVLS[bi];
}
/* Lana 12-17: another level in «Граматика дня» is only a look for this visit. It is NOT saved (it used to stay for the whole day and synced),
   so the app never "switches" her to C1 by itself. Leaving the page returns to her own level. */
let dayPick = null; try { localStorage.removeItem("lana-dlv"); } catch (e) {}
addEventListener("hashchange", () => { if (!/^#today/.test(location.hash)) dayPick = null; });
const dayLv = () => LVLS.includes(dayPick) ? dayPick : gLevel();
/* her level changed: say why (only the level test, her own choice in Settings, or 80% of a level's lessons passed can change it) */
A.levelWhy = (from, to) => {
  const S = A.S, pl = S.placement, up = LVLS.indexOf(to) > LVLS.indexOf(from);
  const fin = C.levels.find(l => { const n = l.units.length, d = l.units.filter(u => ((S.units[u.id] || {}).best || 0) >= 70).length; return n && d / n >= .8 && LVLS.indexOf(l.id) + 1 === LVLS.indexOf(to); });
  const why = pl && pl.level === to && pl.date === today() ? (pl.manual ? "ти обрала його в Налаштуваннях" : "так показав тест рівня") : up && fin ? `ти пройшла 80% уроків ${fin.id} з тестом від 70%` : "так збережено на іншому твоєму пристрої";
  toast(`Твій рівень тепер ${to} (був ${from}): ${why}. Змінити можна в Налаштуваннях → Мій рівень.`);
};
function topicPool(lv) { const l = C.levels.find(x => x.id === lv) || C.levels[0]; return l.units.filter(u => (u.ex || []).some(x => x.t === "gap" || x.t === "choice")).map(u => ({ l, u })); }
A.gLevel = gLevel;
EXTRA.today = host => {
  const n = dayNum(), dd = (A.S.days[today()] || {}), lv = dayLv(), withComp = !["A1", "C1", "C2"].includes(lv);
  const rot = (arr, k) => arr.slice(k % arr.length).concat(arr.slice(0, k % arr.length));
  const pool = topicPool(lv), pick = pool[n % pool.length], pick2 = pool[(n + 1) % pool.length];
  const exOf = u => u.ex.find(x => x.t === "gap") || u.ex.find(x => x.t === "choice");
  const ex = exOf(pick.u), ex2 = exOf(pick2.u);
  const comp = rot(shuffleSeed(COMP, 3), (n * 6) % COMP.length).slice(0, 6).map(([s, h]) => `${s} (${h})`);
  const ch = rot(COMP_CHOICE, n % COMP_CHOICE.length).slice(0, 3);
  let k = 0;
  host.innerHTML = `<div class="unit-head"><div><span class="badge">${new Date().toLocaleDateString("uk-UA", { day: "numeric", month: "long" })} · рівень ${lv}</span><h1 class="page-h" style="margin-top:10px">Граматика дня</h1>
  <p class="lead">Короткі вправи з твого рівня, щоранку нові. Відповіді перевіряються одразу. Рівень вправ на сьогодні (твій рівень від цього не зміниться):</p>
  <div class="lv-pick" id="gLv">${LVLS.map(x => `<button data-lv="${x}" class="lvc-${x}" aria-pressed="${x === lv}">${x}</button>`).join("")}</div>${lv !== gLevel() ? `<button class="btn small ghost" id="gLvBack">↩ Повернутися до мого рівня ${gLevel()}</button> <small class="muted">Інший рівень тут лише для перегляду, він не зберігається.</small>` : ""}</div>
  <div class="row">${dd.daily ? `<span class="badge done">Сьогодні виконано ✓</span>` : `<button class="btn accent" id="dDone">Готово на сьогодні</button>`}</div></div>
  <h2 class="sec-h">${++k} · ${esc(pick.u.gram || pick.u.title)} <small>${lv} · ${esc(pick.u.title)}</small></h2>
  <div class="row" style="margin-bottom:8px"><button class="btn small ghost" data-go="u-${pick.u.id}--grammar">📘 Правило цієї теми</button></div>
  <div class="ex" id="dx3"></div>
  ${pick2.u !== pick.u ? `<h2 class="sec-h">${++k} · ${esc(pick2.u.gram || pick2.u.title)} <small>${lv} · ${esc(pick2.u.title)}</small></h2><div class="ex" id="dx6"></div>` : ""}
  ${withComp ? `<h2 class="sec-h">${++k} · Ступені порівняння <small>бонус</small></h2>
  <details style="margin-bottom:10px"><summary class="muted" style="cursor:pointer">Правило-шпаргалка</summary><div style="margin-top:10px">${COMP_RULE}</div></details>
  <div class="ex" id="dx1"></div><div class="ex" id="dx2"></div>` : ""}
  <h2 class="sec-h">${++k} · Ще 8 свіжих речень від AI <small>рівень ${lv}</small></h2>
  <div class="row"><button class="btn ghost" id="dAi">Згенерувати</button></div><div id="dx4" style="margin-top:10px"></div>`;
  $("#gLv").onclick = e => { const b = e.target.closest("[data-lv]"); if (!b) return; dayPick = b.dataset.lv; EXTRA.today(host); };
  { const bk = $("#gLvBack"); if (bk) bk.onclick = () => { dayPick = null; EXTRA.today(host); }; }
  const dk = (S => { const d = today(); S.days[d] = S.days[d] || {}; const dd = S.days[d]; dd.gx = dd.gx || {}; dd.gx[lv] = dd.gx[lv] || {}; return dd.gx[lv]; })(A.S); // answers of today's grammar are kept (per level) until she comes back
  A.mountEx($("#dx3"), { t: ex.t, q: ex.q, items: ex.items.slice(0, 6), unitId: pick.u.id }, 2); A.exKeep && A.exKeep($("#dx3"), "", "dx3", dk);
  if ($("#dx6") && ex2) { A.mountEx($("#dx6"), { t: ex2.t, q: ex2.q, items: ex2.items.slice(0, 6), unitId: pick2.u.id }, 4); A.exKeep && A.exKeep($("#dx6"), "", "dx6", dk); }
  if (withComp) { A.mountEx($("#dx1"), { t: "gap", q: "Впиши правильну форму (слово в дужках)", items: comp }, 0); A.mountEx($("#dx2"), { t: "choice", q: "Обери правильний варіант", items: ch }, 1); A.exKeep && (A.exKeep($("#dx1"), "", "dx1", dk), A.exKeep($("#dx2"), "", "dx2", dk)); }
  const markDone = () => { const d = today(); A.S.days[d] = A.S.days[d] || {}; if (!A.S.days[d].daily) { A.S.days[d].daily = 1; persist(); A.refreshChrome(); } };
  const allChecked = () => { const xs = [...host.querySelectorAll(".ex")]; return xs.length && xs.every(x => (x.querySelector("[data-score]") || {}).textContent); };
  host.addEventListener("click", e => { if (e.target.closest("[data-check], [data-ccheck], #checkAllEx")) setTimeout(() => { if (allChecked() && lv === gLevel()) markDone(); }, 80); });
  const db = $("#dDone"); if (db) db.onclick = () => { if (!allChecked()) { toast("Спершу натисни «Перевірити» в кожній вправі: день зараховується лише за перевірену роботу"); return; } if (lv !== gLevel()) { toast(`Зараз відкрито ${lv}. День зараховується за вправи твого рівня ${gLevel()}`); return; } markDone(); toast("Супер! Граматику на сьогодні зроблено"); EXTRA.today(host); };
  setTimeout(() => { if (allChecked() && lv === gLevel()) markDone(); }, 400);
  $("#dAi").onclick = async e => {
    const b = e.currentTarget, out = $("#dx4"); b.disabled = true; b.textContent = "Генерую…";
    try {
      const r = await ai(`Create 8 short English gap-fill sentences for a Ukrainian learner at CEFR level ${lv}. 4 sentences practise "${pick.u.gram || pick.u.title}", 4 practise "${pick2.u.gram || pick2.u.title}". Vocabulary must match level ${lv}. Topics: everyday life, music, drawing, websites, a city, funny situations. Mark the answer in curly braces and add a hint in brackets at the end, e.g. "She {is} a designer. (be)". Return JSON {"items":["..."]}`, { modelTier: "quick" });
      const items = (r && r.items || []).filter(s => typeof s === "string" && /\{[^}]+\}/.test(s)).slice(0, 8);
      if (!items.length) throw 0;
      out.innerHTML = `<div class="ex" id="dx5"></div>`; A.mountEx($("#dx5"), { t: "gap", q: "Свіжі речення", items }, 3);
      b.textContent = "Ще 8";
    } catch (er) { aiErr(out, er); b.textContent = "Спробувати ще"; }
    b.disabled = false;
  };
};
function shuffleSeed(a, seed) { a = a.slice(); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ================= Visual word cards ================= */
const cardPos = load("lana-cardpos", {});
EXTRA.cards = (host, src) => {
  src = src || "mine";
  let deck = deckFrom(src);
  if (!deck.length) {
    host.innerHTML = `<h1 class="page-h">Картки</h1><div class="toolbar" style="margin-top:16px">${srcSeg(src, "cards")}</div><div class="empty-state"><p>${src === "weak" ? "Тут поки порожньо. Позначай слова кнопкою «Підтягнути» або вони потраплять сюди самі, коли двічі забудеш слово в повторенні." : "У цій колоді немає слів. Обери іншу або додай слова подвійним кліком у текстах."}</p><button class="btn" data-go="cards~recent">Картки з останніх уроків</button></div>`;
    return;
  }
  let i = Math.min(cardPos[src] || 0, deck.length - 1);
  host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Картки · <span class="gtxt">${esc(deckName(src))}</span></h1><p class="lead">Картинка, звук, транскрипція, переклад і приклад. Торкнись перекладу, щоб перевірити себе.</p></div></div>
  <div class="toolbar" style="margin-top:16px">${srcSeg(src, "cards")}<button class="btn small ghost" id="cIpa">✨ Транскрипції й картинки для колоди</button><button class="btn small ghost" data-go="games~${esc(src)}">Пограти з цими словами</button></div>
  <div class="wcards"><div><div class="wcard" id="wc"></div>
  <div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost" id="cPrev">←</button><button class="btn ghost" id="cNo">Ще не знаю</button><button class="btn accent" id="cYes">Знаю</button><button class="btn ghost" id="cNext">→</button></div></div>
  <div class="panel" style="padding:16px"><div class="lbl" style="margin-bottom:8px">Колода · ${deck.length} ${plural(deck.length, "слово", "слова", "слів")}</div><div class="chiplist" id="cList" style="max-height:52vh;overflow:auto"></div></div></div>`;
  const list = $("#cList");
  const drawList = () => { list.innerHTML = deck.map((w, k) => `<button class="wchip${k === i ? " on" : ""}" data-k="${k}">${pic(w.en) || ""} ${esc(w.en)}${isWeak(w.en) ? " <small>●</small>" : ""}</button>`).join(""); };
  const draw = () => {
    const w = deck[i], p = pic(w.en), ipa = ipaOf(w.en), en0 = ENR[norm(w.en).replace(/^to /, "")] || {};
    cardPos[src] = i; save("lana-cardpos", cardPos);
    $("#wc").innerHTML = `<span class="cnt">${i + 1} / ${deck.length}</span>
      <button class="flagbtn flag${isWeak(w.en) ? " on" : ""}" id="cFlag">${isWeak(w.en) ? "● Підтягую" : "○ Підтягнути"}</button>
      <div class="pic">${p || `<span class="gtxt" style="font-family:var(--f-num);font-weight:300">${esc(w.en.trim()[0] || "?").toUpperCase()}</span>`}</div>
      <div class="wen">${esc(w.en)}</div><div class="ipa">${esc(ipa)}</div>
      <button class="wuk hidden" id="cUk" style="border:0;background:none;color:inherit;font:inherit;font-size:19px">${esc(w.uk || "—")}</button>
      <div class="row" style="justify-content:center"><button class="mini" id="cSay" aria-label="Вимова">${ICON.speak}</button><button class="mini" id="cSlow" aria-label="Повільно" title="Повільно">½</button><button class="btn small ghost" id="cExp">✨ Приклад і як запам'ятати</button></div>
      <div id="cMore">${en0.ex ? `<div class="wex">${esc(en0.ex)}</div><div class="muted" style="font-size:13px">${esc(en0.exu || "")}</div>${en0.m ? `<div class="mnem">💡 ${esc(en0.m)}</div>` : ""}` : ""}</div>
      ${mediaLinks(w.en, w.uk)}`;
    drawList();
    $("#cUk").onclick = e => e.currentTarget.classList.toggle("hidden");
    $("#cSay").onclick = () => speak(w.en.split(/\s*[—|]\s*/)[0]);
    $("#cSlow").onclick = () => sayOne(w.en.split(/\s*[—|]\s*/)[0], "buttery", .7);
    $("#cFlag").onclick = () => { const on = toggleWeak(w.en, w.uk); toast(on ? `«${w.en}» у списку «Підтягнути»` : `«${w.en}» прибрано з «Підтягнути»`); draw(); };
    $("#cExp").onclick = async e => {
      const b = e.currentTarget; b.disabled = true; b.textContent = "Думаю…";
      try {
        const r = await ai(`English word or phrase: "${w.en}" (Ukrainian: "${w.uk}"). For a Ukrainian learner (A2-B1) who loves music, web development and drawing, return JSON: {"ipa": "British IPA in slashes", "emoji": "one emoji that pictures the meaning", "example": "one natural modern English sentence (max 14 words)", "example_uk": "its Ukrainian translation", "mnemonic_uk": "a short vivid memory trick in Ukrainian (sound association or image), max 25 words"}`, { modelTier: "quick" });
        remember(w.en, { ipa: r.ipa, e: r.emoji, ex: r.example, exu: r.example_uk, m: r.mnemonic_uk });
        draw();
      } catch (er) { b.textContent = "Не вдалося"; }
    };
  };
  draw();
  const step = d => { i = (i + d + deck.length) % deck.length; draw(); };
  $("#cPrev").onclick = () => step(-1); $("#cNext").onclick = () => step(1);
  $("#cYes").onclick = () => { const w = A.S.words[wordKey(deck[i].en)]; if (w) A.grade(w, "good"); else bump("rev"); persist(); A.refreshChrome(); step(1); };
  $("#cNo").onclick = () => { const w = deck[i]; const s = A.S.words[wordKey(w.en)]; if (s) A.grade(s, "again"); else addWord(w.en, w.uk, "", true); toast("Повторимо ще раз сьогодні"); step(1); };
  list.onclick = e => { const b = e.target.closest("[data-k]"); if (b) { i = +b.dataset.k; draw(); } };
  $("#cIpa").onclick = async e => {
    const b = e.currentTarget, need = deck.filter(w => !ipaOf(w.en) || !pic(w.en)).slice(0, 40);
    if (!need.length) { toast("У цій колоді все вже є"); return; }
    b.disabled = true; b.textContent = "Додаю…";
    try {
      const r = await ai(`For each English word or phrase give the British IPA transcription and one emoji that best pictures its meaning. Return JSON: {"items":[{"w":"word exactly as given","ipa":"/.../","e":"emoji"}]}. Words:\n${need.map(w => w.en).join("\n")}`, { modelTier: "quick" });
      (r.items || []).forEach(x => { if (x && x.w) remember(x.w, { ipa: x.ipa, e: x.e }); });
      draw(); b.textContent = "Готово ✓";
    } catch (er) { b.textContent = "Не вдалося"; b.disabled = false; }
  };
};

/* ================= Weak words ================= */
EXTRA.weak = host => {
  const ws = Object.values(A.S.words).filter(w => w.weak);
  host.innerHTML = `<div class="unit-head"><div><h1 class="page-h">Підтягнути</h1><p class="lead">Слова, які треба допрацювати. Позначай їх самостійно на картках, а ще вони потрапляють сюди самі, коли двічі натискаєш «Не пам'ятаю».</p></div>
  <div class="row"><button class="btn accent" data-go="cards~weak">Картки</button><button class="btn ghost" data-go="games~weak">Ігри</button></div></div>
  <form class="add-form" id="wkForm"><input id="wkEn" class="field" placeholder="Додати слово, яке треба підігнати" autocomplete="off"><input id="wkUk" class="field" placeholder="Переклад (можна пропустити)" autocomplete="off"><button class="btn">Додати</button></form>
  ${ws.length ? `<div class="wlist">${ws.map(w => `<div class="wrow"><span class="en">${pic(w.en)} ${esc(w.en)}</span><span class="muted tuk">${esc(w.uk)}</span><span class="muted" style="font-size:11.5px">${w.miss ? `забула ${w.miss}×` : "вручну"}</span><span class="row" style="gap:4px"><button class="mini" data-say="${esc(w.en)}" aria-label="Вимова">${ICON.speak}</button><button class="flagbtn on" data-unflag="${esc(w.en)}">Вже знаю</button></span></div>`).join("")}</div>`
  : `<div class="empty-state"><p>Поки нічого підтягувати. Так тримати!</p></div>`}`;
  host.onclick = e => {
    const s = e.target.closest("[data-say]"); if (s) speak(s.dataset.say);
    const u = e.target.closest("[data-unflag]"); if (u) { toggleWeak(u.dataset.unflag); EXTRA.weak(host); }
  };
  $("#wkForm").onsubmit = e => { e.preventDefault(); const en = $("#wkEn").value.trim(); if (!en) return; const k = wordKey(en); if (!A.S.words[k]) addWord(en, $("#wkUk").value.trim() || (lookup(en) || {}).uk || "", "", true); A.S.words[k].weak = true; persist(); A.refreshChrome(); A.render(); };
};

/* ================= Recent lessons ================= */
EXTRA.recent = host => {
  host.innerHTML = `<h1 class="page-h">Останні уроки</h1><p class="lead">Слова з останніх занять на дошці. Додай їх у свої слова, гортай картками або грай.</p>
  ${RECENT.map((r, k) => `<section class="ggroup"><header><span class="gn">${esc(r.date)}</span><h2>${esc(r.title)}</h2><span class="gd">${r.words.length} ${plural(r.words.length, "слово", "слова", "слів")}</span>
    <div class="row" style="margin-top:8px"><button class="btn small accent" data-addall="${k}">Додати всі</button><button class="btn small ghost" data-go="cards~r${k}">Картки</button><button class="btn small ghost" data-go="games~r${k}">Гра</button>${r.unit && A.findUnit(r.unit) ? `<button class="btn small ghost" data-go="u-${r.unit}">Тема</button>` : ""}</div></header>
    <div class="chiplist">${r.words.map(split).map(w => `<button class="wchip${A.hasWord(w.en) ? " on" : ""}" data-say="${esc(w.en)}" title="${esc(w.uk)}">${pic(w.en)} ${esc(w.en)} <small>${esc(w.uk)}</small></button>`).join("")}</div></section>`).join("")}`;
  host.onclick = e => {
    const s = e.target.closest("[data-say]"); if (s) speak(s.dataset.say);
    const a = e.target.closest("[data-addall]"); if (a) { let n = 0; RECENT[+a.dataset.addall].words.map(split).forEach(w => { if (addWord(w.en, w.uk, "", true)) n++; }); toast(n ? `Додано ${n} ${plural(n, "слово", "слова", "слів")}` : "Усі вже у списку"); EXTRA.recent(host); }
  };
};

/* ================= Games ================= */
function mountGames(P, deck, title) {
  deck = deck.filter(w => w.en && w.uk);
  if (deck.length < 4) { P.innerHTML = `<p class="muted">Для гри потрібно хоча б 4 слова з перекладом.</p>`; return; }
  const short = s => s.split(/\s*[—|]\s*/)[0];
  P.innerHTML = `<div class="game"><div class="seg" id="gPick"><button data-g="pairs" aria-pressed="true">Пари</button><button data-g="quiz">Швидкий квіз</button><button data-g="scramble">Збери слово</button><button data-g="dict">Почуй і напиши</button></div><div id="gHost" style="margin-top:16px"></div></div>`;
  const G = $("#gHost", P);
  const games = {
    pairs() {
      const set = shuffle(deck).slice(0, 6); const tiles = shuffle(set.flatMap((w, k) => [{ k, t: short(w.en) }, { k, t: w.uk }]));
      let sel = null, left = set.length, miss = 0; const t0 = Date.now();
      G.innerHTML = `<p class="hint">Знайди пари: англійське слово і переклад.</p><div class="mgrid">${tiles.map((x, j) => `<button class="mtile" data-j="${j}">${esc(x.t)}</button>`).join("")}</div><p class="score" id="gRes"></p>`;
      G.onclick = e => { const b = e.target.closest(".mtile"); if (!b || b.classList.contains("done")) return; const x = tiles[b.dataset.j];
        if (!sel) { sel = b; b.classList.add("sel"); return; } if (sel === b) { b.classList.remove("sel"); sel = null; return; }
        const y = tiles[sel.dataset.j];
        if (x.k === y.k) { b.classList.add("done"); sel.classList.add("done"); left--; if (/[a-z]/i.test(x.t)) speak(x.t); else speak(y.t); if (!left) { $("#gRes", G).innerHTML = `Готово за ${Math.round((Date.now() - t0) / 1000)} с, помилок: ${miss}. <button class="btn small ghost" id="gAgain">Ще раз</button>`; $("#gAgain", G).onclick = games.pairs; bump("ex"); persist(); } }
        else { miss++; b.classList.add("bad"); sel.classList.add("bad"); const s2 = sel; setTimeout(() => { b.classList.remove("bad", "sel"); s2.classList.remove("bad", "sel"); }, 450); }
        sel = null; };
    },
    quiz() {
      let score = 0, n = 0, left = 45, tm; const next = () => {
        const w = deck[Math.floor(Math.random() * deck.length)]; const opts = shuffle([w, ...shuffle(deck.filter(x => x !== w)).slice(0, 3)]);
        G.innerHTML = `<div class="row" style="justify-content:space-between"><span class="timer" id="gT">${left}</span><span class="score">${score} з ${n}</span></div><div class="test-q" style="margin-top:12px">${esc(short(w.en))}</div><div class="opts" style="flex-direction:column;align-items:stretch">${opts.map(o => `<button class="opt" data-ok="${o === w ? 1 : 0}">${esc(o.uk)}</button>`).join("")}</div>`;
        G.querySelector(".opts").onclick = e => { const b = e.target.closest(".opt"); if (!b) return; n++; if (b.dataset.ok === "1") { score++; b.classList.add("ok"); } else { b.classList.add("no"); G.querySelector('[data-ok="1"]').classList.add("ok"); const s = A.S.words[wordKey(w.en)]; if (s) { s.miss = (s.miss || 0) + 1; if (s.miss >= 2) s.weak = true; persist(); } } setTimeout(next, b.dataset.ok === "1" ? 250 : 900); };
      };
      const tick = () => { left--; const t = $("#gT", G); if (t) t.textContent = left; if (left <= 0) { clearInterval(tm); G.innerHTML = `<div class="result"><div class="big-num gtxt">${score}</div><p class="muted">правильних з ${n} за 45 секунд</p><button class="btn" id="gAgain">Ще раз</button></div>`; $("#gAgain", G).onclick = games.quiz; bump("ex"); persist(); } };
      clearInterval(window.__gq); window.__gq = tm = setInterval(() => { if (!document.body.contains(G)) { clearInterval(tm); return; } tick(); }, 1000); next();
    },
    scramble() {
      const pool = shuffle(deck.filter(w => /^[a-z]{3,12}$/i.test(short(w.en).replace(/^to /, "")))); if (!pool.length) { G.innerHTML = `<p class="muted">У цій колоді немає коротких слів для цієї гри.</p>`; return; }
      let k = 0, score = 0; const next = () => { const w = pool[k % pool.length], word = short(w.en).replace(/^to /, "").toLowerCase(); let mix = word; for (let t = 0; t < 8 && mix === word; t++) mix = shuffle(word.split("")).join("");
        G.innerHTML = `<p class="hint">Збери слово: ${esc(w.uk)} ${pic(w.en)}</p><div class="scr">${esc(mix.toUpperCase())}</div><form class="vd-form" id="gF"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Твоя відповідь"><button class="btn">Перевірити</button><button type="button" class="btn ghost" id="gSkip">Пропустити</button></form><p class="vd-res" id="gR"></p><p class="score">${score} з ${k}</p>`;
        const f = $("#gF", G), inp = f.querySelector("input"); inp.focus();
        f.onsubmit = e => { e.preventDefault(); if (f.dataset.done) { k++; next(); return; } f.dataset.done = 1; const ok = window.ansEq ? ansEq(inp.value, word) : norm(inp.value) === word; if (ok) score++; inp.classList.add(ok ? "good" : "badv"); $("#gR", G).innerHTML = ok ? "Так! ✓" : `Правильно: <b>${esc(word)}</b>`; speak(word); f.querySelector(".btn").textContent = "Далі"; };
        $("#gSkip", G).onclick = () => { k++; next(); }; };
      next();
    },
    dict() {
      const pool = shuffle(deck); let k = 0, score = 0; const next = () => { const w = pool[k % pool.length], ans = short(w.en);
        G.innerHTML = `<p class="hint">Послухай і напиши слово англійською.</p><div class="row"><button class="btn accent" id="gPlay">${ICON.speak.replace("<svg", '<svg width="16" height="16"')} Послухати</button><button class="btn ghost" id="gSlow">Повільно</button></div><form class="vd-form" id="gF" style="margin-top:14px"><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Що ти почула?"><button class="btn">Перевірити</button></form><p class="vd-res" id="gR"></p><p class="score">${score} з ${k}</p>`;
        $("#gPlay", G).onclick = () => speak(ans); $("#gSlow", G).onclick = () => sayOne(ans, "buttery", .7); setTimeout(() => speak(ans), 200);
        const f = $("#gF", G), inp = f.querySelector("input");
        f.onsubmit = e => { e.preventDefault(); if (f.dataset.done) { k++; next(); return; } f.dataset.done = 1; const ok = window.ansEq ? ansEq(inp.value, ans.replace(/\(.*?\)/g, "")) : norm(inp.value) === norm(ans.replace(/\(.*?\)/g, "")); if (ok) score++; inp.classList.add(ok ? "good" : "badv"); $("#gR", G).innerHTML = `${ok ? "Так! ✓" : "Правильно:"} <b>${esc(ans)}</b> — ${esc(w.uk)}`; f.querySelector(".btn").textContent = "Далі"; }; };
      next();
    }
  };
  $("#gPick", P).onclick = e => { const b = e.target.closest("[data-g]"); if (!b) return; clearInterval(window.__gq); $("#gPick", P).querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); games[b.dataset.g](); };
  games.pairs();
}
EXTRA.games = (host, src) => {
  src = src || "mine";
  host.innerHTML = `<h1 class="page-h">Ігри · <span class="gtxt">${esc(deckName(src))}</span></h1><p class="lead">Пари, квіз на швидкість, збери слово з літер і диктант на слух. Ігри є і в кожній темі на вкладці «Ігри».</p>
  <div class="toolbar" style="margin-top:16px">${srcSeg(src, "games")}<select class="field${src.startsWith("u-") ? " on" : ""}" id="gUnit" aria-label="Слова з теми"><option value="">Слова з теми…</option>${C.levels.map(l => `<optgroup label="${l.id}">${l.units.map(u => `<option value="u-${u.id}"${src === "u-" + u.id ? " selected" : ""}>${esc(u.title)}</option>`).join("")}</optgroup>`).join("")}</select></div><div id="gArea"></div>`;
  $("#gUnit").onchange = e => { if (e.target.value) go("games~" + e.target.value); };
  mountGames($("#gArea"), deckFrom(src));
};
UNIT_TABS.games = (P, unit) => mountGames(P, unit.vocab.map(split));

/* ================= Courses & resources ================= */
const RES = [
["Курси з викладачем-структурою (безкоштовно)", [
 ["BBC Learning English", "https://www.bbc.co.uk/learningenglish", "Курси за рівнями, 6 Minute English, новини простою мовою", "A2–C1 · аудіо + відео"],
 ["British Council · LearnEnglish", "https://learnenglish.britishcouncil.org", "Граматика, словник, аудіо й відео за рівнями з вправами", "A1–C1"],
 ["Coursera · English for Career Development", "https://www.coursera.org/learn/careerdevelopment", "Курс від University of Pennsylvania, можна слухати безкоштовно", "B1–B2"],
 ["edX · англійська", "https://www.edx.org/learn/english", "Курси університетів: академічна, ділова, розмовна", "B1–C1"],
 ["Test-English", "https://test-english.com", "Граматика і тести за рівнями, як у твоїх посиланнях", "A1–C1"],
 ["ESL Brains", "https://eslbrains.com", "Уроки на основі відео про сучасні теми", "B1–C1"]]],
["Слухати живу мову", [
 ["BBC 6 Minute English", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", "Короткі подкасти з транскриптом", "B1"],
 ["ELLLO", "https://www.elllo.org", "Тисячі коротких розмов різних акцентів з текстом", "A2–B2"],
 ["TED-Ed", "https://ed.ted.com", "Короткі мультфільми-лекції з субтитрами", "B1–C1"],
 ["Luke's English Podcast", "https://teacherluke.co.uk", "Живий британський подкаст, гумор і сленг", "B2–C1"],
 ["All Ears English", "https://www.allearsenglish.com", "Американська розмовна, сучасні вирази", "B1–C1"]]],
["Вимова і фрази з фільмів", [
 ["YouGlish", "https://youglish.com", "Будь-яке слово у реальних відео YouTube", "усі рівні"],
 ["PlayPhrase.me", "https://www.playphrase.me", "Фраза в уривках з фільмів і серіалів", "усі рівні"],
 ["Cambridge Dictionary", "https://dictionary.cambridge.org", "Вимова UK/US, приклади, рівень слова", "усі рівні"]]],
["Музика", [
 ["LyricsTraining", "https://lyricstraining.com", "Пісні з пропущеними словами в тексті", "A1–C1"],
 ["Genius", "https://genius.com", "Тексти пісень з поясненнями сленгу і сенсу", "B1–C2"]]],
["Англійська через веброзробку", [
 ["freeCodeCamp", "https://www.freecodecamp.org", "Курси HTML, CSS, JS англійською, безкоштовно", "B1+"],
 ["MDN Web Docs", "https://developer.mozilla.org", "Документація, з якою працюють розробники", "B1+"],
 ["The Odin Project", "https://www.theodinproject.com", "Повний шлях веброзробника англійською", "B1+"],
 ["CSS-Tricks", "https://css-tricks.com", "Статті про CSS живою мовою розробників", "B2"]]],
["Англійська через малювання", [
 ["Proko", "https://www.proko.com", "Уроки анатомії й малювання англійською", "B1+"],
 ["Drawabox", "https://drawabox.com", "Безкоштовний курс основ малювання (текст + відео)", "B1+"],
 ["Ctrl+Paint", "https://www.ctrlpaint.com", "Короткі відео з цифрового живопису", "B1+"]]],
["Розмовна практика з людьми", [
 ["Tandem", "https://www.tandem.net", "Обмін мовами з носіями", "A2+"],
 ["HelloTalk", "https://www.hellotalk.com", "Чат з носіями, виправлення повідомлень", "A2+"]]]
];
EXTRA.courses = host => {
  host.innerHTML = `<h1 class="page-h">Курси й ресурси</h1><p class="lead">Найкорисніші безкоштовні курси та сайти, підібрані під твої інтереси: музика, сайти, малювання. Відкриваються в новій вкладці.</p>
  ${RES.map(([h, items]) => `<h2 class="sec-h">${esc(h)}</h2><div class="res-links">${items.map(([t, u, d, lv]) => `<a href="${u}" target="_blank" rel="noopener"><b>${esc(t)} ↗</b><span>${esc(d)}</span><small>${esc(lv)}</small></a>`).join("")}</div>`).join("")}`;
};

/* ================= Robot on the home screen ================= */
const ROBOT = `<svg class="robot" viewBox="0 0 220 260" role="button" aria-label="Робот-співрозмовник: відкрити чат" tabindex="0">
<defs>
 <linearGradient id="rbH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#4c1d95"/></linearGradient>
 <linearGradient id="rbB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#99f6e4"/><stop offset=".55" stop-color="#2dd4bf"/><stop offset="1" stop-color="#0f766e"/></linearGradient>
 <radialGradient id="rbV" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#312e81"/><stop offset="1" stop-color="#0b0a1a"/></radialGradient>
 <radialGradient id="rbE" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ecfeff"/><stop offset=".45" stop-color="#5eead4"/><stop offset="1" stop-color="#5eead4" stop-opacity="0"/></radialGradient>
 <radialGradient id="rbG" cx=".35" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <linearGradient id="rbA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9a8d4"/><stop offset="1" stop-color="#db2777"/></linearGradient>
</defs>
<ellipse cx="110" cy="248" rx="58" ry="8" fill="#000" opacity=".28"/>
<line x1="110" y1="30" x2="110" y2="10" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/><circle class="ant" cx="110" cy="9" r="8" fill="url(#rbA)"/>
<rect x="24" y="112" width="26" height="64" rx="13" fill="url(#rbH)" transform="rotate(14 37 112)"/><rect x="170" y="112" width="26" height="64" rx="13" fill="url(#rbH)" transform="rotate(-14 183 112)"/>
<rect x="52" y="122" width="116" height="104" rx="34" fill="url(#rbB)"/><rect x="52" y="122" width="116" height="104" rx="34" fill="url(#rbG)"/>
<rect x="80" y="148" width="60" height="40" rx="12" fill="#0b0a1a" opacity=".85"/><text x="110" y="175" text-anchor="middle" font-family="Unbounded, sans-serif" font-size="17" fill="#5eead4">EN</text>
<rect x="30" y="28" width="160" height="104" rx="44" fill="url(#rbH)"/><rect x="30" y="28" width="160" height="104" rx="44" fill="url(#rbG)"/>
<rect x="48" y="50" width="124" height="62" rx="30" fill="url(#rbV)"/>
<g class="eyes"><g class="blink"><circle cx="86" cy="81" r="15" fill="url(#rbE)"/><circle cx="86" cy="81" r="6" fill="#ecfeff"/></g><g class="blink"><circle cx="134" cy="81" r="15" fill="url(#rbE)"/><circle cx="134" cy="81" r="6" fill="#ecfeff"/></g></g>
<path d="M98 100 q12 8 24 0" stroke="#5eead4" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="22" cy="80" r="12" fill="#7c3aed"/><circle cx="198" cy="80" r="12" fill="#7c3aed"/>
</svg>`;
const HELLO = ["Hey Lana! Wanna chat?", "Let's talk music 🎧", "Got a minute for English?", "How's your day going?", "Tell me about your sketch ✏️"];
A.onHome = () => {
  const h = $("#robotHost"); if (!h) return;
  h.innerHTML = `<div class="robot-bubble">${esc(HELLO[dayNum() % HELLO.length])}</div>${ROBOT}`;
  const svg = h.querySelector(".robot"), eyes = svg.querySelector(".eyes");
  const open = () => go("chat"); svg.addEventListener("click", open); svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  const mv = e => { if (!document.body.contains(svg)) { removeEventListener("pointermove", mv); return; } const r = svg.getBoundingClientRect(); const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 400)), dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * .3)) / 400)); eyes.setAttribute("transform", `translate(${dx * 9} ${dy * 6})`); };
  addEventListener("pointermove", mv, { passive: true });
};

/* shared for practice.js */
A.L = { ROBOT, COMP, COMP_CHOICE, ai, aiErr, sayOne, sayLines, stopVoice, bindMic, hasMic, MIC, pic, split, load, save, mediaLinks, toggleWeak, dayNum, mountGames };
})();
/* Lana 12-23 «Чому в мене досі працює робот в телефоні?»: on a phone the phone's own voice never speaks for Lailish.
   Every hero line, lesson word and text is pre-recorded (kokoro.js packs); anything without a recording stays silent. */
(function () { const bok = window.browserVoiceOK; window.browserVoiceOK = function () { let ph = false; try { ph = !!(window.isPhone && window.isPhone()); } catch (e) {} if (ph) return false; return bok ? bok.apply(this, arguments) : false; }; })();
