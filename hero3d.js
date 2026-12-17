/* hero3d.js — ten live 3D heroes (roadmap step 01). Original characters, built from simple 3D shapes with three.js.
   Each hero: own look, own hobby prop and action loop, blinks, follows the pointer with its head, breathes,
   and its mouth moves while it speaks (the same .talking class the flat mascots use).
   How it plugs in: mascots.js gives every hero a flat SVG placeholder with <g class="h3ph" data-h3="id">.
   This file finds those placeholders anywhere (mascot cards, home, city buddy, celebrations) and draws the
   live 3D hero over them with ONE shared WebGL renderer (phones allow only a few WebGL contexts).
   If WebGL or three.js is missing, the flat placeholder simply stays. */
(() => {
  const A = window.APP; if (!A) return;

  const HEROES = [
    { id: "nova", name: "Нова", note: "Музикантка з навушниками: качає головою в ритм", topic: "музика", skin: "#f3c9a8", hair: "#f472b6", style: "bob", shirt: "#8b5cf6", pants: "#312e81", shoes: "#ffffff", iris: "#0ea5e9", acc: "music", voice: ["airy", 1.08], hello: "Hi, I'm Nova! Music is my life. Let's rock this English, yeah!" },
    { id: "kai", name: "Кай", note: "Веброзробник в окулярах: друкує на ноутбуці", topic: "веб", skin: "#8d5a3b", hair: "#1f2937", style: "curly", shirt: "#0ea5e9", pants: "#334155", shoes: "#f97316", iris: "#3b2414", acc: "web", voice: ["buttery", 1], hello: "Hi. I'm Kai. I build websites. Let's learn English step by step." },
    { id: "mira", name: "Міра", note: "Художниця-мрійниця: малює пензлем у повітрі", topic: "малювання", skin: "#fde2cc", hair: "#9a3412", style: "long", shirt: "#facc15", pants: "#1e40af", shoes: "#f472b6", iris: "#16a34a", acc: "art", voice: ["airy", 0.93], hello: "Hello… I'm Mira. Every word has a colour. Shall we paint with English?" },
    { id: "leo", name: "Лео", note: "Геймер у кепці: грає на джойстику", topic: "ігри", skin: "#c68642", hair: "#3f2a14", style: "short", shirt: "#22c55e", pants: "#1f2937", shoes: "#ef4444", iris: "#3b2414", acc: "games", voice: ["glassy", 1.12], hello: "Yo, I'm Leo! Level up your English with me. Ready, player one?" },
    { id: "bea", name: "Бі", note: "Бариста з кавою: робить ковток і посміхається", topic: "кава", skin: "#e0ac69", hair: "#1f2937", style: "bun", shirt: "#fb7185", pants: "#7c2d12", shoes: "#ffffff", iris: "#422006", acc: "coffee", voice: ["rounded", 0.92], hello: "Oh, hi… I'm Bea. Um, would you like a coffee? Let's chat in English." },
    { id: "tom", name: "Том", note: "Мандрівник з рюкзаком: розглядає мапу", topic: "подорожі", skin: "#f5d0b0", hair: "#d97706", style: "spiky", shirt: "#f97316", pants: "#365314", shoes: "#78350f", iris: "#2563eb", acc: "travel", voice: ["buttery", 1], hello: "Hello! I'm Tom. I've been to so many places! Where shall we go today?" },
    { id: "zara", name: "Зара", note: "Спортсменка з м'ячем: дриблінг без зупинки", topic: "спорт", skin: "#6b4226", hair: "#111827", style: "puffs", shirt: "#ef4444", pants: "#111827", shoes: "#fde047", iris: "#3b2414", acc: "sport", voice: ["glassy", 1.15], hello: "Hi, I'm Zara! Ready? Let's train your English like a champion!" },
    { id: "pip", name: "Доктор Піп", note: "Науковець у халаті: колба світиться й булькає", topic: "наука", skin: "#f0c8a0", hair: "#e5e7eb", style: "spiky", shirt: "#f8fafc", pants: "#475569", shoes: "#1f2937", iris: "#7c3aed", acc: "science", voice: ["buttery", 0.9], hello: "Greetings! Doctor Pip here. Fascinating! Let's do some English experiments!" },
    { id: "lumi", name: "Люмі", note: "Модниця в сонцезахисних окулярах: позує, як на фото", topic: "мода", skin: "#ffdbac", hair: "#fde047", style: "long", shirt: "#ec4899", pants: "#f8fafc", shoes: "#ec4899", iris: "#0e7490", acc: "fashion", voice: ["airy", 1.08], hello: "Hi darling, I'm Lumi! English is always in fashion. Gorgeous!" },
    { id: "sol", name: "Сол", note: "Друг природи: листочки на голові гойдаються, квітка росте", topic: "природа", skin: "#a0673e", hair: "#422006", style: "short", shirt: "#16a34a", pants: "#854d0e", shoes: "#a3e635", iris: "#14532d", acc: "nature", voice: ["buttery", 0.9], hello: "Hello, friend. I'm Sol. No hurry. Let's grow your English like a garden." }
  ];
  const byId = id => HEROES.find(h => h.id === id);

  /* flat placeholder (also the fallback without WebGL) */
  const flat = h => `<g class="h3ph" data-h3="${h.id}"><ellipse cx="110" cy="248" rx="58" ry="8" fill="#000" opacity=".25"/>
    <rect x="66" y="150" width="88" height="90" rx="40" fill="${h.shirt}"/><circle cx="110" cy="98" r="62" fill="${h.skin}"/>
    <path d="M48 96 Q50 30 110 30 Q170 30 172 96 Q150 60 110 62 Q70 60 48 96z" fill="${h.hair}"/>
    <circle cx="88" cy="102" r="10" fill="#fff"/><circle cx="132" cy="102" r="10" fill="#fff"/><circle cx="88" cy="104" r="6" fill="${h.iris}"/><circle cx="132" cy="104" r="6" fill="${h.iris}"/>
    <path d="M96 128 q14 10 28 0" stroke="#7c2d12" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  A.HERO3D = { list: HEROES, get: byId, flat, ready: false };

  /* ---------- load three.js (own file, no outside host) ---------- */
  function loadThree() { return new Promise(res => { if (window.THREE) return res(true); const s = document.createElement("script"); s.src = "three.min.js"; s.onload = () => res(!!window.THREE); s.onerror = () => res(false); document.head.appendChild(s); }); }
  const hasGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();

  let T, renderer, camera, W = 220, H = 260, DPR = Math.min(2, window.devicePixelRatio || 1);
  const scenes = {};
  const mouse = { x: 0, y: 0 };
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* ---------- building blocks ---------- */
  const M = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: 0 }, o));
  const mesh = (g, m, p = [0, 0, 0], s) => { const x = new T.Mesh(g, m); x.position.set(...p); if (s) x.scale.set(...s); return x; };
  const sph = (r, seg = 24) => new T.SphereGeometry(r, seg, Math.round(seg * .75));
  const cyl = (r1, r2, h, seg = 20) => new T.CylinderGeometry(r1, r2, h, seg);
  const cap = (r, l) => new T.CapsuleGeometry(r, l, 8, 16);
  const box = (x, y, z) => new T.BoxGeometry(x, y, z);

  function build(h) {
    const root = new T.Group(), skin = M(h.skin, { roughness: .6 }), hairM = M(h.hair, { roughness: .7, side: T.DoubleSide }), shirt = M(h.shirt), pants = M(h.pants), shoes = M(h.shoes, { roughness: .4 });
    const R = { root };
    // ground shadow
    const sh = mesh(new T.CircleGeometry(.75, 32), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .22 }), [0, .01, 0]); sh.rotation.x = -Math.PI / 2; root.add(sh);
    // legs + shoes
    [-1, 1].forEach(s => { root.add(mesh(cap(.13, .28), pants, [s * .2, .32, 0])); root.add(mesh(sph(.17), shoes, [s * .2, .1, .07], [1, .65, 1.35])); });
    // body
    const body = new T.Group(); body.position.y = .5; root.add(body); R.body = body;
    const torso = mesh(cap(.42, .38), shirt, [0, .38, 0], [1, 1, .8]); body.add(torso); R.torso = torso;
    if (h.acc === "science") { body.add(mesh(cyl(.46, .52, .7, 24), M("#ffffff", { roughness: .5, side: T.DoubleSide, transparent: true, opacity: .97 }), [0, .2, 0], [1, 1, .82])); body.add(mesh(box(.1, .5, .02), M("#93c5fd"), [0, .45, .4])); }
    if (h.acc === "coffee") body.add(mesh(box(.5, .52, .02), M("#7c2d12"), [0, .3, .35]));
    // arms (pivot at shoulder)
    const arm = s => { const g = new T.Group(); g.position.set(s * .44, .68, 0); g.add(mesh(cap(.1, .36), shirt, [0, -.26, 0])); const hand = mesh(sph(.12), skin, [0, -.55, 0]); g.add(hand); g.rotation.z = s * .22; g.userData.hand = hand; body.add(g); return g; };
    R.armL = arm(-1); R.armR = arm(1);
    // head
    const head = new T.Group(); head.position.y = 1.25; body.add(head); R.head = head;
    head.add(mesh(cyl(.13, .15, .2), skin, [0, -.6, 0]));
    head.add(mesh(sph(.66, 40), skin, [0, 0, 0], [1, .96, .95]));
    [-1, 1].forEach(s => head.add(mesh(sph(.13), skin, [s * .64, -.04, 0], [.6, 1, .9])));
    head.add(mesh(sph(.07), skin, [0, -.1, .63]));
    // eyes
    const eyes = new T.Group(); head.add(eyes); R.eyes = eyes; R.pupils = [];
    [-1, 1].forEach(s => { const e = new T.Group(); e.position.set(s * .23, .03, .56); e.add(mesh(sph(.14), M("#ffffff", { roughness: .2 }), [0, 0, 0], [1, 1.1, .55]));
      const p = new T.Group(); p.add(mesh(sph(.085), M(h.iris, { roughness: .3 }), [0, 0, .05], [1, 1.1, .5])); p.add(mesh(sph(.045), M("#0b0a1a"), [0, 0, .085], [1, 1.1, .4])); p.add(mesh(sph(.025), M("#ffffff", { emissive: "#ffffff", emissiveIntensity: .6 }), [-.03, .04, .11])); e.add(p); R.pupils.push(p); eyes.add(e); });
    // brows
    R.brows = [-1, 1].map(s => { const b = mesh(cap(.025, .16), M(h.hair === "#e5e7eb" ? "#9ca3af" : h.hair), [s * .23, .24, .6]); b.rotation.z = Math.PI / 2 + s * .12; head.add(b); return b; });
    // cheeks
    [-1, 1].forEach(s => head.add(mesh(sph(.1), M("#fb7185", { transparent: true, opacity: .4 }), [s * .38, -.15, .5], [1, .6, .3])));
    // mouth: dark inside + tongue, scaled on Y while talking
    const mouth = new T.Group(); mouth.position.set(0, -.27, .6); head.add(mouth); R.mouth = mouth;
    mouth.add(mesh(sph(.11), M("#5b1024", { roughness: .8 }), [0, 0, 0], [1, 1, .3])); mouth.add(mesh(sph(.06), M("#fb7185"), [0, -.04, .02], [1.2, .6, .3]));
    const smile = new T.Mesh(new T.TorusGeometry(.1, .022, 8, 20, Math.PI), M("#7c2d12")); smile.rotation.z = Math.PI; smile.position.set(0, -.22, .62); head.add(smile); R.smile = smile;
    // hair
    hair(h, head, hairM);
    // hobby props
    props(h, R, body, head);
    return R;
  }

  function hair(h, head, m) {
    const capG = (th = .5, r = .7) => new T.SphereGeometry(r, 36, 18, 0, Math.PI * 2, 0, Math.PI * th);
    const top = mesh(capG(.46), m, [0, .02, -.02], [1.02, 1.06, 1.04]); top.rotation.x = -.28; head.add(top);
    const fr = mesh(sph(.24), m, [.12, .5, .42], [1.6, .5, .7]); fr.rotation.z = -.3; head.add(fr);
    if (h.style === "bob" || h.style === "long") {
      const len = h.style === "long" ? .92 : .7, g = new T.SphereGeometry(.71, 36, 22, Math.PI / 2 + .95, Math.PI * 2 - 1.9, 0, Math.PI * len);
      const back = mesh(g, m, [0, .02, -.03], [1.02, h.style === "long" ? 1.22 : 1.04, 1.02]); head.add(back);
    }
    if (h.style === "curly") for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, y = .3 + (i % 3) * .12; head.add(mesh(sph(.19, 14), m, [Math.cos(a) * .55, y, Math.sin(a) * .5 - .05])); }
    if (h.style === "spiky") for (let i = 0; i < 7; i++) { const c = mesh(new T.ConeGeometry(.14, .4, 12), m, [(i - 3) * .17, .62 - Math.abs(i - 3) * .05, -.05 - Math.abs(i - 3) * .03]); c.rotation.z = -(i - 3) * .22; c.rotation.x = -.2; head.add(c); }
    if (h.style === "bun") head.add(mesh(sph(.26), m, [0, .66, -.22]));
    if (h.style === "puffs") [-1, 1].forEach(s => head.add(mesh(sph(.3, 18), m, [s * .58, .5, -.05])));
  }

  function props(h, R, body, head) {
    const hold = (g, arm = R.armR) => { arm.userData.hand.add(g); return g; };
    if (h.acc === "music") { const band = new T.Mesh(new T.TorusGeometry(.72, .05, 10, 40, Math.PI), M("#14b8a6")); band.position.y = .02; head.add(band); [-1, 1].forEach(s => { const c = mesh(cyl(.2, .2, .14), M("#f472b6"), [s * .7, -.02, 0]); c.rotation.z = Math.PI / 2; head.add(c); }); }
    if (h.acc === "web") { const g = new T.Group(); [-1, 1].forEach(s => { const r = new T.Mesh(new T.TorusGeometry(.16, .025, 8, 24), M("#111827")); r.position.set(s * .23, .03, .64); g.add(r); }); g.add(mesh(box(.14, .025, .02), M("#111827"), [0, .05, .66])); head.add(g);
      const lap = new T.Group(); lap.position.set(0, .1, .62); lap.add(mesh(box(.9, .05, .55), M("#cbd5e1", { metalness: .4, roughness: .3 }))); const scr = new T.Group(); scr.position.set(0, .02, -.27); scr.rotation.x = -.35; scr.add(mesh(box(.9, .58, .04), M("#94a3b8", { metalness: .4, roughness: .3 }), [0, .29, 0])); scr.add(mesh(box(.8, .48, .01), M("#22d3ee", { emissive: "#0ea5e9", emissiveIntensity: .8 }), [0, .29, .025])); lap.add(scr); body.add(lap); R.prop = lap; }
    if (h.acc === "art") { const b = mesh(sph(.5, 24), M("#ef4444"), [-.1, .64, -.05], [1.15, .34, 1.15]); b.rotation.z = .3; head.add(b); head.add(mesh(sph(.06), M("#ef4444"), [-.16, .82, -.05]));
      const br = new T.Group(); br.add(mesh(cyl(.03, .03, .55), M("#a16207"), [0, -.1, .1])); br.add(mesh(new T.ConeGeometry(.05, .14, 10), M("#38bdf8"), [0, -.42, .1])); br.rotation.x = Math.PI; hold(br); R.prop = br;
      const pal = mesh(cyl(.28, .28, .04, 24), M("#fde68a"), [0, -.08, .05]); pal.rotation.x = Math.PI / 2; ["#ef4444", "#3b82f6", "#22c55e", "#a855f7"].forEach((c, i) => pal.add(mesh(sph(.05), M(c), [Math.cos(i * 1.4) * .15, .03, Math.sin(i * 1.4) * .15]))); hold(pal, R.armL); }
    if (h.acc === "games") { const c = new T.Group(); const b = mesh(sph(.62, 28), M("#22c55e"), [0, .42, -.02], [1.05, .62, 1.05]); c.add(b); c.add(mesh(cyl(.34, .34, .04, 24), M("#16a34a"), [0, .52, -.62], [1, 1, .6])); c.add(mesh(sph(.06), M("#fde047"), [0, .8, 0])); c.rotation.y = Math.PI; head.add(c);
      const pad = new T.Group(); pad.position.set(0, .28, .5); pad.add(mesh(cap(.12, .36), M("#1f2937"), [0, 0, 0], [1, 1, .6])); pad.children[0].rotation.z = Math.PI / 2; pad.add(mesh(sph(.04), M("#ef4444", { emissive: "#ef4444", emissiveIntensity: .5 }), [.16, .03, .08])); pad.add(mesh(sph(.04), M("#3b82f6", { emissive: "#3b82f6", emissiveIntensity: .5 }), [.24, -.02, .08])); pad.add(mesh(box(.1, .03, .03), M("#e5e7eb"), [-.18, 0, .08])); body.add(pad); R.prop = pad; }
    if (h.acc === "coffee") { const cup = new T.Group(); cup.add(mesh(cyl(.11, .09, .2), M("#ffffff"), [0, -.08, .12])); cup.add(mesh(cyl(.1, .1, .02), M("#78350f"), [0, .02, .12])); const hnd = new T.Mesh(new T.TorusGeometry(.06, .02, 8, 16), M("#ffffff")); hnd.position.set(.12, -.08, .12); cup.add(hnd); R.steam = [0, 1, 2].map(i => { const s = mesh(sph(.05, 10), M("#ffffff", { transparent: true, opacity: .6 }), [0, .1 + i * .1, .12]); cup.add(s); return s; }); hold(cup); R.prop = cup; }
    if (h.acc === "travel") { const bp = new T.Group(); bp.add(mesh(box(.6, .62, .28), M("#0ea5e9"), [0, .38, -.42])); bp.add(mesh(box(.4, .2, .06), M("#0284c7"), [0, .25, -.58])); body.add(bp); const hat = new T.Group(); hat.add(mesh(cyl(.85, .85, .04, 32), M("#ca8a04"), [0, .52, 0])); hat.add(mesh(cyl(.46, .54, .26, 28), M("#eab308"), [0, .66, 0])); hat.add(mesh(cyl(.545, .545, .07, 28), M("#7c2d12"), [0, .57, 0])); hat.rotation.x = -.12; head.add(hat);
      const map = mesh(box(.6, .42, .015), M("#fef3c7"), [.1, -.12, .2]); map.add(mesh(box(.4, .03, .02), M("#ef4444"), [0, .05, .01])); map.add(mesh(box(.03, .3, .02), M("#3b82f6"), [-.1, 0, .01])); map.add(mesh(sph(.04), M("#ef4444"), [.12, -.08, .02])); map.rotation.set(-.2, .3, 0); hold(map, R.armL); R.prop = map; }
    if (h.acc === "sport") { const hb = new T.Mesh(new T.TorusGeometry(.66, .045, 8, 40), M("#fde047")); hb.rotation.x = Math.PI / 2 - .25; hb.position.y = .3; head.add(hb); const ball = mesh(sph(.2, 24), M("#f97316"), [.55, .2, .35]); const ln = new T.Mesh(new T.TorusGeometry(.2, .012, 6, 30), M("#1f2937")); ball.add(ln); const ln2 = ln.clone(); ln2.rotation.y = Math.PI / 2; ball.add(ln2); R.root.add(ball); R.ball = ball; }
    if (h.acc === "science") { const g = new T.Group(); [-1, 1].forEach(s => { const c = mesh(cyl(.12, .12, .08, 18), M("#38bdf8", { transparent: true, opacity: .7, metalness: .3 }), [s * .2, .4, .52]); c.rotation.x = Math.PI / 2 - .4; g.add(c); }); g.add(new T.Mesh(new T.TorusGeometry(.66, .03, 6, 36), M("#1f2937"))); g.children[2].rotation.x = Math.PI / 2 - .4; g.children[2].position.y = .38; head.add(g);
      const fl = new T.Group(); const liq = mesh(sph(.16, 20), M("#4ade80", { emissive: "#22c55e", emissiveIntensity: .7, transparent: true, opacity: .9 }), [0, -.15, .14]); fl.add(liq); fl.add(mesh(cyl(.05, .05, .16), M("#e0f2fe", { transparent: true, opacity: .6 }), [0, .0, .14])); R.bub = [0, 1, 2].map(i => { const b = mesh(sph(.035, 8), M("#bbf7d0", { emissive: "#86efac", emissiveIntensity: .6 }), [0, .05, .14]); fl.add(b); return b; }); R.liq = liq; hold(fl); R.prop = fl; }
    if (h.acc === "fashion") { const g = new T.Group(); [-1, 1].forEach(s => g.add(mesh(box(.26, .16, .04), M("#111827", { roughness: .15, metalness: .5 }), [s * .23, .04, .64]))); g.add(mesh(box(.2, .03, .03), M("#fde047", { metalness: .7, roughness: .3 }), [0, .08, .66])); head.add(g);
      const bag = new T.Group(); bag.add(mesh(box(.28, .22, .1), M("#a855f7"), [0, -.16, .05])); const hdl = new T.Mesh(new T.TorusGeometry(.09, .015, 6, 16, Math.PI), M("#fde047")); hdl.position.set(0, -.05, .05); bag.add(hdl); hold(bag, R.armL); R.prop = bag;
      const scarf = new T.Mesh(new T.TorusGeometry(.2, .07, 10, 24), M("#fde047")); scarf.rotation.x = Math.PI / 2; scarf.position.y = .7; body.add(scarf); }
    if (h.acc === "nature") { R.leaves = [-1, 1].map(s => { const g = new T.Group(); g.position.set(s * .08, .62, 0); const l = mesh(sph(.16, 14), M("#4ade80"), [s * .14, .08, 0], [1.4, .45, .8]); l.rotation.z = s * .5; g.add(l); g.add(mesh(cyl(.02, .02, .14, 6), M("#15803d"), [0, 0, 0])); head.add(g); return g; });
      const fl = new T.Group(); fl.add(mesh(cyl(.02, .02, .4, 6), M("#15803d"), [0, .05, .14])); const center = mesh(sph(.06, 12), M("#facc15"), [0, .26, .14]); fl.add(center); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; fl.add(mesh(sph(.06, 10), M("#f472b6"), [Math.cos(a) * .1, .26 + Math.sin(a) * .1, .13], [1, 1, .5])); } hold(fl); R.prop = fl; R.flower = fl; }
  }

  /* ---------- animation ---------- */
  function pose(R, h, t, st) {
    const s = Math.sin, talk = st.talk;
    R.body.scale.y = 1 + s(t * 2.2) * .012; R.root.position.y = 0;
    // head follows the pointer a little
    st.hy = (st.hy || 0) + (mouse.x * .45 - (st.hy || 0)) * .08; st.hx = (st.hx || 0) + (mouse.y * .22 - (st.hx || 0)) * .08; R.head.rotation.set(st.hx, st.hy, s(t * 1.3) * .03); R.body.rotation.y = 0;
    R.pupils.forEach(p => { p.position.x = mouse.x * .035; p.position.y = -mouse.y * .03; });
    // blink
    if (t > st.nextBlink) { st.blinkT = t; st.nextBlink = t + 2.5 + Math.random() * 3; }
    const b = t - st.blinkT; R.eyes.scale.y = b < .14 ? Math.max(.08, Math.abs(b - .07) / .07) : 1;
    // mouth
    if (talk) { if (t > st.mNext) { st.mTarget = .25 + Math.random() * .9; st.mNext = t + .07 + Math.random() * .06; } } else st.mTarget = 0;
    st.mouth += (st.mTarget - st.mouth) * .35; R.mouth.scale.set(1, Math.max(.05, st.mouth), 1); R.mouth.visible = st.mouth > .06; R.smile.visible = !R.mouth.visible;
    R.brows.forEach((br, i) => br.position.y = .24 + (talk ? Math.abs(s(t * 7)) * .03 : 0));
    // default arms
    R.armL.rotation.set(0, 0, -.22 - s(t * 1.6) * .04); R.armR.rotation.set(0, 0, .22 + s(t * 1.6) * .04);
    switch (h.acc) {
      case "music": R.head.rotation.x += s(t * 7) * .06; R.root.position.y = Math.abs(s(t * 3.5)) * .04; R.armR.rotation.set(-.3, 0, .5 + s(t * 3.5) * .15); break;
      case "web": R.armL.rotation.set(-1.15, 0, .15); R.armR.rotation.set(-1.15 + s(t * 18) * .06, 0, -.15); R.head.rotation.x = .18 + s(t * .7) * .04; break;
      case "art": R.armR.rotation.set(-1.4 + s(t * 2.2) * .35, s(t * 1.1) * .3, .3 + Math.cos(t * 2.2) * .3); R.armL.rotation.set(-.7, 0, -.2); break;
      case "games": R.armL.rotation.set(-1.05, 0, .35 + s(t * 11) * .03); R.armR.rotation.set(-1.05, 0, -.35 + Math.cos(t * 13) * .03); R.prop.rotation.z = s(t * 2) * .12; R.head.rotation.z = s(t * 2) * .08; break;
      case "coffee": { const c = (t % 6) / 6, up = c > .55 && c < .85 ? s((c - .55) / .3 * Math.PI) : 0; R.armR.rotation.set(-.4 - up * 1.6, 0, .25 + up * -.55); R.head.rotation.x += up * -.15; R.steam.forEach((p, i) => { const k = (t * .6 + i / 3) % 1; p.position.y = .1 + k * .35; p.material.opacity = .6 * (1 - k); p.position.x = s(t * 3 + i) * .03; }); break; }
      case "travel": R.head.rotation.y = s(t * .6) * .5 + mouse.x * .15; R.armL.rotation.set(-1, .3, -.1); break;
      case "sport": { const k = Math.abs(s(t * 4.5)); R.ball.position.set(.62, .18 + k * .55, .35); R.ball.rotation.x = t * 3; R.armR.rotation.set(-.3, 0, .55 - k * .3); R.root.position.y = k * .03; break; }
      case "science": R.armR.rotation.set(-.9 + s(t * 1.5) * .15, 0, .1); R.liq.material.emissiveIntensity = .5 + Math.abs(s(t * 3)) * .6; R.bub.forEach((p, i) => { const k = (t * .8 + i / 3) % 1; p.position.y = .05 + k * .5; p.position.x = s(t * 4 + i * 2) * .04; p.scale.setScalar(1 - k * .5); }); break;
      case "fashion": R.armL.rotation.set(0, 0, -.45); R.armR.rotation.set(.2, 0, 1.2 + s(t * 1.2) * .05); R.head.rotation.z = .12 + s(t * 1.2) * .05; R.body.rotation.y = s(t * .5) * .25; break;
      case "nature": R.leaves.forEach((l, i) => l.rotation.z = s(t * 2 + i) * .25); R.armR.rotation.set(-.8, 0, .2); R.flower.scale.setScalar(.85 + Math.abs(s(t * .8)) * .2); break;
    }
    if (st.wave && t - st.wave < 2.2) { const k = t - st.wave; R.armL.rotation.set(0, 0, -2.6 + s(k * 12) * .35); }
  }

  /* ---------- one renderer, many canvases ---------- */
  const inst = new Map(); // svg -> { cv, ctx, id, st, photo }
  /* photo heroes: heroes/<id>-0..3.webp (falls back to .jpg) (0 normal, 1 blink, 2 "a", 3 "o"), made with ChatGPT on Lana's Mac */
  const photoOK = {};
  const probe = id => photoOK[id] || (photoOK[id] = new Promise(res => { const t = ext => { const i = new Image(); i.onload = () => res(ext); i.onerror = () => ext === "webp" ? t("jpg") : res(false); i.src = `heroes/${id}-0.${ext}`; }; t("webp"); }));
  // in «Сцени» heroes stand in the place itself: transparent cut-out frames heroes-cut/<id>-0..3.webp (all 4 must exist)
  const cutOK = {};
  const probeCut = id => cutOK[id] || (cutOK[id] = Promise.all([0, 1, 2, 3].map(k => new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = `heroes-cut/${id}-${k}.webp`; }))).then(a => a.every(Boolean)));
  function attachPhoto(svg, id, h, ext, dir) {
    const host = svg.parentElement; if (!host) return;
    const el = document.createElement("div"); el.className = "h3photo"; el.setAttribute("aria-hidden", "true"); el.style.setProperty("--hc", h.shirt);
    if (dir) el.classList.add("cut");
    el.innerHTML = `<div class="hp-in">${[0, 1, 2, 3].map(k => `<img ${k ? "data-src" : "src"}="${dir || "heroes"}/${id}-${k}.${ext || "jpg"}" alt="" decoding="async" loading="lazy" draggable="false"${k ? "" : ' class="on"'}>`).join("")}</div>`;
    // frame 0 first (fades in when ready, no stale picture), the blink/mouth frames only after it
    // blink/mouth frames load only when this hero really starts moving (on screen, hovered or chosen)
    const f0 = el.querySelector("img"), ready = () => el.classList.add("ready");
    el._more = () => { el._more = null; el.querySelectorAll("img[data-src]").forEach(i => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); };
    if (f0.complete && f0.naturalWidth) ready(); else { f0.onload = ready; f0.onerror = ready; }
    host.appendChild(el); if (getComputedStyle(host).position === "static") host.style.position = "relative";
    svg.classList.add("h3on");
    inst.set(svg, { cv: el, id, photo: true, imgs: [...el.querySelectorAll("img")], inner: el.firstChild, vid: dir ? { st: 0 } : null, st: { nextBlink: 1, blinkT: -1, mouth: 0, mTarget: 0, mNext: 0, wave: performance.now() / 1000, f: 0 } });
  }
  /* «жива людина + фраза»: in scenes a talking hero plays its transparent talk clip live-cut/<id>-talk (Safari: HEVC alpha mp4, others: VP9 alpha webm).
     Loaded only on the hero's first line; until it is ready (or if it does not exist) the 4 photo frames move the mouth as before. */
  const SAFARI = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  const vidMiss = {};
  const poseMiss = {};
  function posePic(o, pose, open) {
    const key = o.id + "-" + pose;
    if (!pose || poseMiss[key]) { if (o.pz) { o.cv.classList.remove("posed"); o.pz.forEach(i => i.classList.remove("on")); } return false; }
    if (!o.pz || o.pzKey !== key) {
      if (o.pz) o.pz.forEach(i => i.remove());
      o.pzKey = key; o.pz = [0, 1].map(k => { const i = new Image(); i.className = "hp-pose"; i.alt = ""; i.draggable = false; i.onerror = () => { poseMiss[key] = 1; }; i.src = `actions/${key}-${k}.webp`; o.inner.appendChild(i); return i; });
    }
    if (!o.pz.every(i => i.complete && i.naturalWidth)) return false;
    o.cv.classList.add("posed"); o.pz[0].classList.toggle("on", !open); o.pz[1].classList.toggle("on", !!open);
    return true;
  }
  function talkVid(o, on) {
    const v = o.vid; if (!v || vidMiss[o.id]) return false;
    if (on && !v.el) {
      const el = document.createElement("video"); el.className = "hp-vid"; el.muted = true; el.loop = true; el.playsInline = true; el.setAttribute("playsinline", ""); el.preload = "auto"; el.setAttribute("aria-hidden", "true");
      el.src = SAFARI ? `live-cut/${o.id}-talk-hevc.mp4` : `live-cut/${o.id}-talk.webm`;
      el.onerror = () => { vidMiss[o.id] = 1; el.remove(); v.el = null; o.cv.classList.remove("vid"); };
      el.oncanplay = () => { v.st = 1; };
      o.inner.appendChild(el); v.el = el;
    }
    const el = v.el; if (!el) return false;
    if (on && v.st) { if (el.paused) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } o.cv.classList.add("vid"); return true; }
    if (!on && !el.paused) el.pause();
    o.cv.classList.remove("vid"); return false;
  }
  function attach(svg) {
    const ph = svg.querySelector(".h3ph"), id = ph && ph.dataset.h3, h = byId(id); if (!h) return;
    const host = svg.parentElement; if (!host) return;
    inst.set(svg, { pending: true, cv: { remove() {} } }); svg.classList.add("h3wait");
    const inScene = !!svg.closest(".sc-stage");
    (inScene ? probeCut(id) : Promise.resolve(false)).then(cut => cut ? "cut" : probe(id)).then(ok => { if (!document.body.contains(svg)) { inst.delete(svg); return; } inst.delete(svg); svg.classList.remove("h3wait"); if (ok === "cut") attachPhoto(svg, id, h, "webp", "heroes-cut"); else if (ok) attachPhoto(svg, id, h, ok); else need3d().then(g => { if (g && document.body.contains(svg)) attach3d(svg, id, h); }); });
  }
  function attach3d(svg, id, h) {
    const host = svg.parentElement; if (!host) return;
    svg.classList.add("h3gl");
    const cv = document.createElement("canvas"); cv.className = "h3cv"; cv.setAttribute("aria-hidden", "true"); host.appendChild(cv);
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    svg.classList.add("h3on");
    inst.set(svg, { cv, ctx: cv.getContext("2d"), id, st: { nextBlink: 1, blinkT: -1, mouth: 0, mTarget: 0, mNext: 0, wave: performance.now() / 1000 } });
  }
  function scan() { document.querySelectorAll("svg.robot .h3ph").forEach(ph => { const svg = ph.closest("svg.robot"); if (!inst.has(svg)) attach(svg); }); }
  function sceneOf(id) {
    if (scenes[id]) return scenes[id];
    const sc = new T.Scene(); sc.add(new T.HemisphereLight(0xffffff, 0xc4b5fd, .95)); const d = new T.DirectionalLight(0xffffff, .95); d.position.set(2.5, 4, 6); sc.add(d); const r = new T.DirectionalLight(0xffd1f5, .6); r.position.set(-4, 3, -3); sc.add(r);
    const R = build(byId(id)); sc.add(R.root); return scenes[id] = { sc, R };
  }
  function photoPose(o, t, svg) {
    if (o.cv._more) o.cv._more();
    const st = o.st; st.talk = !!svg.closest(".talking") || (svg.closest("#cbBig") && t - st.wave < 2.5);
    if (t > st.nextBlink) { st.blinkT = t; st.nextBlink = t + 2.6 + Math.random() * 3.2; }
    let f = 0;
    if (st.talk) { if (t > st.mNext) { st.f = [2, 3, 2, 0, 3, 2][Math.floor(Math.random() * 6)]; st.mNext = t + .09 + Math.random() * .08; } f = st.f; }
    if (t - st.blinkT < .13) f = 1;
    // action pose in a scene (data-pose="phone"|"wave" on the actor): the drawn pose replaces frames and clip, mouth = pose frame 0/1
    const pz = o.vid ? (svg.closest("[data-pose]") || {}).dataset : null, pose = pz && pz.pose;
    if (o.vid && posePic(o, pose, st.talk && t % .3 < .15)) { talkVid(o, false); return; }
    if (o.vid && talkVid(o, st.talk)) f = 0;
    if (f !== st.shown) { o.imgs.forEach((im, k) => im.classList.toggle("on", k === f)); st.shown = f; }
    // in a scene the hero looks at its partner (data-look on a parent), elsewhere it follows the pointer
    const lk = svg.closest("[data-look]"), tx = lk ? (+lk.dataset.look || 0) * 2.2 : mouse.x, ty = lk ? .05 : mouse.y;
    st.hy = (st.hy || 0) + (tx - (st.hy || 0)) * .06; st.hx = (st.hx || 0) + (ty - (st.hx || 0)) * .06;
    const br = Math.sin(t * 2.1), sway = Math.sin(t * .9);
    o.inner.style.transform = `perspective(600px) rotateY(${st.hy * 6}deg) rotateX(${-st.hx * 4}deg) translateY(${br * -1.2}px) scale(${1.02 + br * .006}) rotate(${sway * .6 + (st.talk ? Math.sin(t * 5) * .5 : 0)}deg)`;
  }
  let last = 0, fps = 30;
  // weak laptops/phones: fewer frames (Lana 12-16: picker lagged on a busy laptop)
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  try { if (localStorage.getItem("lana-q") === "low" || weak) fps = 15; } catch (e) {}
  // in the character picker only the card under the pointer (and the chosen one) moves; the rest rest on frame 0
  let hoverCard = null;
  document.addEventListener("pointerover", e => { hoverCard = e.target.closest ? e.target.closest(".m-card") : null; }, { passive: true });
  const still = svg => { const c = svg.closest(".m-card"); return c && c !== hoverCard && !c.classList.contains("on"); };
  function rest(o) { if (!o.photo || o.st.rest) return; o.st.rest = true; if (o.vid) talkVid(o, false); o.imgs.forEach((im, k) => im.classList.toggle("on", k === 0)); o.st.shown = 0; o.inner.style.transform = ""; }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || window.appPaused || now - last < 1000 / fps) return; last = now; const t = now / 1000;
    if (!inst.size) return;
    // 1) read every rectangle first, 2) then write: no forced re-layout per hero
    const todo = [];
    for (const [svg, o] of inst) {
      if (o.pending) continue;
      if (!svg.isConnected) { o.cv.remove(); inst.delete(svg); continue; }
      const r = svg.getBoundingClientRect(); if (!r.width || r.bottom < -40 || r.top > innerHeight + 40 || r.right < 0 || r.left > innerWidth) continue;
      if (svg.closest(".m-off")) continue;
      if (o.photo && still(svg)) { const pr = o.st.rest ? null : svg.parentElement.getBoundingClientRect(); todo.push([svg, o, r, pr, true]); continue; }
      todo.push([svg, o, r, svg.parentElement.getBoundingClientRect(), false]);
    }
    for (const [svg, o, r, pr, isStill] of todo) {
      if (pr) { const key = `${r.left - pr.left}|${r.top - pr.top}|${r.width}|${r.height}`;
        if (o.key !== key) { o.key = key; Object.assign(o.cv.style, { left: (r.left - pr.left) + "px", top: (r.top - pr.top) + "px", width: r.width + "px", height: r.height + "px" }); } }
      if (o.photo) { if (isStill) { rest(o); continue; } o.st.rest = false; photoPose(o, t, svg); continue; }
      const cw = Math.round(r.width * DPR), ch = Math.round(r.height * DPR);
      if (o.cv.width !== cw || o.cv.height !== ch) { o.cv.width = cw; o.cv.height = ch; }
      const S = sceneOf(o.id); o.st.talk = !!svg.closest(".talking") || (svg.closest("#cbBig") && t - o.st.wave < 2.5);
      pose(S.R, byId(o.id), t, o.st);
      renderer.render(S.sc, camera);
      o.ctx.clearRect(0, 0, cw, ch); o.ctx.drawImage(renderer.domElement, 0, 0, cw, ch);
    }
  }

  /* three.min.js (600 KB) loads only when a hero has no photo frames (Lailish perf, 12-13) */
  let threeP = null;
  function need3d() { return threeP || (threeP = (async () => {
    const gl = hasGL && (await loadThree());
    if (gl) { T = window.THREE; try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); } catch (e) { T = null; } }
    if (T) {
    renderer.setPixelRatio(DPR); renderer.setSize(W, H, false); renderer.setClearColor(0x000000, 0);
    camera = new T.PerspectiveCamera(28, W / H, .1, 50); camera.position.set(0, 1.55, 6.1); camera.lookAt(0, 1.3, 0); }
    return !!T; })()); }
  async function start() {
    A.HERO3D.ready = true; scan();
    let q = 0; new MutationObserver(() => { if (q) return; q = requestAnimationFrame(() => { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
    requestAnimationFrame(frame);
  }
  A.HERO3D.wave = () => { for (const o of inst.values()) o.st.wave = performance.now() / 1000; };

  const css = document.createElement("style"); css.textContent = `
  .h3cv { position: absolute; pointer-events: none; z-index: 1; }
  .h3photo { position: absolute; pointer-events: none; z-index: 1; display: grid; place-items: center; }
  .h3photo .hp-in { position: relative; width: 92%; aspect-ratio: 1; border-radius: 26%; overflow: hidden; border: 3px solid rgba(255,255,255,.75); box-shadow: 0 10px 26px rgba(0,0,0,.35), 0 0 0 4px color-mix(in srgb, var(--hc) 55%, transparent), 0 0 26px color-mix(in srgb, var(--hc) 45%, transparent); background: var(--hc); transform-origin: 50% 70%; will-change: transform; }
  .h3photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; opacity: 0; }
  .h3photo img.on { opacity: 1; }
  .h3photo .hp-vid { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: 50% 30%; opacity: 0; transition: opacity .15s; pointer-events: none; }
  .h3photo.vid .hp-vid { opacity: 1; }
  .h3photo .hp-pose { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; object-position: 50% 30%; opacity: 0; pointer-events: none; }
  .h3photo.posed .hp-pose.on { opacity: 1; } .h3photo.posed img:not(.hp-pose), .h3photo.posed .hp-vid { opacity: 0 !important; } .h3photo.vid img { opacity: 0 !important; transition: opacity .15s; }
  .h3photo .hp-in { background: radial-gradient(circle at 50% 38%, color-mix(in srgb, var(--hc) 45%, #fff), var(--hc)); }
  .h3photo:not(.ready) img { visibility: hidden; }
  .h3photo:not(.ready)::after { opacity: 0; }
  svg.robot.h3wait > * { opacity: 0; }
  .h3photo::after { content: ""; position: absolute; right: 9%; bottom: 9%; width: 13%; aspect-ratio: 1; border-radius: 50%; background: #34d058; border: 2px solid #fff; box-shadow: 0 0 8px rgba(52,208,88,.8); z-index: 2; }
  svg.robot.h3on > * { opacity: 0; }
  svg.robot.h3on { filter: none !important; }
  @media (prefers-reduced-motion: reduce) { .h3cv { display: none; } svg.robot.h3on.h3gl > * { opacity: 1; } }`;
  document.head.appendChild(css);
  start();
})();
