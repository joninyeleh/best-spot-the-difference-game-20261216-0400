# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/joninyeleh/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/joninyeleh/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# The Midnight Museum — Spot the Difference

A forger slipped into five museum galleries tonight and repainted **46 details**.
Compare each original with its forgery and click every change — on either
picture — before the guard returns.

![Mid-game in the Space Wing: five changes ringed, five still hidden](screenshots/1-cover.jpg)

## How to play

- **Click / tap** a difference on either panel; a ring marks it on both.
- Five hand-drawn procedural galleries: the Grand Hall, the Dinosaur Wing,
  the Ocean Gallery, the Space Wing, and the Planetarium finale
  (8, 9, 9, 10, and 10 differences — 46 in all, growing trickier).
- Each gallery is timed. A wrong click costs **5 seconds and 50 points** and
  breaks your streak; chained finds earn combo points.
- **Hint** (3 per gallery, −75 points) pulses a golden ring near a hidden
  change. **Pause**, **restart**, and **mute** are in the footer.
- Keyboard play: arrow keys / WASD move a crosshair, **Tab** switches picture,
  **Space** marks, **H** hint, **P** pause, **R** restart, **M** mute.
- Clear a gallery for a time bonus and a star rating; clear all five to close
  the case. Panels stack on narrow screens and clicks stay exact.
- Synthesised WebAudio sound effects, confetti, floating score text — no
  external assets and no network requests; everything is drawn in canvas.

![The Grand Hall](screenshots/2-grand-hall.jpg)
![The Ocean Gallery](screenshots/3-ocean-gallery.jpg)
![The Planetarium](screenshots/4-planetarium.jpg)

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

The game is static files under `game/` with no build step. `main.ts` is the
make.fun program/v1 hand-in: it copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored
`vendor/makefun-game.ts` library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` + `game/style.css` — page shell and museum styling
- `game/src/scenes.js` — the five galleries and their planted differences
- `game/src/paint.js` — shared canvas drawing helpers
- `game/src/main.js` — game flow, scoring, timer, input, overlays
- `game/src/audio.js` — tiny WebAudio synth
- `screenshots/` — real 1280×720 renders taken mid-game in Chromium

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
