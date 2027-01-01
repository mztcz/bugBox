---
paths:
  - "beetle.js"
---
# beetle.js

## Area
Species collection for all games (`kindsGot`, 7 open at start, 19 opened by BOSS wins per tier `KIND_BOSS`; Shop, children and random own bugs take only open ones, enemies all; Dev = all open; window of new species `kindsShow`); species look (graphics theme 4): 26 common species for all bugs, the horned `BOSS_KIND` only for bosses; `kindById` gives an old save its species and colour once by bug id; `inheritKind`: same species always passes, else 45 % A / 45 % B / 10 % another open one, colour from the parent the species came from; leg state follows the real movement (`kindLegs`), bite lean-back and snap (`kindBite`), jerk after a hit (`kindRecoil`, `HIT_MS`, size `combat.hitK`), death roll onto the back (`kindDead`, also Fake Death), canvas drawing for cards, peaceful box and phones without WebGL (`drawKind`)

## Symbols
`KIND_PX`, `KIND_KEYS`, `BOSS_KIND`, `KIND_COMMON`, `randomKind`, `kindById`, `inheritKind`, `kindK`, `kindLook`, `lookKey`, `kindLegs`, `kindBite`, `kindJaw`, `HIT_MS`, `hitFlash`, `kindRecoil`, `kindDead`, `kindPose`, `kindMake`, `kindPic`, `kindParts`, `drawKind`, `kindBox`, `kindEye`, `KIND_BOSS`, `kindsGot`, `kindOpen`, `kindsOpen`, `kindsAdd`, `drawSpecies`, `kindsShow`
