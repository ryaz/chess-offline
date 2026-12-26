/* A board without kings, checks or turns, for the "collect the stars" lessons.
   Offers the same methods as the chess.js adapter in main.js. Only white moves. */
const F = 'abcdefgh';
const DIRS = {
  r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
  n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
};
DIRS.q = DIRS.k = DIRS.r.concat(DIRS.b);

export function FreeBoard(placement) {
  const at = {};
  placement.split('/').forEach((row, r) => {
    let f = 0;
    for (const c of row) {
      if (c >= '1' && c <= '8') { f += +c; continue; }
      const l = c.toLowerCase(); at[F[f] + (8 - r)] = { type: l, color: c === l ? 'b' : 'w' }; f++;
    }
  });
  const name = (f, r) => (f >= 0 && f < 8 && r >= 1 && r <= 8 ? F[f] + r : null);
  function moves(o) {
    const from = o.square, p = at[from], out = [];
    if (!p || p.color !== 'w') return out;
    const f = F.indexOf(from[0]), r = +from[1];
    const add = (to) => {
      if (p.type === 'p' && to[1] === '8') ['q', 'r', 'b', 'n'].forEach((x) => out.push({ from, to, promotion: x }));
      else out.push({ from, to });
    };
    if (p.type === 'p') {
      const one = name(f, r + 1), two = name(f, r + 2);
      if (one && !at[one]) { add(one); if (r === 2 && !at[two]) add(two); }
      [f - 1, f + 1].forEach((x) => { const s = name(x, r + 1); if (s && at[s] && at[s].color === 'b') add(s); });
      return out;
    }
    const slide = 'rbq'.indexOf(p.type) >= 0;
    DIRS[p.type].forEach(([df, dr]) => {
      for (let i = 1; i < 8; i++) {
        const s = name(f + df * i, r + dr * i); if (!s) break;
        if (at[s]) { if (at[s].color === 'b') add(s); break; }
        add(s); if (!slide) break;
      }
    });
    return out;
  }
  return {
    moves, get: (s) => at[s] || null, turn: () => 'w', inCheck: () => false, history: () => [], isGameOver: () => false, isCheckmate: () => false,
    move(m) {
      const ok = moves({ square: m.from }).filter((x) => x.to === m.to)[0]; if (!ok) throw new Error('illegal');
      const cap = at[m.to]; at[m.to] = ok.promotion ? { type: m.promotion, color: 'w' } : at[m.from]; delete at[m.from];
      return { from: m.from, to: m.to, promotion: m.promotion, captured: cap ? cap.type : undefined, color: 'w', flags: '' };
    },
    board: () => [Object.keys(at).map((s) => ({ square: s, type: at[s].type, color: at[s].color }))],
    enemies: () => Object.keys(at).filter((s) => at[s].color === 'b').length,
  };
}
