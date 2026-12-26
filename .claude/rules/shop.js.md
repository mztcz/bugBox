---
paths:
  - "shop.js"
---
# shop.js

## Area
Shop screen (tabs T0–T5: 6 bugs each from `genStats`, price = `bugValue` × (1 + 0.25 × stars) + 10 × `tierRate` per ability, rounded, T1–T5 locked until unlocked; unaffordable cards dimmed `card-off`; tab Items: working items first, Buy button buys at once, Box Expansion shows its level; Reroll button left of T0 costs 1 Lucky Dice (free in Dev), regenerates the open tier tab and drops its bugs from the cart), items (cost, gain, inventory popup `openInv`, use `useItem`, use on a bug `itemOnBug`: Honey Drop +5 HP, Protein Chunk +1 STR and Chitin Polish +1 ARM for the bug's next match (`bug.fx`), Shell Paint new hue, Sugar Cube clears `mated`, Expedition Map `bug.away` = 3 fights; Box Expansion not in `ITEM_ON` (Coming soon); `awayStep`: return with 2 random items, all return at once without loot when no bug is at home; `eggItems`: Four-Leaf Clover +1 random stat and Mutagen 1 random ability on the next box egg; Bark Shelter places a healing Bark obstacle; Loot Crate = random working item; Trophy Stand = 🏆 over `bestBug`; Medal Case (`medal`) = prize bonus, one per game, never loot; popup card row `cardRow`; Arena Ticket `openBet`: 2 strangers of a random open tier, pick the winner, payout 2 × ticket price), game-over check (deletes the save, opens the game end screen `gameEnd`; with no bugs and no money for the cheapest Shop bug, opening the Shop marks eggs and pupae ready like a fight start, then the box opens and they hatch)

## Symbols
`openShop`, `shopRoll`, `shopReroll`, `renderShop`, `shopDone`, `armOverWatch`, `shopTab`, `setShopTab`, `SHOP_ITEMS`, `ITEM_ON`, `ITEM_BUG`, `ITEM_NOTE`, `itemCost`, `itemGet`, `itemMax`, `lootPick`, `useArmed`, `bestBug`, `itemSel`, `buyItem`, `openInv`, `useItem`, `itemOnBug`, `awayStep`, `eggItems`, `cardRow`, `openBet`
