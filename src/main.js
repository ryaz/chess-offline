import { Chess as C0 } from 'chess.js';
import { LESSONS } from './lessons.js';
import { FreeBoard } from './freeboard.js';
import { play, soundInit } from './sound.js';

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
    title: 'Шахматы', playBot: 'С компьютером', puzzles: 'Задачи', cont: 'Продолжить партию',
    lockHelp: 'Как заблокировать телефон', level: 'Уровень', color: 'Цвет', white: 'Белые', black: 'Чёрные', random: 'Случайно',
    start: 'Начать', back: 'Назад', undo: 'Ход назад', hint: 'Подсказка', flip: 'Перевернуть', newGame: 'Новая игра',
    youWin: 'Вы победили!', youLose: 'Компьютер победил',
    draw: 'Ничья', stalemate: 'Пат', repetition: 'троекратное повторение', material: 'недостаточно фигур', fifty: 'правило 50 ходов',
    mate: 'Мат', thinking: 'Компьютер думает…', yourMove: 'Ваш ход',
    lessons: 'Уроки', progress: 'Прогресс', parents: 'Родителям', soundOn: 'Звук: вкл', soundOff: 'Звук: выкл', restart: 'Заново', next: 'Дальше',
    lsGood: 'Отлично!', lsWrong: 'Не то. Попробуй ещё', lsStars: 'Осталось', lsStuck: 'Нажми «Заново» и попробуй ещё', lsDone: 'Урок пройден!', lsNext: 'Следующий урок', lsAll: 'Все уроки пройдены!', lsStale: 'Это пат, ничья. Попробуй ещё', step: 'шаг',
    today: 'Сегодня', min: 'мин', streak: 'Дней подряд', solved: 'Решено задач', week: 'Минут за 7 дней', byLevel: 'Партии с компьютером', wins: 'Победы', draws: 'Ничьи', losses: 'Поражения', noGames: 'Сыграйте первую партию, и она появится здесь.', accuracy: 'Точность в задачах', change: 'Рейтинг за 7 дней', lsCount: 'Уроки', days: 'дн.',
    pinNew: 'Придумайте PIN для родителей', pinAgain: 'Повторите PIN', pinEnter: 'PIN родителя', pinBad: 'Неверный PIN', pinDiff: 'PIN не совпал, начните заново', pinWait: 'Слишком много попыток. Подождите минуту', pinNote: 'Запомните PIN: восстановить его нельзя. Сбросить можно, только удалив данные игры вместе с прогрессом.',
    limit: 'Время в день', off: 'Нет', pzFirst: 'Сначала задачи', pzFirstNote: 'Сколько задач решить, прежде чем откроется игра с компьютером.', aids: 'Подсказки и ход назад', yes: 'Да', no: 'Нет', maxLevel: 'Ребёнок выбирает уровень', changePin: 'Сменить PIN', extra: '+15 минут сегодня', extraDone: 'Добавлено 15 минут', report: 'Отчёт', settings: 'Настройки',
    upTitle: 'На сегодня всё!', upText: 'Время вышло. Партия сохранена, продолжим завтра.', left: 'Осталось сегодня', needPz: 'Сначала задачи', needPzText: 'Реши ещё, чтобы открыть игру:', goPz: 'К задачам', soon: 'Осталось 5 минут',
    cheer: 'Хорошая битва! С каждой партией ты сильнее.', again: 'Ещё раз', seeBoard: 'Посмотреть доску', eMoves: 'ходов', eTook: 'взято фигур', eWins: 'побед на уровне',
    close: 'Закрыть', computer: 'Компьютер', you: 'Вы', check: 'Шах!',
    pzFind: 'Найдите лучший ход за', pzWhite: 'белых', pzBlack: 'чёрных', pzRight: 'Верно! Продолжайте', pzSolved: 'Решено!',
    pzWrong: 'Не тот ход. Попробуйте ещё', pzShow: 'Решение', pzNext: 'Следующая', rating: 'Рейтинг', pzShown: 'Решение показано', pzLabel: 'задача',
    levels: ['Новичок', 'Ученик', 'Любитель', 'Клубный', 'Опытный', 'Сильный', 'Мастер', 'Максимум'],
    lockTitle: 'Блокировка на этой игре',
    lockIos: '<b>iPhone (Гид-доступ):</b><br>1. Настройки → Универсальный доступ → Гид-доступ → включить и задать код.<br>2. Откройте игру с экрана «Домой».<br>3. Трижды нажмите боковую кнопку (или Home) → «Начать».<br>Выйти: снова трижды нажать и ввести код.',
    lockAndroid: '<b>Android (Закрепление экрана):</b><br>1. Настройки → Безопасность → Закрепление приложений → включить, отметить «Запрашивать PIN».<br>2. Откройте игру, затем «Недавние приложения» → иконка игры → «Закрепить».<br>Выйти: жест «Назад + Недавние» и PIN.',
    install: 'Установка: откройте сайт в Safari (iPhone) или Chrome (Android) → «Поделиться/Меню» → «На экран Домой». Дальше игра работает без интернета.',
  },
  en: {
    title: 'Chess', playBot: 'Play computer', puzzles: 'Puzzles', cont: 'Continue game',
    lockHelp: 'How to lock the phone', level: 'Level', color: 'Color', white: 'White', black: 'Black', random: 'Random',
    start: 'Start', back: 'Back', undo: 'Undo', hint: 'Hint', flip: 'Flip', newGame: 'New game',
    youWin: 'You won!', youLose: 'Computer won',
    draw: 'Draw', stalemate: 'Stalemate', repetition: 'threefold repetition', material: 'insufficient material', fifty: '50-move rule',
    mate: 'Checkmate', thinking: 'Computer is thinking…', yourMove: 'Your move',
    lessons: 'Lessons', progress: 'Progress', parents: 'For parents', soundOn: 'Sound: on', soundOff: 'Sound: off', restart: 'Restart', next: 'Next',
    lsGood: 'Great!', lsWrong: 'Not quite. Try again', lsStars: 'Left', lsStuck: 'Tap Restart and try again', lsDone: 'Lesson complete!', lsNext: 'Next lesson', lsAll: 'All lessons complete!', lsStale: 'That is stalemate, a draw. Try again', step: 'step',
    today: 'Today', min: 'min', streak: 'Day streak', solved: 'Puzzles solved', week: 'Minutes, last 7 days', byLevel: 'Games vs computer', wins: 'Wins', draws: 'Draws', losses: 'Losses', noGames: 'Play a first game and it will show up here.', accuracy: 'Puzzle accuracy', change: 'Rating, last 7 days', lsCount: 'Lessons', days: 'd',
    pinNew: 'Create a parent PIN', pinAgain: 'Repeat the PIN', pinEnter: 'Parent PIN', pinBad: 'Wrong PIN', pinDiff: 'The PINs did not match, start again', pinWait: 'Too many tries. Wait one minute', pinNote: 'Remember this PIN: it cannot be recovered. The only way to reset it is to delete the game data, including progress.',
    limit: 'Time per day', off: 'Off', pzFirst: 'Puzzles first', pzFirstNote: 'How many puzzles to solve before games against the computer open.', aids: 'Hints and undo', yes: 'Yes', no: 'No', maxLevel: 'Child can change the level', changePin: 'Change PIN', extra: '+15 minutes today', extraDone: '15 minutes added', report: 'Report', settings: 'Settings',
    upTitle: 'That is it for today!', upText: 'Time is up. Your game is saved, come back tomorrow.', left: 'Left today', needPz: 'Puzzles first', needPzText: 'Solve this many more to open the game:', goPz: 'Go to puzzles', soon: '5 minutes left',
    cheer: 'Good fight! Every game makes you stronger.', again: 'Try again', seeBoard: 'See the board', eMoves: 'moves', eTook: 'captured', eWins: 'wins at this level',
    close: 'Close', computer: 'Computer', you: 'You', check: 'Check!',
    pzFind: 'Find the best move for', pzWhite: 'White', pzBlack: 'Black', pzRight: 'Correct! Keep going', pzSolved: 'Solved!',
    pzWrong: 'Not that one. Try again', pzShow: 'Solution', pzNext: 'Next', rating: 'Rating', pzShown: 'Solution shown', pzLabel: 'puzzle',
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
const store = Object.assign({ lang: 'en', level: 3, color: 'w', pzRating: 800, pzSeen: [], saved: null, sound: true, days: {}, lessons: {}, pin: null, par: {} }, load());
store.par = Object.assign({ limit: 0, pzFirst: 0, aids: true, pickLevel: true }, store.par);
if (store.saved && store.saved.mode !== 'bot') store.saved = null;
function persist() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
const t = (k) => DICT[store.lang][k];
const L = (pair) => pair[store.lang === 'ru' ? 1 : 0];

/* ---------- daily log ---------- */
function dayKey(back) { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - (back || 0)); const z = (n) => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
const EMPTY = { s: 0, ok: 0, bad: 0, ls: 0, x: 0, g: {} };
function day(back) { return store.days[dayKey(back)] || EMPTY; }
function today() {
  const k = dayKey();
  if (!store.days[k]) {
    store.days[k] = { s: 0, ok: 0, bad: 0, ls: 0, x: 0, g: {}, r0: Math.round(store.pzRating) };
    const ks = Object.keys(store.days).sort(); while (ks.length > 400) delete store.days[ks.shift()];
  }
  return store.days[k];
}
const active = (d) => d.ok + d.ls > 0 || Object.keys(d.g).length > 0;
function streak() { let n = 0, i = active(day(0)) ? 0 : 1; while (i < 400 && active(day(i))) { n++; i++; } return n; }
/* days[k].g[level] = [wins, draws, losses] */
function logGame(res) { const g = today().g; if (!g[S.level]) g[S.level] = [0, 0, 0]; g[S.level][res]++; persist(); }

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

soundInit(() => store.sound);

/* ---------- state ---------- */
const S = {
  mode: null, game: Chess(), orient: 'w', bot: 'b', level: 3,
  sel: null, targets: [], last: null, hint: null, thinking: false, over: null,
  pz: null, ls: null, msg: '', msgCls: '', anim: null, counted: false,
};
const FILES = 'abcdefgh';
const $ = (s) => document.querySelector(s);
const app = () => $('#app');

/* ---------- screens ---------- */
const SND_ON = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
const SND_OFF = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>';
const STAR = '<div class="star"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" fill="#ffc93c" stroke="#b97a00" stroke-width="1.2" stroke-linejoin="round"/></svg></div>';
const lsDoneCount = () => LESSONS.filter((l) => store.lessons[l.id]).length;
const pzLeft = () => Math.max(0, store.par.pzFirst - day(0).ok);
const minLeft = () => Math.ceil((store.par.limit * 60 + day(0).x * 60 - day(0).s) / 60);

function home() {
  engine.stop(); clearFx(); S.mode = null; S.thinking = false;
  const lv = store.level, pick = store.par.pickLevel;
  app().innerHTML = `
  <div class="home">
    <div class="logo"><div class="pc wn"></div><h1>${t('title')}</h1></div>
    ${store.par.limit ? `<div class="left">${t('left')}: <b>${Math.max(0, minLeft())} ${t('min')}</b></div>` : ''}
    ${store.saved ? `<button class="big primary" data-a="continue">${t('cont')}</button>` : ''}
    <div class="duo">
      <button class="tile" data-a="puzzle"><div class="pc wq"></div><b>${t('puzzles')}</b><span>${Math.round(store.pzRating)}</span></button>
      <button class="tile" data-a="lessons"><div class="pc wb"></div><b>${t('lessons')}</b><span>${lsDoneCount()} / ${LESSONS.length}</span></button>
    </div>
    <div class="card">
      <div class="lbl">${t('playBot')}</div>
      <div class="lbl sm">${t('level')}: <b>${lv}. ${t('levels')[lv - 1]}</b></div>
      ${pick ? `<div class="chips">${LEVELS.map((_, i) => `<button class="chip ${i + 1 === lv ? 'on' : ''}" data-lv="${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}
      <div class="lbl sm">${t('color')}</div>
      <div class="chips">${['w', 'r', 'b'].map((c) => `<button class="chip wide ${store.color === c ? 'on' : ''}" data-col="${c}">${c === 'w' ? t('white') : c === 'b' ? t('black') : t('random')}</button>`).join('')}</div>
      <button class="big primary" data-a="bot">${t('start')}</button>
    </div>
    <button class="big" data-a="progress">${t('progress')}</button>
    <div class="row foot">
      <button class="link" data-a="parents">${t('parents')}</button>
      <button class="link" data-a="sound">${store.sound ? t('soundOn') : t('soundOff')}</button>
      <button class="link" data-a="lang">${store.lang === 'ru' ? 'English' : 'Русский'}</button>
    </div>
  </div><div id="modal"></div>`;
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lv) { store.level = +b.dataset.lv; persist(); home(); return; }
    if (b.dataset.col) { store.color = b.dataset.col; persist(); home(); return; }
    const a = b.dataset.a;
    if (a === 'continue') tryBot(true);
    else if (a === 'bot') tryBot();
    else if (a === 'puzzle') startPuzzle();
    else if (a === 'lessons') lessonList();
    else if (a === 'progress') progress();
    else if (a === 'parents') askPin(parents);
    else if (a === 'sound') { store.sound = !store.sound; persist(); home(); play('move'); }
    else if (a === 'modalclose') $('#modal').innerHTML = '';
    else if (a === 'lang') { store.lang = store.lang === 'ru' ? 'en' : 'ru'; persist(); home(); }
  };
}

function tryBot(cont) {
  if (gate()) return;
  if (pzLeft()) {
    if (S.mode) home();
    $('#modal').innerHTML = `<div class="ov"><div class="dlg"><h2>${t('needPz')}</h2><p>${t('needPzText')} <b>${pzLeft()}</b></p><button class="big primary" data-a="puzzle">${t('goPz')}</button><button class="big" data-a="modalclose">${t('close')}</button></div></div>`;
    return;
  }
  if (cont) resume(); else startGame('bot');
}

/* ---------- progress ---------- */
function report() {
  let g = {}, ok = 0, bad = 0;
  Object.keys(store.days).forEach((k) => { const d = store.days[k]; ok += d.ok; bad += d.bad; Object.keys(d.g).forEach((l) => { g[l] = g[l] || [0, 0, 0]; d.g[l].forEach((n, i) => { g[l][i] += n; }); }); });
  const week = [6, 5, 4, 3, 2, 1, 0].map((i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - i); return { m: Math.round(day(i).s / 60), n: d.toLocaleDateString(store.lang, { weekday: 'short' }) }; });
  const top = Math.max(10, ...week.map((w) => w.m)), lv = Object.keys(g).sort((a, b) => a - b);
  let first = null; for (let i = 6; i >= 0 && first === null; i--) if (day(i).r0) first = day(i).r0;
  const diff = first === null ? 0 : Math.round(store.pzRating) - first;
  const tile = (v, l) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`;
  return `
    <div class="stats">
      ${tile(Math.round(day(0).s / 60) + ' ' + t('min'), t('today'))}${tile(streak(), t('streak'))}
      ${tile(ok, t('solved'))}${tile(ok + bad ? Math.round(100 * ok / (ok + bad)) + '%' : '–', t('accuracy'))}
      ${tile(Math.round(store.pzRating) + (diff ? ` <i class="${diff > 0 ? 'up' : 'dn'}">${diff > 0 ? '+' : '−'}${Math.abs(diff)}</i>` : ''), t('change'))}${tile(lsDoneCount() + ' / ' + LESSONS.length, t('lsCount'))}
    </div>
    <div class="card"><div class="lbl">${t('week')}</div>
      <div class="bars">${week.map((w) => `<div class="col"><em>${w.m || ''}</em><div class="barv" style="height:${Math.round(76 * w.m / top)}px"></div><span>${w.n}</span></div>`).join('')}</div>
    </div>
    <div class="card"><div class="lbl">${t('byLevel')}</div>
      ${lv.length ? `<table><tr><th>${t('level')}</th><th>${t('wins')}</th><th>${t('draws')}</th><th>${t('losses')}</th></tr>${lv.map((l) => `<tr><td>${l}. ${t('levels')[l - 1]}</td>${g[l].map((n) => `<td>${n}</td>`).join('')}</tr>`).join('')}</table>` : `<div class="lbl sm">${t('noGames')}</div>`}
    </div>`;
}
const head = (title) => `<div class="bar"><button class="ic" data-a="back" aria-label="${t('back')}">‹</button><div class="ttl">${title}</div><div class="ic"></div></div>`;
function progress() {
  app().innerHTML = `<div class="home">${head(t('progress'))}${report()}</div>`; window.scrollTo(0, 0);
  app().onclick = (e) => { if (e.target.closest('[data-a=back]')) home(); };
}

/* ---------- parents ---------- */
let tries = 0, waitTill = 0;
function pinPad(title, note, cb, back) {
  let v = '';
  app().innerHTML = `<div class="home pin">${head(title)}<div class="dots" id="dots"></div><div class="status" id="pinmsg"></div>
    <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((n) => (n === '' ? '<span></span>' : `<button data-n="${n}">${n}</button>`)).join('')}</div>${note ? `<p>${note}</p>` : ''}</div>`;
  const draw = () => { $('#dots').innerHTML = [0, 1, 2, 3].map((i) => `<i class="${i < v.length ? 'on' : ''}"></i>`).join(''); };
  draw();
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'back') { back(); return; }
    if (v.length >= 4) return;
    v = b.dataset.n === '⌫' ? v.slice(0, -1) : v + b.dataset.n; draw();
    if (v.length === 4) { const x = v; setTimeout(() => { const err = cb(x); if (err) { v = ''; draw(); const m = $('#pinmsg'); m.textContent = err; m.className = 'status bad'; } }, 120); }
  };
}
function leave() { home(); gate(); }
function newPin(done) {
  hideGate();
  const first = (msg) => {
    pinPad(t('pinNew'), t('pinNote'), (a) => { pinPad(t('pinAgain'), '', (b) => { if (a !== b) { first(t('pinDiff')); return null; } store.pin = a; persist(); done(); return null; }, leave); return null; }, leave);
    if (msg) { $('#pinmsg').textContent = msg; $('#pinmsg').className = 'status bad'; }
  };
  first();
}
function askPin(done) {
  if (!store.pin) { newPin(done); return; }
  engine.stop(); S.mode = null; hideGate();
  pinPad(t('pinEnter'), '', (v) => {
    if (Date.now() < waitTill) return t('pinWait');
    if (v !== store.pin) { if (++tries >= 5) { tries = 0; waitTill = Date.now() + 60000; return t('pinWait'); } return t('pinBad'); }
    tries = 0; done(); return null;
  }, leave);
}
function parents(note) {
  const p = store.par;
  const chips = (k, opts) => `<div class="chips">${opts.map(([v, l]) => `<button class="chip wide ${p[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const yn = [[true, t('yes')], [false, t('no')]];
  app().innerHTML = `<div class="home">${head(t('parents'))}
    <div class="card"><div class="lbl">${t('limit')}, ${t('min')}</div>${chips('limit', [[0, t('off')], [15, 15], [30, 30], [45, 45], [60, 60], [90, 90]])}
      ${p.limit ? `<button class="big" data-a="extra">${note || t('extra')}</button>` : ''}
      <div class="lbl">${t('pzFirst')}</div><div class="lbl sm">${t('pzFirstNote')}</div>${chips('pzFirst', [[0, t('off')], [3, 3], [5, 5], [10, 10]])}
      <div class="lbl">${t('maxLevel')}</div>${chips('pickLevel', yn)}
      ${p.pickLevel ? '' : `<div class="chips">${LEVELS.map((_, i) => `<button class="chip ${i + 1 === store.level ? 'on' : ''}" data-lv="${i + 1}">${i + 1}</button>`).join('')}</div>`}
      <div class="lbl">${t('aids')}</div>${chips('aids', yn)}</div>
    <h2>${t('report')}</h2>${report()}
    <button class="big" data-a="help">${t('lockHelp')}</button>
    <button class="link" data-a="pin">${t('changePin')}</button></div>`;
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a, y = window.scrollY;
    if (b.dataset.k) { const v = b.dataset.v; p[b.dataset.k] = v === 'true' ? true : v === 'false' ? false : +v; warned = false; persist(); parents(); window.scrollTo(0, y); }
    else if (b.dataset.lv) { store.level = +b.dataset.lv; persist(); parents(); window.scrollTo(0, y); }
    else if (a === 'extra') { today().x += 15; warned = false; persist(); parents(t('extraDone')); window.scrollTo(0, y); }
    else if (a === 'help') help();
    else if (a === 'pin') newPin(parents);
    else if (a === 'back') leave();
  };
}
function help() {
  app().innerHTML = `<div class="home help">${head(t('lockTitle'))}<p>${t('install')}</p><p>${t('lockIos')}</p><p>${t('lockAndroid')}</p></div>`; window.scrollTo(0, 0);
  app().onclick = (e) => { if (e.target.closest('[data-a=back]')) parents(); };
}

/* ---------- time limit ---------- */
let lastTouch = Date.now(), warned = false, ticks = 0;
['pointerdown', 'touchstart'].forEach((ev) => document.addEventListener(ev, () => { lastTouch = Date.now(); }, { passive: true }));
function hideGate() { const g = $('#gate'); if (g) g.parentNode.removeChild(g); }
function gate() {
  if (!store.par.limit || minLeft() > 0) { hideGate(); return false; }
  if ($('#gate')) return true;
  const g = document.createElement('div'); g.id = 'gate';
  g.innerHTML = `<div class="pc bk"></div><h2>${t('upTitle')}</h2><p>${t('upText')}</p><button class="link">${t('parents')}</button>`;
  g.querySelector('button').onclick = () => askPin(parents);
  document.body.appendChild(g); return true;
}
/* counts only real play: a game, puzzle or lesson on screen and a touch in the last two minutes */
function tick() {
  if (document.hidden) return;
  if ($('#gate')) { gate(); return; }
  if (!S.mode || Date.now() - lastTouch > 120000) return;
  today().s++; if (++ticks % 10 === 0) persist();
  if (!store.par.limit) return;
  if (minLeft() <= 0) { persist(); gate(); } else if (minLeft() <= 5 && !warned) { warned = true; toast(t('soon')); }
}
document.addEventListener('visibilitychange', persist);

/* ---------- effects ---------- */
function toast(text) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = text; document.body.appendChild(d); setTimeout(() => d.parentNode.removeChild(d), 3500); }
function cell(sq) { return $(`[data-sq=${sq}]`); }
function slide(from, to) {
  const a = cell(from), b = cell(to), pc = b && b.querySelector('.pc'); if (!a || !pc) return;
  const x = a.getBoundingClientRect(), y = b.getBoundingClientRect();
  pc.style.transition = 'none'; pc.style.zIndex = 6; pc.style.transform = `translate(${x.left - y.left}px,${x.top - y.top}px)`;
  pc.getBoundingClientRect();
  pc.style.transition = 'transform .2s ease-out'; pc.style.transform = 'none';
  setTimeout(() => { pc.style.zIndex = ''; pc.style.transition = ''; pc.style.transform = ''; }, 230);
}
function animate(m) {
  slide(m.from, m.to);
  const fl = m.flags || '', r = m.from[1];
  if (fl.indexOf('k') >= 0) slide('h' + r, 'f' + r);
  if (fl.indexOf('q') >= 0) slide('a' + r, 'd' + r);
  if (m.captured) {
    const el = cell(fl.indexOf('e') >= 0 ? m.to[0] + r : m.to), g = document.createElement('div');
    g.className = `pc ghost ${m.color === 'w' ? 'b' : 'w'}${m.captured}`; el.appendChild(g); setTimeout(() => { if (g.parentNode) g.parentNode.removeChild(g); }, 300);
  }
}
function shake() { const b = $('#board'); b.classList.remove('shake'); b.getBoundingClientRect(); b.classList.add('shake'); }
function burst(sq) { const el = cell(sq); if (!el) return; const d = document.createElement('div'); d.className = 'burst'; el.appendChild(d); setTimeout(() => { if (d.parentNode) d.parentNode.removeChild(d); }, 700); }
function clearFx() {
  fxTimers.forEach(clearTimeout); fxTimers = [];
  const c = $('.confetti'); if (c) c.parentNode.removeChild(c);
  const b = $('#board'); if (!b) return;
  b.style.transform = ''; b.classList.remove('dusk');
  [].forEach.call(b.querySelectorAll('.wave, .badge'), (e) => e.parentNode.removeChild(e));
  [].forEach.call(b.querySelectorAll('.hop, .fall-l, .fall-r'), (e) => { e.classList.remove('hop', 'fall-l', 'fall-r'); e.style.animationDelay = ''; e.style.animationIterationCount = ''; });
}
/* two paper cannons from the bottom corners, drawn on one canvas so cheap phones keep up */
function confetti() {
  const old = $('.confetti'); if (old) old.parentNode.removeChild(old);
  if (calm()) return;
  const c = document.createElement('canvas'), k = Math.min(window.devicePixelRatio || 1, 1.5), W = window.innerWidth, H = window.innerHeight, x = c.getContext('2d');
  c.className = 'confetti'; c.width = W * k; c.height = H * k; document.body.appendChild(c);
  const col = ['#81b64c', '#ffc93c', '#f4f2e3', '#5fa8e8', '#e8735f'], ps = [];
  for (let i = 0; i < 110; i++) { const l = i % 2, a = (52 + Math.random() * 34) * Math.PI / 180, v = H * (0.75 + Math.random() * 0.75); ps.push({ x: l ? 0 : W, y: H * 0.92, vx: Math.cos(a) * v * (l ? 0.62 : -0.62), vy: -Math.sin(a) * v, r: Math.random() * 6, w: 5 + Math.random() * 5, s: 4 + Math.random() * 8, c: col[i % 5], t: -Math.random() * 0.25 }); }
  let last = Date.now(), life = 0;
  const frame = () => {
    if (!c.parentNode) return;
    const now = Date.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; life += dt;
    x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H);
    ps.forEach((p) => {
      p.t += dt; if (p.t < 0) return;
      const drag = Math.pow(0.35, dt); p.vx *= drag; p.vy = p.vy * drag + H * 0.95 * dt; p.x += p.vx * dt + Math.sin(p.t * p.s) * 0.6; p.y += p.vy * dt;
      if (p.y > H + 20) return;
      const f = Math.cos(p.r + p.t * p.s), a = p.r + p.t * 2; x.setTransform(k * Math.cos(a), k * Math.sin(a), -k * Math.sin(a) * f, k * Math.cos(a) * f, k * p.x, k * p.y);
      x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.w * 0.8, p.w, p.w * 1.6);
    });
    if (life < 5) requestAnimationFrame(frame); else c.parentNode.removeChild(c);
  };
  requestAnimationFrame(frame);
}

function gameShell() {
  const pz = S.mode === 'puzzle', ls = S.mode === 'lesson', aids = store.par.aids;
  const btn = (a, k) => `<button data-a="${a}">${t(k)}</button>`;
  app().innerHTML = `
  <div class="game ${S.mode}">
    <div class="bar"><button class="ic" data-a="${ls ? 'lessons' : 'home'}" aria-label="${t('back')}">‹</button><div class="ttl" id="ttl"></div><button class="ic snd" data-a="sound" aria-label="${store.sound ? t('soundOn') : t('soundOff')}">${store.sound ? SND_ON : SND_OFF}</button></div>
    ${ls ? `<div class="teach" id="teach"></div>` : `<div class="player" id="ptop"></div>`}
    <div class="board" id="board"></div>
    ${ls ? '' : `<div class="player" id="pbot"></div>`}
    <div class="status" id="status"></div>
    ${pz || ls ? '' : `<div class="moves" id="moves"></div>`}
    <div class="tools">${pz ? btn('show', 'pzShow') + btn('flip', 'flip') + btn('next', 'pzNext')
      : ls ? btn('lsrestart', 'restart') + btn('lsnext', 'next')
      : (aids ? btn('undo', 'undo') + btn('hint', 'hint') : '') + btn('flip', 'flip') + btn('new', 'newGame')}</div>
  </div><div id="modal"></div>`;
  const board = $('#board');
  for (let i = 0; i < 64; i++) { const d = document.createElement('div'); d.className = 'sq'; board.appendChild(d); }
  const onDown = (e) => { const sq = e.target.closest('.sq'); if (skipShow()) { e.preventDefault(); return; } if (sq) { e.preventDefault(); tap(sq.dataset.sq); } };
  if (window.PointerEvent) board.addEventListener('pointerdown', onDown);
  else { board.addEventListener('touchstart', onDown, { passive: false }); board.addEventListener('mousedown', onDown); }
  app().onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'home') home();
    else if (a === 'flip') { clearFx(); S.orient = S.orient === 'w' ? 'b' : 'w'; render(); }
    else if (a === 'undo') undo();
    else if (a === 'hint') hint();
    else if (a === 'new') tryBot();
    else if (a === 'sound') { store.sound = !store.sound; persist(); b.innerHTML = store.sound ? SND_ON : SND_OFF; play('move'); }
    else if (a === 'lessons') lessonList();
    else if (a === 'lsrestart') startStep(S.ls.li, S.ls.si);
    else if (a === 'lsnext') lsAdvance();
    else if (a === 'lsnextlesson') startStep(S.ls.li + 1, 0);
    else if (a === 'show') pzShow();
    else if (a === 'next') startPuzzle();
    else if (a === 'modalclose') $('#modal').innerHTML = '';
  };
}

/* ---------- games ---------- */
function startGame(mode, saved) {
  engine.stop();
  if (gate()) return;
  clearFx(); S.msg = ''; S.msgCls = ''; S.mode = mode; S.counted = false; S.anim = null; S.game = Chess(); S.sel = null; S.targets = []; S.last = null; S.hint = null; S.over = null; S.thinking = false;
  S.level = store.level;
  const c = store.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : store.color;
  S.bot = c === 'w' ? 'b' : 'w'; S.orient = c;
  if (saved) {
    S.level = saved.level || S.level; S.bot = saved.bot; S.orient = saved.orient || 'w';
    try { for (const m of saved.moves) S.game.move(m); } catch (e) {}
    const h = S.game.history({ verbose: true }); if (h.length) S.last = [h[h.length - 1].from, h[h.length - 1].to];
  }
  gameShell(); save(); render(); afterMove(true);
}
function resume() { const s = store.saved; if (s) startGame(s.mode, s); else home(); }
function save() {
  if (S.mode === 'bot') {
    store.saved = S.game.isGameOver() ? null : { mode: S.mode, bot: S.bot, level: S.level, orient: S.orient, moves: S.game.history() };
    persist();
  }
}

function playerTurn() {
  if (S.thinking || S.over) return false;
  if (S.mode === 'bot') return S.game.turn() !== S.bot;
  if (S.mode === 'puzzle') return S.pz && !S.pz.busy && !S.pz.done && S.game.turn() === S.pz.side;
  return S.mode === 'lesson' && !S.ls.busy && !S.ls.done;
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

function moved(m) { S.anim = m; play(S.game.inCheck() && !S.game.isCheckmate() ? 'check' : m.captured ? 'capture' : 'move'); }
function doMove(mv) {
  let m;
  try { m = S.game.move(mv); } catch (e) { render(); return null; }
  S.last = [m.from, m.to]; S.hint = null; moved(m);
  if (S.mode === 'lesson') { lsCheck(m); return m; }
  if (S.mode === 'puzzle') { render(); pzCheck(m); return m; }
  save(); render(); afterMove();
  return m;
}

function afterMove(initial) {
  const g = S.game;
  if (g.isGameOver()) { S.over = resultText(); render(); if (!initial) {
      if (!S.counted) { S.counted = true; logGame(S.over.res); }
      endShow();
    } return; }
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
  engine.stop(); clearFx(); S.thinking = false; S.over = null; S.sel = null; S.targets = []; S.hint = null; $('#modal').innerHTML = '';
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
    return { res: winner === S.bot ? 2 : 0, big: winner === S.bot ? t('youLose') : t('youWin'), small: t('mate') };
  }
  let why = t('fifty');
  if (g.isStalemate()) why = t('stalemate'); else if (g.isThreefoldRepetition()) why = t('repetition'); else if (g.isInsufficientMaterial()) why = t('material');
  return { res: 1, big: t('draw'), small: why };
}
/* ---------- the finale ---------- */
const CROWN = '<svg viewBox="0 0 24 24"><path d="M4 17.5h16l1.4-9.6-5 3.6L12 5l-4.4 6.5-5-3.6z" fill="#fff"/></svg>';
const FLAG = '<svg viewBox="0 0 24 24"><path d="M7 3.5v17" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M8.5 5c4-2 5.500 2 9.500.2v7.300c-4 1.800-5.500-2.200-9.500-.2z" fill="#fff"/></svg>';
let fxTimers = [];
const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function kingOf(c) { for (const row of S.game.board()) for (const x of row) if (x && x.type === 'k' && x.color === c) return x.square; return null; }
function pos(sq) { const i = [].indexOf.call($('#board').children, cell(sq)); return [i % 8, Math.floor(i / 8)]; }
/* the beaten king sways, then tips over toward the middle of the board */
function topple(sq) {
  const el = cell(sq), pc = el && el.querySelector('.pc:not(.ghost)'); if (!pc || calm()) return;
  pc.classList.add(pos(sq)[0] < 4 ? 'fall-r' : 'fall-l'); play('fall');
}
function badge(sq, cls, html) { const d = document.createElement('div'); d.className = 'badge ' + cls; d.innerHTML = html; if (pos(sq)[1] === 0) d.style.top = '-6%'; if (pos(sq)[0] === 7) d.style.right = '-4%'; cell(sq).appendChild(d); }
function wave(sq, cls) {
  const [x, y] = pos(sq);
  for (let i = 0; i < 64; i++) { const d = document.createElement('div'), n = Math.sqrt(Math.pow(i % 8 - x, 2) + Math.pow(Math.floor(i / 8) - y, 2)); d.className = 'wave ' + cls; d.style.animationDelay = Math.round(n * 70) + 'ms'; $('#board').children[i].appendChild(d); }
}
function hop(c, sq, times) {
  const [x, y] = pos(sq);
  for (const row of S.game.board()) for (const p of row) if (p && p.color === c) {
    const q = pos(p.square), pc = cell(p.square).querySelector('.pc:not(.ghost)'); if (!pc) continue;
    pc.style.animationDelay = Math.round(Math.sqrt(Math.pow(q[0] - x, 2) + Math.pow(q[1] - y, 2)) * 70) + 'ms'; pc.style.animationIterationCount = times; pc.classList.add('hop');
  }
}
function zoom(sq) {
  const b = $('#board'); if (!sq) { b.style.transform = ''; return; }
  const [x, y] = pos(sq); b.style.transformOrigin = `${x / 7 * 100}% ${y / 7 * 100}%`; b.style.transform = 'scale(1.45)';
}
function endShow() {
  clearFx();
  const o = S.over, at = (ms, fn) => fxTimers.push(setTimeout(() => { if (S.over === o && S.mode === 'bot') fn(); }, ms));
  if (calm()) { at(500, () => { play(['win', 'good', 'lose'][o.res]); showOver(); }); return; }
  if (o.res === 1) {
    const a = kingOf('w'), b = kingOf('b');
    at(350, () => { [a, b].forEach((k) => { badge(k, 'half', '½'); wave(k, 'calm'); }); hop('w', a, 1); hop('b', b, 1); play('good'); });
    at(1900, showOver); return;
  }
  const win = o.res === 0, lost = S.game.turn(), won = lost === 'w' ? 'b' : 'w', k = kingOf(lost), w = kingOf(won);
  at(300, () => zoom(k));
  at(750, () => topple(k));
  at(1750, () => { zoom(null); badge(k, 'lost', FLAG); });
  at(2050, () => {
    badge(w, 'won', CROWN); wave(k, win ? 'gold' : 'calm'); hop(won, k, win ? 3 : 1);
    if (win) { play('win'); confetti(); } else { play('lose'); $('#board').classList.add('dusk'); }
  });
  at(win ? 3700 : 3300, showOver);
}
function skipShow() { const o = S.over; if (!fxTimers.length || !o || $('#modal').innerHTML) return false; clearFx(); play(['win', 'good', 'lose'][o.res]); if (o.res === 0) confetti(); showOver(); return true; }
function showOver() {
  if (!S.over) return;
  fxTimers = [];
  const o = S.over, h = S.game.history({ verbose: true }), me = S.bot === 'w' ? 'b' : 'w', win = o.res === 0;
  const took = h.filter((m) => m.color === me && m.captured).length, moves = Math.ceil(h.length / 2);
  let wins = 0; Object.keys(store.days).forEach((d) => { const g = store.days[d].g[S.level]; if (g) wins += g[0]; });
  const cell3 = (n, l) => `<div><b data-n="${n}">${calm() ? n : 0}</b><span>${l}</span></div>`;
  $('#modal').innerHTML = `<div class="ov sheet"><div class="dlg end ${['win', 'draw', 'loss'][o.res]}">
    <div class="hero">${win ? `<svg class="rays" viewBox="-50 -50 100 100">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M0 0L-7 -50L7 -50Z" transform="rotate(${i * 36})"/>`).join('')}</svg>` : ''}${o.res === 1 ? '<div class="pc wk"></div><div class="pc bk"></div>' : `<div class="pc ${me}k"></div>`}</div>
    <h2>${o.big}</h2><p>${win ? o.small + '!' : o.res === 1 ? o.small : t('cheer')}</p>
    <div class="tri">${cell3(moves, t('eMoves'))}${cell3(took, t('eTook'))}${cell3(wins, t('eWins'))}</div>
    <button class="big primary" data-a="new">${o.res === 2 ? t('again') : t('newGame')}</button><button class="big" data-a="modalclose">${t('seeBoard')}</button></div></div>`;
  if (calm()) return;
  const els = [].slice.call(document.querySelectorAll('.tri b')); let i = 0;
  const id = setInterval(() => { i++; els.forEach((e) => { e.textContent = Math.round(+e.dataset.n * Math.min(1, i / 14)); }); if (i >= 14) clearInterval(id); }, 45);
}

/* ---------- puzzles ---------- */
let PUZ = null;
function startPuzzle() {
  engine.stop();
  if (!PUZ) { fetch('puzzles.json').then((r) => r.json()).then((d) => { PUZ = d; startPuzzle(); }).catch(() => home()); return; }
  if (gate()) return;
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
function doMoveRaw(mv) { const m = S.game.move(mv); S.last = [m.from, m.to]; moved(m); return m; }
function pzScore(win) {
  const pz = S.pz; if (pz.scored) return; pz.scored = true; const d = today(); if (win) d.ok++; else d.bad++;
  const exp = 1 / (1 + Math.pow(10, (pz.rating - store.pzRating) / 400));
  store.pzRating = Math.max(400, Math.min(2800, store.pzRating + 32 * ((win ? 1 : 0) - exp)));
  store.pzSeen.push(pz.idx); if (store.pzSeen.length > 2500) store.pzSeen.shift(); persist();
}
function pzCheck(m) {
  const pz = S.pz, exp = pz.moves[pz.i];
  const got = m.from + m.to + (m.promotion || '');
  if (got === exp || S.game.isCheckmate()) {
    pz.i++;
    if (pz.i >= pz.moves.length || S.game.isCheckmate()) { pz.done = true; pzScore(true); S.msg = t('pzSolved') + ' ' + t('rating') + ': ' + Math.round(store.pzRating); S.msgCls = 'ok'; setTimeout(() => play('good'), 180); render(); burst(m.to); if (S.game.isCheckmate()) setTimeout(() => { if (S.pz === pz && S.mode === 'puzzle') topple(kingOf(S.game.turn())); }, 350); return; }
    S.msg = t('pzRight'); S.msgCls = 'ok'; pz.busy = true; render();
    setTimeout(() => { if (S.pz === pz) pzAuto(); }, 450);
  } else {
    pzScore(false); S.msg = t('pzWrong'); S.msgCls = 'bad'; pz.busy = true; setTimeout(() => play('bad'), 150); render(); shake();
    setTimeout(() => { if (S.pz !== pz) return; S.game.undo(); S.anim = { from: m.to, to: m.from }; const h = S.game.history({ verbose: true }); S.last = h.length ? [h[h.length - 1].from, h[h.length - 1].to] : null; pz.busy = false; render(); }, 700);
  }
}
function pzShow() {
  const pz = S.pz; if (!pz || pz.done || pz.busy) return;
  pzScore(false); pz.busy = true; pz.done = true; S.msg = t('pzShown'); S.msgCls = '';
  const step = () => { if (S.pz !== pz || pz.i >= pz.moves.length) { render(); return; } doMoveRaw(uciMove(pz.moves[pz.i])); pz.i++; render(); setTimeout(step, 700); };
  step();
}

/* ---------- lessons ---------- */
function lessonList() {
  engine.stop(); clearFx(); S.mode = null;
  let nextUp = LESSONS.findIndex((l) => !store.lessons[l.id]);
  app().innerHTML = `<div class="home">${head(t('lessons'))}<div class="lslist">${LESSONS.map((l, i) => `<button class="lsitem ${i === nextUp ? 'cur' : ''}" data-i="${i}"><div class="pc ${l.icon}"></div><b>${L(l.name)}</b>${store.lessons[l.id] ? '<span class="tick">✓</span>' : ''}</button>`).join('')}</div></div>`;
  window.scrollTo(0, 0);
  app().onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a === 'back') home(); else startStep(+b.dataset.i, 0); };
}
function startStep(li, si) {
  engine.stop(); clearFx(); if (gate()) return;
  const st = LESSONS[li].steps[si];
  S.mode = 'lesson'; S.sel = null; S.targets = []; S.last = null; S.hint = null; S.over = null; S.thinking = false; S.anim = null; S.msg = ''; S.msgCls = ''; S.orient = 'w';
  S.game = st.stars ? FreeBoard(st.fen) : Chess(st.fen);
  S.ls = { li, si, st, stars: (st.stars || []).slice(), i: 0, done: false, busy: !!st.pre };
  const ls = S.ls; gameShell(); render();
  if (st.pre) setTimeout(() => { if (S.ls !== ls || S.mode !== 'lesson') return; doMoveRaw(uciMove(st.pre)); ls.busy = false; render(); }, 700);
}
function lsFinish(m) {
  const { li, si } = S.ls; S.ls.done = true; S.msg = t('lsGood'); S.msgCls = 'ok';
  setTimeout(() => play('good'), 180); render(); burst(m.to);
  if (S.game.isCheckmate()) { const ls = S.ls; setTimeout(() => { if (S.ls === ls && S.mode === 'lesson') topple(kingOf(S.game.turn())); }, 350); }
  if (si === LESSONS[li].steps.length - 1) { if (!store.lessons[LESSONS[li].id]) { store.lessons[LESSONS[li].id] = 1; today().ls++; } persist(); }
}
function lsAdvance() {
  const { li, si, done } = S.ls; if (!done) return;
  if (si < LESSONS[li].steps.length - 1) { startStep(li, si + 1); return; }
  const last = li === LESSONS.length - 1; play('win'); confetti();
  $('#modal').innerHTML = `<div class="ov"><div class="dlg"><h2>${last && lsDoneCount() === LESSONS.length ? t('lsAll') : t('lsDone')}</h2>${last ? '' : `<button class="big primary" data-a="lsnextlesson">${t('lsNext')}</button>`}<button class="big" data-a="lessons">${t('lessons')}</button></div></div>`;
}
function lsBack(m, msg) {
  const ls = S.ls; ls.busy = true; S.msg = msg; S.msgCls = 'bad'; setTimeout(() => play('bad'), 150); render(); shake();
  setTimeout(() => { if (S.ls !== ls || S.mode !== 'lesson') return; S.game.undo(); S.anim = { from: m.to, to: m.from }; S.last = null; ls.busy = false; render(); }, 800);
}
function lsCheck(m) {
  const ls = S.ls, st = ls.st, g = S.game;
  if (st.stars) {
    const k = ls.stars.indexOf(m.to); if (k >= 0) { ls.stars.splice(k, 1); play('star'); }
    const n = ls.stars.length + g.enemies();
    if (!n) { lsFinish(m); return; }
    const can = g.board()[0].some((c) => c.color === 'w' && g.moves({ square: c.square }).length);
    S.msg = can ? t('lsStars') + ': ' + n : t('lsStuck'); S.msgCls = can ? '' : 'bad'; render(); return;
  }
  const u = m.from + m.to; let ok;
  if (ls.i) ok = u === st.then[ls.i];
  else if (st.goal) ok = st.goal === 'any' || (st.goal === 'mate' ? g.isCheckmate() : g.inCheck());
  else ok = st.ok.indexOf(u) >= 0;
  if (!ok) { lsBack(m, g.isStalemate() ? t('lsStale') : t('lsWrong')); return; }
  if (!st.then || ls.i >= st.then.length - 1) { lsFinish(m); return; }
  const at = ls.i ? ls.i + 1 : 0; ls.busy = true; S.msg = t('pzRight'); S.msgCls = 'ok'; render();
  setTimeout(() => { if (S.ls !== ls || S.mode !== 'lesson') return; doMoveRaw(uciMove(st.then[at])); ls.i = at + 1; ls.busy = false; render(); }, 800);
}
function lsRender() {
  const { li, si, st, done, stars } = S.ls, l = LESSONS[li], n = l.steps.length;
  $('#ttl').textContent = L(l.name) + (n > 1 ? ` · ${si + 1}/${n}` : '');
  $('#teach').textContent = L(st.t);
  const se = $('#status'); se.textContent = S.msg; se.className = 'status ' + S.msgCls;
  $('.tools [data-a=lsnext]').className = done ? 'go' : 'dim';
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
    if (S.mode === 'lesson' && S.ls.stars.indexOf(sq) >= 0) html += STAR;
    if (f === 0) html += `<span class="co r">${rank}</span>`;
    if (r === 7) html += `<span class="co f">${FILES[file]}</span>`;
    if (el._h !== html) { el.innerHTML = html; el._h = html; }
  }
  if (S.anim) { const m = S.anim; S.anim = null; animate(m); }
  if (S.mode === 'lesson') { lsRender(); return; }
  // players + material
  let mat = 0; for (const row of g.board()) for (const c of row) if (c) mat += (c.color === 'w' ? 1 : -1) * VAL[c.type];
  const name = (c) => (c === S.bot ? `${t('computer')} · ${S.level}. ${t('levels')[S.level - 1]}` : t('you'));
  const adv = (c) => { const v = c === 'w' ? mat : -mat; return v > 0 ? ` <span class="adv">+${v}</span>` : ''; };
  const top = S.orient === 'w' ? 'b' : 'w', bot = S.orient;
  const dot = (c) => `<span class="dotc ${c} ${g.turn() === c && !S.over ? 'on' : ''}"></span>`;
  if (S.mode === 'puzzle') { $('#ptop').innerHTML = ''; $('#pbot').innerHTML = `${t('rating')}: <b>${Math.round(store.pzRating)}</b> · ${t('pzLabel')} ${S.pz ? S.pz.rating : ''}`; }
  else { $('#ptop').innerHTML = dot(top) + name(top) + adv(top); $('#pbot').innerHTML = dot(bot) + name(bot) + adv(bot); }
  $('#ttl').textContent = S.mode === 'puzzle' ? t('puzzles') : t('playBot');
  // status
  let st = '', sc = S.msgCls;
  if (S.mode === 'puzzle') st = S.msg;
  else if (S.over) { st = S.over.big + ' — ' + S.over.small; sc = S.over.res === 0 ? 'ok' : ''; }
  else if (S.thinking) st = t('thinking');
  else { st = t('yourMove'); if (g.inCheck()) { st += ' · ' + t('check'); sc = 'bad'; } }
  const se = $('#status'); se.textContent = st; se.className = 'status ' + (sc || '');
  if (S.mode === 'puzzle') { $('.tools [data-a=next]').className = S.pz && S.pz.done ? 'go' : ''; return; }
  // moves
  const h = g.history(); let mv = '';
  for (let i = 0; i < h.length; i += 2) mv += `<span><i>${i / 2 + 1}.</i>${h[i]}${h[i + 1] ? ' ' + h[i + 1] : ''}</span>`;
  const me = $('#moves'); me.innerHTML = mv; me.scrollLeft = me.scrollWidth;
}

/* ---------- boot ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
setInterval(tick, 1000);
home();
