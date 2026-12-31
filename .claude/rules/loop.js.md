---
paths:
  - "loop.js"
---
# loop.js

## Area
Simulation loop, speed, last-kill slow motion (`slowT` 600 real ms at 0.3×, set in `checkFightEnd`, win and loss, also MC steps), box screen shake (`shake`, panic only), box backdrop (drawn after `boxFollow`; clears the canvas margin, fight or peaceful background when `drawBg` is ready, else the plain dark backdrop), small box frame (orange in a fight / blue in peace) drawn after the bugs in `simLoop`, fight drop-in phase (`fightMs` < 0: drop `dropMs` = jump dur, landing sound; landing sound also for a designed bug during the fight; legs in / out after landing `DROP_LEG` [80, 500] ms; no AI, fight timer or fight-end check before the last landing); one frame `drawFrame`; waits while the loading screen runs; `frameMs` = smoothed frame time for the Dev FPS label

## Symbols
`slowT`, `shake`, `dropMs`, `DROP_LEG`, `tick(dt, fight)` = one simulation step, sole countdown of `actT` (paused during a tiger stop; walk timer end → `walkEnd`), `hitT` and `biteT`, `simLoop`, `drawBoxBackdrop`, `drawFrame`, `frameMs`
