---
paths:
  - "drawbug.js"
---
# drawbug.js

## Area
Drawing one bug, card thumbnails, leg phase (`posPhase` = stride (phase per px by walk style, `wsOf`) + 2.2 × summed absolute turning; after a turn in place [[left, right] phases + `walk.lw`, amplitudes `walk.la`]; `sysAnimPhase` keeps the turn-in-place shift and turn `walk.ip` out of stride and turning), focus glow (also on a focused corpse)

## Symbols
`drawBugStyled`, `glowCol`, `posPhase`, `sysAnimPhase`, `isGrey`
