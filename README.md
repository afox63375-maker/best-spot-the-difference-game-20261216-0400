[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/afox63375-maker/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/afox63375-maker/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

# Miro's Double Atlas — Spot the Difference

Entry for the make.fun bounty
[best-spot-the-difference-game-20261216-0400](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

Cartographer Miro drew every plate of his atlas twice — and the copyist who
traced them hid small changes in each twin. Six original plates, all painted
procedurally on canvas with seeded scatter (no image files, no network):
Dawn Bakery Lane, the Clocktower Kite Fair, the Sunken Post Office, a Desert
Caravan Camp, the Frozen Lake Rink, and the Volcano Firefly Jungle finale.
Each twin hides 7 to 12 changes: a clock that tells another hour, a crab
raising the other claw, fireflies gathering into a heart.

## How to play

- The **Original plate** and **The copyist's twin** sit side by side. Click a
  difference in *either* picture: a brass ring with a teal check badge marks
  it on **both**, with a spark burst and a rising chime.
- The HUD always shows the big counters — **N / M found** and **K still
  hiding** — plus the clock with its burn-down bar, score, combo, hearts and
  remaining hints.
- Chain finds without a mistake to raise the combo (each find pays
  100 + 25 per chain step). A wrong click shakes both plates, burns
  5 seconds, costs 50 points and a heart, and breaks the chain.
- Three hints per plate: a breathing teal dashed ring circles one hiding
  difference (costs 75 points). Clearing a plate banks a time bonus of
  10 points per second left and earns 1–3 stars.
- Difficulty rises plate by plate: more differences, subtler tells, less
  time (150s down to 100s). Cleared plates unlock the next and stay
  replayable from the numbered dots; progress is saved in localStorage.
- Keyboard play is first-class: arrows/WASD move the reticle, Enter/Space
  marks, Tab swaps picture, H hint, P pause, R restart, M mute. Pause,
  time-up and atlas-complete overlays included. All sound is synthesised
  with WebAudio — no audio files.

## Screenshots

![Volcano Firefly Jungle, mid-hunt](screenshots/1-cover.jpg)
![Dawn Bakery Lane](screenshots/2-bakery.jpg)
![The Sunken Post Office](screenshots/3-post.jpg)
![Frozen Lake Rink](screenshots/4-rink.jpg)

## Run it

Serve `game/` with any static file server and open `index.html` — it plays
fully offline. To hand the entry in the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` via
`buildDossier` from `vendor/makefun-game.ts`.

## Source layout

- `game/src/art-kit.js` — seeded RNG and shared canvas drawing helpers
- `game/src/scenes.js` — the six plates and their planted differences
- `game/src/paint-scenes.js` — procedural painters, one per plate
- `game/src/game-state.js` — pure round logic (scoring, combo, hearts, stars)
- `game/src/render.js` — plate overlay markers and HUD updates
- `game/src/audio.js` — synthesised WebAudio sounds
- `game/src/main.js` — input, clock loop, overlays, screenshot poses
- `game/styles.css` — the atlas-desk styling
