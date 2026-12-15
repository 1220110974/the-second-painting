# the-second-painting

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/1220110974/the-second-painting/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/1220110974/the-second-painting/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**The Second Painting** — six beloved paintings, six shameless copies.
Each room hangs the original beside its forgery: circle every difference
before the gallery clock runs out. A dawn harbor, a bakery with a sleeping
cat, an observatory garden, a festival market, a glass reef and a cabin
under the aurora — every scene hand-drawn in canvas shapes, every lie
dealt fresh from a seeded handful of nine, so no two visits hang quite
the same pair.

- **Click** a difference on either painting; found lies get a numbered
  gold ring on both panels and the counter ticks down
- **Combo chain:** find again within six seconds to climb the score
  ladder — and the chime climbs with you
- **Wrong guesses** cost 5 seconds and break the chain; the clock bar
  turns red when the gallery is about to close
- **H** hint (three per room, the curator glances at one corner) ·
  **Z** magnifier loupe · **P** pause · **R** restart · **M** sound
- **Arrow keys / WASD** move a crosshair, **Tab** switches painting,
  **Enter** circles it — the whole hunt plays from the keyboard
- Six rooms of rising difficulty (6→9 differences, tighter clicks,
  shorter clocks), stars for speed and care, progress kept between visits
- No assets and no network: every sprite is canvas shapes, every sound
  is synthesized with WebAudio, and the whole game is static files
  under `game/`

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve the `game/` folder with any static HTTP server and open
`index.html`. Photo mode stages reproducible moments for screenshots:
`index.html?shot=cover`, `?shot=bakery`, `?shot=garden`, `?shot=complete`.

Source layout: `game/src/config.js` (rooms, clocks, scoring), `rng.js`
(seeded deals), `draw.js` (shared brushwork), `scenes/` (one painter per
painting, each with its nine possible lies), `state.js` (the hunt: deal,
combo, hints, mistakes), `render.js` (gallery wall, gilt frames, HUD,
markers, menu, settlement), `input.js`, `audio.js`, `particles.js`,
`main.js` (boot and photo stages). `main.ts` hands the game in;
`vendor/makefun-game.ts` is the make.fun kit library, copied unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
