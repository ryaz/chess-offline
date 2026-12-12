import { Chess as C0 } from 'chess.js';

/* adapter: old chess.js (no BigInt, runs on old iPhones) with modern method names */
function Chess(fen) {
  const g = fen ? new C0(fen) : new C0();
  return {
    move(m) { const r = g.move(m); if (!r) throw new Error('illegal'); return r; },
    moves: (o) => g.moves(o), get: (s) => g.get(s), undo: () => g.undo(), fen: () => g.fen(), turn: () => g.turn(),
    history: (o) => g.history(o), board: () => g.board(), inCheck: () => g.in_check(), isGameOver: () => g.game_over(),
    isCheckmate: () => g.in_checkmate(), isStalemate: () => g.in_stalemate(),
    isThreefoldRepetition: () => g.in_threefold_repetition(), isInsufficientMaterial: () => g.insufficient_material(),
  };
}

/* ---------- i18n ---------- */
const DICT = {
  ru: {
    title: 'Шахматы', playBot: 'С компьютером', playFriend: 'Вдвоём', puzzles: 'Задачи', cont: 'Продолжить партию',
    lockHelp: 'Как заблокировать телефон', level: 'Уровень', color: 'Цвет', white: 'Белые', black: 'Чёрные', random: 'Случайно',
    start: 'Начать', back: 'Назад', undo: 'Ход назад', hint: 'Подсказка', flip: 'Перевернуть', newGame: 'Новая игра',
    youWin: 'Вы победили!', youLose: 'Компьютер победил', whiteWins: 'Белые победили', blackWins: 'Чёрные победили',
    draw: 'Ничья', stalemate: 'Пат', repetition: 'троекратное повторение', material: 'недостаточно фигур', fifty: 'правило 50 ходов',
    mate: 'Мат', thinking: 'Компьютер думает…', yourMove: 'Ваш ход', whiteMove: 'Ход белых', blackMove: 'Ход чёрных',
    close: 'Закрыть', computer: 'Компьютер', you: 'Вы', check: 'Шах!',
    pzFind: 'Найдите лучший ход за', pzWhite: 'белых', pzBlack: 'чёрных', pzRight: 'Верно! Продолжайте', pzSolved: 'Решено!',
    pzWrong: 'Не тот ход. Попробуйте ещё', pzShow: 'Решение', pzNext: 'Следующая', rating: 'Рейтинг', pzShown: 'Решение показано',
    levels: ['Новичок', 'Ученик', 'Любитель', 'Клубный', 'Опытный', 'Сильный', 'Мастер', 'Максимум'],
    lockTitle: 'Блокировка на этой игре',
    lockIos: '<b>iPhone (Гид-доступ):</b><br>1. Настройки → Универсальный доступ → Гид-доступ → включить и задать код.<br>2. Откройте игру с экрана «Домой».<br>3. Трижды нажмите боковую кнопку (или Home) → «Начать».<br>Выйти: снова трижды нажать и ввести код.',
    lockAndroid: '<b>Android (Закрепление экрана):</b><br>1. Настройки → Безопасность → Закрепление приложений → включить, отметить «Запрашивать PIN».<br>2. Откройте игру, затем «Недавние приложения» → иконка игры → «Закрепить».<br>Выйти: жест «Назад + Недавние» и PIN.',
    install: 'Установка: откройте сайт в Safari (iPhone) или Chrome (Android) → «Поделиться/Меню» → «На экран Домой». Дальше игра работает без интернета.',
  },
  en: {
    title: 'Chess', playBot: 'Play computer', playFriend: 'Two players', puzzles: 'Puzzles', cont: 'Continue game',
    lockHelp: 'How to lock the phone', level: 'Level', color: 'Color', white: 'White', black: 'Black', random: 'Random',
    start: 'Start', back: 'Back', undo: 'Undo', hint: 'Hint', flip: 'Flip', newGame: 'New game',
    youWin: 'You won!', youLose: 'Computer won', whiteWins: 'White wins', blackWins: 'Black wins',
    draw: 'Draw', stalemate: 'Stalemate', repetition: 'threefold repetition', material: 'insufficient material', fifty: '50-move rule',
    mate: 'Checkmate', thinking: 'Computer is thinking…', yourMove: 'Your move', whiteMove: 'White to move', blackMove: 'Black to move',
    close: 'Close', computer: 'Computer', you: 'You', check: 'Check!',
    pzFind: 'Find the best move for', pzWhite: 'White', pzBlack: 'Black', pzRight: 'Correct! Keep going', pzSolved: 'Solved!',
    pzWrong: 'Not that one. Try again', pzShow: 'Solution', pzNext: 'Next', rating: 'Rating', pzShown: 'Solution shown',
    levels: ['Beginner', 'Novice', 'Casual', 'Club', 'Advanced', 'Strong', 'Master', 'Maximum'],
    lockTitle: 'Lock the phone to this game',
    lockIos: '<b>iPhone (Guided Access):</b><br>1. Settings → Accessibility → Guided Access → turn on and set a passcode.<br>2. Open the game from the Home Screen.<br>3. Triple-click the side (or Home) button → Start.<br>To exit: triple-click again and enter the passcode.',
    lockAndroid: '<b>Android (App pinning):</b><br>1. Settings → Security → App pinning → on, enable "Ask for PIN".<br>2. Open the game, then Recents → game icon → Pin.<br>To exit: hold Back + Recents and enter the PIN.',
    install: 'Install: open the site in Safari (iPhone) or Chrome (Android) → Share/Menu → "Add to Home Screen". It then works offline.',
  },
};

/* ---------- storage ---------- */
const KEY = 'chess.v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
const store = Object.assign({ lang: (navigator.language || 'ru').slice(0, 2) === 'en' ? 'en' : 'ru', level: 3, color: 'w', pzRating: 800, pzSeen: [], saved: null }, load());
function persist() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
const t = (k) => DICT[store.lang][k];

/* ---------- engine ---------- */
const LEVELS = [
  { skill: 0, depth: 1 }, { skill: 2, depth: 2 }, { skill: 4, depth: 3 }, { skill: 7, depth: 5 },
  { skill: 10, depth: 7 }, { skill: 13, depth: 9 }, { skill: 17, time: 800 }, { skill: 20, time: 1500 },
];
class Engine {
  constructor() {
    this.seq = 0; this.done = 0; this.cb = null;
    try {
      this.w = new Worker('engine/stockfish.js');
      this.w.onmessage = (e) => this.onLine(typeof e.data === 'string' ? e.data : '');
      this.send('uci'); this.send('isready');
    } catch (e) { this.w = null; }
  }
  send(c) { if (this.w) this.w.postMessage(c); }
  onLine(line) {
    if (line.indexOf('bestmove') !== 0) return;
    this.done++;
    if (this.done === this.seq && this.cb) { const cb = this.cb; this.cb = null; cb(line.split(' ')[1]); }
  }
  go(fen, opt, cb) {
    if (!this.w) { cb(null); return; }
    this.cb = cb; this.seq++;
    this.send('setoption name Skill Level value ' + opt.skill);
    this.send('position fen ' + fen);
    this.send(opt.depth ? 'go depth ' + opt.depth : 'go movetime ' + opt.time);
  }
  stop() { if (this.cb) { this.cb = null; this.send('stop'); } }
}
const engine = new Engine();

/* ---------- sound ---------- */
let actx = null;
function beep(cap) {
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'triangle'; o.frequency.value = cap ? 220 : 330;
    g.gain.setValueAtTime(0.25, actx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.12);
    o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.13);
  } catch (e) {}
}

/* ---------- state ---------- */
const S = {
  mode: null, game: Chess(), orient: 'w', bot: 'b', level: 3,
  sel: null, targets: [], last: null, hint: null, thinking: false, over: null,
  pz: null, msg: '', msgCls: '',
};
const FILES = 'abcdefgh';
const $ = (s) => document.querySelector(s);
const app = () => $('#app');

/* ---------- screens ---------- */
function home() {
  engine.stop(); S.mode = null;
  const lv = store.level;
  app().innerHTML = `
  <div class="home">
    <div class="logo"><div class="pc wn"></div><h1>${t('title')}</h1></div>
    ${store.saved ? `<button class="big primary" data-a="continue">${t('cont')}</button>` : ''}
    <div class="card">
      <div class="lbl">${t('playBot')}</div>
      <div class="lbl sm">${t('level')}: <b>${lv}. ${t('levels')[lv - 1]}</b></div>
      <div class="chips">${LEVELS.map((_, i) => `<button class="chip ${i + 1 === lv ? 'on' : ''}" data-lv="${i + 1}">${i + 1}</button>`).join('')}</div>
      <div class="lbl sm">${t('color')}</div>
      <div class="chips">${['w', 'r', 'b'].map((c) => `<button class="chip wide ${store.color === c ? 'on' : ''}" data-col="${c}">${c === 'w' ? t('white') : c === 'b' ? t('black') : t('random')}</button>`).join('')}</div>
      <button class="big primary" data-a="bot">${t('start')}</button>
    </div>
    <button class="big" data-a="pvp">${t('playFriend')}</button>
    <button class="big" data-a="puzzle">${t('puzzles')} · ${Math.round(store.pzRating)}</button>
    <div class="row foot">
      <button class="link" data-a="help">${t('lockHelp')}</button>
      <button class="link" data-a="lang">${store.lang === 'ru' ? 'English' : 'Русский'}</button>
    </div>
  </div>`;
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lv) { store.level = +b.dataset.lv; persist(); home(); return; }
    if (b.dataset.col) { store.color = b.dataset.col; persist(); home(); return; }
    const a = b.dataset.a;
    if (a === 'continue') resume();
    else if (a === 'bot') startGame('bot');
    else if (a === 'pvp') startGame('pvp');
    else if (a === 'puzzle') startPuzzle();
    else if (a === 'help') help();
    else if (a === 'lang') { store.lang = store.lang === 'ru' ? 'en' : 'ru'; persist(); home(); }
  };
}

function help() {
  app().innerHTML = `<div class="home help"><h2>${t('lockTitle')}</h2><p>${t('install')}</p><p>${t('lockIos')}</p><p>${t('lockAndroid')}</p><button class="big" data-a="back">${t('back')}</button></div>`;
  app().onclick = (e) => { if (e.target.closest('[data-a=back]')) home(); };
}

function gameShell() {
  const pz = S.mode === 'puzzle';
  app().innerHTML = `
  <div class="game">
    <div class="bar"><button class="ic" data-a="home">‹</button><div class="ttl" id="ttl"></div><div class="ic"></div></div>
    <div class="player" id="ptop"></div>
    <div class="board" id="board"></div>
    <div class="player" id="pbot"></div>
    <div class="status" id="status"></div>
    <div class="moves" id="moves"></div>
    <div class="tools">${pz
      ? `<button data-a="show">${t('pzShow')}</button><button data-a="next">${t('pzNext')}</button><button data-a="flip">${t('flip')}</button>`
      : `<button data-a="undo">${t('undo')}</button>${S.mode === 'bot' ? `<button data-a="hint">${t('hint')}</button>` : ''}<button data-a="flip">${t('flip')}</button><button data-a="new">${t('newGame')}</button>`}</div>
  </div><div id="modal"></div>`;
  const board = $('#board');
  for (let i = 0; i < 64; i++) { const d = document.createElement('div'); d.className = 'sq'; board.appendChild(d); }
  const onDown = (e) => { const sq = e.target.closest('.sq'); if (sq) { e.preventDefault(); tap(sq.dataset.sq); } };
  if (window.PointerEvent) board.addEventListener('pointerdown', onDown);
  else { board.addEventListener('touchstart', onDown, { passive: false }); board.addEventListener('mousedown', onDown); }
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'home') home();
    else if (a === 'flip') { S.orient = S.orient === 'w' ? 'b' : 'w'; render(); }
    else if (a === 'undo') undo();
    else if (a === 'hint') hint();
    else if (a === 'new') startGame(S.mode);
    else if (a === 'show') pzShow();
    else if (a === 'next') startPuzzle();
    else if (a === 'modalclose') $('#modal').innerHTML = '';
  };
}

/* ---------- games ---------- */
function startGame(mode, saved) {
  engine.stop();
  S.mode = mode; S.game = Chess(); S.sel = null; S.targets = []; S.last = null; S.hint = null; S.over = null; S.thinking = false;
  if (mode === 'bot') {
    S.level = store.level;
    const c = store.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : store.color;
    S.bot = c === 'w' ? 'b' : 'w'; S.orient = c;
  } else { S.orient = 'w'; S.bot = null; }
  if (saved) {
    S.level = saved.level || S.level; S.bot = saved.bot; S.orient = saved.orient || 'w';
    try { for (const m of saved.moves) S.game.move(m); } catch (e) {}
    const h = S.game.history({ verbose: true }); if (h.length) S.last = [h[h.length - 1].from, h[h.length - 1].to];
  }
  gameShell(); save(); render(); afterMove(true);
}
function resume() { const s = store.saved; if (s) startGame(s.mode, s); else home(); }
function save() {
  if (S.mode === 'bot' || S.mode === 'pvp') {
    store.saved = S.game.isGameOver() ? null : { mode: S.mode, bot: S.bot, level: S.level, orient: S.orient, moves: S.game.history() };
    persist();
  }
}

function playerTurn() {
  if (S.thinking || S.over) return false;
  if (S.mode === 'bot') return S.game.turn() !== S.bot;
  if (S.mode === 'puzzle') return S.pz && !S.pz.busy && !S.pz.done && S.game.turn() === S.pz.side;
  return true;
}

function tap(sq) {
  if ($('#modal').innerHTML || !playerTurn()) return;
  const p = S.game.get(sq);
  if (S.sel && S.targets.some((m) => m.to === sq)) { tryMove(S.sel, sq); return; }
  if (p && p.color === S.game.turn() && S.sel !== sq) {
    S.sel = sq; S.targets = S.game.moves({ square: sq, verbose: true });
  } else { S.sel = null; S.targets = []; }
  render();
}

function tryMove(from, to) {
  const ms = S.targets.filter((m) => m.to === to);
  S.sel = null; S.targets = [];
  if (ms[0].promotion) { promoPick(from, to); return; }
  doMove({ from, to });
}

function promoPick(from, to) {
  const c = S.game.turn();
  $('#modal').innerHTML = `<div class="ov"><div class="dlg promo">${['q', 'r', 'b', 'n'].map((p) => `<button data-p="${p}"><div class="pc ${c}${p}"></div></button>`).join('')}</div></div>`;
  $('#modal').onclick = (e) => {
    const b = e.target.closest('[data-p]'); $('#modal').innerHTML = ''; $('#modal').onclick = null;
    if (b) doMove({ from, to, promotion: b.dataset.p }); else render();
  };
}

function doMove(mv, silent) {
  let m;
  try { m = S.game.move(mv); } catch (e) { render(); return null; }
  S.last = [m.from, m.to]; S.hint = null;
  if (!silent) beep(!!m.captured);
  if (S.mode === 'puzzle') { render(); pzCheck(m); return m; }
  save(); render(); afterMove();
  return m;
}

function afterMove(initial) {
  const g = S.game;
  if (g.isGameOver()) { S.over = resultText(); render(); if (!initial) setTimeout(showOver, 350); return; }
  if (S.mode === 'bot' && g.turn() === S.bot) botMove();
}

function botMove() {
  S.thinking = true; render();
  const fen = S.game.fen(), t0 = Date.now();
  engine.go(fen, LEVELS[S.level - 1], (uci) => {
    const wait = Math.max(0, 450 - (Date.now() - t0));
    setTimeout(() => {
      if (S.game.fen() !== fen || S.mode !== 'bot') return;
      S.thinking = false;
      if (!uci || uci === '(none)') { render(); return; }
      doMove({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    }, wait);
  });
}

function undo() {
  engine.stop(); S.thinking = false; S.over = null; S.sel = null; S.targets = []; S.hint = null; $('#modal').innerHTML = '';
  const g = S.game;
  if (S.mode === 'bot') { g.undo(); if (g.turn() === S.bot) g.undo(); } else g.undo();
  const h = g.history({ verbose: true }); S.last = h.length ? [h[h.length - 1].from, h[h.length - 1].to] : null;
  save(); render(); afterMove(true);
}

function hint() {
  if (!playerTurn()) return;
  const fen = S.game.fen(); S.thinking = true; render();
  engine.go(fen, { skill: 20, time: 700 }, (uci) => {
    S.thinking = false;
    if (uci && S.game.fen() === fen) S.hint = [uci.slice(0, 2), uci.slice(2, 4)];
    render();
  });
}

function resultText() {
  const g = S.game;
  if (g.isCheckmate()) {
    const winner = g.turn() === 'w' ? 'b' : 'w';
    if (S.mode === 'bot') return { big: winner === S.bot ? t('youLose') : t('youWin'), small: t('mate') };
    return { big: winner === 'w' ? t('whiteWins') : t('blackWins'), small: t('mate') };
  }
  let why = t('fifty');
  if (g.isStalemate()) why = t('stalemate'); else if (g.isThreefoldRepetition()) why = t('repetition'); else if (g.isInsufficientMaterial()) why = t('material');
  return { big: t('draw'), small: why };
}
function showOver() {
  if (!S.over) return;
  $('#modal').innerHTML = `<div class="ov"><div class="dlg"><h2>${S.over.big}</h2><p>${S.over.small}</p><button class="big primary" data-a="new">${t('newGame')}</button><button class="big" data-a="modalclose">${t('close')}</button></div></div>`;
}

/* ---------- puzzles ---------- */
let PUZ = null;
function startPuzzle() {
  engine.stop();
  if (!PUZ) { fetch('puzzles.json').then((r) => r.json()).then((d) => { PUZ = d; startPuzzle(); }).catch(() => home()); return; }
  const r = store.pzRating, seen = new Set(store.pzSeen);
  let pool = [];
  for (let w = 100; pool.length < 5 && w < 3000; w += 100) pool = PUZ.map((p, i) => i).filter((i) => !seen.has(i) && Math.abs(PUZ[i][2] - r) <= w);
  if (!pool.length) { store.pzSeen = []; persist(); pool = PUZ.map((p, i) => i); }
  const idx = pool[Math.floor(Math.random() * pool.length)];
  const [fen, moves, rating] = PUZ[idx];
  S.mode = 'puzzle'; S.game = Chess(fen); S.sel = null; S.targets = []; S.last = null; S.hint = null; S.over = null; S.thinking = false;
  const side = S.game.turn() === 'w' ? 'b' : 'w';
  S.pz = { idx, moves: moves.split(' '), i: 0, rating, side, busy: true, done: false, scored: false };
  S.orient = side; S.msg = ''; S.msgCls = '';
  gameShell(); render();
  setTimeout(() => { pzAuto(); }, 600);
}
function uciMove(u) { return { from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }; }
function pzAuto() {
  const pz = S.pz; if (S.mode !== 'puzzle' || !pz) return;
  doMoveRaw(uciMove(pz.moves[pz.i])); pz.i++; pz.busy = false;
  if (!pz.msgSet) { S.msg = t('pzFind') + ' ' + (pz.side === 'w' ? t('pzWhite') : t('pzBlack')); S.msgCls = ''; pz.msgSet = true; }
  render();
}
function doMoveRaw(mv) { const m = S.game.move(mv); S.last = [m.from, m.to]; beep(!!m.captured); return m; }
function pzScore(win) {
  const pz = S.pz; if (pz.scored) return; pz.scored = true;
  const exp = 1 / (1 + Math.pow(10, (pz.rating - store.pzRating) / 400));
  store.pzRating = Math.max(400, Math.min(2800, store.pzRating + 32 * ((win ? 1 : 0) - exp)));
  store.pzSeen.push(pz.idx); if (store.pzSeen.length > 2500) store.pzSeen.shift(); persist();
}
function pzCheck(m) {
  const pz = S.pz, exp = pz.moves[pz.i];
  const got = m.from + m.to + (m.promotion || '');
  if (got === exp || S.game.isCheckmate()) {
    pz.i++;
    if (pz.i >= pz.moves.length || S.game.isCheckmate()) { pz.done = true; pzScore(true); S.msg = t('pzSolved') + ' ' + t('rating') + ': ' + Math.round(store.pzRating); S.msgCls = 'ok'; render(); return; }
    S.msg = t('pzRight'); S.msgCls = 'ok'; pz.busy = true; render();
    setTimeout(() => { if (S.pz === pz) pzAuto(); }, 450);
  } else {
    pzScore(false); S.msg = t('pzWrong'); S.msgCls = 'bad'; pz.busy = true; render();
    setTimeout(() => { if (S.pz !== pz) return; S.game.undo(); const h = S.game.history({ verbose: true }); S.last = h.length ? [h[h.length - 1].from, h[h.length - 1].to] : null; pz.busy = false; render(); }, 700);
  }
}
function pzShow() {
  const pz = S.pz; if (!pz || pz.done || pz.busy) return;
  pzScore(false); pz.busy = true; pz.done = true; S.msg = t('pzShown'); S.msgCls = '';
  const step = () => { if (S.pz !== pz || pz.i >= pz.moves.length) { render(); return; } doMoveRaw(uciMove(pz.moves[pz.i])); pz.i++; render(); setTimeout(step, 700); };
  step();
}

/* ---------- render ---------- */
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
function render() {
  const board = $('#board'); if (!board) return;
  const g = S.game, sqs = board.children, flip = S.orient === 'b';
  const targ = new Set(S.targets.map((m) => m.to));
  let kingSq = null;
  if (g.inCheck()) { const b = g.board(); for (const row of b) for (const c of row) if (c && c.type === 'k' && c.color === g.turn()) kingSq = c.square; }
  for (let i = 0; i < 64; i++) {
    const r = Math.floor(i / 8), f = i % 8;
    const file = flip ? 7 - f : f, rank = flip ? r + 1 : 8 - r;
    const sq = FILES[file] + rank, el = sqs[i], p = g.get(sq);
    el.dataset.sq = sq;
    let cls = 'sq ' + ((file + rank) % 2 ? 'l' : 'd');
    if (S.last && (S.last[0] === sq || S.last[1] === sq)) cls += ' last';
    if (S.hint && (S.hint[0] === sq || S.hint[1] === sq)) cls += ' hint';
    if (S.sel === sq) cls += ' sel';
    if (targ.has(sq)) cls += p ? ' cap' : ' dot';
    if (kingSq === sq) cls += ' chk';
    el.className = cls;
    let html = p ? `<div class="pc ${p.color}${p.type}"></div>` : '';
    if (f === 0) html += `<span class="co r">${rank}</span>`;
    if (r === 7) html += `<span class="co f">${FILES[file]}</span>`;
    if (el._h !== html) { el.innerHTML = html; el._h = html; }
  }
  // players + material
  let mat = 0; for (const row of g.board()) for (const c of row) if (c) mat += (c.color === 'w' ? 1 : -1) * VAL[c.type];
  const name = (c) => S.mode === 'bot' ? (c === S.bot ? `${t('computer')} · ${S.level}. ${t('levels')[S.level - 1]}` : t('you')) : (c === 'w' ? t('white') : t('black'));
  const adv = (c) => { const v = c === 'w' ? mat : -mat; return v > 0 ? ` <span class="adv">+${v}</span>` : ''; };
  const top = S.orient === 'w' ? 'b' : 'w', bot = S.orient;
  const dot = (c) => `<span class="dotc ${c} ${g.turn() === c && !S.over ? 'on' : ''}"></span>`;
  if (S.mode === 'puzzle') { $('#ptop').innerHTML = ''; $('#pbot').innerHTML = `${t('rating')}: <b>${Math.round(store.pzRating)}</b> · ${t('puzzles').toLowerCase()} ${S.pz ? S.pz.rating : ''}`; }
  else { $('#ptop').innerHTML = dot(top) + name(top) + adv(top); $('#pbot').innerHTML = dot(bot) + name(bot) + adv(bot); }
  $('#ttl').textContent = S.mode === 'puzzle' ? t('puzzles') : S.mode === 'bot' ? t('playBot') : t('playFriend');
  // status
  let st = '', sc = S.msgCls;
  if (S.mode === 'puzzle') st = S.msg;
  else if (S.over) { st = S.over.big + ' — ' + S.over.small; sc = 'ok'; }
  else if (S.thinking) st = t('thinking');
  else { st = S.mode === 'bot' ? t('yourMove') : (g.turn() === 'w' ? t('whiteMove') : t('blackMove')); if (g.inCheck()) { st += ' · ' + t('check'); sc = 'bad'; } }
  const se = $('#status'); se.textContent = st; se.className = 'status ' + (sc || '');
  // moves
  const h = g.history(); let mv = '';
  if (S.mode !== 'puzzle') for (let i = 0; i < h.length; i += 2) mv += `<span><i>${i / 2 + 1}.</i>${h[i]}${h[i + 1] ? ' ' + h[i + 1] : ''}</span>`;
  const me = $('#moves'); me.innerHTML = mv; me.scrollLeft = me.scrollWidth;
}

/* ---------- boot ---------- */
document.addEventListener('touchstart', () => { if (actx && actx.state === 'suspended') actx.resume(); }, { passive: true });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
home();
