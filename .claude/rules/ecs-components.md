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
`pos` = only `x y dir`. `walk` also holds the slower walk after a push (`pushK` `pushT`), stuck, drag and leg-animation state (`stride`, `top`, `dropStuck`), mating/love-bite pair `pair`, touches `touch`, love-bite prep `prepT prepMax` hit flash `hitT` and bite timer `biteT`, per-side leg phase offsets `lw`, amplitudes `la`, this frame's turn-in-place shift `ip`, walk style row `ws`, steer noise `wn`, tiger stop `sgT sgS sgA`, dung dance `dance dg`. The `bug` object holds no temporary timers. `vel` also holds speed `v`, last position `lx ly`, turn factor `tk` and the turn-in-place plan `tw`.
`pop` = damage number: `p` (pos of the hit bug), height `h`, offset `dx`, `txt`, `crit`, `team`, `t` 1 → 0. `combat` also holds the personality state `digT under digAt hotMs wounds amT lungeT lungeAt ambush`. `mark` = dust grains or ground mark of a death: `n` grains, speed `v`, radius `r`, `col`, `hue`, seed `s`, `top` = above the bugs, `t` 1 → 0. Both are killed at the fight end. `combat.decoy` = bites that hide a decoy; `combat.greyAt riseAt` = when the bug turned grey / got up (`sysAnimPhase`).

`toss` = thing thrown into a fight: `k` (fruit / stick), `t` ms left; killed at the fight end.

# Act
Set only with `setAct`. Values: `thinking walking turning rushing waiting observing stalking flankTraining breeding fighting fleeing`.
`fighting` and `fleeing` = movement driven by `combatai.js` (`aiAct`). Wall slide = `walk.slide`, not an act.
