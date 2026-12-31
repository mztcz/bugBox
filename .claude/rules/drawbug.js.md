---
paths:
  - "drawbug.js"
---
# drawbug.js

## Area
Drawing one bug, card thumbnails, leg phase (`posPhase` = stride (phase per px by walk style, `wsOf`) + 2.2 × summed absolute turning; after a turn in place [[left, right] phases + `walk.lw`, amplitudes `walk.la`]; `sysAnimPhase` keeps the turn-in-place shift and turn `walk.ip` out of stride and turning), focus glow (also on a focused corpse); bug pictures on cards (`bugCardH`, filled in one by one by `cardQ`; Species: `drawKindCard` = every bug at exactly 2× its natural size, the overflow is cut off, front end at least 5 px from the top and right edge, raid / world boss (size 3) placed by its eyes), cracks by HP (`crackCfg`)

## Symbols
`drawBugStyled`, `glowCol`, `posPhase`, `sysAnimPhase`, `isGrey`, `crackCfg`, `bugCardH`, `drawKindCard`, `cardQ`, `cardStep`
