# Kura, the Walking City

![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/xeraaGH/kura-the-walking-city/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/xeraaGH/kura-the-walking-city/reward.svg)

Entry for the make.fun bounty **Make the best point and click game**:
https://make.fun/bounty/best-point-and-click-game-20261206-2000

A complete point and click tale on the shell of Kura, a giant turtle who
carries a festival city on her back. She stopped at dawn. Her steering bell
lost its clapper, its rope is frayed, and its pivot squeaks — and supper in
the Blooming Valley depends on Pip, apprentice rain-gardener, mending all
three faults before moonrise.

- **4 painted scenes** — Festival Plaza, Rooftop Greenhouse, Harness Deck,
  Kite Dock above the clouds
- **3 NPCs who remember** — Sinta the baker (rush her and you will apologise),
  Old Tam the gardener (seedlings before sunfruit), Captain Ruma the driver
  (she counts your wrong bell songs)
- **10 pocket items, a 12-step puzzle chain** clued by people and signs,
  never by combining everything with everything
- Labelled hotspots with verb tags, dialogue choices, a hint journal (J),
  WebAudio-synthesised bell partials, bees, splashes and wind chimes,
  autosave, and an ending that reads your deeds back to you

## Play

Serve the static game folder with any static server, or:

```sh
node serve.ts        # http://localhost:8080
```

Click a labelled hotspot to walk there and use it. Click a pocket item, then
a hotspot, to use the item. Keys: A/D walk, E use nearest, Tab cycle
hotspots, Enter use, 1–4 dialogue choices, Space advance, J journal,
H labels, M mute, Shift+R restart.

## Layout

- `game/index.html` + `game/css/style.css` — page shell
- `game/js/paint-plaza.js`, `paint-greenhouse.js`, `paint-harness.js`,
  `paint-rim.js` — one painted scene per file
- `game/js/characters.js` — Pip, Sinta, Tam, Ruma
- `game/js/dialogue.js` — conversations with memory flags
- `game/js/puzzles.js` — hotspots, the twelve-step chain, objectives, hints
- `game/js/inventory.js` — pocket items, painted icons, inventory strip
- `game/js/audio.js` — WebAudio synthesis, no audio files
- `game/js/main.js` — state, render loop, input, journal, save, shot staging
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game (`?shot=1..4` states)

No network requests, no libraries, no build step. MIT licensed.
