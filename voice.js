/* voice.js — one place that decides HOW the app speaks (Lana 12-18: "voices normal everywhere, Ukrainian is read terribly").
   · every text is split into English and Ukrainian parts; each part is read in a voice of its own language
     (before, Ukrainian was handed to an English voice with language "en" → awful reading)
   · Claude voice (desktop in claude.ai): each part becomes its own line with language "en" or "uk"
   · phone / own site: the best natural voice the device has for that language (Premium / Enhanced / Neural / Google / Siri),
     never novelty or robot voices, and NO pitch shifting (changing the pitch is what made phone voices sound robotic) */
(() => {
  const CYR = /[А-Яа-яІіЇїЄєҐґЁё]/g, LAT = /[A-Za-z]/g;
  const langOf = s => ((s.match(CYR) || []).length > (s.match(LAT) || []).length ? "uk" : "en");

  // split into sentences / lines / dash parts, tag each one, then glue neighbours of the same language
  function segs(text) {
    const raw = String(text || "").replace(/\s+/g, " ").trim(); if (!raw) return [];
    const bits = raw.split(/(?<=[.!?…:;])\s+|\s+[—–|]\s+|[«»"“”()]/).map(s => s.trim()).filter(s => /[\p{L}\p{N}]/u.test(s));
    const out = [];
    bits.forEach(b => { const lang = langOf(b), last = out[out.length - 1]; if (last && last.lang === lang && (last.text + " " + b).length < 1400) last.text += (/[.!?…:;,]$/.test(last.text) ? " " : ", ") + b; else out.push({ text: b, lang }); });
    return out;
  }

  /* ---------- browser voices ---------- */
  const BAD = /espeak|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo\b|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox|compact/i;
  function score(v) {
    const n = v.name; let s = 0;
    if (/premium/i.test(n)) s += 9; if (/enhanced|neural|natural/i.test(n)) s += 8; if (/online/i.test(n)) s += 5;
    if (/google/i.test(n)) s += 6; if (/siri/i.test(n)) s += 6;
    if (/samantha|ava|zoe|evan|allison|susan|serena|karen|moira|daniel|aria|jenny|sonia|libby|emma|guy|ryan|lesya|polina|ostap/i.test(n)) s += 3;
    if (!v.localService) s += 1; // cloud voices are usually the natural ones
    return s;
  }
  function list(lang) {
    let all = []; try { all = speechSynthesis.getVoices(); } catch (e) {}
    const want = lang === "uk" ? /^uk/i : /^en/i;
    let vs = all.filter(v => want.test(v.lang) && !BAD.test(v.name));
    if (lang === "en") { const pref = vs.filter(v => /^en[-_](GB|US)/i.test(v.lang)); if (pref.length) vs = pref; }
    return vs.sort((a, b) => score(b) - score(a));
  }
  // idx gives each character a different voice, but only among the best ones (never a weak voice just for variety)
  // Lana 12-18: male heroes need male voices, female heroes female ones (phone voices all sounded alike)
  const MALE = /daniel|aaron|arthur|alex\b|tom\b|evan|nathan|gordon|rishi|oliver|fred|guy|ryan|christopher|eric|davis|tony|jason|brian|andrew|william|liam|thomas|ostap|male/i;
  const FEMALE = /samantha|ava|zoe|allison|susan|karen|moira|serena|martha|kate|catherine|tessa|fiona|victoria|nicky|aria|jenny|sonia|libby|emma|michelle|ana\b|lesya|polina|female/i;
  function pick(lang, idx = 0, gender) {
    let vs = list(lang); if (!vs.length) return null;
    if (gender) { const re = gender === "m" ? MALE : FEMALE, g = vs.filter(v => re.test(v.name) && !(gender === "m" ? FEMALE : MALE).test(v.name.replace(re, ""))); if (g.length) vs = g; }
    const top = vs.filter(v => score(v) >= score(vs[0]) - 3).slice(0, 4);
    return top[Math.max(0, idx) % top.length];
  }

  let gen = 0;
  // speak every part in the browser, one after another, each in its own language's voice
  function browserSay(text, idx = 0, rate = 1, gender) {
    const my = ++gen; try { speechSynthesis.cancel(); } catch (e) {}
    const parts = segs(text); if (!parts.length) return Promise.resolve(true);
    return parts.reduce((p, s) => p.then(ok => new Promise(res => {
      if (my !== gen) return res(false);
      const v = pick(s.lang, s.lang === "uk" ? 0 : idx, gender);
      if (!v) { if (s.lang === "en") window.noVoiceHint && window.noVoiceHint(); return res(ok); } // no voice for it → stay silent, never a robot
      try {
        const u = new SpeechSynthesisUtterance(s.text); u.voice = v; u.lang = v.lang; u.pitch = 1;
        u.rate = Math.min(1.3, Math.max(.6, (s.lang === "uk" ? .98 : .95) * rate));
        let done = false; const end = r => { if (!done) { done = true; res(r); } };
        u.onend = () => end(true); u.onerror = () => end(false); speechSynthesis.speak(u);
        setTimeout(() => end(true), 2500 + s.text.length * 140); // some phones never fire onend
      } catch (e) { res(false); }
    })), Promise.resolve(true));
  }
  const hasAny = () => !!(pick("en") || pick("uk"));

  // lines for the Claude voice: one line per language part, Ukrainian named as Ukrainian
  function lines(text, voice, rate) {
    return segs(text).map(s => s.lang === "uk" ? { text: s.text, voice: voice || "buttery", language: "uk", rate: Math.min(1.2, Math.max(.8, rate || 1)) } : { text: s.text, voice: voice || "buttery", language: "en", rate });
  }
  const stopBrowser = () => { gen++; try { speechSynthesis.cancel(); } catch (e) {} };

  window.LVOICE = { segs, langOf, pick, list, browserSay, lines, hasAny, stopBrowser };
})();
