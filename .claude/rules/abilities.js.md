---
paths:
  - "abilities.js"
---
# abilities.js

## Area
Ability list (36: CON 4, STR 6, ARM 7, AGI 6, PER 13; ARM Taunt (cd 8 s, 3 s, radius `tauntRadius` = 3 body lengths): every enemy in the radius that sees the bug gets the forced target `tauntE` for `tauntT`; ARM Hard Back: side and back bite ×1 instead of ×1.5 / ×2; ARM Spikes: the biter loses 40 % of what the victim's armor took off, its own armor ignored, can kill in a fight; love bite never below 1 HP), bite reach `engageDistOf` = half body + 2 × head + half of the mandible length outside the head (`mandR` of Sickle), death after a hit (`dieCheck`, Phoenix revives later), ability rules, ability label over a bug (`abilShow`), ability roll chance per slot (`ABIL_ROLL_CHANCE` 25/20/10/5/0 %), lost-target scan max 180° (`scanOf`), bite damage (armor `armorCut` shared with love bites: minus 0 at ARM 1 to 5 at ARM 20, at least 25 % kept, after STR × variance × flank × Strong Bite, before Chitin, Thick Shell, Last Stand cuts; trilobit2: armor A = k0 · ARM, cut = A / (A + k1 + k2 · damage), max 75 %; crit `critRoll` (trilobit2: PER chance, damage × 1.5, ignores armor); trilobit2 / trilobit3 dodge by the dodge stat (PER · `dodgeW` + AGI · (1 − `dodgeW`)) only vs a seen biter, cut by the biter's PER; a bite into a decoy deals no damage and is counted per attacker in `combat.bit`), dodge (Learn bonus per attacker in `combat.learn`, only up to `dodgeMax` in total, never lowers a higher own dodge chance), next wind-up factor `combat.prepK` (Bad Taste), bite side shove, bite prep by AGI, view range `visRangeOf` (`rules.sight`), flee (2.5–7 s by PER; `fleeAb` = running by the Flee ability), inheritance, linear stat formula (value at stat 1 → value at stat 20)

## Symbols
`ABILITIES`, `critRoll`, `engageDistOf`, `abilShow`, `applyBite`, `biteDodged`, `dodgeOf` (dodge chance without Learn), `kickLen` (Kick Back distance in the target's body lengths, before Braced), `biteDone`, `bitePrepOf`, `armorCut`, `dieCheck`, `flee`, `newCombat` (`st` = dealt / received / dodged of this match, kept in `match`), `hpHit` (only HP loss in a fight, counts dealt and received), `statLin`
