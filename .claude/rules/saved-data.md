---
paths:
  - "state.js"
  - "achievements.js"
  - "records.js"
  - "fight.js"
  - "main.js"
  - "mate.js"
  - "lab.js"
  - "shop.js"
  - "box.js"
---
# Saved data
- `bugbox_records` in localStorage = cross-game **records** (games, kills, fights,
  wins, best bug count, best stat sum, top killer, longest dynasty, games won, fastest win, `hall` = old common Hall of Fame from before v76.36, only read by `hallLoad`; v76.29 key `taken` is loaded as `received`). Persists. Reset button only. `games` +1 only at a new game.
- `bugbox_wb` in localStorage = World Bosses of the current week (lost HP kept until Sunday 23:59, killed WB is replaced; stored with `v: SAVE_VER`, another format is dropped and the bosses are generated again).
- `bugbox_save` in localStorage = the whole current game (`gameSnap`, format `SAVE_VER`): owned bugs (with `morph.turnStyle`, `morph.legType`, species `morph.kind` `morph.col`, personality `beh` (missing = filled once), young flag `juv`, missing = 0), archive of removed bugs `gone` (`bugsGone`, grows with every removed bug; `end` = how it died; old saves have `losses` instead, read by `hallLoad`), money, young, peaceful box obstacles and food, `tierMax`, `statCap`, `obstKinds`, achievements `achSt`, `run` (with `hall` = Hall of Fame of this game: title → { b: bug copy, st: match numbers }, `hallRun` = 1), BOSS and RB bosses, Science settings, Settings values (`set[0]` = [Sound, Music, Music style]; an old boolean sound flag loads as Sound 0 % / 80 %; background, bug graphics `set[2]` = [theme] (older plain number = Species), walk, palette, fight rules key, breeding method), Shop shelf `shop` (missing = save before v76.69: converted in `loadGame`), wins by tier and team size `winsBy`, `hpFull` (missing = HP of bugs with a stat sum below 10 converted in `loadGame`), items (`inv`, `armed`, `boxCap` (before v76.69 a level 0–3), `trophy`, `medal`, missing = 0; `fx` and `away` on the bugs), peaceful box size, `dev`, next bug id `bid`, `fightNum`; in a fight also fight HP and dead (loading = Leave). Saved on every screen switch, after a fight, after a hatch, every 10 s in the peaceful box, every 5 s in a fight. Deleted by Restart game and game over. Broken or other format = moved to `bugbox_save_bad`, new game. Export / Import in Settings.
- `bugbox_kinds` in localStorage = open species for all games (`kindsGot`); missing = filled from the saved game.
- `bugbox_text` in localStorage = text size in % (100 / 115 / 130), kept by Restart game, not in Export.
- Guided tutorial step is not saved: a reload ends the guided tutorial (ticks stay in `achSt`).
- `morph.bodyLength` is set from CON again at every load (`loadGame`).
- `mated` and young `juv` reset for all bugs in `showFightResult` (completed fight). Leave skips it, except in Dev (`endFight`, also loading a save with a fight). Lab Unmate button (Dev only) resets both for all owned bugs; Sugar Cube resets `mated` for 1 bug. `juv` = 1 for a bug hatched in the box or born in the Lab.
