---
paths:
  - "render.js"
---
# render.js

## Area
What is drawn each frame (food also in fight; young: egg, 3 larva drawings, pupa/cocoon, shells and husks; focus glow on young), bottom info line, fight HUD top centre with Science on (alive player bugs (team HP %) : alive enemies (team HP %), time below; above the fight box when there is room, else inside it), food and the tutorial blue food mark (`drawFood`), HP bar (in a fight in the team colour `TEAM_COL`) in the peaceful box when below full HP, focused, or Science HP on; in a fight only by the Science HP setting (Science off = shown), red hit overlay and tutorial blue tint with glow (`tint`), hit recoil `LUNGE` px (morph.js); every bite (fight or love bite) = mandible and body state `jawOf` (fight wind-up `cb.bitePrep`, love-bite wind-up `walk.prepT`, `walk.biteT` 500 ms, wind-up ms left), the box world (obstacles, food, young, shells, bugs, rings) clipped to the box, HP bars, labels and damage numbers not clipped, airborne bug (jump, dash, backflip): no shadow on the body, one bug-shaped ground shadow scaled 0.3× at the top of the arc to 1× at landing; drop-in: shadow alone grows from 0.2×, at 35 % the bug appears 2× big and high, shrinks and sinks, both 1× at landing; legs fold under the body after landing and unfold before `legT`, floating damage numbers (move with the hit bug, rise 20 px in 0.9 s, constant display size, colour of the team that lost HP, crit bigger with !, dodge 0, fade in the last 0.4 s), yellow Alarm Scent cloud around a corpse, fight bugs hidden until their drop-in fall starts, grey corpse fade with folding legs (up again (Phoenix, Fake Death): unfold from `combat.riseAt`), 🏆 over the best bug with a Trophy Stand, team counts without decoys, centred labels, call/noise rings; in a fight the beetles, obstacles and arena come from fightgl.js, the canvas draws the rest; Science COL = glow in the team colour; FPS top-left in Dev fights; dust `drawDust`, digger mound `drawMound`

## Symbols
`drawFood`, `tint`, `drawYoung`, `drawShell`, `drawPupa`, `LARVA`, `eggShape`, `drawHit`, `jawOf`, `teamAlive`, `drawLabel`, `drawRing`, `TEAM_COL`, `drawVisOverlay`, `drawTut`, `drawMound`, `drawDust`
