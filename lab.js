function openLab() {
// a new open drops the Sim and Tree simulations; the tab row (Breed | Sim | Tree) and Unmate are Dev only
labSt = newLab(), labJob++, simUI = treeUI = null, $("lab-sim").innerHTML = $("lab-tree").innerHTML = "", $("lab-bar").style.display = dev ? "" : "none", showScreen("s-lab"), labTab("breed");
const lay = $("lab-layout");
lay && (lay.scrollTop = 0)
}
function renderLab() {
closeKill(), updateMoney();
const lay = $("lab-layout"),
st = labSt;
if ("pick" === st.phase) {
lay.innerHTML = "";
const tip = document.createElement("div");
tip.style = "font-size:8px;color:#888;width:100%;max-width:700px;text-align:center;margin-bottom:2px;";
tip.textContent = "Tip: Tap any bug's picture to kill it. Hold any bug's card to find it.";
lay.appendChild(tip);
lay.appendChild(fillSort(document.createElement("div")));
const bar = document.createElement("div");
lay.style.cursor = "", lay.onclick = null, bar.id = "lab-topbar", bar.style = "width:100%;max-width:700px;", lay.appendChild(bar);
const grid = document.createElement("div");
return grid.className = "pick-grid", lay.appendChild(grid), renderLabGrid(grid), void labBar()
}
if ("result" === st.phase) {
const l = st.larva, pA = st.pA, pB = st.pB;
lay.innerHTML = `
      <div class="phase-box" style="max-width:520px;">
        <h3 class="tc" id="lab-new" style="display:flex;align-items:center;justify-content:center;gap:8px;">NEW BUG!</h3>
        <div id="lab-parents-row" style="display:flex;gap:8px;justify-content:center;align-items:flex-start;margin:10px 0;"></div>
        <div id="lab-child-row" style="display:flex;justify-content:center;margin:10px 0;"></div>
        <div class="tc">${inv[44] > 0 && !l.dead ? `<button class="bt" id="bt-ray" style="height:auto;padding:6px 10px;margin-right:8px;">☢️ Reroll abilities ×${inv[44]}</button>` : ""}<button class="nav-lab bt" style="width:160px;padding:6px 28px;height:auto;">← Lab 🧬</button></div>
      </div>`;
lay.style.cursor = "pointer", lay.onclick = labBack;
// title pictures: 1 random picture of the new bug (3 larva types, pupa, cocoon) shown twice, left and right (the lab makes no egg)
const n = ri(5), y = { bug: l, lt: n % 3, pv: n - 3, eaten: 3, mv: 0, trail: [] }, pic = () => { const c = document.createElement("canvas"), g = hidpi(c, 36, 36), k = 30 / (2 * pupaGeo(l)[1] + bugLen(l)); return g.translate(18, 18), g.scale(k, k), n < 3 ? LARVA[n](g, y, { x: 1 === n ? lSize(y)[0] / 2 : 0, y: 0, dir: 0 }) : drawPupa(g, y, { x: 0, y: 0, dir: 0 }, 0), c };
l.dead || ($("lab-new").prepend(pic()), $("lab-new").append(pic()));
// Mutation Ray: the child's abilities are rolled again like at birth
$("bt-ray") && ($("bt-ray").onclick = e => (e.stopPropagation(), inv[44]--, inheritAbilities(l, pA, pB), renderLab()));
const parentsRow = $("lab-parents-row"),
childRow = $("lab-child-row");
const mkCard = (bug, dead, isChild, lbl) => {
if (dead || !bug) {
const div = document.createElement("div");
div.className = "card", div.style = "position:relative;flex:1;min-width:0;max-width:170px;box-sizing:border-box;";
div.innerHTML = '<div class="empty-note">— gone —</div>';
return div
}
const card = labCard(bug, {
uid: "hatch",
extraStyle: "flex:1;min-width:0;max-width:170px;",
onKill: cardDiv => {
bugsDrop(x => x.id === bug.id);
isChild ? (l.dead = !0) : (pA === bug ? st.pAdead = !0 : st.pBdead = !0);
freezeCardAsGone(cardDiv)
}
});
return abLbl(card, lbl), card.classList.add("card-meta"), isChild || parDiff(card, bug, l), card
};
if (pA || st.pAdead) parentsRow.appendChild(mkCard(pA, st.pAdead, !1, "A"));
if (pB || st.pBdead) parentsRow.appendChild(mkCard(pB, st.pBdead, !1, "B"));
const cc = mkCard(l.dead ? null : l, l.dead, !0);
childRow.appendChild(cc), markMeta(cc, l);
return
}
}
const abLbl = (card, l) => card.querySelector(".card-lbl").innerHTML = l ? ` <span style="color:#c8f">(${l})</span>` : "";
function labApplyCard(div, b) {
const isA = labSt.pA?.id === b.id,
isB = labSt.pB?.id === b.id;
abLbl(div, isA ? "A" : isB ? "B" : "");
const old = div.querySelector(".bt-breed");
old && old.remove();
if (labSt.pA && labSt.pB && (isA || isB)) {
const info = div.querySelector(".card-info"),
gb = document.createElement("button");
gb.className = "nav-lab bt-breed", gb.style = "position:absolute;left:0;top:100%;font-size:10px;padding:1px 8px;margin-top:2px;", gb.textContent = "🧬 Breed", gb.onclick = e => { e.stopPropagation(), breedNow() };
info && info.appendChild(gb)
}
const btn = div.querySelector(".bt-sel");
btn && (btn.textContent = isA || isB ? "Deselect" : "Select"), div.classList.toggle("card-sel", isA || isB), div.classList.toggle("card-off", !canParent(b))
}
function breedNow() {
if (boxFull()) return void toast("Box full");
labSt.pA && labSt.pB ? (labSt.larva = makeBug({
...computeOffspring(labSt.pA, labSt.pB),
wins: 0,
losses: 0,
juv: 1
}), labSt.pA.mated = labSt.pB.mated = 1, achKids(labSt.pA, labSt.pB), labSt.larva.dead || (bugsOwned.push(labSt.larva), achOwn(1), achChild(labSt.larva, parentTier(labSt.pA, labSt.pB)), trackDynasty(labSt.larva.gen)), SFX.hatch(), labSt.phase = "result", renderLab(), labFx()) : toast("Select two bugs!")
}
const bugOfCard = div => bugsOwned.find(x => String(x.id) === div.dataset.bid);
function labApplyAll(grid) {
grid.querySelectorAll(".card").forEach(div => {
const b = bugOfCard(div);
b && labApplyCard(div, b)
}), labBar()
}
function labPick(b, div, grid, addOnly) {
const selected = labSt.pA?.id === b.id || labSt.pB?.id === b.id;
if (selected && addOnly) return;
if (!selected && !canParent(b)) return void blocked(div);
if (!selected && boxFull()) return void blocked(div, "Box full");
labSt.pA?.id === b.id ? (labSt.pA = labSt.pB, labSt.pB = null) : labSt.pB?.id === b.id ? labSt.pB = null : labSt.pA ? labSt.pB ? (labSt.pA = labSt.pB, labSt.pB = b) : labSt.pB = b : labSt.pA = b, labApplyAll(grid)
}
const BREED_SORT = [
["name", "Nam", b => b.name.toLowerCase()],
["gen", "Gen", b => b.gen],
["con", "Con", b => b.con],
["str", "Str", b => b.str],
["arm", "Arm", b => b.arm],
["agi", "Agi", b => b.agi],
["int", "Int", b => b.int],
["per", "Per", b => b.per],
["abi", "Abi", b => b.abilities.length + b.abilities.map(id => ABILITIES[id].name).join()],
["pwr", "Pwr", statSum]
];
let labSort = "name", labDir = 1;
function setLabSort(k) { labDir = labSort === k ? -labDir : "name" === k ? 1 : -1, labSort = k, $("s-lab").classList.contains("active") ? renderLab() : renderBooGrid() }
function fillSort(el) {
el.style = "display:flex;gap:4px;flex-wrap:wrap;align-items:center;justify-content:center;width:100%;max-width:700px;margin-bottom:4px;";
el.innerHTML = '<span style="font-size:9px;color:#888;">Sort by</span>' +
BREED_SORT.map(([k, l]) => `<button class="bt${labSort===k?" card-sel":""}" style="min-width:0;height:auto;padding:2px 7px;font-size:9px;" onclick="setLabSort('${k}')">${l}</button>`).join("");
return el
}
// a stat sort orders equal values by Pwr in the same direction
const sortedOwned = () => { const val = BREED_SORT.find(r => r[0] === labSort)[2], tie = SK.includes(labSort); return [...bugsOwned].sort((x, y) => { const a = val(x), b = val(y); return labDir * ((a > b) - (a < b) || tie && statSum(x) - statSum(y)) }) };
function renderLabGrid(grid) {
grid.innerHTML = "", sortedOwned().forEach(b => {
const div = labCard(b, {
uid: "lab",
onImgTap: cardDiv => { cardDiv.dataset.gone || labPick(b, cardDiv, grid, !0) },
onKill: cardDiv => {
bugsDrop(x => x.id === b.id), labSt.pA?.id === b.id && (labSt.pA = null), labSt.pB?.id === b.id && (labSt.pB = null), labBar();
freezeCardAsGone(cardDiv), labApplyAll(grid)
}
});
const btn = document.createElement("button");
btn.className = "bt-sel", btn.style = "width:100%;margin-top:4px;font-size:10px;", div.appendChild(btn), div.dataset.bid = b.id, labApplyCard(div, b), div.onclick = e => {
if (e.stopPropagation(), div.dataset.gone) return;
closeKill(), labPick(b, div, grid, !1)
}, grid.appendChild(div)
}), labBar()
}
function labBar() {
const bar = $("lab-topbar");
if (!bar) return;
const st = labSt;
if (st.pA && st.pB) {
bar.innerHTML = `<button class="nav-lab wide">🧬 Breed ${st.pA.name} and ${st.pB.name}</button>`;
bar.querySelector("button").onclick = e => { e.stopPropagation(), breedNow() }
} else {
bar.innerHTML = '<button class="prim wide" disabled>Select Parent A and Parent B</button>'
}
}
// Lab Unmate button (Dev): clears mated and young (juv) of all owned bugs
const unmateAll = () => (bugsOwned.forEach(b => b.mated = b.juv = 0), labTab(labTabNow));
function closeKill() {
if (!killPh) return;
killPhClose && killPhClose();
killPhClose = null, killPh = null
}
const HUE_OFF = [-40, -20, 20, 40];
function markMeta(card, b) {
if (!b.meta) return;
const rows = card.querySelectorAll(".sr");
SK.forEach((k, i) => {
const row = rows[i + 1], m = b.meta[k], p = b.meta[k + "P"];
if (!row || !(m || p)) return;
rowTag(row, m, `<span style="display:inline-block;width:1ch;margin:0 4px 0 8px;color:${p?.[1] ? "#4f8" : "#e44"}">${p ? p[0] : ""}</span>` + (m ? (m > 0 ? "+" : "") + m : ""))
})
}
// text at the right end of a stat row (card-meta): green for d > 0, else red
const rowTag = (row, d, html) => row.insertAdjacentHTML("beforeend", `<span style="position:absolute;right:0;width:25px;font-size:8px;color:${d > 0 ? "#4f8" : "#e44"}">${html}</span>`);
// parent card on the NEW BUG! screen: each stat bar to the lower of parent and child in its colour, then green (child higher) or red (child lower) up to the other; child − parent at the row end
function parDiff(card, b, l) {
const rows = card.querySelectorAll(".sr"), k = 100 / statScale();
SK.forEach((s, i) => {
const d = l[s] - b[s], st = rows[i + 1]?.querySelector(".st");
if (!d || !st) return;
st.style.display = "flex", st.firstChild.style.width = clamp(k * min(b[s], l[s]), 0, 100) + "%";
st.insertAdjacentHTML("beforeend", `<div class="sf" style="width:${clamp(k * abs(d), 0, 100)}%;background:${d > 0 ? "#4f8" : "#e44"}"></div>`), rowTag(rows[i + 1], d, `<span style="margin-left:6px">${d > 0 ? "+" : ""}${d}</span>`)
})
}
const parentTier = (a, b) => max(tierOf(statSum(a)), tierOf(statSum(b))),
FX_SIZE = [0, .4, .55, .7, .85, 1], FX_SPREAD = [0, .4, .75, 1, 1, 1], FX_COL = ["#4cf", "#fd4", "#a4f", "#4f8", "#f48", "#fff"];
function labFx() {
const l = labSt.larva, cc = $("lab-child-row").firstChild, s = statSum(l);
if (l.dead) return;
let src = [], lv = starsOf(s);
if (tierOf(s) > parentTier(labSt.pA, labSt.pB)) {
const u = document.createElement("span");
u.textContent = " ▲", u.style = "color:#fd4;font-size:8px", cc.querySelector(".card-lbl").appendChild(u), lv = 5;
src = spans5(u)
} else if (tierOf(s) === parentTier(labSt.pA, labSt.pB) && s > max(statSum(labSt.pA), statSum(labSt.pB))) src = [...cc.querySelectorAll(".sx")].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.right, r.bottom] });
src.length && confetti(src, lv)
}
// 5 confetti spans along the bottom edge of an element
const spans5 = el => { const r = el.getBoundingClientRect(); return [0, 1, 2, 3, 4].map(i => [r.left + r.width * i / 5, r.left + r.width * (i + 1) / 5, r.bottom]) };
// confetti bursts from screen spans [x0, x1, y], size level lv 1-5; the n-th show of a game uses max n spans
function confetti(src, lv) {
src = src.slice(0, ++run.cf);
const cv = document.createElement("canvas"), cx = cv.getContext("2d"), d = devicePixelRatio || 1, W = innerWidth, H = innerHeight, k = FX_SIZE[lv];
let parts = [], left = src.length, last = performance.now();
cv.style = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:400", cv.width = W * d, cv.height = H * d, cx.scale(d, d), document.body.appendChild(cv);
src.forEach(([x0, x1, y], i) => setTimeout(() => {
left--;
for (let j = 0; j < 55; j++) { const a = rf(-.95 * PI, -.05 * PI), v = rf(260, 620); parts.push({ x: rf(x0, x1), y: y, vx: cos(a) * v * FX_SPREAD[lv], vy: sin(a) * v, w: rf(5, 9) * k, h: rf(3, 6) * k, r: rf(0, 6), vr: rf(-10, 10), c: FX_COL[j % 6], t: 0, life: rf(1.8, 2.8) }) }
}, 190 * i));
requestAnimationFrame(function step(now) {
const dt = min(.05, (now - last) / 1e3);
last = now, cx.clearRect(0, 0, W, H);
parts = parts.filter(p => {
p.t += dt, p.vx *= 1 - 1.2 * dt, p.vy = p.vy * (1 - 1.2 * dt) + 700 * dt, p.x += p.vx * dt, p.y += p.vy * dt, p.r += p.vr * dt;
const f = abs(cos(8 * p.t));
cx.save(), cx.globalAlpha = clamp(2 * (p.life - p.t), 0, 1), cx.translate(p.x, p.y), cx.rotate(p.r), cx.fillStyle = p.c, cx.fillRect(-p.w / 2, -p.h / 2 * f, p.w, p.h * f + 1), cx.restore();
return p.t < p.life && p.y < H + 40
});
parts.length || left ? requestAnimationFrame(step) : cv.remove()
})
}
// child of a and b: name, gen, line, hue, morph, abilities here; stats by inheritance method m from inherit.js (default = Settings Breeding method, Pure always game)
function computeOffspring(a, b, m = inhNow()) {
const name = childName(a, b), child = { gen: max(a.gen, b.gen) + 1, line: min(a.gen, b.gen) + 1, name: name || "Dead", dead: !name, meta: {}, pa: a.id, pb: b.id };
const hr = random();
child.hue = hr < 1 / 3 ? a.hue : hr < 2 / 3 ? b.hue : ((random() < .5 ? a.hue : b.hue) + HUE_OFF[ri(4)] + 360) % 360, child.morph = mixMorph(a, b);
// meta.mu = mutation per stat; meta[k] = final − base; meta[k + "P"] = [parent the .5 was rounded towards, above the parents' average]
const { st, mu, base } = inheritStats(a, b, m);
Object.assign(child, st), child.meta.mu = mu;
SK.forEach(k => { const s = a[k] + b[k], h = 2 * base[k] - s; child.meta[k] = child[k] - base[k], 1 === abs(h) && (child.meta[k + "P"] = [h > 0 === a[k] > b[k] ? "A" : "B", child[k] > s / 2]) });
return inheritAbilities(child, a, b), child
}
function labBack() {
const newId = labSt.larva.id;
openLab();
const div = document.querySelector(`.pick-grid .card[data-bid="${newId}"]`);
div && (div.scrollIntoView({ block: "center" }), tutStep || flashBlocked(div))
}
// ---- Lab tabs (Dev only): Breed = the Lab above, Tree = breeding rounds on the game's own bugs, Sim = inheritance methods side by side ----
// Tree works live on bugsOwned: any two unmated owned bugs pair (both become mated, Unmate frees them), kids join the game at once (no deleting; no achievements, toasts or sounds).
// Sim starts from a copy of the game's bugs and never writes back: own bug ids and own random (labIso). Leaving the Lab drops both.
let labTabNow = "breed", labJob = 0, simUI = null, treeUI = null;
// 200 bugs or more: labCap asks whether to delete the oldest 100, labOld = their ids (lowest ids)
const LAB_CAP = 200, labCap = n => n >= LAB_CAP && confirm(`${n} bugs: delete the oldest 100?`), labOld = bugs => new Set([...bugs].sort((a, b) => a.id - b.id).slice(0, 100).map(b => b.id));
const labIso = (S, f) => { const b = bid, r = rng; bid = S.bid, rng = S.rng; try { return f() } finally { S.bid = bid, bid = b, rng = r } };
// runs step() in frames of max 12 ms until it returns false (then done()); stops when the Lab is left or reopened
function labBatch(step, done) {
const id = labJob;
(function f() { if (id !== labJob || !$("s-lab").classList.contains("active")) return; const t = performance.now(); while (performance.now() - t < 12) if (!step()) return done(); requestAnimationFrame(f) })()
}
function labTab(t) {
labTabNow = t, document.querySelectorAll("#lab-tabs [data-t]").forEach(b => b.classList.toggle("card-sel", b.dataset.t === t));
$("lab-layout").style.display = "breed" === t ? "" : "none", $("lab-sim").style.display = "sim" === t ? "flex" : "none", $("lab-tree").style.display = "tree" === t ? "flex" : "none", $("bt-unmate").style.visibility = "sim" === t ? "hidden" : "";
"sim" === t ? simOpen() : "tree" === t ? treeOpen() : renderLab()
}
// ---- Tree model: target value "pwr" = stat sum, else one stat; order: target, then Pwr, then newer ----
const treeVal = (b, t) => "pwr" === t ? statSum(b) : b[t], treeCmp = t => (x, y) => treeVal(y, t) - treeVal(x, t) || statSum(y) - statSum(x) || y.id - x.id;
const treeBreed = (a, b) => (a.mated = b.mated = 1, bugsOwned.push(makeBug({ ...computeOffspring(a, b), wins: 0, losses: 0 })));
// ---- Tree tab UI (built on first open): views Tree (rows = generations), Tree H (columns = generations), Lines (x = generation), Chart ----
// closes the Tree Settings panel on a tap outside it and its button
const treeSetShut = e => { const s = $("tr-set"); s && !e.target.closest("#tr-set,#tr-setb") && (s.style.display = "none") };
function treeOpen() {
if (treeUI) return treeUI();
const T = $("lab-tree"), el = id => $("tr-" + id), O = { t: "pwr", c: 2, d: 0, agg: 0 }, hide = {};
const opt = (id, lbl, inner) => `<label>${lbl} ${inner.replace("<x", `<select id="tr-${id}"`).replace("<r", `<input type="range" id="tr-${id}"`)}</label>`;
T.innerHTML = `<div class="tr-row"><span id="tr-sum"></span><button id="tr-setb">Settings ▾</button></div>
<div class="tr-row" id="tr-views"><button data-v="0">Tree</button><button data-v="1" class="card-sel">Tree H</button><button data-v="2">Lines</button><button data-v="3">Chart</button></div>
<div id="tr-set">${opt("t", "Breed for", '<x><option value="pwr">Pwr</option></select>')}${opt("c", "Card", '<x><option value="0">Look</option><option value="1">Stats</option><option value="2">Look | stats</option><option value="3">Look over stats</option></select>')}${opt("d", "Density", '<span><r min="-100" max="100" step="10"> <b id="tr-dv"></b></span>')}</div>
<div id="tr-gen"><canvas id="tr-cv"></canvas><div id="tr-leg"><select id="tr-agg"><option value="0">best bug</option><option value="1">max</option><option value="2">average</option></select></div></div>
<div class="tr-row" id="tr-bot"><span></span><span><button id="tr-zo">−</button><span id="tr-zl"></span><button id="tr-zi">+</button><button id="tr-zf">Fit</button></span></div>`;
let view = 1, sel = [], anc = null, L = null;
const V = { s: 1, x: 8, y: 8 }, cv = el("cv"), dpr = () => devicePixelRatio || 1;
// ---- settings ----
SK.forEach(k => el("t").add(new Option(k.toUpperCase(), k)));
// density: slider −100…+100 %, 0 % = spacing 2× (factor 0.25…3.75)
const ui = () => el("dv").textContent = (O.d > 0 ? "+" : "") + O.d + " %", dz = () => 2 + O.d * .0175;
[["t"], ["c", 1], ["d", 1], ["agg", 1]].forEach(([k, num]) => {
const e = el(k); e.value = O[k], e.oninput = () => { O[k] = num ? +e.value : e.value, ui(), layout(), draw() }
});
el("setb").onclick = () => { const s = el("set").style; s.display = "block" === s.display ? "none" : "block" };
// a tap anywhere outside Settings closes it (same handler ref = added once)
document.addEventListener("pointerdown", treeSetShut, !0);
el("views").onclick = e => { const b = e.target.closest("[data-v]"); b && (view = +b.dataset.v, el("views").querySelectorAll("button").forEach(x => x.classList.toggle("card-sel", x === b)), anc = null, layout(), draw()) };
const byId = new Map();
// ---- card: mode 0 look, 1 stats, 2 look | stats side by side, 3 look over stats: [width, height without abilities] ----
const CW = 76, CS = [[CW, 72], [CW, 80], [146, 80], [CW, 125]], IMG = new Map(), MUC = { 0: "#fa4", 1: "#4f8", 2: "#4cf", "-1": "#e44" }, F = px => px + "px 'Share Tech Mono',monospace";
const tgt = b => treeVal(b, O.t), tLbl = () => "pwr" === O.t ? "Pwr" : O.t.toUpperCase(), cs = () => csOf(O.c);
// all cards one fixed size: content + room for the most abilities a bug can have (ABIL_MAX)
const csOf = m => [CS[m][0], CS[m][1] + 9 * ceil(ABIL_MAX / (2 === m ? 4 : 2))];
function img(b) {
let c = IMG.get(b.id);
if (!c) { c = document.createElement("canvas"), c.width = 136, c.height = 92; const g = c.getContext("2d"); g.scale(2, 2), drawMorphCentered(g, b, 68, 46, PI / 4), IMG.set(b.id, c) }
return c
}
// o: out = eliminated, dash = far copy, lbl = A
function card(g, b, x, y, mode, o = {}) {
const w = csOf(mode)[0], h = o.h || csOf(mode)[1], pa = byId.get(b.pa), pb = byId.get(b.pb), pp = pa && pb && !pa.gone && !pb.gone, mu = b.meta?.mu || {}, s = statSum(b), ab = b.abilities, n = w > 100 ? 4 : 2, rows = ceil(ab.length / n);
if (b.gone) return g.fillStyle = "#0d0d1a", g.fillRect(x, y, w, h), g.strokeStyle = "#444", g.lineWidth = 1, g.setLineDash([4, 3]), g.strokeRect(x + .5, y + .5, w - 1, h - 1), g.setLineDash([]), g.font = F(9), g.fillStyle = "#666", g.textAlign = "center", g.fillText("— gone —", x + w / 2, y + h / 2), void (g.textAlign = "left");
g.fillStyle = "#0d0d1a", g.fillRect(x, y, w, h), g.lineWidth = 1, g.strokeStyle = o.lbl ? "#c8f" : o.dash ? "#666" : b.mated ? "#644" : "#2a2a4a", g.setLineDash(o.dash && !o.lbl ? [4, 3] : []), g.strokeRect(x + .5, y + .5, w - 1, h - 1), g.setLineDash([]);
g.textBaseline = "alphabetic", g.textAlign = "left", g.font = F(9), g.fillStyle = "#fff", g.fillText(b.name, x + 3, y + 10, o.lbl ? w - 18 : w - 6);
o.lbl && (g.fillStyle = "#c8f", g.fillText(o.lbl, x + w - 10, y + 10));
g.font = F(8), g.fillStyle = TIER_COL[tierOf(s)] || "#888", g.fillText("G" + b.gen, x + 3, y + 20), g.fillStyle = pp && s > statSum(pa) && s > statSum(pb) ? "#4f8" : pp && s < statSum(pa) && s < statSum(pb) ? "#e44" : "#888", g.textAlign = "right", g.fillText(s, x + w - 3, y + 20), g.textAlign = "left";
1 !== mode && g.drawImage(img(b), x + 4, y + 23, 68, 46);
const sx = x + (2 === mode ? 70 : 0), sy = y + (3 === mode ? 71 : 26);
mode && SK.forEach((k, i) => {
const yy = sy + 9 * i, v = b[k], hi = pp && v > pa[k] && v > pb[k], lo = pp && v < pa[k] && v < pb[k];
g.font = F(7), g.fillStyle = MUC[mu[k]] || "#888", g.fillText(SN[i], sx + 3, yy + 6), g.fillStyle = "#222", g.fillRect(sx + 20, yy, 38, 6), g.fillStyle = "#cc7722", g.fillRect(sx + 20, yy, 38 * v / 20, 6);
g.fillStyle = hi ? "#4f8" : lo ? "#e44" : "#ccc", g.textAlign = "right", g.fillText(v, sx + CW - 3, yy + 6), g.textAlign = "left"
});
g.font = F(7), g.fillStyle = "#c8f", ab.forEach((id, i) => g.fillText(ABILITIES[id].name, x + 3 + i % n * (w - 6) / n, y + h - 3 - 9 * (rows - 1 - floor(i / n)), (w - 6) / n - 2));
o.out && (g.strokeStyle = "#e33", g.lineWidth = 2, g.beginPath(), g.moveTo(x + 4, y + 4), g.lineTo(x + w - 4, y + h - 4), g.moveTo(x + w - 4, y + 4), g.lineTo(x + 4, y + h - 4), g.stroke())
}
// ---- layout per view: items {b, r, x, y, h, out} in world units ----
// column g = generation g (Tree, Tree H, Lines); a bug with a kid of generation n > its own + 1 gets a copy in column n − 1,
// so every kid line goes one column right; a copy (column > own generation) = dashed frame; a copy with no card of the same bug in the column before gets "G<gen> –" on its left;
// a bug out of the game (archive) is crossed on its last copy; Lines: full dot = has a kid in the next column
function layout() {
byId.clear(), [...bugsOwned, ...bugsGone].forEach(b => byId.set(b.id, b));
// parent missing from the tree (lost before the archive) = empty "— gone —" card in its place
[...byId.values()].forEach(k => k.pa != null && [k.pa, k.pb].forEach(p => byId.has(p) || byId.set(p, { id: p, gone: 1, gen: max(1, k.gen - 1), hue: 0, name: "", abilities: [], ...Object.fromEntries(SK.map(s => [s, 0])) })));
const d = dz(), items = [], map = new Map(), pos = [], w = cs()[0], hr = cs()[1], own = new Set(bugsOwned.map(b => b.id)), end = new Map(), G = [], cmp = treeCmp(O.t), at = new Map(), kid = new Set();
let ya = 30;
byId.forEach(b => (end.set(b.id, b.gen), at.set(b.id, new Set([b.gen])))), byId.forEach(k => k.pa != null && [k.pa, k.pb].forEach(p => (end.set(p, max(end.get(p), k.gen - 1)), at.get(p).add(k.gen - 1), kid.add(p + ":" + (k.gen - 1)))));
byId.forEach(b => at.get(b.id).forEach(g => (G[g] ||= []).push(b)));
G.forEach((col, g) => {
const a = pos[g] = view ? 30 + (g - 1) * (w + 40 * d) : ya, out = b => !own.has(b.id) && end.get(b.id) === g;
col.sort(cmp), ya += hr + 40 * d, [...col.filter(b => !out(b)), ...col.filter(out)].forEach((b, i) => {
const it = { b, r: g, out: out(b), dash: g > b.gen, h: hr };
if (2 === view) Object.assign(it, { x: 30 + g * 36 * d, y: 24 + i * 22, full: kid.has(b.id + ":" + g) });
else { const c = 30 + i * ((view ? hr : w) + 6) + (it.out ? 14 : 0); it.x = view ? a : c, it.y = view ? c : a }
items.push(it), map.set(g + ":" + b.id, it)
})
});
L = { items, map, pos }
}
const inst = (r, id) => L.map.get(r - 1 + ":" + id) || L.map.get(r + ":" + id), on = it => !anc || anc.has(it.b.id);
// world bounds of the drawing (pan stops at its top-left, Fit fits it)
function bounds() {
if (3 === view) return [0, 0, 60 + topGen() * 24 * dz(), 310];
const [w, h] = view < 2 ? cs() : [10, 10], B = [0, 0, 0, 0];
L.items.forEach(i => (B[2] = max(B[2], i.x + w), B[3] = max(B[3], i.y + (i.h || h))));
return B
}
// ---- drawing ----
let raf = 0;
const draw = () => raf || (raf = requestAnimationFrame(paint));
function paint() {
raf = 0;
const k = dpr(), w = cv.clientWidth, h = cv.clientHeight;
cv.width !== round(w * k) && (cv.width = round(w * k)), cv.height !== round(h * k) && (cv.height = round(h * k));
// pan keeps at least 40 px of the drawing on screen (Fit may centre it)
if (L) { const B = bounds(); V.x = min(max(V.x, 40 - B[2] * V.s), w - 40 - B[0] * V.s), V.y = min(max(V.y, 40 - B[3] * V.s), h - 40 - B[1] * V.s) }
const g = cv.getContext("2d");
g.setTransform(k, 0, 0, k, 0, 0), g.fillStyle = "#000", g.fillRect(0, 0, w, h), g.setTransform(k * V.s, 0, 0, k * V.s, k * V.x, k * V.y);
el("zl").textContent = round(100 * V.s) + "%", el("leg").style.display = 3 === view ? "" : "none";
if (!L) return;
summary();
const vx0 = -V.x / V.s, vy0 = -V.y / V.s, vx1 = vx0 + w / V.s, vy1 = vy0 + h / V.s, vis = (x, y, a, b) => x + a > vx0 && x < vx1 && y + b > vy0 && y < vy1;
if (view < 2) {
const [cw, ch] = cs();
g.font = F(9), g.fillStyle = "#666", g.textAlign = "left";
g.fillText(sel.length ? "pick B" : "pick A", 30, 10);
L.pos.forEach((a, r) => view ? g.fillText("G" + r, a, 24) : g.fillText("G" + r, 2, a + 12));
tree(g, cw);
L.items.forEach(it => vis(it.x, it.y, cw, it.h) && (g.globalAlpha = on(it) ? 1 : .1, card(g, it.b, it.x, it.y, O.c, { h: it.h, out: it.out, dash: it.dash, lbl: sel[0] === it.b ? "A" : "" })));
g.globalAlpha = 1
}
2 === view && lines(g, vis);
3 === view && chart(g)
}
// Tree lines: parent → kid in the parent's colour at 40 % saturation (2 px); dashed grey = the same bug in column n − 1 → its card in column n
function tree(g, w) {
const a = (p, q) => view ? [p.x + w, p.y + p.h / 2, q.x, q.y + q.h / 2] : [p.x + w / 2, p.y + p.h, q.x + w / 2, q.y], ln = (p, q, c, lw, dash = []) => {
// gap 3 px at the start, 6 px at the end, arrowhead at the kid
const [x0, y0, x1, y1] = a(p, q), L = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, ex = x1 - 6 * ux, ey = y1 - 6 * uy, k = 3 + 2 * lw;
g.globalAlpha = on(p) && on(q) ? 1 : .1, g.strokeStyle = g.fillStyle = c, g.lineWidth = lw, g.setLineDash(dash), g.beginPath(), g.moveTo(x0 + 3 * ux, y0 + 3 * uy), g.lineTo(ex - k * ux, ey - k * uy), g.stroke();
g.setLineDash([]), g.beginPath(), g.moveTo(ex, ey), g.lineTo(ex - k * ux - k * .6 * uy, ey - k * uy + k * .6 * ux), g.lineTo(ex - k * ux + k * .6 * uy, ey - k * uy - k * .6 * ux), g.fill()
};
L.items.forEach(it => {
const o = L.map.get(it.r - 1 + ":" + it.b.id);
o ? ln(o, it, "#666", 1, [4, 3])
// copy with no card of the same bug in column n − 1: "G<gen> –" on its left (above in Tree)
: it.dash && (g.globalAlpha = on(it) ? 1 : .1, g.fillStyle = "#666", g.font = F(9), view ? (g.textAlign = "right", g.fillText("G" + it.b.gen + " –", it.x - 3, it.y + it.h / 2 + 3)) : (g.textAlign = "center", g.fillText("G" + it.b.gen + " –", it.x + w / 2, it.y - 4)), g.textAlign = "left");
it.b.pa != null && it.r === it.b.gen && [it.b.pa, it.b.pb].forEach(p => { const pt = L.map.get(it.r - 1 + ":" + p); pt && ln(pt, it, pt.b.gone ? "#555" : morphColor(pt.b.hue).replace(/,(\d+)%/, (_, v) => "," + round(v * .4) + "%"), 2) })
});
g.setLineDash([]), g.globalAlpha = 1
}
// Lines: x = generation, y = rank by target; solid = parent → kid, dashed = same bug in its next column
function lines(g, vis) {
const d = dz(), mx = "pwr" === O.t ? 60 : 20, A = (...q) => g.globalAlpha = q.every(on) ? 1 : .1;
g.font = F(9), g.fillStyle = "#666", L.pos.forEach((_, r) => g.fillText("G" + r, 30 + r * 36 * d - 6, 12));
L.items.forEach(it => {
const nx = L.items.find(q => q.b === it.b && q.r > it.r);
nx && !it.out && (A(it, nx), g.setLineDash([3, 3]), g.strokeStyle = "#557", g.lineWidth = 1, g.beginPath(), g.moveTo(it.x, it.y), g.lineTo(nx.x, nx.y), g.stroke(), g.setLineDash([]));
it.b.pa != null && it.r === it.b.gen && [it.b.pa, it.b.pb].forEach(p => { const pt = inst(it.r, p); pt && pt !== it && (A(it, pt), g.strokeStyle = morphColor(it.b.hue), g.lineWidth = .7, g.beginPath(), g.moveTo(pt.x, pt.y), g.lineTo(it.x, it.y), g.stroke()) })
});
L.items.forEach(it => {
if (!vis(it.x - 10, it.y - 10, 20, 20)) return;
const r = 2 + 7 * tgt(it.b) / mx, c = it.b.gone ? "#555" : morphColor(it.b.hue);
A(it), g.beginPath(), g.arc(it.x, it.y, r, 0, TAU), it.full ? (g.fillStyle = c, g.fill()) : (g.strokeStyle = c, g.lineWidth = 1.2, g.stroke());
it.out && (g.strokeStyle = "#e33", g.lineWidth = 1.2, g.beginPath(), g.moveTo(it.x - 4, it.y - 4), g.lineTo(it.x + 4, it.y + 4), g.moveTo(it.x + 4, it.y - 4), g.lineTo(it.x - 4, it.y + 4), g.stroke())
});
g.globalAlpha = 1
}
// Chart: 6 stats (left axis 0–20) and Pwr (right axis 0–60, dashed) of the owned bugs of each generation (none = gap)
const SC = ["#e44", "#fa4", "#fd4", "#4f8", "#4cf", "#c8f", "#fff"], SER = [...SN, "Pwr"];
SER.forEach((n, i) => { const b = document.createElement("button"); b.textContent = n, b.style.color = SC[i], b.onclick = () => (hide[i] = !hide[i], b.style.opacity = hide[i] ? .35 : 1, draw()), el("leg").appendChild(b) });
function chart(g) {
const d = dz(), G = topGen(), X = i => 30 + i * 24 * d, Y0 = 290, Hh = 240, x1 = X(G);
g.strokeStyle = "#333", g.lineWidth = 1, g.font = F(9), g.fillStyle = "#777";
for (let v = 0; v <= 20; v += 5) { const y = Y0 - Hh * v / 20; g.beginPath(), g.moveTo(X(0), y), g.lineTo(x1, y), g.stroke(), g.textAlign = "right", g.fillText(v, X(0) - 4, y + 3), g.textAlign = "left", g.fillText(3 * v, x1 + 4, y + 3) }
for (let i = 1; i <= G; i++) g.textAlign = "center", g.fillText("G" + i, X(i), Y0 + 12);
const agg = (T, f) => O.agg ? (1 === O.agg ? max(...T.map(f)) : T.reduce((s, b) => s + f(b), 0) / T.length) : f(T[0]);
const data = Array.from({ length: G + 1 }, (_, i) => { const T = bugsOwned.filter(b => b.gen === i).sort(treeCmp(O.t)); return T.length ? [...SK.map(k => agg(T, b => b[k])), agg(T, statSum) / 3] : null });
SER.forEach((_, j) => { if (hide[j]) return; g.strokeStyle = SC[j], g.lineWidth = 6 === j ? 2 : 1.3, g.setLineDash(6 === j ? [5, 3] : []), g.beginPath(), data.forEach((v, i) => v && g[data[i - 1] ? "lineTo" : "moveTo"](X(i), Y0 - Hh * v[j] / 20)), g.stroke() });
g.setLineDash([]), g.textAlign = "left"
}
const topGen = () => max(1, ...bugsOwned.map(b => b.gen));
function summary() {
const v = bugsOwned.map(tgt).sort((a, b) => b - a);
el("sum").textContent = `${v.length} bugs · ${inhNow()} · best ${tLbl()} ${v[0] ?? "-"} · avg ${v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "-"}`
}
// ---- taps: a tap on any card or dot of an owned unmated bug selects A, the tap on another owned bug B pairs at once; holding a bug shows only it and its ancestors until the next tap ----
function hit(sx, sy) { const x = (sx - V.x) / V.s, y = (sy - V.y) / V.s, w = cs()[0]; return !L ? null : 2 === view ? L.items.find(i => hypot(i.x - x, i.y - y) < 9) : view < 2 ? L.items.find(i => x >= i.x && x <= i.x + w && y >= i.y && y <= i.y + i.h) : null }
function tap(sx, sy) {
if (anc) return anc = null, draw();
const it = hit(sx, sy);
if (!it || !bugsOwned.includes(it.b) || it.b.mated) return;
sel[0] === it.b ? sel = [] : sel.length ? (treeBreed(sel[0], it.b), sel = [], layout()) : sel = [it.b], draw()
}
function ancestors(b, s = new Set()) { return s.has(b.id) || (s.add(b.id), [b.pa, b.pb].forEach(p => p != null && byId.get(p) && ancestors(byId.get(p), s))), s }
// ---- zoom and pan (only the drawing area) ----
const zoomAt = (f, sx, sy) => { const s = clamp(V.s * f, .05, 6); V.x = sx - (sx - V.x) * s / V.s, V.y = sy - (sy - V.y) * s / V.s, V.s = s, draw() };
el("zi").onclick = () => zoomAt(1.25, cv.clientWidth / 2, cv.clientHeight / 2);
el("zo").onclick = () => zoomAt(.8, cv.clientWidth / 2, cv.clientHeight / 2);
el("zf").onclick = () => {
if (!L) return;
const [x0, y0, x1, y1] = bounds(), w = cv.clientWidth, h = cv.clientHeight;
V.s = clamp(min(w / (x1 - x0 + 20), h / (y1 - y0 + 20)), .05, 6), V.x = (w - (x1 + x0) * V.s) / 2, V.y = (h - (y1 + y0) * V.s) / 2, draw()
};
const P = new Map(); let pan = null, pin = null, fl = null;
const loc = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
// pan inertia: release speed (px/ms) decays with time constant 300 ms
const fling = (t0, v) => { fl = v; requestAnimationFrame(function st(t) { if (fl !== v) return; const dt = min(50, t - t0); t0 = t, V.x += v[0] * dt, V.y += v[1] * dt, v[0] *= Math.exp(-dt / 300), v[1] *= Math.exp(-dt / 300), draw(), hypot(...v) > .02 ? requestAnimationFrame(st) : fl = null }) };
const pinch = () => { const [a, b] = [...P.values()]; return { d: hypot(a[0] - b[0], a[1] - b[1]), c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s: V.s, x: V.x, y: V.y } };
cv.onpointerdown = e => { fl = null, cv.setPointerCapture(e.pointerId), P.set(e.pointerId, loc(e)); P.size > 1 ? (pan = null, pin = pinch()) : (pan = { p: loc(e), x: V.x, y: V.y, mv: 0, h: [[...loc(e), e.timeStamp]] }, pan.t = setTimeout((q, it) => q === pan && !q.mv && (it = hit(...q.p)) && (q.hold = 1, anc = ancestors(it.b), draw()), 350, pan)) };
cv.onpointermove = e => {
if (!P.has(e.pointerId)) return;
P.set(e.pointerId, loc(e));
if (pin && P.size > 1) { const q = pinch(), s = clamp(pin.s * q.d / pin.d, .05, 6); V.x = q.c[0] - (pin.c[0] - pin.x) * s / pin.s, V.y = q.c[1] - (pin.c[1] - pin.y) * s / pin.s, V.s = s; return draw() }
if (!pan || pan.hold) return;
const [x, y] = loc(e), dx = x - pan.p[0], dy = y - pan.p[1];
(pan.mv || hypot(dx, dy) > 8) && (pan.mv = 1, V.x = pan.x + dx, V.y = pan.y + dy, draw()), pan.h.push([x, y, e.timeStamp]), pan.h = pan.h.filter(q => e.timeStamp - q[2] < 100)
};
cv.onpointerup = cv.onpointercancel = e => { if (pan?.hold) return P.delete(e.pointerId), pan = null; clearTimeout(pan?.t); const h = pan?.mv && pan.h, a = h && h[0], dt = a && e.timeStamp - a[2], [x, y] = loc(e); dt > 5 && e.timeStamp - h[h.length - 1][2] < 60 && fling(performance.now(), [(x - a[0]) / dt, (y - a[1]) / dt]); pan && !pan.mv && "pointerup" === e.type && tap(x, y), P.delete(e.pointerId), P.size || (pin = null), pan = null };
cv.addEventListener("wheel", e => { e.preventDefault(); const [x, y] = loc(e); e.ctrlKey ? zoomAt(Math.exp(-e.deltaY * .01), x, y) : (V.x -= e.deltaX, V.y -= e.deltaY, draw()) }, { passive: !1 });
new ResizeObserver(draw).observe(el("gen"));
// reopening the tab shows what the Breed tab and the game changed
ui(), layout(), draw(), treeUI = () => (layout(), draw())
}
// ---- Sim tab UI (built on first open): the chosen methods of inherit.js run side by side from the same start bugs ----
// Each mating pairs the two unmated bugs with the highest Pwr; charts, new bugs per round, log, bug table, full-screen family tree with lab-style parent pick.
function simOpen() {
if (simUI) return simUI();
const R = $("lab-sim"), q = id => $("sm-" + id), MS = Object.keys(INHERIT), COL = {}, PAL = ["#fa4", "#4f8", "#4cf", "#c8f", "#e44"];
MS.forEach((m, i) => COL[m] = PAL[i % PAL.length]);
const sel = (id, vals, d) => `<select id="sm-${id}">${vals.map(v => `<option${v === d ? " selected" : ""}${"max" === v ? ' value="0"' : ""}>${v}</option>`).join("")}</select>`, hb = h => `<button class="sm-q" data-h="${h}">?</button>`;
R.innerHTML = `<div class="sm-ctl" id="sm-ctl"><label>Method ${sel("cur", MS, inhNow())}</label>${hb("hM")}<label>Max bugs ${sel("cap", [5, 10, 20, 30, 50, 100, 200], 100)}</label><label>Can mate after ${sel("mat", [0, 1, 2, 3], 0)} rounds</label><label>Mates/round ${sel("nMate", ["max", 1, 2, 3, 4, 5, 6, 8, 10], "max")}</label>
<div class="sm-seg" id="sm-cmp"></div>
<label><input type="checkbox" id="sm-showNb" checked>Bug stats</label><label><input type="checkbox" id="sm-showCh" checked>Charts</label><label><input type="checkbox" id="sm-allM">Other methods</label><label><input type="checkbox" id="sm-trC">Tree</label>${hb("h0")}
<div class="sm-btns" id="sm-ctlBtns"><button id="sm-s1">m+</button><button id="sm-sR">s+</button><button id="sm-s10">s+10</button><button id="sm-play">▶</button>${sel("spd", [1, 3, 10, 30], 3)}<button id="sm-rst">Restart</button></div>
<div class="sm-help" id="sm-h0" hidden><p>Start: a copy of the game's bugs (Restart takes them again); the Sim never changes the game. Each mating pairs the two unmated bugs with the highest Pwr (stat sum). The child is unmated and can mate in the same round.</p><p>A round ends after the set number of matings, or when fewer than 2 unmated bugs remain. Then all bugs can mate again. Can mate after N rounds: a child born in round R can mate from round R + N.</p><p>Max bugs: mating goes on, and for every new child the weakest bug (lowest Pwr, never the new child) is removed. At 200 bugs the Sim offers to delete the oldest 100.</p><p>m+ = 1 mating. s+ = finish the round. s+10 = 10 whole rounds. ▶ / ■ = start / stop automatic matings. G = generation along the longest line of ancestors (max of parents + 1), L = along the shortest (min of parents + 1).</p><p>The methods marked in the row run in parallel; cards, log and table show the chosen method. Names, looks and abilities follow the game (computeOffspring); only the stats change with the method.</p></div>
<div class="sm-help" id="sm-hM" hidden></div><div class="sm-status" id="sm-status"></div></div>
<section class="sm-panel" id="sm-chPanel"><div class="sm-pt">CHARTS · 1 step = <span class="sm-seg" id="sm-xMode"><button data-v="m" class="card-sel">m</button><button data-v="s">s</button></span> · zoom <button id="sm-cO">−</button><button id="sm-cI">+</button><span id="sm-cZ">1×</span> ${hb("hC")}</div>
<div class="sm-help" id="sm-hC" hidden><p>1 step = m: x = mating number, dotted line = start of a round. 1 step = s: x = round number, each point = state at the end of the round.</p><p>Zoom: pinch with 2 fingers on a chart (or + / −, Ctrl + wheel), drag to move along the x axis. Red line = box full. Other methods: solid = average Pwr, dashed = best Pwr of each method.</p></div>
<div class="sm-charts"><div><canvas id="sm-c1"></canvas><div class="sm-leg" id="sm-l1"></div></div><div><canvas id="sm-c2"></canvas><div class="sm-leg" id="sm-l2"></div></div><div><canvas id="sm-c3"></canvas><div class="sm-leg" id="sm-l3"></div></div></div></section>
<section class="sm-panel" id="sm-nbPanel"><div class="sm-pt">NEW BUGS <select id="sm-nbR"></select> ${hb("hN")}</div>
<div class="sm-help" id="sm-hN" hidden><p>All children of the chosen round. Tap a child: its parents (A left, B right) take its place. Tap again to hide them.</p><p>Right of a stat bar: value, then A or B = the parent the .5 was rounded towards (green = above the parents' average, red = below), then the change from the base (+ or −). One block = 1 stat point.</p></div><div class="sm-nb" id="sm-nb"></div></section>
<div class="sm-tree" id="sm-tree" hidden><div class="sm-tbar" id="sm-tbar"><button id="sm-trX">← Back</button><button id="sm-zO">−</button><span id="sm-zL">100%</span><button id="sm-zI">+</button><button id="sm-zF">Fit</button>${hb("hT")}<span>view</span><span class="sm-seg" id="sm-tView"><button data-v="r" class="card-sel">rows</button><button data-v="u">uncrossed</button><button data-v="a">ancestors</button><button data-v="c">chain</button></span><span>rows</span><span class="sm-seg" id="sm-tRow"><button data-v="r" class="card-sel">round</button><button data-v="G">G</button><button data-v="g">L</button><button data-v="P">Pwr</button></span><span>align</span><span class="sm-seg" id="sm-tAl"><button data-v="l" class="card-sel">left</button><button data-v="c">center</button><button data-v="p">right</button><button data-v="w">crown</button><button data-v="m">mid</button></span></div>
<div class="sm-help" id="sm-hT" hidden><p>Family tree of the chosen method. ← Back returns. Zoom with − / + / Fit or pinch. m+, s+, s+10 and ▶ work here too.</p><p>rows = one row per round (inside a round one row per G), or per G, L, Pwr; align left / center / right / crown / mid places a child by its parents. uncrossed = fewer crossing lines. ancestors = the last tapped bug (or the best one) and its ancestors. chain = each round as one line of its children, small dotted boxes = copies of the other parent.</p><p>Tap like the lab (only bugs that have not mated in this round and are mature): 1st tap = parent A, 2nd tap on another bug = parent B. With A and B picked, m+ mates them in this method (the other methods do one automatic mating). A 3rd tap on A or B shows its line back to the start bugs. Faded = cannot mate this round, grey dashed = no longer in the box. Line colour: green = child has higher Pwr than this parent, red = lower, yellow = equal.</p></div><div class="sm-tsc" id="sm-trSc"></div></div>
<section class="sm-panel"><div class="sm-pt">LOG</div><div class="sm-log" id="sm-log"></div></section>
<section class="sm-panel sm-pop"><div class="sm-pt">BUGS · sort <span class="sm-seg" id="sm-pSort"><button data-v="n">Name</button><button data-v="G">G</button><button data-v="g">L</button><button data-v="P" class="card-sel">Pwr</button></span></div><div id="sm-pop"></div></section>`;
let S, SIMS = {}, cmp = new Set(Object.keys(INHERIT)), cur = inhNow();
// ---- model: one simulation per method on a copy of the game's bugs, each with its own bug ids (from the game's next id) and own random ----
const scaleOf = (o, s) => max(s, ...SK.map(k => o[k] >= 11 ? 20 : o[k] >= 6 ? 10 : 5));
const K = () => +q("nMate").value || Infinity, mat = () => +q("mat").value, cap = () => +q("cap").value;
const unmated = () => S.bugs.filter(b => !b.mated && b.r + mat() <= S.round), canMate = () => S.mates < K() && unmated().length >= 2;
const runM = () => MS.filter(m => m === cur || cmp.has(m));
function restart() {
play(0), tA = tB = tLin = tNew = 0;
const base = JSON.stringify(bugsOwned.map(b => ({ ...b, mated: 0, r: -9 }))), sd = 1 + floor(Date.now() % 1e9);
SIMS = {};
for (const m of MS) {
S = SIMS[m] = { m, bid, rng: seedRng(sd), bugs: JSON.parse(base), round: 1, mates: 0, n: 0, hist: [], rStarts: [0], mt: [], scale: 5, log: [] };
S.start = S.bugs.slice(), S.bugs.forEach(b => S.scale = scaleOf(b, S.scale)), S.log.push(`Start: ${S.bugs.map(b => `${b.name} (${statSum(b)})`).join(", ") || "no bugs"}`), S.bugs.length && snap(null)
}
S = SIMS[cur], render()
}
function snap(child) {
const sums = S.bugs.map(statSum), best = S.bugs.reduce((x, y) => statSum(y) > statSum(x) ? y : x);
S.hist.push({ best: max(...sums), avg: sums.reduce((a, b) => a + b, 0) / sums.length, child: child ? statSum(child) : null, bs: SK.map(k => best[k]), bA: best.abilities.length, cA: child ? child.abilities.length : null, pA: S.bugs.reduce((a, b) => a + b.abilities.length, 0) / S.bugs.length })
}
function newRound() { S.bugs.forEach(b => b.mated = 0), S.mates = 0, S.round++, S.rStarts.push(S.n), S.log.push(`— Round ${S.round} —`) }
function step() {
if (!canMate()) {
newRound();
if (!canMate()) { if (!S.bugs.some(b => b.r + mat() > S.round)) return S.round--, S.rStarts.pop(), S.log.pop(), S.log.push("Needs 2 bugs to mate."), 0; S.log[S.log.length - 1] += " no mature pair"; return 1 }
}
const u = labIso(S, () => shuf(unmated()));
return mate(...u.sort((x, y) => statSum(y) - statSum(x))), 1
}
function mate(a, b) {
const c = labIso(S, () => makeBug({ ...computeOffspring(a, b, S.m), wins: 0, losses: 0, pa: a.id, pb: b.id, r: S.round }));
a.mated = b.mated = 1, S.bugs.push(c), S.scale = scaleOf(c, S.scale), S.mates++, S.n++;
let rm = "";
if (S.bugs.length > cap()) { const w = labIso(S, () => shuf(S.bugs.filter(x => x !== c))).sort((x, y) => statSum(x) - statSum(y))[0]; S.bugs.splice(S.bugs.indexOf(w), 1), S.fullAt ??= S.n, rm = ` · removed ${w.name} (${statSum(w)})` }
const s = statSum(c), pt = max(tierOf(statSum(a)), tierOf(statSum(b)));
c.badge = tierOf(s) > pt ? "▲ NEW TIER" : tierOf(s) === pt && s > max(statSum(a), statSum(b)) && starsOf(s) ? "★".repeat(starsOf(s)) : "";
S.mt.push({ r: S.round, a, b, c }), S.log.push(`#${S.n} R${S.round}: ${a.name} (${statSum(a)}) × ${b.name} (${statSum(b)}) → ${c.name} (${s}) T${tierOf(s)}${c.badge ? " " + c.badge : ""}${c.abilities.length ? " [" + c.abilities.map(i => ABILITIES[i].name).join(", ") + "]" : ""}${rm}`);
snap(c), canMate() || S.log.push(`End of round ${S.round} (${S.bugs.length} bugs).`)
}
const canPick = b => S.bugs.includes(b) && !b.mated && b.r + mat() <= S.round;
function manual() {
const [a, b] = [tA, tB].map(id => S.bugs.find(x => x.id === id));
if (!a || !b || !canPick(a) || !canPick(b)) return;
for (const m of runM()) S = SIMS[m], m === cur ? (canMate() || newRound(), mate(a, b), tNew = S.bugs.at(-1).id) : step();
S = SIMS[cur], tA = tB = tLin = 0, cap200(), render()
}
function stepAll() { let ok = 1; for (const m of runM()) S = SIMS[m], ok = step() && ok; return S = SIMS[cur], cap200(), ok }
// 200 bugs in a method: one question for all methods that reached it; yes = each drops its oldest 100, no = not asked again until Restart
function cap200() {
const big = runM().map(m => SIMS[m]).filter(T => !T.no && T.bugs.length >= LAB_CAP);
if (!big.length) return;
play(0);
const ok = labCap(big[0].bugs.length);
big.forEach(T => { if (!ok) return T.no = 1; const d = labOld(T.bugs); T.bugs = T.bugs.filter(b => !d.has(b.id)), T.log.push("Deleted the oldest 100 bugs.") })
}
// whole rounds run in frames (labBatch) so the phone never freezes
function nextRound(k) {
let i = 0;
labBatch(() => { if (!stepAll()) return 0; canMate() && ++i < 500 || (i = 0, k--); return k > 0 }, render)
}
// ---- views ----
let nbR = 0, selC = 0, xm = "m", pSort = "P", tRow = "r", tAl = "l", tView = "r", tA = 0, tB = 0, cz = 1, cp = 1, tm = 0, tLin = 0, tNew = 0, tZ = 1, tW = 1, tH = 1;
function tree() {
const born = {}, all = [...S.start, ...S.mt.map(x => (born[x.c.id] = x.r, x.c))], alive = new Set(S.bugs.map(b => b.id)), par = {}, kids = {}, anc = new Set(), NW = 160, NH = 44, CH = 34, CWs = 76, CW = NW + 24, RH = NH + 90, N = [], E = [], at = {};
S.mt.forEach(x => { par[x.c.id] = [x.a, x.b], [x.a, x.b].forEach(p => (kids[p.id] = kids[p.id] || []).push(x.c)) });
const up = id => { if (anc.has(id)) return; anc.add(id), (par[id] || []).forEach(p => up(p.id)) }; tLin && up(tLin);
const pl = (par[tLin] || []).map(p => p.id), add = (b, x, y, cp) => { const n = { b, x, y, cp, w: cp ? CWs : NW, h: cp ? CH : NH }; return N.push(n), cp || (at[b.id] = n), n }, lab = [];
if ("a" === tView) {
const root = all.find(b => b.id === (tLin || tA)) || S.bugs.reduce((x, y) => statSum(y) > statSum(x) ? y : x), set = new Set(), xs = { [root.id]: 0 }, walk = b => set.has(b) || (set.add(b), (par[b.id] || []).forEach(walk)); walk(root);
const list = [...set].sort((a, b) => a.id - b.id); [...list].reverse().forEach(b => (par[b.id] || []).forEach((p, k) => xs[p.id] ??= xs[b.id] + (k ? 1 : -1) * CW / 2));
list.forEach((b, i) => add(b, xs[b.id], 30 + i * (NH + 40))), lab.push([30 + (list.length - 1) * (NH + 40), "root"]), list.forEach(b => (par[b.id] || []).forEach(p => E.push([at[p.id], at[b.id], "j"])))
} else if ("c" === tView) {
let y = 30; lab.push([y, "start"]), S.start.forEach((b, i) => add(b, i * CW, y)), y += NH + 60;
for (let r = 1; r <= S.round; r++) {
const ms = S.mt.filter(x => x.r === r); if (!ms.length) continue; lab.push([y, "round " + r]); let prev = null;
ms.forEach((x, i) => { const c = add(x.c, i * CW, y + CH + 30); [x.a, x.b].filter(p => p !== prev?.b).forEach((p, k) => E.push([add(p, c.x + k * (CWs + 8), y, 1), c, "v"])), prev && [x.a, x.b].includes(prev.b) && E.push([prev, c, "h"]), prev = c }), y += CH + 30 + NH + 80
}
} else {
const key = "r" === tRow ? b => (born[b.id] || 0) * 1e3 + b.gen : { G: b => b.gen, g: b => b.line || b.gen, P: statSum }[tRow];
const vals = [...new Set(all.map(key))].sort((a, b) => a - b), rows = vals.map(v => all.filter(b => key(b) === v)), idx = {};
if ("u" === tView) for (let k = 0; k < 6; k++) {
(k % 2 ? [...rows].reverse() : rows).forEach(row => {
row.forEach((b, i) => idx[b.id] ??= i);
const nb = b => (k % 2 ? kids[b.id] || [] : par[b.id] || []).filter(x => idx[x.id] != null).map(x => idx[x.id]), bc = b => { const v = nb(b); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : idx[b.id] };
row.sort((p, x) => bc(p) - bc(x)).forEach((b, i) => idx[b.id] = i)
})
}
rows.forEach((row, r) => {
const y = 30 + r * RH, v = vals[r], used = []; let lx = -CW;
lab.push([y, "r" === tRow ? (r && floor(vals[r - 1] / 1e3) === floor(v / 1e3) ? "" : floor(v / 1e3) ? "round " + floor(v / 1e3) + " · " : "start · ") + "G" + v % 1e3 : { G: "G", g: "L", P: "Pwr" }[tRow] + " " + v]);
const mid = b => { const ps = (par[b.id] || []).map(p => at[p.id]).filter(Boolean); return ps.length ? ps.reduce((s, p) => s + p.x, 0) / ps.length : null }, c0 = i => (i - (row.length - 1) / 2) * CW, ct = "u" !== tView && tAl;
if ("w" === ct) return row.map((b, i) => [b, mid(b) ?? c0(i)]).sort((p, x) => p[1] - x[1]).forEach(([b], i) => add(b, c0(i), y));
row.forEach((b, i) => {
const ps = (par[b.id] || []).map(p => at[p.id]).filter(Boolean), [m, o] = ps.length > 1 && ps[1].b.gen > ps[0].b.gen ? [ps[1], ps[0]] : ps;
let x = "m" === ct ? mid(b) ?? c0(i) : "u" === tView || !m ? lx + CW : "l" === tAl ? min(...ps.map(p => p.x)) + CW : "p" === tAl ? max(...ps.map(p => p.x)) + CW : (() => { const lo = min(...N.map(n => n.x)) - CW, hi = max(...N.map(n => n.x)) + CW, cs = o ? [2 * m.x - o.x, 2 * o.x - m.x, (m.x + o.x) / 2] : [m.x]; return cs.find(v => v >= lo && v <= hi && !used.some(u => abs(u - v) < CW)) ?? clamp(cs[0], lo, hi) })();
for (let k = 1; used.some(u => abs(u - x) < CW); k++) x += "m" === ct ? (k % 2 ? k : -k) * CW : CW;
used.push(x), lx = max(lx, x), add(b, x, y)
})
});
S.mt.forEach(x => [x.a, x.b].forEach(p => at[p.id] && E.push([at[p.id], at[x.c.id], "j"])))
}
const x0 = min(...N.map(n => n.x)); N.forEach(n => n.x += 8 - x0);
const W = tW = 16 + max(...N.map(n => n.x + n.w)), H = tH = 40 + max(...N.map(n => n.y + n.h)), col = (p, c) => { const a = statSum(p.b), b = statSum(c.b); return b > a ? "#4f8" : b < a ? "#e44" : "#fd4" };
const ln = ([p, c, t]) => { const on = anc.has(c.b.id), d = "h" === t ? `M${p.x + p.w} ${p.y + p.h / 2}L${c.x} ${c.y + c.h / 2}` : "v" === t ? `M${p.x + p.w / 2} ${p.y + p.h}L${p.x + p.w / 2} ${c.y}` : `M${p.x + p.w / 2} ${p.y + p.h}L${c.x} ${c.y}`; return `<path d="${d}" fill="none" stroke="${tLin && on ? "#4cf" : col(p, c)}" stroke-opacity="${tLin ? on ? 1 : .08 : .7}" stroke-width="${on ? 1.8 : 1.2}"/>` };
return `<svg width="${W * tZ}" height="${H * tZ}" viewBox="0 0 ${W} ${H}" font-family="'Share Tech Mono',monospace" font-size="10">${lab.map(([y, t]) => `<text x="8" y="${y - 8}" fill="#888">${t}</text>`).join("")}${E.map(ln).join("")}${N.map(({ b, x, y, w, h, cp }) => `<g data-t="${b.id}" style="cursor:pointer"><foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="sm-tn${cp ? " cp" : ""}${b.id === tA ? " sa" : b.id === tB ? " sb" : b.id === tNew ? " on" : pl.includes(b.id) ? " hl" : ""}${!alive.has(b.id) ? " gone" : canPick(b) ? "" : " off"}">${cp ? `<div class="sm-chead"><div class="sm-cname">${b.name}</div><div class="sm-pw"><b>${statSum(b)}</b></div></div>` : head(b)}</div></foreignObject></g>`).join("")}</svg>`
}
const gl = b => `G${b.gen} L${b.line || b.gen}`;
const head = (b, fx) => { const s = statSum(b), st = "★".repeat(starsOf(s)); return `<div class="sm-chead"><div class="sm-cname">${b.name}</div><div class="sm-pw">Pwr <b>${s}</b></div></div><div class="sm-cmeta">T${tierOf(s)} · ${gl(b)}${st ? ` <span${fx && "★" === b.badge?.[0] ? ' class="sm-badge"' : ""}>${st}</span>` : ""}${fx && "▲" === b.badge?.[0] ? ` <span class="sm-badge">${b.badge}</span>` : ""}</div>` };
// bug cards = the game's owned-bug card (bugCard, the Lab card without the kill button: a kill would play a sound and count achievements); kids show markMeta
const card = (b, pre, lbl) => { const d = bugCard(b, pre); return d.dataset.c = b.id, lbl ? d.insertAdjacentHTML("afterbegin", `<div class="sm-code">PARENT ${lbl}</div>`) : markMeta(d, b), d };
function chart(id, legId, yT, series, yMax, yTicks, note) {
const cv = q(id), dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr, cv.height = H * dpr;
const g = cv.getContext("2d"); g.scale(dpr, dpr);
const L = 30, Rr = 8, T = 18, B = 30, ia = "m" === xm ? S.hist.map((h, i) => i) : [0, ...S.rStarts.slice(1), ...(S.n > S.rStarts.at(-1) ? [S.n] : [])], N = cN = ia.length, w = cWn = max(2, ceil(N / cz)), o = max(0, round(cp * (N - w))), idx = ia.slice(o, o + w), n = idx.length - 1, xs = i => L + (W - L - Rr) * (n ? (i - o) / n : 0), ys = v => T + (H - T - B) * (1 - v / yMax);
g.font = "10px 'Share Tech Mono',monospace", g.fillStyle = "#888", g.strokeStyle = "#2a2a4a", g.lineWidth = 1;
yTicks.forEach(v => { g.beginPath(), g.moveTo(L, ys(v) + .5), g.lineTo(W - Rr, ys(v) + .5), g.stroke(), g.textAlign = "right", g.fillText(v, L - 4, ys(v) + 3) });
g.setLineDash([2, 3]), ("m" === xm ? S.rStarts.slice(1).filter(i => i >= o && i <= o + n) : []).forEach(i => { g.beginPath(), g.moveTo(xs(i) + .5, T), g.lineTo(xs(i) + .5, H - B), g.stroke() }), g.setLineDash([]);
const fp = null == S.fullAt ? -1 : "m" === xm ? S.fullAt : ia.findIndex(i => i >= S.fullAt);
if (fp >= o && fp <= o + n) { const x = xs(fp) + .5; g.save(), g.globalAlpha = .6, g.strokeStyle = g.fillStyle = "#e44", g.beginPath(), g.moveTo(x, T), g.lineTo(x, H - B), g.stroke(), g.textAlign = x > W - 40 ? "right" : "left", g.fillText("full", x > W - 40 ? x - 3 : x + 3, T + 8), g.restore() }
g.textAlign = "center"; const st = max(1, ceil(n / 8)); for (let i = o; i <= o + n; i += st) g.fillText(i, xs(i), H - 18);
g.fillText("m" === xm ? "mating #" : "round #", L + (W - L - Rr) / 2, H - 3), g.textAlign = "left", g.fillText(yT, L, 10);
series.forEach(([, col, f, dots, hist = S.hist, dash]) => { g.strokeStyle = g.fillStyle = col, g.lineWidth = 1.6, g.setLineDash(dash ? [5, 4] : []), g.beginPath(); let on = 0; idx.forEach((hi, j) => { const i = o + j, v = f(hist[hi] || hist.at(-1)); if (null == v) return; dots ? g.fillRect(xs(i) - 1.5, ys(v) - 1.5, 3, 3) : (on ? g.lineTo(xs(i), ys(v)) : g.moveTo(xs(i), ys(v)), on = 1) }), dots || g.stroke() });
g.setLineDash([]), q(legId).innerHTML = series.filter(x => x[0]).map(([lab, col]) => `<span><i style="background:${col}"></i>${lab}</span>`).join("") + (note ? `<span>${note}</span>` : "")
}
function render() {
if (!S.hist.length) return q("status").textContent = "Needs bugs in the game.";
const h = S.hist.at(-1), all = q("allM").checked, ms = runM();
q("cmp").innerHTML = "compare " + MS.map(m => `<button class="${cmp.has(m) ? "card-sel" : ""}" data-m="${m}" style="color:${COL[m]}">${m}</button>`).join("");
const bb = S.bugs.reduce((x, y) => statSum(y) > statSum(x) ? y : x);
q("status").innerHTML = `R <b>${S.round}</b>, mates <b>${S.n}</b> (+${S.mates}), bugs <b>${S.bugs.length}</b>/${cap()}, Pwr <b>${h.best}</b>, ${gl(bb)}`;
q("nbPanel").hidden = !q("showNb").checked, q("chPanel").hidden = !q("showCh").checked;
const rs = [...new Set(S.mt.map(x => x.r))], nr = rs.includes(nbR) ? nbR : rs[rs.length - 1];
q("nbR").innerHTML = `<option value="0">latest</option>` + rs.map(r => `<option value="${r}"${r === nbR ? " selected" : ""}>R${r} (${S.mt.filter(x => x.r === r).length})</option>`).join("");
const nb = q("nb"); nb.innerHTML = rs.length ? "" : "<div class='sm-cmeta'>Press m+.</div>";
S.mt.filter(x => x.r === nr).forEach(({ a, b, c }) => { c.id === selC && nb.append(card(a, "sm-pa-", "A"), card(b, "sm-pb-", "B")); const d = card(c, "sm-c-"); c.id === selC && d.classList.add("card-sel"), nb.append(d) });
if (q("showCh").checked) {
const yM = min(60, ceil((max(...ms.map(m => SIMS[m].hist.at(-1).best)) + 2) / 10) * 10);
chart("c1", "l1", "Pwr (stat sum)", all ? ms.flatMap(m => [[m, COL[m], x => x.avg, 0, SIMS[m].hist], ["", COL[m], x => x.best, 0, SIMS[m].hist, 1]]) : [["best Pwr", "#4f8", x => x.best], ["avg Pwr", "#fa4", x => x.avg], ["child", "#fff", x => x.child, 1]], yM, [0, 10, 20, 30, 40, 50, 60].filter(v => v <= yM), all ? "solid avg, dashed best" : "");
const sM = max(5, ...S.hist.flatMap(x => x.bs)), sY = sM <= 5 ? 5 : sM <= 10 ? 10 : 20;
chart("c2", "l2", "stat value of the best bug", SK.map((k, i) => ["best " + SN[i], ["#e44", "#fa4", "#4f8", "#4cf", "#c8f", "#fd4"][i], x => x.bs[i]]), sY, 5 === sY ? [0, 1, 2, 3, 4, 5] : 10 === sY ? [0, 2, 4, 6, 8, 10] : [0, 5, 10, 15, 20]);
chart("c3", "l3", "number of abilities", [["best bug abil.", "#4f8", x => x.bA], ["avg abil.", "#fa4", x => x.pA], ["child abil.", "#c8f", x => x.cA, 1]], 4, [0, 1, 2, 3, 4])
}
[tA, tB] = [tA, tB].filter(id => id && canPick(S.bugs.find(x => x.id === id))).concat(0, 0), tA || (tLin = 0), q("tree").hidden || (q("trSc").innerHTML = tree());
q("log").textContent = S.log.slice(-60).join("\n"), q("log").scrollTop = 1e9;
const [sf, sd] = { n: [b => b.id, 1], G: [b => b.gen, -1], g: [b => b.line || b.gen, -1], P: [statSum, -1] }[pSort], sorted = [...S.bugs].sort((x, y) => sd * (sf(x) - sf(y)) || x.id - y.id), pp = {};
S.mt.forEach(x => pp[x.c.id] = [statSum(x.a), statSum(x.b)]);
const vs = (b, s, p = pp[b.id]) => p ? s > max(...p) ? ' style="color:#4f8"' : s < min(...p) ? ' style="color:#e44"' : "" : "";
q("pop").innerHTML = `<table><tr><th>Name</th><th>G</th><th>Pwr</th><th>T</th>${SN.map(s => `<th>${s}</th>`).join("")}<th>Abilities</th><th></th></tr>${sorted.map(b => { const s = statSum(b); return `<tr${vs(b, s)}><td>${b.name}</td><td>${gl(b)}</td><td>${s}</td><td>${tierOf(s)}</td>${SK.map(k => `<td>${b[k]}</td>`).join("")}<td class="sm-ab">${b.abilities.map(i => ABILITIES[i].name).join(", ")}</td><td class="sm-mated">${b.mated ? "mated" : ""}</td></tr>` }).join("")}</table>`
}
// ---- controls ----
q("cur").onchange = e => { cur = e.target.value, S = SIMS[cur], tA = tB = tLin = tNew = 0, render() };
q("cmp").onclick = e => { const b = e.target.closest("[data-m]"); b && (cmp.has(b.dataset.m) ? cmp.delete(b.dataset.m) : cmp.add(b.dataset.m), restart()) };
q("allM").onchange = render;
const seg = (id, f) => q(id).onclick = e => { const b = e.target.closest("[data-v]"); b && (q(id).querySelectorAll("button").forEach(x => x.classList.toggle("card-sel", x === b)), f(b.dataset.v), render()) };
seg("xMode", v => xm = v), seg("pSort", v => pSort = v), seg("tRow", v => tRow = v), seg("tAl", v => tAl = v), seg("tView", v => tView = v);
const sc = q("trSc"), zoom = z => { z = clamp(z, .1, 4); const f = z / tZ, w = sc.clientWidth, h = sc.clientHeight, l = (sc.scrollLeft + w / 2) * f - w / 2, t = (sc.scrollTop + h / 2) * f - h / 2, v = sc.querySelector("svg"); tZ = z, q("zL").textContent = round(z * 100) + "%", v && (v.setAttribute("width", tW * z), v.setAttribute("height", tH * z)), sc.scrollLeft = l, sc.scrollTop = t };
q("zI").onclick = () => zoom(tZ * 1.25), q("zO").onclick = () => zoom(tZ / 1.25), q("zF").onclick = () => zoom(min(sc.clientWidth / tW, sc.clientHeight / tH));
let pz = null; const td = e => hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
sc.addEventListener("touchstart", e => { 2 === e.touches.length && (pz = [td(e), tZ]) }, { passive: !0 });
sc.addEventListener("touchmove", e => { pz && 2 === e.touches.length && (e.preventDefault(), zoom(pz[1] * td(e) / pz[0])) }, { passive: !1 });
sc.addEventListener("touchend", e => { e.touches.length < 2 && (pz = null) });
sc.addEventListener("wheel", e => { e.ctrlKey && (e.preventDefault(), zoom(tZ * (e.deltaY < 0 ? 1.1 : 1 / 1.1))) }, { passive: !1 });
q("trX").onclick = () => { q("tree").hidden = !0, q("trC").checked = !1, q("ctl").insertBefore(q("ctlBtns"), q("h0")), q("ctl").append(q("status")) };
sc.onclick = e => {
const g = e.target.closest("[data-t]"), id = g ? +g.dataset.t : 0, ok = id && canPick(S.bugs.find(x => x.id === id));
tNew = 0, tA && tB ? id === tA || id === tB ? (tA = id, tB = 0, tLin = id) : tA = tB = tLin = 0 : tA ? id === tA ? tLin = id : ok ? (tB = id, tLin = 0) : tA = tLin = 0 : ok && (tA = id), render()
};
q("trC").onchange = () => { q("tree").hidden = !1, q("tbar").append(q("ctlBtns"), q("status")), render() };
R.querySelectorAll(".sm-q").forEach(b => b.onclick = () => { const h = q(b.dataset.h); h.hidden = !h.hidden });
q("hM").innerHTML = MS.map(m => { const [n, b, w, p] = INHERIT[m]; return `<p><b style="color:${COL[m]}">${m}</b> ${n}: base ${{ p: "average, .5 random", r: "random between the parents" }[b]}; mutates ${{ 2: "2 random stats", 6: "all 6", xy: "x or y + 1 of z" }[w]}; −2/−1/0/+1/+2 = ${p.join("/")} %</p>` }).join("");
q("nbR").onchange = e => { nbR = +e.target.value, render() };
q("nb").onclick = e => { const c = e.target.closest("[data-c]"); c && (selC = selC === +c.dataset.c ? 0 : +c.dataset.c, render()) };
// automatic matings stop and the simulation is dropped when the Lab is left or reopened
const job = labJob, play = on => { clearInterval(tm), tm = on ? setInterval(() => job !== labJob || !$("s-lab").classList.contains("active") ? play(0) : (stepAll() || play(0), render()), 1e3 / q("spd").value) : 0, q("play").textContent = tm ? "■" : "▶" };
q("play").onclick = () => play(!tm), q("spd").onchange = () => tm && play(1);
const cZoom = z => { cz = clamp(z, 1, 64), q("cZ").textContent = round(10 * cz) / 10 + "×", render() };
q("cI").onclick = () => cZoom(2 * cz), q("cO").onclick = () => cZoom(cz / 2);
let cN = 1, cWn = 1, g0 = null; const ptr = new Map(), gest = () => { const p = [...ptr.values()]; return { n: p.length, x: p.reduce((s, x) => s + x.x, 0) / (p.length || 1), d: p.length > 1 ? hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0, z: cz, p: cp } };
["c1", "c2", "c3"].forEach(id => {
const cv = q(id), set = e => ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); cv.style.touchAction = "pan-y";
cv.onpointerdown = e => { set(e), cv.setPointerCapture(e.pointerId), g0 = gest() };
cv.onpointerup = cv.onpointercancel = e => { ptr.delete(e.pointerId), g0 = gest() };
cv.onpointermove = e => { if (!ptr.has(e.pointerId)) return; set(e); const g = gest(); if (!g0 || g.n !== g0.n) return void (g0 = g); 2 === g.n && g0.d > 10 ? cZoom(g0.z * g.d / g0.d) : 1 === g.n && cN > cWn && (cp = clamp(g0.p - (g.x - g0.x) / (cv.clientWidth - 38) * (cWn - 1) / (cN - cWn), 0, 1), render()) };
cv.addEventListener("wheel", e => { e.ctrlKey && (e.preventDefault(), cZoom(cz * (e.deltaY < 0 ? 1.2 : 1 / 1.2))) }, { passive: !1 })
});
q("s1").onclick = () => tA && tB ? manual() : (stepAll(), render()), q("s10").onclick = () => nextRound(10), q("sR").onclick = () => nextRound(1);
q("rst").onclick = restart, q("mat").onchange = q("cap").onchange = q("nMate").onchange = q("showNb").onchange = q("showCh").onchange = render;
restart();
for (let i = 0; i < 3; i++) stepAll();
render(), simUI = render
}
