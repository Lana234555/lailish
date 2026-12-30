/* Living isometric city diorama on a floating tile (background of the platform).
   - Sky follows the viewer's real clock: sunrise, sunset, sun and moon arcs (moon phase), stars, clouds.
   - Seasons from the real date: winter snow, spring blossom, summer green, autumn leaves.
   - Holidays: St Nicholas (1-19 Dec), Christmas & New Year, Valentine's, Halloween, Ukraine's Independence Day.
   - Houses of different shapes: gable, hip, flat with gardens / domes, setbacks, round towers; balconies, drainpipes.
   - Traffic rules: lights, zebras, stop lines, centre lines, signs; cars stop on red, pedestrians cross on green.
   - People at work: cook, florist, baker, street musician, road workers, window cleaner, mural painter, sweeper / snow shoveller.
   Canvas 2D, no libraries. window.CITY_DATE (ISO string) can override the clock for testing. */
window.makeCity = function (cv) {
  /* newbie test 12-18: pin labels that would sit under the city HUD card (.g-stats) are not drawn (they read as cut-off text) */
  /* QA 12-29: map labels never overlap each other or sit under the city's own HUD (chips, hint, mission tags) */
  let avV = [], avT = 0, LBL = [];
  const avoidR = () => { const n = performance.now(); if (n - avT > 400) { avT = n; const cv = document.getElementById("city"), cr = cv ? cv.getBoundingClientRect() : { left: 0, top: 0 };
      avV = [...document.querySelectorAll(".g-stats, #gMore, #slChips button, #nbHint, .sl-pin")].filter(e => e.offsetParent !== null || getComputedStyle(e).position === "fixed").filter(e => getComputedStyle(e).visibility !== "hidden").map(e => { const r = e.getBoundingClientRect(); return r.width ? [r.left - cr.left - 3, r.top - cr.top - 3, r.right - cr.left + 3, r.bottom - cr.top + 3] : null; }).filter(Boolean); } return avV; };
  const lblFree = (x, y, w, h) => { const a = [x, y, x + w, y + h], hit = b => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; if (avoidR().some(hit) || LBL.some(hit)) return false; LBL.push(a); return true; };
  let hudBv = 0, hudBt = 0; const hudB = () => { const n = performance.now(); if (n - hudBt > 500) { hudBt = n; const e = document.querySelector(".g-stats"), r = e && e.offsetParent !== null ? e.getBoundingClientRect() : null; hudBv = r ? r.bottom + 4 : 0; } return hudBv; };
  let cx = cv.getContext("2d"); const CX0 = cx;
  let W = 0, H = 0, dpr = 1, raf = 0, dim = false, held = false, mode = "auto", mx = 0, my = 0, lastDraw = 0;
  const t0 = performance.now();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = a => a[(rnd() * a.length) | 0];
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sm = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  const KIDC = [[220, 38, 38], [59, 130, 246], [250, 204, 21], [34, 197, 94], [168, 85, 247], [244, 114, 182]];
  const mixC = (a, b, k) => a.map((v, i) => Math.round(lerp(v, b[i], k)));
  const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const nowDate = () => window.CITY_DATE ? new Date(window.CITY_DATE) : new Date();

  /* ---------- calendar: season and holidays (from the real date) ---------- */
  function calendar() {
    const d = nowDate(), m = d.getMonth(), day = d.getDate(), md = (m + 1) * 100 + day, h = d.getHours() + d.getMinutes() / 60;
    const season = m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "autumn";
    const nik = md >= 1201 && md <= 1207, xmas = md >= 1220 || md <= 107; // St Nicholas week only (Lana: the day has passed, then weekly heroes)
    const hero = weekHero(d);
    return { hero, season, snow: season === "winter", nik, nikDay: md === 1206 || md === 1205 || md === 1219, xmas, festive: md >= 1201 || md <= 107,
      newyear: (md === 1231 && h >= 20) || (md === 101 && h < 3), valentine: md >= 210 && md <= 214, halloween: md >= 1025 && md <= 1031, indep: md >= 820 && md <= 824, year: d.getFullYear() + (m === 11 ? 1 : 0) };
  }
  /* heroes of the week: after St Nicholas a new hero comes every Monday and stays for a week (tasks for them live in game.js) */
  const HEROES = [
    { id: "ava", name: "Explorer Ava", emo: "🧭", coat: [22, 163, 74], hat: "cap", hatC: [234, 179, 8], style: "pony", hair: [150, 60, 40] },
    { id: "otto", name: "Inventor Otto", emo: "💡", coat: [234, 88, 12], hat: "headphones", hatC: [59, 130, 246], glasses: true, style: "curly", hair: [226, 190, 120] },
    { id: "nova", name: "DJ Nova", emo: "🎧", coat: [168, 85, 247], hat: "headphones", hatC: [236, 72, 153], style: "afro", hair: [30, 26, 26] },
    { id: "iris", name: "Painter Iris", emo: "🎨", coat: [236, 72, 153], hat: "beanie", hatC: [250, 204, 21], style: "bob", hair: [92, 58, 36] },
    { id: "max", name: "Detective Max", emo: "🔍", coat: [120, 100, 80], hat: "cap", hatC: [70, 60, 50], style: "short", hair: [46, 32, 28] },
    { id: "zoe", name: "Astronaut Zoe", emo: "🚀", coat: [226, 232, 240], hat: "beanie", hatC: [59, 130, 246], style: "braids", hair: [30, 26, 26] },
    { id: "kofi", name: "Zookeeper Kofi", emo: "🦒", coat: [161, 98, 7], hat: "cap", hatC: [22, 101, 52], style: "short", hair: [20, 20, 24] },
    { id: "wren", name: "Weather Wizard Wren", emo: "🌦️", coat: [37, 99, 235], hat: "beanie", hatC: [255, 255, 255], beard: true, style: "bald", hair: [200, 200, 200] },
    { id: "bella", name: "Coach Bella", emo: "⚽", coat: [220, 38, 38], hat: "cap", hatC: [255, 255, 255], style: "pony", hair: [226, 190, 120] },
    { id: "hana", name: "Doctor Hana", emo: "🩺", coat: [240, 249, 255], hat: null, glasses: true, style: "bun", hair: [30, 26, 26] },
    { id: "theo", name: "Librarian Theo", emo: "📚", coat: [91, 33, 182], hat: null, glasses: true, style: "curly", hair: [92, 58, 36] },
    { id: "rosa", name: "Farmer Rosa", emo: "🍎", coat: [21, 128, 61], hat: "cap", hatC: [250, 204, 21], style: "braids", hair: [150, 60, 40] },
    { id: "jack", name: "Pilot Jack", emo: "✈️", coat: [30, 58, 138], hat: "cap", hatC: [30, 58, 138], style: "short", hair: [170, 110, 60] },
    { id: "pearl", name: "Captain Pearl", emo: "⚓", coat: [14, 116, 144], hat: "cap", hatC: [255, 255, 255], style: "long", hair: [226, 190, 120] },
    { id: "bolt", name: "Robot Bolt", emo: "🤖", coat: [148, 163, 184], hat: "hard", hatC: [148, 163, 184], style: "bald", hair: [148, 163, 184], skin: [203, 213, 225] },
    { id: "lia", name: "Designer Lia", emo: "👗", coat: [244, 114, 182], hat: "beanie", hatC: [168, 85, 247], style: "long", hair: [46, 32, 28] }
  ], WINTER_HEROES = [
    { id: "jingle", name: "Elf Jingle", emo: "🎁", coat: [22, 163, 74], hat: "santa", hatC: [22, 163, 74], style: "short", hair: [226, 190, 120], winter: true },
    { id: "yuki", name: "Snowmaker Yuki", emo: "❄️", coat: [125, 211, 252], hat: "earmuff", hatC: [255, 255, 255], style: "long", hair: [240, 240, 250], winter: true },
    { id: "nora", name: "New Year Nora", emo: "🎆", coat: [250, 204, 21], hat: "crown", hatC: [250, 204, 21], style: "bob", hair: [30, 26, 26], winter: true }
  ];
  function weekHero(d) { d = d || nowDate(); const c = (() => { const m = d.getMonth(), day = d.getDate(), md = (m + 1) * 100 + day; return { nik: md >= 1201 && md <= 1207, xmas: md >= 1220 || md <= 107 }; })();
    if (c.nik) return null; const wk = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 3) / 7), mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
    const h = c.xmas ? WINTER_HEROES[wk % WINTER_HEROES.length] : HEROES[wk % HEROES.length], end = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
    return Object.assign({ week: wk, from: mon, to: end }, h); }
  let CAL = calendar();

  /* ---------- world layout (units: 1 = about one storey) ---------- */
  const WS = 40, RC = [13, 27], RH = 1.7, ZO = RH + .7, STOP = RH + 1.4, FH = .9;
  const BR = [[.4, 11.3], [14.7, 25.3], [28.7, 39.6]];
  const BRICK = [[146, 58, 48], [122, 48, 44], [164, 82, 60], [206, 170, 130], [108, 70, 64], [86, 104, 100], [138, 66, 64], [214, 190, 150], [92, 104, 118], [176, 104, 78], [196, 120, 80], [132, 92, 84]];
  const ROOF = [[40, 66, 70], [176, 84, 58], [74, 140, 120], [70, 88, 140], [150, 62, 46], [118, 64, 96], [196, 144, 62], [44, 70, 78], [190, 100, 70], [86, 120, 160]];
  const XLC = [[255, 210, 90], [255, 70, 90], [80, 200, 255], [90, 235, 130], [255, 120, 210], [180, 140, 255], [255, 160, 60]];
  const RINKC = [[236, 72, 153], [59, 130, 246], [250, 204, 21], [34, 197, 94], [168, 85, 247], [249, 115, 22], [14, 165, 233], [239, 68, 68]];
  const NEON = [[94, 234, 212], [244, 114, 182], [255, 170, 70], [167, 139, 250], [125, 211, 252], [255, 96, 96]];
  const SHOP = ["CAFÉ", "BOOKS", "VINYL", "PIZZA", "ART", "24/7", "MUSIC", "BAKERY", "FLOWERS", "STUDIO", "DINER", "TEA"];
  const BILL = ["ENGLISH", "HELLO!", "LEARN", "SPEAK UP", "LISTEN", "WORDS", "LIVE"];
  const AWN = [[200, 60, 60], [44, 130, 130], [230, 200, 150], [60, 90, 150], [214, 110, 60]];
  const buildings = [], trees = [], bushes = [], lamps = [], tlights = [], signs = [], cars = [], walkers = [], grass = [], benches = [], jobs = [];
  let bid = 0;
  const PARK = [1, 0];
  let pond = null, bigTree = null, hill = null, rink = null; const drifts = [], lanterns = [];

  BR.forEach((rx, ix) => BR.forEach((ry, iy) => {
    const [bx0, bx1] = rx, [by0, by1] = ry, lx0 = bx0 + 1.1, lx1 = bx1 - 1.1, ly0 = by0 + 1.1, ly1 = by1 - 1.1;
    grass.push([lx0, ly0, lx1, ly1]); for (const [dx, dy] of [[bx0 + .5, by1 - .45], [bx1 - .45, by1 - .5], [bx1 - .5, by0 + .45], [(bx0 + bx1) / 2 + .8, by1 - .4]]) drifts.push({ x: dx, y: dy, r: .32 + ((dx * 7 + dy * 3) % 1) * .14, h: .24 });
    if (ix === PARK[0] && iy === PARK[1]) {
      const tN = trees.length, bN = bushes.length;
      pond = { x: (lx0 + lx1) / 2 + 1.2, y: (ly0 + ly1) / 2 + .8, r: 2.1 };
      hill = { x: lx0 + 2.3, y: ly0 + 2.3, r: 1.9, h: 1.6, x0: lx0, x1: lx1, y0: ly0, y1: ly1 };
      bigTree = { x: lx0 + 2.2, y: ly1 - 2, s: 2.2, evergreen: true, big: true, p: 0, c: [40, 110, 80] };
      for (let k = 0; k < 24; k++) { const x = lerp(lx0 + .4, lx1 - .4, rnd()), y = lerp(ly0 + .4, ly1 - .4, rnd()); if (Math.hypot(x - pond.x, y - pond.y) < pond.r + .8 || Math.hypot(x - bigTree.x, y - bigTree.y) < 3.3) continue; if (Math.abs(x - (lx0 + lx1) / 2 + 1.5) < .6 || Math.abs(y - (ly0 + ly1) / 2 - 2) < .6) continue; trees.push(mkTree(x, y, .8 + rnd() * .5)); }
      trees.push(bigTree);
      for (let k = 0; k < 40; k++) bushes.push({ x: lerp(lx0, lx1, rnd()), y: lerp(ly0, ly1, rnd()), r: .25 + rnd() * .2, c: rnd() < .45 ? pick([[255, 150, 190], [255, 220, 110], [200, 160, 255], [255, 120, 100]]) : null, flower: true });
      { const far = o => Math.hypot(o.x - hill.x, o.y - hill.y) > hill.r + 1.3; for (const arr of [trees, bushes]) for (let q = arr.length - 1; q >= 0; q--) if (arr[q] !== bigTree && !far(arr[q])) arr.splice(q, 1); }
      benches.push([pond.x - pond.r - .6, pond.y], [pond.x, pond.y + pond.r + .6]);
      jobs.push({ k: "garden", x: bigTree.x + 1.3, y: bigTree.y + 1.1 }, { k: "snowman", x: lx1 - 1.2, y: ly0 + 1.4 }, { k: "skater", x: pond.x, y: pond.y });
      if (CAL.snow) { // winter: a real ice rink with boards, lights and an entrance arch replaces the frozen pond
        rink = { x: lx1 - 1.85, y: ly0 + 2.6, rx: 1.75, ry: 2.45 };
        const inR = (o, m) => Math.abs(o.x - rink.x) < rink.rx + m && Math.abs(o.y - rink.y) < rink.ry + m, inHuts = o => o.x > rink.x - 2.2 && o.y > ly1 - 1.9 && o.y < ly1 - .4;
        for (const arr of [trees, bushes]) for (let q = arr.length - 1; q >= 0; q--) if (arr[q] !== bigTree && (inR(arr[q], .7) || inHuts(arr[q]))) arr.splice(q, 1);
        benches.length = 0; benches.push([rink.x, rink.y + rink.ry + .55], [rink.x - rink.rx - .55, rink.y + .3]);
        const sm2 = jobs.find(j => j.k === "snowman"); sm2.x = rink.x - rink.rx - 1.45; sm2.y = ly0 + .35;
        jobs.splice(jobs.findIndex(j => j.k === "skater"), 1);
        // coloured lanterns along both park paths
        const hy = (ly0 + ly1) / 2 + 2 - .8; [[rink.x - rink.rx - .25, hy], [rink.x + rink.rx + .3, hy], [rink.x + rink.rx + .35, ly0 + .2]].forEach(([x, y], i) => lanterns.push({ x, y, i }));
      }
      for (const o of trees.slice(tN)) if (o !== bigTree) o.park = true; for (const o of bushes.slice(bN)) o.park = true;
      return;
    }
    let x = lx0;
    while (x < lx1 - 1.6) {
      let w = 2.2 + rnd() * 1.6; if (lx1 - (x + w) < 1.8) w = lx1 - x;
      const dFront = 3 + rnd() * .9, dBack = 2.6 + rnd() * 1.1, far = ix + iy < 2;
      for (const [y0, y1, front] of [[ly1 - dFront, ly1, true], [ly0, ly0 + dBack, false]]) {
        if (!front && rnd() < .2) continue;
        const floors = far ? 4 + ((rnd() * 6) | 0) : 3 + ((rnd() * 4) | 0), h = floors * FH + .1, corner = Math.abs(x + w - lx1) < .01;
        let type = "flat", roof = "flat";
        const r = rnd();
        if (corner && front && w > 2.4 && r < .4) { type = "tower"; }
        else if (h < 5.6 && r < .42) roof = "mansard"; else if (h < 5 && r < .6) roof = "gable"; else if (h < 5.5 && r < .7) roof = "hip"; else if (h > 4 && r < .8) type = "setback";
        if (type === "flat" && roof === "flat" && rnd() < .12) roof = "dome";
        const b = { id: bid++, x0: x + .05, x1: x + w - .05, y0, y1, h, floors, col: pick(BRICK), roofC: pick(ROOF), type, roof,
          shopL: front && (corner || rnd() < .68), shopR: corner, chimney: rnd() < .7, props: [], bill: null, flag: null, garden: false, balc: rnd() < .45, garland: rnd() < .75, blk: [ix, iy], front, win: pick(["rect", "arch", "shut", "box", "rect", "arch"]), shut: pick([[44, 96, 90], [150, 60, 50], [60, 70, 110], [230, 220, 200]]), bay: rnd() < .4, fire: !corner && floors >= 3 && rnd() < .5, stoop: front && rnd() < .5 };
        if (type === "tower") { b.shopR = false; }
        if (b.shopL || b.shopR) b.shop = { name: pick(SHOP), neon: pick(NEON), awn: pick(AWN), blade: rnd() < .45 };
        if (roof === "flat" || type === "setback") {
          const n = (rnd() * 4) | 0; for (let k = 0; k < n; k++) b.props.push({ u: .2 + rnd() * .6, v: .2 + rnd() * .6, k: pick(["ac", "ac", "tank", "vent", "tree"]) });
          if (rnd() < .3) b.garden = true;
          if (h > 4.5 && rnd() < .55) b.bill = { txt: pick(BILL), c: pick(NEON), p: rnd() * 9 };
          else if (rnd() < .35) b.flag = { c: pick(NEON), p: rnd() * 9 };
        }
        buildings.push(b);
      }
      if (rnd() < .8) trees.push(mkTree(x + w / 2, (ly0 + ly1) / 2 + .3, .6 + rnd() * .3));
      x += w;
    }
    for (let k = lx0 + .5; k < lx1; k += 1.6 + rnd()) if (rnd() < .6) bushes.push({ x: k, y: by1 - .55, r: .28 + rnd() * .12, c: rnd() < .25 ? pick([[255, 150, 190], [255, 220, 110]]) : null });
    for (let k = ly0 + .5; k < ly1; k += 1.6 + rnd()) if (rnd() < .6) bushes.push({ x: bx1 - .55, y: k, r: .28 + rnd() * .12, c: null });
  }));
  // the streets end in rounded turnarounds before the tile edge: a hedge with lights closes each one
  const ENDZ = 2.4, roadEnds = [], XW = [ENDZ + 1.6, WS - ENDZ - 1.6];
  for (const c of RC) for (const e of [0, WS]) { roadEnds.push({ ax: "x", c, e }, { ax: "y", c, e }); }
  for (const r of roadEnds) for (let k = -1.5; k <= 1.51; k += .5) { const a = r.e ? WS - .45 : .45, b = r.c + k; bushes.push(r.ax === "x" ? { x: a, y: b, r: .3, c: null, hedge: true } : { x: b, y: a, r: .3, c: null, hedge: true }); }
  function mkTree(x, y, s) { const r = rnd(); return { x, y, s, p: rnd() * 7, evergreen: rnd() < .3, c: r < .62 ? pick([[70, 150, 80], [96, 170, 90], [52, 128, 96]]) : r < .82 ? [150, 180, 70] : pick([[222, 120, 60], [200, 80, 60], [240, 170, 70]]), blossom: pick([[255, 182, 206], [255, 236, 244], [236, 190, 255]]) }; }
  for (const c of RC) for (let p = 1.2; p < WS; p += 3) {
    if (RC.some(ic => Math.abs(p - ic) < RH + 1.6)) continue;
    [c - RH - .5, c + RH + .5].forEach((s, k) => { if (rnd() < .65) trees.push(mkTree(p + (k ? .9 : 0), s, .55 + rnd() * .25)); if (rnd() < .65) trees.push(mkTree(s, p + (k ? .9 : 0), .55 + rnd() * .25)); });
  }
  for (const c of RC) for (let p = 2.5; p < WS; p += 6) { if (RC.some(ic => Math.abs(p - ic) < RH + 1)) continue; lamps.push({ x: p, y: c + RH + .35 }, { x: c + RH + .35, y: p + 1.5 }, { x: p + 2, y: c - RH - .35 }, { x: c - RH - .35, y: p + 3 }); }
  for (const ix of RC) for (const iy of RC) {
    tlights.push({ x: ix - RH - .35, y: iy + RH + .35, ax: "x" }, { x: ix + RH + .35, y: iy - RH - .35, ax: "x" }, { x: ix - RH - .35, y: iy - RH - .35, ax: "y" }, { x: ix + RH + .35, y: iy + RH + .35, ax: "y" });
    signs.push({ x: ix - ZO - .8, y: iy + RH + .4, k: "ped" }, { x: ix + RH + .4, y: iy + ZO + .8, k: "ped" });
  }
  for (const c of RC) signs.push({ x: 6, y: c + RH + .4, k: "30" }, { x: c - RH - .4, y: 33, k: "30" }, { x: 34, y: c - RH - .4, k: "P" }, { x: c + RH + .4, y: 20, k: "bus" });

  // professions in front of shops: force a few shop names, then attach a job vignette on the sidewalk
  const fronts = buildings.filter(b => b.shopL && b.shop && b.x1 - b.x0 > 2.2);
  const want = [["DINER", "cook"], ["FLOWERS", "florist"], ["BAKERY", "baker"], ["MUSIC", "musician"], ["PIZZA", "cook"], ["CAFÉ", "barista"]];
  want.forEach(([name, k], i) => { const b = fronts[(i * 5 + 3) % fronts.length]; if (!b || b.job) return; b.shop.name = name; b.job = k; jobs.push({ k, b, x: (b.x0 + b.x1) / 2, y: b.y1 + .62 }); });
  // a mural on the right wall of one building, a window cleaner on the tallest one, road works on a sidewalk corner
  const muralB = buildings.find(b => !b.shopR && b.type !== "tower" && b.floors >= 4 && b.x1 > 30 && b.y1 > 30) || buildings.find(b => !b.shopR && b.type !== "tower" && b.floors >= 4);
  if (muralB) { muralB.mural = true; jobs.push({ k: "painter", b: muralB, x: muralB.x1 + .55, y: (muralB.y0 + muralB.y1) / 2 }); }
  const tall = buildings.filter(b => b.type !== "tower").sort((a, b) => b.h - a.h)[0]; if (tall) { tall.cleaner = true; tall.bill = null; }
  jobs.push({ k: "roadwork", x: 27 + RH + .9, y: 33.5 }, { k: "sweep", x: 0, y: 0, path: [15.2, 25.0, 24.8] }, { k: "post", x: 0, y: 0, path: [29.2, 38.9, 39.1] });

  const CARC = [[236, 226, 204], [64, 150, 156], [222, 112, 60], [186, 52, 52], [70, 100, 170], [250, 196, 60], [96, 96, 110], [140, 190, 120]];
  for (const c of RC) for (const ax of ["x", "y"]) for (const dir of [1, -1]) for (let k = 0; k < 4; k++) {
    const bus = rnd() < .12, col = bus ? pick([[220, 70, 70], [60, 150, 160]]) : pick(CARC);
    cars.push({ ax, dir, lane: ax === "x" ? c + .8 * dir : c - .8 * dir, p: (k + rnd() * .6) * WS / 4, v: 0, vmax: (bus ? 2.2 : 3 + rnd() * 1.6), L: bus ? 2.4 : 1.25, Wd: bus ? .9 : .75, Hh: bus ? 1.05 : .42, col, bus, taxi: !bus && col[0] === 250 });
  }
  for (const c of cars) { c.type = c.bus ? "bus" : c.taxi ? "sedan" : pick(["sedan", "sedan", "hatch", "van", "beetle", "hatch"]); if (c.type === "van") { c.L = 1.55; c.Wd = .8; } if (c.type === "beetle") c.L = 1.15; }
  { const pl = cars.find(c => !c.bus && !c.taxi); if (pl) { pl.plow = true; pl.col = [240, 130, 40]; pl.L = 1.6; pl.Hh = .6; pl.vmax = 2.2; } }
  const SKINS = [[255, 226, 200], [246, 208, 176], [236, 192, 150], [222, 176, 132], [198, 146, 104], [172, 120, 82], [140, 94, 64], [108, 70, 48], [84, 56, 40]], GREYS = [[205, 205, 210], [232, 232, 236], [176, 176, 182], [150, 146, 146]], HAIRC = [[46, 32, 28], [92, 58, 36], [170, 110, 60], [226, 190, 120], [30, 30, 36], [150, 60, 40], [200, 200, 205]];
  const COATS = [[200, 70, 64], [56, 120, 140], [226, 176, 80], [110, 92, 170], [236, 232, 222], [60, 62, 80], [150, 110, 80], [214, 120, 150], [70, 130, 90], [40, 70, 120]];
  const TOPS = [[250, 250, 250], [255, 214, 90], [120, 200, 220], [244, 140, 170], [150, 210, 140], [240, 120, 90], [170, 150, 240]];
  const PANTS = [[44, 52, 86], [40, 40, 46], [120, 100, 80], [70, 90, 140], [200, 190, 170]];
  const mkOutfit = () => { const si = Math.floor(rnd() * SKINS.length), ar = rnd(), age = ar < .17 ? "old" : ar < .3 ? "teen" : "adult", dark = si >= 6;
    const style = age === "old" ? pick(["short", "bun", "bald", "short", "bob", "bald"]) : dark ? pick(["afro", "braids", "short", "curly", "bun", "short", "pony"]) : si <= 1 && rnd() < .3 ? pick(["bob", "long", "short"]) : pick(["short", "long", "bun", "pony", "curly", "short", "long", "bob", "bob"]);
    return { age, h: .92 + rnd() * .16, build: .88 + rnd() * .26, glasses: rnd() < (age === "old" ? .55 : .14), cane: age === "old" && rnd() < .6, hair: age === "old" ? pick(GREYS) : dark ? pick([[30, 26, 26], [46, 32, 28], [20, 20, 24]]) : pick(HAIRC), style, skin: SKINS[si], ...mk2() }; };
  const mk2 = () => ({ coat: pick(COATS), top: pick(TOPS), pants: pick(PANTS), shoes: pick([[30, 28, 30], [120, 70, 40], [240, 240, 240], [150, 40, 40]]), skirt: rnd() < .25, long: rnd() < .55, hat: pick(["beanie", "beanie", "earmuff", "beanie", null]), hatC: pick([[230, 60, 60], [250, 200, 60], [94, 200, 220], [244, 114, 182], [250, 250, 250]]),
    scarf: pick([[230, 60, 60], [250, 200, 60], [94, 200, 220], [244, 114, 182], [90, 180, 120]]), acc: pick(["backpack", "bag", "shop", null, null, "backpack"]), cap: rnd() < .2 });
  BR.forEach(rx => BR.forEach(ry => { for (let k = 0; k < 4; k++) { const r = rnd(), act = r < .14 ? "dog" : r < .24 ? "kid" : r < .34 ? "phone" : r < .44 ? "coffee" : r < .52 ? "jog" : r < .58 ? "pram" : null;
    walkers.push({ b: [rx[0] + .45, ry[0] + .45, rx[1] - .45, ry[1] - .45], s: rnd(), v: (.008 + rnd() * .01) * (act === "jog" ? 2.2 : 1) * (rnd() < .5 ? 1 : -1), c: pick(COATS), p: rnd() * 7, scarf: pick([[230, 60, 60], [250, 200, 60], [94, 200, 220], [244, 114, 182]]), o: mkOutfit(), kidO: mkOutfit(), act, pramC: pick([[60, 70, 110], [150, 60, 80], [70, 110, 90], [40, 40, 46], [200, 190, 170]]), dogC: pick([[230, 200, 150], [80, 60, 50], [240, 240, 240], [200, 130, 60], [40, 40, 44]]) }); } }));
  for (const w of walkers) { if (w.act === "jog" || w.act === "kid" || w.act === "pram") { if (w.o.age === "old") { w.o.age = "adult"; w.o.cane = false; w.o.hair = pick(HAIRC); if (w.o.style === "bald") w.o.style = "short"; } } if (w.o.age === "old") w.v *= .6; if (w.act === "kid") { w.kidO.age = "kid"; w.kidO.skin = w.o.skin; w.kidO.cane = false; w.kidO.glasses = false; if (w.kidO.style === "bald") w.kidO.style = "short"; if (w.kidO.hair[0] > 140 && w.kidO.hair[0] === w.kidO.hair[2]) w.kidO.hair = w.o.age === "old" ? pick(HAIRC) : w.o.hair; } }
  for (let i = walkers.length - 1; i >= 0; i--) if (i % 10 === 9) walkers.splice(i, 1); // ~10% fewer people: lighter city
  const festoons = []; for (const c of RC) for (let p = 3; p < WS; p += 4.6) { if (RC.some(ic => Math.abs(p - ic) < RH + 2)) continue; const k = festoons.length;
    festoons.push({ ax: p, ay: c - RH - .35, bx: p, by: c + RH + .35, k, star: k % 2 === 0 }, { ax: c - RH - .35, ay: p + 1.2, bx: c + RH + .35, by: p + 1.2, k: k + 1, star: k % 2 === 1 }); }
  const SLED = rink ? [[.35, 1], [-.3, 1], [.85, .75]] : [[.35, 1], [1, .35], [.75, .75]];
  const huts = []; { const [px0, px1] = BR[PARK[0]], [py0, py1] = BR[PARK[1]], my = (py0 + py1) / 2 + 2, cxm = (px0 + px1) / 2; ["MULLED", "GIFTS", "SWEETS"].forEach((name, i) => huts.push(rink ? { x: rink.x - 1.05 + i * 1.45, y: my + 1.05, k: i * 3, name } : { x: cxm + 1 + i * 1.55, y: my - 1.25, k: i * 3, name })); }
  const bikes = []; for (const c of RC) for (const ax of ["x", "y"]) for (const dir of [1, -1]) bikes.push({ ax, dir, lane: ax === "x" ? c + 1.36 * dir : c - 1.36 * dir, p: rnd() * WS, v: 0, vmax: 1.3 + rnd() * .5, col: pick([[230, 60, 60], [60, 150, 200], [250, 200, 60], [60, 180, 120], [240, 240, 240]]), o: mkOutfit(), L: .8, ph: rnd() * 7 });
  const nick = { b: [BR[1][0] + .45, BR[2][0] + .45, BR[1][1] - .45, BR[2][1] - .45], s: .1, v: .006, p: 1 };
  const flakes = Array.from({ length: 160 }, () => ({ x: rnd(), y: rnd(), s: .5 + rnd() * 1.2, p: rnd() * 7 }));
  const motes = Array.from({ length: 40 }, () => ({ x: rnd(), y: rnd(), s: .5 + rnd(), p: rnd() * 7, c: pick([[255, 190, 120], [94, 234, 212], [255, 255, 255], [244, 114, 182]]) }));
  const birds = Array.from({ length: 7 }, () => ({ x: rnd(), y: .05 + rnd() * .18, v: .01 + rnd() * .015, p: rnd() * 7 }));
  const stars = Array.from({ length: 200 }, () => [rnd(), rnd() * .5, rnd()]);
  const MR = Math.random, clouds = Array.from({ length: 8 }, () => { const n = 5 + (MR() * 4 | 0), puffs = [];
    for (let k = 0; k < n; k++) { const u = k / (n - 1), sn = Math.sin(u * Math.PI); puffs.push([(u - .5) * 150 + (MR() - .5) * 14, -sn * (14 + MR() * 16) - MR() * 4, 14 + sn * 24 + MR() * 8]); }
    return { x: MR(), y: .04 + MR() * .22, s: .55 + MR() * .8, v: .5 + MR() * .9, puffs }; });
  const fireworks = [];

  /* ---------- sun & moon from the real clock (about 50° N; day length by date, DST aware) ---------- */
  function sky() {
    const d = nowDate(), y0 = new Date(d.getFullYear(), 0, 0), doy = Math.floor((d - y0) / 864e5);
    const jan = new Date(d.getFullYear(), 0, 1).getTimezoneOffset(), jul = new Date(d.getFullYear(), 6, 1).getTimezoneOffset(), dst = d.getTimezoneOffset() < Math.max(jan, jul);
    const noon = 12.1 + (dst ? 1 : 0), len = 12 + 4.3 * Math.sin(2 * Math.PI * (doy - 80) / 365.25), rise = noon - len / 2, set = noon + len / 2;
    const h = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600, maxE = .3 + .55 * (len - 7.7) / 8.6;
    let e, prog, np;
    if (h >= rise && h <= set) { prog = (h - rise) / len; e = Math.sin(Math.PI * prog) * maxE; np = -1; }
    else { const dn = h < rise ? rise - h : h - set; e = -Math.min(1, dn / 2.5) * .6; prog = h < rise ? 0 : 1; const nl = 24 - len; np = (h > set ? h - set : h + 24 - set) / nl; }
    if (mode === "day") { e = .45; prog = .42; np = -1; } if (mode === "night") { e = -.6; np = .45; }
    const age = (((d.getTime() / 864e5 - 10962.76) % 29.530588) + 29.530588) % 29.530588; // days since new moon
    return { e, prog, np, morning: h < 13, moon: age / 29.530588 };
  }

  function size() { const r = cv.getBoundingClientRect(); dpr = Math.min(phone ? 2 : weak && Q >= 2 ? 1 : weak && Q === 1 ? 1.5 : 2, devicePixelRatio || 1); /* phones: always sharp (few CSS pixels; iOS reports fake low core counts) */ /* Lana: never blurrier on a good computer; only weak devices (≤4 cores) may draw fewer pixels */ W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  const phaseOf = t => t % 18;
  const lightFor = (ax, t) => { const p = phaseOf(t); if (ax === "x") return p < 7 ? "g" : p < 9 ? "y" : "r"; return p >= 9 && p < 16 ? "g" : p >= 16 ? "y" : "r"; };
  let last = performance.now(), calT = 0, G = null, proj = { S: 1, OX: 0, OY: 0, t: 0 }; const cam = { x: 20, y: 20, z: 1 };
  function uturn(c, k) { const f = c.p + c.dir * c.L / 2; if (c.dir > 0 ? f < WS - ENDZ + .9 : f > ENDZ - .9) return;
    const base = c.ax === "x" ? c.lane - k * c.dir : c.lane + k * c.dir; c.dir = -c.dir; c.lane = c.ax === "x" ? base + k * c.dir : base - k * c.dir; c.v *= .4; }
  function step(t, dt) {
    for (const c of cars) {
      let target = c.vmax; const st = lightFor(c.ax, t), front = c.p + c.dir * c.L / 2;
      for (const ic of RC) { const s = ic - c.dir * STOP, dist = c.dir * (s - front); if (st !== "g" && dist > -.05 && dist < 5 && !(st === "y" && dist < .7 && c.v > 1.5)) target = Math.min(target, Math.max(0, dist - .05) * 1.4); }
      for (const o of cars) if (o !== c && o.ax === c.ax && o.lane === c.lane) { const gap = c.dir * (o.p - c.p) - (o.L + c.L) / 2; if (gap > -.2 && gap < 3) target = Math.min(target, Math.max(0, gap - .5) * 1.6); }
      if (G && G.player) { const pl = G.player, across = c.ax === "x" ? pl.y : pl.x, along = c.ax === "x" ? pl.x : pl.y, road = RC.find(r => Math.abs(across - r) < RH + .4); if (road != null && Math.abs((c.ax === "x" ? c.lane - .8 * c.dir : c.lane + .8 * c.dir) - road) < .01) { const dist = c.dir * (along - front) - .9; if (dist > -.6 && dist < 4) target = Math.min(target, Math.max(0, dist) * 1.4); } }
      c.v += clamp(target - c.v, -7 * dt, 2.5 * dt); c.v = Math.max(0, c.v);
      c.p += c.dir * c.v * dt; uturn(c, .8);
    }
    for (const w of walkers) w.s = (w.s + w.v * dt * 3 + 1) % 1;
    for (const c of bikes) { let target = c.vmax; const st = lightFor(c.ax, t), front = c.p + c.dir * c.L / 2;
      for (const ic of RC) { const s2 = ic - c.dir * (STOP + .2), dist = c.dir * (s2 - front); if (st !== "g" && dist > -.05 && dist < 3) target = Math.min(target, Math.max(0, dist - .05) * 1.4); }
      for (const o of bikes) if (o !== c && o.lane === c.lane && o.ax === c.ax) { const gap = c.dir * (o.p - c.p) - .9; if (gap > -.2 && gap < 1.5) target = Math.min(target, Math.max(0, gap - .2)); }
      c.v += clamp(target - c.v, -5 * dt, 2 * dt); c.v = Math.max(0, c.v); c.p += c.dir * c.v * dt; c.ph += c.v * dt * 6; uturn(c, 1.36); }
    nick.s = (nick.s + nick.v * dt * 3) % 1;
  }
  const walkPos = o => { const [x0, y0, x1, y1] = o.b, w = x1 - x0, h = y1 - y0, per = 2 * (w + h); let d = o.s * per; if (d < w) return [x0 + d, y0]; d -= w; if (d < h) return [x1, y0 + d]; d -= h; if (d < w) return [x1 - d, y1]; d -= w; return [x0, y1 - d]; };

    const PROF = {
    sedan: { p: [[-1, .14], [1, .14], [1, .38], [.9, .47], [.5, .5, 1], [.22, .8], [-.42, .8, 1], [-.68, .5], [-1, .46]], w: [[[.44, .53], [.2, .76], [-.08, .76], [-.08, .53]], [[-.14, .53], [-.14, .76], [-.4, .76], [-.62, .53]]] },
    hatch: { p: [[-1, .14], [1, .14], [1, .38], [.88, .47], [.45, .52, 1], [.15, .84], [-.86, .84, 1], [-1, .52]], w: [[[.4, .55], [.14, .8], [-.2, .8], [-.2, .55]], [[-.26, .55], [-.26, .8], [-.8, .8], [-.88, .55]]] },
    van: { p: [[-1, .14], [1, .14], [1, .44], [.88, .56, 1], [.62, .98], [-1, .98]], w: [[[.82, .6], [.6, .92], [.3, .92], [.3, .6]], [[.2, .6], [.2, .92], [-.4, .92], [-.4, .6]]] },
    beetle: { p: [[-1, .14], [1, .14], [1, .3], [.86, .42], [.56, .5, 1], [.36, .76], [.12, .86], [-.24, .86], [-.48, .78, 1], [-.74, .52], [-.95, .42]], w: [[[.5, .53], [.32, .74], [.1, .8], [-.05, .8], [-.05, .53]], [[-.12, .53], [-.12, .8], [-.24, .8], [-.44, .74], [-.62, .53]]] },
    bus: { p: [[-1, .14], [1, .14], [1, .5], [.98, .62, 1], [.94, 1.08], [-1, 1.08]], w: [] }
  };
  /* adaptive quality: weak computers get a lighter city (no glow blur, fewer pixels, ~22 fps); it measures itself, no setup needed */
  let Q = 0, qMode = "auto", qSum = 0, qN = 0, qGood = 0; const weak = (navigator.hardwareConcurrency || 4) <= 4; const phone = Math.min(screen.width, screen.height) < 500 && matchMedia("(pointer: coarse)").matches;
  try { const m = localStorage.getItem("lana-q"); if (m) { const o = JSON.parse(m); qMode = o.mode || "auto"; Q = qMode === "auto" ? (o.v === 2 ? (o.q || 0) : 0) : qMode === "low" ? 2 : 0; } } catch (e) {}
  /* first visit on a weak phone/computer: start light right away instead of waiting for it to stutter */
  try { if (!localStorage.getItem("lana-q")) { const cores = navigator.hardwareConcurrency || 4, mem = navigator.deviceMemory || 4, small = Math.min(screen.width, screen.height) < 500;
    if (phone) Q = 0; else if (cores <= 2 || mem <= 2) Q = 2; else if (cores <= 4 || mem <= 3 || (small && (devicePixelRatio || 1) > 2.5 && cores <= 6)) Q = 1; } } catch (e) {}
  const SB = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "shadowBlur");
  const lowBlur = c => { if (SB && SB.set) Object.defineProperty(c, "shadowBlur", { configurable: true, get() { return SB.get.call(c); }, set(v) { SB.set.call(c, Q ? 0 : v); } }); }; lowBlur(cx);
  /* building sprites: every house is painted once into its own small canvas and then just copied each frame.
     Same pixels as drawing it live (camera snaps to whole device pixels), redrawn only when zoom, light, season or lit windows change. */
  const SPC = new Map(); let sprBudget = 0, sprFrame = 0, sprLastS = 0, SPR = false, animHit = false, SPB = null;
  function setQ(q, save) { if (q === Q) return; Q = q; document.documentElement.classList.toggle("lowfx", Q > 0); try { if (save !== false) localStorage.setItem("lana-q", JSON.stringify({ mode: qMode, q: Q, v: 2 })); } catch (e) {} size(); lastDraw = 0; dispatchEvent(new CustomEvent("cityquality", { detail: Q })); }
  document.documentElement.classList.toggle("lowfx", Q > 0);
  /* smooth motion: frames land on a steady beat of the screen refresh (no 33/50 ms jumps); fast devices get every frame (60 fps) */
  let fast = false, fAvg = 8;
  function measure(ms) { fAvg += (ms - fAvg) * .08; fast = fast ? fAvg < 9 : fAvg < 5.5;
    if (qMode !== "auto" || reduce || dim || performance.now() - t0 < 5000) return; qSum += ms; qN++; // ignore the first seconds while the app is still loading
    if (qN >= 40) { const avg = qSum / qN; qSum = qN = 0;
      if (avg > (Q ? 24 : 20) && Q < 2) setQ(Q + 1); // only step down when a frame really takes too long
      else if (avg < 10 && Q > 0) { if (++qGood >= 2) { qGood = 0; setQ(Q - 1); } } else qGood = 0; } }
  function draw(now) {
    if (!reduce && !dim && !held) raf = requestAnimationFrame(draw);
    if (!reduce && now - lastDraw < (Q >= 2 ? 33 : fast ? 12 : 28)) return;
    lastDraw = now; const a0 = performance.now();
    try { frame(now); } finally { measure(performance.now() - a0); }
  }
  const TC = new Map(); let TCk = "";
  /* hair made of single strands (up to 1500 per person close up); each strand has its own length, stiffness and rhythm */
  const LEN0 = { long: 2.3, pony: .55, braids: .5, bob: 1.35, curly: .5, afro: .45, bun: .45, short: .4 }, STR = new Map(); let hairBudget = 0, hairPer = 1500, hairN = 0;
  function strands(key, style, n) { let a = STR.get(key); if (a && a.n >= n) return a; let sd = 0; for (const ch of key) sd = (sd * 31 + ch.charCodeAt(0)) | 0; const r = () => ((sd = (sd * 16807 + 11) % 2147483647) & 0xffff) / 65536;
    const N = 1500, ang = new Float32Array(N), len = new Float32Array(N), phs = new Float32Array(N), stf = new Float32Array(N), tone = new Uint8Array(N), crl = new Float32Array(N);
    const cs = new Float32Array(N), sn = new Float32Array(N), pc = new Float32Array(N), ps = new Float32Array(N), sq = new Uint8Array(N);
    for (let i = 0; i < N; i++) { const u = r(); ang[i] = Math.PI * (1.02 + .96 * u); phs[i] = r() * 6.283; sq[i] = (r() * 4) | 0; stf[i] = .55 + sq[i] * .3; tone[i] = r() < .3 ? 1 : r() < .12 ? 2 : 0; crl[i] = r(); len[i] = .75 + r() * .5;
      cs[i] = Math.cos(ang[i]); sn[i] = Math.sin(ang[i]); pc[i] = Math.cos(phs[i]); ps[i] = Math.sin(phs[i]); }
    a = { n: N, ang, len, phs, stf, tone, crl, cs, sn, pc, ps, sq }; if (STR.size > 400) STR.clear(); STR.set(key, a); return a; }
  function frame(now) {
    const t = reduce ? 30 : (now - t0) / 1000, dt = Math.max(0, Math.min(.06, (now - last) / 1000 || 0)); last = now; /* QA 12-27: a frame clock that went backwards gave a negative dt, the camera ease overshot to a negative zoom and createRadialGradient threw */ hairBudget = 0; hairPer = Math.min(1500, hairBudget / Math.max(1, hairN)); hairN = 0; // shared fairly by everyone with strand hair on screen // all strands in one frame; less when the device is busy
    if (t - calT > 30) { CAL = calendar(); calT = t; }
    if (!reduce) step(t, dt);
    const SK = sky(), D = sm(-.1, .14, SK.e), N = 1 - D, dusk = clamp(1 - Math.abs(SK.e) / .17, 0, 1), snow = CAL.snow, season = CAL.season;
    const sunTint = SK.morning ? [255, 176, 140] : [255, 128, 84];
    const wind = Math.sin(t * .9) * .6 + Math.sin(t * 2.3) * .25;
    let S = Math.max(W / (2 * WS * .866) * 1.04, H / WS * .96);
    let OX = W / 2 - mx * 18, OY = H * .62 - (WS / 2) * S - my * 10 + Math.sin(t * .5) * 3;
    if (G) { const f = G.focus || [WS / 2, WS / 2], z = G.zoom || 1, k = Math.min(1, dt * 6);
      cam.x += (f[0] - cam.x) * k; cam.y += (f[1] - cam.y) * k; cam.z += (z - cam.z) * k; if (Math.abs(z - cam.z) < 2e-4) cam.z = z; if (Math.abs(f[0] - cam.x) + Math.abs(f[1] - cam.y) < 2e-3) { cam.x = f[0]; cam.y = f[1]; } // settle exactly, so house pictures can be reused
      if (!(cam.z > .01)) cam.z = Math.max(.01, z > 0 ? z : 1); S *= cam.z; OX = W / 2 - (cam.x - cam.y) * S * .866; OY = H * .58 - (cam.x + cam.y) * S * .5; }
    OX = Math.round(OX * dpr) / dpr; OY = Math.round(OY * dpr) / dpr; proj = { S, OX, OY, t };
    sprFrame++; sprBudget = S === sprLastS ? 8 : 0; sprLastS = S; // while zooming draw live; once still, paint up to 8 house sprites per frame
    if (sprFrame % 300 === 0) for (const [k, e] of SPC) if (sprFrame - e.used > 300) SPC.delete(k);
    const pr = (x, y, z) => [OX + (x - y) * S * .866, OY + (x + y) * S * .5 - z * S];
    const poly = (pts, fill) => { cx.fillStyle = fill; cx.beginPath(); cx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) cx.lineTo(pts[i][0], pts[i][1]); cx.closePath(); cx.fill(); };
    const polyS = (pts, fill) => { poly(pts, fill); cx.strokeStyle = fill; cx.lineWidth = .7; cx.lineJoin = "round"; cx.stroke(); };
    const flat = (x0, y0, x1, y1, fill, z = 0) => poly([pr(x0, y0, z), pr(x1, y0, z), pr(x1, y1, z), pr(x0, y1, z)], fill);
    // light: warm sun by day, golden at sunrise / sunset, deep teal-blue night lit by warm lamps
    const tone = (c, k) => { const d = c.map(v => Math.min(255, v * k)); const day = mixC(d, [255, 236, 206], .07); const n = mixC(d.map(v => v * .4), [18, 34, 52], .3); return mixC(mixC(n, day, D), sunTint, dusk * .2); };
    const tk = Math.round(D * 300) + "," + Math.round(dusk * 300) + "," + SK.morning; if (tk !== TCk) { TCk = tk; TC.clear(); }
    const T = (c, k, a = 1) => { const key = c[0] + "," + c[1] + "," + c[2] + "," + k + "," + a; let v = TC.get(key); if (v === undefined) { if (TC.size > 3000) TC.clear(); v = rgb(tone(c, k), a); TC.set(key, v); } return v; };
    const TP = (c, k, a = 1) => rgb(mixC(tone(c, k), c.map(v => v * k), .25 + .45 * N), a); // people stay true-coloured at night (street lights)
    const SNOW = [236, 242, 250];

    /* ---- sky ---- */
    const hzY = H * .44;
    const top = mixC(mixC([6, 10, 30], season === "winter" ? [96, 150, 214] : [58, 132, 232], D), [96, 84, 170], dusk * .45);
    const mid = mixC(mixC([18, 28, 62], [150, 196, 238], D), [206, 120, 150], dusk * .6);
    const hor = mixC(mixC([34, 46, 84], [210, 232, 246], D), sunTint, dusk * .85);
    const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(top)); g.addColorStop(.3, rgb(mid)); g.addColorStop(.44, rgb(hor)); g.addColorStop(.62, rgb(mixC(hor, [12, 24, 34], .5 + .3 * N))); g.addColorStop(1, rgb(mixC([8, 16, 22], [150, 178, 190], D)));
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    if (N > .05) { for (const [sx, sy, r] of stars) { cx.fillStyle = `rgba(240,240,255,${N * (.3 + .7 * Math.abs(Math.sin(t * (.4 + r) + r * 20)))})`; const z = r < .08 ? 2.2 : 1.3; cx.fillRect(sx * W, sy * H, z, z); }
      const ss = (t % 23) / 23; if (ss < .06) { const k = ss / .06; cx.strokeStyle = `rgba(255,255,255,${(1 - k) * N})`; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(W * (.2 + k * .3), H * (.06 + k * .1)); cx.lineTo(W * (.2 + k * .3) - 40, H * (.06 + k * .1) - 14); cx.stroke(); } }
    // sun on its arc
    if (SK.e > -.12) { const sx = W * (.06 + .88 * SK.prog), sy = hzY - SK.e * H * .95, sc = mixC([255, 248, 222], sunTint, dusk);
      const sg = cx.createRadialGradient(sx, sy, 0, sx, sy, 220); sg.addColorStop(0, rgb(sc, .9)); sg.addColorStop(.1, rgb(sc, .55)); sg.addColorStop(.4, rgb(sc, .15)); sg.addColorStop(1, rgb(sc, 0)); cx.fillStyle = sg; cx.fillRect(sx - 220, sy - 220, 440, 440);
      cx.fillStyle = rgb(mixC(sc, [255, 255, 255], .4)); cx.beginPath(); cx.arc(sx, sy, 18, 0, 7); cx.fill(); }
    // moon with its real phase
    if (SK.np >= 0 && N > .1) { const mxp = W * (.06 + .88 * SK.np), myp = hzY - Math.sin(Math.PI * SK.np) * H * .36 - 20, R = 15, ph = SK.moon;
      const mg = cx.createRadialGradient(mxp, myp, 0, mxp, myp, 90); mg.addColorStop(0, `rgba(220,226,255,${(.12 + .3 * (1 - Math.cos(ph * 2 * Math.PI)) / 2) * N})`); mg.addColorStop(1, "rgba(220,226,255,0)"); cx.fillStyle = mg; cx.fillRect(mxp - 90, myp - 90, 180, 180);
      cx.save(); cx.beginPath(); cx.arc(mxp, myp, R, 0, 7); cx.clip(); cx.fillStyle = `rgba(74,82,120,${.7 * N})`; cx.fillRect(mxp - R, myp - R, 2 * R, 2 * R);
      cx.fillStyle = `rgba(246,244,232,${N})`; const k = Math.cos(ph * 2 * Math.PI); cx.beginPath();
      if (ph < .5) { cx.arc(mxp, myp, R, -Math.PI / 2, Math.PI / 2); cx.ellipse(mxp, myp, Math.abs(k) * R, R, 0, Math.PI / 2, -Math.PI / 2, k > 0); }
      else { cx.arc(mxp, myp, R, Math.PI / 2, -Math.PI / 2); cx.ellipse(mxp, myp, Math.abs(k) * R, R, 0, -Math.PI / 2, Math.PI / 2, k > 0); }
      cx.fill(); cx.restore(); }
    // clouds tinted by the light
    for (const c of clouds) { const x = ((c.x + t * .003 * c.v) % 1.3 - .15) * W, y = c.y * H, k = c.s * Math.min(1.4, Math.max(.7, W / 1100));
      const cc = mixC(mixC([60, 70, 100], snow ? [240, 243, 250] : [255, 255, 255], D), sunTint, dusk * .6), sh = mixC(cc, D > .5 ? [150, 165, 196] : [30, 36, 60], .38), al = .5 + .42 * D;
      cx.save(); cx.beginPath(); cx.rect(x - 140 * k, y - 120 * k, 280 * k, 132 * k); cx.clip();
      const blob = (dy, sc, col, a) => { cx.fillStyle = rgb(col, a); cx.beginPath(); for (const [px, py, pr0] of c.puffs) { cx.moveTo(x + px * k + pr0 * k * sc, y + (py + dy) * k); cx.arc(x + px * k, y + (py + dy) * k, pr0 * k * sc, 0, 7); } cx.ellipse(x, y + (dy + 2) * k, 80 * k * sc, 12 * k, 0, 0, 7); cx.fill(); };
      blob(5, 1, sh, al * .8); blob(0, .96, cc, al);
      cx.fillStyle = `rgba(255,255,255,${.35 * D + .05})`; cx.beginPath(); for (const [px, py, pr0] of c.puffs) { cx.moveTo(x + (px - pr0 * .2) * k + pr0 * k * .5, y + (py - pr0 * .3) * k); cx.arc(x + (px - pr0 * .2) * k, y + (py - pr0 * .3) * k, pr0 * k * .5, 0, 7); } cx.fill();
      if (dusk > .05) { cx.fillStyle = rgb(sunTint, .25 * dusk); cx.beginPath(); for (const [px, py, pr0] of c.puffs) { cx.moveTo(x + px * k + pr0 * k * .9, y + (py + 4) * k); cx.arc(x + px * k, y + (py + 4) * k, pr0 * k * .9, 0, Math.PI); } cx.fill(); }
      cx.restore(); }
    if (D > .2 && !snow) for (const b of birds) { if (!reduce) b.x += b.v * dt * .3; if (b.x > 1.1) b.x = -.1; const bx = b.x * W, by = b.y * H + Math.sin(t * .7 + b.p) * 8, fl = Math.sin(t * 9 + b.p) * 4;
      cx.strokeStyle = `rgba(40,60,80,${.6 * D})`; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(bx - 7, by - fl); cx.quadraticCurveTo(bx - 3, by - 2, bx, by); cx.quadraticCurveTo(bx + 3, by - 2, bx + 7, by - fl); cx.stroke(); }
    // fireworks on New Year's night
    if (CAL.newyear || (CAL.xmas && mode === "night" && false)) { if (!reduce && Math.random() < .05) fireworks.push({ x: W * (.15 + Math.random() * .7), y: H * (.08 + Math.random() * .2), t: t, c: pick(NEON) });
      for (let i = fireworks.length - 1; i >= 0; i--) { const f = fireworks[i], k = (t - f.t) / 1.6; if (k > 1) { fireworks.splice(i, 1); continue; } for (let j = 0; j < 22; j++) { const a = j / 22 * 7; cx.fillStyle = rgb(f.c, 1 - k); cx.beginPath(); cx.arc(f.x + Math.cos(a) * k * 60, f.y + Math.sin(a) * k * 60 + k * k * 20, 2, 0, 7); cx.fill(); } } }
    // glow under the floating tile
    const gc = pr(WS / 2, WS / 2, -1.4); const glow = cx.createRadialGradient(gc[0], gc[1] + S * 6, 0, gc[0], gc[1] + S * 6, WS * S * .95);
    glow.addColorStop(0, N > .3 ? `rgba(255,140,60,${.4 * N})` : `rgba(30,60,70,${.22 * D})`); glow.addColorStop(1, "rgba(0,0,0,0)"); cx.fillStyle = glow; cx.fillRect(0, 0, W, H);

    /* ---- tile & ground ---- */
    const TH = 1.6, side = [70, 50, 44];
    poly([pr(WS, 0, 0), pr(WS, WS, 0), pr(WS, WS, -TH), pr(WS, 0, -TH)], T(side, .9));
    poly([pr(0, WS, 0), pr(WS, WS, 0), pr(WS, WS, -TH), pr(0, WS, -TH)], T(side, .65));
    for (let k = 1; k < 4; k++) { const z = -TH * k / 4; cx.strokeStyle = "rgba(0,0,0,.12)"; cx.lineWidth = 1; cx.beginPath(); const a = pr(0, WS, z), b = pr(WS, WS, z), c2 = pr(WS, 0, z); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.lineTo(c2[0], c2[1]); cx.stroke(); }
    cx.strokeStyle = N > .3 ? `rgba(255,160,80,${.6 * N})` : "rgba(255,255,255,.4)"; cx.lineWidth = 1.5;
    cx.beginPath(); const e1 = pr(0, WS, 0), e2 = pr(WS, WS, 0), e3 = pr(WS, 0, 0); cx.moveTo(e1[0], e1[1]); cx.lineTo(e2[0], e2[1]); cx.lineTo(e3[0], e3[1]); cx.stroke();
    flat(0, 0, WS, WS, T(snow ? [214, 220, 228] : [178, 170, 160], 1));
    const pave = snow ? [222, 226, 232] : [200, 190, 176];
    BR.forEach(rx => BR.forEach(ry => flat(rx[0], ry[0], rx[1], ry[1], T(pave, 1))));
    const grassC = snow ? SNOW : season === "autumn" ? [140, 150, 80] : season === "spring" ? [110, 180, 96] : [92, 162, 88];
    for (const [a, b, c2, d] of grass) { flat(a, b, c2, d, T(grassC, 1)); if (snow) for (let k = 0; k < 6; k++) { const p = pr(lerp(a, c2, hash(a * 7 + k)), lerp(b, d, hash(b * 3 + k)), 0); cx.fillStyle = T([120, 160, 120], .9, .35); cx.beginPath(); cx.ellipse(p[0], p[1], S * .5, S * .2, 0, 0, 7); cx.fill(); } }
    if (pond) { const [px0, py0] = [BR[PARK[0]][0] + 1.1, BR[PARK[1]][0] + 1.1], [px1, py1] = [BR[PARK[0]][1] - 1.1, BR[PARK[1]][1] - 1.1];
      const path = snow ? [206, 210, 218] : [218, 202, 168]; flat((px0 + px1) / 2 - 2.1, py0, (px0 + px1) / 2 - .9, py1, T(path, 1)); flat(px0, (py0 + py1) / 2 + 1.4, px1, (py0 + py1) / 2 + 2.6, T(path, 1));
      if (rink && snow) rinkGround(); else { const pts = []; for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2; pts.push(pr(pond.x + Math.cos(a) * pond.r, pond.y + Math.sin(a) * pond.r * .8, 0)); }
      const pc = pr(pond.x, pond.y, 0); poly(pts, T([190, 180, 164], 1)); poly(pts.map(([x, y]) => [lerp(x, pc[0], .12), lerp(y, pc[1], .12)]), T(snow ? [176, 214, 236] : [60, 150, 200], 1));
      if (snow) { cx.strokeStyle = "rgba(255,255,255,.55)"; cx.lineWidth = 1; for (let k = 0; k < 4; k++) { cx.beginPath(); cx.ellipse(pc[0] + (k - 1.5) * 6, pc[1], pond.r * S * (.3 + k * .12), pond.r * S * (.12 + k * .05), 0, 0, 3); cx.stroke(); } }
      else { const rr = ((t * .35) % 1); cx.strokeStyle = `rgba(255,255,255,${.5 * (1 - rr)})`; cx.lineWidth = 1.2; cx.beginPath(); cx.ellipse(pc[0], pc[1], pond.r * S * .8 * rr, pond.r * S * .4 * rr, 0, 0, 7); cx.stroke(); } } }
    const asphalt = T(snow ? [70, 72, 82] : [58, 58, 66], 1), curbC = T(snow ? [240, 244, 250] : [220, 214, 200], 1);
    for (const c of RC) for (const e of [-RH, RH]) { flat(0, c + e - .1, WS, c + e + .1, curbC); flat(c + e - .1, 0, c + e + .1, WS, curbC); }
    for (const c of RC) { flat(0, c - RH, WS, c + RH, asphalt); flat(c - RH, 0, c + RH, WS, asphalt); }
    if (snow) for (const c of RC) for (const e of [-1, 1]) { flat(0, c + e * (RH - .25) - .12, WS, c + e * (RH - .25) + .12, T(SNOW, .92, .7)); flat(c + e * (RH - .25) - .12, 0, c + e * (RH - .25) + .12, WS, T(SNOW, .92, .7)); }
    const orange = N > .3 ? `rgba(255,170,70,${.75 + .25 * N})` : "rgba(240,170,40,1)";
    for (const c of RC) { let a = ENDZ; for (const ic of [...RC, WS + RH + ZO + 1]) { const b = Math.min(ic - ZO - .6, WS - ENDZ); if (b > a) { flat(a, c - .12, b, c - .04, orange); flat(a, c + .04, b, c + .12, orange); flat(c - .12, a, c - .04, b, orange); flat(c + .04, a, c + .12, b, orange); } a = ic + ZO + .6; } }
    const white = `rgba(255,255,255,${.7 + .25 * D})`;
    for (const ix of RC) for (const iy of RC) {
      flat(ix - STOP - .1, iy, ix - STOP + .1, iy + RH, white); flat(ix + STOP - .1, iy - RH, ix + STOP + .1, iy, white);
      flat(ix - RH, iy - STOP - .1, ix, iy - STOP + .1, white); flat(ix, iy + STOP - .1, ix + RH, iy + STOP + .1, white);
      for (let k = 0; k < 7; k++) { const o = -RH + .2 + k * (2 * RH - .4) / 7, w = (2 * RH - .4) / 14; for (const s of [-1, 1]) { flat(ix + s * ZO - .4, iy + o, ix + s * ZO + .4, iy + o + w, white); flat(ix + o, iy + s * ZO - .4, ix + o + w, iy + s * ZO + .4, white); } }
    }
    // extra zebras near the street ends, so every side of every block has a crossing
    for (const c of RC) for (const X of XW) for (let k = 0; k < 7; k++) { const o = -RH + .2 + k * (2 * RH - .4) / 7, w = (2 * RH - .4) / 14; flat(X - .4, c + o, X + .4, c + o + w, white); flat(c + o, X - .4, c + o + w, X + .4, white); }
    // turnarounds: pave the strip to the edge, then a rounded asphalt end with a curb
    for (const r of roadEnds) { const out = r.e ? 1 : -1, E = r.e ? WS - ENDZ : ENDZ, P = (u, v) => r.ax === "x" ? [u, v] : [v, u];
      const [a0, b0] = P(r.e ? E : 0, r.c - RH - .12), [a1, b1] = P(r.e ? WS : E, r.c + RH + .12); flat(Math.min(a0, a1), Math.min(b0, b1), Math.max(a0, a1), Math.max(b0, b1), T(pave, 1));
      const ring = (rad, z) => { const pts = []; for (let k = 0; k <= 16; k++) { const an = -Math.PI / 2 + Math.PI * k / 16, q = P(E + out * Math.cos(an) * rad * .95, r.c + Math.sin(an) * rad); pts.push(pr(q[0], q[1], z || 0)); } return pts; };
      poly(ring(RH + .12), curbC); poly(ring(RH - .02), asphalt);
      if (snow) { cx.strokeStyle = "rgba(255,255,255,.7)"; cx.lineWidth = Math.max(1.5, S * .1); cx.beginPath(); ring(RH - .3).forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); }
      const m = P(E + out * .2, r.c), m2 = pr(m[0], m[1], 0); cx.fillStyle = `rgba(255,255,255,${.55 + .3 * D})`; cx.font = `700 ${Math.max(8, S * .5)}px Inter, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("↻", m2[0], m2[1]); }
    // sun shadows of buildings and trees (one path, so overlaps do not double-darken)
    if (D > .05) { const a = lerp(.15, 1.42, clamp(SK.prog, 0, 1)), L = clamp(1.6 - SK.e * 1.6, .5, 2.4), vx = Math.cos(a) * L, vy = Math.sin(a) * L;
      cx.beginPath();
      for (const b of buildings) { const hh = b.h + (b.roof !== "flat" ? 1 : 0); const pts = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]].flatMap(([x, y]) => [pr(x, y, 0), pr(x + vx * hh * .5, y + vy * hh * .5, 0)]); hullPath(pts); }
      cx.fillStyle = `rgba(20,30,70,${.2 * D})`; cx.fill(); }
    // warm light pools at night: lamps and lit shop windows
    if (N > .15) { for (const l of lamps) { const p = pr(l.x, l.y, 0); const lg = cx.createRadialGradient(p[0], p[1], 0, p[0], p[1], S * 2.6); lg.addColorStop(0, `rgba(255,180,90,${.32 * N})`); lg.addColorStop(1, "rgba(255,160,80,0)"); cx.fillStyle = lg; cx.beginPath(); cx.ellipse(p[0], p[1], S * 2.6, S * 1.4, 0, 0, 7); cx.fill(); }
      for (const b of buildings) if (b.shopL) { const p = pr((b.x0 + b.x1) / 2, b.y1 + .7, 0); cx.fillStyle = `rgba(255,190,110,${.16 * N})`; cx.beginPath(); cx.ellipse(p[0], p[1], S * (b.x1 - b.x0) * .6, S * .6, 0, 0, 7); cx.fill(); }
      for (const c of cars) { const hx = c.ax === "x" ? c.p + c.dir * (c.L / 2 + 1.4) : c.lane, hy = c.ax === "y" ? c.p + c.dir * (c.L / 2 + 1.4) : c.lane; const p = pr(hx, hy, 0);
        const cg = cx.createRadialGradient(p[0], p[1], 0, p[0], p[1], S * 1.6); cg.addColorStop(0, `rgba(255,236,190,${.35 * N})`); cg.addColorStop(1, "rgba(255,236,190,0)"); cx.fillStyle = cg; cx.beginPath(); cx.ellipse(p[0], p[1], S * 1.6, S * .9, 0, 0, 7); cx.fill(); } }

    if (G && G.route && G.route.length > 1) { cx.save(); cx.setLineDash([S * .18, S * .22]); cx.lineDashOffset = -t * S; cx.strokeStyle = "rgba(167,139,250,.95)"; cx.lineWidth = Math.max(2, S * .1); cx.lineCap = "round"; cx.beginPath();
      G.route.forEach((q, i) => { const p = pr(q[0], q[1], .02); i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); }); cx.stroke(); cx.restore();
      const e = G.route[G.route.length - 1], p = pr(e[0], e[1], 0); cx.strokeStyle = "rgba(94,234,212,.95)"; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(p[0], p[1], S * .45 * (1 + .15 * Math.sin(t * 5)), S * .26 * (1 + .15 * Math.sin(t * 5)), 0, 0, 7); cx.stroke(); }
    /* ---- objects, painter's order ---- */
    const items = [];
    for (const b of buildings) items.push([(b.x0 + b.x1) / 2 + (b.y0 + b.y1) / 2, 0, b]);
    for (const o of trees) items.push([o.x + o.y, 1, o]);
    for (const o of bushes) items.push([o.x + o.y - .3, 2, o]);
    for (const o of lamps) items.push([o.x + o.y, 3, o]);
    for (const o of tlights) items.push([o.x + o.y, 4, o]);
    for (const o of signs) items.push([o.x + o.y, 5, o]);
    for (const o of cars) { const x = o.ax === "x" ? o.p : o.lane, y = o.ax === "x" ? o.lane : o.p; items.push([x + y, 6, o]); }
    for (const o of walkers) { const q = walkPos(o), sg = Math.sign(o.v) || 1, it = { x: q[0], y: q[1], w: o };
      if (o.act === "dog") it.dog = walkPos({ b: o.b, s: (o.s + sg * .006 + 1) % 1 }); if (o.act === "kid") it.kid = walkPos({ b: o.b, s: (o.s - sg * .0035 + 1) % 1 }); if (o.act === "pram") it.pram = walkPos({ b: o.b, s: (o.s + sg * .0045 + 1) % 1 });
      items.push([q[0] + q[1], 7, it]); }
    for (const o of bikes) { const x = o.ax === "x" ? o.p : o.lane, y = o.ax === "x" ? o.lane : o.p; items.push([x + y, 12, o]); }
    for (const [x, y] of benches) items.push([x + y, 8, { x, y }]);
    for (const j of jobs) { if (j.k === "snowman" && !snow) continue; if (j.k === "skater" && !snow) continue; let x = j.x, y = j.y;
      if (j.path) { const k = (t * .02 + (j.k === "post" ? .5 : 0)) % 1; const [ya, xa, xb] = j.path; x = lerp(xa - 9.6, xb, k) * 0 + lerp(ya, xb - .3, k); y = ya > 20 ? 25.0 : 39.1; }
      if (j.k === "skater") { x = pond.x + Math.cos(t * .7) * pond.r * .55; y = pond.y + Math.sin(t * .7) * pond.r * .4; }
      j.cx = x; j.cy = y; items.push([x + y + .2, 9, Object.assign({}, j, { x, y })]); }
    if (CAL.nik) { const q = walkPos(nick); nick.cx = q[0]; nick.cy = q[1]; items.push([q[0] + q[1], 10, { x: q[0], y: q[1] }]); }
    else if (CAL.hero) { const q = walkPos(nick); nick.cx = q[0]; nick.cy = q[1]; items.push([q[0] + q[1], 21, { x: q[0], y: q[1], h: CAL.hero }]); }
    if (snow && hill) { // winter park: sledding hill, skiers, a busy skating rink, snow drifts on corners
      items.push([hill.x + hill.y - .3, 15, hill]); for (const d of drifts) items.push([d.x + d.y - .1, 15, d]);
      for (let i = 0; i < 3; i++) { const ph = (t * .085 + i / 3) % 1, dir = SLED[i], n = Math.hypot(dir[0], dir[1]), ux = dir[0] / n, uy = dir[1] / n, slide = ph < .5, run = hill.r + 1.3;
        const d = slide ? Math.pow(ph / .5, 1.7) * run : (1 - (ph - .5) / .5) * run, x = hill.x + ux * d, y = hill.y + uy * d; items.push([x + y + .05, 16, { x, y, ux, uy, slide, i, d }]); }
      for (let i = 0; i < 2; i++) { const k = (t * .03 + i * .7) % 2, u = k < 1 ? k : 2 - k, x = lerp(hill.x0 + 1, hill.x1 - 1, u), y = hill.y1 - .5 - i * (rink ? .3 : .55); items.push([x + y, 17, { x, y, dir: k < 1 ? 1 : -1, i }]); }
      if (rink) { const R = rink; items.push([R.x + R.y + R.rx + R.ry + .3, 19, R]); for (const l of lanterns) items.push([l.x + l.y, 20, l]);
        for (let i = 0; i < 11; i++) { let x, y, a = 0;
          if (i === 0) { x = R.x + .15; y = R.y - .1; } // figure skater spinning in the middle
          else { const lane = [.82, .82, .62, .7, .45, .9, .55, .75, .4, .66, .86][i], w = (i === 3 ? .16 : .26 + hash(i * 3.1) * .16) * (i === 8 ? -1 : 1); a = t * w + i * .62 + (i === 2 ? -.16 : 0); x = R.x + Math.cos(a) * R.rx * lane * .92; y = R.y + Math.sin(a) * R.ry * lane * .92; }
          if (i === 2 || i === 6 || i === 7 || i >= 9) continue; items.push([x + y + .2, 18, { x, y, i, a, rink: true }]); } } // Lana: 5 adults (spinner, couple, 2 more) + 2 kids
      else for (let i = 0; i < 4; i++) { const a = t * (.4 + i * .1) * (i % 2 ? -1 : 1) + i * 1.7, rr = pond.r * (.28 + i * .13), x = pond.x + Math.cos(a) * rr, y = pond.y + Math.sin(a) * rr * .8; items.push([x + y + .2, 18, { x, y, i }]); } }
    if (CAL.festive) { for (const f of festoons) items.push([f.ax + f.ay + 1.2, 13, f]); for (const h of huts) items.push([h.x + h.y, 14, h]); }
    if (G && G.player) items.push([G.player.x + G.player.y + .1, 11, G.player]);
    const ph = phaseOf(t);
    for (const ix of RC) for (const iy of RC) {
      if (ph >= 9.6 && ph < 15.4) { const k = (ph - 9.6) / 5.8; for (const s of [-1, 1]) { const x = ix + s * ZO, y = iy - RH - .4 + k * (2 * RH + .8); items.push([x + y, 7, { x, y, c: s < 0 ? [244, 114, 182] : [94, 200, 220], p: ix + s, scarf: [250, 200, 60] }]); } }
      if (ph >= .6 && ph < 6.4) { const k = (ph - .6) / 5.8; for (const s of [-1, 1]) { const y = iy + s * ZO, x = ix + RH + .4 - k * (2 * RH + .8); items.push([x + y, 7, { x, y, c: s < 0 ? [250, 200, 90] : [150, 130, 230], p: iy + s, scarf: [230, 60, 60] }]); } }
    }
    const roofTone = (b, k) => T(snow ? mixC(b.roofC, SNOW, .66) : b.roofC, k);
    items.sort((a, b) => a[0] - b[0]);
    const offB = b => { const l = pr(b.x0, b.y1, 0)[0], r = pr(b.x1, b.y0, 0)[0], bot = pr(b.x1, b.y1, 0)[1], top = pr(b.x0, b.y0, b.h + 3)[1]; return r < -S || l > W + S || bot < -S || top > H + S; };
    const offP = (x, y, up) => { const p = pr(x, y, 0); return p[0] < -S * 4 || p[0] > W + S * 4 || p[1] < -S * 2 || p[1] - S * up > H + S; };
    for (const [, kind, o] of items) {
      if (kind === 0) { if (offB(o)) continue; }
      else if (kind === 6 || kind === 12) { if (offP(o.ax === "x" ? o.p : o.lane, o.ax === "x" ? o.lane : o.p, 3)) continue; }
      else if (kind !== 13 && kind !== 15 && kind !== 19 && !o.big && typeof o.x === "number" && offP(o.x, o.y, 6)) continue;
      if (kind === 0) drawBuildingC(o);
      else if (kind === 1) drawTree(o);
      else if (kind === 2) drawBush(o);
      else if (kind === 3) drawLamp(o);
      else if (kind === 4) drawTL(o);
      else if (kind === 5) drawSign(o);
      else if (kind === 6) drawCar(o);
      else if (kind === 7) drawWalker(o);
      else if (kind === 12) drawBike(o);
      else if (kind === 13) drawFestoon(o);
      else if (kind === 14) drawHut(o);
      else if (kind === 15) drawMound(o);
      else if (kind === 16) drawSled(o);
      else if (kind === 17) drawSkier(o);
      else if (kind === 18) drawSkater(o);
      else if (kind === 19) rinkFront(o);
      else if (kind === 21) drawHero(o);
      else if (kind === 20) drawLantern(o);
      else if (kind === -7) { const f = pr(o.x, o.y, 0); person(f[0], f[1], { coat: o.c, p: o.p, walk: true, scarf: snow ? o.scarf : null, hat: snow ? "beanie" : null, hatC: o.scarf }); }
      else if (kind === 8) { const a = pr(o.x - .5, o.y, .35), b = pr(o.x + .5, o.y, .35); cx.strokeStyle = T([150, 100, 60], 1); cx.lineWidth = S * .16; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); if (snow) { cx.strokeStyle = "rgba(255,255,255,.85)"; cx.lineWidth = S * .06; cx.beginPath(); cx.moveTo(a[0], a[1] - S * .08); cx.lineTo(b[0], b[1] - S * .08); cx.stroke(); } }
      else if (kind === 9) drawJob(o);
      else if (kind === 10) drawNicholas(o);
      else if (kind === 11) drawPlayer(o);
    }
    if (G && G.trails) { cx.save(); for (const tr of G.trails) { cx.fillStyle = tr.color; const gap = Math.max(8, S * .34), r = Math.max(2, S * .075); let carry = 0;
      for (let i = 1; i < tr.pts.length; i++) { const a = pr(tr.pts[i - 1][0], tr.pts[i - 1][1], .02), b = pr(tr.pts[i][0], tr.pts[i][1], .02), L = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = carry;
        while (d < L) { const k = d / L; cx.beginPath(); cx.arc(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, r, 0, 7); cx.fill(); d += gap; } carry = d - L; } } cx.restore(); }
    if (G) drawOverlay(G);
    // wind: snowflakes in winter, glowing motes otherwise
    const fk = dt * 30; if (snow) for (const f of flakes) { if (!reduce) { f.y += .0011 * f.s * fk; f.x += ((.0003 + wind * .0006) * f.s + Math.sin(t + f.p) * .0003) * fk; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } if (f.x > 1.02) f.x = -.02; }
      cx.fillStyle = `rgba(255,255,255,${.55 + .35 * f.s / 1.7})`; cx.beginPath(); cx.arc(f.x * W, f.y * H, 1 + f.s, 0, 7); cx.fill(); }
    else if (!reduce) for (const m of motes) { m.x += (.0005 + wind * .0007) * m.s * fk; m.y += (Math.sin(t + m.p) * .0004 - .0001) * fk; if (m.x > 1.05) m.x = -.05; if (m.y < -.05) m.y = 1.02; if (m.y > 1.05) m.y = 0;
      const c = season === "autumn" ? [230, 140, 60] : season === "spring" ? [255, 190, 210] : N > .4 ? m.c : [255, 255, 255]; cx.fillStyle = rgb(c, .55); cx.beginPath(); cx.ellipse(m.x * W, m.y * H, 2 * m.s, 1.2 * m.s, t + m.p, 0, 7); cx.fill(); }

    /* ---------- game layer ---------- */
    function drawPlayer(o) {
      const L = Object.assign({ coat: [167, 139, 250], pants: [44, 40, 80], hair: [92, 58, 36], style: "long", skin: [244, 208, 178], hat: "beanie", hatC: [244, 114, 182], scarf: [94, 234, 212], acc: "backpack", ring: [250, 204, 21] }, window.PLAYER_LOOK || {});
      const f = pr(o.x, o.y, 0), pulse = (Math.sin(t * 4) + 1) / 2, rc = L.ring;
      const g = cx.createRadialGradient(f[0], f[1], 0, f[0], f[1], S * .8); g.addColorStop(0, rgb(rc, .55)); g.addColorStop(1, rgb(rc, 0)); cx.fillStyle = g; cx.beginPath(); cx.ellipse(f[0], f[1], S * .8, S * .46, 0, 0, 7); cx.fill();
      cx.strokeStyle = rgb(rc, .95); cx.lineWidth = 3; cx.beginPath(); cx.ellipse(f[0], f[1], S * .5, S * .29, 0, 0, 7); cx.stroke();
      cx.strokeStyle = rgb(rc, .6 * (1 - pulse)); cx.lineWidth = 2; cx.beginPath(); cx.ellipse(f[0], f[1], S * (.5 + pulse * .45), S * (.29 + pulse * .26), 0, 0, 7); cx.stroke();
      const fj = pr(o.x, o.y, o.jz || 0), S0 = S; S = S * 1.3; // she is a bit bigger than everyone else
      try { person(fj[0], fj[1], { coat: L.coat, top: L.top || L.coat, pants: L.pants, legs: L.pants, shoes: L.shoes, cape: L.cape, tie: L.tie, apron: L.apron, hair: L.hair, style: L.style, skin: L.skin, acc: L.acc, winter: L.winter !== false, run: o.walk && o.run, p: o.p || 0, walk: o.walk, scarf: L.scarf, hat: L.hat, hatC: L.hatC, long: L.long, skirt: L.skirt, beard: L.beard, glasses: L.glasses }); } finally { S = S0; }
      // bouncing arrow above the head so she is easy to find
      const top = fj[1] - S * 1.3 * 1.25 - 10 - Math.abs(Math.sin(t * 3)) * 6;
      cx.fillStyle = rgb(rc); cx.shadowColor = rgb(rc); cx.shadowBlur = 10; cx.beginPath(); cx.moveTo(fj[0] - 8, top - 10); cx.lineTo(fj[0] + 8, top - 10); cx.lineTo(fj[0], top); cx.closePath(); cx.fill(); cx.shadowBlur = 0;
      cx.strokeStyle = "rgba(20,16,30,.8)"; cx.lineWidth = 1.5; cx.stroke();
    }
    /* Lana 12-21: main lessons = the SAME crystals as on the lessons street (rhombus, white border, gloss, 3D edge);
       residents + hero of the week = round coins with an outer ring. Own vector icons, always inside the shape. */
    function P_CHK() { cx.lineWidth = 2.6; cx.beginPath(); cx.moveTo(-4.3, .2); cx.lineTo(-1.2, 3.3); cx.lineTo(4.5, -3); cx.stroke(); }
    function pIcon(s, x, y, sz, ink, bg) {
      cx.save(); cx.translate(x, y); const k = sz / 14; cx.scale(k, k); cx.fillStyle = ink; cx.strokeStyle = ink; cx.lineCap = "round"; cx.lineJoin = "round";
      if (s === "🔒") { cx.lineWidth = 1.8; cx.beginPath(); cx.arc(0, -2.2, 3.1, Math.PI, 0); cx.stroke(); cx.beginPath(); cx.moveTo(-3.1, -2.2); cx.lineTo(-3.1, -.6); cx.moveTo(3.1, -2.2); cx.lineTo(3.1, -.6); cx.stroke(); rr(-4.6, -.8, 9.2, 6.6, 1.6); cx.fill(); cx.fillStyle = bg; cx.beginPath(); cx.arc(0, 2.2, 1.1, 0, 7); cx.fill(); }
      else if (s === "✓") P_CHK();
      else if (s === "★") { cx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 2.4 : 5.4, a = -Math.PI / 2 + i * Math.PI / 5; cx[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r + .4); } cx.closePath(); cx.fill(); }
      else { const L = [...String(s)].length; cx.font = `800 ${L > 2 ? 8 : L > 1 ? 10.5 : 13}px Inter, system-ui, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(s, 0, .6); }
      cx.restore(); }
    function pShade(c, k) { const h = String(c).replace("#", ""); if (h.length !== 6) return "rgba(0,0,0,.35)"; return "rgb(" + [0, 2, 4].map(i => Math.round(parseInt(h.substr(i, 2), 16) * k)).join(",") + ")"; }
    function pLight(c) { const h = String(c).replace("#", ""); if (h.length !== 6) return false; const v = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); return .299 * v[0] + .587 * v[1] + .114 * v[2] > 175; }
    function pin(p, m) {
      if (m.kind !== "unit" && m.kind !== "npc" && m.kind !== "hero") return pinOld(p, m);
      const bob = Math.sin(t * 3 + (m.x + m.y)) * 3, y = p[1] - 6 + bob; let cy0;
      cx.fillStyle = "rgba(0,0,0,.25)"; cx.beginPath(); cx.ellipse(p[0], p[1] + 2, 11, 4, 0, 0, 7); cx.fill();
      cx.strokeStyle = "rgba(255,255,255,.5)"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p[0], p[1]); cx.lineTo(p[0], y); cx.stroke();
      if (m.lit && cam.z > 1.7) { const lg = cx.createRadialGradient(p[0], p[1] + 18, 3, p[0], p[1] + 18, 40); lg.addColorStop(0, "rgba(255,214,130,.55)"); lg.addColorStop(.45, "rgba(255,190,90,.22)"); lg.addColorStop(1, "rgba(255,180,80,0)"); cx.fillStyle = lg; cx.beginPath(); cx.arc(p[0], p[1] + 18, 40, 0, 7); cx.fill(); }
      if (m.kind === "unit") {
        const lock = m.icon === "🔒", cur = !!m.glow, r = cur ? 17 : 14, c = lock ? (m.lc || "#6b7280") : m.color, cyc = y - r - 2;
        cx.save(); cx.translate(p[0], cyc); cx.rotate(Math.PI / 4); const sd = r * 1.44, h0 = -sd / 2;
        if (cur) { cx.fillStyle = c; cx.globalAlpha = .28; rr(h0 - 5, h0 - 5, sd + 10, sd + 10, 9); cx.fill(); cx.globalAlpha = 1; cx.shadowColor = c; cx.shadowBlur = 18; }
        cx.fillStyle = lock ? "rgba(0,0,0,.3)" : pShade(c, .66); rr(h0 + 3, h0 + 3, sd, sd, 6); cx.fill(); cx.shadowBlur = 0; /* 3D edge like the street crystals */
        cx.fillStyle = lock ? "rgba(30,26,58,.82)" : c; rr(h0, h0, sd, sd, 6); cx.fill();
        cx.strokeStyle = lock ? (m.lc ? m.lc + "99" : "rgba(255,255,255,.28)") : cur ? "#fff" : "rgba(255,255,255,.6)"; cx.lineWidth = cur ? 2.6 : 1.8; cx.stroke();
        cx.fillStyle = lock ? "rgba(255,255,255,.16)" : "rgba(255,255,255,.45)"; rr(h0 + sd * .16, h0 + sd * .16, sd * .3, sd * .11, 2); cx.fill(); cx.restore();
        const ink = lock ? "rgba(255,255,255,.62)" : pLight(c) ? (m.ink && m.ink !== "#fff" ? m.ink : "#1b1530") : "#fff";
        if (!lock && !pLight(c)) { cx.shadowColor = "rgba(0,0,0,.35)"; cx.shadowBlur = 2; }
        pIcon(m.icon, p[0], cyc, cur ? 15 : 12.5, ink, lock ? "rgba(30,26,58,1)" : c); cx.shadowBlur = 0; cy0 = cyc; m._r = r * 1.2;
      } else {
        const r = 12, cyc = y - r - 2;
        if (m.glow) { cx.shadowColor = m.color; cx.shadowBlur = 14; }
        cx.fillStyle = "rgba(24,21,46,.6)"; cx.beginPath(); cx.arc(p[0], cyc, r + 3.5, 0, 7); cx.fill(); cx.shadowBlur = 0;
        cx.strokeStyle = m.color; cx.lineWidth = 1.6; cx.stroke();
        cx.fillStyle = m.color; cx.beginPath(); cx.arc(p[0], cyc, r - 1, 0, 7); cx.fill();
        pIcon(m.icon, p[0], cyc, 13.5, m.ink || "#1b1530", m.color); cy0 = cyc; m._r = r + 3.5;
      }
      if (m.label && (m.hover || cy0 - m._r - 24 > hudB()) && (m.hover || (cam.z > 1.7 && (m.glow || m.kind !== "unit")))) { cx.font = `600 ${m.hover ? 13 : 11}px Inter, system-ui, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; const tw = cx.measureText(m.label).width + 16, ly = cy0 - m._r - 14;
        if (m.hover || lblFree(p[0] - tw / 2, ly - 10, tw, 20)) { cx.fillStyle = m.hover ? "rgba(255,255,255,.96)" : "rgba(24,21,46,.55)"; rr(p[0] - tw / 2, ly - 10, tw, 20, 10); cx.fill(); if (!m.hover) { cx.strokeStyle = "rgba(255,255,255,.18)"; cx.lineWidth = 1; cx.stroke(); } cx.fillStyle = m.hover ? "#1b1530" : "#fff"; cx.fillText(m.label, p[0], ly); } }
      if (m.lit && cam.z > 1.7) { const bx = p[0] + m._r * .95, by = cy0 - m._r * .85; cx.shadowColor = "#ffd27a"; cx.shadowBlur = 10; cx.fillStyle = "#ffd27a"; cx.beginPath(); cx.arc(bx, by, 7, 0, 7); cx.fill(); cx.shadowBlur = 0; cx.strokeStyle = "#fff3d0"; cx.lineWidth = 1.5; cx.stroke(); cx.fillStyle = "#3a2600"; cx.font = "800 9px Inter, system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(m.lit, bx, by + .5); }
      m.sx = p[0]; m.sy = cy0;
    }
    function pinOld(p, m) {
      const bob = Math.sin(t * 3 + (m.x + m.y)) * 3, y = p[1] - 6 + bob, r = m.big ? 15 : 12;
      cx.fillStyle = "rgba(0,0,0,.25)"; cx.beginPath(); cx.ellipse(p[0], p[1] + 2, r * .7, r * .25, 0, 0, 7); cx.fill();
      cx.strokeStyle = "rgba(255,255,255,.5)"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(p[0], p[1]); cx.lineTo(p[0], y); cx.stroke();
      if (m.lit && cam.z > 1.7) { const lg = cx.createRadialGradient(p[0], p[1] + 18, 3, p[0], p[1] + 18, 40); lg.addColorStop(0, "rgba(255,214,130,.55)"); lg.addColorStop(.45, "rgba(255,190,90,.22)"); lg.addColorStop(1, "rgba(255,180,80,0)"); cx.fillStyle = lg; cx.beginPath(); cx.arc(p[0], p[1] + 18, 40, 0, 7); cx.fill(); } // lesson.js: passed lessons light their stage
      if (m.glow) { cx.shadowColor = m.color; cx.shadowBlur = 16; }
      cx.fillStyle = m.color; cx.beginPath(); cx.arc(p[0], y - r, r, 0, 7); cx.fill(); cx.shadowBlur = 0;
      cx.strokeStyle = "rgba(255,255,255,.9)"; cx.lineWidth = 2; cx.stroke();
      cx.fillStyle = m.ink || "#1b1530"; cx.font = `700 ${r * 1.15}px Inter, system-ui, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(m.icon, p[0], y - r + 1);
      if (m.label && (m.hover || y - 2 * r - 24 > hudB()) && (m.hover || (cam.z > 1.7 && (m.glow || m.kind !== "unit")))) { cx.font = `600 ${m.hover ? 13 : 11}px Inter, system-ui, sans-serif`; const tw = cx.measureText(m.label).width + 16, ly = y - 2 * r - 14;
        if (m.hover || lblFree(p[0] - tw / 2, ly - 10, tw, 20)) { cx.fillStyle = m.hover ? "rgba(255,255,255,.96)" : "rgba(24,21,46,.55)"; rr(p[0] - tw / 2, ly - 10, tw, 20, 10); cx.fill(); if (!m.hover) { cx.strokeStyle = "rgba(255,255,255,.18)"; cx.lineWidth = 1; cx.stroke(); } cx.fillStyle = m.hover ? "#1b1530" : "#fff"; cx.fillText(m.label, p[0], ly); } }
      if (m.lit && cam.z > 1.7) { const bx = p[0] + r * .95, by = y - r * 1.75; cx.shadowColor = "#ffd27a"; cx.shadowBlur = 10; cx.fillStyle = "#ffd27a"; cx.beginPath(); cx.arc(bx, by, 7, 0, 7); cx.fill(); cx.shadowBlur = 0; cx.strokeStyle = "#fff3d0"; cx.lineWidth = 1.5; cx.stroke(); cx.fillStyle = "#3a2600"; cx.font = "800 9px Inter, system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(m.lit, bx, by + .5); }
      m.sx = p[0]; m.sy = y - r;
    }
    function rr(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
    function drawOverlay(G) {
      if (G.player) { const p = pr(G.player.x, G.player.y, 1.9 + (G.player.jz || 0)), y = p[1] - 8 + Math.sin(t * 4) * 3; cx.fillStyle = "rgba(167,139,250,.95)"; cx.beginPath(); cx.moveTo(p[0] - 9, y - 12); cx.lineTo(p[0] + 9, y - 12); cx.lineTo(p[0], y); cx.closePath(); cx.fill();
        cx.font = "700 11px Inter, system-ui, sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; const hn = String(((window.APP || {}).S || {}).profile?.name || (localStorage.getItem("lana-owner") === "1" ? "Lana" : "Ти")).slice(0, 14), tw = cx.measureText(hn).width + 14; cx.fillStyle = "rgba(167,139,250,.95)"; rr(p[0] - tw / 2, y - 32, tw, 18, 9); cx.fill(); cx.fillStyle = "#1b1530"; cx.fillText(hn, p[0], y - 23); }
      const far = (G.zoom || 1) <= .75; /* Lana 12-17: zoomed out = only level badges + the current stage, no cloud of small icons */
      const placed = [], ms = (G.markers || []).slice().sort((a, b) => (a.kind === "unit" ? 0 : 1) - (b.kind === "unit" ? 0 : 1)); /* level/stage pins first; hero, park etc. step aside so they never cover a level (Lana 12-17) */
      LBL = []; for (const m of ms) { if (far && !m.glow) { m.sx = null; continue; } /* Lana 12-17 (evening): normal zoom = ALL tasks visible («?», locks, stages); only the fully zoomed-out view keeps one pin per level */ let x = m.x, y = m.y; if (m.follow) { x = m.follow.cx ?? x; y = m.follow.cy ?? y; m.x = x; m.y = y; } let p = pr(x, y, m.z || 0);
        if (m.kind !== "unit") for (let k = 0; k < 6 && placed.some(q => Math.abs(q[0] - p[0]) < 30 && Math.abs(q[1] - p[1]) < 34); k++) p = [p[0] + 26, p[1] - 8];
        pin(p, m); placed.push(p); }
      for (const L of G.labels || []) { const p = pr(L.x, L.y, L.z || 9); L.sx = p[0]; L.sy = p[1]; cx.textAlign = "left"; cx.textBaseline = "middle"; // Lana 12-17: small light-glass chips in the app style, no big gradient boards
        const small = L.compact, fs = small ? 12 : 14, ff = "Inter, system-ui, sans-serif";
        if (L.level) { const code = L.code || "", c1 = L.color || "#f472b6"; cx.font = `800 ${fs}px ${ff}`; const cw = cx.measureText(code).width; cx.font = `600 ${fs - 1}px ${ff}`; const sub = L.short || "", sw = sub ? cx.measureText(sub).width : 0;
          const d = fs + 12, w = d + (sub ? sw + 18 : 8), h = d + 6, x0 = p[0] - w / 2, y0 = p[1] - h / 2;
          cx.fillStyle = "rgba(24,21,46,.5)"; rr(x0, y0, w, h, h / 2); cx.fill();
          cx.strokeStyle = "rgba(255,255,255,.3)"; cx.lineWidth = 1; rr(x0 + .5, y0 + .5, w - 1, h - 1, h / 2 - .5); cx.stroke();
          const cxm = x0 + 3 + d / 2, cym = y0 + h / 2; cx.fillStyle = c1; cx.beginPath(); cx.arc(cxm, cym, d / 2, 0, 7); cx.fill(); // level colour only in the round badge
          if (L.pct != null && L.pct > 0) { cx.strokeStyle = "#fff"; cx.lineWidth = 2; cx.beginPath(); cx.arc(cxm, cym, d / 2 - 1.5, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, L.pct)); cx.stroke(); }
          cx.font = `800 ${fs - 2}px ${ff}`; cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.fillText(code, cxm, cym + .5); cx.textAlign = "left";
          if (sub) { cx.font = `600 ${fs - 1}px ${ff}`; cx.fillStyle = "rgba(255,255,255,.96)"; cx.fillText(sub, x0 + d + 11, cym + .5); } }
        else { cx.font = `600 ${fs - 1}px ${ff}`; const w = cx.measureText(L.text).width + 22, h = fs + 12, x0 = p[0] - w / 2, y0 = p[1] - h / 2;
          cx.fillStyle = "rgba(24,21,46,.42)"; rr(x0, y0, w, h, h / 2); cx.fill(); cx.strokeStyle = "rgba(255,255,255,.18)"; cx.lineWidth = 1; rr(x0 + .5, y0 + .5, w - 1, h - 1, h / 2 - .5); cx.stroke();
          cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.fillText(L.text, p[0], p[1] + .5); } }
    }
    /* ---------- helpers ---------- */
    function hullPath(pts) {
      pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lo = [], up = []; for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
      const h = lo.slice(0, -1).concat(up.slice(0, -1)); cx.moveTo(h[0][0], h[0][1]); for (let i = 1; i < h.length; i++) cx.lineTo(h[i][0], h[i][1]); cx.closePath();
    }
    function boxF(x0, y0, x1, y1, z0, z1, col, kt = 1.08, kr = .95, kl = .72, topCol) {
      const a = pr(x1, y0, z0), b = pr(x1, y1, z0), c = pr(x0, y1, z0), A = pr(x1, y0, z1), B = pr(x1, y1, z1), C2 = pr(x0, y1, z1), D2 = pr(x0, y0, z1);
      polyS([a, b, B, A], T(col, kr)); polyS([b, c, C2, B], T(col, kl)); if (kt) polyS([A, B, C2, D2], T(topCol || col, kt));
    }
    function onFace(b, f, u0, u1, z0, z1, fill, out = 0) { const P = f === "R" ? (u, z) => pr(b.x1 + out, b.y1 - u, z) : (u, z) => pr(b.x0 + u, b.y1 + out, z); poly([P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1)], fill); }
    function faceXf(b, f, u0, z) { const o = f === "R" ? pr(b.x1 + .02, b.y1 - u0, z) : pr(b.x0 + u0, b.y1 + .02, z); const ux = .866 * S / 20, uy = (f === "R" ? -.5 : .5) * S / 20; cx.save(); cx.setTransform(dpr * ux, dpr * uy, 0, dpr * S / 20, dpr * o[0], dpr * o[1]); }
    function faceText(b, f, u0, z, txt, size, color, glowC) { faceXf(b, f, u0, z); cx.font = `700 ${size}px Unbounded, Montserrat, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; if (glowC) { cx.shadowColor = glowC; cx.shadowBlur = 12; } cx.fillStyle = color; cx.fillText(txt, 0, 0); cx.restore(); }
    function bulbs(pts, k0) { if (SPR) { SPB.push([pts, k0]); return; } for (let i = 0; i < pts.length; i++) { const c = NEON[(i + k0) % NEON.length], on = Math.sin(t * 3 + i * 1.3 + k0) > -.2; cx.fillStyle = rgb(c, on ? (.55 + .45 * N) : .25); if (on && N > .4) { cx.shadowColor = rgb(c); cx.shadowBlur = 6; } cx.beginPath(); cx.arc(pts[i][0], pts[i][1], Math.max(1.1, S * .07), 0, 7); cx.fill(); } cx.shadowBlur = 0; }
    function walls(b, x0, y0, x1, y1, z0, z1, floor0, shopWalls) {
      const bx = { x0, y0, x1, y1 }, wx = x1 - x0, wy = y1 - y0;
      boxF(x0, y0, x1, y1, z0, z1, b.col, 0);
      // texture rows, ambient occlusion at the base, a light corner edge, drainpipe
      if (S > 14) { cx.strokeStyle = `rgba(0,0,0,${.05 + .04 * D})`; cx.lineWidth = .6; for (let z = z0 + .3; z < z1; z += .3) { const a = pr(x1, y0, z), c = pr(x1, y1, z), d = pr(x0, y1, z); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.lineTo(d[0], d[1]); cx.stroke(); } }
      for (const f of ["R", "L"]) { const len = f === "R" ? wy : wx, P = f === "R" ? (u, z) => pr(x1, y1 - u, z) : (u, z) => pr(x0 + u, y1, z), g0 = P(0, z0), g1 = P(0, z1);
        const g = cx.createLinearGradient(g0[0], g0[1], g1[0], g1[1]); g.addColorStop(0, `rgba(10,10,30,${.2 + .1 * N})`); g.addColorStop(.35, "rgba(10,10,30,0)"); g.addColorStop(1, `rgba(255,236,210,${.1 * D})`);
        poly([P(0, z0), P(len, z0), P(len, z1), P(0, z1)], g); }
      // rounded corner: a soft highlight on the near vertical edge, darker far edges
      onFace(bx, "R", 0, .09, z0, z1, `rgba(255,245,230,${.1 + .1 * D})`); onFace(bx, "R", .09, .18, z0, z1, `rgba(255,245,230,${.04 + .05 * D})`);
      onFace(bx, "L", wx - .09, wx, z0, z1, `rgba(255,245,230,${.05 + .06 * D})`); onFace(bx, "L", 0, .08, z0, z1, "rgba(0,0,20,.12)"); onFace(bx, "R", wy - .08, wy, z0, z1, "rgba(0,0,20,.1)");
      if (z0 === 0) { const stone = T(mixC(b.col, [120, 116, 120], .55), 1); onFace(bx, "R", 0, wy, 0, .22, stone); onFace(bx, "L", 0, wx, 0, .22, T(mixC(b.col, [120, 116, 120], .55), .9)); onFace(bx, "R", 0, wy, .22, .25, "rgba(255,255,255,.18)"); onFace(bx, "L", 0, wx, .22, .25, "rgba(255,255,255,.14)"); }
      const e0 = pr(x1, y1, z0), e1 = pr(x1, y1, z1); cx.strokeStyle = `rgba(255,240,220,${.12 + .1 * D})`; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(e0[0], e0[1]); cx.lineTo(e1[0], e1[1]); cx.stroke();
      onFace(bx, "R", wy - .16, wy - .1, z0, z1 - .1, T([70, 70, 80], .9));
      const corn = T(mixC(b.col, [240, 230, 210], .45), 1);
      onFace(bx, "R", 0, wy, z1 - .26, z1 - .2, "rgba(0,0,0,.22)"); onFace(bx, "L", 0, wx, z1 - .26, z1 - .2, "rgba(0,0,0,.28)");
      onFace(bx, "R", 0, wy, z1 - .2, z1, corn); onFace(bx, "L", 0, wx, z1 - .2, z1, corn);
      if (snow && z1 === b.h) for (const f of ["R", "L"]) { const len = f === "R" ? wy : wx; for (let u = .08; u < len - .05; u += .16) { const L2 = .1 + hash(b.id * 13 + u * 7) * .26, P = f === "R" ? (uu, z) => pr(x1 + .01, y1 - uu, z) : (uu, z) => pr(x0 + uu, y1 + .01, z); poly([P(u - .045, z1 - .2), P(u + .045, z1 - .2), P(u, z1 - .2 - L2)], "rgba(230,244,255,.92)");
          if (D > .25 && !reduce && hash(b.id * 3 + u * 11) < .16) { const ph = (t * .6 + hash(b.id + u * 5)) % 1, dz = z1 - .2 - L2 - ph * ph * 2.4; if (dz > .05) { const q = P(u, dz); cx.fillStyle = "rgba(190,225,255,.9)"; cx.beginPath(); cx.ellipse(q[0], q[1], Math.max(.8, S * .025), Math.max(1.3, S * .05), 0, 0, 7); cx.fill(); } } } }
      if (z0 === 0 && z1 > 2) { onFace(bx, "R", 0, wy, FH - .06, FH + .02, corn); onFace(bx, "L", 0, wx, FH - .06, FH + .02, corn); }
      if (b.mural && z0 === 0) drawMural(b, bx, wy);
      for (const f of ["R", "L"]) {
        const len = f === "R" ? wy : wx, n = Math.max(1, Math.floor(len / .9)), shopHere = shopWalls && b.shop && (f === "L" ? b.shopL : b.shopR);
        const fl = Math.round((z1 - z0) / FH);
        for (let k = shopHere ? 1 : 0; k < fl; k++) for (let i = 0; i < n; i++) {
          if (b.mural && f === "R" && z0 === 0 && k < 3) continue;
          const r = hash(b.id * 977 + (f === "R" ? 313 : 0) + (k + floor0) * 31 + i), uc = (i + .5) * len / n, zc = z0 + k * FH + .5;
          const slot = Math.floor((t + r * 40) / (8 + r * 14)), lit = hash(slot * 13.7 + r * 991) < .04 + .3 * N;
          const u0 = uc - .17, u1 = uc + .17, wz0 = zc - .32, wz1 = zc + .26;
          onFace(bx, f, u0 - .05, u1 + .05, wz0 - .07, wz0, T(mixC(b.col, [240, 230, 210], .5), 1));
          if (lit && N > .12) { const wc = r < .55 ? [255, 196, 110] : r < .75 ? [255, 222, 160] : r < .88 ? [120, 230, 220] : [255, 140, 170]; onFace(bx, f, u0, u1, wz0, wz1, rgb(wc, .65 + .35 * N));
            if (r > .3 && r < .4) onFace(bx, f, u0 + .05, u0 + .16, wz0, wz1 - .06, rgb([120, 60, 50], .7)); // a curtain
            if (CAL.festive && r > .6 && r < .72) { const sp = f === "R" ? pr(x1 + .01, y1 - uc, zc) : pr(x0 + uc, y1 + .01, zc); cx.fillStyle = "#fff1a8"; if (N > .3) { cx.shadowColor = "#ffd84d"; cx.shadowBlur = 8; } star(sp[0], sp[1], S * .1); cx.shadowBlur = 0; } }
          else { onFace(bx, f, u0, u1, wz0, wz1, rgb(mixC([22, 30, 42], [96, 150, 190], D), .95)); if (D > .3) onFace(bx, f, u0, u0 + .1, wz0, wz1, `rgba(255,255,255,${.35 * D})`); }
          const FP = f === "R" ? (u, z, o = 0) => pr(x1 + o, y1 - u, z) : (u, z, o = 0) => pr(x0 + u, y1 + o, z), trim = T(mixC(b.col, [240, 230, 210], .5), 1);
          if (b.win === "arch") { const pts = []; for (let a = 0; a <= 8; a++) { const th = Math.PI * a / 8; pts.push(FP(uc + Math.cos(th) * .17, wz1 + Math.sin(th) * .16)); } cx.fillStyle = lit && N > .12 ? "rgba(255,206,130,.9)" : rgb(mixC([22, 30, 42], [96, 150, 190], D), .95); cx.beginPath(); pts.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.fill(); cx.strokeStyle = trim; cx.lineWidth = Math.max(1, S * .03); cx.stroke(); }
          if (b.win === "shut" && D > .05 || b.win === "shut" && k > 0) { onFace(bx, f, u0 - .13, u0 - .02, wz0, wz1, T(b.shut, f === "R" ? 1 : .82)); onFace(bx, f, u1 + .02, u1 + .13, wz0, wz1, T(b.shut, f === "R" ? 1 : .82)); }
          if (b.win === "box" && k > 0) { const z2 = wz0 - .04; poly([FP(u0 - .06, z2 - .1, .07), FP(u1 + .06, z2 - .1, .07), FP(u1 + .06, z2, .07), FP(u0 - .06, z2, .07)], T([120, 80, 56], 1));
            for (let q = 0; q < 4; q++) { const pp = FP(u0 + q * .11, z2 + .04, .07); cx.fillStyle = snow ? "#f4f8ff" : rgb([[255, 90, 120], [255, 220, 90], [80, 170, 90], [200, 150, 255]][(q + k + i) % 4]); cx.beginPath(); cx.arc(pp[0], pp[1], Math.max(1.2, S * .05), 0, 7); cx.fill(); } }
          onFace(bx, f, uc - .015, uc + .015, wz0, wz1, trim);
          if (snow && D > .1) onFace(bx, f, u0 - .05, u1 + .05, wz0 - .07, wz0 - .02, "rgba(255,255,255,.9)");
          if (b.balc && f === "L" && k >= 1 && i % 2 === 0 && wx > 2) { const P = (u, z, o) => pr(x0 + u, y1 + o, z); const bz = wz0 - .1;
            poly([P(u0 - .15, bz, 0), P(u1 + .15, bz, 0), P(u1 + .15, bz, .35), P(u0 - .15, bz, .35)], T(mixC(b.col, [230, 220, 210], .5), 1.05));
            cx.strokeStyle = T([50, 50, 60], 1); cx.lineWidth = 1; cx.beginPath(); const r0 = P(u0 - .15, bz + .3, .35), r1 = P(u1 + .15, bz + .3, .35); cx.moveTo(r0[0], r0[1]); cx.lineTo(r1[0], r1[1]); cx.stroke();
            if (hash(b.id + k + i) < .5) { const pp = P(uc, bz + .12, .2); cx.fillStyle = T(snow ? SNOW : [80, 160, 80], 1); cx.beginPath(); cx.arc(pp[0], pp[1], S * .12, 0, 7); cx.fill(); } }
        }
        if (f === "L" && b.bay && z0 === 0 && b.type !== "setback" && wx > 2.4 && b.floors >= 3) { const bu0 = wx * .5 - .5, bu1 = bu0 + 1, zb0 = FH + .12, zb1 = Math.min(z1 - .3, FH * 3.9), d = .3;
          boxF(x0 + bu0, y1, x0 + bu1, y1 + d, zb0, zb1, mixC(b.col, [236, 226, 206], .25), 1.1, .95, .8, snow ? SNOW : null);
          const bb = { x0: x0 + bu0, x1: x0 + bu1, y0: y1, y1: y1 + d }; for (let z = zb0 + .2; z < zb1 - .3; z += FH) { onFace(bb, "L", .14, .86, z, z + .5, N > .2 ? "rgba(255,206,130,.92)" : rgb(mixC([22, 30, 42], [110, 160, 200], D), .95)); onFace(bb, "L", .48, .52, z, z + .5, "rgba(240,230,210,.9)"); onFace(bb, "R", .05, .25, z, z + .5, N > .2 ? "rgba(255,190,110,.8)" : rgb(mixC([22, 30, 42], [90, 140, 180], D), .9)); } }
        if (shopHere) drawShop(b, bx, f, len);
        if (f === "R" && b.fire && z0 === 0 && !b.mural) fireEscape(b, x1, y0, y1, z1);
        if (CAL.festive && b.garland && z1 === b.h && (f === "L" ? b.shopL : b.shopR || b.shopL)) { const pts = []; for (let u = .1; u < len; u += .38) { const P = f === "R" ? pr(x1 + .03, y1 - u, z1 - .2 - Math.abs(Math.sin(u * 2.6)) * .12) : pr(x0 + u, y1 + .03, z1 - .2 - Math.abs(Math.sin(u * 2.6)) * .12); pts.push(P); } bulbs(pts, b.id); }
      }
    }
    function drawBuildingC(b) {
      if (b.noCache || (G && cam.z > 1.5)) return drawBuilding(b); // close-ups show few houses: drawing them live is cheaper than copying big pictures
      const gk = S + "|" + dpr + "|" + Q + "|" + snow + "|" + CAL.festive, sk = TCk + "|" + Math.floor(t / 9) + "|" + Math.floor(t / 11);
      let e = SPC.get(b.id); const ok = e && e.gk === gk;
      if (!ok || e.sk !== sk) { if (sprBudget <= 0) { if (!ok) return drawBuilding(b); } else { sprBudget--; e = buildSprite(b, e, gk, sk); if (!e) return drawBuilding(b); } }
      e.used = sprFrame; const X = e.dx + Math.round((OX - e.ox) * dpr), Y = e.dy + Math.round((OY - e.oy) * dpr), x0 = Math.max(0, -X), y0 = Math.max(0, -Y), x1 = Math.min(e.c.width, CX0.canvas.width - X), y1 = Math.min(e.c.height, CX0.canvas.height - Y);
      if (x1 > x0 && y1 > y0) CX0.drawImage(e.c, x0, y0, x1 - x0, y1 - y0, (X + x0) / dpr, (Y + y0) / dpr, (x1 - x0) / dpr, (y1 - y0) / dpr); // only the part on screen, landing on whole device pixels (no setTransform: it stalls the canvas)
      if (b._sm) smoke(b, b._sm[0], b._sm[1]);
      if (e.bl) { const sx = e.dx / dpr + OX - e.ox, sy = e.dy / dpr + OY - e.oy; for (const [pts, k0] of e.bl) bulbs(pts.map(q => [q[0] + sx, q[1] + sy]), k0); } // festive bulbs keep twinkling
    }
    function buildSprite(b, e, gk, sk) {
      const top = b.h + 4.2, xs = [pr(b.x0, b.y1, 0)[0], pr(b.x1, b.y0, 0)[0]], ys = [pr(b.x0, b.y0, top)[1], pr(b.x1, b.y1, 0)[1]], pad = S * .8 + 4;
      const dx = Math.floor((xs[0] - pad) * dpr), dy = Math.floor((ys[0] - pad) * dpr), w = Math.ceil((xs[1] + pad) * dpr) - dx, h = Math.ceil((ys[1] + pad) * dpr) - dy;
      if (w * h > 2.2e6 || w <= 0 || h <= 0) return null;
      if (!e) { const c = document.createElement("canvas"); e = { c, x: c.getContext("2d") }; lowBlur(e.x); SPC.set(b.id, e); }
      if (e.c.width !== w || e.c.height !== h) { e.c.width = w; e.c.height = h; } else e.x.clearRect(0, 0, w, h);
      e.x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ox = OX, oy = OY; OX -= dx / dpr; OY -= dy / dpr; cx = e.x; SPR = true; animHit = false; b._sm = null; SPB = [];
      try { drawBuilding(b); } finally { cx = CX0; SPR = false; OX = ox; OY = oy; }
      if (animHit) { b.noCache = true; SPC.delete(b.id); return null; } // shop windows with moving things stay live
      Object.assign(e, { gk, sk, dx, dy, ox, oy, bl: SPB.length ? SPB : null }); return e;
    }
    function drawBuilding(b) {
      if (b.type === "tower") return drawTower(b);
      if (b.type === "setback") { const hl = Math.round(b.floors * .55) * FH; walls(b, b.x0, b.y0, b.x1, b.y1, 0, hl, 0, true);
        flat(b.x0, b.y0, b.x1, b.y1, T(snow ? SNOW : mixC(b.col, [70, 70, 80], .5), 1), hl);
        const ux1 = b.x1 - .55, uy1 = b.y1 - .55; walls(b, b.x0 + .1, b.y0 + .1, ux1, uy1, hl, b.h, Math.round(hl / FH), false); roofFlat(b, b.x0 + .1, b.y0 + .1, ux1, uy1); return; }
      walls(b, b.x0, b.y0, b.x1, b.y1, 0, b.h, 0, true);
      if (b.stoop && !b.shopL) stoop(b);
      if (b.roof === "gable") drawGable(b); else if (b.roof === "hip") drawHip(b); else if (b.roof === "mansard") drawMansard(b); else roofFlat(b, b.x0, b.y0, b.x1, b.y1);
    }
    function drawMansard(b) {
      const { x0, x1, y0, y1, h } = b, i = Math.min(.42, (x1 - x0) * .18), m = 1.05, ov = .1, top = h + m;
      // cornice under the slope
      boxF(x0 - ov, y0 - ov, x1 + ov, y1 + ov, h - .08, h + .06, mixC(b.col, [236, 226, 206], .5), 1.08, .95, .72, snow ? SNOW : null);
      flat(x0 + i, y0 + i, x1 - i, y1 - i, roofTone(b, 1.12), top);
      poly([pr(x1 + ov, y0 - ov, h + .06), pr(x1 + ov, y1 + ov, h + .06), pr(x1 - i, y1 - i, top), pr(x1 - i, y0 + i, top)], roofTone(b, 1.0));
      poly([pr(x0 - ov, y1 + ov, h + .06), pr(x1 + ov, y1 + ov, h + .06), pr(x1 - i, y1 - i, top), pr(x0 + i, y1 - i, top)], roofTone(b, .8));
      // slate lines
      if (!snow) { cx.strokeStyle = "rgba(0,0,0,.14)"; cx.lineWidth = .7; for (let k = .25; k < 1; k += .25) { const a = pr(lerp(x0 - ov, x0 + i, k), lerp(y1 + ov, y1 - i, k), lerp(h, top, k)), c = pr(lerp(x1 + ov, x1 - i, k), lerp(y1 + ov, y1 - i, k), lerp(h, top, k)), d = pr(lerp(x1 + ov, x1 - i, k), lerp(y0 - ov, y0 + i, k), lerp(h, top, k)); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.lineTo(d[0], d[1]); cx.stroke(); } }
      // dormers on both visible slopes
      const dorm = (f, u) => { const yy = y1 - i * .45, xx = x1 - i * .45, z0 = h + .22, z1 = h + .78, w = .2;
        const P = f === "L" ? (a, z) => pr(x0 + a, yy, z) : (a, z) => pr(xx, y1 - a, z);
        const Q = f === "L" ? (a, z, d) => pr(x0 + a, yy - d, z) : (a, z, d) => pr(xx - d, y1 - a, z);
        poly([Q(u + w, z0, 0), Q(u + w, z0, .45), Q(u + w, z1, .45), Q(u + w, z1, 0)], T(b.col, .95));
        poly([P(u - w, z0), P(u + w, z0), P(u + w, z1), P(u - w, z1)], T(mixC(b.col, [236, 226, 206], .25), f === "L" ? .74 : .95));
        const lit = N > .2 && hash(b.id * 7 + u * 13 + Math.floor(t / 11)) < .35;
        poly([P(u - w * .6, z0 + .08), P(u + w * .6, z0 + .08), P(u + w * .6, z1 - .08), P(u - w * .6, z1 - .08)], lit ? rgb([255, 196, 110], .95) : rgb(mixC([22, 30, 42], [96, 150, 190], D)));
        poly([P(u - w - .05, z1), P(u + w + .05, z1), P(u, z1 + .3)], roofTone(b, f === "L" ? .85 : 1.05));
        poly([P(u + w + .05, z1), Q(u + w + .05, z1, .45), Q(u, z1 + .3, .45), P(u, z1 + .3)], roofTone(b, 1.1)); };
      const nL = Math.max(1, Math.floor((x1 - x0 - 2 * i) / 1.1)); for (let k = 0; k < nL; k++) dorm("L", i + (k + .5) * (x1 - x0 - 2 * i) / nL);
      const nR = Math.max(1, Math.floor((y1 - y0 - 2 * i) / 1.3)); for (let k = 0; k < nR; k++) dorm("R", i + (k + .5) * (y1 - y0 - 2 * i) / nR);
      boxF(x1 - i - .1, y0 + i, x1 - i, y1 - i, top, top + .12, [40, 40, 46], 1.08, .95, .72); // iron cresting
      chimney(b, h, m - .2);
      if (b.chimney && b.x1 - b.x0 > 2.6) { const cx1 = b.x1 - (b.x1 - b.x0) * .3, cy1 = b.y0 + (b.y1 - b.y0) * .35; boxF(cx1, cy1, cx1 + .35, cy1 + .35, h, top + .7, [110, 50, 42], 1.08, .95, .72, snow ? SNOW : null); }
    }
    function fireEscape(b, x1, y0, y1, z1) {
      const len = y1 - y0, a = Math.max(.2, len * .2), w = Math.min(1.5, len * .55), col = `rgba(26,22,28,${.9})`; cx.strokeStyle = col; cx.lineWidth = Math.max(1, S * .035);
      const P = (u, z, o) => pr(x1 + o, y1 - u, z);
      for (let z = FH + .02; z < z1 - .3; z += FH) {
        poly([P(a, z, 0), P(a + w, z, 0), P(a + w, z, .38), P(a, z, .38)], T([44, 40, 46], 1));
        const r0 = P(a, z + .3, .38), r1 = P(a + w, z + .3, .38); cx.beginPath(); cx.moveTo(r0[0], r0[1]); cx.lineTo(r1[0], r1[1]); for (let u = a; u <= a + w + .01; u += w / 4) { const q0 = P(u, z, .38), q1 = P(u, z + .3, .38); cx.moveTo(q0[0], q0[1]); cx.lineTo(q1[0], q1[1]); } cx.stroke();
        if (z + FH < z1 - .3) { const s0 = P(a + .1, z, .2), s1 = P(a + w - .1, z + FH, .2); cx.beginPath(); cx.moveTo(s0[0], s0[1]); cx.lineTo(s1[0], s1[1]); cx.stroke(); }
        if (snow) { const q0 = P(a, z + .02, .38), q1 = P(a + w, z + .02, .38); cx.strokeStyle = "rgba(255,255,255,.85)"; cx.beginPath(); cx.moveTo(q0[0], q0[1]); cx.lineTo(q1[0], q1[1]); cx.stroke(); cx.strokeStyle = col; }
      }
    }
    function stoop(b) { const u = (b.x1 - b.x0) * .22 + b.x0; if (b.x1 - b.x0 < 2.4) return; // steps + railings in front of the door (brownstone style)
      for (let k = 0; k < 3; k++) boxF(u - .3, b.y1, u + .3, b.y1 + .45 - k * .14, 0, .1 + k * .1, [150, 120, 104], 1.08, .95, .72, snow ? SNOW : null);
      cx.strokeStyle = "rgba(20,18,24,.9)"; cx.lineWidth = 1; for (const s of [-.3, .3]) { const a = pr(u + s, b.y1 + .45, .35), c = pr(u + s, b.y1, .65); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.stroke(); }
    }
    /* themed shop windows: drawn flat on the glass in face coordinates (20 units = 1 world unit, y goes down from the window top) */
    function display(b, bx, f, len, lit) {
      const Wd = (len - 1.05) * 20, Hd = 13.2; if (Wd < 6) return;
      faceXf(bx, f, .2, .74); cx.beginPath(); cx.rect(0, 0, (len - 1.05) * 20, 13.2); cx.clip(); const c = cx, rnd2 = k => hash(b.id * 13.1 + k * 7.3), nm = b.shop.name;
      const fill = (col, a = 1) => { c.fillStyle = typeof col === "string" ? col : rgb(col, a); }, circ = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }, rect = (x, y, w, h) => c.fillRect(x, y, w, h);
      fill(lit ? [255, 236, 200] : [210, 232, 240], .35); rect(0, 0, Wd, Hd); // soft back wall
      if (/FLOWER/.test(nm)) {
        const n = Math.max(2, Math.floor(Wd / 4.2)), FL = [[236, 72, 120], [250, 204, 21], [255, 255, 255], [167, 139, 250], [248, 113, 113], [251, 146, 60]];
        for (let i = 0; i < n; i++) { const x = (i + .5) * Wd / n, y = Hd - 3.6;
          c.strokeStyle = "#3f8f4a"; c.lineWidth = .5; for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + k * .9, y - 4.5 - Math.abs(k) * -.4); c.stroke(); }
          for (let k = 0; k < 6; k++) { const fx = x + (rnd2(i * 9 + k) - .5) * 3.6, fy = y - 4.6 - rnd2(i * 5 + k) * 2.6, col = FL[(i + k) % FL.length]; fill(col); for (let pe = 0; pe < 5; pe++) circ(fx + Math.cos(pe * 1.26) * .55, fy + Math.sin(pe * 1.26) * .55, .5); fill([250, 220, 90]); circ(fx, fy, .32); }
          fill(i % 2 ? [150, 160, 172] : [196, 120, 80]); c.beginPath(); c.moveTo(x - 1.6, y); c.lineTo(x + 1.6, y); c.lineTo(x + 1.2, Hd - .3); c.lineTo(x - 1.2, Hd - .3); c.fill(); }
        c.strokeStyle = "#3f8f4a"; c.lineWidth = .4; for (let k = 0; k < 7; k++) { const x = Wd * .1 + k * Wd * .12; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 1, 1.5, x, 2.6 + (k % 3)); c.stroke(); fill(FL[k % FL.length]); circ(x, 2.6 + (k % 3), .4); }
      } else if (/BAKERY/.test(nm)) {
        fill([120, 80, 50]); rect(0, 6.2, Wd, .5); rect(0, Hd - .6, Wd, .6);
        for (let x = 1; x < Wd - 2; x += 3.4) { fill([214, 150, 70]); c.save(); c.translate(x + 1.4, 4.6); c.rotate(-.35); c.beginPath(); c.ellipse(0, 0, 2.2, .7, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(120,70,30,.8)"; c.lineWidth = .25; for (const k of [-1, 0, 1]) { c.beginPath(); c.moveTo(k * .9 - .3, -.4); c.lineTo(k * .9 + .3, .4); c.stroke(); } c.restore(); }
        const mid = Wd / 2; for (let x = 1.4; x < Wd - 1; x += 2.9) { if (Math.abs(x - mid) < 2.4) continue;
          if (rnd2(x) < .5) { fill([200, 132, 60]); c.beginPath(); c.ellipse(x, Hd - 1.6, 1.2, 1, 0, Math.PI, 0); c.fill(); }
          else { fill([232, 170, 80]); c.beginPath(); c.arc(x, Hd - 1.1, 1.2, Math.PI * 1.05, Math.PI * 1.95); c.arc(x, Hd - .5, .9, Math.PI * 1.9, Math.PI * 1.1, true); c.fill(); } }
        fill("#f8f1ea"); rect(mid - 2, Hd - 3.6, 4, 3); fill("#f9a8d4"); rect(mid - 1.4, Hd - 5.6, 2.8, 2); fill("#fff"); rect(mid - 2.2, Hd - 3.8, 4.4, .5); fill("#e11d48"); circ(mid, Hd - 6, .5);
      } else if (/CAF|TEA|DINER/.test(nm)) {
        fill([110, 72, 50]); rect(0, Hd - 2.4, Wd, 2.4); fill([150, 104, 74]); rect(0, Hd - 2.6, Wd, .4);
        for (let x = 1.6; x < Wd - 1; x += 3.2) { if (/TEA/.test(nm) && x < 4) { fill([94, 160, 140]); c.beginPath(); c.ellipse(x + .4, Hd - 4, 1.6, 1.3, 0, 0, 7); c.fill(); rect(x + 1.6, Hd - 4.6, 1.2, .4); c.strokeStyle = rgb([94, 160, 140]); c.lineWidth = .4; c.beginPath(); c.arc(x - 1.2, Hd - 4, .8, Math.PI * .5, Math.PI * 1.5); c.stroke(); continue; }
          fill("#fff"); c.beginPath(); c.ellipse(x, Hd - 2.75, 1.3, .3, 0, 0, 7); c.fill(); rect(x - .8, Hd - 4.2, 1.6, 1.45); c.strokeStyle = "#fff"; c.lineWidth = .3; c.beginPath(); c.arc(x + 1, Hd - 3.5, .4, -1.4, 1.4); c.stroke();
          animHit = true; c.strokeStyle = "rgba(255,255,255,.3)"; for (const k of [-.3, .3]) { c.beginPath(); c.moveTo(x + k, Hd - 4.6); c.bezierCurveTo(x + k + .5, Hd - 5.4, x + k - .5, Hd - 6, x + k, Hd - 6.8 - Math.sin(t * 2 + x) * .3); c.stroke(); } }
        fill("#26302c"); rect(Wd * .5 - 3.6, 1, 7.2, 4.6); fill("#fff"); c.font = "700 1.6px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText(/TEA/.test(nm) ? "TEA" : "MENU", Wd * .5, 2.7); fill("rgba(255,255,255,.7)"); for (let k = 0; k < 3; k++) rect(Wd * .5 - 2.6, 3.4 + k * .7, 4 - k * .6, .2);
        c.strokeStyle = "#333"; c.lineWidth = .2; for (const x of [Wd * .15, Wd * .85]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1.5); c.stroke(); fill(lit ? [255, 214, 120] : [60, 60, 70]); c.beginPath(); c.arc(x, 2.2, .9, Math.PI, 0); c.fill(); }
      } else if (/BOOK/.test(nm)) {
        const SP = [[180, 40, 50], [30, 90, 140], [40, 120, 80], [220, 170, 60], [110, 60, 120], [230, 120, 60], [60, 60, 70], [200, 200, 190]];
        for (const sy of [5.6, Hd - .4]) { fill([110, 76, 52]); rect(0, sy, Wd, .5); let x = .4; while (x < Wd - .8) { const w = .7 + rnd2(x + sy) * .6, h = 3.2 + rnd2(x * 3 + sy) * 1.6; fill(SP[Math.floor(rnd2(x * 7 + sy) * SP.length)]); rect(x, sy - h, w, h); fill("rgba(255,255,255,.35)"); rect(x, sy - h + .6, w, .2); x += w + .12; } }
        if (Wd > 10) { const x = Wd / 2; fill("#fff"); c.beginPath(); c.moveTo(x, Hd - 4.3); c.quadraticCurveTo(x - 1.6, Hd - 5, x - 3, Hd - 4.5); c.lineTo(x - 3, Hd - 1.5); c.quadraticCurveTo(x - 1.6, Hd - 2, x, Hd - 1.3); c.quadraticCurveTo(x + 1.6, Hd - 2, x + 3, Hd - 1.5); c.lineTo(x + 3, Hd - 4.5); c.quadraticCurveTo(x + 1.6, Hd - 5, x, Hd - 4.3); c.fill(); fill("rgba(0,0,0,.25)"); for (let k = 0; k < 3; k++) { rect(x - 2.5, Hd - 3.8 + k * .7, 2, .15); rect(x + .5, Hd - 3.8 + k * .7, 2, .15); } }
      } else if (/MUSIC|VINYL/.test(nm)) {
        const LB = [[244, 114, 182], [250, 204, 21], [94, 234, 212], [248, 113, 113], [167, 139, 250]];
        for (let x = 1.8, k = 0; x < Wd - 1.5; x += 3.6, k++) { const y = 2.4 + (k % 2) * .6; fill("#111"); circ(x, y, 1.6); c.strokeStyle = "rgba(255,255,255,.18)"; c.lineWidth = .1; c.beginPath(); c.arc(x, y, 1.15, 0, 7); c.stroke(); fill(LB[k % LB.length]); circ(x, y, .55); fill("#111"); circ(x, y, .1); }
        const gx = Math.min(Wd - 3, Wd * .7); fill([200, 110, 50]); circ(gx, Hd - 2.1, 1.6); circ(gx, Hd - 4.2, 1.2); fill("#1b1b1b"); circ(gx, Hd - 3.2, .45); fill([90, 56, 34]); c.save(); c.translate(gx, Hd - 5); c.rotate(.12); rect(-.25, -4.6, .5, 4.6); rect(-.45, -5.3, .9, .9); c.restore();
        c.strokeStyle = "#1e1e28"; c.lineWidth = .5; const hx = Wd * .25; c.beginPath(); c.arc(hx, Hd - 3, 1.7, Math.PI, 0); c.stroke(); fill("#1e1e28"); rect(hx - 2.1, Hd - 3.2, 1, 1.8); rect(hx + 1.1, Hd - 3.2, 1, 1.8);
        animHit = true; fill(lit ? "#fde68a" : "#7c3aed"); c.font = "700 2.2px sans-serif"; c.textAlign = "center"; c.fillText("♪", Wd * .45, Hd - 5 - Math.sin(t * 2) * .4); c.fillText("♫", Wd * .55, Hd - 6.5 + Math.sin(t * 2) * .4);
      } else if (/PIZZA/.test(nm)) {
        const ox = Math.min(5, Wd * .3); fill([150, 70, 50]); c.beginPath(); c.moveTo(ox - 4, Hd); c.lineTo(ox - 4, Hd - 5); c.arc(ox, Hd - 5, 4, Math.PI, 0); c.lineTo(ox + 4, Hd); c.fill();
        fill([30, 18, 16]); c.beginPath(); c.moveTo(ox - 2.4, Hd); c.lineTo(ox - 2.4, Hd - 3.4); c.arc(ox, Hd - 3.4, 2.4, Math.PI, 0); c.lineTo(ox + 2.4, Hd); c.fill();
        animHit = true; for (let k = 0; k < 4; k++) { fill(k % 2 ? [255, 200, 60] : [255, 120, 40], .9); c.beginPath(); const fx = ox - 1.2 + k * .8, fh = 1.4 + Math.abs(Math.sin(t * 6 + k * 1.7)) * 1.1; c.moveTo(fx - .5, Hd - .2); c.quadraticCurveTo(fx, Hd - .2 - fh * 1.4, fx + .5, Hd - .2); c.fill(); }
        c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = .15; for (let yy = Hd - 7; yy < Hd; yy += 1) { c.beginPath(); c.moveTo(ox - 4, yy); c.lineTo(ox + 4, yy); c.stroke(); }
        if (Wd > 10) { const px = Wd * .68, py = Hd - 3; fill([120, 80, 50]); c.beginPath(); c.ellipse(px, py + .6, 3.4, 1.2, 0, 0, 7); c.fill(); fill([240, 190, 90]); c.beginPath(); c.ellipse(px, py, 3, 1, 0, 0, 7); c.fill(); fill([220, 60, 40]); c.beginPath(); c.ellipse(px, py, 2.5, .8, 0, 0, 7); c.fill(); fill([250, 220, 120]); c.beginPath(); c.ellipse(px, py, 2.2, .65, 0, 0, 7); c.fill(); fill([170, 30, 30]); for (let k = 0; k < 6; k++) circ(px + Math.cos(k * 1.05) * 1.4, py + Math.sin(k * 1.05) * .4, .32); }
        fill("#e11d48"); c.font = "700 2.2px Unbounded, sans-serif"; c.textAlign = "center"; c.fillText("HOT", Wd * .7, 2.6);
      } else if (/STUDIO|ART/.test(nm)) {
        const ex = Wd * .3; c.strokeStyle = "#7a5230"; c.lineWidth = .4; c.beginPath(); c.moveTo(ex - 2, Hd); c.lineTo(ex, 1.5); c.lineTo(ex + 2, Hd); c.moveTo(ex, 1.5); c.lineTo(ex, Hd); c.stroke();
        fill("#fbfaf6"); rect(ex - 2.6, 2.2, 5.2, 6); const PC = [[244, 114, 182], [94, 234, 212], [250, 204, 21], [99, 102, 241], [248, 113, 113]];
        for (let k = 0; k < 5; k++) { c.strokeStyle = rgb(PC[k]); c.lineWidth = .7; c.beginPath(); c.moveTo(ex - 2.1, 3 + k * 1.1); c.bezierCurveTo(ex - .8, 2 + k * 1.2, ex + .6, 4 + k, ex + 2.1, 3.2 + k * 1.1); c.stroke(); }
        for (let k = 0, x = Wd * .55; x < Wd - 2 && k < 3; k++, x += 3.4) { fill([200, 160, 80]); rect(x, 1.5 + (k % 2), 2.8, 3.4); fill(PC[(k + 2) % 5]); rect(x + .4, 1.9 + (k % 2), 2, 2.6); fill(PC[(k + 4) % 5]); circ(x + 1.4, 3.2 + (k % 2), .7); }
        fill([214, 170, 120]); c.beginPath(); c.ellipse(Wd * .7, Hd - 2, 2.2, 1.3, -.2, 0, 7); c.fill(); for (let k = 0; k < 5; k++) { fill(PC[k]); circ(Wd * .7 - 1.3 + k * .65, Hd - 2.4 + (k % 2) * .5, .32); }
      } else { // 24/7 and others: shelves of goods + OPEN sign
        const G = [[248, 113, 113], [94, 234, 212], [250, 204, 21], [125, 211, 252], [244, 114, 182], [255, 255, 255]];
        for (const sy of [4.4, 8.6, Hd - .3]) { fill([140, 140, 150]); rect(0, sy, Wd, .35); for (let x = .4, k = 0; x < Wd - .8; x += 1.2, k++) { const col = G[Math.floor(rnd2(x + sy) * G.length)]; fill(col); if (k % 3 === 2) { rect(x + .2, sy - 2.4, .6, 2.4); rect(x + .35, sy - 2.9, .3, .5); } else rect(x, sy - 1.8, 1, 1.8); } }
        fill(lit ? "#f43f5e" : "#be123c"); c.font = "700 1.8px Unbounded, sans-serif"; c.textAlign = "center"; if (lit) { c.shadowColor = "#f43f5e"; c.shadowBlur = 6; } c.fillText("OPEN", Wd - 3.4, 2.2); c.shadowBlur = 0;
      }
      if (lit) { const g = c.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, "rgba(255,190,110,0)"); g.addColorStop(1, `rgba(255,170,90,${.25 * N})`); c.fillStyle = g; rect(0, 0, Wd, Hd); }
      fill("rgba(255,255,255,.12)"); c.beginPath(); c.moveTo(Wd * .1, 0); c.lineTo(Wd * .22, 0); c.lineTo(Wd * .02, Hd); c.lineTo(-Wd * .1, Hd); c.fill(); // glass glare
      cx.restore();
    }
    function drawShop(b, bx, f, len) {
      const s = b.shop, lit = N > .15;
      onFace(bx, f, .15, len - .15, .05, .78, lit ? rgb([255, 214, 150], .75 + .25 * N) : rgb([120, 170, 200], .9));
      if (lit) onFace(bx, f, .15, len - .15, .05, .3, rgb([255, 170, 90], .35 * N));
      onFace(bx, f, len - .75, len - .3, .05, .74, T([60, 40, 36], 1));
      if (CAL.festive) { const P = f === "R" ? pr(bx.x1 + .03, bx.y1 - (len - .52), .55) : pr(bx.x0 + len - .52, bx.y1 + .03, .55); cx.strokeStyle = T([40, 120, 70], 1); cx.lineWidth = Math.max(1.5, S * .07); cx.beginPath(); cx.arc(P[0], P[1], S * .13, 0, 7); cx.stroke(); cx.fillStyle = "#e11d48"; cx.fillRect(P[0] - 1.5, P[1] + S * .1, 3, 3); }
      const n = Math.max(3, Math.floor(len / .35)), P = f === "R" ? (u, z, o) => pr(bx.x1 + o, bx.y1 - u, z) : (u, z, o) => pr(bx.x0 + u, bx.y1 + o, z);
      display(b, bx, f, len, lit);
      onFace(bx, f, .15, len - .15, .74, .77, "rgba(255,255,255,.35)");
      // glass door + handle
      onFace(bx, f, len - .7, len - .35, .08, .68, lit ? "rgba(255,226,170,.85)" : "rgba(150,190,210,.75)"); { const hd = P(len - .4, .38, .01); cx.fillStyle = "#d8c08a"; cx.fillRect(hd[0] - 1, hd[1] - S * .06, 2, S * .12); }
      // scalloped striped awning
      for (let i = 0; i < n; i++) { const u0 = .1 + i * (len - .2) / n, u1 = u0 + (len - .2) / n, c = i % 2 ? [244, 238, 226] : s.awn, fill = T(snow ? mixC(c, SNOW, .55) : c, f === "R" ? 1 : .85);
        const pts = [P(u0, 1.02, 0), P(u1, 1.02, 0), P(u1, .9, .26)]; for (let a = 1; a < 6; a++) { const th = Math.PI * a / 6; pts.push(P(u1 - (u1 - u0) * a / 6, .9 - Math.sin(th) * .06, .26)); } pts.push(P(u0, .9, .26)); poly(pts, fill); }
      if (f === "L") { // sidewalk props: chalk A-board, planters, café tables
        const ax0 = bx.x0 + .35, ay = bx.y1 + .5; poly([pr(ax0 - .14, ay, 0), pr(ax0 + .14, ay, 0), pr(ax0 + .12, ay - .12, .55), pr(ax0 - .12, ay - .12, .55)], T([60, 44, 36], 1)); poly([pr(ax0 - .1, ay + .02, .08), pr(ax0 + .1, ay + .02, .08), pr(ax0 + .09, ay - .1, .48), pr(ax0 - .09, ay - .1, .48)], "#25302c");
        { const q = pr(ax0, ay - .05, .3); cx.fillStyle = rgb(s.neon); cx.fillRect(q[0] - S * .07, q[1] - S * .02, S * .14, Math.max(1, S * .03)); cx.fillRect(q[0] - S * .05, q[1] + S * .05, S * .1, Math.max(1, S * .03)); }
        for (const pu of [len - .82, len - .2]) { const px = bx.x0 + pu, py = bx.y1 + .18; boxF(px - .1, py - .08, px + .1, py + .12, 0, .22, [180, 110, 80], 1.1, .95, .75); const q = pr(px, py, .38); cx.fillStyle = T(snow ? [40, 90, 60] : [70, 150, 80], 1); cx.beginPath(); cx.arc(q[0], q[1], S * .16, 0, 7); cx.fill(); if (snow) { cx.fillStyle = "#f4f8ff"; cx.beginPath(); cx.arc(q[0], q[1] - S * .07, S * .1, Math.PI, 0); cx.fill(); } if (CAL.festive) { cx.fillStyle = "#e11d48"; cx.beginPath(); cx.arc(q[0] + S * .06, q[1], Math.max(1.2, S * .04), 0, 7); cx.fill(); } }
        if (!b.job && /CAF|DINER|PIZZA|TEA|BAKERY/.test(s.name)) for (const tu of [len * .35, len * .62]) { const tx = bx.x0 + tu, ty = bx.y1 + .55;
          for (const [dx, dy] of [[-.22, 0], [.22, 0]]) { const c0 = pr(tx + dx, ty + dy, 0), c1 = pr(tx + dx, ty + dy, .3); cx.strokeStyle = "#3a3236"; cx.lineWidth = Math.max(1, S * .03); cx.beginPath(); cx.moveTo(c0[0], c0[1]); cx.lineTo(c1[0], c1[1]); cx.stroke(); cx.fillStyle = T(s.awn, 1); cx.beginPath(); cx.ellipse(c1[0], c1[1], S * .09, S * .05, 0, 0, 7); cx.fill(); }
          const t0 = pr(tx, ty, 0), t1 = pr(tx, ty, .42); cx.strokeStyle = "#2a2a30"; cx.beginPath(); cx.moveTo(t0[0], t0[1]); cx.lineTo(t1[0], t1[1]); cx.stroke(); cx.fillStyle = "#f2ede4"; cx.beginPath(); cx.ellipse(t1[0], t1[1], S * .17, S * .09, 0, 0, 7); cx.fill();
          const cup = pr(tx + .05, ty, .45); cx.fillStyle = "#fff"; cx.fillRect(cup[0] - 1.5, cup[1] - 3, 3, 3);
          if (!snow) { const u0 = pr(tx, ty, 1.15); cx.strokeStyle = "#ddd"; cx.beginPath(); cx.moveTo(t1[0], t1[1]); cx.lineTo(u0[0], u0[1]); cx.stroke(); cx.fillStyle = T(s.awn, 1.05); cx.beginPath(); cx.moveTo(u0[0] - S * .5, u0[1] + S * .2); cx.quadraticCurveTo(u0[0], u0[1] - S * .2, u0[0] + S * .5, u0[1] + S * .2); cx.closePath(); cx.fill(); } } }
      onFace(bx, f, .2, len - .2, 1.04, 1.34, lit ? "rgba(20,16,30,.92)" : T([40, 36, 44], 1));
      const big = Math.min(11, (len - .4) * 20 / (s.name.length * .78));
      faceText(bx, f, len / 2, 1.19, s.name, big, lit ? rgb(s.neon) : rgb(mixC(s.neon, [255, 255, 255], .2)), lit ? rgb(s.neon) : null);
      if (s.blade) { const q = [P(.1, 2.1, .1), P(.1, 2.1, .7), P(.1, 1.45, .7), P(.1, 1.45, .1)];
        if (lit) { cx.shadowColor = rgb(s.neon); cx.shadowBlur = 14; } poly(q, lit ? rgb(s.neon, .95) : T(s.neon, 1)); cx.shadowBlur = 0;
        const c = [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]; cx.fillStyle = lit ? "#1a1424" : "#fff"; cx.font = `700 ${Math.max(6, S * .38)}px Unbounded, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(s.name[0], c[0], c[1]); }
    }
    function drawGable(b) {
      const { x0, x1, y0, y1, h } = b, wx = x1 - x0, wy = y1 - y0, r = Math.min(wx, wy) * .42, ov = .12;
      if (wx <= wy) { const xm = (x0 + x1) / 2;
        poly([pr(x0 - ov, y0, h), pr(x0 - ov, y1 + ov, h), pr(xm, y1 + ov, h + r), pr(xm, y0, h + r)], roofTone(b, .8));
        poly([pr(x0, y1, h), pr(x1, y1, h), pr(xm, y1, h + r)], T(b.col, .72));
        const gw = pr(xm, y1 + .01, h + r * .45); cx.fillStyle = N > .2 && b.id % 4 === 0 ? "rgba(255,200,120,.9)" : T([30, 40, 50], 1); cx.beginPath(); cx.arc(gw[0], gw[1], S * .16, 0, 7); cx.fill();
        poly([pr(x1 + ov, y0, h), pr(x1 + ov, y1 + ov, h), pr(xm, y1 + ov, h + r), pr(xm, y0, h + r)], roofTone(b, 1.05));
        for (let z = .2; z < 1; z += .2) { const a = pr(lerp(x1 + ov, xm, z), y0, lerp(h, h + r, z)), c = pr(lerp(x1 + ov, xm, z), y1 + ov, lerp(h, h + r, z)); cx.strokeStyle = snow ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.14)"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.stroke(); }
        for (let k = 1; k <= Math.floor(wy / 1.6); k++) { const yy = y0 + k * wy / (Math.floor(wy / 1.6) + 1), xx = (xm + x1) / 2, zb = h + r * .35;
          boxF(xx - .25, yy - .3, xx + .25, yy + .3, zb, zb + .55, b.col, 0); poly([pr(xx + .25, yy - .3, zb + .55), pr(xx + .25, yy + .3, zb + .55), pr(xx, yy + .3, zb + .8), pr(xx, yy - .3, zb + .8)], roofTone(b, 1.1));
          const lit = N > .2 && hash(b.id + k + Math.floor(t / 9)) < .33; poly([pr(xx + .26, yy - .16, zb + .12), pr(xx + .26, yy + .16, zb + .12), pr(xx + .26, yy + .16, zb + .42), pr(xx + .26, yy - .16, zb + .42)], lit ? "rgba(255,200,120,.95)" : rgb(mixC([22, 30, 42], [96, 150, 190], D))); }
      } else { const ym = (y0 + y1) / 2;
        poly([pr(x0, y0 - ov, h), pr(x1 + ov, y0 - ov, h), pr(x1 + ov, ym, h + r), pr(x0, ym, h + r)], roofTone(b, .8));
        poly([pr(x1, y0, h), pr(x1, y1, h), pr(x1, ym, h + r)], T(b.col, .95));
        poly([pr(x0, y1 + ov, h), pr(x1 + ov, y1 + ov, h), pr(x1 + ov, ym, h + r), pr(x0, ym, h + r)], roofTone(b, .9)); }
      chimney(b, h, r);
    }
    function drawHip(b) {
      const { x0, x1, y0, y1, h } = b, wx = x1 - x0, wy = y1 - y0, r = Math.min(wx, wy) * (hash(b.id * 5.3) < .45 ? .95 : .38), ov = .1;
      if (wx <= wy) { const xm = (x0 + x1) / 2, i = wx / 2;
        poly([pr(x0 - ov, y0 - ov, h), pr(x0 - ov, y1 + ov, h), pr(xm, y1 - i, h + r), pr(xm, y0 + i, h + r)], roofTone(b, .78));
        poly([pr(x1 + ov, y0 - ov, h), pr(x1 + ov, y1 + ov, h), pr(xm, y1 - i, h + r), pr(xm, y0 + i, h + r)], roofTone(b, 1.06));
        poly([pr(x0 - ov, y1 + ov, h), pr(x1 + ov, y1 + ov, h), pr(xm, y1 - i, h + r)], roofTone(b, .9));
      } else { const ym = (y0 + y1) / 2, i = wy / 2;
        poly([pr(x0 - ov, y0 - ov, h), pr(x1 + ov, y0 - ov, h), pr(x1 - i, ym, h + r), pr(x0 + i, ym, h + r)], roofTone(b, .78));
        poly([pr(x0 - ov, y1 + ov, h), pr(x1 + ov, y1 + ov, h), pr(x1 - i, ym, h + r), pr(x0 + i, ym, h + r)], roofTone(b, .9));
        poly([pr(x1 + ov, y0 - ov, h), pr(x1 + ov, y1 + ov, h), pr(x1 - i, ym, h + r)], roofTone(b, 1.06)); }
      chimney(b, h, r * .7);
    }
    function chimney(b, h, r) {
      if (!b.chimney) return; const cx0 = b.x0 + (b.x1 - b.x0) * .25, cy0 = b.y0 + (b.y1 - b.y0) * .3; boxF(cx0, cy0, cx0 + .4, cy0 + .4, h, h + r + .6, [120, 56, 46], 1.08, .95, .72, snow ? SNOW : null);
      if (SPR) { b._sm = [h, r]; return; } smoke(b, h, r);
    }
    function smoke(b, h, r) { const cx0 = b.x0 + (b.x1 - b.x0) * .25, cy0 = b.y0 + (b.y1 - b.y0) * .3;
      if (!reduce) { const top = pr(cx0 + .2, cy0 + .2, h + r + .7), puffs = snow ? 4 : 2; for (let k = 0; k < puffs; k++) { const ph = (t * .4 + k / puffs + b.id * .13) % 1; cx.fillStyle = `rgba(${N > .5 ? "150,150,165" : "236,236,240"},${.38 * (1 - ph)})`; cx.beginPath(); cx.arc(top[0] + ph * S * 1.2 + wind * ph * S, top[1] - ph * S * 1.6, S * (.15 + ph * .38), 0, 7); cx.fill(); } }
    }
    function turret(b, x, y, h) { // a round corner turret with a pointed cone roof and a gold finial
      const R = .42, bh = .9, c0 = pr(x, y, h), c1 = pr(x, y, h + bh), rw = R * S * .95, ry = R * S * .55, ap = pr(x, y, h + bh + 1.25 + hash(b.id) * .5);
      const g = cx.createLinearGradient(c0[0] - rw, 0, c0[0] + rw, 0); g.addColorStop(0, T(b.col, .7)); g.addColorStop(.6, T(b.col, 1.02)); g.addColorStop(1, T(b.col, .9));
      cx.fillStyle = g; cx.beginPath(); cx.moveTo(c1[0] - rw, c1[1]); cx.lineTo(c0[0] - rw, c0[1]); cx.ellipse(c0[0], c0[1], rw, ry, 0, Math.PI, 0, true); cx.lineTo(c1[0] + rw, c1[1]); cx.closePath(); cx.fill();
      for (const dx of [-.45, .25]) { const wx = c0[0] + dx * rw, lit = N > .2 && hash(b.id * 3 + dx) < .4; cx.fillStyle = lit ? "rgba(255,200,120,.95)" : rgb(mixC([22, 30, 42], [96, 150, 190], D)); cx.beginPath(); cx.moveTo(wx - rw * .13, c0[1] - (c0[1] - c1[1]) * .2); cx.lineTo(wx - rw * .13, c0[1] - (c0[1] - c1[1]) * .6); cx.arc(wx, c0[1] - (c0[1] - c1[1]) * .6, rw * .13, Math.PI, 0); cx.lineTo(wx + rw * .13, c0[1] - (c0[1] - c1[1]) * .2); cx.fill(); }
      const cg = cx.createLinearGradient(c1[0] - rw, 0, c1[0] + rw, 0); cg.addColorStop(0, roofTone(b, .7)); cg.addColorStop(.6, roofTone(b, 1.1)); cg.addColorStop(1, roofTone(b, .9));
      cx.fillStyle = cg; cx.beginPath(); cx.moveTo(c1[0] - rw * 1.15, c1[1]); cx.lineTo(ap[0], ap[1]); cx.lineTo(c1[0] + rw * 1.15, c1[1]); cx.ellipse(c1[0], c1[1], rw * 1.15, ry * 1.1, 0, 0, Math.PI); cx.fill();
      cx.strokeStyle = "rgba(255,255,255,.25)"; cx.lineWidth = 1; for (const k of [-.5, 0, .5]) { cx.beginPath(); cx.moveTo(ap[0], ap[1]); cx.lineTo(c1[0] + k * rw, c1[1] + ry * (1 - Math.abs(k)) * .9); cx.stroke(); }
      cx.fillStyle = "#f5c542"; cx.beginPath(); cx.arc(ap[0], ap[1] - 2, Math.max(1.5, S * .07), 0, 7); cx.fill(); cx.strokeStyle = "#f5c542"; cx.beginPath(); cx.moveTo(ap[0], ap[1] - 2); cx.lineTo(ap[0], ap[1] - S * .35); cx.stroke();
    }
    function roofFlat(b, x0, y0, x1, y1) {
      const h = b.h, pc = mixC(b.col, [240, 230, 210], .3);
      flat(x0 + .15, y0 + .15, x1 - .15, y1 - .15, T(snow ? SNOW : b.garden ? [96, 160, 90] : mixC(b.col, [60, 60, 70], .5), 1), h);
      if (b.garden && !snow) for (let k = 0; k < 5; k++) { const p = pr(lerp(x0 + .4, x1 - .4, hash(b.id + k)), lerp(y0 + .4, y1 - .4, hash(b.id * 3 + k)), h + .25); cx.fillStyle = T([70, 150, 80], 1.05); cx.beginPath(); cx.arc(p[0], p[1], S * .28, 0, 7); cx.fill(); }
      for (const q of b.props) { const px = lerp(x0 + .5, x1 - .9, q.u), py = lerp(y0 + .5, y1 - .9, q.v), tc = snow ? SNOW : null;
        if (q.k === "ac") boxF(px, py, px + .5, py + .4, h, h + .35, [190, 196, 206], 1.08, .95, .72, tc);
        else if (q.k === "vent") boxF(px, py, px + .25, py + .25, h, h + .5, [120, 120, 130]);
        else if (q.k === "tank") { boxF(px, py, px + .6, py + .6, h + .5, h + 1.3, [150, 100, 70], 0); for (const [ax, ay] of [[0, 0], [.55, 0], [0, .55], [.55, .55]]) boxF(px + ax, py + ay, px + ax + .05, py + ay + .05, h, h + .5, [80, 70, 70], 0); const tp = pr(px + .3, py + .3, h + 1.6); poly([pr(px, py + .6, h + 1.3), pr(px + .6, py + .6, h + 1.3), pr(px + .6, py, h + 1.3), tp], T(snow ? SNOW : [120, 80, 60], 1)); }
        else drawTree({ x: px + .3, y: py + .3, s: .45, p: q.u * 9, c: [80, 160, 90], evergreen: true }, h); }
      if (b.roof === "dome") { const c = pr((x0 + x1) / 2, (y0 + y1) / 2, h), R = Math.min(x1 - x0, y1 - y0) * .32 * S; const dg = cx.createLinearGradient(c[0] - R, c[1] - R, c[0] + R, c[1]);
        dg.addColorStop(0, N > .3 ? "rgba(255,200,130,.9)" : "rgba(200,236,255,.95)"); dg.addColorStop(1, N > .3 ? "rgba(160,80,60,.9)" : "rgba(70,140,190,.95)"); cx.fillStyle = dg; cx.beginPath(); cx.ellipse(c[0], c[1], R * 1.15, R * .55, 0, 0, Math.PI); cx.ellipse(c[0], c[1], R * 1.15, R * 1.1, 0, Math.PI, 0); cx.fill();
        cx.strokeStyle = "rgba(255,255,255,.4)"; cx.lineWidth = 1; for (let k = -2; k <= 2; k++) { cx.beginPath(); cx.ellipse(c[0], c[1], Math.abs(k) * R * .25 + 1, R * 1.1, 0, Math.PI, 0); cx.stroke(); } }
      boxF(x0, y1 - .12, x1, y1, h, h + .25, pc, 1.08, .95, .72, snow ? SNOW : null); boxF(x1 - .12, y0, x1, y1, h, h + .25, pc, 1.08, .95, .72, snow ? SNOW : null);
      if (!b.bill && b.roof === "flat" && b.type === "flat" && hash(b.id * 7.7) < .3 && x1 - x0 > 1.6) turret(b, x1 - .6, y1 - .6, h + .25);
      if (b.flag) { const a = pr(x1 - .4, y0 + .4, h), tp = pr(x1 - .4, y0 + .4, h + 1.8); cx.strokeStyle = T([200, 200, 210], 1); cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(tp[0], tp[1]); cx.stroke();
        const two = CAL.indep ? [[0, 87, 184], [255, 215, 0]] : null; const wav = k => Math.sin(t * 5 + k * .9 + b.flag.p) * S * .08 * k / 3 + wind * 2;
        const band = (y0f, y1f, col) => { cx.fillStyle = col; cx.beginPath(); cx.moveTo(tp[0], tp[1] + y0f); for (let k = 1; k <= 6; k++) cx.lineTo(tp[0] + k * S * .14, tp[1] + y0f + wav(k)); for (let k = 6; k >= 0; k--) cx.lineTo(tp[0] + k * S * .14, tp[1] + y1f + wav(k)); cx.fill(); };
        if (two) { band(0, S * .22, rgb(two[0])); band(S * .22, S * .45, rgb(two[1])); } else band(0, S * .45, T(b.flag.c, 1)); }
      if (b.bill) { const bx0 = x0 + .3, bx1 = x1 - .3, by = (y0 + y1) / 2, z0 = h + .7, z1 = h + 2.1;
        for (const px of [bx0 + .3, bx1 - .3]) { const a = pr(px, by, h), c = pr(px, by, z0); cx.strokeStyle = T([60, 60, 70], 1); cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.stroke(); }
        const lit = N > .2, pulse = .7 + .3 * Math.abs(Math.sin(t * 1.3 + b.bill.p));
        const txt = CAL.nik ? ["ST NICHOLAS", "6 DECEMBER", "BE KIND", "MAKE A WISH"][b.id % 4] : CAL.xmas ? ["MERRY XMAS", "HAPPY " + CAL.year, "JOY", "LET IT SNOW"][b.id % 4] : CAL.valentine ? "LOVE" : CAL.halloween ? "BOO!" : CAL.indep ? "UKRAINE" : b.bill.txt;
        const bc = CAL.festive ? [[255, 90, 90], [94, 234, 212], [255, 200, 80]][b.id % 3] : b.bill.c;
        if (lit) { cx.shadowColor = rgb(bc); cx.shadowBlur = 22 * N; }
        poly([pr(bx0, by, z0), pr(bx1, by, z0), pr(bx1, by, z1), pr(bx0, by, z1)], lit ? rgb([26, 20, 40], .95) : "rgba(250,246,236,1)"); cx.shadowBlur = 0;
        cx.strokeStyle = rgb(bc, lit ? pulse : 1); cx.lineWidth = Math.max(1.5, S * .08); cx.beginPath(); [pr(bx0, by, z0), pr(bx1, by, z0), pr(bx1, by, z1), pr(bx0, by, z1)].forEach((p, k) => k ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1])); cx.closePath(); cx.stroke();
        faceText({ x0: bx0, x1: bx1, y0: by, y1: by }, "L", (bx1 - bx0) / 2, (z0 + z1) / 2, txt, Math.min(16, (bx1 - bx0) * 20 / (txt.length * .8)), lit ? rgb(bc, pulse) : rgb(mixC(bc, [40, 30, 90], .35)), lit ? rgb(bc) : null); }
      if (b.cleaner) drawCleaner(b);
    }
    function drawTower(b) {
      const cxw = (b.x0 + b.x1) / 2, cyw = (b.y0 + b.y1) / 2, R = Math.min(b.x1 - b.x0, b.y1 - b.y0) / 2 * .95, h = b.h, segs = 28;
      const P = (a, z, rr = R) => pr(cxw + Math.cos(a) * rr, cyw + Math.sin(a) * rr, z);
      const vis = []; for (let i = 0; i < segs; i++) { const a0 = i / segs * Math.PI * 2, a1 = (i + 1) / segs * Math.PI * 2, am = (a0 + a1) / 2; if (Math.cos(am) + Math.sin(am) > -.05) vis.push([a0, a1, am]); }
      vis.sort((p, q) => (Math.cos(p[2]) + Math.sin(p[2])) - (Math.cos(q[2]) + Math.sin(q[2])));
      for (const [a0, a1, am] of vis) { const k = .7 + .28 * clamp((Math.cos(am) - Math.sin(am) + 1.2) / 2.4, 0, 1); poly([P(a0, 0), P(a1, 0), P(a1, h), P(a0, h)], T(b.col, k)); }
      // cornice ring, floors of windows around the front
      for (const [a0, a1] of vis) poly([P(a0, h - .14, R * 1.02), P(a1, h - .14, R * 1.02), P(a1, h, R * 1.02), P(a0, h, R * 1.02)], T(mixC(b.col, [240, 230, 210], .45), 1));
      for (let k = 1; k < b.floors; k++) for (let i = 0; i < 7; i++) { const am = -Math.PI / 4 + (i + .5) / 7 * Math.PI; const zc = k * FH + .5, r = hash(b.id * 51 + k * 7 + i);
        const slot = Math.floor((t + r * 40) / (8 + r * 14)), lit = N > .12 && hash(slot * 13.7 + r * 991) < .12 + .62 * N;
        poly([P(am - .11, zc - .26, R * 1.01), P(am + .11, zc - .26, R * 1.01), P(am + .11, zc + .22, R * 1.01), P(am - .11, zc + .22, R * 1.01)], lit ? rgb([255, 200, 120], .7 + .3 * N) : rgb(mixC([22, 30, 42], [96, 150, 190], D), .95)); }
      // ground floor shop on the front arc
      if (b.shop) { for (let i = 0; i < 5; i++) { const am = -Math.PI / 4 + (i + .5) / 5 * Math.PI; poly([P(am - .25, .08, R * 1.01), P(am + .25, .08, R * 1.01), P(am + .25, .75, R * 1.01), P(am - .25, .75, R * 1.01)], N > .15 ? rgb([255, 214, 150], .8 + .2 * N) : rgb([120, 170, 200], .9)); }
        const c = P(Math.PI / 4, 1.2, R * 1.02); cx.fillStyle = N > .15 ? rgb(b.shop.neon) : T(b.shop.neon, 1); if (N > .15) { cx.shadowColor = rgb(b.shop.neon); cx.shadowBlur = 12; } cx.font = `700 ${Math.max(7, S * .42)}px Unbounded, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(b.shop.name, c[0], c[1]); cx.shadowBlur = 0; }
      // conical roof
      const apex = pr(cxw, cyw, h + R * 1.5), all = []; for (let i = 0; i < segs; i++) { const a0 = i / segs * Math.PI * 2, a1 = (i + 1) / segs * Math.PI * 2; all.push([a0, a1, (a0 + a1) / 2]); }
      all.sort((p, q) => (Math.cos(p[2]) + Math.sin(p[2])) - (Math.cos(q[2]) + Math.sin(q[2])));
      for (const [a0, a1, am] of all) { const k = .72 + .36 * clamp((Math.cos(am) - Math.sin(am) + 1.2) / 2.4, 0, 1); poly([P(a0, h, R * 1.12), P(a1, h, R * 1.12), apex], roofTone(b, k)); }
      const fp = pr(cxw, cyw, h + R * 1.5 + .7); cx.strokeStyle = T([200, 200, 210], 1); cx.lineWidth = 1; cx.beginPath(); cx.moveTo(apex[0], apex[1]); cx.lineTo(fp[0], fp[1]); cx.stroke();
      cx.fillStyle = CAL.festive ? "#ffd84d" : T(NEON[b.id % NEON.length], 1); if (CAL.festive) { cx.shadowColor = "#ffd84d"; cx.shadowBlur = 10; } cx.beginPath(); cx.arc(fp[0], fp[1], S * .12, 0, 7); cx.fill(); cx.shadowBlur = 0;
      if (CAL.festive) bulbs(vis.map(([a0]) => P(a0, h - .25, R * 1.03)), b.id);
    }
    function drawTree(o, z = 0) {
      const base = pr(o.x, o.y, z), sw = (Math.sin(t * 1.3 + o.p) * .5 + wind) * S * .06 * o.s;
      if (D > .05 && z === 0) { cx.fillStyle = `rgba(20,30,70,${.18 * D})`; cx.beginPath(); cx.ellipse(base[0] + S * .5 * o.s, base[1] + S * .15, S * .9 * o.s, S * .35 * o.s, 0, 0, 7); cx.fill(); }
      if (o.big && CAL.festive) return drawXmas(o, z);
      if (o.evergreen) { // pine: stacked triangles, snow caps; the park's big one becomes a Christmas tree
        const hgt = 2.1 * o.s, w = .75 * o.s; cx.strokeStyle = T([100, 70, 50], 1); cx.lineWidth = Math.max(1.5, S * .12 * o.s); const tb = pr(o.x, o.y, z + .4 * o.s); cx.beginPath(); cx.moveTo(base[0], base[1]); cx.lineTo(tb[0], tb[1]); cx.stroke();
        const layers = 3; for (let k = 0; k < layers; k++) { const zb = z + .3 * o.s + k * hgt * .26, zt = zb + hgt * .45, ww = w * (1 - k * .25) * S, b0 = pr(o.x, o.y, zb), tp = pr(o.x, o.y, zt);
          cx.fillStyle = T([34, 104, 76], .85 + k * .08); cx.beginPath(); cx.moveTo(b0[0] - ww + sw * k * .3, b0[1]); cx.lineTo(tp[0] + sw * (k + 1) * .3, tp[1]); cx.lineTo(b0[0] + ww + sw * k * .3, b0[1]); cx.quadraticCurveTo(b0[0], b0[1] + ww * .35, b0[0] - ww + sw * k * .3, b0[1]); cx.fill();
          if (snow) { cx.fillStyle = "rgba(255,255,255,.92)"; cx.beginPath(); cx.moveTo(lerp(b0[0], tp[0], .55) - ww * .45, lerp(b0[1], tp[1], .55)); cx.lineTo(tp[0] + sw * (k + 1) * .3, tp[1]); cx.lineTo(lerp(b0[0], tp[0], .55) + ww * .45, lerp(b0[1], tp[1], .55)); cx.fill(); } }
        if (o.big && CAL.festive) return drawXmas(o, z);
        if (false) { const pts = []; for (let i = 0; i < 26; i++) { const k = i / 26, zz = z + .4 * o.s + k * hgt * .95, ww = w * S * (1 - k) * .95, c = pr(o.x, o.y, zz); pts.push([c[0] + Math.sin(i * 2.4) * ww, c[1] + Math.cos(i * 1.7) * 2]); } bulbs(pts, 3);
          const st = pr(o.x, o.y, z + .4 * o.s + hgt * 1.02); cx.fillStyle = "#ffd84d"; cx.shadowColor = "#ffd84d"; cx.shadowBlur = 16; star(st[0], st[1], S * .35); cx.shadowBlur = 0;
          for (let i = 0; i < 4; i++) { const g = pr(o.x + Math.cos(i * 1.6) * .9, o.y + Math.sin(i * 1.6) * .9 + .6, 0); cx.fillStyle = rgb(NEON[i]); cx.fillRect(g[0] - S * .2, g[1] - S * .35, S * .4, S * .35); cx.fillStyle = "#fff"; cx.fillRect(g[0] - S * .03, g[1] - S * .35, S * .06, S * .35); } }
        return; }
      const top = pr(o.x, o.y, z + 1.3 * o.s);
      cx.strokeStyle = T([100, 70, 50], 1); cx.lineWidth = Math.max(1.2, S * .14 * o.s); cx.beginPath(); cx.moveTo(base[0], base[1]); cx.lineTo(top[0] + sw * .5, top[1]); cx.stroke();
      const r = S * .62 * o.s;
      if (snow) { // bare branches with snow
        cx.lineWidth = Math.max(.8, S * .05 * o.s); for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .42, l = r * (.9 + hash(o.p + k) * .5); const ex = top[0] + Math.cos(a) * l + sw, ey = top[1] + Math.sin(a) * l;
          cx.strokeStyle = T([96, 70, 56], 1); cx.beginPath(); cx.moveTo(top[0], top[1] + r * .3); cx.lineTo(ex, ey); cx.stroke(); cx.fillStyle = "rgba(255,255,255,.9)"; cx.beginPath(); cx.arc(ex, ey, S * .07, 0, 7); cx.fill();
          if (o.park && CAL.festive) { glowDot([lerp(top[0], ex, .55), lerp(top[1] + r * .3, ey, .55)], XLC[Math.abs(k + (o.p * 3 | 0)) % XLC.length], .55 + .45 * Math.sin(t * 3 + k + o.p), .8); glowDot([ex, ey], XLC[Math.abs(k + 3 + (o.p * 3 | 0)) % XLC.length], .55 + .45 * Math.sin(t * 2.5 + k * 2 + o.p), .8); } }
        return; }
      const c = season === "autumn" ? mixC(o.c, [226, 130, 50], .6) : season === "spring" && hash(o.p) < .45 ? o.blossom : o.c;
      [[0, -r * .5, 1], [-r * .55, 0, .78], [r * .55, -r * .1, .8], [0, -r * 1.25, .72]].forEach(([dx, dy, k], i) => { cx.fillStyle = T(c, i === 3 ? 1.15 : i === 2 ? .9 : .78); cx.beginPath(); cx.arc(top[0] + dx + sw * (1 + i * .2), top[1] + dy, r * k, 0, 7); cx.fill(); });
      cx.fillStyle = T(mixC(c, [255, 255, 220], .35), 1.1); cx.beginPath(); cx.arc(top[0] - r * .3 + sw * 1.4, top[1] - r * 1.4, r * .3, 0, 7); cx.fill();
      if (N > .4) { cx.fillStyle = `rgba(255,170,90,${.18 * N})`; cx.beginPath(); cx.arc(top[0] + r * .4 + sw, top[1] - r * .2, r * .5, 0, 7); cx.fill(); }
    }
    function drawXmas(o, z) {
      const s0 = 3.3, base = pr(o.x, o.y, z), hgt = 2.15 * s0, w = .8 * s0, RED = [196, 24, 40], GOLD = [236, 184, 64];
      // soft warm glow on the snow
      const gl = cx.createRadialGradient(base[0], base[1], 0, base[0], base[1], S * 5); gl.addColorStop(0, `rgba(255,190,90,${.22 + .3 * N})`); gl.addColorStop(1, "rgba(255,190,90,0)"); cx.fillStyle = gl; cx.beginPath(); cx.ellipse(base[0], base[1], S * 5, S * 2.6, 0, 0, 7); cx.fill();
      { const mid = pr(o.x, o.y, z + hgt * .55), hue = (((t * .08) % 1) + 1) % 1 || 0, ac = mixC(XLC[Math.floor(hue * XLC.length) % XLC.length], XLC[(Math.floor(hue * XLC.length) + 1) % XLC.length], (hue * XLC.length) % 1), R0 = S * hgt * .78;
        const ag = cx.createRadialGradient(mid[0], mid[1], S * .4, mid[0], mid[1], R0); ag.addColorStop(0, rgb(ac, .1 + .26 * N)); ag.addColorStop(.55, rgb(ac, .05 + .1 * N)); ag.addColorStop(1, rgb(ac, 0)); cx.fillStyle = ag; cx.beginPath(); cx.ellipse(mid[0], mid[1], R0 * .8, R0, 0, 0, 7); cx.fill(); }
      // red and gold ring fence with a light on every post
      const ring = []; for (let k = 0; k < 28; k++) { const a = k / 28 * 6.283; ring.push([o.x + Math.cos(a) * 2.6, o.y + Math.sin(a) * 2.6]); }
      for (const [zz, col, lw] of [[.42, GOLD, .07], [.22, RED, .05]]) { cx.strokeStyle = rgb(col); cx.lineWidth = Math.max(1, S * lw); cx.beginPath(); ring.forEach((q, i) => { const p = pr(q[0], q[1], zz); i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); }); cx.closePath(); cx.stroke(); }
      ring.forEach((q, i) => { const a = pr(q[0], q[1], 0), b = pr(q[0], q[1], .5); cx.strokeStyle = i % 2 ? rgb(RED) : rgb(GOLD); cx.lineWidth = Math.max(1.5, S * .08); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
        const tw = .55 + .45 * Math.sin(t * 2.6 + i * 1.7); cx.fillStyle = `rgba(255,214,120,${.25 * tw})`; cx.beginPath(); cx.arc(b[0], b[1], S * .22, 0, 7); cx.fill(); cx.fillStyle = `rgba(255,236,170,${.6 + .4 * tw})`; cx.beginPath(); cx.arc(b[0], b[1], Math.max(1.4, S * .07), 0, 7); cx.fill(); });
      // trunk in a red-gold tub
      boxF(o.x - .45, o.y - .45, o.x + .45, o.y + .45, z, z + .5, RED, 1.1, .9, .7); const tub = pr(o.x, o.y, z + .5); cx.strokeStyle = rgb(GOLD); cx.lineWidth = Math.max(1, S * .06); cx.beginPath(); cx.ellipse(tub[0], tub[1], S * .62, S * .32, 0, 0, 7); cx.stroke();
      // seven calm tiers, each with a thick snow cap along its edge
      const tiers = 7, tierPts = [];
      for (let k = 0; k < tiers; k++) { const zb = z + .5 + k * hgt * .125, zt = zb + hgt * .26, ww = w * (1 - k * .125) * S, b0 = pr(o.x, o.y, zb), tp = pr(o.x, o.y, zt); tierPts.push({ b0, tp, ww });
        const g = cx.createLinearGradient(b0[0] - ww, 0, b0[0] + ww, 0); g.addColorStop(0, T([34, 112, 78], 1.12)); g.addColorStop(.5, T([22, 88, 60], .98)); g.addColorStop(1, T([12, 58, 42], .82));
        cx.fillStyle = g; cx.beginPath(); cx.moveTo(tp[0], tp[1]); cx.lineTo(b0[0] + ww, b0[1]); for (let q = 6; q >= 0; q--) { const xq = b0[0] - ww + q * ww * 2 / 6; cx.quadraticCurveTo(xq + ww * .16, b0[1] + ww * .2, xq, b0[1]); } cx.closePath(); cx.fill();
        // snow: a cap on the top and drifts sitting on every scallop
        cx.fillStyle = "rgba(250,252,255,.96)"; cx.beginPath(); cx.moveTo(tp[0], tp[1]); cx.lineTo(lerp(tp[0], b0[0] + ww, .26), lerp(tp[1], b0[1], .26)); cx.quadraticCurveTo(tp[0], lerp(tp[1], b0[1], .4), lerp(tp[0], b0[0] - ww, .26), lerp(tp[1], b0[1], .26)); cx.fill();
        for (let q = 0; q < 6; q++) { const xq = b0[0] - ww + (q + .5) * ww * 2 / 6, yq = b0[1] + ww * .06 - Math.abs(q - 2.5) * 0; cx.beginPath(); cx.ellipse(xq, yq, ww * .19, Math.max(2, ww * .085), 0, Math.PI, 0); cx.fill(); }
        cx.fillStyle = "rgba(190,214,240,.5)"; cx.beginPath(); cx.ellipse(b0[0] + ww * .55, b0[1] + ww * .04, ww * .12, Math.max(1, ww * .03), 0, 0, Math.PI); cx.fill(); }
      // gold garland swags across every tier
      cx.strokeStyle = rgb(GOLD); cx.lineWidth = Math.max(1.2, S * .07);
      for (let k = 0; k < tiers - 1; k++) { const { b0, tp, ww } = tierPts[k], yy = lerp(tp[1], b0[1], .55), half = ww * .62; cx.beginPath(); for (let q = 0; q < 3; q++) { const xa = b0[0] - half + q * half * 2 / 3, xb = xa + half * 2 / 3; cx.moveTo(xa, yy); cx.quadraticCurveTo((xa + xb) / 2, yy + ww * .14, xb, yy); } cx.stroke(); }
      // red and gold baubles, in tidy rows, each with a shine and a gold cap
      for (let k = 0; k < tiers; k++) { const { b0, ww } = tierPts[k], n = Math.max(2, 6 - Math.floor(k * .7)); for (let q = 0; q < n; q++) { const x = b0[0] - ww * .8 + (q + .5) * ww * 1.6 / n, y = b0[1] + ww * .1 - Math.abs((q + .5) / n - .5) * ww * .12, red = (q + k) % 2 === 0, r = Math.max(2, S * (red ? .17 : .14));
        cx.fillStyle = rgb(GOLD); cx.fillRect(x - r * .3, y - r * 1.25, r * .6, r * .4);
        const bg = cx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); bg.addColorStop(0, red ? "#ff6b6b" : "#fff3b0"); bg.addColorStop(1, red ? "#a1101f" : "#c48a14"); cx.fillStyle = bg; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); } }
      // lots of twinkling warm lights, each with its own rhythm
      for (let i = 0; i < 130; i++) { const k = hash(i * 2.31), zz = z + .75 + k * hgt * .88, ww = w * S * (1 - k) * .95, c = pr(o.x, o.y, zz), x = c[0] + (hash(i * 7.7) * 2 - 1) * ww * .92, y = c[1] + hash(i * 4.9) * ww * .16;
        const wave = Math.max(0, Math.sin(t * 2.2 - k * 9)) ** 3, tw = Math.min(1, .35 + .4 * (.5 + .5 * Math.sin(t * (2 + hash(i * 1.3) * 3) + i * 2.1)) + .5 * wave), lc = XLC[i % XLC.length];
        cx.fillStyle = rgb(lc, (.22 + .3 * N) * tw); cx.beginPath(); cx.arc(x, y, Math.max(3, S * (.2 + .1 * wave)), 0, 7); cx.fill();
        cx.fillStyle = rgb(mixC(lc, [255, 255, 255], .55), .45 + .55 * tw); cx.beginPath(); cx.arc(x, y, Math.max(1.1, S * .06), 0, 7); cx.fill(); }
      // gold star with a calm pulsing halo
      const st = pr(o.x, o.y, z + .5 + hgt * 1.04), pulse = .8 + .2 * Math.sin(t * 1.6);
      const hg = cx.createRadialGradient(st[0], st[1], 0, st[0], st[1], S * 1.5 * pulse); hg.addColorStop(0, `rgba(255,220,120,${.55 + .3 * N})`); hg.addColorStop(1, "rgba(255,220,120,0)"); cx.fillStyle = hg; cx.beginPath(); cx.arc(st[0], st[1], S * 1.5 * pulse, 0, 7); cx.fill();
      cx.save(); cx.translate(st[0], st[1]); cx.rotate(t * .25); for (let k = 0; k < 8; k++) { cx.rotate(Math.PI / 4); const L = S * (1.3 + .5 * Math.sin(t * 1.4 + k)); const rg = cx.createLinearGradient(0, 0, L, 0); rg.addColorStop(0, `rgba(255,230,150,${.35 + .35 * N})`); rg.addColorStop(1, "rgba(255,230,150,0)"); cx.fillStyle = rg; cx.beginPath(); cx.moveTo(0, -S * .07); cx.lineTo(L, 0); cx.lineTo(0, S * .07); cx.fill(); } cx.restore();
      cx.fillStyle = "#ffd24a"; cx.shadowColor = "#ffc83a"; cx.shadowBlur = 20; star(st[0], st[1], S * .55); cx.shadowBlur = 0; cx.fillStyle = "#fff4c2"; star(st[0], st[1], S * .25);
      // gifts in red, gold and white with ribbons
      for (let i = 0; i < 10; i++) { const a = i * .66 + .3, r = 1.35 + hash(i) * .5, gx = o.x + Math.cos(a) * r, gy = o.y + Math.sin(a) * r; if (Math.sin(a) < -.4) continue; const sz = .26 + hash(i * 7) * .2, col = [RED, GOLD, [244, 240, 232], [150, 20, 36], [210, 160, 50]][i % 5], rib = i % 5 === 1 || i % 5 === 4 ? "#b3101f" : "#f2c14e";
        boxF(gx - sz, gy - sz, gx + sz, gy + sz, 0, sz * 1.3, col, 1.1, .95, .75); if (snow) boxF(gx - sz, gy - sz, gx + sz, gy + sz, sz * 1.3, sz * 1.3 + .06, [250, 252, 255], 1, .95, .9); const rb = pr(gx, gy, sz * 1.35); cx.fillStyle = rib; cx.fillRect(rb[0] - S * .03, rb[1] - S * sz * .9, S * .06, S * sz * 1.6); cx.beginPath(); cx.ellipse(rb[0] - S * .07, rb[1] - S * .05, S * .08, S * .045, .4, 0, 7); cx.ellipse(rb[0] + S * .07, rb[1] - S * .05, S * .08, S * .045, -.4, 0, 7); cx.fill(); }
    }
    function hillZ(d) { return d < hill.r ? hill.h * (1 - (d / hill.r) ** 2) : 0; }
    function drawMound(o) { const N = 9, R = 24;
      { const pts = []; for (let q = 0; q < R; q++) { const a = q / R * Math.PI * 2; pts.push(pr(o.x + Math.cos(a) * o.r * 1.06, o.y + Math.sin(a) * o.r * 1.06, 0)); } poly(pts, "rgba(90,110,150,.28)"); }
      for (let k = 0; k < N; k++) { const z = o.h * k / N, rr = o.r * Math.sqrt(1 - k / N), pts = [], sh = []; for (let q = 0; q < R; q++) { const a = q / R * Math.PI * 2; pts.push(pr(o.x + Math.cos(a) * rr, o.y + Math.sin(a) * rr, z)); if (a > Math.PI * 1.75 || a < Math.PI * .75) sh.push(pts[pts.length - 1]); }
        poly(pts, T(mixC([178, 194, 222], SNOW, Math.min(1, .15 + k / N)), 1)); if (sh.length > 2) { sh.push(pr(o.x, o.y, z)); poly(sh, `rgba(110,130,175,${.2 * (1 - k / N)})`); } }
      if (o !== hill) return;
      cx.strokeStyle = "rgba(140,162,200,.35)"; cx.lineWidth = Math.max(1, S * .04);
      for (const [dx, dy] of SLED) { const n = Math.hypot(dx, dy); for (const e of [-.08, .08]) { cx.beginPath(); for (let k = 0; k <= 14; k++) { const d = k / 14 * (o.r + 1.3), p = pr(o.x + dx / n * d - dy / n * e, o.y + dy / n * d + dx / n * e, hillZ(d) + .01); k ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]); } cx.stroke(); } }
      const f0 = pr(o.x - .3, o.y - .3, hillZ(.42)), f1 = [f0[0], f0[1] - S * .9]; cx.strokeStyle = "#4b5563"; cx.lineWidth = Math.max(1, S * .035); cx.beginPath(); cx.moveTo(f0[0], f0[1]); cx.lineTo(f1[0], f1[1]); cx.stroke();
      cx.fillStyle = "#ef4444"; cx.beginPath(); cx.moveTo(f1[0], f1[1]); cx.lineTo(f1[0] + S * .34 + Math.sin(t * 3) * S * .04, f1[1] + S * .1); cx.lineTo(f1[0], f1[1] + S * .22); cx.fill(); }
    function drawSled(o) { const z = hillZ(o.d), c = KIDC[o.i], L = .36, W = .16, nx = -o.uy * W, ny = o.ux * W, off = o.slide ? 0 : .45;
      const sx = o.x + o.ux * off, sy = o.y + o.uy * off, sz = hillZ(o.d + off) + .06, a = [sx - o.ux * L, sy - o.uy * L], b = [sx + o.ux * L, sy + o.uy * L];
      const sled = [pr(a[0] + nx, a[1] + ny, sz), pr(b[0] + nx, b[1] + ny, sz), pr(b[0] - nx, b[1] - ny, sz), pr(a[0] - nx, a[1] - ny, sz)], run = [pr(a[0] + nx, a[1] + ny, sz - .05), pr(b[0] + nx, b[1] + ny, sz - .05), pr(b[0] - nx, b[1] - ny, sz - .05), pr(a[0] - nx, a[1] - ny, sz - .05)];
      const drawS = () => { poly(run, "rgba(60,40,30,.9)"); poly(sled, T([176, 104, 56], 1)); cx.strokeStyle = T([120, 70, 36], 1); cx.lineWidth = Math.max(1, S * .03); cx.beginPath(); cx.moveTo(sled[0][0], sled[0][1]); cx.lineTo(sled[1][0], sled[1][1]); cx.moveTo(sled[3][0], sled[3][1]); cx.lineTo(sled[2][0], sled[2][1]); cx.stroke(); };
      if (o.slide) { const f = pr(o.x, o.y, sz), hg = S * 1.05 * .64; cx.save(); cx.beginPath(); cx.rect(f[0] - S * 2, f[1] - S * 3, S * 4, S * 3 - hg * .02); cx.clip(); person(f[0], f[1] + hg * .4, { kid: true, coat: c, pants: [40, 40, 60], hat: "beanie", hatC: [250, 250, 250], scarf: [250, 204, 21], arms: [2.3, 2.3], p: o.i * 2.3 }); cx.restore(); drawS();
        if (o.d > hill.r * .4) for (let k = 0; k < 4; k++) { const q = pr(o.x - o.ux * (.4 + k * .15), o.y - o.uy * (.4 + k * .15), hillZ(Math.max(0, o.d - .4 - k * .15)) + .1); cx.fillStyle = `rgba(255,255,255,${.7 - k * .15})`; cx.beginPath(); cx.arc(q[0] + Math.sin(t * 9 + k) * 2, q[1] - k, S * (.05 + k * .02), 0, 7); cx.fill(); } }
      else { drawS(); const f = pr(o.x, o.y, z), hands = person(f[0], f[1], { kid: true, coat: c, walk: true, hat: "beanie", hatC: [250, 250, 250], scarf: [250, 204, 21], p: o.i * 2.3 }); const tip = pr(b[0], b[1], sz + .05); cx.strokeStyle = "rgba(60,40,30,.8)"; cx.lineWidth = .9; cx.beginPath(); cx.moveTo(hands[1][0], hands[1][1]); cx.quadraticCurveTo((hands[1][0] + tip[0]) / 2, Math.max(hands[1][1], tip[1]) + S * .1, tip[0], tip[1]); cx.stroke(); } }
    function drawSkier(o) { const f = pr(o.x, o.y, 0), c = [[14, 165, 233], [236, 72, 153]][o.i], d = o.dir, glide = Math.sin(t * 3 + o.i) * .12;
      cx.strokeStyle = c === KIDC[0] ? "#111" : T([30, 30, 40], 1); cx.lineWidth = Math.max(1.2, S * .05); cx.lineCap = "round";
      for (const e of [-.07, .07]) { const g = e > 0 ? glide : -glide, p0 = pr(o.x - .42 * d + g, o.y + e, 0), p1 = pr(o.x + .48 * d + g, o.y + e, 0), p2 = pr(o.x + .56 * d + g, o.y + e, .07); cx.strokeStyle = T(o.i ? [250, 204, 21] : [220, 38, 38], 1); cx.beginPath(); cx.moveTo(p0[0], p0[1]); cx.lineTo(p1[0], p1[1]); cx.lineTo(p2[0], p2[1]); cx.stroke(); }
      const hands = person(f[0], f[1], { coat: c, pants: [30, 30, 40], hat: "beanie", hatC: o.i ? [250, 250, 250] : [250, 204, 21], scarf: [250, 250, 250], glasses: true, arms: [.5 + Math.sin(t * 3 + o.i) * .4, .5 - Math.sin(t * 3 + o.i) * .4], p: 5 + o.i });
      cx.strokeStyle = "#6b7280"; cx.lineWidth = Math.max(.8, S * .025); for (let k = 0; k < 2; k++) { const g = pr(o.x - .25 * d + (k ? .1 : -.1) * d, o.y + (k ? .18 : -.18), 0); cx.beginPath(); cx.moveTo(hands[k][0], hands[k][1]); cx.lineTo(g[0], g[1]); cx.stroke(); }
      cx.lineCap = "butt"; }
    function blades(f, kid) { cx.strokeStyle = "rgba(220,230,245,.95)"; cx.lineWidth = Math.max(1, S * .03); cx.beginPath(); cx.moveTo(f[0] - S * .14 * kid, f[1] + S * .015); cx.lineTo(f[0] + S * .16 * kid, f[1] + S * .015); cx.stroke(); }
    function penguin(x, y, k) { const h = S * .5 * k; cx.fillStyle = "#1f2937"; cx.beginPath(); cx.ellipse(x, y - h * .5, h * .32, h * .5, 0, 0, 7); cx.fill(); cx.fillStyle = "#f8fafc"; cx.beginPath(); cx.ellipse(x - h * .06, y - h * .42, h * .2, h * .34, 0, 0, 7); cx.fill();
      cx.fillStyle = "#f59e0b"; cx.beginPath(); cx.moveTo(x - h * .2, y - h * .78); cx.lineTo(x - h * .42, y - h * .72); cx.lineTo(x - h * .2, y - h * .68); cx.fill(); cx.fillRect(x - h * .2, y - h * .04, h * .38, h * .06);
      cx.fillStyle = "#111"; cx.beginPath(); cx.arc(x - h * .12, y - h * .8, Math.max(.6, h * .05), 0, 7); cx.fill(); cx.strokeStyle = "#ef4444"; cx.lineWidth = Math.max(1, h * .1); cx.beginPath(); cx.moveTo(x - h * .3, y - h * .62); cx.lineTo(x + h * .3, y - h * .62); cx.stroke(); }
    function rinkSkater(o) { const f = pr(o.x, o.y, .03), i = o.i, C = [[236, 72, 153], [220, 38, 38], [59, 130, 246], [250, 204, 21], [34, 197, 94], [168, 85, 247], [14, 165, 233], [249, 115, 22], [244, 114, 182], [20, 184, 166], [99, 102, 241]], c = C[i % C.length], hc = C[(i + 4) % C.length];
      const glide = Math.sin(t * 2.2 + i) * .35, kid = i === 3 || i === 8;
      cx.fillStyle = "rgba(40,70,120,.16)"; cx.beginPath(); cx.ellipse(f[0], f[1] + S * .05, S * .3, S * .08, 0, 0, 7); cx.fill(); // reflection on the ice
      if (i === 0) { // figure skater: spins with arms up, a ring of ice sparkles
        const sp = t * 7, sx = f[0] + Math.sin(sp) * S * .04;
        for (let k = 0; k < 10; k++) { const a = sp * .6 + k * .628, q = [f[0] + Math.cos(a) * S * .45, f[1] + Math.sin(a) * S * .18]; cx.fillStyle = `rgba(255,255,255,${.35 + .4 * Math.abs(Math.sin(t * 5 + k))})`; cx.beginPath(); cx.arc(q[0], q[1], Math.max(.8, S * .035), 0, 7); cx.fill(); }
        person(sx, f[1], { coat: [168, 85, 247], top: [168, 85, 247], skirt: true, pants: [236, 72, 153], hat: "earmuff", hatC: [255, 255, 255], hair: [120, 60, 40], style: "bun", arms: [2.75 + Math.sin(sp) * .2, 2.75 - Math.sin(sp) * .2], p: 31 }); blades([sx, f[1]], 1); return; }
      const hands = person(f[0], f[1], { kid, coat: c, top: c, hat: i % 3 ? "beanie" : "earmuff", hatC: hc, scarf: C[(i + 2) % C.length], walk: true, arms: i === 3 ? [1.9, 1.9] : [1.15 + glide, 1.15 - glide], p: 11 + i * 1.3, skirt: i === 5 || i === 9, pants: i === 5 || i === 9 ? hc : [40, 40, 60], style: ["short", "long", "pony", "curly", "bob", "braids"][i % 6] });
      blades(f, kid ? .64 : 1);
      if (i === 1) { // a couple skating hand in hand
        const a = o.a - .16, R = rink, q = pr(R.x + Math.cos(a) * R.rx * .82 * .92, R.y + Math.sin(a) * R.ry * .82 * .92, .03), h2 = person(q[0], q[1], { coat: [59, 130, 246], top: [59, 130, 246], hat: "beanie", hatC: [250, 204, 21], scarf: [255, 255, 255], walk: true, arms: [1.15, 1.15], p: 17, style: "short" }); blades(q, 1);
        cx.strokeStyle = TP([236, 196, 160], 1); cx.lineWidth = Math.max(1, S * .06); cx.beginPath(); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(h2[1][0], h2[1][1]); cx.stroke();
        cx.fillStyle = "#ff4d6d"; const hx = (hands[0][0] + h2[1][0]) / 2, hy = Math.min(hands[0][1], h2[1][1]) - S * (.35 + .08 * Math.sin(t * 3)); cx.beginPath(); cx.arc(hx - S * .05, hy, S * .055, 0, 7); cx.arc(hx + S * .05, hy, S * .055, 0, 7); cx.fill(); cx.beginPath(); cx.moveTo(hx - S * .1, hy + S * .02); cx.lineTo(hx, hy + S * .13); cx.lineTo(hx + S * .1, hy + S * .02); cx.fill(); }
      if (i === 3) penguin(hands[0][0] - S * .12, f[1] + S * .02, .8); // a beginner holds on to a penguin helper
    }
    function rinkPts(m, z) { const R = rink, out = []; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, c = Math.cos(a), s2 = Math.sin(a); out.push([R.x + (R.rx + m) * Math.sign(c) * Math.abs(c) ** .4, R.y + (R.ry + m) * Math.sign(s2) * Math.abs(s2) ** .4, z]); } return out; }
    function boards(front) { const P = rinkPts(0, 0), n = P.length, R = rink, hgt = .34;
      for (let k = 0; k < n; k++) { const a = P[k], b = P[(k + 1) % n], mx2 = (a[0] + b[0]) / 2 - R.x, my2 = (a[1] + b[1]) / 2 - R.y, isFront = mx2 / R.rx + my2 / R.ry > 0; if (isFront !== front) continue;
        const col = k % 5 === 2 ? RINKC[(k / 5 | 0) % RINKC.length] : [238, 243, 250]; poly([pr(a[0], a[1], 0), pr(b[0], b[1], 0), pr(b[0], b[1], hgt), pr(a[0], a[1], hgt)], TP(col, front ? .92 : 1.02));
        cx.strokeStyle = T([200, 30, 50], 1); cx.lineWidth = Math.max(1, S * .07); const u = pr(a[0], a[1], hgt), v = pr(b[0], b[1], hgt); cx.beginPath(); cx.moveTo(u[0], u[1]); cx.lineTo(v[0], v[1]); cx.stroke(); }
      // little lights along the top rail
      for (let k = front ? 0 : 1; k < n; k += 2) { const a = P[k], mx2 = a[0] - R.x, my2 = a[1] - R.y; if ((mx2 / R.rx + my2 / R.ry > 0) !== front) continue; glowDot(pr(a[0], a[1], hgt + .06), RINKC[k % RINKC.length], .75 + .25 * Math.sin(t * 3 + k), .9); } }
    function glowDot(p, c, k, sz = 1) { cx.fillStyle = rgb(c, (.12 + .3 * N) * k); cx.beginPath(); cx.arc(p[0], p[1], Math.max(2.5, S * .2 * sz), 0, 7); cx.fill(); cx.fillStyle = rgb(mixC(c, [255, 255, 255], .45), .55 + .45 * k); cx.beginPath(); cx.arc(p[0], p[1], Math.max(1, S * .065 * sz), 0, 7); cx.fill(); }
    function pole(x, y) { const a = pr(x, y, 0), b = pr(x, y, 2.7); cx.strokeStyle = T([52, 58, 72], 1); cx.lineWidth = Math.max(1.4, S * .09); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); glowDot(b, [255, 236, 170], 1, 1.4); }
    function rinkGround() { const R = rink, rim = rinkPts(.28, 0).map(q => pr(q[0], q[1], 0)), ice = rinkPts(0, 0).map(q => pr(q[0], q[1], 0)), c0 = pr(R.x, R.y, 0);
      poly(rim, TP([70, 92, 160], 1)); // blue rubber floor around the ice
      const g = cx.createLinearGradient(c0[0] - R.rx * S, c0[1] - R.ry * S * .6, c0[0] + R.rx * S, c0[1] + R.ry * S * .6); g.addColorStop(0, TP([226, 242, 255], 1)); g.addColorStop(.5, TP([186, 222, 246], .97)); g.addColorStop(1, TP([150, 200, 236], .94)); poly(ice, g);
      // hockey-style markings in the ice: red centre circle and two blue lines
      cx.strokeStyle = T([220, 60, 80], 1, .55); cx.lineWidth = Math.max(1, S * .05); cx.beginPath(); cx.ellipse(c0[0], c0[1], S * .75, S * .43, 0, 0, 7); cx.stroke();
      cx.strokeStyle = T([60, 110, 220], 1, .45); for (const e of [-.42, .42]) { const a = pr(R.x - R.rx * .95, R.y + e * R.ry, 0), b = pr(R.x + R.rx * .95, R.y + e * R.ry, 0); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); }
      // skate marks and twinkling glints
      cx.strokeStyle = "rgba(255,255,255,.5)"; cx.lineWidth = 1; for (let k = 0; k < 4; k++) { cx.beginPath(); cx.ellipse(c0[0] + (k - 1.5) * S * .25, c0[1] + (k % 2) * S * .2, S * (.9 + k * .35), S * (.4 + k * .16), 0, k * .8, k * .8 + 2.2); cx.stroke(); }
      for (let k = 0; k < 14; k++) { const q = pr(R.x + (hash(k * 5.3) * 2 - 1) * R.rx * .85, R.y + (hash(k * 2.9) * 2 - 1) * R.ry * .85, 0), tw = Math.max(0, Math.sin(t * 2.4 + k * 2.1)); if (tw < .5) continue; cx.fillStyle = `rgba(255,255,255,${tw})`; const r = S * .09 * tw; cx.fillRect(q[0] - r, q[1] - .5, r * 2, 1); cx.fillRect(q[0] - .5, q[1] - r, 1, r * 2); }
      // coloured light reflections on the ice (stronger at night)
      for (let k = 0; k < 6; k++) { const q = pr(R.x + Math.cos(k * 1.05) * R.rx * .6, R.y + Math.sin(k * 1.05) * R.ry * .6, 0), c = RINKC[k]; cx.fillStyle = rgb(c, (.05 + .16 * N) * (.7 + .3 * Math.sin(t * 1.5 + k))); cx.beginPath(); cx.ellipse(q[0], q[1], S * .7, S * .3, 0, 0, 7); cx.fill(); }
      boards(false); pole(R.x - R.rx - .3, R.y - R.ry - .3); pole(R.x + R.rx + .3, R.y - R.ry - .3); pole(R.x - R.rx - .3, R.y + R.ry + .3); }
    function rinkFront(R) { boards(true); pole(R.x + R.rx + .3, R.y + R.ry + .3);
      // a tent of coloured fairy lights from the four poles to the star on top
      const top = [R.x, R.y, 3.5], cs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [R.x + a * (R.rx + .3), R.y + b * (R.ry + .3), 2.7]);
      cs.forEach((c, j) => { const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12, p = pr(lerp(c[0], top[0], u), lerp(c[1], top[1], u), lerp(c[2], top[2], u) - Math.sin(u * Math.PI) * .45); pts.push(p); }
        cx.strokeStyle = "rgba(30,30,40,.5)"; cx.lineWidth = .8; cx.beginPath(); pts.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke();
        for (let k = 1; k < 12; k++) glowDot(pts[k], RINKC[(k + j * 3) % RINKC.length], .45 + .55 * Math.max(0, Math.sin(t * 4 - k * .7 + j)), .85); });
      const st = pr(top[0], top[1], top[2] + .15); cx.fillStyle = `rgba(255,220,120,${.25 + .3 * N})`; cx.beginPath(); cx.arc(st[0], st[1], S * .6, 0, 7); cx.fill(); cx.fillStyle = "#ffd24a"; star(st[0], st[1], S * .32);
      // entrance arch with a glowing sign
      const ay = R.y + R.ry + .38, x0 = R.x - .75, x1 = R.x + .75; for (const x of [x0, x1]) { const a = pr(x, ay, 0), b = pr(x, ay, 1.55); cx.strokeStyle = T([200, 30, 50], 1); cx.lineWidth = Math.max(1.6, S * .12); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke(); }
      poly([pr(x0 - .12, ay, 1.3), pr(x1 + .12, ay, 1.3), pr(x1 + .12, ay, 1.85), pr(x0 - .12, ay, 1.85)], T([30, 58, 138], 1));
      const sp = [pr(x0 - .12, ay, 1.85), pr(x1 + .12, ay, 1.85)]; for (let k = 0; k <= 8; k++) glowDot([lerp(sp[0][0], sp[1][0], k / 8), lerp(sp[0][1], sp[1][1], k / 8)], RINKC[(k + ((t * 3) | 0)) % RINKC.length], 1, .7);
      faceText({ x0: x0 - .12, y0: ay - .1, x1: x1 + .12, y1: ay }, "L", .87, 1.575, "ICE RINK", 5.6, "#e0f2fe", N > .2 ? "#7dd3fc" : null); }
    function drawLantern(o) { const a = pr(o.x, o.y, 0), b = pr(o.x, o.y, 1.35), c = RINKC[(o.i * 3 + 1) % RINKC.length], pulse = .85 + .15 * Math.sin(t * 2 + o.i);
      cx.strokeStyle = T([52, 58, 72], 1); cx.lineWidth = Math.max(1.2, S * .07); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
      const g = cx.createRadialGradient(b[0], b[1], 0, b[0], b[1], S * 1.3); g.addColorStop(0, rgb(c, (.25 + .35 * N) * pulse)); g.addColorStop(1, rgb(c, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(b[0], b[1], S * 1.3, 0, 7); cx.fill();
      cx.fillStyle = rgb(mixC(c, [255, 255, 255], .35), .95); cx.beginPath(); cx.ellipse(b[0], b[1] - S * .05, S * .22, S * .27, 0, 0, 7); cx.fill(); cx.fillStyle = "rgba(255,255,255,.7)"; cx.beginPath(); cx.arc(b[0] - S * .07, b[1] - S * .12, S * .06, 0, 7); cx.fill();
      cx.fillStyle = T([52, 58, 72], 1); cx.fillRect(b[0] - S * .1, b[1] - S * .34, S * .2, S * .06); }
    function drawSkater(o) { if (o.rink) return rinkSkater(o); const f = pr(o.x, o.y, 0), c = KIDC[(o.i + 2) % KIDC.length];
      person(f[0], f[1], { coat: c, top: c, hat: o.i % 2 ? "earmuff" : "beanie", hatC: KIDC[(o.i + 4) % KIDC.length], scarf: [250, 250, 250], arms: [1.3 + Math.sin(t * 2 + o.i) * .3, 1.3 - Math.sin(t * 2 + o.i) * .3], walk: true, p: 11 + o.i, skirt: o.i === 1, pants: o.i === 1 ? c : [40, 40, 60] }); }
    function drawFestoon(o) { const a = pr(o.ax, o.ay, 2.8), b = pr(o.bx, o.by, 2.8), pts = []; for (let k = 0; k <= 14; k++) { const u = k / 14, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * S * .6; pts.push([x, y]); }
      cx.strokeStyle = "rgba(30,30,36,.8)"; cx.lineWidth = 1; cx.beginPath(); pts.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.stroke(); bulbs(pts.slice(1, -1), o.k);
      if (o.star) { const m = pts[7]; cx.fillStyle = "#ffd84d"; if (N > .3) { cx.shadowColor = "#ffd84d"; cx.shadowBlur = 10; } star(m[0], m[1] + S * .25, S * .22); cx.shadowBlur = 0; } }
    function drawHut(o) { const { x, y } = o; boxF(x - .55, y - .4, x + .55, y + .4, 0, .95, [150, 96, 60], 1.1, .95, .75);
      const P = (u, zz) => pr(x - .55 + u, y + .4, zz); poly([P(.12, .35), P(.98, .35), P(.98, .82), P(.12, .82)], N > .2 ? "rgba(255,200,120,.95)" : "rgba(60,40,30,.9)");
      poly([P(.05, .35), P(1.05, .35), P(1.05, .45), P(.05, .45)], T([110, 70, 44], 1));
      for (let i = 0; i < 4; i++) { const q = P(.2 + i * .22, .47); cx.fillStyle = rgb([[200, 60, 60], [250, 200, 80], [120, 180, 90], [230, 140, 60]][(i + o.k) % 4]); cx.beginPath(); cx.arc(q[0], q[1] - S * .04, S * .06, 0, 7); cx.fill(); }
      const r = [pr(x - .7, y - .5, .95), pr(x - .7, y + .55, .95), pr(x, y + .55, 1.45), pr(x, y - .5, 1.45)], r2 = [pr(x + .7, y - .5, .95), pr(x + .7, y + .55, .95), pr(x, y + .55, 1.45), pr(x, y - .5, 1.45)];
      poly(r, T(snow ? SNOW : [150, 50, 44], .85)); poly(r2, T(snow ? SNOW : [150, 50, 44], 1.05)); poly([pr(x - .55, y + .4, .95), pr(x + .55, y + .4, .95), pr(x, y + .4, 1.4)], T([150, 96, 60], .8));
      const pts = []; for (let k = 0; k <= 10; k++) pts.push(pr(x - .7 + k * .14, y + .56, .95 - Math.sin(k / 10 * Math.PI) * .08)); bulbs(pts, o.k);
      faceText({ x0: x - .55, y0: y - .4, x1: x + .55, y1: y + .4 }, "L", .55, 1.15, o.name, Math.max(4, S * .13), "#fff3c4", N > .3 ? "#ffd84d" : null); }
    function star(x, y, r) { cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; cx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } cx.closePath(); cx.fill(); }
    function drawBush(o) { const p = pr(o.x, o.y, o.r * .9); cx.fillStyle = T(snow ? [70, 110, 80] : [60, 120, 70], .9); cx.beginPath(); cx.arc(p[0], p[1], o.r * S, 0, 7); cx.fill();
      if (snow) { cx.fillStyle = "rgba(255,255,255,.92)"; cx.beginPath(); cx.ellipse(p[0], p[1] - o.r * S * .45, o.r * S * .85, o.r * S * .45, 0, 0, 7); cx.fill();
        if (o.park && CAL.festive) for (let k = 0; k < 3; k++) glowDot([p[0] + (k - 1) * o.r * S * .55, p[1] - o.r * S * (.15 + (k % 2) * .3)], XLC[Math.abs(k + (o.x * 7 | 0)) % XLC.length], .5 + .5 * Math.sin(t * 2.6 + k * 2 + o.x), .6);
        return; }
      if (o.c) for (let k = 0; k < 4; k++) { cx.fillStyle = T(o.c, 1.05); cx.beginPath(); cx.arc(p[0] + Math.cos(k * 1.7 + o.x) * o.r * S * .5, p[1] + Math.sin(k * 2.1 + o.y) * o.r * S * .4 - 1, Math.max(1.2, o.r * S * .22), 0, 7); cx.fill(); }
      else { cx.fillStyle = T([110, 180, 100], 1); cx.beginPath(); cx.arc(p[0] - o.r * S * .3, p[1] - o.r * S * .35, o.r * S * .45, 0, 7); cx.fill(); } }
    function drawLamp(o) { const a = pr(o.x, o.y, 0), b = pr(o.x, o.y, 3); cx.strokeStyle = T([40, 44, 50], 1); cx.lineWidth = Math.max(1.2, S * .09); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
      cx.fillStyle = N > .15 ? `rgba(255,236,170,${.6 + .4 * N})` : "rgba(230,230,220,.9)"; cx.beginPath(); cx.arc(b[0], b[1], S * .22, 0, 7); cx.fill();
      if (CAL.festive) { const p = pr(o.x, o.y, 2.2); cx.fillStyle = (o.x + o.y) % 2 < 1 ? "#ffd84d" : "#e2f3ff"; if (N > .3) { cx.shadowColor = cx.fillStyle; cx.shadowBlur = 8; } star(p[0] + S * .3, p[1], S * .22); cx.shadowBlur = 0; }
      if (N > .15) { const g2 = cx.createRadialGradient(b[0], b[1], 0, b[0], b[1], S * 1.3); g2.addColorStop(0, `rgba(255,220,150,${.6 * N})`); g2.addColorStop(1, "rgba(255,200,120,0)"); cx.fillStyle = g2; cx.beginPath(); cx.arc(b[0], b[1], S * 1.3, 0, 7); cx.fill(); } }
    function drawTL(o) {
      const a = pr(o.x, o.y, 0), b = pr(o.x, o.y, 2.6); cx.strokeStyle = T([36, 40, 48], 1); cx.lineWidth = Math.max(1.2, S * .09); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
      const w = S * .34, h = S * .95; cx.fillStyle = "#14161f"; cx.fillRect(b[0] - w / 2, b[1] - h, w, h);
      const st = lightFor(o.ax, t), cols = { r: "#ff3b5c", y: "#ffc53d", g: "#2fe39a" };
      ["r", "y", "g"].forEach((k, i) => { const on = k === st; cx.fillStyle = on ? cols[k] : "rgba(255,255,255,.1)"; if (on) { cx.shadowColor = cols[k]; cx.shadowBlur = 12; } cx.beginPath(); cx.arc(b[0], b[1] - h + h * (i + .5) / 3, w * .3, 0, 7); cx.fill(); cx.shadowBlur = 0; });
      const pw = S * .26, py = b[1] + S * .55; cx.fillStyle = "#14161f"; cx.fillRect(b[0] + S * .14, py, pw, pw * 1.3); cx.fillStyle = st === "r" ? "#2fe39a" : "#ff3b5c"; cx.fillRect(b[0] + S * .14 + pw * .3, py + pw * .25, pw * .4, pw * .8);
    }
    function drawSign(o) {
      const a = pr(o.x, o.y, 0), b = pr(o.x, o.y, 2.1); cx.strokeStyle = T([150, 150, 160], 1); cx.lineWidth = Math.max(1, S * .06); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b[0], b[1]); cx.stroke();
      const s = S * .42; cx.textAlign = "center"; cx.textBaseline = "middle";
      if (o.k === "ped") { cx.fillStyle = "#2563eb"; cx.fillRect(b[0] - s, b[1] - s * 2, s * 2, s * 2); cx.fillStyle = "#fff"; cx.beginPath(); cx.moveTo(b[0], b[1] - s * 1.8); cx.lineTo(b[0] + s * .85, b[1] - s * .25); cx.lineTo(b[0] - s * .85, b[1] - s * .25); cx.fill(); cx.fillStyle = "#111"; cx.beginPath(); cx.arc(b[0], b[1] - s * 1.2, s * .15, 0, 7); cx.fill(); cx.fillRect(b[0] - s * .08, b[1] - s * 1.05, s * .16, s * .55); }
      else if (o.k === "30") { cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(b[0], b[1] - s, s, 0, 7); cx.fill(); cx.strokeStyle = "#e11d48"; cx.lineWidth = s * .22; cx.stroke(); cx.fillStyle = "#111"; cx.font = `700 ${s * .9}px Inter, sans-serif`; cx.fillText("30", b[0], b[1] - s); }
      else if (o.k === "P") { cx.fillStyle = "#2563eb"; cx.fillRect(b[0] - s, b[1] - s * 2, s * 2, s * 2); cx.fillStyle = "#fff"; cx.font = `700 ${s * 1.4}px Inter, sans-serif`; cx.fillText("P", b[0], b[1] - s); }
      else { cx.fillStyle = "#16a34a"; cx.fillRect(b[0] - s, b[1] - s * 2, s * 2, s * 2); cx.fillStyle = "#fff"; cx.font = `700 ${s * .7}px Inter, sans-serif`; cx.fillText("BUS", b[0], b[1] - s); }
      if (snow) { cx.fillStyle = "rgba(255,255,255,.9)"; cx.fillRect(b[0] - s, b[1] - s * 2 - 2, s * 2, 3); }
    }
    function drawCar(o) {
      const ax = o.ax === "x", hl = o.L / 2, hw = o.Wd / 2, x = ax ? o.p : o.lane, y = ax ? o.lane : o.p, d = o.dir;
      if (x + 1.5 < -.5 || x - 1.5 > WS + .5 || y + 1.5 < -.5 || y - 1.5 > WS + .5) return;
      const W2 = (l, w) => ax ? [x + l * d, y + w] : [x + w, y + l * d], P = (l, w, z) => { const q = W2(l, w); return pr(q[0], q[1], z); };
      poly([P(-hl, -hw, 0), P(hl, -hw, 0), P(hl, hw, 0), P(-hl, hw, 0)].map(q => [q[0] + S * .12, q[1] + S * .06]), "rgba(0,0,0,.25)");
      const x0 = x - (ax ? hl : hw), x1 = x + (ax ? hl : hw), y0 = y - (ax ? hw : hl), y1 = y + (ax ? hw : hl), tc = snow ? SNOW : null;
      if (o.plow && snow) { boxF(x0, y0, x1, y1, .12, o.Hh, o.col, 1.05, .95, .72, tc); const bx = ax ? (o.dir > 0 ? x1 : x0 - .25) : x0 - .1, by = ax ? y0 - .15 : (o.dir > 0 ? y1 : y0 - .25); boxF(bx, by, bx + (ax ? .25 : o.Wd + .3), by + (ax ? o.Wd + .3 : .25), .05, .35, [250, 200, 60]);
        const lp = pr(x, y, o.Hh + .2); cx.fillStyle = Math.sin(t * 8) > 0 ? "#ffb020" : "rgba(255,170,30,.3)"; cx.shadowColor = "#ffb020"; cx.shadowBlur = Math.sin(t * 8) > 0 ? 12 : 0; cx.beginPath(); cx.arc(lp[0], lp[1], S * .12, 0, 7); cx.fill(); cx.shadowBlur = 0; return; }
      const pf = PROF[o.type || "sedan"], pts = pf.p.map(q => [q[0] * hl, q[1], q[2]]), n = pts.length, glass = rgb(mixC([28, 36, 56], [140, 190, 225], D), .95), col = o.col;
      const edges = []; for (let i = 0; i < n; i++) { const a = pts[i], b2 = pts[(i + 1) % n], dl = b2[0] - a[0], dz = b2[1] - a[1], nl = dz, nz = -dl; if (nl * d > 0 || nz > .01) edges.push({ a, b: b2, nz, k: (a[0] + b2[0]) / 2 * d + (nz > 0 ? -.01 : 0), g: a[2] }); }
      edges.sort((p, q) => p.k - q.k);
      const wi = .06; for (const e of edges) { const top = e.nz > .01 && Math.abs(e.b[1] - e.a[1]) < .05; poly([P(e.a[0], -hw + wi, e.a[1]), P(e.b[0], -hw + wi, e.b[1]), P(e.b[0], hw, e.b[1]), P(e.a[0], hw, e.a[1])], e.g ? glass : T(snow && top && o.bus ? SNOW : col, top ? 1.12 : .98)); }
      const side = pts.map(q => P(q[0], hw, q[1])); poly(side, T(col, ax ? .82 : .95)); cx.strokeStyle = T(col, ax ? .7 : .82); cx.lineWidth = .8; cx.stroke();
      // highlight line + bumpers
      { const a = P(-hl * .95, hw + .005, .36), b2 = P(hl * .95, hw + .005, .36); cx.strokeStyle = "rgba(255,255,255,.35)"; cx.lineWidth = Math.max(1, S * .03); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b2[0], b2[1]); cx.stroke(); }
      for (const e of [-1, 1]) poly([P(e * hl, -hw, .14), P(e * hl, hw, .14), P(e * hl + e * d * 0 + e * .05, hw, .24), P(e * hl + e * .05, -hw, .24)], "#c9ccd2");
      if (o.bus) { for (let l = -hl + .25; l < hl - .5; l += .42) poly([P(l, hw + .005, .55), P(l + .32, hw + .005, .55), P(l + .32, hw + .005, .9), P(l, hw + .005, .9)], N > .3 ? "rgba(255,220,160,.92)" : glass);
        poly([P(hl * .7, hw + .005, .16), P(hl * .9, hw + .005, .16), P(hl * .9, hw + .005, .9), P(hl * .7, hw + .005, .9)], "rgba(30,30,40,.6)"); if (snow) flat(x0, y0, x1, y1, "rgba(240,246,255,.9)", 1.09); }
      else for (const w of pf.w) poly(w.map(q => P(q[0] * hl, hw + .005, q[1])), glass);
      if (!o.bus) { const dl = P(0, hw + .006, .2), dh = P(0, hw + .006, .48); cx.strokeStyle = "rgba(0,0,0,.25)"; cx.lineWidth = .8; cx.beginPath(); cx.moveTo(dl[0], dl[1]); cx.lineTo(dh[0], dh[1]); cx.stroke(); }
      // wheels with hubcaps
      for (const wl of [-hl * .62, hl * .62]) { cx.fillStyle = "#18181e"; cx.beginPath(); for (let a = 0; a <= 12; a++) { const th = a / 12 * 6.283, q = P(wl + Math.cos(th) * .15, hw + .01, .15 + Math.sin(th) * .15); a ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.fill();
        cx.fillStyle = "#c8ccd4"; cx.beginPath(); for (let a = 0; a <= 10; a++) { const th = a / 10 * 6.283, q = P(wl + Math.cos(th) * .07, hw + .02, .15 + Math.sin(th) * .07); a ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.fill(); }
      if (o.taxi) { const p = P(-.05, 0, (o.type === "sedan" ? .8 : .84) + .12); cx.fillStyle = N > .3 ? "#fff3b0" : "#222"; cx.fillRect(p[0] - S * .14, p[1] - S * .06, S * .28, S * .12); cx.fillStyle = N > .3 ? "#222" : "#ffd84d"; cx.font = `700 ${Math.max(5, S * .1)}px Inter, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("TAXI", p[0], p[1]); }
      if (CAL.festive && o.col[0] === 186) { const p = P(0, 0, 1.0); cx.fillStyle = "#2f8f5b"; cx.beginPath(); cx.moveTo(p[0] - S * .3, p[1]); cx.lineTo(p[0], p[1] - S * .28); cx.lineTo(p[0] + S * .3, p[1]); cx.fill(); cx.fillStyle = "#c81e2a"; cx.fillRect(p[0] - S * .3, p[1], S * .6, S * .04); }
      const braking = o.v < o.vmax * .5;
      for (const e of [-1, 1]) { const front = e === 1, q = P(e * hl * 1.01, hw * .62, front ? .32 : .34), q2 = P(e * hl * 1.01, -hw * .62, front ? .32 : .34);
        for (const p of [q, q2]) { cx.fillStyle = front ? (N > .25 ? "#fffbe6" : "rgba(255,255,240,.95)") : braking ? "#ff2d4d" : N > .25 ? "rgba(255,60,80,.85)" : "rgba(200,40,50,.85)"; if (N > .25 || (!front && braking)) { cx.shadowColor = front ? "#fff2c0" : "#ff2d4d"; cx.shadowBlur = front ? 10 : 8; } cx.beginPath(); cx.arc(p[0], p[1], Math.max(1.1, S * .06), 0, 7); cx.fill(); cx.shadowBlur = 0; } }
    }
    function drawBike(o) {
      const ax = o.ax === "x", x = ax ? o.p : o.lane, y = ax ? o.lane : o.p, d = o.dir; if (x < -1 || x > WS + 1 || y < -1 || y > WS + 1) return;
      const P = (l, z) => { const q = ax ? [x + l * d, y] : [x, y + l * d]; return pr(q[0], q[1], z); };
      const sh = pr(x, y, 0); cx.fillStyle = "rgba(0,0,0,.2)"; cx.beginPath(); cx.ellipse(sh[0], sh[1], S * .4, S * .12, ax ? .52 : -.52, 0, 7); cx.fill();
      const wheel = l => { cx.strokeStyle = "#1c1c22"; cx.lineWidth = Math.max(1.2, S * .05); cx.beginPath(); for (let a = 0; a <= 14; a++) { const th = a / 14 * 6.283, q = (() => { const c = P(l + Math.cos(th) * .2, .2 + Math.sin(th) * .2); return c; })(); a ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.stroke();
        cx.strokeStyle = "rgba(200,200,210,.7)"; cx.lineWidth = .7; for (let k = 0; k < 3; k++) { const th = o.ph + k * 2.09, a = P(l, .2), b2 = P(l + Math.cos(th) * .18, .2 + Math.sin(th) * .18); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(b2[0], b2[1]); cx.stroke(); } };
      wheel(-.38); wheel(.38);
      const rh = P(-.38, .2), fh = P(.38, .2), bb = P(-.02, .2), seat = P(-.18, .62), bar = P(.3, .7);
      cx.strokeStyle = rgb(o.col); cx.lineWidth = Math.max(1.4, S * .055); cx.lineCap = "round"; cx.beginPath(); cx.moveTo(rh[0], rh[1]); cx.lineTo(bb[0], bb[1]); cx.lineTo(seat[0], seat[1]); cx.lineTo(rh[0], rh[1]); cx.moveTo(bb[0], bb[1]); cx.lineTo(bar[0], bar[1]); cx.lineTo(fh[0], fh[1]); cx.moveTo(seat[0], seat[1]); cx.lineTo(bar[0], bar[1]); cx.stroke();
      // rider: legs pedal around the crank, body leans to the handlebar
      const O = o.o, hip = P(-.16, .7), sholder = P(.08, 1.18), head = P(.14, 1.38);
      for (const sgn of [0, Math.PI]) { const th = o.ph * .8 + sgn, ped = P(-.02 + Math.cos(th) * .12, .2 + Math.sin(th) * .12), knee = [(hip[0] + ped[0]) / 2 + S * .12 * d * (ax ? 1 : -1), (hip[1] + ped[1]) / 2 - S * .1];
        cx.strokeStyle = T(O.pants, sgn ? .85 : 1); cx.lineWidth = Math.max(1.4, S * .08); cx.beginPath(); cx.moveTo(hip[0], hip[1]); cx.lineTo(knee[0], knee[1]); cx.lineTo(ped[0], ped[1]); cx.stroke(); }
      cx.strokeStyle = T(snow ? O.coat : O.top, 1); cx.lineWidth = Math.max(2, S * .22); cx.beginPath(); cx.moveTo(hip[0], hip[1]); cx.lineTo(sholder[0], sholder[1]); cx.stroke();
      cx.strokeStyle = T(snow ? O.coat : O.top, .85); cx.lineWidth = Math.max(1, S * .07); cx.beginPath(); cx.moveTo(sholder[0], sholder[1]); cx.lineTo(bar[0], bar[1]); cx.stroke();
      if (snow) { cx.fillStyle = rgb(O.scarf); cx.fillRect(sholder[0] - S * .1, sholder[1] - S * .02, S * .2, S * .07); }
      cx.fillStyle = T(O.skin, 1); cx.beginPath(); cx.arc(head[0], head[1], S * .12, 0, 7); cx.fill();
      cx.fillStyle = T(o.col, 1.05); cx.beginPath(); cx.arc(head[0], head[1] - S * .03, S * .14, Math.PI, 0); cx.fill(); cx.lineCap = "butt";
      if (N > .3) { const lp = P(.42, .5); cx.fillStyle = "#fffbe6"; cx.shadowColor = "#fff2c0"; cx.shadowBlur = 8; cx.beginPath(); cx.arc(lp[0], lp[1], Math.max(1, S * .05), 0, 7); cx.fill(); cx.shadowBlur = 0; }
    }
    /* a person in screen space; opts: coat, p, walk, hat (chef|hard|beanie|mitre|cap), hatC, vest, apron, arms: [leftAngle, rightAngle], scarf, beard, skin */
    function person(fx, fy, o) {
      if (!o.skin) o = Object.assign({}, o, { skin: SKINS[Math.abs(Math.floor((o.p || 0) * 7.3 + fx * .01)) % SKINS.length] });
      const old = o.age === "old", kid = o.kid ? .64 : o.age === "teen" ? .9 : 1, hgt = S * 1.05 * kid * (o.h || 1) * (old ? .95 : 1), ph = t * (o.run ? 11 : old ? 4.6 : o.kid ? 9 : 7) + (o.p || 0), walk = o.walk || o.run, sw = walk ? Math.sin(ph) : 0;
      const bob = walk ? Math.abs(Math.cos(ph)) * S * (o.run ? .07 : old ? .015 : .035) : 0, by = fy - bob - (walk ? 0 : Math.max(0, Math.sin(t * 1.7 + (o.p || 0))) * S * .012), lw = Math.max(1, S * .085 * kid);
      const det = S > 17 && Q < 2, run = !!o.run, hs = (sw * (run ? .2 : .1) + wind * .05) * (walk ? 1 : .5); // close-up details + hair / clothes swing
      cx.fillStyle = "rgba(0,0,0,.2)"; cx.beginPath(); cx.ellipse(fx, fy, S * .22 * kid, S * .1 * kid, 0, 0, 7); cx.fill();
      const hipY = by - hgt * .44, legL = hgt * .22, wint = snow || o.winter;
      const coat = o.coat, legC = TP(o.pants || o.legs || [40, 40, 60], 1), shoes = TP(o.shoes || [30, 28, 30], 1);
      cx.lineCap = "round"; cx.lineJoin = "round";
      // legs with knees
      const feet = []; for (const sd of [-1, 1]) { const pp = ph + (sd > 0 ? Math.PI : 0), a = walk ? Math.sin(pp) * (o.run ? .7 : old ? .24 : .42) : 0, bend = walk ? Math.max(0, Math.cos(pp)) * (o.run ? 1.1 : old ? .3 : .55) : 0;
        const hx = fx + sd * S * .05 * kid, kx = hx + Math.sin(a) * legL, ky = hipY + Math.cos(a) * legL, b2 = a - bend, fx2 = kx + Math.sin(b2) * legL, fy2 = ky + Math.cos(b2) * legL;
        cx.strokeStyle = o.skirt && !wint ? TP(o.skin || [236, 196, 160], .95) : legC; cx.lineWidth = lw; cx.beginPath(); cx.moveTo(hx, hipY); cx.lineTo(kx, ky); cx.lineTo(fx2, Math.min(fy2, fy)); cx.stroke(); feet.push([fx2, Math.min(fy2, fy)]); }
      for (const f of feet) { cx.fillStyle = shoes; cx.beginPath(); cx.ellipse(f[0] + S * .03, f[1], S * .065 * kid, S * .035 * kid, 0, 0, 7); cx.fill(); if (wint) { cx.fillRect(f[0] - S * .03 * kid, f[1] - S * .1 * kid, S * .065 * kid, S * .1 * kid); cx.fillStyle = "rgba(255,255,255,.75)"; cx.fillRect(f[0] - S * .035 * kid, f[1] - S * .11 * kid, S * .075 * kid, S * .025 * kid); } }
      const bw = S * .3 * kid * (o.build || 1), bx = fx - bw / 2 + sw * S * .008, bt = by - hgt * .85, longC = o.robe || (o.long && wint), bh = hgt * (o.robe ? .85 : longC ? .64 : .46);
      if (o.acc === "backpack") { cx.fillStyle = TP(o.hatC || [80, 80, 100], .8); cx.beginPath(); if (cx.roundRect) cx.roundRect(bx + bw * .55, bt + S * .06, bw * .62, hgt * .32, S * .06); else cx.rect(bx + bw * .55, bt + S * .06, bw * .62, hgt * .32); cx.fill(); }
      if (o.skirt && !o.robe) { cx.fillStyle = TP(o.pants || [60, 60, 90], 1); cx.beginPath(); cx.moveTo(bx + bw * .1, hipY - S * .05); cx.lineTo(bx + bw * .9, hipY - S * .05); cx.lineTo(bx + bw * 1.1 + hs * S * .25, hipY + legL * .85); cx.lineTo(bx - bw * .1 + hs * S * .25, hipY + legL * .85); cx.closePath(); cx.fill(); }
      if (o.cape) { cx.fillStyle = TP(o.cape, .85); cx.beginPath(); cx.moveTo(bx + bw * .1, bt + S * .03); cx.lineTo(bx + bw * .9, bt + S * .03); cx.lineTo(bx + bw * 1.25 + Math.sin(ph) * S * .04, hipY + legL * 1.3); cx.lineTo(bx - bw * .25 + Math.sin(ph + 1) * S * .04, hipY + legL * 1.3); cx.closePath(); cx.fill(); }
      const body = wint || o.robe || o.apron || o.vest ? coat : (o.top || coat);
      cx.fillStyle = TP(body, 1); cx.beginPath(); if (cx.roundRect) cx.roundRect(bx, bt, bw, bh, S * .1 * kid); else cx.rect(bx, bt, bw, bh); cx.fill();
      if (det && longC && !o.robe) { const y0 = bt + bh * .55, y1 = bt + bh + S * .02, k = hs * S * .35; cx.fillStyle = TP(body, .93); cx.beginPath(); cx.moveTo(bx, y0); cx.lineTo(bx + bw, y0); cx.lineTo(bx + bw + S * .025 + k, y1); cx.lineTo(bx - S * .025 + k, y1); cx.closePath(); cx.fill();
        cx.strokeStyle = "rgba(0,0,0,.2)"; cx.lineWidth = .7; cx.beginPath(); cx.moveTo(fx + sw * S * .008, y0); cx.lineTo(fx + k * .6, y1); cx.stroke(); }
      cx.fillStyle = "rgba(0,0,20,.14)"; cx.fillRect(bx + bw * .62, bt + S * .04, bw * .38 - S * .02, bh - S * .06); // shading on the far side
      if (longC) { cx.fillStyle = "rgba(0,0,0,.18)"; cx.fillRect(fx - .5, bt + bh * .25, 1, bh * .7); for (let q = 0; q < 3; q++) { cx.fillStyle = "rgba(255,255,255,.55)"; cx.beginPath(); cx.arc(fx + S * .035, bt + bh * (.3 + q * .18), Math.max(.8, S * .02), 0, 7); cx.fill(); } }
      if (!longC && !o.tie && !o.apron && !o.vest && S > 14) { cx.fillStyle = "rgba(0,0,0,.22)"; cx.fillRect(fx - .4, bt + bh * .12, .8, bh * .84); cx.fillRect(bx + bw * .14, bt + bh * .62, bw * .22, Math.max(.8, bh * .05)); cx.fillRect(bx + bw * .64, bt + bh * .62, bw * .22, Math.max(.8, bh * .05)); cx.fillStyle = "rgba(255,255,255,.18)"; cx.fillRect(bx + bw * .08, bt + bh * .02, bw * .2, bh * .9); }
      if (wint && !o.robe && S > 14) { cx.fillStyle = "rgba(255,255,255,.55)"; cx.fillRect(bx, bt + bh - Math.max(1, S * .03), bw, Math.max(1, S * .03)); }
      if (o.tie) { cx.fillStyle = "#fafafa"; cx.beginPath(); cx.moveTo(fx - bw * .16, bt); cx.lineTo(fx + bw * .16, bt); cx.lineTo(fx, bt + bh * .35); cx.fill(); cx.fillStyle = TP(o.tie, 1); cx.fillRect(fx - S * .015, bt + bh * .05, S * .03, bh * .4); }
      if (o.vest) { cx.fillStyle = TP([255, 130, 30], 1.05); cx.fillRect(bx + bw * .1, bt + bh * .1, bw * .8, bh * .6); cx.fillStyle = "rgba(255,255,255,.9)"; cx.fillRect(bx + bw * .1, bt + bh * .4, bw * .8, bh * .08); }
      if (o.apron) { cx.fillStyle = TP(o.apron, 1.05); cx.fillRect(bx + bw * .15, bt + bh * .3, bw * .7, bh * .75); }
      // arms with elbows; walking arms swing opposite to the legs
      cx.strokeStyle = TP(body, .86); cx.lineWidth = Math.max(1, S * .075 * kid);
      const sh = [[bx + S * .03 * kid, bt + S * .07 * kid], [bx + bw - S * .03 * kid, bt + S * .07 * kid]], hands = [], elb = [], L1 = hgt * .19, L2 = hgt * .18;
      for (let i = 0; i < 2; i++) { let hx, hy, ex, ey;
        if (o.arms) { const a = o.arms[i], m = i ? -1 : 1; ex = sh[i][0] + Math.sin(a) * L1 * m; ey = sh[i][1] + Math.cos(a) * L1; const a2 = a + .25; hx = ex + Math.sin(a2) * L2 * m; hy = ey + Math.cos(a2) * L2; }
        else if (o.phone && i === 0) { ex = sh[0][0] - S * .08; ey = sh[0][1] + L1 * .7; hx = fx - S * .06; hy = bt - hgt * .06; }
        else { const a = (walk ? sw * (i ? 1 : -1) * (o.run ? .9 : old ? .22 : .5) : .1) + (o.carry && i === 1 ? .6 : 0), m = i ? 1 : -1; ex = sh[i][0] + Math.sin(a) * L1 + m * S * .02; ey = sh[i][1] + Math.cos(a) * L1; const a2 = a + (o.run ? 1.3 : walk ? .3 : .15); hx = ex + Math.sin(a2) * L2; hy = ey + Math.cos(a2) * L2; }
        if (det) { const w0 = cx.lineWidth; cx.lineWidth = w0 * 1.18; cx.beginPath(); cx.moveTo(sh[i][0], sh[i][1]); cx.lineTo(ex, ey); cx.stroke(); cx.lineWidth = w0 * .88; cx.beginPath(); cx.moveTo(ex, ey); cx.lineTo(hx, hy); cx.stroke(); cx.lineWidth = w0; cx.fillStyle = TP(body, .8); cx.beginPath(); cx.arc(ex, ey, w0 * .5, 0, 7); cx.fill(); }
        else { cx.beginPath(); cx.moveTo(sh[i][0], sh[i][1]); cx.lineTo(ex, ey); cx.lineTo(hx, hy); cx.stroke(); } hands.push([hx, hy]); elb.push([ex, ey]); }
      hands.forEach((h, i) => { const hcol = TP(wint ? (o.hatC || [80, 60, 60]) : (o.skin || [236, 196, 160]), 1), r = Math.max(.9, S * .04 * kid); cx.fillStyle = hcol; cx.beginPath(); cx.arc(h[0], h[1], r, 0, 7); cx.fill();
        if (det) { const e = elb[i], a0 = Math.atan2(h[1] - e[1], h[0] - e[0]), curl = (walk ? .3 + .3 * Math.sin(ph + i * 3) : .15) * (i ? -1 : 1); cx.strokeStyle = hcol; cx.lineCap = "round"; cx.lineWidth = Math.max(.6, r * .5); cx.beginPath();
          if (wint) { cx.moveTo(h[0], h[1]); cx.lineTo(h[0] + Math.cos(a0 + curl * .5) * r * 1.3, h[1] + Math.sin(a0 + curl * .5) * r * 1.3); }
          else for (let k = -1; k <= 1; k++) { const a = a0 + k * .32 + curl, fl = r * (1.55 - Math.abs(k) * .25); cx.moveTo(h[0] + Math.cos(a0) * r * .4, h[1] + Math.sin(a0) * r * .4); cx.lineTo(h[0] + Math.cos(a) * fl, h[1] + Math.sin(a) * fl); }
          const ta = a0 + (i ? -1.3 : 1.3); cx.moveTo(h[0], h[1]); cx.lineTo(h[0] + Math.cos(ta) * r * 1.15, h[1] + Math.sin(ta) * r * 1.15); cx.stroke(); } });
      cx.lineCap = "butt"; cx.lineJoin = "miter";
      if (o.acc === "bag") { const h = hands[1]; cx.fillStyle = TP(o.hatC || [150, 60, 60], .9); cx.fillRect(h[0] - S * .06, h[1], S * .13, S * .1); }
      if (o.acc === "shop") { const h = hands[1]; cx.fillStyle = "#d9b98a"; cx.fillRect(h[0] - S * .07, h[1], S * .14, S * .16); if (wint) { cx.fillStyle = "#2f8f5b"; cx.fillRect(h[0] - S * .03, h[1] - S * .06, S * .06, S * .07); } }
      if (o.coffee) { const h = hands[1]; cx.fillStyle = "#fff"; cx.fillRect(h[0] - S * .03, h[1] - S * .1, S * .06, S * .09); cx.fillStyle = "#8a5a3a"; cx.fillRect(h[0] - S * .03, h[1] - S * .06, S * .06, S * .025); }
      if (o.phone) { const h = hands[0]; cx.fillStyle = "#222"; cx.fillRect(h[0] - S * .02, h[1] - S * .06, S * .04, S * .08); }
      const hx = fx + (old ? S * .025 : 0), hy = by - hgt * .95 + (old ? S * .03 : 0), hr = S * .12 * (o.kid ? .85 : 1), hair = TP(o.hair || [60, 40, 36], 1), style = o.style || "short";
      if (o.cane) { const h = hands[1]; cx.strokeStyle = "#5a3a24"; cx.lineWidth = Math.max(1, S * .03); cx.beginPath(); cx.moveTo(h[0] - S * .04, h[1] - S * .02); cx.lineTo(h[0], h[1]); cx.lineTo(h[0] + (walk ? Math.sin(ph) * S * .06 : 0), fy); cx.stroke(); }
      if (style === "afro") { cx.fillStyle = hair; cx.beginPath(); cx.arc(hx, hy - hr * .25, hr * 1.42, 0, 7); cx.fill(); }
      if (style === "bob") { cx.fillStyle = hair; cx.beginPath(); cx.ellipse(hx, hy + hr * .05, hr * 1.18, hr * 1.12, 0, 0, 7); cx.fill(); }
      if (style === "braids") { cx.strokeStyle = hair; cx.lineWidth = Math.max(1, hr * .3); cx.beginPath(); for (const e of [-.8, -.3, .3, .8]) { cx.moveTo(hx + e * hr, hy); cx.lineTo(hx + e * hr * 1.15 + Math.sin(ph + e) * hr * (walk ? .22 : .08) + hs * hr * 1.2, hy + hr * 1.9); } cx.stroke(); if (det) { cx.fillStyle = TP(o.hatC || [230, 60, 60], 1); for (const e of [-.8, .8]) { cx.beginPath(); cx.arc(hx + e * hr * 1.15 + Math.sin(ph + e) * hr * (walk ? .22 : .08) + hs * hr * 1.2, hy + hr * 1.9, hr * .16, 0, 7); cx.fill(); } } }
      if (style === "long" || style === "pony") { cx.fillStyle = hair; cx.beginPath(); if (style === "long") { cx.ellipse(hx + hs * hr * .5, hy + hr * .5, hr * 1.05, hr * 1.45, -hs * .5, 0, 7); if (det) { cx.fill(); cx.beginPath(); cx.ellipse(hx + hs * hr * 1.4, hy + hr * 1.55, hr * .8, hr * .45, -hs, 0, 7); } }
        else { const pa = .5 + (walk ? Math.sin(ph - .9) * (run ? .55 : .3) : Math.sin(t * 1.4 + (o.p || 0)) * .08) + wind * .12, ax = hx + hr * .8, ay = hy - hr * .35, L = hr * .75; cx.ellipse(ax + Math.sin(pa) * L, ay + Math.cos(pa) * L, hr * .33, hr * .78, -pa, 0, 7); if (det) { cx.fill(); cx.fillStyle = TP(o.hatC || [236, 72, 153], 1); cx.beginPath(); cx.arc(ax + Math.sin(pa) * hr * .12, ay + Math.cos(pa) * hr * .12, hr * .17, 0, 7); } } cx.fill(); }
      if (det) { cx.fillStyle = TP(o.skin || [236, 196, 160], .88); cx.fillRect(hx - hr * .3, hy + hr * .55, hr * .6, Math.max(1, bt - hy - hr * .45)); }
      if (o.scarf) { cx.fillStyle = rgb(o.scarf); cx.fillRect(bx - S * .01, bt - S * .02, bw + S * .02, bh * .14 + S * .03); if (det) { const tx = bx + bw * .2, fl = (hs * .35 + wind * .05 + (run ? .07 : 0)) * S + Math.sin(t * 6 + (o.p || 0)) * S * .012, L = bh * .45; cx.beginPath(); cx.moveTo(tx, bt); cx.lineTo(tx + S * .065, bt); cx.quadraticCurveTo(tx + S * .065 + fl * .3, bt + L * .5, tx + S * .065 + fl, bt + L); cx.lineTo(tx + fl, bt + L + S * .015); cx.quadraticCurveTo(tx + fl * .3, bt + L * .5, tx, bt); cx.fill(); cx.fillStyle = "rgba(255,255,255,.35)"; cx.fillRect(tx + fl * .9, bt + L - S * .01, S * .065, S * .02); }
        else cx.fillRect(bx + bw * .2, bt, S * .06, bh * .4 + Math.sin(ph) * S * .02); }
      cx.fillStyle = TP(o.skin || [236, 196, 160], 1); cx.beginPath(); cx.arc(hx, hy, hr, 0, 7); cx.fill();
      cx.fillStyle = "rgba(255,120,120,.25)"; cx.beginPath(); cx.arc(hx - hr * .45, hy + hr * .3, hr * .22, 0, 7); cx.fill();
      if (S > 15) { cx.fillStyle = "#2a2026"; cx.beginPath(); cx.arc(hx - hr * .55, hy + hr * .02, Math.max(.7, hr * .1), 0, 7); cx.arc(hx - hr * .05, hy + hr * .02, Math.max(.7, hr * .1), 0, 7); cx.fill(); }
      if (S > 22) { cx.strokeStyle = "rgba(150,40,60,.7)"; cx.lineWidth = Math.max(.6, hr * .1); cx.beginPath(); cx.arc(hx - hr * .3, hy + hr * .38, hr * .2, .2, Math.PI - .2); cx.stroke(); cx.fillStyle = "rgba(0,0,0,.12)"; cx.beginPath(); cx.arc(hx - hr * .3, hy + hr * .2, Math.max(.4, hr * .07), 0, 7); cx.fill(); }
      if (o.glasses) { cx.strokeStyle = "#1e1e28"; cx.lineWidth = Math.max(.8, hr * .12); cx.beginPath(); cx.arc(hx - hr * .55, hy + hr * .02, hr * .28, 0, 7); cx.moveTo(hx + hr * .23, hy + hr * .02); cx.arc(hx - hr * .05, hy + hr * .02, hr * .28, 0, 7); cx.moveTo(hx - hr * .27, hy); cx.lineTo(hx - hr * .33, hy); cx.stroke(); }
      if (o.beard) { cx.fillStyle = "#f4f4f4"; cx.beginPath(); cx.ellipse(hx, hy + S * .1, S * .12, S * .12, 0, 0, Math.PI); cx.fill(); }
      const hc = o.hatC ? TP(o.hatC, 1) : TP([60, 40, 36], 1);
      if (o.hat === "chef") { cx.fillStyle = "#fafafa"; cx.fillRect(hx - S * .1, hy - S * .38, S * .2, S * .26); cx.beginPath(); cx.arc(hx, hy - S * .38, S * .13, 0, 7); cx.fill(); }
      else if (o.hat === "hard") { cx.fillStyle = "#ffcc1a"; cx.beginPath(); cx.arc(hx, hy - S * .03, S * .14, Math.PI, 0); cx.fill(); cx.fillRect(hx - S * .17, hy - S * .04, S * .34, S * .04); }
      else if (o.hat === "mitre") { cx.fillStyle = "#c81e2a"; cx.beginPath(); cx.moveTo(hx - S * .13, hy - S * .06); cx.lineTo(hx, hy - S * .48); cx.lineTo(hx + S * .13, hy - S * .06); cx.fill(); cx.fillStyle = "#ffd84d"; cx.fillRect(hx - S * .02, hy - S * .4, S * .04, S * .32); }
      else if (o.hat === "beanie") { cx.fillStyle = hc; cx.beginPath(); cx.arc(hx, hy - hr * .15, hr * 1.08, Math.PI, 0); cx.fill(); cx.fillStyle = "rgba(255,255,255,.35)"; cx.fillRect(hx - hr * 1.08, hy - hr * .25, hr * 2.16, hr * .22); cx.fillStyle = hc; cx.beginPath(); cx.arc(hx, hy - hr * 1.3, hr * .38, 0, 7); cx.fill(); }
      else if (o.hat === "earmuff") { cx.fillStyle = hair; cx.beginPath(); cx.arc(hx, hy - hr * .1, hr * 1.02, Math.PI, 0); cx.fill(); cx.strokeStyle = hc; cx.lineWidth = Math.max(1, hr * .2); cx.beginPath(); cx.arc(hx, hy, hr * 1.05, Math.PI * 1.1, Math.PI * 1.9); cx.stroke(); cx.fillStyle = hc; for (const e of [-1, 1]) { cx.beginPath(); cx.arc(hx + e * hr, hy + hr * .1, hr * .38, 0, 7); cx.fill(); } }
      else if (o.hat === "crown") { cx.fillStyle = "#f5c542"; cx.beginPath(); cx.moveTo(hx - hr, hy - hr * .5); cx.lineTo(hx - hr, hy - hr * 1.35); cx.lineTo(hx - hr * .5, hy - hr * .95); cx.lineTo(hx, hy - hr * 1.6); cx.lineTo(hx + hr * .5, hy - hr * .95); cx.lineTo(hx + hr, hy - hr * 1.35); cx.lineTo(hx + hr, hy - hr * .5); cx.closePath(); cx.fill(); cx.fillStyle = "#e11d48"; cx.beginPath(); cx.arc(hx, hy - hr * .8, hr * .16, 0, 7); cx.fill(); }
      else if (o.hat === "santa") { cx.fillStyle = "#dc2626"; cx.beginPath(); cx.moveTo(hx - hr * 1.05, hy - hr * .3); cx.quadraticCurveTo(hx, hy - hr * 2.2, hx + hr * 1.5, hy - hr * 1.2); cx.lineTo(hx + hr * 1.05, hy - hr * .3); cx.closePath(); cx.fill(); cx.fillStyle = "#fff"; cx.fillRect(hx - hr * 1.1, hy - hr * .45, hr * 2.2, hr * .32); cx.beginPath(); cx.arc(hx + hr * 1.5, hy - hr * 1.2, hr * .3, 0, 7); cx.fill(); }
      else if (o.hat === "headphones") { cx.fillStyle = hair; cx.beginPath(); cx.arc(hx, hy - hr * .12, hr * 1.04, Math.PI * .95, Math.PI * 2.05); cx.fill(); cx.strokeStyle = "#1e1e28"; cx.lineWidth = Math.max(1, hr * .22); cx.beginPath(); cx.arc(hx, hy, hr * 1.12, Math.PI * 1.05, Math.PI * 1.95); cx.stroke(); cx.fillStyle = hc; for (const e of [-1, 1]) { cx.beginPath(); cx.ellipse(hx + e * hr * 1.05, hy + hr * .1, hr * .3, hr * .42, 0, 0, 7); cx.fill(); } }
      else if (o.hat === "cap") { cx.fillStyle = hc; cx.beginPath(); cx.arc(hx, hy - S * .03, S * .13, Math.PI, 0); cx.fill(); cx.fillRect(hx, hy - S * .05, S * .2, S * .04); }
      else if (style === "bald") { cx.fillStyle = hair; for (const e of [-1, 1]) { cx.beginPath(); cx.ellipse(hx + e * hr * .88, hy - hr * .05, hr * .28, hr * .42, 0, 0, 7); cx.fill(); } cx.fillStyle = "rgba(255,255,255,.18)"; cx.beginPath(); cx.arc(hx - hr * .3, hy - hr * .55, hr * .3, 0, 7); cx.fill(); }
      else if (style === "afro") { cx.fillStyle = hair; cx.beginPath(); cx.arc(hx, hy - hr * .6, hr * 1.05, Math.PI * .9, Math.PI * 2.1); cx.fill(); }
      else { cx.fillStyle = hair; cx.beginPath(); cx.arc(hx, hy - hr * .12, hr * 1.04, Math.PI * .95, Math.PI * 2.05); cx.fill();
        if (style === "bun") { cx.beginPath(); cx.arc(hx + hr * .2, hy - hr * 1.15, hr * .45, 0, 7); cx.fill(); }
        if (style === "curly") for (let q = 0; q < 5; q++) { cx.beginPath(); cx.arc(hx + (q - 2) * hr * .45, hy - hr * .8 + Math.abs(q - 2) * hr * .2, hr * .38, 0, 7); cx.fill(); } }
      if (det && style !== "bald" && hr > 4.5 && hairBudget > 0 && !(o.hat && o.hat !== "headphones" && LEN0[style] < 1)) { // strand hair: count grows with size on screen (max 1500), every strand sways on its own
        hairN++; const n = Math.round(Math.min(hairPer, hr * hr * 4, hairBudget)), H = strands(style + "|" + Math.round((o.p || 0) * 100) + "|" + (o.hair || []).join(","), style, n); hairBudget -= n;
        const base = o.hair || [60, 40, 36], cols = [TP(base, 1), TP(mixC(base, [255, 236, 200], .3), 1.1), TP(base, .7)], hatTop = !!o.hat && o.hat !== "headphones";
        const LEN = LEN0[style] || .4, curly = style === "curly" || style === "afro", gx = (hs * 1.6 + wind * .45), lag = walk ? (run ? 1.6 : 1) : .35;
        const hyc = hy - hr * .12, longS = LEN > 1, fr = style === "bob" || style === "long" || style === "pony", sc = style === "afro" ? 1.22 : 1;
        cx.lineCap = "round"; cx.lineWidth = Math.max(.3, hr * .032); cx.globalAlpha = .9;
        const WS = [], WC = [], WP = []; for (let q = 0; q < 4; q++) { const st = .55 + q * .3, A = t * (1.6 + st) + (walk ? ph * .5 : 0); WS.push(Math.sin(A)); WC.push(Math.cos(A)); WP.push(Math.sin(ph - st * 1.4)); }
        for (let c = 0; c < 3; c++) { cx.strokeStyle = cols[c]; cx.beginPath();
          for (let i = 0; i < n; i++) { if (H.tone[i] !== c) continue; const ca = H.cs[i], sa = H.sn[i]; if (hatTop && (sa < -.4 || Math.abs(ca) < .45)) continue;
            const k = H.len[i], st = H.stf[i], q = H.sq[i], wob = (WS[q] * H.pc[i] + WC[q] * H.ps[i]) * .1 * lag + WP[q] * hs * 1.3; // no trig per strand: 4 stiffness groups
            // root near the crown parting, strand combed over the scalp to the hair edge
            const rr = .3 + .35 * H.crl[i], rx = hx + ca * hr * rr, ry = hyc + sa * hr * (rr + .15), ex = hx + ca * hr * 1.0 * sc, ey = hyc + sa * hr * .98 * sc;
            if (fr && Math.abs(ca) < .5 && H.crl[i] < .35) { // fringe: from the crown forward over the forehead
              const fx = hx + ca * hr * 1.15 + (gx + wob) * hr * .25, fy = hyc - hr * (.02 - .08 * k);
              cx.moveTo(rx, ry); cx.quadraticCurveTo(hx + ca * hr * .9, hyc - hr * .75, fx, fy); continue; }
            if (longS && Math.abs(ca) > .45) { // long hair: over the scalp, then falls down the side and moves with the body
              const L = hr * LEN * (.75 + .3 * k), sw = (gx + wob) * L / st * .5, tx = ex + ca * hr * .18 + sw, ty = ey + L;
              if (hatTop) cx.moveTo(ex, ey); else { cx.moveTo(rx, ry); cx.quadraticCurveTo(hx + ca * hr * .85 * sc, hyc + sa * hr * 1.08, ex, ey); } cx.quadraticCurveTo(ex + ca * hr * .12 + sw * .3, ey + L * .5, tx, ty); continue; }
            const L = hr * LEN * k, sw = (gx + wob) * L / st * .8, cu = curly ? (H.crl[i] - .5) * hr * .6 : 0;
            const tx = ex + ca * L * .5 + sw, ty = ey + sa * L * .3 + L * .35;
            cx.moveTo(rx, ry); cx.quadraticCurveTo(hx + ca * hr * .8 * sc + cu, hyc + sa * hr * 1.06 * sc - Math.abs(cu) * .4, tx, ty); }
          cx.stroke(); }
        cx.globalAlpha = 1;
        cx.lineCap = "butt"; }
      return hands;
    }
    function drawWalker(it) {
      if (!it.w) { const f = pr(it.x, it.y, 0), h = Math.floor(hash(Math.round(it.c[0] + it.c[1] * 3)) * 7); person(f[0], f[1], { coat: it.c, top: it.c, walk: true, p: it.x * 3 + it.y, hair: [[46, 32, 28], [170, 110, 60], [92, 58, 36], [30, 30, 36], [226, 190, 120], [150, 60, 40], [46, 32, 28]][h], style: ["long", "short", "bun", "curly", "pony", "short", "long"][h], hat: snow && h % 2 ? "beanie" : null, hatC: [244, 114, 182], scarf: snow ? [250, 200, 60] : null, long: true, acc: h === 3 ? "backpack" : null }); return; }
      const w = it.w, O = w.o, f = pr(it.x, it.y, 0), wint = snow, jog = w.act === "jog";
      const opts = { coat: O.coat, top: jog ? [255, 110, 90] : O.top, pants: jog ? [40, 40, 46] : O.pants, shoes: jog ? [240, 240, 240] : O.shoes, hair: O.hair, style: O.style, skin: O.skin, skirt: O.skirt && !jog, long: O.long, p: w.p, walk: !jog, run: jog,
        hat: wint ? (jog ? "beanie" : O.hat) : (O.cap ? "cap" : null), hatC: O.hatC, scarf: wint && !jog ? O.scarf : null, acc: jog || O.cane ? null : O.acc, phone: w.act === "phone", coffee: w.act === "coffee", age: O.age, h: O.h, build: O.build, glasses: O.glasses && !jog, cane: O.cane && !jog };
      const hands = person(f[0], f[1], opts);
      if (it.dog) { const dp = pr(it.dog[0], it.dog[1], 0), wag = Math.sin(t * 14) * S * .05, step = Math.sin(t * 12) * S * .03, c = w.dogC;
        cx.strokeStyle = "rgba(40,30,30,.8)"; cx.lineWidth = .8; cx.beginPath(); cx.moveTo(hands[1][0], hands[1][1]); cx.quadraticCurveTo((hands[1][0] + dp[0]) / 2, Math.max(hands[1][1], dp[1]) + S * .1, dp[0] + S * .14, dp[1] - S * .26); cx.stroke();
        cx.strokeStyle = T(c, .8); cx.lineWidth = Math.max(1, S * .05); cx.beginPath(); for (const lx of [-.14, .12]) { cx.moveTo(dp[0] + lx * S, dp[1] - S * .14); cx.lineTo(dp[0] + lx * S + step, dp[1]); cx.moveTo(dp[0] + (lx + .05) * S, dp[1] - S * .14); cx.lineTo(dp[0] + (lx + .05) * S - step, dp[1]); } cx.stroke();
        cx.fillStyle = T(c, 1); cx.beginPath(); cx.ellipse(dp[0], dp[1] - S * .2, S * .2, S * .09, 0, 0, 7); cx.fill(); cx.beginPath(); cx.arc(dp[0] + S * .2, dp[1] - S * .3, S * .08, 0, 7); cx.fill();
        cx.fillStyle = T(c, .7); cx.beginPath(); cx.ellipse(dp[0] + S * .23, dp[1] - S * .36, S * .03, S * .06, .4, 0, 7); cx.fill();
        cx.strokeStyle = T(c, 1); cx.beginPath(); cx.moveTo(dp[0] - S * .2, dp[1] - S * .22); cx.lineTo(dp[0] - S * .3, dp[1] - S * .32 + wag); cx.stroke();
        if (wint) { cx.fillStyle = "#c81e2a"; cx.fillRect(dp[0] - S * .1, dp[1] - S * .28, S * .18, S * .07); } }
      if (it.pram) { const pp = pr(it.pram[0], it.pram[1], 0), c = T(w.pramC, 1), u = S;
        cx.strokeStyle = "rgba(40,40,46,.9)"; cx.lineWidth = Math.max(1, u * .03); cx.beginPath(); cx.moveTo(hands[1][0], hands[1][1]); cx.lineTo(pp[0], pp[1] - u * .42); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(pp[0], pp[1] - u * .42); cx.stroke();
        cx.fillStyle = "#26262c"; for (const e of [-.16, .16]) { cx.beginPath(); cx.arc(pp[0] + e * u, pp[1] - u * .06, u * .07, 0, 7); cx.fill(); }
        cx.fillStyle = c; cx.beginPath(); cx.ellipse(pp[0], pp[1] - u * .25, u * .24, u * .13, 0, 0, Math.PI); cx.fill(); cx.beginPath(); cx.arc(pp[0] + u * .08, pp[1] - u * .26, u * .17, Math.PI, Math.PI * 1.75); cx.lineTo(pp[0] + u * .08, pp[1] - u * .26); cx.fill();
        cx.fillStyle = T(O.skin, 1); cx.beginPath(); cx.arc(pp[0] - u * .1, pp[1] - u * .3, u * .055, 0, 7); cx.fill(); }
      if (it.kid) { const kp = pr(it.kid[0], it.kid[1], 0), K = w.kidO, kh = person(kp[0], kp[1], { kid: true, glasses: K.glasses && 0, coat: K.coat, top: K.top, pants: K.pants, shoes: K.shoes, hair: K.hair, style: K.style, skin: O.skin, p: w.p + 1.7, walk: true, hat: wint ? "beanie" : null, hatC: K.hatC, scarf: wint ? K.scarf : null });
        cx.strokeStyle = T(wint ? O.hatC : O.skin, .9); cx.lineWidth = Math.max(1, S * .04); cx.beginPath(); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(kh[1][0], kh[1][1]); cx.stroke(); }
    }
    function drawJob(j) {
      const f = pr(j.x, j.y, 0);
      if (j.k === "cook" || j.k === "barista") { // street stall: chef behind a counter, pan flipping, flame and steam
        const cook = j.k === "cook";
        person(pr(j.x, j.y - .35, 0)[0], pr(j.x, j.y - .35, 0)[1], { coat: [250, 250, 250], hat: cook ? "chef" : "cap", hatC: [40, 120, 110], apron: cook ? [220, 220, 220] : [60, 40, 30], arms: [1.2 + Math.sin(t * 4.4) * .3, .5], p: 0 });
        boxF(j.x - .6, j.y - .1, j.x + .6, j.y + .3, 0, .7, cook ? [120, 70, 50] : [60, 110, 110], 1.08, .95, .72, snow ? SNOW : null);
        const canopyC = cook ? [220, 60, 60] : [244, 238, 226]; for (let i = 0; i < 4; i++) { poly([pr(j.x - .7 + i * .35, j.y - .5, 1.5), pr(j.x - .35 + i * .35, j.y - .5, 1.5), pr(j.x - .35 + i * .35, j.y + .45, 1.3), pr(j.x - .7 + i * .35, j.y + .45, 1.3)], T(i % 2 ? canopyC : [250, 246, 236], 1)); }
        const pan = pr(j.x + .25, j.y + .1, .72);
        if (cook) { cx.fillStyle = `rgba(255,${120 + Math.random() * 60 | 0},40,.9)`; cx.beginPath(); cx.ellipse(pan[0], pan[1] + 2, S * .2, S * .06 + Math.random() * 2, 0, 0, 7); cx.fill();
          cx.fillStyle = "#2a2a30"; cx.beginPath(); cx.ellipse(pan[0], pan[1], S * .22, S * .09, 0, 0, 7); cx.fill();
          const k = (t * 1.1) % 1, up = Math.sin(k * Math.PI) * S * .55; cx.fillStyle = "#f2c46d"; cx.beginPath(); cx.ellipse(pan[0], pan[1] - up - 1, S * .15, Math.max(.5, Math.abs(Math.cos(k * Math.PI * 2)) * S * .06), 0, 0, 7); cx.fill(); }
        else { cx.fillStyle = "#fff"; cx.fillRect(pan[0] - S * .08, pan[1] - S * .18, S * .16, S * .18); cx.fillStyle = "#7a4a2a"; cx.fillRect(pan[0] - S * .08, pan[1] - S * .18, S * .16, S * .05); }
        for (let k = 0; k < 3; k++) { const ph = (t * .5 + k / 3) % 1; cx.fillStyle = `rgba(255,255,255,${.45 * (1 - ph)})`; cx.beginPath(); cx.arc(pan[0] + Math.sin(ph * 6 + k) * 3, pan[1] - S * .3 - ph * S * 1.3, S * (.08 + ph * .18), 0, 7); cx.fill(); }
        person(pr(j.x + .1, j.y + .75, 0)[0], pr(j.x + .1, j.y + .75, 0)[1], { coat: [70, 100, 170], p: 2, scarf: snow ? [250, 200, 60] : null, hat: snow ? "beanie" : null, hatC: [244, 114, 182] });
      }
      else if (j.k === "florist") { // flower buckets and a bouquet that grows in the florist's hands
        for (let i = 0; i < 4; i++) { const bx = j.x - .75 + i * .45, b0 = pr(bx, j.y + .1, .35); boxF(bx - .15, j.y - .05, bx + .15, j.y + .25, 0, .35, [70, 90, 110]);
          for (let k = 0; k < 6; k++) { cx.fillStyle = rgb([[255, 90, 120], [255, 220, 90], [200, 150, 255], [255, 150, 60]][i]); cx.beginPath(); cx.arc(b0[0] + (hash(i * 9 + k) - .5) * S * .4, b0[1] - S * .12 - hash(i + k * 3) * S * .25, S * .07, 0, 7); cx.fill(); } }
        const fp = pr(j.x + .85, j.y + .25, 0), hands = person(fp[0], fp[1], { coat: [120, 160, 120], apron: [230, 200, 150], arms: [1.1, 1.0 + Math.sin(t * 3) * .15], p: 1, hat: snow ? "beanie" : null, hatC: [244, 114, 182] });
        const k = Math.floor((t % 9) / 1.1), hx = (hands[0][0] + hands[1][0]) / 2, hy = (hands[0][1] + hands[1][1]) / 2;
        cx.fillStyle = "#c9a477"; cx.beginPath(); cx.moveTo(hx - S * .05, hy + S * .05); cx.lineTo(hx - S * .2, hy - S * .3); cx.lineTo(hx + S * .2, hy - S * .3); cx.lineTo(hx + S * .05, hy + S * .05); cx.fill();
        for (let i = 0; i < Math.min(8, k); i++) { cx.fillStyle = rgb([[255, 90, 120], [255, 220, 90], [200, 150, 255], [255, 150, 60]][i % 4]); cx.beginPath(); cx.arc(hx + (hash(i * 4.1) - .5) * S * .34, hy - S * .32 - hash(i * 7.3) * S * .16, S * .07, 0, 7); cx.fill(); }
      }
      else if (j.k === "baker") { // baker carries trays of bread to a display table
        boxF(j.x - .7, j.y - .05, j.x + .2, j.y + .35, 0, .6, [150, 110, 70], 1.08, .95, .72, snow ? SNOW : null);
        for (let i = 0; i < 5; i++) { const p = pr(j.x - .6 + i * .17, j.y + .15, .65); cx.fillStyle = "#c98a3c"; cx.beginPath(); cx.ellipse(p[0], p[1], S * .09, S * .05, -.3, 0, 7); cx.fill(); }
        const k = (Math.sin(t * .6) + 1) / 2, p = pr(j.x + .9 - k * .6, j.y - .3 + k * .3, 0), hands = person(p[0], p[1], { coat: [250, 250, 250], hat: "chef", apron: [240, 240, 240], arms: [1.4, 1.4], walk: true, p: 3 });
        cx.fillStyle = "#8a6a4a"; cx.fillRect(hands[0][0] - S * .05, hands[0][1] - S * .06, hands[1][0] - hands[0][0] + S * .1, S * .05);
        for (let i = 0; i < 3; i++) { cx.fillStyle = "#d8963f"; cx.beginPath(); cx.ellipse(hands[0][0] + S * .05 + i * S * .1, hands[0][1] - S * .1, S * .06, S * .04, 0, 0, 7); cx.fill(); }
      }
      else if (j.k === "musician") { // street musician with a guitar, notes floating up
        const hands = person(f[0], f[1], { coat: [60, 60, 80], hat: "beanie", hatC: [94, 234, 212], arms: [.9, .7 + Math.sin(t * 10) * .25], p: 4, scarf: snow ? [244, 114, 182] : null });
        cx.fillStyle = "#a86a3a"; cx.beginPath(); cx.ellipse(f[0] + S * .05, f[1] - S * .52, S * .16, S * .12, -.5, 0, 7); cx.fill(); cx.strokeStyle = "#5a3a20"; cx.lineWidth = Math.max(1, S * .05); cx.beginPath(); cx.moveTo(f[0] + S * .05, f[1] - S * .52); cx.lineTo(f[0] - S * .35, f[1] - S * .8); cx.stroke();
        const cs = pr(j.x + .6, j.y + .2, 0); cx.fillStyle = "#2a2230"; cx.fillRect(cs[0] - S * .25, cs[1] - S * .1, S * .5, S * .14); cx.fillStyle = "#ffd84d"; cx.fillRect(cs[0] - S * .05, cs[1] - S * .06, 3, 2);
        cx.font = `${Math.max(9, S * .5)}px serif`; cx.textAlign = "center"; for (let k = 0; k < 3; k++) { const ph = (t * .35 + k / 3) % 1; cx.fillStyle = rgb(NEON[k + 1], 1 - ph); cx.fillText(k % 2 ? "♪" : "♫", f[0] + Math.sin(ph * 5 + k) * S * .4 + S * .3, f[1] - S * 1.2 - ph * S * 1.8); }
      }
      else if (j.k === "roadwork") { // repair zone: cones, barrier, open manhole, worker with a jackhammer
        const cones = [[-1, -.9], [1, -.9], [-1, .9], [1, .9]]; const mh = pr(j.x, j.y, 0); cx.fillStyle = "#222"; cx.beginPath(); cx.ellipse(mh[0], mh[1], S * .4, S * .2, 0, 0, 7); cx.fill();
        const jh = Math.random() * 1.6 - .8, hands = person(mh[0] + S * .55 + jh, mh[1] + S * .1, { coat: [60, 70, 90], vest: true, hat: "hard", arms: [1.25, 1.25], p: 5 });
        cx.strokeStyle = "#444"; cx.lineWidth = Math.max(1.5, S * .09); cx.beginPath(); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(hands[0][0] + jh, mh[1] + S * .05); cx.stroke();
        for (let k = 0; k < 4; k++) { const ph = (t * 1.5 + k / 4) % 1; cx.fillStyle = `rgba(${snow ? "255,255,255" : "190,170,140"},${.6 * (1 - ph)})`; cx.beginPath(); cx.arc(hands[0][0] + (k - 1.5) * S * .2 * ph * 3, mh[1] - ph * S * .5, S * .07, 0, 7); cx.fill(); }
        for (const [dx, dy] of cones) { const c = pr(j.x + dx * .7, j.y + dy * .7, 0); cx.fillStyle = "#ff6a1a"; cx.beginPath(); cx.moveTo(c[0] - S * .14, c[1]); cx.lineTo(c[0], c[1] - S * .45); cx.lineTo(c[0] + S * .14, c[1]); cx.fill(); cx.fillStyle = "#fff"; cx.fillRect(c[0] - S * .07, c[1] - S * .25, S * .14, S * .06); }
        const b0 = pr(j.x - .8, j.y + 1, .5), b1 = pr(j.x + .8, j.y + 1, .5); cx.lineWidth = S * .14; for (let k = 0; k < 6; k++) { cx.strokeStyle = k % 2 ? "#fff" : "#e11d48"; cx.beginPath(); cx.moveTo(lerp(b0[0], b1[0], k / 6), lerp(b0[1], b1[1], k / 6)); cx.lineTo(lerp(b0[0], b1[0], (k + 1) / 6), lerp(b0[1], b1[1], (k + 1) / 6)); cx.stroke(); }
        if (N > .3 && Math.sin(t * 6) > 0) { cx.fillStyle = "#ffb020"; cx.shadowColor = "#ffb020"; cx.shadowBlur = 10; cx.beginPath(); cx.arc(b1[0], b1[1] - S * .2, S * .08, 0, 7); cx.fill(); cx.shadowBlur = 0; }
      }
      else if (j.k === "sweep") { const hands = person(f[0], f[1], { coat: [60, 90, 70], vest: true, hat: snow ? "beanie" : "cap", hatC: [255, 130, 30], arms: [1 + Math.sin(t * 3) * .3, .9 + Math.sin(t * 3) * .3], walk: true, p: 6 });
        cx.strokeStyle = "#8a6a4a"; cx.lineWidth = Math.max(1, S * .05); cx.beginPath(); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(f[0] - S * .5, f[1]); cx.stroke();
        cx.fillStyle = snow ? "#cfd8e6" : "#c9a050"; cx.fillRect(f[0] - S * .65, f[1] - S * .06, S * .3, S * .1);
        if (snow) for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; cx.fillStyle = `rgba(255,255,255,${1 - ph})`; cx.beginPath(); cx.arc(f[0] - S * .6 - ph * S * .5, f[1] - S * .1 - Math.sin(ph * 3) * S * .4, S * .06, 0, 7); cx.fill(); } }
      else if (j.k === "post") { const hands = person(f[0], f[1], { coat: [40, 70, 150], hat: "cap", hatC: [40, 70, 150], walk: true, p: 7, scarf: snow ? [250, 200, 60] : null }); cx.fillStyle = "#c58b2a"; cx.fillRect(f[0] + S * .1, f[1] - S * .62, S * .22, S * .2); cx.fillStyle = "#fff"; cx.fillRect(f[0] + S * .14, f[1] - S * .58, S * .14, S * .04); }
      else if (j.k === "painter") drawPainter(j);
      else if (j.k === "garden") { // gardener: decorates the Christmas tree from a ladder in winter, waters flowers otherwise
        if (CAL.festive || snow) { const l0 = pr(j.x, j.y, 0), l1 = pr(j.x - .5, j.y - .4, 2.6); cx.strokeStyle = "#b0905a"; cx.lineWidth = 2; for (const o of [0, S * .25]) { cx.beginPath(); cx.moveTo(l0[0] + o, l0[1]); cx.lineTo(l1[0] + o, l1[1]); cx.stroke(); } for (let k = 1; k < 6; k++) { cx.beginPath(); cx.moveTo(lerp(l0[0], l1[0], k / 6), lerp(l0[1], l1[1], k / 6)); cx.lineTo(lerp(l0[0], l1[0], k / 6) + S * .25, lerp(l0[1], l1[1], k / 6)); cx.stroke(); }
          const pp = [lerp(l0[0], l1[0], .55) + S * .12, lerp(l0[1], l1[1], .55)]; const hands = person(pp[0], pp[1], { coat: [180, 50, 50], hat: "beanie", hatC: [250, 250, 250], arms: [2.3 + Math.sin(t * 2) * .3, .4], p: 8, scarf: [250, 200, 60] });
          cx.fillStyle = rgb(NEON[((Math.floor(t / 2) % NEON.length) + NEON.length) % NEON.length]); cx.beginPath(); cx.arc(hands[0][0], hands[0][1], S * .08, 0, 7); cx.fill(); }
        else { const hands = person(f[0], f[1], { coat: [90, 140, 80], hat: "cap", hatC: [230, 200, 90], arms: [1.1, 1.2], p: 8 }); cx.fillStyle = "#3a8f5a"; cx.fillRect(hands[1][0] - S * .1, hands[1][1] - S * .1, S * .22, S * .15);
          for (let k = 0; k < 6; k++) { const ph = (t * 1.6 + k / 6) % 1; cx.fillStyle = `rgba(120,200,255,${.8 * (1 - ph)})`; cx.beginPath(); cx.arc(hands[1][0] + S * .15 + ph * S * .6, hands[1][1] + ph * ph * S * .8, S * .04, 0, 7); cx.fill(); } } }
      else if (j.k === "snowman") { const s0 = pr(j.x, j.y, 0); cx.fillStyle = "#fbfdff"; for (const [dy, r] of [[-S * .3, S * .35], [-S * .8, S * .26], [-S * 1.15, S * .18]]) { cx.beginPath(); cx.arc(s0[0], s0[1] + dy, r, 0, 7); cx.fill(); }
        cx.fillStyle = "#ff8a1a"; cx.beginPath(); cx.moveTo(s0[0], s0[1] - S * 1.15); cx.lineTo(s0[0] + S * .25, s0[1] - S * 1.12); cx.lineTo(s0[0], s0[1] - S * 1.1); cx.fill(); cx.fillStyle = "#222"; cx.fillRect(s0[0] - S * .15, s0[1] - S * 1.45, S * .3, S * .14); cx.fillRect(s0[0] - S * .22, s0[1] - S * 1.32, S * .44, S * .04); cx.fillStyle = "#e11d48"; cx.fillRect(s0[0] - S * .2, s0[1] - S * 1.0, S * .4, S * .08); }
      else if (j.k === "skater") person(f[0], f[1], { coat: [244, 114, 182], hat: "beanie", hatC: [94, 234, 212], arms: [1.6, 1.6], scarf: [250, 250, 250], p: 9 });
    }
    function drawPainter(j) {
      const b = j.b; const hands = person(pr(j.x, j.y, 0)[0], pr(j.x, j.y, 0)[1], { coat: [240, 240, 240], hat: "cap", hatC: [244, 114, 182], arms: [2.4 + Math.sin(t * 4) * .3, .5], p: 10 });
      cx.fillStyle = rgb(NEON[((Math.floor(t / 3) % NEON.length) + NEON.length) % NEON.length]); cx.beginPath(); cx.arc(hands[0][0], hands[0][1] - S * .05, S * .07, 0, 7); cx.fill();
      const pb = pr(j.x + .2, j.y + .5, 0); cx.fillStyle = "#ddd"; cx.fillRect(pb[0] - S * .12, pb[1] - S * .22, S * .24, S * .22); cx.fillStyle = rgb(NEON[1]); cx.fillRect(pb[0] - S * .12, pb[1] - S * .22, S * .24, S * .06);
    }
    function drawMural(b, bx, wy) { // a mural being painted: revealed from left to right over 40 s
      const z1 = 2.7, W2 = (wy - .4) * 20, H2 = (z1 - .2) * 20, k = clamp(((t % 46) / 40), 0, 1);
      faceXf(bx, "R", .2, z1); cx.beginPath(); cx.rect(0, 0, W2 * k, H2); cx.clip();
      const gr = cx.createLinearGradient(0, 0, W2, H2); gr.addColorStop(0, "#5eead4"); gr.addColorStop(.5, "#a78bfa"); gr.addColorStop(1, "#f472b6"); cx.fillStyle = gr; cx.fillRect(0, 0, W2, H2);
      cx.fillStyle = "#ffd84d"; cx.beginPath(); cx.arc(W2 * .28, H2 * .35, H2 * .2, 0, 7); cx.fill();
      cx.fillStyle = "#1e3a8a"; cx.beginPath(); cx.moveTo(0, H2 * .75); for (let x = 0; x <= W2; x += 4) cx.lineTo(x, H2 * .72 + Math.sin(x / 9) * 4); cx.lineTo(W2, H2); cx.lineTo(0, H2); cx.fill();
      cx.fillStyle = "#fff"; cx.font = `700 ${Math.min(16, W2 / 4)}px Unbounded, sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText("ART", W2 * .68, H2 * .4);
      if (N > .3) { cx.fillStyle = `rgba(10,10,30,${.45 * N})`; cx.fillRect(0, 0, W2, H2); }
      cx.restore();
    }
    function drawCleaner(b) { // window cleaner gondola going up and down the right wall
      const z = 1.6 + (Math.sin(t * .15) + 1) / 2 * (b.h - 2.6), u0 = .4, u1 = Math.min(1.8, (b.y1 - b.y0) - .4);
      for (const u of [u0, u1]) { const a = pr(b.x1 + .25, b.y1 - u, b.h + .3), c = pr(b.x1 + .25, b.y1 - u, z + .4); cx.strokeStyle = "rgba(40,40,50,.8)"; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(c[0], c[1]); cx.stroke(); }
      const gb = { x0: b.x1 + .05, x1: b.x1 + .5, y0: b.y1 - u1, y1: b.y1 - u0 };
      const fp = pr(b.x1 + .3, b.y1 - (u0 + u1) / 2, z + .1), hands = person(fp[0], fp[1], { coat: [40, 90, 160], hat: "hard", arms: [2.2, .4 + Math.sin(t * 5) * .4], p: 11 });
      boxF(gb.x0, gb.y0, gb.x1, gb.y1, z, z + .4, [230, 200, 60]);
      cx.strokeStyle = "#ddd"; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(hands[0][0], hands[0][1]); cx.lineTo(hands[0][0] - S * .1, hands[0][1] - S * .15); cx.stroke();
    }
    function drawHero(o) { const h = o.h, f = pr(o.x, o.y, 0);
      if (N > .2) { cx.fillStyle = rgb(h.coat, .22 * N); cx.beginPath(); cx.arc(f[0], f[1] - S * .6, S * .9, 0, 7); cx.fill(); }
      person(f[0], f[1], { coat: h.coat, top: h.coat, hat: h.hat, hatC: h.hatC, glasses: h.glasses, beard: h.beard, style: h.style, hair: h.hair, skin: h.skin, walk: true, p: 21, scarf: snow ? h.hatC : null, winter: h.winter });
      const by = f[1] - S * 1.75 - Math.abs(Math.sin(t * 2.5)) * S * .12, r = Math.max(8, S * .3); // a bubble with the hero's sign above the head
      cx.fillStyle = "rgba(255,255,255,.95)"; cx.beginPath(); cx.arc(f[0], by, r, 0, 7); cx.fill(); cx.strokeStyle = rgb(h.coat); cx.lineWidth = Math.max(1.5, r * .14); cx.stroke();
      cx.font = `${Math.round(r * 1.15)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(h.emo, f[0], by + r * .06); }
    function drawNicholas(o) { // St Nicholas: red robe, mitre, golden staff, sack of gifts
      const f = pr(o.x, o.y, 0), hands = person(f[0], f[1], { coat: [200, 30, 40], robe: true, hat: "mitre", beard: true, walk: true, p: 12, arms: [.3, -.25], legs: [200, 30, 40] });
      cx.strokeStyle = "#ffd84d"; cx.lineWidth = Math.max(1.5, S * .07); cx.beginPath(); cx.moveTo(hands[1][0], f[1]); cx.lineTo(hands[1][0], f[1] - S * 1.5); cx.arc(hands[1][0] + S * .1, f[1] - S * 1.5, S * .1, Math.PI, 0); cx.stroke();
      cx.fillStyle = "#8a5a2a"; cx.beginPath(); cx.ellipse(f[0] - S * .3, f[1] - S * .65, S * .2, S * .28, .2, 0, 7); cx.fill();
      for (let k = 0; k < 2; k++) { cx.fillStyle = rgb(NEON[k * 2]); cx.fillRect(f[0] - S * .38 + k * S * .14, f[1] - S * .98, S * .12, S * .12); }
      if (N > .3) { cx.fillStyle = `rgba(255,216,77,${.25 * N})`; cx.beginPath(); cx.arc(f[0], f[1] - S * .6, S * .9, 0, 7); cx.fill(); }
    }
  }
  function start() { cancelAnimationFrame(raf); size(); last = performance.now(); lastDraw = 0; raf = requestAnimationFrame(draw); }
  addEventListener("resize", () => { clearTimeout(start._r); start._r = setTimeout(start, 150); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancelAnimationFrame(raf); else if (!dim && !held) start(); });
  addEventListener("pointermove", e => { mx = (e.clientX / innerWidth - .5); my = (e.clientY / innerHeight - .5); }, { passive: true });
  return {
    quality() { return { mode: qMode, q: Q }; },
    setQuality(m) { qMode = m; qSum = qN = 0; setQ(m === "low" ? 2 : m === "high" ? 0 : Q, true); try { localStorage.setItem("lana-q", JSON.stringify({ mode: qMode, q: Q })); } catch (e) {} },
    start,
    hold(v) { held = !!v; if (held) cancelAnimationFrame(raf); else if (!dim && !document.hidden) start(); }, // app paused while Lana is in another tab or window
    fitZoom() { const cover = Math.max(W / (2 * WS * .866) * 1.04, H / WS * .96), fit = Math.min(W / (2 * WS * .866), H / (WS * 1.1)); return fit / cover * .96; }, // zoom at which the whole city fits the screen
    setDim(v) { const was = dim; dim = v; if (was && !v && !held) start(); else if (v) { cancelAnimationFrame(raf); size(); lastDraw = 0; draw(performance.now()); } },
    setMode(m) { mode = m; if (dim) { size(); lastDraw = 0; draw(performance.now()); } },
    getMode() { return mode; },
    isNight() { const s = sky(); return s.e < 0; },
    setGame(g) { G = g; if (g) { cam.x = (g.focus || [20, 20])[0]; cam.y = (g.focus || [20, 20])[1]; cam.z = 1; if (dim) { dim = false; start(); } } },
    project(x, y, z = 0) { const { S, OX, OY } = proj; return [OX + (x - y) * S * .866, OY + (x + y) * S * .5 - z * S]; },
    toWorld(sx, sy) { const { S, OX, OY } = proj, a = (sx - OX) / (S * .866), b = (sy - OY) / (S * .5); return [(a + b) / 2, (b - a) / 2]; },
    world: { XW, buildings, jobs, nick, WS, RC, RH, ZO, BR, PARK, get pond() { return pond; }, get rink() { return rink; }, get lanterns() { return lanterns; }, get bigTree() { return bigTree; } },
    heroes: { list: HEROES, winter: WINTER_HEROES, of: weekHero },
    info() { const s = sky(); return { hero: CAL.hero, e: s.e, night: s.e < 0, season: CAL.season, festive: CAL.festive, nik: CAL.nik, newyear: CAL.newyear, phase: phaseOf((performance.now() - t0) / 1000), dim }; }
  };
};
