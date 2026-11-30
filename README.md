# Tidewrake — cargo is ballast

A pirate game for the make.fun "Make the best pirate game" bounty
(`best-pirate-game-20261130-1000`).

You are Captain Ilsa Karrow of the brig **BRINE MERIDIAN**, sailing the
charted sea of the Six Ports. Cargo is ballast: every crate you load
heels the ship further and bends your cannon arc away from the enemy.
Load deep at Copperlaw Reach, then dump cargo mid-battle to level your
guns and take the CRIMSON SLOOP's prize.

## The run (canon)

- Start: GOLD 1,240 · CACAO 12 · POWDER 8 · CREW 24 · HULL 100% ·
  HEEL 14° · SPEED 9.2 kn · WIND NW 14 kt.
- Port: buy CACAO +12 → GOLD 1,060 · HEEL 20° · SPEED 7.8 kn.
- Battle: the sloop fires first (−69, HULL 31%) · dump 6 crates →
  HEEL 9° · SPEED 8.4 kn · WIND W 18 kt · broadside −29 ×2, enemy
  HULL 42%, prize +1,400g → GOLD 2,460.
- Tally: START 1,240 − PORT 180 + PRIZE 1,400 + CARGO SOLD 640
  − WAGES 240 = FINAL GOLD 2,860.

## Play

- `A` / `D` — helm (heel responds at once, speed follows)
- `Enter` — sail to port · buy the picked offer · sail on · tally
- `1` / `2` / `3` — pick CACAO / POWDER / CREW at port (or click a card)
- `C` — dump cargo to level the guns
- `Space` — fire a broadside (only once the guns are level)
- `R` — new voyage from the tally

## Run it

```sh
node serve.ts            # http://localhost:8080
```

`?shot=1..4&seed=1` stages each of the four screenshots. No network
requests; everything is static files under `game/`.

## Files (13, one job each)

- `game/index.html` — canvas, input, loop, text state
- `game/src/drawkit.js` — canvas primitives only
- `game/src/treasury.js` — prices, wages, prize rate, ledger arithmetic
- `game/src/voyage.js` — the canon state machine (pure logic)
- `game/src/seachart.js` — charted sea, sky, isles, 6-port chart
- `game/src/ships.js` — brig + sloop (gold trim, masthead flag)
- `game/src/gunnery.js` — cannon arcs, target rings, flash, crates
- `game/src/hud.js` — HUD panels, BALLAST gauge, pills, banners
- `game/src/windrose.js` — the true compass
- `game/src/wake.js` — wake, heading arrow, course line
- `game/src/voyagepaint.js` — shots 1–3 staging + composition
- `game/src/debrief.js` — tally arithmetic (pure logic)
- `game/src/debriefpaint.js` — shot 4 painting (ledger + graphs)
