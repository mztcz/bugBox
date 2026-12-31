---
paths:
  - "bug.js"
---
# bug.js

## Area
Bug object, names (`childName`: a parent's 2nd syllable first, A before B: with the other parent's 1st syllable, then with a random 1st syllable, else a random name), stat bars (scale 5/10/20 ratcheting for the whole game: 10 at stat 6+ or T2 open, 20 at stat 11+ or T3 open, same scale for all cards; sum row: grey (sum) centred over the numbers), stat colours (from `TIER_COL`: 1–4 orange, 5–9 yellow, 10–14 green, 15–20 turquoise), tier colours `TIER_COL` (T0 none, T1 orange, T2 yellow, T3 green, T4 cyan, T5 purple), tier stat limit, max HP (boss HP multiplier; a young bug `juv` has half), stat sum cap 60, tier from sum, economy (`FEE` base amount per tier, `tierPos` = share of the stat sum in its tier, `tierSum` the reverse; `bugCost` = FEE × (1.7 + 1.5 × share), `sellCost` a quarter, `foodCost` FEE / 10; `tierRate` only for item prices), HP share `smallK` = (sum / 10)² of a bug with stat sum below 10, shared stat generator (Shop + enemies + bosses), boss sum, stars, roles (stats sorted high to low; gap for high names (Duo, Pure) / low names (Low Duo, Low Pure) by tier of the stat sum: T0–T1 2/2, T2 2/3, T3 3/4, T4 3/5, T5 3/6; low names use the 2 lowest of the 5 stats; first match: Duo adjective(s2) + name(s1), Pure name(s1), Low Duo low adjective(s4) + low name(s5), Low Pure low name(s5), else Brawler; ties 50/50; `ROLES` rows = names, adjectives, low names, low adjectives, columns follow `SK`; computed once in `makeBug`, stored as `bug.role`)

## Symbols
`maxHpOf`, `hpMul`, `statColor`, `TIER_COL`, `statScale`, `STAT_SUM_MAX`, `capSum`, `STAT_LIM`, `tierRate`, `FEE`, `tierMin`, `tierSum`, `tierPos`, `bugCost`, `sellCost`, `foodCost`, `smallK`, `tierOf`, `genStats`, `bossSum`, `starsOf`, `roleOf`, `ROLES`, `makeBug`, `statBars`
