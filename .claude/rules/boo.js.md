---
paths:
  - "boo.js"
---
# boo.js

## Area
Booker screen (modes, Tier row T0–T5 above Mode with T1–T5 locks, sort row, team picking (a mode change keeps the selected bugs that fit it), BOSS (1–3 bugs, `teamMax`) and MAYHEM filter = bug of the chosen tier, CHAOS no filter, RB/WB filter = tier ≤ chosen (`bossFit`, team filtered on tier/mode change), bugs away on an expedition never fit (young bugs may fight), other cards greyed `card-off`, with an item waiting (`itemSel`) a card tap uses it on that bug, tier buttons coloured only when selected, FIGHT button text only, `#boo-fee` line `Entry $X · Win $Y` (Entry Free when 0; 1v1–6v6 range Easy–Hard; CHAOS: ranges over enemy count ±33 % and tier T±1; MC for T0 + "per step"; amounts through `foePrize`, so with the Medal Case bonus), money top-left, `#boo-tip` = warning (`BOO_TIP[0]`) on a fresh open, mode tip after a mode tap or when the mode is kept; a locked team size shows its wins "2v2 1/3"; no money for the cheapest entry (`broke`) opens `openBroke`: give up a bug for a free 1v1 of another one against Easy of its tier (max `tierMax`, prize 0.8 × FEE), a last bug with young = eggs and pupae hatch, a last bug = sell or release (game over))

## Symbols
`BOO_TIP`, `openBoo`, `setMode`, `setTier`, `teamMax`, `bossFit`, `broke`, `openBroke`
