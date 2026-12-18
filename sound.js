/* sound.js — living city soundscape, synthesised live with Web Audio (no audio files).
   Distant soft music (own generative chords + music-box melody), traffic hum, car horns,
   crossing beeps, birds by day, crickets on summer nights, winter wind, sleigh bells on holidays,
   distant road works. Follows the city's clock, season and holidays via City.info(). */
window.makeCitySound = function (getInfo) {
  let ac = null, master, musicBus, mlp, cityBus, fxBus, verb, nb, mix = { city: true, music: "cafe" }, on = false, timers = [], humG, humF, windG, nextBar = 0, bar = 0, lastPed = -1;
  const R = Math.random, pick = a => a[Math.floor(R() * a.length)];
  const info = () => { try { return getInfo() || {}; } catch (e) { return {}; } };

  function impulse(sec) { const n = ac.sampleRate * sec, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / n, 2.6); } return b; }
  function noiseBuf(sec, brown) { const n = ac.sampleRate * sec, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = R() * 2 - 1; if (brown) { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; } return b; }
  function panner(p) { const s = ac.createStereoPanner ? ac.createStereoPanner() : ac.createGain(); if (s.pan) s.pan.value = p; return s; }

  function init() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
    verb = ac.createConvolver(); verb.buffer = impulse(3.2); const vg = ac.createGain(); vg.gain.value = .55; verb.connect(vg); vg.connect(master);
    // music sounds like it comes from a café down the street: low-passed, mostly reverb
    musicBus = ac.createGain(); musicBus.gain.value = .5; mlp = ac.createBiquadFilter(); mlp.type = "lowpass"; mlp.frequency.value = 2200;
    musicBus.connect(mlp); mlp.connect(master); const msend = ac.createGain(); msend.gain.value = .7; mlp.connect(msend); msend.connect(verb);
    cityBus = ac.createGain(); cityBus.gain.value = 1; cityBus.connect(master); nb = noiseBuf(2, false);
    fxBus = ac.createGain(); fxBus.gain.value = 1; fxBus.connect(cityBus); const fsend = ac.createGain(); fsend.gain.value = .25; fxBus.connect(fsend); fsend.connect(verb);
    // traffic hum
    const hum = ac.createBufferSource(); hum.buffer = noiseBuf(6, true); hum.loop = true; humF = ac.createBiquadFilter(); humF.type = "lowpass"; humF.frequency.value = 320; humG = ac.createGain(); humG.gain.value = .12;
    hum.connect(humF); humF.connect(humG); humG.connect(cityBus); hum.start();
    // wind (stronger in winter)
    const wn = ac.createBufferSource(); wn.buffer = noiseBuf(5, false); wn.loop = true; const wf = ac.createBiquadFilter(); wf.type = "bandpass"; wf.frequency.value = 500; wf.Q.value = .6; windG = ac.createGain(); windG.gain.value = 0;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .07; lg.gain.value = 260; lfo.connect(lg); lg.connect(wf.frequency); lfo.start();
    wn.connect(wf); wf.connect(windG); windG.connect(cityBus); wn.start();
  }

  /* ---------- music: soft electric-piano chords + a wandering music-box line ---------- */
  const PROG_DAY = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 69]];   // Cmaj7 Am7 Fmaj7 G6
  const PROG_NIGHT = [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 55, 59, 62]]; // Am7 Fmaj7 Dm7 Em7
  const PENTA = [0, 2, 4, 7, 9];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function epiano(m, t, dur, vel) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
    o.type = "sine"; o2.type = "triangle"; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 2.003; f.type = "lowpass"; f.frequency.value = 1400;
    const g2 = ac.createGain(); g2.gain.value = .18; o2.connect(g2); g2.connect(f); o.connect(f); f.connect(g); g.connect(musicBus);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .03); g.gain.exponentialRampToValueAtTime(vel * .35, t + .6); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }
  function bell(m, t, vel, dest) {
    const g = ac.createGain(); g.connect(dest || musicBus);
    [[1, 1], [2.76, .35], [5.4, .12]].forEach(([r, a]) => { const o = ac.createOscillator(); o.type = "sine"; o.frequency.value = hz(m) * r; const og = ac.createGain(); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 1.6); });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5);
  }
  /* extra instruments for the study tracks */
  function pad(m, t, dur, vel) {
    const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900; f.connect(g); g.connect(musicBus);
    [-6, 6].forEach(dt => { const o = ac.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz(m); o.detune.value = dt; o.connect(f); o.start(t); o.stop(t + dur + .1); });
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + dur * .35); g.gain.linearRampToValueAtTime(vel * .8, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur);
  }
  function bass(m, t, dur, vel) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = hz(m); o.connect(g); g.connect(musicBus);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.start(t); o.stop(t + dur + .05);
  }
  function hat(t, vel, len = .05) {
    const src = ac.createBufferSource(); src.buffer = nb; const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000; const g = ac.createGain();
    src.connect(f); f.connect(g); g.connect(musicBus); g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); src.start(t, R() * 1.5); src.stop(t + len + .02);
  }
  function kick(t, vel) {
    const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(45, t + .18); o.connect(g); g.connect(musicBus);
    g.gain.setValueAtTime(vel, t); g.gain.exponentialRampToValueAtTime(.0001, t + .3); o.start(t); o.stop(t + .32);
  }
  function rain(t, dur) { // soft rain bed for the "rain" track
    const src = ac.createBufferSource(); src.buffer = nb; src.loop = true; const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2500; f.Q.value = .4; const g = ac.createGain();
    src.connect(f); f.connect(g); g.connect(musicBus); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + 1); g.gain.setValueAtTime(.09, t + dur - 1); g.gain.linearRampToValueAtTime(0, t + dur + .5); src.start(t); src.stop(t + dur + .6);
  }
  const ARP = [0, 1, 2, 3, 2, 1, 2, 3];
  // every track: bar length (sec), low-pass cutoff, and what plays in one bar
  const TRACKS = {
    cafe: { name: "☕ Кафе на розі", beat: I => I.night ? .75 : .6, lp: 2200, bar(t, beat, I) {
      const ch = (I.night ? PROG_NIGHT : PROG_DAY)[bar % 4], barLen = beat * 4;
      ch.forEach((m, i) => epiano(m, t + i * .025, barLen * 1.05, .05)); epiano(ch[0] - 12, t, barLen, .07);
      if (bar % 2 === 1) ch.slice(1).forEach((m, i) => epiano(m, t + beat * 2.5 + i * .02, beat * 1.4, .03));
      const notes = I.festive ? 5 : 3, root = ch[0] % 12;
      for (let k = 0; k < notes; k++) if (R() < .7) { const step = Math.floor(R() * 8); const m = 72 + root + PENTA[step % 5] + (step > 4 ? 12 : 0) - (root > 6 ? 12 : 0); bell(m, t + Math.floor(R() * 8) * beat / 2, I.festive ? .05 : .035); } } },
    lofi: { name: "🎧 Lo-fi для навчання", beat: () => .72, lp: 1600, bar(t, beat) {
      const P = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]], ch = P[bar % 4];
      ch.forEach((m, i) => epiano(m, t + i * .04, beat * 3.6, .045)); bass(ch[0] - 24, t, beat * 1.6, .09); bass(ch[0] - 24 + 7, t + beat * 2.5, beat, .06);
      for (let k = 0; k < 8; k++) hat(t + k * beat / 2 + (k % 2 ? beat * .08 : 0), k % 2 ? .012 : .02);
      kick(t, .18); kick(t + beat * 2.5, .12); if (R() < .5) bell(ch[3] + 12, t + beat * 3, .02); } },
    piano: { name: "🎹 Тихе піаніно", beat: () => .55, lp: 3200, bar(t, beat) {
      const P = [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]], ch = P[bar % 4];
      bass(ch[0] - 12, t, beat * 4, .05); ARP.forEach((j, k) => epiano(ch[j], t + k * beat / 2, beat * 2, .045));
      if (bar % 4 === 3) epiano(ch[3] + 12, t + beat * 3, beat * 2, .03); } },
    ambient: { name: "🌌 Спокійний простір", beat: () => 1.6, lp: 1100, bar(t, beat) {
      const P = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], ch = P[bar % 4];
      ch.forEach(m => pad(m, t, beat * 4.4, .018)); if (R() < .6) bell(ch[2] + 24, t + beat * (1 + Math.floor(R() * 3)), .015); } },
    musicbox: { name: "🎁 Музична скринька", beat: () => .5, lp: 4000, bar(t, beat) {
      const P = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], ch = P[bar % 4];
      bass(ch[0] - 12, t, beat * 4, .035);
      for (let k = 0; k < 8; k++) if (k % 2 === 0 || R() < .35) { const m = 72 + (ch[0] % 12) + PENTA[Math.floor(R() * 5)]; bell(m, t + k * beat / 2, .04); } } },
    jazz: { name: "🎷 Нічний джаз", beat: () => .5, lp: 2600, bar(t, beat) {
      const P = [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [60, 64, 67, 71]], ch = P[bar % 4], walk = [0, 4, 7, 9];
      walk.forEach((d, k) => bass(ch[0] - 24 + d, t + k * beat, beat * .9, .08));
      [0, 1.5, 2.66].forEach(o => ch.forEach((m, i) => epiano(m, t + o * beat + i * .015, beat * .8, .028)));
      for (let k = 0; k < 4; k++) { hat(t + k * beat, .012, .12); hat(t + k * beat + beat * .66, .008, .04); } } },
    rain: { name: "🌧 Дощ і дзвіночки", beat: () => 2, lp: 3000, bar(t, beat) {
      rain(t, beat * 4); const P = [57, 60, 64, 67, 69, 72]; for (let k = 0; k < 3; k++) if (R() < .7) bell(pick(P) + 12, t + R() * beat * 4, .018);
      if (bar % 2 === 0) pad(45 + (bar % 4 ? 0 : -3), t, beat * 8, .01); } }
  };
  function scheduleMusic() {
    const tr = TRACKS[mix.music]; if (!tr) { nextBar = Math.max(nextBar, ac.currentTime); return; }
    const I = info(), beat = tr.beat(I);
    while (nextBar < ac.currentTime + 2) { const t = nextBar; try { tr.bar(t, beat, I); } catch (e) {} nextBar += beat * 4; bar++; }
  }

  /* ---------- city sounds ---------- */
  function horn(p) {
    const t = ac.currentTime + .02, base = pick([380, 420, 470, 520]), pn = panner((R() * 2 - 1) * .8), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = "lowpass"; f.frequency.value = 1400; pn.connect(fxBus); g.connect(pn); f.connect(g);
    const beeps = R() < .6 ? 1 : 2; for (let b = 0; b < beeps; b++) { const s = t + b * .22, d = beeps === 1 ? .32 : .14;
      [1, 1.26].forEach(r => { const o = ac.createOscillator(); o.type = "square"; o.frequency.value = base * r; o.connect(f); o.start(s); o.stop(s + d); });
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.022, s + .015); g.gain.setValueAtTime(.022, s + d - .03); g.gain.linearRampToValueAtTime(0, s + d); }
  }
  function carPass() {
    const t = ac.currentTime, src = ac.createBufferSource(); src.buffer = noiseBuf(3, true); const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500; const g = ac.createGain(), pn = panner(0);
    src.connect(f); f.connect(g); g.connect(pn); pn.connect(fxBus); const dir = R() < .5 ? -1 : 1;
    if (pn.pan) { pn.pan.setValueAtTime(-.9 * dir, t); pn.pan.linearRampToValueAtTime(.9 * dir, t + 2.6); }
    f.frequency.setValueAtTime(350, t); f.frequency.linearRampToValueAtTime(900, t + 1.3); f.frequency.linearRampToValueAtTime(300, t + 2.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + 1.3); g.gain.linearRampToValueAtTime(0, t + 2.7); src.start(t); src.stop(t + 2.8);
  }
  function chirp() {
    const t = ac.currentTime, pn = panner((R() * 2 - 1) * .9), g = ac.createGain(); g.gain.value = .018; g.connect(pn); pn.connect(fxBus);
    const n = 2 + Math.floor(R() * 4), f0 = 2600 + R() * 1800;
    for (let i = 0; i < n; i++) { const s = t + i * (.09 + R() * .05), o = ac.createOscillator(), og = ac.createGain(); o.type = "sine";
      o.frequency.setValueAtTime(f0, s); o.frequency.exponentialRampToValueAtTime(f0 * (R() < .5 ? 1.4 : .7), s + .07);
      og.gain.setValueAtTime(0, s); og.gain.linearRampToValueAtTime(1, s + .01); og.gain.linearRampToValueAtTime(0, s + .08); o.connect(og); og.connect(g); o.start(s); o.stop(s + .1); }
  }
  function crickets() {
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), pn = panner((R() * 2 - 1) * .7); o.frequency.value = 4400 + R() * 600; o.connect(g); g.connect(pn); pn.connect(fxBus);
    g.gain.setValueAtTime(0, t); for (let i = 0; i < 12; i++) { const s = t + i * .045; g.gain.setValueAtTime(.008, s); g.gain.setValueAtTime(0, s + .022); } o.start(t); o.stop(t + .6);
  }
  function sleigh() {
    const t = ac.currentTime, pn = panner((R() * 2 - 1) * .6); pn.connect(fxBus);
    for (let i = 0; i < 14; i++) { const s = t + i * .09 + R() * .03; [1, 1.5].forEach(r => { const o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = (2900 + R() * 500) * r;
      g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.008, s + .004); g.gain.exponentialRampToValueAtTime(.0001, s + .25); o.connect(g); g.connect(pn); o.start(s); o.stop(s + .3); }); }
  }
  function pedBeep() { // accessible crossing signal, heard far away
    const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), pn = panner(.3); o.type = "sine"; o.frequency.value = 2400; o.connect(g); g.connect(pn); pn.connect(fxBus);
    for (let i = 0; i < 6; i++) { const s = t + i * .32; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.006, s + .005); g.gain.linearRampToValueAtTime(0, s + .05); } o.start(t); o.stop(t + 2);
  }
  function roadwork() {
    const t = ac.currentTime, src = ac.createBufferSource(); src.buffer = noiseBuf(2, false); const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = 2; const g = ac.createGain(), pn = panner(-.5);
    src.connect(f); f.connect(g); g.connect(pn); pn.connect(fxBus); g.gain.setValueAtTime(0, t); for (let i = 0; i < 20; i++) { const s = t + i * .06; g.gain.setValueAtTime(.03, s); g.gain.setValueAtTime(.004, s + .03); } g.gain.setValueAtTime(0, t + 1.3); src.start(t); src.stop(t + 1.4);
  }

  function every(fn, min, max) { const go = () => { const id = setTimeout(() => { if (on) { try { fn(); } catch (e) {} go(); } }, (min + R() * (max - min)) * 1000); timers.push(id); }; go(); }

  function tick() {
    if (!on) return; const I = info(), now = ac.currentTime;
    scheduleMusic();
    master.gain.setTargetAtTime(.9, now, .6);
    const cv = mix.cv == null ? 1 : +mix.cv, mv = mix.mv == null ? 1 : +mix.mv;   // Lana 12-18: own volume for city and music
    cityBus.gain.setTargetAtTime(mix.city ? (I.dim ? .3 : 1) * cv : 0, now, .4);   // city is quieter while you study in a lesson
    const tr = TRACKS[mix.music]; musicBus.gain.setTargetAtTime(tr ? (mix.music === "cafe" ? (I.dim ? .3 : .5) : .55) * mv : 0, now, .5); if (tr) mlp.frequency.setTargetAtTime(tr.lp, now, .5);
    humG.gain.setTargetAtTime(I.night ? .06 : .13, now, 2); humF.frequency.setTargetAtTime(I.night ? 220 : 340, now, 2);
    windG.gain.setTargetAtTime(I.season === "winter" ? .05 : .015, now, 3);
    if (!mix.city) return; const p = I.phase; const ped = (p >= 9.6 && p < 10.6) || (p >= .6 && p < 1.6); if (ped && lastPed !== Math.floor(p) && !I.dim && R() < .5) pedBeep(); if (ped) lastPed = Math.floor(p);
  }

  function start() {
    if (!ac) {
      init();
      every(() => { const I = info(); if (R() < (I.night ? .25 : .7)) horn(); }, 6, 18);
      every(() => carPass(), 3, 9);
      every(() => { const I = info(); if (I.night) return; if (I.season === "winter" ? R() < .35 : true) chirp(); }, 2, 7);
      every(() => { const I = info(); if (I.night && I.season === "summer") crickets(); }, 1, 3);
      every(() => { const I = info(); if (I.festive && R() < .6) sleigh(); }, 14, 30);
      every(() => { const I = info(); if (!I.night && R() < .5) roadwork(); }, 20, 45);
      timers.push(setInterval(tick, 400));
    }
    if (ac.state === "suspended") ac.resume();
    on = true; nextBar = Math.max(nextBar, ac.currentTime + .1); tick();
  }
  function stop() { on = false; if (!ac) return; master.gain.setTargetAtTime(0, ac.currentTime, .3); setTimeout(() => { if (!on) ac.suspend(); }, 1200); }
  // restart timers after a stop (every() stops rescheduling when off)
  function toggle() { if (on) stop(); else { if (ac) { timers.forEach(clearTimeout); timers.forEach(clearInterval); timers = []; const a = ac; ac = null; try { a.close(); } catch (e) {} nextBar = 0; } start(); } return on; }
  let held = false; function hold(v) { held = !!v; if (!ac || !on) return; if (held) ac.suspend(); else if (!document.hidden) ac.resume(); }
  document.addEventListener("visibilitychange", () => { if (!ac || !on) return; if (document.hidden) ac.suspend(); else if (!held) ac.resume(); });
  function setMix(m) { Object.assign(mix, m || {}); if (ac && on) { if (m && m.music) nextBar = Math.max(nextBar, ac.currentTime + .05); tick(); } return mix; }
  return { start, stop, toggle, hold, isOn: () => on, setMix, getMix: () => Object.assign({}, mix), TRACKS: Object.keys(TRACKS).map(id => [id, TRACKS[id].name]) };
};
