---
paths:
  - "shop.js"
  - "boo.js"
  - "box.js"
  - "main.js"
  - "state.js"
  - "fight.js"
  - "lab.js"
  - "cards.js"
  - "input.js"
---
# Terms in detail
- **items** = ids are indexes in `SHOP_ITEMS`; 24 work (`ITEM_ON`), the rest show Coming soon. Bought at once (no cart), price × `tierRate(tierMax)` / 2 except Box Expansion. Inventory `inv` opens with the Items buttons (peaceful box bottom bar, Booker): an item is used on a bug (tap item, then the bug in the box or its Booker card), armed for the next fight or egg (`armed`), or used at once. Fight items work in all modes but MC; Mirror Shard and Bounty Contract not in boss modes.
- **box capacity** = `boxCap` places (5 at start, Box Expansion +1, max 100) for owned bugs + young + Shop cart, no limit in Dev; a full box stops mating, breeding and buying; peaceful box area = (max(step, min(`tierMax`, 2)) + 1) / 4, step 1 / 2 / 3 from 50 / 75 / 100 places, of the full world (a T0 / T1 boss win enlarges it).
- **modes** (`fightMode`): `1 2 3 6` (NvN), `mayhem` (any count, only bugs of the chosen tier), `chaos` (any bugs and count; enemies = player count ±33 %, each of tier T±1), `mc` (mortal combat: 1 bug, T0→T5 in a row), `boss` (1–3 bugs of tier T; boss 3× HP, stat sum 10T+9, T5 60), `rb` raid boss and `wb` world boss (1–10 bugs).
- **tier** (`enemyTier` 0–5) = tens of the stat sum (`tierOf`): T0 5–9, T1 10–19, T2 20–29, T3 30–39, T4 40–49, T5 50–60. Generated stats max 3/5/7/10/13/15 for T0–T5 (`STAT_LIM`); sum clamped to 5 × that max. Boss stat sum 10T+9 (T5 60), boss abilities min(4, T).
- **unlocks** (Shop tabs and Booker tiers, `tierOpen` = T ≤ `tierMax`, one game): only T0 open at start; winning a `boss` fight of tier T opens T+1 (toast). Locked tier tap: Pure shows toast via `tierGate`, Dev selects it.
- **game won** = first `boss` win at T5 of a game: GAME WON screen (time, fights, kills, best bug, confetti; Continue / New game).
- **Pure / Dev** (`dev`, saved): new game: intro tap on or up to 10 px around the 3rd intro bug (x 130–210 of 200, `devHit`) = Dev, any other tap (also the small TUTORIAL button under the frame's bottom-right corner, which also starts the tutorial) = Pure; a new game then opens the Shop (no DESIGN, no BG button); continue keeps the saved flag; TEMP while developing: the 3rd intro bug starts a new Dev game even with a save. Dev = (locked buttons grey but clickable; Leave in a fight also resets `mated`; money may go below 0: no money block on FIGHT or Shop buy, no dimmed Shop cards, no game-over check).
