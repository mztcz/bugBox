---
paths:
  - "shop.js"
---
# shop.js

## Area
Shop screen (tabs T0–T5: 6 bugs each at 0.03–0.45 of the tier (`tierSum`), price `bugCost`; the shelf `shopPool` is saved, `shopNew` rolls it after every finished fight, bought bugs leave it; T1–T5 locked until unlocked; unaffordable cards and a full box (`boxFull`, cart counted) dimmed `card-off`; tab Sell = own bugs, `sellBug` asks and pays `sellCost`; tab Items: working items first, Buy button buys at once, Box Expansion shows `boxCap`/100 places, +1 place each, price 25 × 1.32^(`boxCap` − 5); Reroll button left of T0 costs 1 Lucky Dice (free in Dev), regenerates the open tier tab and drops its bugs from the cart), items (cost, gain, inventory popup `openInv`, use `useItem`, use on a bug `itemOnBug`: Honey Drop +5 HP, Protein Chunk +1 STR and Chitin Polish +1 ARM for the bug's next match (`bug.fx`), Shell Paint new hue, Sugar Cube clears `mated`, Expedition Map `bug.away` = 3 fights; `awayStep`: return with 2 random items, all return at once without loot when no bug is at home; `eggItems`: Four-Leaf Clover +1 random stat and Mutagen 1 random ability on the next box egg; Bark Shelter places a healing Bark obstacle; Loot Crate = random working item (never Box Expansion); Trophy Stand = 🏆 over `bestBug`; Medal Case (`medal`) = prize bonus, one per game, never loot; popup card row `cardRow` (optional card text, then with HP bar); Arena Ticket `openBet`: 2 strangers of a random open tier, pick the winner, payout 2 × ticket price), game-over check (deletes the save, opens the game end screen `gameEnd`; with no bugs and no money for the cheapest bug of the open tiers, or a box full of young, opening the Shop marks eggs and pupae ready like a fight start, then the box opens and they hatch)

## Symbols
`openShop`, `shopRoll`, `shopNew`, `sellBug`, `runIsOver`, `cheapestOnShelf`, `shopReroll`, `renderShop`, `shopDone`, `armOverWatch`, `shopTab`, `setShopTab`, `SHOP_ITEMS`, `ITEM_ON`, `ITEM_BUG`, `ITEM_NOTE`, `itemCost`, `itemGet`, `itemMax`, `lootPick`, `useArmed`, `bestBug`, `itemSel`, `buyItem`, `openInv`, `useItem`, `itemOnBug`, `awayStep`, `eggItems`, `cardRow`, `openBet`
