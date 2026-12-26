/* Interactive lessons. Text is [English, Russian].
   Step kinds:
   - stars: only white moves; collect every star and capture every black piece
   - ok:    list of accepted moves; `then` = [reply, move, reply, move...] played after it
   - goal:  'mate' | 'check' | 'any' - any legal move that reaches the goal
   - pre:   move the opponent plays first */
export const LESSONS = [
  { id: 'rook', icon: 'wr', name: ['The rook', 'Ладья'], steps: [
    { fen: '8/8/8/8/8/8/8/R7', stars: ['a6', 'f6'], t: ['The rook moves in straight lines, as far as it wants. Collect the stars!', 'Ладья ходит по прямой на сколько угодно клеток. Собери звёзды!'] },
    { fen: '8/8/8/8/4R3/8/8/8', stars: ['b4', 'b7', 'g7'], t: ['Up, down, left, right. Get all three stars.', 'Вверх, вниз, влево, вправо. Собери все три звезды.'] },
    { fen: '8/8/8/8/P7/8/8/R7', stars: ['c8', 'h8'], t: ['The rook cannot jump over pieces. Go around the pawn!', 'Ладья не прыгает через фигуры. Обойди пешку!'] },
  ] },
  { id: 'bishop', icon: 'wb', name: ['The bishop', 'Слон'], steps: [
    { fen: '8/8/8/8/8/8/8/2B5', stars: ['g5', 'd8'], t: ['The bishop moves diagonally, as far as it wants.', 'Слон ходит по диагонали на сколько угодно клеток.'] },
    { fen: '8/8/8/8/8/8/8/2B2B2', stars: ['a6', 'c8', 'h6', 'f8'], t: ['A bishop always stays on its own color. Use both bishops!', 'Слон всегда остаётся на своём цвете. Используй обоих слонов!'] },
  ] },
  { id: 'queen', icon: 'wq', name: ['The queen', 'Ферзь'], steps: [
    { fen: '8/8/8/8/8/8/8/3Q4', stars: ['d7', 'g4', 'b4'], t: ['The queen moves like a rook and a bishop together. She is the strongest piece!', 'Ферзь ходит и как ладья, и как слон. Это самая сильная фигура!'] },
    { fen: '8/8/8/8/8/8/8/3Q4', stars: ['a4', 'e8', 'h5', 'e2'], t: ['Four stars, and four moves are enough. Can you do it?', 'Четыре звезды, и хватит четырёх ходов. Получится?'] },
  ] },
  { id: 'king', icon: 'wk', name: ['The king', 'Король'], steps: [
    { fen: '8/8/8/8/8/8/8/4K3', stars: ['e2', 'f3', 'g4'], t: ['The king moves one square in any direction.', 'Король ходит на одну клетку в любую сторону.'] },
    { fen: '8/8/8/8/4K3/8/8/8', stars: ['d5', 'c5', 'c4', 'd3'], t: ['The king is slow, but he is the most important piece. Lose him and you lose the game.', 'Король медленный, но самый важный. Потеряешь его, и игра проиграна.'] },
  ] },
  { id: 'knight', icon: 'wn', name: ['The knight', 'Конь'], steps: [
    { fen: '8/8/8/8/8/8/8/1N6', stars: ['c3', 'e4', 'f6'], t: ['The knight moves in an L shape: two squares, then one to the side.', 'Конь ходит буквой Г: две клетки прямо и одна вбок.'] },
    { fen: '8/8/8/2PPP3/2PNP3/2PPP3/8/8', stars: ['e6', 'g7'], t: ['The knight is the only piece that can jump over others. Jump out!', 'Только конь умеет прыгать через фигуры. Выпрыгни!'] },
  ] },
  { id: 'pawn', icon: 'wp', name: ['The pawn', 'Пешка'], steps: [
    { fen: '8/8/8/8/8/8/4P3/8', stars: ['e4', 'e5'], t: ['A pawn moves one square forward. On its first move it can go two.', 'Пешка ходит на одну клетку вперёд. Первым ходом может на две.'] },
    { fen: '8/1n6/2p5/3p4/4P3/8/8/8', stars: [], t: ['Pawns capture diagonally. Capture everything!', 'Бьёт пешка наискосок. Съешь всех!'] },
    { fen: '8/8/P7/8/8/8/8/8', stars: ['a8'], t: ['A pawn that reaches the end becomes another piece. Pick a queen!', 'Пешка, дошедшая до края, превращается в другую фигуру. Выбери ферзя!'] },
  ] },
  { id: 'value', icon: 'bq', name: ['What to capture', 'Что брать'], steps: [
    { fen: '6k1/5ppp/8/1q1n4/8/2N5/5PPP/6K1 w - - 0 1', ok: ['c3b5'], t: ['Pawn 1, knight 3, bishop 3, rook 5, queen 9. Capture the most valuable piece!', 'Пешка 1, конь 3, слон 3, ладья 5, ферзь 9. Возьми самую ценную фигуру!'] },
    { fen: '6k1/5ppp/n2p4/4n3/8/8/4QPPP/6K1 w - - 0 1', ok: ['e2a6'], t: ['One knight is protected by a pawn, the other is not. Take the free one!', 'Одного коня защищает пешка, другого никто. Возьми беззащитного!'] },
  ] },
  { id: 'check', icon: 'bk', name: ['Check', 'Шах'], steps: [
    { fen: '4k3/8/8/8/8/8/8/R5K1 w - - 0 1', goal: 'check', t: ['Attacking the king is called check. Give check with the rook!', 'Нападение на короля называется шах. Дай шах ладьёй!'] },
    { fen: '6k1/8/8/8/6N1/8/8/6K1 w - - 0 1', goal: 'check', t: ['Now give check with the knight.', 'Теперь дай шах конём.'] },
  ] },
  { id: 'escape', icon: 'wk', name: ['Escaping check', 'Защита от шаха'], steps: [
    { fen: '4r1k1/8/8/8/8/8/3P1P2/4K3 w - - 0 1', goal: 'any', t: ['You are in check! First way out: move the king to a safe square.', 'Тебе шах! Первый способ: уйти королём на безопасную клетку.'] },
    { fen: '4r1k1/8/8/8/8/2N5/3P1P2/3QKR2 w - - 0 1', goal: 'any', t: ['Second way: block the check with another piece.', 'Второй способ: закрыться другой фигурой.'] },
    { fen: '6k1/8/8/4r3/8/8/1B1P1P2/3QKR2 w - - 0 1', ok: ['b2e5'], t: ['Third way, often the best: capture the attacker!', 'Третий способ, часто лучший: съесть того, кто напал!'] },
  ] },
  { id: 'mate', icon: 'wq', name: ['Checkmate', 'Мат'], steps: [
    { fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', goal: 'mate', t: ['Checkmate is a check with no escape. You win! The king is stuck behind his pawns.', 'Мат это шах, от которого нет спасения. Победа! Король заперт своими пешками.'] },
    { fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', goal: 'mate', t: ['One rook guards the row, the other gives mate.', 'Одна ладья держит ряд, другая ставит мат.'] },
    { fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', goal: 'mate', t: ['The king is trapped by his own pieces. Who can jump in?', 'Короля заперли свои же фигуры. Кто может запрыгнуть?'] },
    { fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', goal: 'mate', t: ["The famous Scholar's Mate. Find the weak square next to the king!", 'Знаменитый детский мат. Найди слабую клетку рядом с королём!'] },
  ] },
  { id: 'stale', icon: 'bk', name: ['Stalemate trap', 'Ловушка: пат'], steps: [
    { fen: '7k/8/6K1/8/8/8/8/5Q2 w - - 0 1', goal: 'mate', t: ['If the king is not in check but has no moves, it is stalemate: a draw! Give checkmate, not stalemate.', 'Если шаха нет, а ходить нечем, это пат, то есть ничья! Поставь мат, а не пат.'] },
  ] },
  { id: 'castle', icon: 'wr', name: ['Castling', 'Рокировка'], steps: [
    { fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', ok: ['e1g1'], t: ['Castling hides the king and brings out the rook. Tap the king, then move him two squares right.', 'Рокировка прячет короля и выводит ладью. Нажми на короля и сдвинь его на две клетки вправо.'] },
    { fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', ok: ['e1c1'], t: ['Now castle to the long side: two squares left. It only works if king and rook have not moved.', 'Теперь в длинную сторону: на две клетки влево. Можно, только если король и ладья ещё не ходили.'] },
  ] },
  { id: 'ep', icon: 'wp', name: ['En passant', 'Взятие на проходе'], steps: [
    { fen: '4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1', pre: 'd7d5', ok: ['e5d6'], t: ['A pawn jumped two squares and landed next to yours. Capture it as if it moved only one!', 'Пешка прыгнула на две клетки и встала рядом с твоей. Бей её так, будто она шагнула на одну!'] },
  ] },
  { id: 'opening', icon: 'wn', name: ['Starting a game', 'Начало партии'], steps: [
    { fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', ok: ['e2e4', 'd2d4'], t: ['Rule 1: take the center. Move a central pawn two squares.', 'Правило 1: занимай центр. Двинь центральную пешку на две клетки.'] },
    { fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', ok: ['g1f3', 'b1c3'], t: ['Rule 2: bring out your knights, toward the center.', 'Правило 2: выводи коней, ближе к центру.'] },
    { fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', ok: ['f1c4', 'f1b5'], t: ['Rule 3: bring out your bishop to an active square.', 'Правило 3: выведи слона на активное поле.'] },
    { fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', ok: ['e1g1'], t: ['Rule 4: castle early to keep your king safe.', 'Правило 4: рокируйся пораньше, чтобы король был в безопасности.'] },
  ] },
  { id: 'fork', icon: 'wn', name: ['Fork', 'Вилка'], steps: [
    { fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', ok: ['d5c7'], then: ['e8d7', 'c7a8'], t: ['A fork attacks two pieces at once. Attack the king and the rook together!', 'Вилка это нападение сразу на две фигуры. Напади на короля и ладью!'] },
    { fen: '6k1/8/2n1n3/8/3P4/8/8/7K w - - 0 1', ok: ['d4d5'], then: ['c6e5', 'd5e6'], t: ['Even a small pawn can fork two knights.', 'Даже маленькая пешка может поставить вилку двум коням.'] },
  ] },
  { id: 'pin', icon: 'wb', name: ['Pin', 'Связка'], steps: [
    { fen: '4k3/3q4/8/8/P7/8/8/4KB2 w - - 0 1', ok: ['f1b5'], then: ['d7b5', 'a4b5'], t: ['A pinned piece cannot run away, because the king is behind it. Pin the queen!', 'Связанная фигура не может убежать: за ней король. Свяжи ферзя!'] },
    { fen: '4k3/8/3p4/4n3/8/8/5P2/4R1K1 w - - 0 1', ok: ['f2f4'], then: ['e8d7', 'f4e5'], t: ['The knight is pinned by your rook. Attack it with a pawn!', 'Конь связан твоей ладьёй. Напади на него пешкой!'] },
  ] },
  { id: 'skewer', icon: 'wr', name: ['Skewer', 'Сквозной удар'], steps: [
    { fen: '4q3/8/8/4k3/8/8/8/R5K1 w - - 0 1', ok: ['a1e1'], then: ['e5d6', 'e1e8'], t: ['Check the king. When he steps away, take what is behind him!', 'Дай шах. Король отойдёт, и ты возьмёшь то, что за ним!'] },
    { fen: '6q1/8/8/3k4/8/8/8/1B5K w - - 0 1', ok: ['b1a2'], then: ['d5d6', 'a2g8'], t: ['The same trick with the bishop, on a diagonal.', 'Тот же приём слоном, по диагонали.'] },
  ] },
  { id: 'disc', icon: 'wn', name: ['Discovered attack', 'Вскрытый удар'], steps: [
    { fen: '4k3/8/8/8/q3N3/8/8/4R1K1 w - - 0 1', ok: ['e4c3', 'e4c5'], t: ['Move the knight and the rook gives check. Pick a square where the knight also attacks the queen!', 'Отойди конём, и ладья даст шах. Выбери клетку, с которой конь ещё и нападает на ферзя!'] },
  ] },
];
