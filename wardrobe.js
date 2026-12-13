/* Wardrobe: the hero moves into a wardrobe, tries things on (free preview), saves; coins buy items, stars unlock star items.
   When something is missing, it suggests real next tasks for her level instead of random advice. */
(() => {
  const A = window.APP; if (!A) return; const esc = A.esc;
  const st = () => { const S = A.S; S.game = S.game || { coins: 0, stars: {}, seen: {}, pos: null, gifts: {} }; const g = S.game; g.stars = g.stars || {}; g.owned = g.owned || {}; return g; };
  const starsTotal = () => Object.values(st().stars).reduce((a, b) => a + (+b || 0), 0);
  const C = a => `rgb(${a.join(",")})`, sh = (a, k) => C(a.map(v => Math.max(0, Math.min(255, Math.round(v * k)))));

  const COL = { skin: [[255, 226, 200], [246, 208, 176], [236, 192, 150], [222, 176, 132], [198, 146, 104], [172, 120, 82], [140, 94, 64], [108, 70, 48], [84, 56, 40]],
    hair: [[30, 26, 26], [70, 44, 30], [120, 72, 40], [176, 116, 62], [226, 192, 124], [160, 60, 40], [200, 200, 206], [244, 114, 182], [96, 165, 250], [124, 58, 237], [16, 185, 129], [249, 115, 22]],
    oc: [[167, 139, 250], [244, 114, 182], [239, 68, 68], [250, 204, 21], [52, 211, 153], [59, 130, 246], [30, 30, 36], [245, 245, 245], [120, 84, 60], [20, 83, 45], [251, 146, 60], [20, 184, 166], [30, 58, 138], [136, 19, 55], [196, 181, 253], [134, 239, 172]],
    pants: [[44, 40, 80], [30, 30, 36], [96, 64, 48], [70, 110, 170], [190, 160, 120], [120, 120, 128]],
    shoes: [[30, 28, 30], [245, 245, 245], [120, 70, 40], [220, 38, 38], [250, 204, 21]],
    hatC: [[244, 114, 182], [250, 204, 21], [94, 234, 212], [248, 113, 113], [255, 255, 255], [30, 30, 36]],
    scarf: [null, [94, 234, 212], [250, 204, 21], [248, 113, 113], [244, 114, 182], [255, 255, 255]],
    ring: [[250, 204, 21], [94, 234, 212], [244, 114, 182], [167, 139, 250], [255, 255, 255]] };
  // [id, name, price]: price 0 free, number = coins (bought once), {s:n} = unlocked at n stars in total
  const ITEMS = {
    outfit: [["coat", "Зимове пальто", 0], ["hoodie", "Худі", 0], ["sport", "Спортивний костюм", 0], ["dress", "Сукня", 30], ["chef", "Кітель кухаря", 50], ["suit", "Діловий костюм", 80], ["leather", "Шкіряна куртка", 90], ["stripes", "Смугастий светр", 35], ["xmas", "Святковий светр", 45], ["floral", "Сукня в квіти", 60], ["plaid", "Картатий піджак", 70], ["rainbow", "Райдужне худі", 90], ["kimono", "Кімоно з хвилями", 100], ["silver", "Срібний костюм", 110], ["neon", "Неоновий, світиться", 120], ["sequin", "Сукня з блискітками", 130], ["tux", "Смокінг", { s: 30 }], ["gold", "Золотий костюм", { s: 40 }], ["astro", "Скафандр", { s: 75 }], ["galaxy", "Галактика, мерехтить", { s: 100 }], ["hero", "Костюм супергероя", { s: 150 }], ["diamond", "Діамантовий, сяє", { s: 200 }]],
    style: [["long", "Довге", 0], ["short", "Коротке", 0], ["bob", "Каре", 0], ["bun", "Гулька", 0], ["pony", "Хвіст", 0], ["curly", "Кучері", 0], ["afro", "Афро", 0], ["braids", "Косички", 0], ["wavy", "Хвилі", 0], ["sidepart", "Набік", 0], ["pixie", "Піксі", 0], ["spiky", "Їжачок", 0], ["twin", "Два хвости", 0], ["space", "Два пучки", 0], ["dreads", "Дреди", 0], ["mohawk", "Ірокез", 0], ["bald", "Лисина", 0]],
    hfx: [["none", "Звичайний колір", 0], ["ombre", "Омбре", 40], ["silver", "Срібне", 60], ["rainbow", "Райдужне", 80], ["gold", "Золоте", 100], ["glow", "Світне", { s: 60 }]],
    hat: [["none", "Без шапки", 0], ["beanie", "Шапка", 0], ["cap", "Кепка", 0], ["earmuff", "Навушники-грілки", 0], ["headphones", "Великі навушники", 40], ["chefhat", "Ковпак кухаря", 50], ["santa", "Шапка Санти", 60], ["beret", "Берет", 25], ["cat", "Котячі вушка", 40], ["flowers", "Вінок з квітів", 50], ["cowboy", "Ковбойський капелюх", 60], ["tiara", "Тіара", 90], ["crown", "Корона", 120], ["wizard", "Капелюх чарівника", { s: 50 }], ["halo", "Світний німб", { s: 80 }]],
    glasses: [["none", "Без окулярів", 0], ["round", "Круглі окуляри", 30], ["sun", "Сонцезахисні", 50], ["heart", "Окуляри-сердечка", 35], ["star", "Зіркові окуляри", { s: 20 }], ["visor", "Неоновий візор", { s: 40 }]],
    acc: [["none", "Нічого", 0], ["backpack", "Рюкзак", 0], ["bag", "Сумка", 0], ["coffee", "Кава", 20], ["balloon", "Повітряна кулька", 25], ["bouquet", "Букет", 30], ["mic", "Мікрофон", 50], ["camera", "Фотоапарат", 55], ["laptop", "Ноутбук", 60], ["guitar", "Гітара", 70], ["skate", "Скейт", 80]]
  };
  if (A.ECON) for (const k in ITEMS) ITEMS[k].forEach(it => { it[2] = A.ECON.scale(it[2]); });
  const TABS = [["outfit", "👔 Одяг"], ["style", "💇 Зачіска"], ["hat", "🎩 Шапки"], ["glasses", "👓 Окуляри"], ["acc", "🎒 Речі"], ["colors", "🎨 Кольори"]];
  const CTABS = [["skin", "Шкіра"], ["hair", "Волосся"], ["oc", "Одяг"], ["pants", "Штани"], ["shoes", "Взуття"], ["hatC", "Шапка"], ["scarf", "Шарф"], ["ring", "Коло під ногами"]];
  const DEF = { skin: [244, 208, 178], hair: [70, 44, 30], style: "long", outfit: "coat", oc: [167, 139, 250], pants: [44, 40, 80], shoes: [30, 28, 30], hat: "none", hatC: [244, 114, 182], glasses: "none", hfx: "none", acc: "backpack", scarf: [94, 234, 212], ring: [250, 204, 21] };
  function cur() { const L = Object.assign({}, DEF, st().look || {}); if (st().look && st().look.coat && !st().look.oc) L.oc = st().look.coat; if (L.glasses === "yes") L.glasses = "round"; if (L.hat === "chef") L.hat = "chefhat"; return L; }
  const find = (k, id) => (ITEMS[k] || []).find(x => x[0] === id);
  const ownedOk = (k, id) => { const it = find(k, id); if (!it) return true; const p = it[2]; return !p || (typeof p === "number" ? !!st().owned[k + ":" + id] || !!st().owned[id] : starsTotal() >= p.s); };

  /* city look (city.js person) from the wardrobe look */
  function apply() { const L = cur(), o = L.outfit;
    const ST = { long: "long", short: "short", bun: "bun", pony: "pony", curly: "curly", bob: "bob", braids: "braids", afro: "afro", bald: "bald", wavy: "long", twin: "braids", dreads: "braids", sidepart: "bob", pixie: "short", spiky: "short", mohawk: "short", space: "bun" };
    const HX = { gold: [230, 190, 80], silver: [214, 218, 226], rainbow: [244, 114, 182], ombre: L.hair, glow: L.hair, none: L.hair };
    const HT = { beret: "beanie", cowboy: "cap", tiara: "crown", halo: null, flowers: null, cat: null, chefhat: "chef", wizard: "santa", none: null };
    const P = { skin: L.skin, hair: HX[L.hfx || "none"] || L.hair, style: ST[L.style] || "short", pants: L.pants, shoes: L.shoes, hatC: L.hatC, ring: L.ring, scarf: L.scarf || null,
      hat: L.hat in HT ? HT[L.hat] : L.hat, glasses: L.glasses !== "none", acc: L.acc === "backpack" || L.acc === "bag" ? L.acc : L.acc === "laptop" ? "bag" : L.acc === "guitar" ? "backpack" : null,
      coat: L.oc, top: L.oc, winter: o === "coat", long: o === "coat" };
    if (o === "dress") { P.skirt = true; P.pants = L.oc; }
    if (o === "suit") { P.tie = [220, 38, 38]; P.winter = true; }
    if (o === "tux") { P.coat = [24, 24, 30]; P.top = P.coat; P.tie = [24, 24, 30]; P.pants = [24, 24, 30]; P.winter = true; }
    if (o === "leather") { P.coat = [36, 32, 34]; P.top = P.coat; P.winter = true; }
    if (o === "chef") { P.coat = [250, 250, 250]; P.top = P.coat; P.winter = true; }
    if (o === "astro") { P.coat = [236, 238, 244]; P.top = P.coat; P.pants = P.coat; P.winter = true; }
    if (o === "hero") { P.cape = [220, 38, 38]; P.winter = true; P.pants = L.oc; }
    const MET = { gold: [222, 180, 50], silver: [196, 200, 210], diamond: [186, 230, 253], galaxy: [60, 40, 130], neon: [22, 20, 42] };
    if (MET[o]) { P.coat = MET[o]; P.top = P.coat; P.pants = o === "neon" ? P.coat : P.coat; P.winter = true; }
    if (o === "sequin" || o === "floral") { P.skirt = true; P.pants = L.oc; }
    window.PLAYER_LOOK = P; }

  /* ---------- special finishes: metal, glow, patterns ---------- */
  let UID = 0; const DRESS = ["dress", "sequin", "floral"], HOOD = ["hoodie", "rainbow"], METAL = ["gold", "silver", "diamond", "galaxy", "astro"];
  const flower = (x, y, p, c) => `<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(x + Math.cos(a * Math.PI / 180) * 3).toFixed(1)}" cy="${(y + Math.sin(a * Math.PI / 180) * 3).toFixed(1)}" r="2.4" fill="${p}"/>`).join("")}<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/></g>`;
  const SPK = [[78, 146], [120, 160], [92, 196], [128, 206], [70, 182], [108, 140], [100, 214]];
  const sparkles = (col, n = 7) => SPK.slice(0, n).map(([x, y], i) => `<path d="M${x} ${y - 5} L${x + 1.4} ${y - 1.4} L${x + 5} ${y} L${x + 1.4} ${y + 1.4} L${x} ${y + 5} L${x - 1.4} ${y + 1.4} L${x - 5} ${y} L${x - 1.4} ${y - 1.4}Z" fill="${col}"><animate attributeName="opacity" values="0;1;0" dur="${1.6 + i * .3}s" begin="${i * .25}s" repeatCount="indefinite"/></path>`).join("");
  function finish(o, oc, id) {
    const c = C(oc), cd = sh(oc, .68), cl = sh(oc, 1.35), u = `url(#${id})`;
    const lg = (st, x2 = 1, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map((v, i) => `<stop offset="${(i / (st.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join("")}</linearGradient>`;
    const pat = (w, h, bg, inner) => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${bg}"/>${inner}</pattern>`;
    switch (o) {
      case "gold": return { defs: lg(["#fff4b8", "#e0a91c", "#fde68a", "#a16207", "#f5d061"]), fill: u, dark: "#92600a", pants: u, halo: "#facc15", over: sparkles("#fff") };
      case "silver": return { defs: lg(["#f8fafc", "#94a3b8", "#e2e8f0", "#64748b", "#cbd5e1"]), fill: u, dark: "#475569", pants: u, over: sparkles("#fff", 5) };
      case "diamond": return { defs: lg(["#e0f2fe", "#a5f3fc", "#f5f3ff", "#93c5fd", "#ecfeff"]) + `<pattern id="${id}f" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 L7 0 L14 7 L7 14Z" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1"/></pattern>`, fill: u, dark: "#38bdf8", pants: u, facet: `url(#${id}f)`, halo: "#7dd3fc", over: sparkles("#fff") };
      case "galaxy": return { defs: `<radialGradient id="${id}" cx=".3" cy=".25" r=".95"><stop offset="0" stop-color="#a855f7"/><stop offset=".45" stop-color="#3730a3"/><stop offset="1" stop-color="#0b0820"/></radialGradient>`, fill: u, dark: "#1e1b4b", pants: u, halo: "#a78bfa", over: sparkles("#fde68a") + [[84, 170, 1.2], [116, 186, 1], [96, 156, 1.4], [74, 208, 1], [126, 146, 1.1], [104, 200, .9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join("") };
      case "neon": return { fill: "#16142c", dark: "#0b0a18", pants: "#16142c", neon: C(oc) };
      case "sequin": return { defs: pat(8, 8, c, `<circle cx="4" cy="4" r="3" fill="${cl}"/><circle cx="0" cy="0" r="3" fill="${cd}"/><circle cx="8" cy="8" r="3" fill="${cd}"/><circle cx="8" cy="0" r="3" fill="${cd}"/><circle cx="0" cy="8" r="3" fill="${cd}"/><circle cx="3" cy="3" r="1" fill="#fff" opacity=".85"/>`), fill: u, dark: cd, halo: c, over: sparkles("#fff") };
      case "floral": return { defs: pat(22, 22, c, flower(6, 6, "#fff", "#facc15") + flower(17, 16, "#fde68a", "#f472b6")), fill: u, dark: cd };
      case "kimono": return { defs: pat(20, 12, c, `<path d="M0 12 Q5 2 10 12 Q15 2 20 12" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="1.6"/><path d="M3 12 Q5 7 7 12 M13 12 Q15 7 17 12" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/>`), fill: u, dark: cd, belt: "#facc15" };
      case "plaid": return { defs: pat(20, 20, c, `<rect x="0" y="6" width="20" height="5" fill="${cd}" opacity=".6"/><rect x="6" y="0" width="5" height="20" fill="${cd}" opacity=".6"/><rect x="0" y="15" width="20" height="1.5" fill="#fff" opacity=".55"/><rect x="15" y="0" width="1.5" height="20" fill="#fff" opacity=".55"/>`), fill: u, dark: cd };
      case "stripes": return { defs: pat(12, 12, c, `<rect y="6" width="12" height="6" fill="#fafafa"/>`), fill: u, dark: cd };
      case "xmas": return { defs: pat(18, 18, c, `<path d="M9 4 v10 M4 9 h10 M5.5 5.5 l7 7 M12.5 5.5 l-7 7" stroke="#fff" stroke-width="1.2" opacity=".9"/>`), fill: u, dark: cd, band: 1 };
      case "rainbow": return { defs: lg(["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#8b5cf6"], 0, 1), fill: u, dark: "#6d28d9" };
    }
    return null;
  }

  /* ---------- big hero drawing (SVG) ---------- */
  function hero(L) {
    const sk = C(L.skin), skD = sh(L.skin, .86), hrD = sh(L.hair, .78), o = L.outfit, oc = L.oc; let hr = C(L.hair);
    let body = oc, pants = L.pants; if (o === "tux") { body = [26, 26, 32]; pants = [26, 26, 32]; } if (o === "leather") body = [38, 34, 36]; if (o === "chef") body = [250, 250, 250]; if (o === "astro") { body = [236, 238, 244]; pants = body; } if (o === "hero") pants = oc;
    const id = "wd" + (++UID), F = finish(o, oc, id + "o");
    let B = C(body), BD = sh(body, .8), Pn = C(pants); const Sh = C(L.shoes);
    if (F) { B = F.fill; BD = F.dark; if (F.pants) Pn = F.pants; }
    const GL = `<filter id="${id}gl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    const HG = { rainbow: ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#a855f7"], gold: ["#fff1a8", "#e0a91c", "#fde68a", "#b7791f"], silver: ["#ffffff", "#cbd5e1", "#f1f5f9", "#94a3b8"], ombre: [C(L.hair), C(L.hair), "#f472b6", "#c084fc"] }[L.hfx];
    const defs = [GL, F && F.defs || "", HG ? `<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1">${HG.map((v, i) => `<stop offset="${(i / (HG.length - 1)).toFixed(2)}" stop-color="${v}"/>`).join("")}</linearGradient>` : ""];
    const s = [`<defs>${defs.join("")}</defs>`];
    if (F && F.halo) s.push(`<ellipse cx="100" cy="190" rx="84" ry="140" fill="${F.halo}" opacity=".22" filter="url(#${id}gl)"><animate attributeName="opacity" values=".12;.3;.12" dur="3s" repeatCount="indefinite"/></ellipse>`);
    s.push(`<ellipse cx="100" cy="322" rx="56" ry="9" fill="rgba(0,0,0,.28)"/>`);
    // behind the body: cape, backpack, guitar, long hair
    if (HG) hr = `url(#${id}h)`; const hairGlow = L.hfx === "glow" ? ` filter="url(#${id}gl)"` : "";
    if (o === "hero") s.push(`<path d="M62 126 L138 126 L162 300 Q100 312 38 300 Z" fill="#dc2626"/><path d="M62 126 L138 126 L150 220 Q100 230 50 220Z" fill="#b91c1c" opacity=".5"/>`);
    if (L.acc === "backpack") s.push(`<rect x="132" y="136" width="30" height="62" rx="10" fill="${sh(L.hatC, .8)}"/><rect x="138" y="168" width="18" height="16" rx="4" fill="${sh(L.hatC, .65)}"/>`);
    if (L.acc === "guitar") s.push(`<g transform="rotate(-28 110 190)"><rect x="104" y="96" width="10" height="90" rx="3" fill="#5b3a24"/><rect x="100" y="86" width="18" height="18" rx="4" fill="#3b2418"/><ellipse cx="109" cy="206" rx="30" ry="34" fill="#c2733a"/><ellipse cx="109" cy="176" rx="22" ry="20" fill="#c2733a"/><circle cx="109" cy="198" r="8" fill="#3b2418"/></g>`);
    const back = { long: `<path d="M64 74 Q60 150 72 168 L128 168 Q140 150 136 74 Z" fill="${hr}"/>`, bob: `<path d="M62 74 Q60 116 70 120 L130 120 Q140 116 138 74 Z" fill="${hr}"/>`,
      pony: `<path d="M128 70 Q160 80 150 140 Q146 120 132 104 Z" fill="${hr}"/>`, braids: `<path d="M70 88 Q64 140 72 170" stroke="${hr}" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="9 3"/><path d="M130 88 Q136 140 128 170" stroke="${hr}" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="9 3"/>`,
      afro: `<circle cx="100" cy="66" r="52" fill="${hr}"/><circle cx="62" cy="80" r="20" fill="${hr}"/><circle cx="138" cy="80" r="20" fill="${hr}"/>`, curly: `<circle cx="66" cy="84" r="16" fill="${hr}"/><circle cx="134" cy="84" r="16" fill="${hr}"/><circle cx="70" cy="104" r="12" fill="${hr}"/><circle cx="130" cy="104" r="12" fill="${hr}"/>`,
      wavy: `<path d="M62 74 Q52 104 64 128 Q52 152 64 178 Q100 192 136 178 Q148 152 136 128 Q148 104 138 74Z" fill="${hr}"/>`,
      sidepart: `<path d="M62 74 Q58 118 68 132 L132 132 Q142 118 138 74 Z" fill="${hr}"/>`,
      twin: `<path d="M68 72 Q40 110 50 176 Q60 150 72 104Z" fill="${hr}"/><path d="M132 72 Q160 110 150 176 Q140 150 128 104Z" fill="${hr}"/><circle cx="68" cy="78" r="6" fill="#f472b6"/><circle cx="132" cy="78" r="6" fill="#f472b6"/>`,
      dreads: [66, 76, 88, 112, 124, 134].map((x, i) => `<path d="M${x} 70 Q${x + (i < 3 ? -6 : 6)} 120 ${x + (i < 3 ? -2 : 2)} ${160 + (i % 2) * 12}" stroke="${hr}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join(""),
      space: "" }[L.style] || "";
    s.push(hairGlow ? `<g${hairGlow}>${back}</g>` : back);
    // legs
    if (DRESS.includes(o)) s.push(`<rect x="80" y="236" width="15" height="66" rx="7" fill="${sk}"/><rect x="105" y="236" width="15" height="66" rx="7" fill="${sk}"/>`);
    else s.push(`<path d="M74 212 L126 212 L124 302 L103 302 L100 236 L97 302 L76 302 Z" fill="${Pn}"/><path d="M100 236 L103 302 L124 302 L125 260Z" fill="rgba(0,0,0,.12)"/>${o === "sport" ? `<path d="M78 222 L78 298 M122 222 L122 298" stroke="#fff" stroke-width="3" opacity=".8"/>` : ""}`);
    s.push(`<path d="M72 300 h28 v8 q0 6 -6 6 h-26 q-6 0 -4 -6z" fill="${Sh}"/><path d="M100 300 h28 q4 0 4 6 q0 8 -6 8 h-26z" fill="${Sh}"/><path d="M70 310 h30 M100 310 h32" stroke="rgba(255,255,255,.35)" stroke-width="2"/>`);
    // torso by outfit
    const torsoLen = o === "coat" ? 262 : DRESS.includes(o) ? 170 : 222;
    if (DRESS.includes(o)) s.push(`<path d="M68 124 Q100 116 132 124 L136 170 L64 170Z" fill="${B}"/><path d="M64 168 L136 168 L158 246 Q100 258 42 246Z" fill="${B}"/><path d="M100 168 L100 252" stroke="${BD}" stroke-width="2" opacity=".5"/><path d="M68 170 h64" stroke="${BD}" stroke-width="4"/>`);
    else s.push(`<path d="M64 128 Q100 114 136 128 L${o === "coat" ? 144 : 138} ${torsoLen} L${o === "coat" ? 56 : 62} ${torsoLen} Z" fill="${B}"/>${F && F.facet ? `<path d="M64 128 Q100 114 136 128 L138 222 L62 222 Z" fill="${F.facet}"/>` : ""}<path d="M104 120 L136 128 L${o === "coat" ? 144 : 138} ${torsoLen} L104 ${torsoLen}Z" fill="rgba(0,0,0,.1)"/>`);
    if (o === "coat") s.push(`<path d="M100 124 L100 262" stroke="${BD}" stroke-width="2.5"/>${[146, 176, 206, 236].map(y => `<circle cx="108" cy="${y}" r="3.6" fill="${BD}"/>`).join("")}<path d="M80 120 L100 140 L120 120" fill="none" stroke="${BD}" stroke-width="6" stroke-linejoin="round"/><rect x="66" y="214" width="20" height="14" rx="3" fill="${BD}" opacity=".6"/><rect x="114" y="214" width="20" height="14" rx="3" fill="${BD}" opacity=".6"/>`);
    if (F && F.belt) s.push(`<path d="M80 120 L100 160 L120 120" fill="none" stroke="#fafafa" stroke-width="6"/><rect x="62" y="176" width="76" height="16" fill="${F.belt}"/><rect x="62" y="182" width="76" height="3" fill="#b45309"/>`);
    if (F && F.band) s.push(`<rect x="64" y="146" width="72" height="16" fill="#fafafa"/><path d="M64 154 ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `L${68 + i * 8} ${i % 2 ? 148 : 160}`).join(" ")}" stroke="#16a34a" stroke-width="2.4" fill="none"/>`);
    if (F && F.neon) s.push(`<g filter="url(#${id}gl)" stroke="${F.neon}" stroke-width="3" fill="none" stroke-linecap="round"><animate attributeName="opacity" values=".75;1;.75" dur="1.8s" repeatCount="indefinite"/><path d="M64 128 Q100 114 136 128 L138 222 L62 222 Z"/><path d="M100 126 V222 M70 170 H130 M78 300 V226 M122 300 V226"/></g>`);
    if (HOOD.includes(o)) s.push(`<path d="M74 122 Q100 150 126 122 Q124 108 100 106 Q76 108 74 122Z" fill="${BD}"/><path d="M94 132 v26 M106 132 v26" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M78 186 h44 l-6 26 h-32z" fill="${BD}" opacity=".7"/>`);
    if (o === "sport") s.push(`<path d="M100 122 v100" stroke="${BD}" stroke-width="3"/><path d="M66 140 L70 220 M134 140 L130 220" stroke="#fff" stroke-width="4" opacity=".85"/><path d="M90 122 L100 134 L110 122" stroke="#fff" stroke-width="4" fill="none"/>`);
    if (o === "suit" || o === "tux") s.push(`<path d="M86 120 L100 170 L114 120 Z" fill="#fafafa"/>${o === "suit" ? `<path d="M96 128 L104 128 L106 164 L100 172 L94 164Z" fill="#dc2626"/>` : `<path d="M88 128 L100 134 L112 128 L112 140 L100 134 L88 140Z" fill="#111"/>`}<path d="M84 120 L100 172 L90 140 L76 132Z" fill="${BD}"/><path d="M116 120 L100 172 L110 140 L124 132Z" fill="${BD}"/><circle cx="100" cy="190" r="3" fill="${BD}"/><circle cx="100" cy="206" r="3" fill="${BD}"/><path d="M114 160 h14" stroke="#fafafa" stroke-width="3"/>`);
    if (o === "leather") s.push(`<path d="M104 120 L104 222" stroke="#9ca3af" stroke-width="2"/><path d="M80 120 L94 150 L100 124 L106 150 L120 120" fill="#1f1d1e" stroke="#4b4548" stroke-width="2"/><path d="M70 180 l20 6 M110 186 l20 -6" stroke="#9ca3af" stroke-width="2"/>`);
    if (o === "chef") s.push(`${[150, 172, 194].map(y => `<circle cx="90" cy="${y}" r="3" fill="#9ca3af"/><circle cx="110" cy="${y}" r="3" fill="#9ca3af"/>`).join("")}<path d="M84 120 h32 l-4 10 h-24z" fill="#e5e7eb"/>`);
    if (o === "astro") s.push(`<rect x="80" y="146" width="40" height="34" rx="6" fill="#cbd5e1"/><circle cx="90" cy="156" r="4" fill="#ef4444"/><circle cx="102" cy="156" r="4" fill="#22c55e"/><rect x="86" y="166" width="28" height="6" rx="3" fill="#3b82f6"/><rect x="70" y="200" width="60" height="10" rx="5" fill="#94a3b8"/>`);
    if (o === "hero") s.push(`<path d="M100 146 l6 13 14 1 -11 9 4 14 -13 -8 -13 8 4 -14 -11 -9 14 -1z" fill="#facc15" stroke="#b45309" stroke-width="1.5"/><rect x="66" y="208" width="68" height="10" rx="4" fill="#facc15"/>`);
    // arms + hands
    const armC = DRESS.includes(o) ? sk : B, glove = o === "astro" ? "#cbd5e1" : sk;
    s.push(`<path d="M66 130 Q50 150 48 212" stroke="${armC}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M134 130 Q150 150 152 212" stroke="${armC}" stroke-width="17" fill="none" stroke-linecap="round"/>`);
    s.push(`<circle cx="48" cy="218" r="9" fill="${glove}"/><circle cx="152" cy="218" r="9" fill="${glove}"/>`);
    if (F && F.over) s.push(F.over);
    if (L.acc === "mic") s.push(`<rect x="148" y="194" width="8" height="30" rx="3" fill="#1f2937"/><circle cx="152" cy="188" r="10" fill="#9ca3af"/><path d="M144 186 h16 M145 191 h14" stroke="#6b7280" stroke-width="1.5"/>`);
    if (L.acc === "camera") s.push(`<path d="M78 128 L86 172 M122 128 L114 172" stroke="#1f2937" stroke-width="2.4"/><rect x="82" y="168" width="36" height="24" rx="5" fill="#1f2937"/><circle cx="100" cy="180" r="8" fill="#60a5fa" stroke="#d1d5db" stroke-width="2.5"/><rect x="108" y="164" width="8" height="5" rx="1" fill="#1f2937"/>`);
    if (L.acc === "bouquet") s.push(`<path d="M44 222 L40 176 M48 222 L50 172 M52 222 L60 178" stroke="#16a34a" stroke-width="2.4"/>${flower(40, 172, "#f472b6", "#facc15")}${flower(52, 166, "#fff", "#f59e0b")}${flower(61, 174, "#f87171", "#fde68a")}${flower(46, 160, "#c084fc", "#fff")}<path d="M38 200 L58 200 L52 226 L44 226Z" fill="#fde68a"/>`);
    if (L.acc === "balloon") s.push(`<path d="M154 214 Q170 140 166 72" stroke="#e5e7eb" stroke-width="1.5" fill="none"/><ellipse cx="166" cy="50" rx="20" ry="24" fill="${C(L.hatC)}"/><ellipse cx="159" cy="42" rx="5" ry="8" fill="#fff" opacity=".45"/><path d="M162 73 l4 -2 4 2z" fill="${C(L.hatC)}"/>`);
    if (L.acc === "skate") s.push(`<rect x="16" y="150" width="15" height="96" rx="7.5" fill="${C(L.hatC)}"/><path d="M18 170 h11 M18 226 h11" stroke="${sh(L.hatC, .6)}" stroke-width="3"/><circle cx="23" cy="162" r="4" fill="#111"/><circle cx="23" cy="234" r="4" fill="#111"/>`);
    if (L.acc === "bag") s.push(`<path d="M146 216 Q152 196 160 216" stroke="${sh(L.hatC, .6)}" stroke-width="3" fill="none"/><rect x="140" y="214" width="30" height="26" rx="5" fill="${sh(L.hatC, .8)}"/>`);
    if (L.acc === "coffee") s.push(`<path d="M143 198 h18 l-3 26 h-12z" fill="#fff"/><rect x="142" y="196" width="20" height="5" rx="2" fill="#7c4a2a"/><rect x="144" y="208" width="16" height="6" fill="#d6a77a"/>`);
    if (L.acc === "laptop") s.push(`<rect x="28" y="188" width="44" height="30" rx="3" fill="#cbd5e1" transform="rotate(-12 50 203)"/><circle cx="50" cy="202" r="4" fill="#fff" transform="rotate(-12 50 203)"/>`);
    if (L.acc === "backpack") s.push(`<path d="M74 128 L70 190 M126 128 L130 190" stroke="${sh(L.hatC, .6)}" stroke-width="5"/>`);
    // neck, scarf, head
    s.push(`<rect x="90" y="104" width="20" height="22" rx="6" fill="${skD}"/>`);
    if (L.scarf && o !== "astro") s.push(`<path d="M76 118 Q100 132 124 118 L124 128 Q100 142 76 128Z" fill="${C(L.scarf)}"/><path d="M110 128 l8 40 l-12 0 l-4 -38Z" fill="${sh(L.scarf, .88)}"/>`);
    s.push(`<circle cx="66" cy="82" r="7" fill="${skD}"/><circle cx="134" cy="82" r="7" fill="${skD}"/><ellipse cx="100" cy="76" rx="34" ry="37" fill="${sk}"/>`);
    // face
    s.push(`<path d="M80 68 q8 -5 15 0 M105 68 q8 -5 15 0" stroke="${hrD}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    s.push(`<ellipse cx="88" cy="80" rx="5" ry="6" fill="#2a2026"/><ellipse cx="112" cy="80" rx="5" ry="6" fill="#2a2026"/><circle cx="90" cy="78" r="1.8" fill="#fff"/><circle cx="114" cy="78" r="1.8" fill="#fff"/>`);
    s.push(`<path d="M100 84 q-4 8 0 10" stroke="${sh(L.skin, .72)}" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M89 98 q11 9 22 0" stroke="#9f1239" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="80" cy="92" r="5.5" fill="#fb7185" opacity=".3"/><circle cx="120" cy="92" r="5.5" fill="#fb7185" opacity=".3"/>`);
    // front hair
    const front = L.style === "bald" ? `<path d="M66 70 q2 -8 8 -10 l0 22z M134 70 q-2 -8 -8 -10 l0 22z" fill="${hr}"/>`
      : L.style === "afro" ? `<path d="M66 70 Q70 30 100 28 Q130 30 134 70 Q120 52 100 52 Q80 52 66 70Z" fill="${hr}"/>`
      : L.style === "short" ? `<path d="M65 74 Q64 36 100 36 Q138 36 135 74 Q128 56 112 52 Q96 60 72 58 Z" fill="${hr}"/>`
      : L.style === "curly" ? `${[70, 84, 100, 116, 130].map((x, i) => `<circle cx="${x}" cy="${48 - (i === 2 ? 8 : i % 2 ? 4 : 0)}" r="14" fill="${hr}"/>`).join("")}`
      : L.style === "mohawk" ? `<path d="M66 70 q2 -8 8 -10 l0 22z M134 70 q-2 -8 -8 -10 l0 22z" fill="${hr}" opacity=".6"/><path d="M90 52 Q88 22 94 6 Q102 0 106 6 Q114 22 110 52 Z" fill="${hr}"/>`
      : L.style === "spiky" ? `<path d="M64 72 L64 46 L76 52 L78 28 L90 44 L98 20 L106 42 L118 26 L120 48 L134 40 L136 72 Q120 54 100 54 Q80 54 64 72Z" fill="${hr}"/>`
      : L.style === "pixie" ? `<path d="M64 78 Q58 34 102 34 Q142 36 136 72 Q122 48 96 58 Q80 64 64 78Z" fill="${hr}"/>`
      : L.style === "sidepart" ? `<path d="M64 84 Q58 34 100 34 Q142 34 136 84 Q134 52 118 44 Q104 62 64 84Z" fill="${hr}"/>`
      : L.style === "space" ? `<circle cx="70" cy="34" r="16" fill="${hr}"/><circle cx="130" cy="34" r="16" fill="${hr}"/><path d="M65 76 Q62 38 100 38 Q138 38 135 76 Q124 52 100 54 Q76 52 65 76Z" fill="${hr}"/>`
      : L.style === "dreads" ? `<path d="M64 76 Q62 36 100 36 Q138 36 136 76 Q126 56 100 56 Q74 56 64 76Z" fill="${hr}"/><rect x="66" y="52" width="68" height="7" rx="3.5" fill="#f59e0b"/>`
      : L.style === "bun" ? `<circle cx="100" cy="30" r="16" fill="${hr}"/><path d="M65 76 Q62 38 100 38 Q138 38 135 76 Q124 52 100 54 Q76 52 65 76Z" fill="${hr}"/>`
      : `<path d="M64 84 Q60 36 100 36 Q140 36 136 84 Q128 56 108 52 Q90 66 70 64 Z" fill="${hr}"/>`;
    s.push(hairGlow ? `<g${hairGlow}>${front}</g>` : front, `<path d="M84 42 q14 -6 28 0" stroke="rgba(255,255,255,.25)" stroke-width="3" fill="none" stroke-linecap="round"/>`);
    // glasses
    if (L.glasses === "round") s.push(`<g fill="rgba(255,255,255,.15)" stroke="#1e1e28" stroke-width="2.6"><circle cx="88" cy="80" r="10"/><circle cx="112" cy="80" r="10"/></g><path d="M98 80 h4 M78 78 l-10 -3 M122 78 l10 -3" stroke="#1e1e28" stroke-width="2.4"/>`);
    if (L.glasses === "sun") s.push(`<path d="M76 74 h22 l-2 12 q-9 6 -18 0z M102 74 h22 l-2 12 q-9 6 -18 0z" fill="#111827" stroke="#111827" stroke-width="2"/><path d="M98 76 h4" stroke="#111827" stroke-width="3"/><path d="M80 77 l6 0" stroke="rgba(255,255,255,.5)" stroke-width="2"/>`);
    if (L.glasses === "star") s.push(`${[88, 112].map(x => `<path d="M${x} 68 l3.5 7.5 8 .6 -6 5.4 2 8 -7.5 -4.2 -7.5 4.2 2 -8 -6 -5.4 8 -.6z" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>`).join("")}`);
    if (L.glasses === "heart") s.push(`${[88, 112].map(x => `<path d="M${x} 90 L${x - 10} 79 Q${x - 12} 70 ${x - 5} 70 Q${x} 70 ${x} 75 Q${x} 70 ${x + 5} 70 Q${x + 12} 70 ${x + 10} 79Z" fill="#f43f5e" stroke="#9f1239" stroke-width="1.6" opacity=".92"/>`).join("")}<path d="M98 78 h4" stroke="#9f1239" stroke-width="2.4"/>`);
    if (L.glasses === "visor") s.push(`<rect x="68" y="71" width="64" height="15" rx="7.5" fill="#22d3ee" opacity=".85" filter="url(#${id}gl)"><animate attributeName="opacity" values=".6;.95;.6" dur="1.6s" repeatCount="indefinite"/></rect><rect x="74" y="74" width="20" height="3" rx="1.5" fill="#fff" opacity=".7"/>`);
    // hats
    const hc = C(L.hatC), hcD = sh(L.hatC, .8);
    const H = { beanie: `<path d="M64 66 Q64 26 100 26 Q136 26 136 66Z" fill="${hc}"/><rect x="62" y="58" width="76" height="14" rx="7" fill="${hcD}"/><circle cx="100" cy="22" r="10" fill="${hc}"/>`,
      cap: `<path d="M66 60 Q66 28 100 28 Q134 28 134 60Z" fill="${hc}"/><path d="M98 58 Q140 52 158 62 Q130 68 98 64Z" fill="${hcD}"/>`,
      earmuff: `<path d="M68 76 Q66 30 100 30 Q134 30 132 76" stroke="${hcD}" stroke-width="6" fill="none"/><circle cx="66" cy="82" r="13" fill="${hc}"/><circle cx="134" cy="82" r="13" fill="${hc}"/>`,
      headphones: `<path d="M66 80 Q64 28 100 28 Q136 28 134 80" stroke="#1e1e28" stroke-width="8" fill="none"/><rect x="56" y="68" width="18" height="28" rx="8" fill="${hc}"/><rect x="126" y="68" width="18" height="28" rx="8" fill="${hc}"/>`,
      chefhat: `<rect x="72" y="30" width="56" height="26" fill="#fafafa"/><circle cx="80" cy="24" r="16" fill="#fafafa"/><circle cx="100" cy="16" r="18" fill="#fafafa"/><circle cx="120" cy="24" r="16" fill="#fafafa"/><rect x="70" y="48" width="60" height="12" rx="4" fill="#e5e7eb"/>`,
      santa: `<path d="M64 60 Q90 4 150 28 Q118 30 136 60Z" fill="#dc2626"/><rect x="60" y="54" width="80" height="14" rx="7" fill="#fff"/><circle cx="150" cy="30" r="9" fill="#fff"/>`,
      crown: `<path d="M68 56 L68 22 L84 38 L100 14 L116 38 L132 22 L132 56Z" fill="#facc15" stroke="#b45309" stroke-width="2"/><circle cx="100" cy="42" r="5" fill="#e11d48"/><circle cx="82" cy="46" r="3.5" fill="#3b82f6"/><circle cx="118" cy="46" r="3.5" fill="#22c55e"/>`,
      beret: `<ellipse cx="94" cy="44" rx="42" ry="16" fill="${hc}"/><path d="M62 52 Q100 64 134 50" stroke="${hcD}" stroke-width="5" fill="none"/><circle cx="96" cy="28" r="4" fill="${hcD}"/>`,
      cowboy: `<ellipse cx="100" cy="54" rx="64" ry="12" fill="#92400e"/><path d="M70 54 Q66 14 86 18 Q100 28 114 18 Q134 14 130 54Z" fill="#b45309"/><rect x="70" y="42" width="60" height="7" fill="#451a03"/>`,
      flowers: `<path d="M66 60 Q100 30 134 60" stroke="#16a34a" stroke-width="3" fill="none"/>${[[66, 58, "#f472b6"], [76, 46, "#fff"], [88, 39, "#facc15"], [100, 36, "#f87171"], [112, 39, "#c084fc"], [124, 46, "#fff"], [134, 58, "#f472b6"]].map(([x, y, c]) => `<g transform="translate(${x} ${y}) scale(1.6) translate(${-x} ${-y})">${flower(x, y, c, "#f59e0b")}</g>`).join("")}`,
      cat: `<path d="M68 58 Q100 30 132 58" stroke="${hcD}" stroke-width="5" fill="none"/><path d="M66 54 L68 18 L92 40Z M134 54 L132 18 L108 40Z" fill="${hc}"/><path d="M72 46 L73 28 L86 40Z M128 46 L127 28 L114 40Z" fill="#fda4af"/>`,
      tiara: `<path d="M70 52 Q100 40 130 52 L126 40 L114 44 L100 22 L86 44 L74 40Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><circle cx="100" cy="34" r="4.5" fill="#38bdf8"/><circle cx="84" cy="44" r="2.5" fill="#f472b6"/><circle cx="116" cy="44" r="2.5" fill="#f472b6"/>${sparkles("#fff", 0)}`,
      halo: `<ellipse cx="100" cy="16" rx="32" ry="9" fill="none" stroke="#fde047" stroke-width="5" filter="url(#${id}gl)"><animate attributeName="stroke-opacity" values=".6;1;.6" dur="2s" repeatCount="indefinite"/></ellipse>`,
      wizard: `<path d="M60 60 L104 -8 L140 60Z" fill="#4c1d95"/><ellipse cx="100" cy="60" rx="50" ry="9" fill="#5b21b6"/><path d="M90 30 l3 6 6 .5 -4.5 4 1.5 6 -6 -3.4 -6 3.4 1.5 -6 -4.5 -4 6 -.5z M114 44 l2 4 4 .3 -3 2.7 1 4 -4 -2.3 -4 2.3 1 -4 -3 -2.7 4 -.3z" fill="#fde047"/>` };
    if (L.hat && H[L.hat]) s.push(H[L.hat]);
    if (o === "astro" && L.hat === "none") s.push(`<circle cx="100" cy="76" r="50" fill="rgba(186,230,253,.25)" stroke="#e2e8f0" stroke-width="5"/><path d="M70 50 q10 -14 26 -16" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>`);
    return `<svg viewBox="0 -14 200 346" class="wd-svg" role="img" aria-label="Твій герой">${s.join("")}</svg>`;
  }

  /* ---------- advice: real next steps for her level and progress ---------- */
  function advice(needC, needS) {
    const G = A.GAME, out = []; let lvl = "A1"; try { lvl = (A.gLevel && A.gLevel()) || "A1"; } catch (e) {}
    const ts = (G && G.tasks && G.tasks()[lvl]) || [], us = G ? G.unitStars : () => 0, op = G ? G.taskOpen : () => true;
    const next = ts.filter(t => op(t) && us(t) < 1).slice(0, 2), low = ts.filter(t => us(t) >= 1 && us(t) < 3).sort((a, b) => us(a) - us(b)).slice(0, 2);
    let due = 0; try { due = A.dueWords().length; } catch (e) {}
    const d = (A.S.days || {})[A.today()] || {}, goalLeft = Math.max(0, (A.S.goal || 15) - (d.rev || 0));
    if (needC > 0) {
      for (const t of next) out.push({ i: "🏠", t: `Завдання ${t.n}: ${t.kind} «${t.title}»`, s: `${lvl} · нове, до 17 🪙 і до 3 ★`, go: () => openTask(t.id) });
      if (!d.goalPaid && goalLeft > 0) out.push({ i: "🎯", t: `Мета на день: повтори ще ${goalLeft} ${goalLeft === 1 ? "слово" : "слів"}`, s: due ? `+5 🪙 · зараз чекають ${due} слів` : "+5 🪙", go: () => A.go("review") });
      out.push({ i: "🎄", t: "Ігри в центральному парку", s: "«Розслідування» до 12 🪙, «Прикрась» до 10 🪙", go: () => { close(); A.PARK && A.PARK.play("case"); } });
      out.push({ i: "❓", t: "Жителі міста зі знаком «?»", s: "5 питань · до 20 🪙 за кожного", go: () => { close(); A.go("play"); } });
    }
    if (needS > 0) {
      for (const t of low) out.push({ i: "★", t: `Покращ завдання ${t.n} «${t.title}»`, s: `зараз ${"★".repeat(us(t))}${"☆".repeat(3 - us(t))} · пройди без помилок, і зірок стане більше`, go: () => openTask(t.id) });
      for (const t of next) if (!out.some(x => x.t.includes(`Завдання ${t.n}:`))) out.push({ i: "🏠", t: `Завдання ${t.n}: ${t.kind} «${t.title}»`, s: `${lvl} · до 3 ★ за раз`, go: () => openTask(t.id) });
    }
    return { lvl, list: out.slice(0, 5) };
  }
  function openTask(id) { close(); A.go("play"); setTimeout(() => { try { A.GAME.openTask(id); } catch (e) {} }, 700); }

  /* ---------- the wardrobe screen ---------- */
  let ov = null, draft = null, tab = "outfit", ctab = "skin";
  function close() { if (ov) { ov.remove(); ov = null; } }
  function cost(L) { let c = 0, s = 0; const need = []; for (const k of Object.keys(ITEMS)) { const it = find(k, L[k]); if (!it || ownedOk(k, L[k])) continue; const p = it[2]; if (typeof p === "number") { c += p; need.push([k, it]); const rr = A.ECON ? A.ECON.reqRank(p) : 0; if (rr) s = Math.max(s, A.ECON.RANKS[rr][0]); } else { s = Math.max(s, p.s); need.push([k, it]); } } return { c, s, need }; }
  function open() { draft = cur(); close(); ov = document.createElement("div"); ov.id = "wdOv"; document.body.appendChild(ov); draw(); }
  function draw() {
    const g = st(), sT = starsTotal(), cs = cost(draft), changed = JSON.stringify(draft) !== JSON.stringify(cur());
    const priceTag = (k, it) => { const p = it[2]; if (!p) return `<em class="free">безкоштовно</em>`; if (typeof p === "number") return st().owned[k + ":" + it[0]] || st().owned[it[0]] ? `<em class="own">твоє ✓</em>` : (A.ECON && A.ECON.locked(p) ? `<em class="rk">🔒 ${A.ECON.locked(p)[1]} · ${p} 🪙</em>` : `<em>${p} 🪙</em>`); return sT >= p.s ? `<em class="own">★ відкрито</em>` : `<em class="star">🔒 ${p.s} ★</em>`; };
    let grid = "";
    if (tab === "colors") grid = `<div class="wd-ctabs">${CTABS.map(([k, t]) => `<button class="${ctab === k ? "on" : ""}" data-ct="${k}">${t}</button>`).join("")}</div><div class="wd-sw">${COL[ctab].map((c, i) => `<button class="${JSON.stringify(draft[ctab]) === JSON.stringify(c) ? "sel" : ""}" data-ci="${i}" style="background:${c ? C(c) : "repeating-linear-gradient(45deg,#555 0 4px,#333 4px 8px)"}" aria-label="${c ? "колір " + (i + 1) : "без шарфа"}"></button>`).join("")}</div>`;
    else grid = `<div class="wd-scroll">` + (tab === "style" ? ["style", "hfx"] : [tab]).map(k => `${k === "hfx" ? `<h4 class="wd-h4">✨ Колір-ефект: золоте, срібне, райдужне, світне</h4>` : ""}<div class="wd-items">${ITEMS[k].map(it => { const L = Object.assign({}, draft, { [k]: it[0] }, k === "hat" ? {} : { hat: "none" }); return `<button class="wd-it ${draft[k] === it[0] ? "sel" : ""} ${ownedOk(k, it[0]) ? "" : "lock"}" data-k="${k}" data-it="${it[0]}"><span class="wd-mini">${hero(L)}</span><b>${esc(it[1])}</b>${priceTag(k, it)}</button>`; }).join("")}</div>`).join("") + `</div>`;
    ov.innerHTML = `<div class="wd-top"><button class="wd-x" type="button" aria-label="Закрити гардероб">✕</button><div class="wd-tt"><b>👕 Гардероб</b><small>Приміряй що завгодно безкоштовно. Платиш лише тоді, коли натискаєш «Зберегти».</small></div><div class="wd-bal"><span>🪙 ${g.coins || 0}</span><span>★ ${sT}</span></div></div>
      <div class="wd-main"><div class="wd-stage"><div class="wd-doors"><i></i><i></i></div><div class="wd-rail"></div><div class="wd-hero">${hero(draft)}</div><div class="wd-mirror">${changed ? "Примірка" : "Зараз на тобі"}</div></div>
        <div class="wd-side"><div class="wd-tabs">${TABS.map(([k, t]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}">${t}</button>`).join("")}</div>${grid}</div></div>
      <div class="wd-bar"><div class="wd-sum">${cs.need.length ? `До сплати: ${cs.c ? `<b>${cs.c} 🪙</b>` : ""}${cs.c && cs.s ? " і " : ""}${cs.s ? `<b>${cs.s} ★</b> (зірки не витрачаються, їх треба набрати)` : ""}` : changed ? "Усе безкоштовно або вже твоє" : "Обери річ, щоб приміряти"}</div>
        <div class="wd-btns"><button class="btn ghost" id="wdReset" ${changed ? "" : "disabled"}>Скинути примірку</button><button class="btn accent" id="wdSave" ${changed ? "" : "disabled"}>Зберегти</button></div></div><div class="wd-msg" id="wdMsg" hidden></div>`;
    ov.querySelector(".wd-x").onclick = close;
    ov.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    ov.querySelectorAll("[data-ct]").forEach(b => b.onclick = () => { ctab = b.dataset.ct; draw(); });
    ov.querySelectorAll("[data-ci]").forEach(b => b.onclick = () => { draft[ctab] = COL[ctab][+b.dataset.ci]; draw(); });
    ov.querySelectorAll("[data-it]").forEach(b => b.onclick = () => { draft[b.dataset.k || tab] = b.dataset.it; if (tab === "outfit" && b.dataset.it === "astro" && draft.hat !== "none") draft.hat = "none"; draw(); });
    $("#wdReset").onclick = () => { draft = cur(); draw(); };
    $("#wdSave").onclick = save;
  }
  const $ = s => ov.querySelector(s);
  function save() {
    const g = st(), cs = cost(draft), sT = starsTotal(), needC = Math.max(0, cs.c - (g.coins || 0)), needS = Math.max(0, cs.s - sT);
    if (needC || needS) { const a = advice(needC, needS), m = $("#wdMsg");
      m.hidden = false; m.innerHTML = `<div class="wd-mbox"><button class="wd-x sm" type="button" aria-label="Закрити">✕</button><h3>Поки не вистачає ${needC ? `<b>${needC} 🪙</b>` : ""}${needC && needS ? " і " : ""}${needS ? `<b>${needS} ★</b>` : ""}</h3>
        <p>Ось що дасть їх найшвидше, з урахуванням твого рівня <b>${a.lvl}</b> і того, що ти вже пройшла:</p>
        <div class="wd-adv">${a.list.map((x, i) => `<button data-a="${i}"><i>${x.i}</i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em>›</em></button>`).join("") || "<p>Пройди наступне завдання в місті.</p>"}</div>
        <p class="wd-note">Примірку збережено в гардеробі, вона нікуди не зникне. Повернись, коли набереш потрібне.</p></div>`;
      m.querySelector(".wd-x").onclick = () => { m.hidden = true; };
      m.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { try { localStorage.setItem("lana-wd-draft", JSON.stringify(draft)); } catch (e) {} a.list[+b.dataset.a].go(); });
      return; }
    for (const [k, it] of cs.need) if (typeof it[2] === "number") { g.coins -= it[2]; g.owned[k + ":" + it[0]] = 1; }
    g.look = JSON.parse(JSON.stringify(draft)); A.persist(); apply(); try { localStorage.removeItem("lana-wd-draft"); } catch (e) {}
    try { A.GAME.hudStats(); } catch (e) {} try { A.refreshChrome(); } catch (e) {}
    A.toast(cs.c ? `Збережено! −${cs.c} 🪙` : "Збережено! Тепер ти так виглядаєш у місті"); draw();
  }
  const open0 = open; function openW() { open0(); try { const d = JSON.parse(localStorage.getItem("lana-wd-draft") || "null"); if (d) { draft = Object.assign(cur(), d); draw(); } } catch (e) {} }
  /* the same "what to do to get it" window, usable from anywhere (mascots, shop) */
  function need(needC, needS, what) { const a = advice(needC, needS), m = document.createElement("div"); m.className = "wd-msg"; m.style.position = "fixed"; m.style.zIndex = 260;
    m.innerHTML = `<div class="wd-mbox"><button class="wd-x sm" type="button" aria-label="Закрити">✕</button><h3>${what ? esc(what) + ": " : ""}не вистачає ${needC ? `<b>${needC} 🪙</b>` : ""}${needC && needS ? " і " : ""}${needS ? `<b>${needS} ★</b>` : ""}</h3>
      <p>Ось що дасть їх найшвидше, з урахуванням твого рівня <b>${a.lvl}</b> і того, що ти вже пройшла:</p><div class="wd-adv">${a.list.map((x, i) => `<button data-a="${i}"><i>${x.i}</i><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><em>›</em></button>`).join("")}</div>${needS ? `<p class="wd-note">Зірки дають тільки завдання в місті: 1★ пройдено, 2★ майже без помилок, 3★ ідеально. Кожне завдання можна переробити, щоб зірок стало більше.</p>` : ""}</div>`;
    document.body.appendChild(m); const cl = () => m.remove(); m.querySelector(".wd-x").onclick = cl; m.onclick = e => { if (e.target === m) cl(); };
    m.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { cl(); a.list[+b.dataset.a].go(); }); }
  A.WARDROBE = { open: openW, close, apply, need, stars: starsTotal, hero: () => hero(cur()) };
  try { apply(); } catch (e) {}

  const css = document.createElement("style"); css.textContent = `
  .wd-h4 { margin: 14px 2px 8px; font-size: 14px; font-weight: 700; opacity: .9; }
  #wdOv { position: fixed; inset: 0; z-index: 210; display: flex; flex-direction: column; color: #fff; font-family: Inter, system-ui, sans-serif; background: radial-gradient(circle at 30% 20%, #4c3a6e, #1a1426 60%, #0f0c17); }
  .wd-top { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: rgba(0,0,0,.25); }
  .wd-x { width: 40px; height: 40px; flex-shrink: 0; border-radius: 50%; border: 1px solid rgba(255,255,255,.3); background: rgba(255,255,255,.12); color: #fff; font-size: 17px; cursor: pointer; } .wd-x:hover { background: #ef4444; } .wd-x.sm { position: absolute; top: 10px; right: 10px; width: 34px; height: 34px; }
  .wd-tt { flex: 1; min-width: 0; display: flex; flex-direction: column; } .wd-tt b { font-size: 18px; } .wd-tt small { opacity: .8; font-size: 12.5px; }
  .wd-bal { display: flex; gap: 6px; } .wd-bal span { background: #fde68a; color: #422006; font-weight: 800; border-radius: 999px; padding: 6px 11px; font-size: 14px; white-space: nowrap; }
  .wd-main { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(260px, 38%) 1fr; gap: 14px; padding: 14px; }
  .wd-stage { position: relative; border-radius: 22px; overflow: hidden; background: linear-gradient(180deg, #7c4a2a, #5b3520); box-shadow: inset 0 0 0 10px #4a2a18, inset 0 0 40px rgba(0,0,0,.5); display: flex; align-items: flex-end; justify-content: center; min-height: 0; }
  .wd-doors i { position: absolute; top: 0; bottom: 0; width: 16%; background: linear-gradient(90deg, #8b5a36, #6b4026); box-shadow: inset 0 0 0 4px #4a2a18; } .wd-doors i:first-child { left: 0; } .wd-doors i:last-child { right: 0; }
  .wd-rail { position: absolute; top: 9%; left: 16%; right: 16%; height: 6px; border-radius: 3px; background: linear-gradient(#e5e7eb, #9ca3af); }
  .wd-rail::before, .wd-rail::after { content: ""; position: absolute; top: 4px; width: 26px; height: 40px; border: 3px solid #d1d5db; border-bottom: 0; border-radius: 13px 13px 0 0; } .wd-rail::before { left: 6%; } .wd-rail::after { right: 6%; }
  .wd-hero { position: relative; z-index: 1; width: min(78%, 340px); margin-bottom: 4%; } .wd-svg { width: 100%; display: block; filter: drop-shadow(0 10px 20px rgba(0,0,0,.35)); }
  .wd-mirror { position: absolute; top: 14px; left: 50%; transform: translateX(-50%); z-index: 2; background: rgba(0,0,0,.45); border-radius: 999px; padding: 5px 12px; font-size: 12.5px; font-weight: 600; }
  .wd-main > * { min-width: 0; }
  .wd-side { min-height: 0; display: flex; flex-direction: column; gap: 10px; }
  .wd-tabs, .wd-ctabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; flex-shrink: 0; } .wd-tabs::-webkit-scrollbar, .wd-ctabs::-webkit-scrollbar { display: none; }
  .wd-tabs button, .wd-ctabs button { flex: none; padding: 9px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.07); color: #fff; font: 600 13.5px Inter, sans-serif; cursor: pointer; }
  .wd-tabs button.on, .wd-ctabs button.on { background: #a78bfa; color: #1b1530; border-color: transparent; }
  .wd-scroll { flex: 1; min-height: 0; overflow: auto; padding-bottom: 6px; } .wd-items { display: grid; grid-template-columns: repeat(auto-fill, minmax(128px, 1fr)); gap: 10px; align-content: start; padding-bottom: 6px; }
  .wd-it { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 6px 10px; border-radius: 16px; border: 2px solid transparent; background: rgba(255,255,255,.08); color: #fff; cursor: pointer; font: inherit; }
  .wd-it:hover { background: rgba(255,255,255,.14); } .wd-it.sel { border-color: #fde68a; background: rgba(253,230,138,.14); } .wd-it.lock .wd-mini { opacity: .75; }
  .wd-mini { width: 74px; height: 112px; overflow: hidden; display: block; } .wd-mini .wd-svg { filter: none; }
  .wd-it b { font-size: 12.5px; text-align: center; line-height: 1.2; } .wd-it em { font-style: normal; font-size: 11.5px; font-weight: 700; color: #fde68a; } .wd-it em.free { color: #86efac; } .wd-it em.rk { color: #c4b5fd; font-size: 10.5px; } .wd-it em.own { color: #86efac; } .wd-it em.star { color: #f9a8d4; }
  .wd-sw { display: flex; flex-wrap: wrap; gap: 10px; } .wd-sw button { width: 46px; height: 46px; border-radius: 50%; border: 3px solid rgba(255,255,255,.25); cursor: pointer; } .wd-sw button.sel { border-color: #fde68a; box-shadow: 0 0 0 3px rgba(253,230,138,.4); }
  .wd-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; background: rgba(0,0,0,.3); flex-wrap: wrap; } .wd-sum { flex: 1; min-width: 200px; font-size: 14px; } .wd-sum b { color: #fde68a; } .wd-btns { display: flex; gap: 8px; }
  .wd-msg { position: absolute; inset: 0; z-index: 5; background: rgba(0,0,0,.55); display: grid; place-items: center; padding: 16px; }
  .wd-msg[hidden] { display: none; }
  .wd-mbox { position: relative; width: min(520px, 100%); max-height: 90vh; overflow: auto; background: #241b36; border: 1px solid rgba(255,255,255,.18); border-radius: 22px; padding: 20px 18px 16px; box-shadow: 0 30px 80px rgba(0,0,0,.6); }
  .wd-mbox h3 { margin: 0 40px 8px 0; font-size: 19px; } .wd-mbox h3 b { color: #fde68a; } .wd-mbox p { margin: 6px 0; font-size: 14px; opacity: .9; } .wd-note { font-size: 12.5px !important; opacity: .7 !important; }
  .wd-adv { display: flex; flex-direction: column; gap: 8px; margin: 10px 0; } .wd-adv button { display: flex; align-items: center; gap: 12px; text-align: left; padding: 10px 12px; border-radius: 14px; border: 1px solid rgba(255,255,255,.14); background: rgba(255,255,255,.07); color: #fff; cursor: pointer; font: inherit; }
  .wd-adv button:hover { background: rgba(255,255,255,.14); } .wd-adv i { font-style: normal; font-size: 22px; width: 28px; text-align: center; } .wd-adv span { flex: 1; display: flex; flex-direction: column; } .wd-adv small { opacity: .75; font-size: 12.5px; } .wd-adv em { font-style: normal; opacity: .6; font-size: 20px; }
  @media (max-width: 760px) { .wd-main { grid-template-columns: 1fr; grid-template-rows: 38vh minmax(0, 1fr); gap: 10px; padding: 10px; } .wd-hero { width: auto; height: 92%; } .wd-hero .wd-svg { height: 100%; width: auto; }
    .wd-tt small { display: none; } .wd-items { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; } .wd-mini { width: 60px; height: 92px; } .wd-bar { padding: 10px 12px; } .wd-btns { width: 100%; } .wd-btns .btn { flex: 1; } }
  `; document.head.appendChild(css);
})();
