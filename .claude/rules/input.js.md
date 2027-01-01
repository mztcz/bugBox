---
paths:
  - "input.js"
---
# input.js

## Area
Hit-testing under the finger (placing food (only inside the box area, in a fight paid by `dropPay`) sets `tutFed`; young by `youngR`, obstacles by capsule, screen px / `boxS` minus `boxOX` `boxOY`, `boxPt`), dragging (shared start `dragAt`; in a fight a held bug only shows its card (`drag.fix`), it is not moved and may walk away), two-finger pinch zoom (`pts`, `pinch`, `boxView`), held bug card (`holdCard`: shown after `HOLD_MS` 250 ms still at the grab or 0.5 s still after a move, still = within `DRAG_SLOP` 8 screen px, stays until release; also for Find a bug), obstacle rotation by circling

## Symbols
`boxPt`, `pts`, `pinch`, `nearest`, `obstacleAt`, `draggableAt`, `dragAt`, `holdCard`, `dragStart`, `dragMove`, `endDrag`
