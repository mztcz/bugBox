---
paths:
  - "inherit.js"
---
# inherit.js

## Area
Stat inheritance methods, the only place that computes a child's stats (no DOM, no game state; loads in Node): `INHERIT` rows [name, base p/r/x (x = lower parent − 1 to higher parent + 1), mutated stats 1/2/5/xy (xy: z = the other 3 stats), % of −2/−1/0/+1/+2]: `game`, `r2m`, `r5m`, `r5m1`, `r5m12`, `r2mxyz`, `xr1m`; `xr1m` = the Pure game's rule and the Dev default, Dev uses the Settings Breeding method; `game` = the Pure rule up to v76.28; `inhBase` = lowest and highest base value of a stat, shared by the next two; `inheritStats` (a, b, m) returns stats, mutation per stat and base; `inheritRange` (a, b, m) = possible child [min, max] per stat and of the stat sum (`pwr`) (base, mutation % row, 1–20 clamp; min also lowered to 60 − the other stats' max by `capSum`)

## Symbols
`INHERIT`, `inhBase`, `inheritStats`, `inhMut`, `inheritRange`
