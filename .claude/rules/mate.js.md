---
paths:
  - "mate.js"
---
# mate.js

## Area
Mating (act `breeding`, needs full HP and both not `mated` and not young `juv` (`canParent`, half max HP while `juv`)), love bites (`nibble`, also when a pair is `mated`; never below 1 HP; Spikes hurt the biter by 40 % of the armor cut; the biter leaves the pair at once and walks on without a thinking pause (`loveLeave`), the other bites only while still in reach), one pair object shared by both bugs in `walk.pair` (mating pair has `phase`; the upper bug on the screen is parent A), touches of the last frame in `walk.touch`, `growUp` (clears `mated` and `juv` of all owned bugs after a fight, by Unmate and in Dev on Leave; a grown bug keeps its HP share), box capacity (owned bugs + young, 25 × (Box Expansion level + 1)), Pheromone Lure (armed item 6: the next pair that may mate does, no chance rolls), a bug away on an expedition cannot be a parent, young life cycle as ECS `young` entities (egg r = 0.25 × body length of the smaller parent, keeps parents' tier `pT`; random crack style `ck`, larva type `lt` grub/caterpillar/worm, pupa type `pv` pupa/cocoon; fight start marks eggs and pupae ready, each peaceful box open gives the ready ones a 1–10 s window, shake 1.6 s before; larva: 1/3 of AGI 1 walk, AGI 1 turn, wanders, turns to food seen with the future bug's PER, grows 0.5→0.8 body length over 3 meals, crawls 10–16 s more, fades into pupa/cocoon in 4.8 s, animates only while crawling `mv`; pupa = head tip to body end, 1.2 × max(body width, head); bug emerges forward 1.8 s with hatch sound at the start, joins `bugsOwned` only then, as young `juv` = 1), `shell` entities (egg pieces, shards, husks; fade out after 8–12 s)

## Symbols
`interactEligible`, `nibble`, `loveLeave`, `loveStep`, `mateStep`, `pairEnd`, `mateCancel`, `growUp`, `youngAll`, `youngReady`, `sysYoung`, `larvaStep`, `crackEgg`, `emerge`, `pupaGeo`, `bugAt`, `larvaPts`, `lSize`, `youngR`, `shellAdd`, `LARVA_WALK`
