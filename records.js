// match titles and their names in the match line
const HALL_ST = { dealt: "Dealt", received: "Received", dodged: "Dodged" };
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
'<div style="color:#fd4;">Hall of Fame (this run)</div>';
// 2 columns, one card per title (a bug may hold more of them), its stat or match number in gold; a title without a holder as text
const g = document.createElement("div");
g.className = "hof", $("itab-rec").appendChild(g);
Object.keys(HALL).forEach(k => {
const { b, st } = run.hall[k] || {}, m = k in HALL_ST, d = document.createElement("div");
d.innerHTML = `<div style="font-size:1rem;margin-bottom:3px;">${HALL[k]}${m ? " (one match)" : ""}${b ? "" : ": \u2014"}</div>`, g.appendChild(d);
if (!b) return;
const c = makeBugCard({ name: b.name, line3: gkfLine(b) + (b.end ? `<br><span style="color:#f44;">\u2020 ${b.end.replace("died in ", "")}</span>` : ""), statsObj: b, abilB: { abilities: b.abilities.filter(a => ABILITIES[a]) }, showHp: !1, imgId: "hof-ph-" + k, img: b });
m ? (c.classList.add("st-on"), c.insertAdjacentHTML("beforeend", `<div class="card-line card-st">${Object.entries(HALL_ST).map(([x, t]) => `<span${x === k ? ' class="hof-top"' : ""}>${t} ${round(st[x])}</span>`).join(" \u00b7 ")}</div>`)) : c.querySelectorAll(".sr")[SK.indexOf(k) + 1].classList.add("hof-top"), d.appendChild(c)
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
gameOn = 1, records.games++, saveRecords(), updateMoney(), openShop(), tut && tutGo(2)
}
