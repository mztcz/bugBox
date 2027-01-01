---
paths:
  - "cards.js"
---
# cards.js

## Area
Bug cards (Shop/lab/Booker/result; HP colour by quarters: 75+ green, 50+ yellow, 25+ orange, else red; rows: name (white) stars (tier colour) label / tier role (`bug.role`, no dot) in tier colour / G L · K/F (L = Line = min parent generation + 1, `bug.line`, old bugs show G) / mated or young (`juv`, same purple) / away fights left / 🥩 🛡️ pending fight items / price; name and info left, image with the HP bar above it right (60 % of the image width, from 25 %), both from the card top), shared owned-bug card `bugCard` (Booker, held bug in the box, Lab), Lab card with kill button `labCard` (tap the skull = kill, hold it 0.5 s = `opts.onHold`), HP bars, kill effects `culled` (sound, achievements, sets `run.end`), live HP (`liveHp`: a live bug shows at least 1 HP, only a dead bug 0), HP bars of the held card and the result cards follow the live HP every frame (`liveBars`), focus line (stats + grey stat sum in brackets, act or Dead at 0 HP, Style: style name), blue flash (optional hold length), blocked tap (`blocked`: blue flash + lock sound + optional toast), full-screen tier colour flash 0.35 s on a new tier (`screenFlash`), toast text; with the Species graphics a light gradient and a 1 px frame in the colour of the card border behind the bug picture (`bugCardH` in drawbug.js); Trait in orange (◆) before the abilities

## Symbols
`makeBugCard`, `bugCard`, `labCard`, `culled`, `gkfLine`, `hpBar`, `drawHpBar`, `liveBars`, `inspectLine`, `toast`, `flashBlocked`, `blocked`, `screenFlash`, `genLine`
