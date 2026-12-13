/* econ.js — the game economy in one place: ranks by stars, what each rank opens, prices.
   Coins come slowly (1 per right answer, 4 per new ★); bigger things need a rank (total ★), so the best
   characters and outfits really have to be earned by learning, not by a few quick tasks. */
(() => {
  const A = window.APP; if (!A) return;
  const RANKS = [[0, "🌱 Новачок"], [25, "📗 Учениця"], [75, "🎓 Знавиця"], [150, "🏅 Майстриня"], [300, "👑 Легенда"]];
  const stars = () => { try { return Object.values((A.S.game || {}).stars || {}).reduce((a, b) => a + (+b || 0), 0); } catch (e) { return 0; } };
  const rankIdx = (s = stars()) => { let i = 0; RANKS.forEach((r, k) => { if (s >= r[0]) i = k; }); return i; };
  // a coin item needs a rank: cheap things for everyone, expensive ones later
  const reqRank = price => typeof price !== "number" || price < 100 ? 0 : price < 250 ? 1 : price < 400 ? 2 : 3;
  const locked = price => { const r = reqRank(price); return r > rankIdx() ? RANKS[r] : null; };
  A.ECON = { RANKS, stars, rankIdx, reqRank, locked, rankName: i => RANKS[i][1],
    // scale old price lists once: coins ×3 (rounded to 5), star items ×2
    scale: p => typeof p === "number" ? (p ? Math.round(p * 3 / 5) * 5 : 0) : p && p.s ? { s: p.s * 2 } : p,
    PER_RIGHT: 1, PER_STAR: 4, LEVEL_BONUS: 100, UNLOCK: 150 };
})();
