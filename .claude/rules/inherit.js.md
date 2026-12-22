---
paths:
  - "inherit.js"
---
# inherit.js

## Area
Stat inheritance methods, the only place that computes a child's stats (no DOM, no game state; loads in Node): `INHERIT` rows [name, base p/r, mutated stats 2/5/xy (xy: z = the other 3 stats), % of −2/−1/0/+1/+2]: `game`, `r2m`, `r5m`, `r5m1`, `r5m12`, `r2mxyz`; `game` = the Pure game's rule, Dev uses the Settings Breeding method; `inheritStats` (a, b, m) returns stats, mutation per stat and base; `inheritRange` (a, b, m) = possible child [min, max] per stat and of the stat sum (`pwr`) (base, mutation % row, 1–20 clamp; min also lowered to 60 − the other stats' max by `capSum`)

## Symbols
`INHERIT`, `inheritStats`, `inhMut`, `inheritRange`
