// match titles and the text before each number of the match line
const HALL_ST = { dealt: "Dealt ", received: " \u00b7 Received ", dodged: " \u00b7 Dodged " };
function renderRecords() {
trackDynasty(bugsOwned.reduce((m, b) => max(m, b.gen || 1), 0));
const r = (l, f, c) => `<div>${l}: ${[run, records].map(R => `<b style="color:${c};">${f(R)}</b>`).join(" / ")}</div>`,
best = (v, n) => v > 0 ? `${n} (${v})` : "\u2014";
$("itab-rec").innerHTML =
'<div style="color:#556;font-size:.9rem;margin-bottom:4px;">this run / all games</div>' +
(run.end ? `<div>Last loss: <b style="color:#f44;">${run.end}</b></div>` : "") +
r("Games played", R => R.games, "#4cf") +
r("Games won", R => R.won, "#4f8") +
r("Fastest win", R => R.fast ? fmtT(R.fast) : "\u2014", "#fff") +
r("Kills", R => R.kills, "#ff5566") +
r("Fights", R => R.fights, "#4f8") +
r("Wins", R => R.wins, "#4f8") +
r("Win rate", R => (R.fights ? round(R.wins / R.fights * 100) : 0) + "%", "#fa4") +
r("Fight time min-avg-max", R => R.fN ? [R.fMin, R.fSum / R.fN, R.fMax].map(fmtT).join("-") : "\u2014", "#fff") +
r("Longest dynasty", R => "Gen " + R.longestDynasty, "#a4f") +
r("Most bugs at once", R => R.maxBugs, "#4cf") +
r("Best bug", R => best(R.bestSum, R.bestSumName), "#4f8") +
r("Top killer", R => best(R.bestKill, R.bestName), "#fd4") +
'<div style="color:#fd4;">Hall of Fame (all games)</div>';
// one card per bug, all its titles above it; empty titles as text
const cards = new Map();
Object.keys(HALL).forEach(k => { const id = records.hall[k]?.b.hof || k; cards.set(id, [...cards.get(id) || [], k]) });
cards.forEach(ks => {
const { b } = records.hall[ks[0]] || {}, d = document.createElement("div");
d.style = "max-width:22rem;line-height:normal;margin-bottom:8px", d.innerHTML = `<div style="font-size:1rem;margin-bottom:3px;">${ks.map(k => HALL[k] + (k in HALL_ST ? " (one match)" : "")).join("<br>")}${b ? "" : ": \u2014"}</div>`, $("itab-rec").appendChild(d);
if (!b) return;
const c = makeBugCard({ name: b.name, line3: gkfLine(b) + (b.end ? `<br><span style="color:#f44;">\u2020 ${b.end}</span>` : ""), statsObj: b, abilB: { abilities: b.abilities.filter(a => ABILITIES[a]) }, showHp: !1, imgId: "hof-ph-" + ks[0], img: b });
c.classList.add("st-on"), new Set(ks.filter(k => k in HALL_ST).map(k => statLine(records.hall[k].st, Object.values(HALL_ST)))).forEach(t => c.insertAdjacentHTML("beforeend", t)), d.appendChild(c)
})
}
function resetRecords() {
Object.assign(records, RECORDS0, { games: 1 }), saveRecords(), renderRecords()
}

// play time of this game (run.ms): real time with the page visible, counted in steps of max 6 s
let runT = Date.now();
const runTick = () => { const n = Date.now(); gameOn && !document.hidden && (run.ms += min(n - runT, 6e3)), runT = n };
// Game end screen: game over (no next) or game won (next = what follows Continue)
function gameEnd(next) {
const t = $("over-title"), col = next ? "#44ff88" : "#ff4444";
saveGame();
t.textContent = next ? "GAME WON" : "GAME OVER", t.style.color = col, t.style.textShadow = `0 0 16px ${col}88`;
$("over-body").innerHTML = next ? `Time ${fmtT(run.ms)} \u00b7 Fights ${fightNum} \u00b7 Kills ${run.kills}<br>Best bug: ${run.bestSumName} (${run.bestSum})` : "Looks like you have run out of bugs to kill... Good!";
$("bt-cont").style.display = next ? "" : "none", $("bt-cont").onclick = () => (ov("ov-over", 0), next());
ov("ov-over", 1), next && confetti(spans5(t), 5)
}
// New game start (from the intro): Shop, tutorial
function gameGo(tut) {
gameOn = 1, records.games++, hallLoad(), updateMoney(), openShop(), tut && tutGo(2)
}
