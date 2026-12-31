---
paths:
  - "bg.js"
---
# bg.js

## Area
Floor of the peaceful box `bgPlexi` (light clear plastic with BUGBOX, all bug graphics but theme 3, Settings background on); fight box background art (random per fight, index.html #bt-bg rerolls): 85 environments `BG_ENV` [ground, layers, z] (z 0 = method B only, z > 0 = B or C 50/50, z < 0 = C only), equal chance; B = pixel ground 1 texture px per game px + object layers at full canvas resolution, C = whole scene zoomed by z; layer counts `n` are for 400 × 260 and scale with the box area (C: ÷ z², `cm` multiplier); `lv` = max layers via shared placement `slot` (capsules; lily pads may overlap ≤ 33 %); render cached per pick and box size, skipped for the first frame after a pick (`bgWait`, plain backdrop) so it runs while the fight box is still empty; with the Species graphics the box shows the arena of a tier instead (T0 table, T1 meadow, T2 forest floor, T3 attic, T4 river bank, T5 quarry), painted by `bgBake`

## Symbols
`bgPlexi`, `drawBg`, `bgPick`, `BG_ENV`, `bgDraw`, `bgWait`, `ARENA_K`, `bgBake`
