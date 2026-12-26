---
paths:
  - "combatai.js"
---
# combatai.js

## Area
Fight AI, targeting, ability firing, boss AI (BOSS/RB/WB enemy: target lock `lockE` until the target dies or is out of sight, no revenge or nearest switch; PER 5+ weakest-attacker switch only inside `FRONT_CONE`; bites any enemy in reach and in the front cone without turning), target switch to weakest attacker, panic burst (flee angle inside the bug's quadrant from box centre, first half of the turn on the spot; a bug in a corner (outer 25% of width and height): 1/3 that, 2 × 1/3 flee to one of the neighbouring corners with walk-style jitter, `fleeC`; a new panic while fleeing extends the flee time and re-rolls the angle/corner the same way; then go-to point at centre ±30 px), Tank in biting reach: speed × facing to the target, Tank shoves every bug without Tank that touches it (sum of radii + 2 px; an enemy shoved in the last 100 ms (`shoveMs`) misses 15 % of its bites), Flee (once per fight below 25 % HP, `fled`; a bug running by Flee is targeted only when no other enemy is seen), flee food pull (max 30 deg), bite wind-up of a lost target held `BITE_HOLD` 4 s (`combat.holdT`), then back at 3× speed, combat timers (also Scuttle `scutT`, Clamp `clampT`, Alarm Scent cloud `alarmT` on the corpse), Wary target filter, Taunt (fires when the bug sees an enemy standing still (moved < 0.05 px in the last step) or heading > 45° away from it; the forced target beats nearest, Wary, revenge, weakest-attacker switch and boss lock; Focus ignores it; a muted (Loud) or feigning taunter holds no one; dead taunter ends it; a taunted bug counts as having spotted an enemy), decoy (no AI; an enemy that bit it as many times as its level stops seeing it), Scent Trail chase of the lost target (`trailE` `trailT`), damage number motion (50 px/s, 0.8 s = 40 px), no AI before the bug's `legT`

## Symbols
`sysCombatAI`, `panicAll`, `tickTimers`, `BITE_HOLD`, `sysFightFx` (damage numbers `pop`, ground marks `mark`), `COUNTDOWNS`
