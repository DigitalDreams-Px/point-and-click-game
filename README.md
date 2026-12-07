# The Lantern Keeper's Last Night

[![Bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/DigitalDreams-Px/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/DigitalDreams-Px/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure game, built for the
[best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
It runs entirely from static files in `game/` — no build step, no network
requests, no libraries. Open `game/index.html` in a desktop browser (or serve
`game/` with any static server) and play with mouse and keyboard.

## The story

Mira is the lighthouse keeper, and tonight is her last night on the job. A
storm is coming in off the sea, the lamp is dark, and the lighthouse door has
not opened in forty years. Light the lantern, then unlock the door, before the
storm eats the sky.

## How to play

- **Click a glowing spot** (dashed ring) and Mira walks there; when she
  arrives, the verb answers at once — walking and using are one gesture.
- **Three hotspots:** the brass lantern on its crate, the lighthouse door,
  and Captain Beak, the old gull on the fence.
- **Inventory strip (Satchel):** two objects — a **brass key** and an **oil
  can**. Click an item (or press `1` / `2`) to select it, then click a
  hotspot to use it there.
- **The puzzle, in story order:** the lantern is dry, so use the **oil can**
  on it first. Then the door's keyhole can be found in the light — use the
  **brass key** on the door to open it and win.
- **Captain Beak remembers what you did:** his lines change after you oil
  the lantern, and again after you win.
- **Keyboard:** `Tab` cycles the hotspots, `Enter` goes to the focused one,
  `1` / `2` select inventory items, `Esc` closes the dialogue, `R` restarts.
- Hovering a hotspot shows its name and verb, and the cursor changes to a
  pointer — the cursor always says what will answer back.

## What is in the game

- A painted dusk scene, drawn on canvas in code: striped lighthouse, moonlit
  sea, cliff-top grass, and Mira herself — red coat, yellow scarf, dark hair,
  readable by silhouette.
- A dialogue box with a named speaker for every line.
- Small WebAudio cues made in code (click, pour, unlock, squawk, win
  arpeggio) — no audio files.
- A win state: the door swings open, the great lamp's beam sweeps the sea,
  and a banner celebrates the lit light, with a play-again button.

## Files

- `game/index.html` — the page; `game/style.css` — presentation.
- `game/src/config.js` — layout, hotspots, dialogue lines (data only).
- `game/src/state.js` — game state (inventory, flags, Mira's position).
- `game/src/scene.js` — the painted scene, drawn on canvas.
- `game/src/input.js` — mouse and keyboard, hotspot hit-testing, cursor.
- `game/src/dialogue.js` — the dialogue box and the gull's memory.
- `game/src/audio.js` — tiny WebAudio cues.
- `game/src/main.js` — the loop, walk-and-use flow, puzzle, win.
- `game/src/shots.js` — screenshot presets (`?shot=start|play|end`) that pose
  fixed moments of the real game for the maker's screenshots.
- `main.ts` — the hand-in program (Node 22, stdlib only): copies `game/` and
  `screenshots/` to `/output` and writes `dossier.json` with the kit's
  vendored `vendor/makefun-game.ts`.
- `screenshots/` — three real renders of the game's own code in a browser:
  `1-start.jpg` (cover), `2-play.jpg`, `3-end.jpg`.

## Screenshots

1. **1-start.jpg** — the opening: Mira on the cliff, intro line, both items
   in the satchel, all three hotspots glowing.
2. **2-play.jpg** — mid-play: the lantern lit and glowing, the oil can spent,
   Captain Beak answering with his after-oil line.
3. **3-end.jpg** — won: the door open, the beam sweeping the sea, the win
   banner up.

## License

MIT — see `LICENSE`.
