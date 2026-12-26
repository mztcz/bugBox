---
paths:
  - "achievements.js"
---
# achievements.js

## Area
Tutorial list, achievement list, unlock rules, toasts on unlock, record updates (saved `records` + this game's `run`, both via `RECS`; `records.won` games won, `fast` fastest win; `run.ms` play time, `run.won`), threshold unlocks, tier/star achievements of a new owned bug (Shop, lab, hatched egg; not designer; stars T1–T5 1–4), `run.hall` = Hall of Fame of this game (`hallAdd`: 3 match titles + highest Pwr CON STR ARM AGI PER of owned bugs without item bonuses, a tie keeps the holder; `hallPut` refreshes the copy, also on death; `hallLoad` fills it once for a save from before v76.36); progress of open achievements `achProg` ([state, goal], goal above 1) and the block Closest (`#ach-near`, 3 nearest, 0 % left out; the open list is redrawn on every unlock); number of done achievements `achN`; stat sum achievements of a bred bug (powerful 20, superior 30, elite 40, supreme 50, maxed 60; lab and hatched egg), new tier achievement; guided tutorial (one game, not saved: forced steps where only the current targets react and other taps flash them, flash loop 3 s wait / targets 1 s apart, steps Shop → box → lab breeding → Find a bug (hold = 3 red hit flashes) → tap the stronger parent → Booker 1v1 → first fight vs an all-1-stat half-HP bug → feeding hint (blue food mark in front of the most wounded fighter, skipped if food was placed in a fight) → INFO → Achievements tick with confetti; `ACHIEVEMENTS` first entry "tutorial walkthrough" must stay first)

## Symbols
`tutStep`, `TUT`, `tutGo`, `tutCheck`, `tutLoop`, `tutTargets`, `tutBlink`, `tutFlash`, `bugHit`, `bugFlash`, `foodFlash`, `tutFought`, `tutDone`, `tutFed`, `tutMark`, `tutTint`, `achSt`, `records`, `run`, `RECS`, `bugbox_records`, `achAt`, `HALL`, `hallVal`, `hallPut`, `hallAdd`, `hallSig`, `hallLoad`, `ACH_KIDS`, `ACH_FIGHTS`, `ACH_NUM`, `ACH_ONE`, `achProg`, `bugKinds`, `bugs4`, `boxN`, `achBug`, `achChild`, `achN`
