---
paths:
  - "core.js"
---
# core.js

## Area
Version number (shown by `main.js`), math helpers, stat order `SK` (con str arm agi per), sound effects (volumes `sound.sfx` Sound / `sound.mus` Music 0–1, defaults 0.8 / 0.4, `sound.mv` music variant; bite pitch: 250 Hz enemy, 220 Hz player; landing sound of the fight drop-in; win fanfare, loss falling tone, buy, mating start, bug death, locked tap, active ability one sound per stat `ABIL_SND` max once per 0.3 s), WebAudio music (`MUSIC` loops: peaceful A/B, fight A/B; `musTick` every 100 ms schedules 0.3 s ahead, 1 s cross-fade on a combat state or volume change; the Booker keeps the side it was opened with), polygon path helper, the game's only random source `random` (calls `rng`, swappable for a seeded `seedRng` mulberry32)

## Symbols
`GAME_VERSION` (line 1), `random`, `rng`, `seedRng`, `SFX`, `SFX.land`, `SFX.lose`, `SFX.buy`, `SFX.mate`, `SFX.die`, `SFX.lock`, `SFX.abil`, `ABIL_SND`, `beep`, `MUSIC`, `mus`, `musTick`, `pathPts`, `DEG`, `ease`, `pxRatio`, `raf2`, `twoFinger`, `dot` (filled circle or ellipse)
