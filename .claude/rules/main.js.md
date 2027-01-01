---
paths:
  - "main.js"
---
# main.js

## Area
Static DOM bindings, version tag, zoom slider `#box-zoom`, audio start on the first tap (pointerdown/pointerup resume), audio suspended while the page is hidden, music timer (`musTick` every 100 ms), Settings Music / Sound / Music style / Text size (fires `resize` so the box canvas is measured again) bindings, intro Pure/Dev choice (TUTORIAL button starts the tutorial; with a save it asks to start a new game), intro `[ TAP TO CONTINUE ]` with a valid save (loads it, opens the peaceful box; `records.games` counts only a new game) and beside it `[ NEW GAME ]` (`#bt-new`: confirm, then a Pure new game); TEMP while developing: a tap on the 3rd intro bug always starts a new Dev game, even with a save, no confirm (comment in main.js says how to restore it for the release), autosave timer (5 s in a fight, 10 s in the peaceful box; also counts play time `runTick`), new game starts via `gameGo`, Settings Export / Import save (base64 code), tutorial tap gate (capture listener), box tap hit test (with `itemSel` the tap uses the item on the owned bug), Items buttons by class, shared Find a bug, triple-tap panic, focus on corpses and on young (stats of the future bug), nav buttons by class (`.bt-shop` `.bt-box` `.bt-lab` `.bt-boo`), holding a lab or Booker card (Find a bug) = peaceful box + focus + drag the bug with the finger (offset kept, touchmove blocks scroll), holding a result card = close the result + focus that bug in the fight box (alive or corpse, either team), Results button rebuilds and opens the result, tap outside the result rectangle closes it, Leave = `leaveToBoo`, Lab Unmate button = `unmateAll` in lab.js; intro bugs always in the drawing Standard; two fingers on a card = page zoom only (no hold, no tap); fight buttons fruit and stick (picture and price); tap sound of a button or bug card that made no other sound (`sound.n`)

## Symbols
`devHit`, `impRow`, `tapT`, `cardDrag`, `tapHit`, `findBug`
