---
paths:
  - "index.html"
---
# index.html

## Area
Layout, screens, buttons, overlays (markup), top bars: 5 fixed icon slots `.nav` on every screen (🛒 Shop, 🧬 Lab, 📦 BugBox, ⚔ Booker (FIGHT on Booker), 🏳️ Leave; unusable ones disabled; Shop: 📦 slot = `#bt-buy` 💰 Buy / 📦 BugBox), box zoom slider `#box-zoom` in the bottom bar row, crash reporter, Booker sort row, Booker FIGHT button, `#boo-fee` line under the top bar (right), Booker mode rows (1v1 2v2 3v3 6v6 BOSS / MAYHEM CHAOS MC RB WB, same order as MODES in state.js), Settings Restart game button (`newGame(1)`: confirm, deletes the save, reload), game end overlay `#ov-over` (GAME OVER / GAME WON: `#over-title`, `#over-body`, Continue `#bt-cont` only on GAME WON, New game, Achievements, Records), Settings Export save / Import save (code textarea row, Load), Settings OK button (saves the game), Settings Music and Sound sliders 0–100 % and Music style A/B select, Settings Text size select, Settings Walk and Bug palette selects, Settings Fight system select (Trilobit 1 / Trilobit 2 / Trilobit 3, disabled in a fight), Settings Breeding method select (Dev only; every INHERIT method, name + %, options filled by main.js), Settings Turn select (Dev only: Old / By bug / ME / Tiger / Dung / Ground / Stag / Darkling), Settings Walk style select (Dev only: Old = walk before v75.39 / By bug / Tiger / Dung / Ground / Stag / Darkling), intro TUTORIAL button, box INFO button, held bug card slot under the box top bar (2 px inside the box frame), Lab A | B button (`#bt-split`, two columns, Breed tab only), Lab Unmate button (Breed and Tree tabs) and Lab tab row Breed | Tree | Sim (one row under the Lab top bar, Dev only) with the Sim and Tree containers, Booker top bar Shop enabled only with no bugs, bottom bar Items (`.bt-inv`, also in the Booker row left of `#boo-fee`) and Settings, bottom-right fight column (NEXT → above Results)

## Symbols
`#s-box` `#s-boo` `#s-lab` `#s-shop`, `#ov-over`, `#over-title`, `#over-body`, `#bt-cont`, `#bt-tut`, `#bt-inf`, `#hold-card`, `#bt-split`, `#bt-unmate`, `#lab-bar`, `#lab-tabs`, `#lab-sim`, `#lab-tree`, `#boo-fee`, `#box-bar-row`, `#bt-inv`, `#bt-fruit`, `#bt-stick`, `#ov-set`, `#bt-exp`, `#bt-imp`, `#imp-row`, `#imp-txt`, `#bt-imp-ok`, `#gset-mus`, `#gset-sfx`, `#gset-mv`, `#gset-txt`, `#gset-gait`, `#gset-turn`, `#gset-wst`, `#gset-pal`, `#gset-fs`, `#gset-inh`, `#boo-sort`, `#bt-next`, `#bt-res`, `#box-zoom`

## Running it
Open `index.html`. All paths are relative, so it works from a local folder or from GitHub Pages with no build step. The `index.html` contains an on-screen crash reporter (red bar at the bottom). It prints missing files and JS errors (Android has no console).
