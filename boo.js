const teamMax = () => ({ mayhem: 1 / 0, chaos: 1 / 0, boss: 3, rb: 10, wb: 10 })[fightMode] || +fightMode || 1,
bossFit = b => { const t = tierOf(statSum(b)); return !b.away && ("boss" === fightMode || "mayhem" === fightMode ? t === enemyTier : !BOSS[fightMode] || t <= enemyTier) },
BOO_TIP = { 0: '<span style="color:#ff4444;">⚠</span> Bugs that LOSE a fight DIE permanently. Choose wisely.', 1: "1 v 1: one of your bugs against one enemy of the chosen tier. You choose from three rivals: Easy, Even, Hard.", 2: "2 v 2: two bugs on each side. Pick two that cover each other's weak stats. Opens after 3 wins of 1v1 in the same tier.", 3: "3 v 3: three bugs on each side. You pay the entry fee for every enemy. Opens after 3 wins of 2v2 in the same tier.", 6: "6 v 6: six bugs on each side. Big brawl, big entry fee, big prize. Opens after 3 wins of 3v3 in the same tier.", mayhem: "MAYHEM: send as many bugs of the chosen tier as you like, one enemy comes for each of them.", chaos: "CHAOS: send any bugs of any tier. About as many enemies come (±33%), each of the chosen tier ±1. Entry fee by the enemies that come.", mc: "MC: one bug fights T0 to T5 in a row. Food drops after each win, every step costs its own entry fee.", boss: "BOSS: 1–3 bugs of the chosen tier against a 1.5× size boss with 3× HP. Beat it to open the next tier.", rb: "RB: up to 10 bugs against a triple-size boss with 10× HP. Only bugs of tier T or lower.", wb: "WB: up to 10 bugs against a triple-size boss with 50× HP. Its lost HP stays until Sunday 23:59. Only bugs of tier T or lower." };
// no money for the cheapest entry (1v1 T0 Easy, open to every bug)
const broke = () => !dev && money < FEE[0];
// way on without money: give up a bug for a free fight of another one; a last bug with young: they hatch; a last bug: sell or release it
function openBroke() {
bugsHome().length < 2 && bugsOwned.forEach(b => delete b.away);
const home = bugsHome(), last = home[0], T = b => min(tierOf(statSum(b)), tierMax), win = b => foePrize(FEE[T(b)], .8),
ask = (title, txt) => { const d = popup(title); return d.insertAdjacentHTML("beforeend", `<div style="font-size:1rem;color:#aabbaa;max-width:340px;text-align:center;flex:none">${txt}</div>`), d },
add = (d, txt, fn) => { const b = document.createElement("button"); b.className = "bt", b.style.flex = "none", b.textContent = txt, b.onclick = () => (d.remove(), fn?.()), d.appendChild(b) };
if (home.length > 1) {
const d = ask("NO MONEY: GIVE UP A BUG", "Tap the bug you give up for good. Another one then fights 1v1 for free against an Easy enemy of its tier.");
return cardRow(d, home, b => {
d.remove();
const d2 = ask("TAP YOUR FIGHTER", `${b.name} pays the entry and is gone when the fight starts.`);
add(cardRow(d2, home.filter(x => x !== b), f => (d2.remove(), bugsDrop(x => x === b, "given up"), fightMode = 1, fightTeam = [f], startFight(null, T(f), Object.assign(rivalTeam(T(f), 1, 0), { pay: [0, .8] }))), f => `T${T(f)} \u00b7 Win $${win(f)}`), "← Back", openBroke)
}, () => ""), add(d, "← Back")
}
if (youngAll().length) {
const d = ask("NO MONEY", "Your eggs and pupae hatch now. Larvae eat for free: feed them in the box, then open the Booker again.");
return add(d, "Open the BugBox", () => (youngReady(1), openBox())), add(d, "← Back")
}
const d = ask("NO MONEY, LAST BUG", `No entry and no bug in the Shop is this cheap. Sell ${last.name}, or release it and end the game.`);
add(d, `Sell ${last.name} for $${sellCost(last)}`, () => sellBug(last) ? openShop() : openBroke());
add(d, `Release ${last.name}: GAME OVER`, () => confirm(`Release ${last.name} and end the game?`) ? (bugsDrop(b => b === last, "released"), run.end = last.name + " released", dropSave(), gameEnd()) : openBroke());
add(d, "← Back")
}
// team = bugs that stay picked, mode and tier stay too; without it a fresh Booker
function openBoo(team) {
$("boo-tip").innerHTML = BOO_TIP[team ? fightMode : 0];
awayStep(0), fightTeam = (team || []).map(f => ownedById(f.id)).filter(Boolean).slice(0, teamMax()), team || (fightMode = 1, enemyTier = 0), renderBooGrid(), updateBooUI(), broke() && bugsOwned.length && openBroke()
}
function setMode(n) {
if (!sizeOpen(enemyTier, n)) return SFX.lock(), toast(`Win 3 × ${sizeBefore(n)}v${sizeBefore(n)} in T${enemyTier} to open`);
$("boo-tip").innerHTML = BOO_TIP[n], fightMode = n, fightTeam = fightTeam.filter(bossFit).slice(0, teamMax()), updateBooUI(), renderBooGrid()
}
function setTier(n) {
if (!tierGate(n)) return;
enemyTier = n, sizeOpen(n, fightMode) || setMode(1), fightTeam = fightTeam.filter(bossFit), updateBooUI(), renderBooGrid()
}
function updateBooUI() {
const empty = !bugsOwned.length;
$("bt-boo-shop").disabled = !empty;
document.querySelectorAll("#s-boo .bt-mode").forEach((el, i) => {
const n = MODES[i], open = sizeOpen(enemyTier, n);
el.className = "bt-mode" + (!empty && fightMode === n ? " prim" : ""), el.style.opacity = open ? "" : .4, SIZES.includes(n) && (el.textContent = `${n}v${n}` + (open ? "" : ` ${sizeWins(enemyTier, n)}/3`))
});
$("tier-row").innerHTML = Array.from({ length: 6 }, (_, i) => `<button class="bt-tier${!empty && i === enemyTier ? " prim" : ""}"${lockAttr(i, !empty && i === enemyTier)} onclick="setTier(${i})">T${i}</button>`).join("");
// CHAOS: ranges over enemy count (±33%) and enemy tier (T±1)
const T = "mc" === fightMode ? 0 : enemyTier, n = foeN(), c = "chaos" === fightMode, a = c ? max(1, round(n * .67)) : n, z = c ? round(n * 1.33) : n,
tl = c ? max(0, T - 1) : T, th = c ? min(5, T + 1) : T, rg = (x, y) => x === y ? x : x + "–" + y, [lo, hi] = +fightMode && !tutFight() ? [RIVALS[0], RIVALS[2]].map(r => r.slice(1, 3)) : [payNow(), payNow()], fee = rg(entryFee(tl, a, lo[0]), entryFee(th, z, hi[0]));
$("boo-fee").textContent = empty ? "" : broke() && !tutFight() ? "No money for an entry: tap ⚔" : `Entry ${fee ? "$" + fee : "Free"} · Win $${rg(foePrize(FEE[tl] * a, lo[1]), foePrize(FEE[th] * z, hi[1]))}${"mc" === fightMode ? " per step" : ""}`;
$("bt-combat").disabled = !(broke() && !empty || fightTeam.length && ("string" == typeof fightMode || fightTeam.length === fightMode)), glAhead(fightTeam)
}
function booApplyCard(div, btn, b) {
const sel = fightTeam.find(x => x.id === b.id);
btn.className = "bt-sel", btn.textContent = sel ? "✓ Selected — remove" : "+ Send to fight", div.classList.toggle("card-sel", !!sel), div.classList.toggle("card-off", !bossFit(b))
}
function renderBooGrid() {
const g = $("boo-grid");
g.innerHTML = "";
if (!bugsOwned.length) {
g.innerHTML = '<div class="empty-cell">Buy some bug first</div>';
return
}
fillSort($("boo-sort")), sortedOwned().forEach(b => {
const div = bugCard(b, "fs-ph-");
const btn = document.createElement("button");
btn.style = "width:100%;margin-top:7px;font-size:1rem;", div.appendChild(btn), booApplyCard(div, btn, b), div.onclick = e => {
e.stopPropagation();
if (itemSel != null) return itemOnBug(b), void openBoo(fightTeam);
const idx = fightTeam.findIndex(x => x.id === b.id);
return idx >= 0 ? (fightTeam.splice(idx, 1), booApplyCard(div, btn, b), void updateBooUI()) : bossFit(b) ? fightTeam.length >= teamMax() ? void blocked(div, `Max ${teamMax()} fighters!`) : (fightTeam.push(b), booApplyCard(div, btn, b), void updateBooUI()) : void blocked(div)
}, div.dataset.bid = b.id, g.appendChild(div)
})
}
