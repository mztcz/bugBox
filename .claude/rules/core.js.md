---
paths:
  - "core.js"
---
# core.js

## Area
Version number (shown by `main.js`), math helpers, stat order `SK` (con str arm agi per), sound effects (volumes `sound.sfx` Sound / `sound.mus` Music 0–1, defaults 0.8 / 0.4, `sound.mv` music style 0–4 = A–E, `sound.n` count of sounds started; most sounds come from Beetle Box: `sfx` wraps `tone` / `hiss` (env `sfxEnv`), one of a kind max every 45 ms, output `sfxOut` with a compressor; `buy`, `mate`, `lock` and the CON / STR / ARM / PER ability sounds `ABIL_SND` stay beeps, AGI abilities = `jump`), WebAudio music (`MUSIC[side][sound.mv]` = [s per step, f(step, start)]: A, B = `loop` of beeps, C–E = `track` from Beetle Box with its own loudness; `sndOut` / `sndK` = where and how loud the next tones play; `musTick` every 100 ms schedules 0.3 s ahead, 1 s cross-fade on a combat state or volume change; the Booker keeps the side it was opened with), polygon path helper, the game's only random source `random` (calls `rng`, swappable for a seeded `seedRng` mulberry32)

## Symbols
`GAME_VERSION` (line 1), `random`, `rng`, `seedRng`, `SFX` (bite crit block spray dig die land jump feed hatch sell win lose piston knock tap buy mate lock abil), `sfx`, `sfxEnv`, `sndInit`, `sndOut`, `sndK`, `tone`, `hiss`, `midi`, `loop`, `track`, `ABIL_SND`, `beep`, `MUSIC`, `mus`, `musTick`, `pathPts`, `DEG`, `ease`, `pxRatio`, `raf2`, `twoFinger`, `dot` (filled circle or ellipse)
