# Offline Chess (PWA)

Runs on iPhone (Safari, iOS 11.3+) and Android (Chrome) with no internet after the first load.

Live: https://ryaz.github.io/chess-offline/
Page for parents: https://ryaz.github.io/chess-offline/parents/ (the support button address is `SUPPORT_URL` at the bottom of `parents/index.html`)

## Features
- Play the computer: 8 levels (Stockfish 10, ~370 KB WebAssembly), choose color, undo, hint.
- 18 interactive lessons, from how pieces move to forks, pins and discovered attacks.
- ~2,900 Lichess puzzles (rated 400–2400) with a personal puzzle rating.
- Progress: play time, day streak, puzzle accuracy and rating, wins by level.
- For parents (PIN): daily time limit, puzzles before games, fixed level, hints on/off.
- Everything stays on the device: no account, ads or tracking in the game. Only the page for parents counts visits, without cookies (PostHog).
- Game is saved automatically. English UI (Russian available via the toggle).

## Install on a phone
1. Open the link in Safari (iPhone) or Chrome (Android).
2. Share → "Add to Home Screen" (iPhone) / ⋮ menu → "Add to Home screen" (Android).
3. Launch once from the icon while online; after that it works in airplane mode.

## Lock the phone to the game
- iPhone: Settings → Accessibility → Guided Access. In the game, triple-click the side button → Start.
- Android: Settings → Security → App pinning (with PIN). A full kiosk with no way out needs a native wrapper (Device Owner) — next step.

## Hosting
Served by GitHub Pages from the `main` branch root. HTTPS is required for offline caching.
Local check: `python3 -m http.server` in this folder.

## Build
`npm install`, then `npm run build` (writes `app.js`) and `npm test` (checks every lesson). Bump `CACHE` in `sw.js` with each release.

## Licenses
The app is GPL-3.0, see `LICENSE`. The engine is [Stockfish.js](https://github.com/nmrugg/stockfish.js) 10 (GPL-3.0), used unmodified. The piece set (`pieces.css`) is original and drawn for this app. Puzzles: Lichess database, CC0. chess.js: BSD-2.
