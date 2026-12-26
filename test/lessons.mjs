// Checks every lesson: positions are legal, goals reachable, star lessons solvable.
import { readFileSync, writeFileSync, mkdtempSync } from 'fs';
import { createRequire } from 'module';
import { buildSync } from 'esbuild';
import { tmpdir } from 'os'; import { join } from 'path';
const dir = mkdtempSync(join(tmpdir(), 'ls-')), req = createRequire(import.meta.url);
buildSync({ stdin: { contents: "export * from './src/lessons.js'; export * from './src/freeboard.js'; export { Chess } from 'chess.js';", resolveDir: '.' }, bundle: true, format: 'cjs', platform: 'node', outfile: join(dir, 'l.cjs') });
const { LESSONS, FreeBoard, Chess } = req(join(dir, 'l.cjs'));
let bad = 0, steps = 0; const fail = (w, m) => { bad++; console.log('FAIL', w, m); };
const mv = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
function solve(st) { // breadth-first over move sequences
  let q = [[]]; for (let d = 0; d < 7; d++) { const nx = [], seen = new Set(); for (const path of q) {
    const g = FreeBoard(st.fen); let left = st.stars.slice(); path.forEach((m) => { g.move(m); left = left.filter((s) => s !== m.to); });
    if (path.length && !left.length && !g.enemies()) return path.length;
    const key = JSON.stringify([g.board(), left]); if (seen.has(key)) continue; seen.add(key);
    for (const c of g.board()[0]) for (const m of g.moves({ square: c.square })) if (!m.promotion || m.promotion === 'q') nx.push(path.concat(m)); }
    // keep the search small: prefer paths that collected more
    const score = (p) => { const g = FreeBoard(st.fen); let l = st.stars.length + g.enemies(); let left = st.stars.slice(); p.forEach((m) => { g.move(m); left = left.filter((s) => s !== m.to); }); return left.length + g.enemies() - l; };
    q = nx.map((p) => [score(p), p]).sort((a, b) => a[0] - b[0]).slice(0, 3000).map((x) => x[1]); } return 0; }
for (const l of LESSONS) l.steps.forEach((st, i) => {
  steps++; const w = l.id + ' ' + (i + 1); if (st.t.length !== 2) fail(w, 'text');
  if (st.stars) { const n = solve(st); if (!n) fail(w, 'unsolvable'); else console.log(w, 'solved in', n); return; }
  const g = new Chess(st.fen); if (g.fen() !== st.fen) fail(w, 'fen');
  if (st.pre && !g.move(mv(st.pre))) fail(w, 'pre');
  const base = g.fen(), legal = g.moves({ verbose: true });
  if (st.goal === 'mate' || st.goal === 'check') { const hit = legal.filter((m) => { const x = new Chess(base); x.move(m); return st.goal === 'mate' ? x.in_checkmate() : x.in_check(); }); if (!hit.length) fail(w, 'goal'); console.log(w, st.goal, hit.map((m) => m.san).join(' ')); }
  if (st.goal === 'any') console.log(w, 'any', legal.map((m) => m.san).join(' '));
  for (const u of st.ok || []) { const x = new Chess(base); if (!x.move(mv(u))) fail(w, 'illegal ' + u); for (const y of st.then || []) if (!x.move(mv(y))) fail(w, 'illegal line ' + y); }
});
console.log(steps, 'steps,', bad, 'problems'); process.exit(bad ? 1 : 0);
