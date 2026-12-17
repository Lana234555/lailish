/* splash.js — Lailish opening (Lana 12-17): a short "motion-design" intro every time the app opens.
   Four dots fly in, lock into the logo, the diamond flashes, «Lailish» rises letter by letter, then the city is revealed.
   Sounds are synthesised with Web Audio (whoosh, four plucks, chime, soft boom). Browsers may block sound before the
   first tap; then the intro plays silently. Tap anywhere to skip. Loaded as the FIRST tag in <body>.
   Once per browser session (sessionStorage lana-splash); window.SPLASH_TEST forces it. */
(() => {
  try { if (sessionStorage.getItem("lana-splash") && !window.SPLASH_TEST) return; sessionStorage.setItem("lana-splash", "1"); } catch (e) {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let muted = false; try { muted = localStorage.getItem("lana-mute") === "1"; } catch (e) {}
  const D = [["#a78bfa", -1, -1], ["#7dd3fc", 1, -1], ["#60a5fa", -1, 1], ["#5eead4", 1, 1]];
  const el = document.createElement("div"); el.id = "lSplash"; el.setAttribute("aria-hidden", "true");
  el.innerHTML = `<div class="ls-stars">${Array.from({ length: 40 }, () => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 2).toFixed(2)}s;--s:${(1 + Math.random() * 2).toFixed(1)}px"></i>`).join("")}</div>
    <div class="ls-mark"><svg class="ls-frame" viewBox="0 0 120 120"><rect x="4" y="4" width="112" height="112" rx="30" /></svg>
      ${D.map(([c, x, y], i) => `<b class="ls-dot" style="--c:${c};--x:${x};--y:${y};--d:${i * 70}ms"></b>`).join("")}
      <span class="ls-dia"></span><span class="ls-ring"></span><span class="ls-flash"></span></div>
    <div class="ls-name">${[..."Lailish"].map((ch, i) => `<span style="--i:${i}">${ch}</span>`).join("")}</div>
    <div class="ls-tag">English, що звучить живо</div>`;
  const css = document.createElement("style"); css.textContent = `
  #lSplash { position: fixed; inset: 0; z-index: 2147483600; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; overflow: hidden;
    background: radial-gradient(120% 80% at 50% 40%, #241f47 0%, #12101f 55%, #08070f 100%); transition: opacity .6s ease, transform .7s cubic-bezier(.6,0,.4,1), filter .6s; }
  #lSplash.out { opacity: 0; transform: scale(1.12); filter: blur(6px); pointer-events: none; }
  .ls-stars i { position: absolute; width: var(--s); height: var(--s); border-radius: 50%; background: #fff; opacity: 0; animation: lsTw 2.4s ease-in-out infinite; }
  .ls-mark { position: relative; width: 132px; height: 132px; }
  .ls-frame { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); fill: rgba(22,19,42,.9); stroke: rgba(255,255,255,.55); stroke-width: 1.6; stroke-dasharray: 420; stroke-dashoffset: 420; animation: lsDraw .7s .5s cubic-bezier(.6,0,.2,1) forwards, lsFill .5s .9s forwards; fill-opacity: 0; }
  .ls-dot { position: absolute; width: 40px; height: 40px; border-radius: 50%; left: calc(50% - 20px + var(--x) * 22px); top: calc(50% - 20px + var(--y) * 22px); background: var(--c);
    box-shadow: 0 0 24px var(--c), 0 0 60px color-mix(in srgb, var(--c) 50%, transparent); opacity: 0; transform: translate(calc(var(--x) * 46vw), calc(var(--y) * 46vh)) scale(.4);
    animation: lsFly .62s var(--d) cubic-bezier(.2,.9,.25,1.25) forwards, lsGlow 1.4s 1.2s ease-out forwards; }
  .ls-dia { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px; border-radius: 5px; background: #fff; transform: rotate(45deg) scale(0); animation: lsPop .5s .82s cubic-bezier(.3,1.6,.5,1) forwards; box-shadow: 0 0 18px #fff; }
  .ls-ring { position: absolute; left: 50%; top: 50%; width: 20px; height: 20px; margin: -10px; border-radius: 50%; border: 2px solid rgba(255,255,255,.9); opacity: 0; animation: lsRing .9s .84s ease-out forwards; }
  .ls-flash { position: absolute; left: 50%; top: 50%; width: 300px; height: 300px; margin: -150px; border-radius: 50%; background: radial-gradient(circle, rgba(255,255,255,.55), rgba(125,211,252,.15) 35%, transparent 65%); opacity: 0; animation: lsFlash .7s .84s ease-out forwards; pointer-events: none; }
  .ls-name { display: flex; font: 400 44px Unbounded, Montserrat, system-ui, sans-serif; letter-spacing: .02em; }
  .ls-name span { display: inline-block; opacity: 0; transform: translateY(26px) scale(.9); filter: blur(8px); animation: lsRise .6s calc(1.05s + var(--i) * 55ms) cubic-bezier(.2,.8,.2,1) forwards;
    background: linear-gradient(100deg, #fff 0%, #fff 40%, #c4b5fd 50%, #7dd3fc 56%, #fff 66%, #fff 100%); background-size: 600% 100%; background-position: 100% 0; -webkit-background-clip: text; background-clip: text; color: transparent; }
  .ls-name.shine span { animation: lsShine 1.1s cubic-bezier(.4,0,.2,1) forwards; opacity: 1; transform: none; filter: none; }
  .ls-tag { font: 500 14px Inter, system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.65); opacity: 0; transform: translateY(8px); animation: lsIn .6s 1.65s ease-out forwards; }
  @keyframes lsTw { 50% { opacity: .8; } }
  @keyframes lsFly { 60% { opacity: 1; } to { opacity: 1; transform: none; } }
  @keyframes lsGlow { to { box-shadow: 0 0 10px var(--c); } }
  @keyframes lsDraw { to { stroke-dashoffset: 0; } }
  @keyframes lsFill { to { fill-opacity: 1; stroke: rgba(255,255,255,.18); } }
  @keyframes lsPop { to { transform: rotate(45deg) scale(1); } }
  @keyframes lsRing { 0% { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(9); } }
  @keyframes lsFlash { 0% { opacity: 0; transform: scale(.4); } 25% { opacity: 1; } to { opacity: 0; transform: scale(1.3); } }
  @keyframes lsRise { to { opacity: 1; transform: none; filter: none; } }
  @keyframes lsShine { from { background-position: 100% 0; } to { background-position: 0 0; } }
  @keyframes lsIn { to { opacity: 1; transform: none; } }
  @media (max-width: 720px) { .ls-mark { width: 112px; height: 112px; } .ls-dot { width: 34px; height: 34px; left: calc(50% - 17px + var(--x) * 19px); top: calc(50% - 17px + var(--y) * 19px); } .ls-name { font-size: 38px; } }
  `;
  document.head.appendChild(css); document.body.prepend(el);

  /* ---- sound: all synthesised, nothing to download ---- */
  let ac = null;
  const sound = () => {
    if (muted) return;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const go = () => {
      const t0 = ac.currentTime + .03, out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination);
      const noise = (at, dur, f0, f1, vol) => { const n = ac.sampleRate * dur, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = "bandpass"; f.Q.value = 1.2;
        f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + dur * .6); g.gain.exponentialRampToValueAtTime(.001, at + dur);
        s.connect(f).connect(g).connect(out); s.start(at); s.stop(at + dur); };
      const tone = (at, fr, dur, vol, type = "sine", slide) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(fr, at); if (slide) o.frequency.exponentialRampToValueAtTime(slide, at + dur);
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.001, at + dur); o.connect(g).connect(out); o.start(at); o.stop(at + dur + .02); };
      noise(t0, .55, 300, 4200, .35);                                   // whoosh in
      [659, 784, 988, 1175].forEach((f, i) => { const at = t0 + .42 + i * .07; tone(at, f, .35, .22, "triangle"); tone(at, f * 2, .2, .05); }); // dots land
      tone(t0 + .84, 110, .7, .5, "sine", 42);                          // soft boom
      [1568, 2093, 2637, 3136].forEach((f, i) => tone(t0 + .86 + i * .045, f, 1.1, .07));       // chime
      noise(t0 + 1.0, .9, 2500, 9000, .06);                             // shimmer
      [523, 659, 784].forEach(f => tone(t0 + 1.05, f, 1.6, .06, "sine"));                        // soft chord under the name
      noise(t0 + 2.35, .5, 5000, 400, .18);                             // whoosh out
    };
    if (ac.state === "running") go(); else ac.resume().then(() => ac.state === "running" && go()).catch(() => {});
  };
  sound();

  let done = false;
  const end = () => { if (done) return; done = true; el.classList.add("out"); setTimeout(() => { el.remove(); css.remove(); try { ac && ac.close(); } catch (e) {} }, 750); };
  setTimeout(() => el.querySelector(".ls-name").classList.add("shine"), 2000);
  setTimeout(end, reduce ? 900 : 2700);
  el.addEventListener("pointerdown", end);
  window.LAILISH_SPLASH = { end };
})();
