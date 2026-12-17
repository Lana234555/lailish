/* award3d.js — Lailish award models (Lana 12-17: awards must be a real "wow").
   One universal 3D model: a faceted crystal in the shape of the logo diamond,
   a glowing emblem floating inside, a neon pedestal with a light beam,
   orbit rings and small diamonds for higher tiers, rising sparkles.
   Tiers = materials: 0 glass, 1 turquoise, 2 amethyst, 3 gold, 4 prism.
   AWARD3D.mount(canvas, {emblem, tier}) → {set(opts), unlock(), dispose()}.
   Needs THREE (r149). */
(() => {
  const T = window.THREE;
  /* colours in this file are sRGB hex: three must convert them, otherwise everything looks washed out.
     Only switched on inside our own calls, so other three.js users in the app (hero3d) are untouched. */
  const CMx = (fn) => function () { const cm = T.ColorManagement, has = cm && "legacyMode" in cm, p = has && cm.legacyMode; if (has) cm.legacyMode = false; try { return fn.apply(this, arguments); } finally { if (has) cm.legacyMode = p; } };
  const TIERS = [
    { n: "Скло", gem: 0xe8eeff, glow: 0x9fb4e8, emb: 0xffffff, ring: 0xc7d2fe, att: 0xaab8d8 },
    { n: "Бірюза", gem: 0x5eead4, glow: 0x14b8a6, emb: 0xccfff6, ring: 0x5eead4, att: 0x0d9488 },
    { n: "Аметист", gem: 0xb79bff, glow: 0x8b5cf6, emb: 0xf3e8ff, ring: 0xa78bfa, att: 0x6d28d9 },
    { n: "Золото", gem: 0xffd24a, glow: 0xf59e0b, emb: 0xfff3c4, ring: 0xfcd34d, att: 0xd97706 },
    { n: "Призма", gem: 0xffffff, glow: 0x9b8cff, emb: 0xffffff, ring: 0x7dd3fc, att: 0xffffff, prism: true }
  ];
  /* emblem outlines, roughly 1 unit tall, centred */
  const SH = {
    fire: () => { const s = new T.Shape(); s.moveTo(0, .55); s.bezierCurveTo(.08, .3, .42, .16, .42, -.12); s.bezierCurveTo(.42, -.38, .23, -.55, 0, -.55); s.bezierCurveTo(-.23, -.55, -.42, -.38, -.42, -.12); s.bezierCurveTo(-.42, .06, -.33, .17, -.22, .26); s.bezierCurveTo(-.22, .12, -.14, .02, -.05, 0); s.bezierCurveTo(-.1, .2, -.06, .4, 0, .55); return [s]; },
    brain: () => { const L = (sx) => { const s = new T.Shape(); s.moveTo(sx * .04, .42); s.bezierCurveTo(sx * .3, .5, sx * .5, .3, sx * .46, .1); s.bezierCurveTo(sx * .56, -.05, sx * .5, -.3, sx * .3, -.36); s.bezierCurveTo(sx * .22, -.5, sx * .08, -.52, sx * .04, -.45); s.lineTo(sx * .04, .42); return s; }; return [L(1), L(-1)]; },
    case: () => { const r = new T.Shape(); r.absarc(-.1, .1, .36, 0, Math.PI * 2); const h = new T.Path(); h.absarc(-.1, .1, .22, 0, Math.PI * 2, true); r.holes.push(h); const k = new T.Shape(); k.moveTo(.13, -.07); k.lineTo(.5, -.44); k.lineTo(.4, -.54); k.lineTo(.03, -.17); return [r, k]; },
    star: () => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .22 : .52; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return [s]; }
  };
  /* each emblem glows in its own colours (Lana 12-17): [top, bottom] */
  const ECOL = { fire: [0xffb000, 0xff1500], brain: [0xff7ad1, 0xff1f8e], case: [0x5ef2ff, 0x1f5fff], star: [0xfff3a0, 0xffa31a] };
  const glowTex = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(.25, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); t = new T.CanvasTexture(c); return t; }; })();
  const sparkTex = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"); g.translate(32, 32); g.fillStyle = "#fff"; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 5 : 30; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); const r2 = g.createRadialGradient(0, 0, 0, 0, 0, 14); r2.addColorStop(0, "rgba(255,255,255,1)"); r2.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r2; g.fillRect(-32, -32, 64, 64); t = new T.CanvasTexture(c); return t; }; })();

  function envMap(renderer) {
    const s = new T.Scene(); s.background = new T.Color(0x0b0a1a);
    const box = (c, x, y, z, w, h, i) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    box(0xffffff, 0, 6, 2, 8, 3, 3); box(0xa78bfa, -6, 1, 2, 3, 7, 4); box(0x5eead4, 6, 0, 1, 3, 7, 4); box(0x7dd3fc, 0, -2, 6, 6, 2, 3); box(0xf472b6, 3, 3, -6, 4, 4, 3); box(0xfbbf24, -4, -3, -5, 3, 3, 2.5);
    const pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(s, .02); pm.dispose(); return rt.texture;
  }

  const mount = CMx(function (canvas, opts) {
    opts = opts || {}; const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.badge });
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1;
    const S = new T.Scene(); S.environment = envMap(R);
    const cam = new T.PerspectiveCamera(32, 1, .1, 100); cam.position.set(0, .35, 7.2); cam.lookAt(0, .15, 0);
    S.add(new T.AmbientLight(0xffffff, .35));
    const key = new T.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 4); S.add(key);
    const rim = new T.PointLight(0x7dd3fc, 6, 12); rim.position.set(-3, 1, -2); S.add(rim);
    const under = new T.PointLight(0xffffff, 2, 5); under.position.set(0, -1.1, 1); S.add(under);

    const root = new T.Group(); S.add(root);
    const float = new T.Group(); root.add(float);

    /* gem: logo diamond in 3D = faceted bipyramid, 8 sides, crown + pavilion */
    const gemGeo = (() => {
      const n = 8, pts = [], idx = [];
      pts.push(0, 1.45, 0);                                    // top
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / 8; pts.push(Math.cos(a) * .62, .62, Math.sin(a) * .62); }   // table ring
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pts.push(Math.cos(a) * 1.08, 0, Math.sin(a) * 1.08); }                  // girdle
      pts.push(0, -1.45, 0);                                   // bottom
      const top = 0, t0 = 1, g0 = 1 + n, bot = 1 + 2 * n;
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(top, t0 + j, t0 + i); idx.push(t0 + i, t0 + j, g0 + j); idx.push(t0 + i, g0 + j, g0 + i); idx.push(g0 + i, g0 + j, bot); }
      let g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pts, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); return g;
    })();
    /* glass without transmission (works on every phone GPU): back faces tinted, emblem, then glossy front faces */
    const backMat = new T.MeshPhysicalMaterial({ color: 0xffffff, emissive: 0x000000, metalness: .3, roughness: .12, envMapIntensity: .7, flatShading: true, transparent: true, opacity: .82, side: T.BackSide, depthWrite: false });
    const gemMat = new T.MeshPhysicalMaterial({ color: 0xffffff, metalness: .9, roughness: .06, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.4, specularIntensity: 1, flatShading: true, transparent: true, opacity: .42, iridescence: 0, iridescenceIOR: 1.8, side: T.FrontSide, depthWrite: false });
    const gem = new T.Mesh(gemGeo, gemMat); gem.renderOrder = 3; float.add(gem);
    const gemB = new T.Mesh(gemGeo, backMat); gemB.renderOrder = 1; gem.add(gemB);
    const edge = new T.LineSegments(new T.EdgesGeometry(gemGeo, 1), new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, blending: T.AdditiveBlending })); gem.add(edge);

    /* emblem inside */
    const embMat = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, transparent: true, opacity: .97, depthTest: false });
    const inLight = new T.PointLight(0xffffff, 5, 4); float.add(inLight);
    const embGlow = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false, depthTest: false })); embGlow.scale.set(2, 2, 1); embGlow.material.opacity = .6; embGlow.renderOrder = 3; float.add(embGlow);
    let ek = 'star';
    let emb = null;
    const setEmblem = (k) => {
      if (model) { float.remove(model); model = null; }
      if (MODELS[k]) { model = modelCache[k] || (modelCache[k] = MODELS[k]()); float.add(model); gem.visible = false; halo.material.opacity = .35; key.intensity = 1.2; under.intensity = .8; if (emb) emb.visible = false; embGlow.visible = false; inLight.visible = false; core.visible = false; return; }
      gem.visible = true; halo.material.opacity = .6; key.intensity = 2.2; under.intensity = 2; embGlow.visible = true; inLight.visible = true; core.visible = true;
      if (emb) { float.remove(emb); emb.geometry.dispose(); }
      const g = new T.ExtrudeGeometry((SH[k] || SH.star)(), { depth: .16, bevelEnabled: true, bevelThickness: .05, bevelSize: .04, bevelSegments: 3, curveSegments: 18 }); g.center();
      ek = SH[k] ? k : 'star'; const [ca, cb] = ECOL[ek].map(c => new T.Color(c)); g.computeBoundingBox(); const bb = g.boundingBox, P = g.attributes.position, C = [];
      for (let i = 0; i < P.count; i++) { const f = (P.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1), c = cb.clone().lerp(ca, f); const lit = P.getZ(i) > bb.max.z - .02 ? 1.05 : .7; C.push(c.r * lit, c.g * lit, c.b * lit); }
      g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
      const mid = new T.Color(ECOL[ek][1]).lerp(new T.Color(ECOL[ek][0]), .35); inLight.color.copy(mid); embGlow.material.color.copy(mid); core.material.color.copy(mid);
      emb = new T.Mesh(g, embMat); emb.renderOrder = 4; emb.scale.setScalar(.9); emb.position.y = .05; float.add(emb);
    };


    /* ---- own models per award (Lana 12-17: every award must look different) ---- */
    const MODELS = {};
    const canvasTex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return t; };
    MODELS.brain = () => {
      const G = new T.Group();
      const shell = new T.MeshPhysicalMaterial({ color: 0xff9ad5, metalness: .2, roughness: .03, clearcoat: 1, envMapIntensity: 1.6, transparent: true, opacity: .13, depthWrite: false, iridescence: .4, iridescenceIOR: 1.5 });
      const shellB = new T.MeshStandardMaterial({ color: 0x3b0a2a, emissive: 0xff2d95, emissiveIntensity: .18, transparent: true, opacity: .55, side: T.BackSide, depthWrite: false });
      const sph = new T.SphereGeometry(1.12, 64, 40);
      const s1 = new T.Mesh(sph, shellB); s1.renderOrder = 1; const s2 = new T.Mesh(sph, shell); s2.renderOrder = 5; G.add(s1, s2);
      const brainMat = new T.MeshStandardMaterial({ color: 0xf0157a, emissive: 0x8a0a48, emissiveIntensity: .35, roughness: .38, metalness: 0, envMapIntensity: .35 });
      const half = (sx) => { const g = new T.IcosahedronGeometry(.5, 6), P = g.attributes.position, v = new T.Vector3();
        for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const n = v.clone().normalize(); const w = Math.sin(n.x * 14 + n.y * 9 + Math.sin(n.z * 8) * 2) * Math.sin(n.y * 16 - n.z * 11 + Math.sin(n.x * 9) * 2); v.multiplyScalar(1 + .11 * w); if (n.x * sx < 0) v.x *= .55; P.setXYZ(i, v.x, v.y, v.z); }
        g.computeVertexNormals(); const m = new T.Mesh(g, brainMat); m.scale.set(.82, .78, 1.12); m.position.x = sx * .23; m.renderOrder = 2; return m; };
      const brain = new T.Group(); brain.add(half(1), half(-1)); brain.rotation.x = -.15; G.add(brain);
            const glow = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xff3fa4, transparent: true, opacity: .7, blending: T.AdditiveBlending, depthWrite: false })); glow.scale.set(2.2, 2.2, 1); glow.renderOrder = 3; G.add(glow);
      const light = new T.PointLight(0xff3fa4, 3, 4); light.position.set(.6, .8, 1.2); G.add(light);
      /* memory chips: words orbiting the orb */
      const W = ["hello", "memory", "friend", "I got it", "remember", "no way"], chips = new T.Group(); G.add(chips);
      W.forEach((w, i) => { const tex = canvasTex(256, 96, (g, cw, ch) => { g.fillStyle = "rgba(40,8,30,.75)"; g.strokeStyle = "#ff9ad5"; g.lineWidth = 5; const r = 30; g.beginPath(); g.roundRect ? g.roundRect(4, 4, cw - 8, ch - 8, r) : g.rect(4, 4, cw - 8, ch - 8); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = "700 40px Manrope, system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(w, cw / 2, ch / 2 + 2); });
        const m = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); m.scale.set(.62, .23, 1); m.userData.k = i; chips.add(m); });
      G.userData.tick = (t) => { const p = 1 + Math.sin(t * 2.2) * .03; brain.scale.setScalar(p); brainMat.emissiveIntensity = .3 + Math.sin(t * 2.2) * .15; glow.material.opacity = .25 + Math.sin(t * 2.2) * .1;
        chips.children.forEach((m, i) => { const a = t * .55 + i / W.length * Math.PI * 2; m.position.set(Math.cos(a) * 1.28, Math.sin(a * 2 + i) * .5, Math.sin(a) * 1.28); m.material.opacity = .55 + .45 * Math.max(0, Math.sin(a)); m.renderOrder = Math.sin(a) > 0 ? 6 : 0; }); };
      G.userData.spinSelf = true; return G;
    };
    MODELS.case = () => {
      const G = new T.Group(); const lensG = new T.Group(); G.add(lensG); lensG.rotation.z = .35;
      const metal = new T.MeshStandardMaterial({ color: 0xd8ecff, metalness: 1, roughness: .18, envMapIntensity: 1.8 });
      const rim = new T.Mesh(new T.TorusGeometry(.8, .1, 28, 120), metal); lensG.add(rim);
      const rimGlow = new T.Mesh(new T.TorusGeometry(.8, .025, 8, 120), new T.MeshBasicMaterial({ color: 0x5ef2ff, toneMapped: false })); rimGlow.position.z = .09; lensG.add(rimGlow);
      const lens = new T.Mesh(new T.CylinderGeometry(.74, .74, .07, 72), new T.MeshPhysicalMaterial({ color: 0xbfe9ff, metalness: .1, roughness: .02, clearcoat: 1, envMapIntensity: 2.4, transparent: true, opacity: .28, iridescence: .7, depthWrite: false })); lens.rotation.x = Math.PI / 2; lens.renderOrder = 5; lensG.add(lens);
      const print = canvasTex(256, 256, (g) => { g.translate(128, 134); g.lineCap = "round"; for (let i = 0; i < 9; i++) { const rx = 18 + i * 11, ry = 24 + i * 12.5; g.strokeStyle = `hsl(${190 + i * 5} 100% ${72 - i * 3}%)`; g.lineWidth = 5; g.shadowColor = "#3ee6ff"; g.shadowBlur = 12; const gap = (i * 1.7) % 6.28; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, gap + .4, gap + Math.PI * 1.55); g.stroke(); } });
      const pm = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), new T.MeshBasicMaterial({ map: print, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); pm.position.z = -.02; pm.renderOrder = 4; lensG.add(pm);
      const handle = new T.Group(); handle.position.set(0, -.88, 0); lensG.add(handle);
      const neck = new T.Mesh(new T.CylinderGeometry(.07, .09, .22, 20), metal); neck.position.y = -.05; handle.add(neck);
      const grip = new T.Mesh(new T.CylinderGeometry(.13, .11, .9, 32), new T.MeshStandardMaterial({ color: 0x16224a, metalness: .4, roughness: .35, envMapIntensity: 1.2 })); grip.position.y = -.58; handle.add(grip);
      for (let i = 0; i < 3; i++) { const b = new T.Mesh(new T.TorusGeometry(.125, .02, 8, 40), new T.MeshBasicMaterial({ color: 0x5ef2ff, toneMapped: false })); b.rotation.x = Math.PI / 2; b.position.y = -.3 - i * .22; handle.add(b); }
      const cap = new T.Mesh(new T.SphereGeometry(.12, 24, 16), metal); cap.position.y = -1.03; handle.add(cap);
      const glow = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0x2fb8ff, transparent: true, opacity: .6, blending: T.AdditiveBlending, depthWrite: false })); glow.scale.set(1.8, 1.8, 1); glow.material.opacity = .22; glow.position.z = -.3; lensG.add(glow);
      const light = new T.PointLight(0x4fd8ff, 2.5, 4); light.position.set(.8, .8, 1); G.add(light);
      G.position.y = .25; G.scale.setScalar(1.05);
      G.userData.tick = (t) => { pm.material.opacity = .7 + Math.sin(t * 3) * .2; lensG.position.x = Math.sin(t * .8) * .06; pm.rotation.z = Math.sin(t * .5) * .15; };
      return G;
    };
    /* helpers for the other awards */
    const std = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .35, metalness: .2, envMapIntensity: .3 }, o || {}));
    const neon = (c) => new T.MeshBasicMaterial({ color: c, toneMapped: false });
    const addGlow = (G, c, s, z) => { const g = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: c, transparent: true, opacity: .35, blending: T.AdditiveBlending, depthWrite: false })); g.scale.set(s, s, 1); g.position.z = z || -.4; G.add(g); const l = new T.PointLight(c, 1.6, 5); l.position.set(.8, .9, 1.4); G.add(l); return g; };
    const txtTex = (txt, fg, bg, w, h, font) => canvasTex(w || 256, h || 256, (g, cw, ch) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, cw, ch); } g.fillStyle = fg; g.font = font || `800 ${ch * .62}px Manrope, system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = fg; g.shadowBlur = 14; g.fillText(txt, cw / 2, ch / 2 + ch * .04); });
    /* Разом з Lailish: the Lailish logo in 3D, four glowing orbs + white diamond */
    MODELS.months = () => { const G = new T.Group(), orbs = new T.Group(); G.add(orbs);
      [[0xa78bfa, -1, 1], [0x7dd3fc, 1, 1], [0x60a5fa, -1, -1], [0x5eead4, 1, -1]].forEach(([c, x, y]) => { const m = new T.Mesh(new T.SphereGeometry(.38, 48, 32), new T.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: .3, roughness: .25, clearcoat: .6, envMapIntensity: .25 })); m.position.set(x * .46, y * .46 + .1, 0); m.userData.p = m.position.clone(); orbs.add(m); });
      const dia = new T.Mesh(new T.OctahedronGeometry(.2), new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .9, flatShading: true, toneMapped: false })); dia.position.y = .1; dia.scale.z = .5; G.add(dia);
      addGlow(G, 0x8b9cf6, 2.6);
      G.userData.tick = (t) => { orbs.children.forEach((m, i) => { const k = .06 * Math.sin(t * 2 + i * 1.6); m.position.copy(m.userData.p).multiplyScalar(1 + k); }); dia.rotation.y = t * 1.5; };
      G.userData.spinSelf = true; return G; };
    /* Активні дні: a little sun with turning rays */
    MODELS.days = () => { const G = new T.Group();
      const core = new T.Mesh(new T.SphereGeometry(.55, 48, 32), new T.MeshStandardMaterial({ color: 0xffc400, emissive: 0xff8a00, emissiveIntensity: .9, roughness: .4, toneMapped: false })); G.add(core);
      const rays = new T.Group(); G.add(rays);
      for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.ConeGeometry(.1, .42, 16), std(0xffd54a, { emissive: 0xffa000, emissiveIntensity: .7, metalness: .5, roughness: .25 })); const a = i / 12 * Math.PI * 2; m.position.set(Math.cos(a) * .86, Math.sin(a) * .86, 0); m.rotation.z = a - Math.PI / 2; rays.add(m); }
      const ring = new T.Mesh(new T.TorusGeometry(.66, .03, 8, 80), neon(0xfff1a8)); G.add(ring);
      addGlow(G, 0xffa000, 3, -.3);
      G.position.y = .15; G.userData.tick = (t) => { rays.rotation.z = t * .5; const s = 1 + .05 * Math.sin(t * 3); core.scale.setScalar(s); rays.children.forEach((m, i) => m.scale.y = 1 + .25 * Math.sin(t * 4 + i)); };
      return G; };
    /* Уроки: a stack of three books with a glowing bookmark */
    MODELS.units = () => { const G = new T.Group(), books = new T.Group(); G.add(books);
      [[0x3b82f6, 0], [0x7c3aed, .1], [0x06b6d4, -.08]].forEach(([c, r], i) => { const b = new T.Group(); const cover = new T.Mesh(new T.BoxGeometry(1.5, .26, 1.05), std(c, { roughness: .45 })); const pages = new T.Mesh(new T.BoxGeometry(1.38, .2, .98), std(0xfff8e7, { roughness: .9 })); pages.position.x = .05; b.add(cover, pages); b.position.y = -.45 + i * .3; b.rotation.y = r; books.add(b); });
      const mark = new T.Mesh(new T.BoxGeometry(.12, .8, .02), neon(0xff5fa2)); mark.position.set(.35, .05, .54); G.add(mark);
      const d = new T.Mesh(new T.OctahedronGeometry(.18), new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0x7dd3fc, emissiveIntensity: 1, flatShading: true, toneMapped: false })); d.position.y = .55; G.add(d);
      addGlow(G, 0x3b82f6, 2.8);
      G.position.y = .2; G.userData.tick = (t) => { d.position.y = .55 + .08 * Math.sin(t * 2.4); d.rotation.y = t * 2; mark.scale.y = 1 + .05 * Math.sin(t * 3); };
      G.userData.spinSelf = true; return G; };
    /* Колекція слів: a glass jar full of glowing letter cubes */
    MODELS.words = () => { const G = new T.Group();
      const jarMat = new T.MeshPhysicalMaterial({ color: 0xd8fff6, roughness: .03, clearcoat: 1, envMapIntensity: 2, transparent: true, opacity: .18, depthWrite: false });
      const jar = new T.Mesh(new T.CylinderGeometry(.72, .72, 1.5, 48, 1, true), jarMat); jar.renderOrder = 5; G.add(jar);
      const lid = new T.Mesh(new T.CylinderGeometry(.78, .78, .16, 48), std(0x14b8a6, { metalness: .7, roughness: .25 })); lid.position.y = .83; G.add(lid);
      const lipG = new T.Mesh(new T.TorusGeometry(.72, .03, 8, 60), neon(0x5eead4)); lipG.rotation.x = Math.PI / 2; lipG.position.y = -.75; G.add(lipG);
      const cubes = new T.Group(); G.add(cubes); const L = "ABCWORDSHIYEP", C = [0x5eead4, 0xa78bfa, 0xfbbf24, 0xf472b6, 0x7dd3fc];
      for (let i = 0; i < 13; i++) { const c = C[i % 5]; const tx = txtTex(L[i], "#ffffff", "#" + c.toString(16).padStart(6, "0"), 128, 128); const m = new T.Mesh(new T.BoxGeometry(.3, .3, .3), new T.MeshStandardMaterial({ map: tx, emissive: c, emissiveIntensity: .2, roughness: .4, envMapIntensity: .3 })); m.position.set((Math.random() - .5) * .9, -.55 + Math.floor(i / 4) * .3 + Math.random() * .08, (Math.random() - .5) * .9); m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3); m.userData.y = m.position.y; cubes.add(m); }
      addGlow(G, 0x14b8a6, 2.6);
      G.position.y = .15; G.userData.tick = (t) => { cubes.children.forEach((m, i) => { m.position.y = m.userData.y + .04 * Math.sin(t * 2 + i); m.rotation.y += .01; }); };
      G.userData.spinSelf = true; return G; };
    /* Жива мова: two puzzle pieces that keep snapping together */
    MODELS.phr = () => { const G = new T.Group();
      const piece = (sx) => { const s = new T.Shape(), r = .5; s.moveTo(-r, -r); s.lineTo(r, -r); s.lineTo(r, -.14); if (sx > 0) { s.absarc(r + .16, 0, .17, Math.PI * 1.2, Math.PI * .8, false); } else { s.absarc(r - .16, 0, .17, Math.PI * 1.8, Math.PI * .2, true); } s.lineTo(r, r); s.lineTo(-r, r); s.lineTo(-r, -r);
        const g = new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 3, curveSegments: 20 }); g.translate(0, 0, -.11); return g; };
      const a = new T.Mesh(piece(1), std(0xff8a3d, { emissive: 0xff5a00, emissiveIntensity: .35, roughness: .3 })); const b = new T.Mesh(piece(-1), std(0x8b5cf6, { emissive: 0x6d28d9, emissiveIntensity: .45, roughness: .3 }));
      a.position.x = -.52; b.position.x = .52; b.rotation.z = Math.PI; G.add(a, b);
      const sparkL = new T.Mesh(new T.OctahedronGeometry(.1), new T.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); sparkL.position.set(0, 0, .3); G.add(sparkL);
      addGlow(G, 0xff6aa0, 2.8);
      G.position.y = .15; G.userData.tick = (t) => { const k = Math.max(0, Math.sin(t * 1.3)); const gap = .35 * (1 - Math.pow(k, .4)); a.position.x = -.5 - gap; b.position.x = .5 + gap; sparkL.scale.setScalar(gap < .03 ? 1.6 + .5 * Math.sin(t * 20) : .01); a.rotation.y = b.rotation.y = 0; };
      return G; };
    /* Зірки міста: a mini night city block with a star on top */
    MODELS.city = () => { const G = new T.Group();
      const win = canvasTex(64, 128, (g, w, h) => { g.fillStyle = "#1b1840"; g.fillRect(0, 0, w, h); for (let y = 6; y < h - 6; y += 12) for (let x = 6; x < w - 6; x += 14) { g.fillStyle = Math.random() < .55 ? ["#ffe08a", "#7dd3fc", "#f9a8d4"][Math.floor(Math.random() * 3)] : "#2a2660"; g.fillRect(x, y, 8, 7); } });
      [[-.5, 1.1, .45, 0], [0, 1.6, .5, 0], [.5, .9, .42, 0], [-.18, .7, .38, .45], [.28, .6, .36, .45]].forEach(([x, h, w, z]) => { const m = new T.Mesh(new T.BoxGeometry(w, h, w), new T.MeshStandardMaterial({ map: win, emissiveMap: win, emissive: 0xffffff, emissiveIntensity: .8, roughness: .5 })); m.position.set(x, -.8 + h / 2, z - .15); G.add(m); });
      const base = new T.Mesh(new T.CylinderGeometry(1, 1, .08, 48), std(0x221d4a)); base.position.y = -.82; G.add(base);
      const star = new T.Mesh(new T.ExtrudeGeometry(SH.star(), { depth: .08, bevelEnabled: true, bevelThickness: .03, bevelSize: .03, bevelSegments: 2 }), new T.MeshStandardMaterial({ color: 0xffe066, emissive: 0xffb300, emissiveIntensity: 1, toneMapped: false })); star.geometry.center(); star.scale.setScalar(.55); star.position.y = 1.15; G.add(star);
      addGlow(G, 0x7c6cff, 2.8);
      G.userData.tick = (t) => { star.rotation.y = t * 1.6; star.position.y = 1.15 + .06 * Math.sin(t * 2.5); };
      G.userData.spinSelf = true; return G; };
    /* Читачка: an open book with pages turning and words floating up */
    MODELS.read = () => { const G = new T.Group();
      const pageGeo = () => { const g = new T.PlaneGeometry(.9, 1.2, 16, 1), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i) + .45; P.setZ(i, Math.sin(x / .9 * Math.PI) * .12); P.setX(i, x); } g.computeVertexNormals(); return g; };
      const lines = canvasTex(128, 170, (g, w, h) => { g.fillStyle = "#fff8e8"; g.fillRect(0, 0, w, h); g.fillStyle = "#c9b99a"; for (let y = 16; y < h - 10; y += 11) g.fillRect(12, y, w - 24 - (y % 3) * 8, 3); });
      const pm = new T.MeshStandardMaterial({ map: lines, side: T.DoubleSide, roughness: .8 });
      const L = new T.Mesh(pageGeo(), pm); L.rotation.y = Math.PI - .35; const R = new T.Mesh(pageGeo(), pm); R.rotation.y = .35; G.add(L, R);
      const cover = new T.Mesh(new T.BoxGeometry(2.05, 1.32, .06), std(0xb45309, { roughness: .5 })); cover.position.set(0, 0, -.32); G.add(cover);
      const flip = new T.Mesh(pageGeo(), pm); G.add(flip);
      const words = new T.Group(); G.add(words); ["once", "upon", "magic", "a time"].forEach((w, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: txtTex(w, "#ffd88a", null, 256, 96, "800 52px Manrope, system-ui, sans-serif"), transparent: true, depthWrite: false, toneMapped: false })); s.scale.set(.7, .26, 1); s.userData.k = i; words.add(s); });
      addGlow(G, 0xffa94d, 2.8);
      G.rotation.x = -.25; G.position.y = .1;
      G.userData.tick = (t) => { const k = (t * .45) % 1; flip.rotation.y = .35 + k * (Math.PI - .7); words.children.forEach((s, i) => { const u = (t * .25 + i / 4) % 1; s.position.set(Math.sin(i * 2.3) * .5, .2 + u * 1.5, .3); s.material.opacity = Math.sin(u * Math.PI); }); };
      return G; };
    /* Рівні: a graduation cap with a swinging tassel */
    MODELS.levels = () => { const G = new T.Group();
      const board = new T.Mesh(new T.BoxGeometry(1.7, .07, 1.7), std(0x1e1b4b, { metalness: .4, roughness: .3 })); board.rotation.y = Math.PI / 4; board.position.y = .3; G.add(board);
      const edge = new T.LineSegments(new T.EdgesGeometry(board.geometry), new T.LineBasicMaterial({ color: 0xa78bfa })); board.add(edge);
      const cap = new T.Mesh(new T.CylinderGeometry(.55, .62, .5, 48, 1, true), std(0x1e1b4b, { side: T.DoubleSide, metalness: .4, roughness: .3 })); cap.position.y = .02; G.add(cap);
      const band = new T.Mesh(new T.TorusGeometry(.6, .03, 8, 60), neon(0xa78bfa)); band.rotation.x = Math.PI / 2; band.position.y = -.2; G.add(band);
      const btn = new T.Mesh(new T.SphereGeometry(.07, 16, 12), neon(0xfbbf24)); btn.position.y = .36; G.add(btn);
      const tassel = new T.Group(); tassel.position.set(0, .36, 0); G.add(tassel);
      const cord = new T.Mesh(new T.CylinderGeometry(.015, .015, .85, 8), neon(0xfbbf24)); cord.rotation.z = Math.PI / 2; cord.position.x = .42; tassel.add(cord);
      const hang = new T.Group(); hang.position.x = .84; tassel.add(hang);
      const tail = new T.Mesh(new T.CylinderGeometry(.05, .09, .42, 12), std(0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: .6, metalness: .6 })); tail.position.y = -.24; hang.add(tail);
      const dip = new T.Mesh(new T.CylinderGeometry(.09, .09, .7, 24), std(0xfff3d6, { roughness: .7 })); dip.rotation.z = .5; dip.position.set(-.1, -.65, .5); G.add(dip);
      const rib = new T.Mesh(new T.TorusGeometry(.1, .025, 8, 24), neon(0xf472b6)); rib.position.copy(dip.position); rib.rotation.y = Math.PI / 2; rib.rotation.x = .5; G.add(rib);
      addGlow(G, 0x8b5cf6, 2.8);
      G.position.y = .2; G.userData.tick = (t) => { hang.rotation.z = Math.sin(t * 2.2) * .35; hang.rotation.x = Math.cos(t * 1.7) * .2; };
      G.userData.spinSelf = true; return G; };
    /* Учениця тічера: a little chalkboard with glowing chalk writing */
    MODELS.teacher = () => { const G = new T.Group();
      const frame = new T.Mesh(new T.BoxGeometry(2, 1.35, .12), std(0x9a5b2e, { roughness: .6 })); G.add(frame);
      const writing = canvasTex(512, 340, (g, w, h) => { g.fillStyle = "#123b2c"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,.05)"; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, Math.random() * h, 60, 3); g.shadowColor = "#b8fff0"; g.shadowBlur = 16; g.fillStyle = "#f2fffb"; g.font = "700 110px 'Comic Sans MS', Manrope, cursive"; g.textAlign = "center"; g.fillText("Hello!", w / 2, 150); g.font = "800 90px Manrope, sans-serif"; g.fillStyle = "#ffd166"; g.fillText("A+", w / 2 + 120, 280); g.strokeStyle = "#ff9ad5"; g.lineWidth = 8; g.beginPath(); g.ellipse(w / 2 + 120, 252, 90, 62, 0, 0, Math.PI * 2); g.stroke(); });
      const board = new T.Mesh(new T.PlaneGeometry(1.82, 1.18), new T.MeshStandardMaterial({ map: writing, emissiveMap: writing, emissive: 0xffffff, emissiveIntensity: .35, roughness: .9 })); board.position.z = .065; G.add(board);
      const legs = std(0x7c4a24); [-1, 1].forEach(s => { const l = new T.Mesh(new T.CylinderGeometry(.04, .04, .9, 8), legs); l.position.set(s * .7, -.95, -.15); l.rotation.x = .2; G.add(l); });
      const chalk = new T.Mesh(new T.CylinderGeometry(.04, .04, .3, 12), new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .5 })); G.add(chalk);
      addGlow(G, 0x34d399, 2.8);
      G.position.y = .25; G.userData.tick = (t) => { chalk.position.set(.95 + .08 * Math.sin(t * 2), .2 + .1 * Math.sin(t * 1.4), .4); chalk.rotation.z = .8 + .2 * Math.sin(t * 2); };
      return G; };
    const modelCache = {}; let model = null;
    /* inner + outer glow sprites */
    const halo = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false })); halo.scale.set(4, 4, 1); halo.material.opacity = .6; halo.position.z = -1.2; float.add(halo);
    const core = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false })); core.scale.set(1.3, 1.3, 1); core.renderOrder = 2; float.add(core);

    /* rays behind */
    const rays = new T.Group(); rays.position.z = -1.6; root.add(rays);
    const rayTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const g = c.getContext('2d'), r = g.createLinearGradient(0, 128, 0, 0); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.5, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 8, 128); return new T.CanvasTexture(c); })();
    const rayMat = new T.MeshBasicMaterial({ map: rayTex, color: 0xffffff, transparent: true, opacity: .1, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    for (let i = 0; i < 12; i++) { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, -.12, 2.3, 0, .12, 2.3, 0], 3)); g.setAttribute("uv", new T.Float32BufferAttribute([.5, 0, 0, 1, 1, 1], 2)); const m = new T.Mesh(g, rayMat); m.rotation.z = i / 12 * Math.PI * 2; rays.add(m); }

    /* orbit rings + satellites */
    const ringMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false });
    const ring1 = new T.Mesh(new T.TorusGeometry(1.55, .018, 8, 160), ringMat); ring1.rotation.set(1.25, .2, 0);
    const ring2 = new T.Mesh(new T.TorusGeometry(1.7, .012, 8, 160), ringMat); ring2.rotation.set(1.6, -.5, 0);
    root.add(ring1, ring2);
    const sats = new T.Group(); root.add(sats);
    const satMat = new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.2, roughness: .2, flatShading: true });
    for (let i = 0; i < 3; i++) { const m = new T.Mesh(new T.OctahedronGeometry(.09), satMat); m.userData.k = i; sats.add(m); }

    /* pedestal */
    const ped = new T.Group(); ped.position.y = -1.95; root.add(ped);
    const disc = new T.Mesh(new T.CylinderGeometry(1.15, 1.3, .22, 64), new T.MeshPhysicalMaterial({ color: 0x15122b, metalness: .6, roughness: .3, clearcoat: 1, envMapIntensity: .35 })); ped.add(disc);
    const rimMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .95, blending: T.AdditiveBlending });
    const rimT = new T.Mesh(new T.TorusGeometry(1.15, .025, 8, 120), rimMat); rimT.rotation.x = Math.PI / 2; rimT.position.y = .11; ped.add(rimT);
    const beamMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .12, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    const beam = new T.Mesh(new T.CylinderGeometry(.5, 1.05, 2.6, 48, 1, true), beamMat); beam.position.y = 1.4; ped.add(beam);
    const pool = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: 0xffffff, transparent: true, opacity: .7, blending: T.AdditiveBlending, depthWrite: false })); pool.scale.set(3, .7, 1); pool.material.opacity = .45; pool.position.y = .14; ped.add(pool);

    /* rising sparkles */
    const NP = 70, pp = new Float32Array(NP * 3), pv = [];
    for (let i = 0; i < NP; i++) { pv.push({ a: Math.random() * 6.28, r: .4 + Math.random() * 1.25, y: Math.random() * 4 - 2, s: .25 + Math.random() * .6 }); }
    const pg = new T.BufferGeometry(); pg.setAttribute("position", new T.BufferAttribute(pp, 3)); const pc = new Float32Array(NP * 3).fill(1), pcol = new Array(NP).fill(0), col = new T.Color(); pg.setAttribute("color", new T.BufferAttribute(pc, 3));
    const pmat = new T.PointsMaterial({ map: sparkTex(), vertexColors: true, size: .16, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: 0xffffff });
    const parts = new T.Points(pg, pmat); root.add(parts);


    /* ---- PRISM tier only (Lana 12-17: prism must feel clearly special, not "gold + one more line") ---- */
    const PR = new T.Group(); root.add(PR);
    const fadeTex = (() => { const c = document.createElement("canvas"); c.width = 8; c.height = 128; const g = c.getContext("2d"), r = g.createLinearGradient(0, 0, 0, 128); r.addColorStop(0, "rgba(255,255,255,0)"); r.addColorStop(.15, "rgba(255,255,255,1)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 8, 128); return new T.CanvasTexture(c); })();
    // white light comes in from the left and splits into a rainbow fan on the right
    const SPEC = [0xff2d55, 0xff8a00, 0xffe600, 0x2bff88, 0x19d3ff, 0x3b6bff, 0xb44bff];
    const beamIn = new T.Mesh(new T.PlaneGeometry(1.9, .09), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
    beamIn.position.set(-1.25, .32, -.4); beamIn.rotation.z = -.2; PR.add(beamIn);
    const fan = new T.Group(); fan.position.set(.15, .12, -.4); PR.add(fan);
    SPEC.forEach((c, i) => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 2.1, .2, 0, 2.1, -.2, 0], 3)); g.setAttribute("uv", new T.Float32BufferAttribute([.5, 0, 0, 1, 1, 1], 2));
      const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: fadeTex, color: c, transparent: true, opacity: .42, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false })); m.userData.base = -.38 + i * .085; fan.add(m); });
    // rainbow aurora ribbon instead of plain rings
    const rib = (() => { const g = new T.TorusGeometry(1.6, .05, 10, 220), P = g.attributes.position, C = [], col = new T.Color();
      for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getY(i), P.getX(i)); col.setHSL(((a / (Math.PI * 2)) + 1) % 1, 1, .62); C.push(col.r, col.g, col.b); }
      g.setAttribute("color", new T.Float32BufferAttribute(C, 3)); return g; })();
    const ribMat = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false });
    const rA = new T.Mesh(rib, ribMat); rA.rotation.set(1.2, .25, 0); const rB = new T.Mesh(rib, ribMat); rB.rotation.set(1.75, -.6, 0); rB.scale.setScalar(.88); PR.add(rA, rB);
    // rainbow crystal shards orbiting
    const shards = new T.Group(); PR.add(shards);
    for (let i = 0; i < 9; i++) { const m = new T.Mesh(new T.OctahedronGeometry(.07 + (i % 3) * .025), new T.MeshStandardMaterial({ color: SPEC[i % 7], emissive: SPEC[i % 7], emissiveIntensity: 1.4, flatShading: true, roughness: .1, toneMapped: false })); m.scale.y = 1.6; shards.add(m); }
    // holographic halo crown above
    const crown = new T.Mesh(new T.RingGeometry(.32, .36, 64), new T.MeshBasicMaterial({ vertexColors: false, color: 0xffffff, transparent: true, opacity: .8, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false }));
    crown.position.y = 1.55; crown.rotation.x = Math.PI / 2.3; PR.add(crown);
    const prismTick = (t) => {
      fan.children.forEach((m, i) => { m.rotation.z = m.userData.base + Math.sin(t * .9) * .12; m.material.opacity = .32 + .18 * Math.sin(t * 2.4 + i * .7); });
      beamIn.material.opacity = .45 + .15 * Math.sin(t * 2.4);
      rA.rotation.z = t * .6; rB.rotation.z = -t * .45; ribMat.opacity = .75 + .2 * Math.sin(t * 1.7);
      shards.children.forEach((m, i) => { const a = t * (.7 + (i % 3) * .18) + i * .7, r = 1.25 + (i % 3) * .18; m.position.set(Math.cos(a) * r, .15 + Math.sin(a * 1.6 + i) * .55, Math.sin(a) * r); m.rotation.set(t * 2 + i, t * 3, 0); });
      crown.material.color.setHSL((t * .15) % 1, 1, .7); crown.scale.setScalar(1 + .08 * Math.sin(t * 3));
      pcol.forEach((c, i) => { col.setHSL((i * .13 + t * .2) % 1, 1, .7); pc[i * 3] = col.r; pc[i * 3 + 1] = col.g; pc[i * 3 + 2] = col.b; }); pg.attributes.color.needsUpdate = true;
      rimMat.color.setHSL((t * .12) % 1, 1, .65); pool.material.color.setHSL((t * .12 + .3) % 1, 1, .6); beamMat.color.setHSL((t * .12 + .6) % 1, 1, .7);
    };
    /* burst for unlock */
    const NB = 120, bp = new Float32Array(NB * 3), bv = [];
    const bg = new T.BufferGeometry(); bg.setAttribute("position", new T.BufferAttribute(bp, 3));
    const bmat = new T.PointsMaterial({ map: sparkTex(), size: .22, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending });
    root.add(new T.Points(bg, bmat));
    const wave = new T.Mesh(new T.RingGeometry(.95, 1, 96), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); root.add(wave);

    let tier = 0, unlockT = -1, spinV = .5, drag = null, rotY = 0, t0 = performance.now(), raf = 0, alive = true;
    const set = (o) => {
      if (o.emblem) setEmblem(o.emblem);
      if (o.tier != null) {
        tier = o.tier; const c = TIERS[tier];
        gemMat.color.set(c.gem); backMat.color.set(c.att); backMat.emissive.set(c.glow).multiplyScalar(c.prism ? .25 : .55); gemMat.iridescence = c.prism ? 1 : tier >= 2 ? .4 : 0; gemMat.iridescenceThicknessRange = [250, 800]; gemMat.needsUpdate = true;
        
        halo.material.color.set(c.glow); rayMat.color.set(c.glow); rayMat.opacity = .08 + tier * .04;
        ringMat.color.set(c.ring); rimMat.color.set(c.ring); disc.material.color.set(c.att).multiplyScalar(.18); beamMat.color.set(c.glow); pool.material.color.set(c.glow); pmat.color.set(c.ring); satMat.emissive.set(c.ring);
        under.color.set(c.glow); rim.color.set(c.prism ? 0xf472b6 : c.ring);
        const P4 = !!c.prism; PR.visible = P4; if (!P4) { pc.fill(1); pg.attributes.color.needsUpdate = true; }
        ring1.visible = tier === 3; ring2.visible = false; sats.visible = tier >= 2 && !P4; pmat.size = P4 ? .2 : .16; rays.visible = tier >= 1 && !opts.badge;
        pmat.opacity = .45 + tier * .12;
      }
    };
    set(Object.assign({ emblem: "star", tier: 0 }, opts || {}));

    const unlock = () => {
      unlockT = 0;
      for (let i = 0; i < NB; i++) { const u = Math.random() * 2 - 1, a = Math.random() * 6.28, s = Math.sqrt(1 - u * u), v = 1.6 + Math.random() * 2; bv[i] = [s * Math.cos(a) * v, u * v + 1, s * Math.sin(a) * v]; bp.set([0, 0, 0], i * 3); }
      bg.attributes.position.needsUpdate = true;
    };

    const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < .8 ? 40 : 32; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(canvas); size();

    canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, r: rotY, t: performance.now() }; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", e => { if (!drag) return; rotY = drag.r + (e.clientX - drag.x) * .012; });
    canvas.addEventListener("pointerup", e => { if (!drag) return; const dx = e.clientX - drag.x, dt = performance.now() - drag.t; if (Math.abs(dx) < 6 && dt < 300) unlock(); else spinV = Math.max(-6, Math.min(6, dx / Math.max(dt, 16) * 6)); drag = null; });

    let last = performance.now();
    const ease = x => 1 - Math.pow(1 - x, 3), back = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
    const frame = CMx((now) => {
      if (!alive) return; raf = requestAnimationFrame(frame);
      if (window.appPaused) { last = now; return; }
      const dt = Math.min(.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
      if (!drag) { spinV += (.5 - spinV) * dt * 1.5; rotY += spinV * dt; }
      gem.rotation.y = rotY; if (emb) emb.rotation.y = Math.sin(t * .9) * .45;
      if (model) { model.rotation.y = model.userData.spinSelf ? rotY * .6 : Math.sin(rotY * .5) * .7; model.userData.tick && model.userData.tick(t); }
      float.position.y = .1 + Math.sin(t * 1.6) * .08;
      if (TIERS[tier].prism) { prismTick(t); const h = (t * .07) % 1; gemMat.color.setHSL(h, .7, .72); backMat.emissive.setHSL((h + .33) % 1, .8, .22); halo.material.color.setHSL((h + .15) % 1, .8, .65); ringMat.color.setHSL((h + .5) % 1, .8, .75); }
      core.material.opacity = .3 + Math.sin(t * 3) * .1;
      rays.rotation.z = t * .12;
      ring1.rotation.z = t * .5; ring2.rotation.z = -t * .35;
      sats.children.forEach((m, i) => { const a = t * (.9 + i * .25) + i * 2.1, r = 1.4 + i * .12; m.position.set(Math.cos(a) * r, .1 + Math.sin(a * 1.3) * .35, Math.sin(a) * r); m.rotation.y = t * 2; });
      for (let i = 0; i < NP; i++) { const p = pv[i]; p.y += p.s * dt; if (p.y > 2.2) p.y = -1.9; const a = p.a + t * .25; pp[i * 3] = Math.cos(a) * p.r; pp[i * 3 + 1] = p.y; pp[i * 3 + 2] = Math.sin(a) * p.r; }
      pg.attributes.position.needsUpdate = true;
      beamMat.opacity = .05 + Math.sin(t * 2) * .02 + tier * .01;
      if (unlockT >= 0) {
        unlockT += dt; const u = unlockT;
        const k = Math.min(1, u / .9); float.scale.setScalar(.2 + .8 * back(k)); spinV = u < .9 ? 9 * (1 - k) + .5 : spinV;
        halo.scale.setScalar(4 + Math.max(0, 1 - u) * 1.5); halo.material.opacity = .6 + Math.max(0, 1 - u * 1.5);
        const w = Math.min(1, u / 1.2); wave.scale.setScalar(.3 + ease(w) * 1.6); wave.material.opacity = (1 - w) * .9;
        bmat.opacity = Math.max(0, 1 - u / 1.8);
        for (let i = 0; i < NB; i++) { const v = bv[i]; bp[i * 3] += v[0] * dt; bp[i * 3 + 1] += v[1] * dt; bp[i * 3 + 2] += v[2] * dt; v[1] -= 3.5 * dt; v[0] *= .985; v[2] *= .985; }
        bg.attributes.position.needsUpdate = true;
        rayMat.opacity = (.08 + tier * .04) + Math.max(0, .5 - u * .3);
        if (u > 2) { unlockT = -1; float.scale.setScalar(1); wave.material.opacity = 0; bmat.opacity = 0; set({ tier }); }
      }
      R.render(S, cam);
    });
    if (opts.badge) { S.background = new T.Color(0x15122b); ped.visible = false; parts.visible = false; rays.visible = false; cam.position.set(0, .1, 6.4); cam.lookAt(0, .1, 0); }
    raf = requestAnimationFrame(frame);
    return { set: CMx(set), unlock, dispose() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); R.dispose(); }, tiers: TIERS };
  });
  window.AWARD3D = { mount, TIERS, emblems: Object.keys(SH) };
})();
