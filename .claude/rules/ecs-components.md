---
paths:
  - "ecs.js"
  - "bug.js"
  - "move.js"
  - "mate.js"
  - "combatai.js"
  - "abilities.js"
  - "drawbug.js"
  - "render.js"
  - "loop.js"
  - "input.js"
  - "fight.js"
  - "box.js"
---
# ECS component fields
`pos` = only `x y dir`. `walk` also holds stuck, drag and leg-animation state (`stride`, `top`, `dropStuck`), mating/love-bite pair `pair`, touches `touch`, love-bite prep `prepT prepMax` hit flash `hitT` and bite timer `biteT`, per-side leg phase offsets `lw`, amplitudes `la`, this frame's turn-in-place shift `ip`, walk style row `ws`, steer noise `wn`, tiger stop `sgT sgS sgA`, dung dance `dance dg`. The `bug` object holds no temporary timers. `vel` also holds speed `v`, last position `lx ly`, turn factor `tk` and the turn-in-place plan `tw`.

# Act
Set only with `setAct`. Values: `thinking walking turning rushing waiting observing stalking flankTraining breeding fighting fleeing`.
`fighting` and `fleeing` = movement driven by `combatai.js` (`aiAct`). Wall slide = `walk.slide`, not an act.
