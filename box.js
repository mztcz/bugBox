const boxCv = $("box-canvas"),
boxCx = boxCv.getContext("2d"), boxWrap = $("box-wrap");
let simFrame = null,
inspected = null,
simSpd = 1,
combatState = !1,
fightNum = 0,
foodLeft = 0,
tossLeft = 0,
tossSel = null,
fightDone = !1,
fightMs = 0,
resultTimer = null,
enemies = [],
savedWorld = null;
const SCI_KEYS = [
["vis", "VIS", "vision cone + peripheral circle", 1, 0],
["vis1", "VIS 1", "vision range of your bugs", 0, 1],
["vis2", "VIS 2", "vision range of enemy bugs", 0, 1],
["visr", "VIS R", "ability range rings (mark, cry, loud)", 0, 1],
["abi", "ABI", "ability cooldown readout", 1],
["nam", "NAME", "bug names", 1],
["hp", "HP", "HP bars", 1],
["dmg", "DMG", "floating damage numbers", 0],
["col", "COL", "team colour of each bug", 0]
];
const sciShown = () => SCI_KEYS.filter(([, , , a, c]) => combatState ? c !== 0 : a);
const VIZ_OFF = { vis: 0, vis1: 0, vis2: 0, visr: 1, dmg: 1, abi: 0, nam: 1, hp: 1, col: 0 };
let scienceOn = !0;
const sciNew = () => SCI_KEYS.reduce((o, [k]) => (o[k] = 0, o), {}),
sciSt = [sciNew(), { ...sciNew(), hp: 1, dmg: 1 }], // [box, fight]: a fight starts with HP bars and damage numbers
sciCur = () => sciSt[combatState ? 1 : 0];
const sci = k => fow ? 0 : scienceOn ? sciCur()[k] : VIZ_OFF[k];
function setScience(on) {
scienceOn = !!on, on && achieve("science"), syncSciHud()
}
function toggleSci(k) { sciCur()[k] = sciCur()[k] ? 0 : 1, syncSciHud() }
const allSci = () => sciShown().every(([k]) => sciCur()[k]);
function toggleSciAll() {
const v = allSci() ? 0 : 1;
sciShown().forEach(([k]) => sciCur()[k] = v), syncSciHud()
}
const sciBtn = (k, lbl, tip, on) =>
`<button title="${tip}" onclick="${k?`toggleSci('${k}')`:"toggleSciAll()"}" style="font:.8rem 'Courier New';padding:2px 4px;cursor:pointer;border:1px solid #2a2a4a;background:${on?"#2b4":"#0a0a12"};color:${on?"#031":"#9ab"};">${lbl}</button>`;
function syncSciHud() {
const el = $("hud-sci");
el.style.display = scienceOn ? "flex" : "none";
if (!scienceOn) return;
el.innerHTML = sciBtn(null, "ALL", "turn every toggle below on or off", allSci()) +
sciShown().map(([k, lbl, tip]) => sciBtn(k, lbl, tip, sciCur()[k])).join("")
}
let hudWas = null;
const HUD_FIGHT_ONLY = ["bt-pause", "bt-bg", "bt-fruit", "bt-stick"];
function syncHud(force) {
const c = combatState;
if (c === hudWas && !force) return;
hudWas = c, setToss(null);
HUD_FIGHT_ONLY.forEach(id => $(id).style.display = c && (dev || "bt-bg" !== id) ? "" : "none");
// top bar slots stay, in a fight only Leave works; Items hidden
$("bt-inv").style.display = c ? "none" : "", ["bt-lab", "bt-boo", "bt-box-shop", "bt-leave"].forEach(id => $(id).disabled = !c === ("bt-leave" === id));
$("box-title").style.color = c ? "#fa4" : "#4f8", $("box-title").textContent = c && { mc: "MORTAL COMBAT T", boss: "BOSS FIGHT T", rb: "RAID BOSS T", wb: "WORLD BOSS T" }[fightMode] + enemyTier || "BUGBOX", $("bt-next").style.display = $("bt-res").style.display = "none";
boxCv.style.borderColor = boxK() < 1 ? "transparent" : c ? "#fa4" : "#4cf";
syncSciHud()
}
const MAX_FOOD = 30;
// fight: every thrown food, fruit, stick and every box shake costs DROP_COST; !0 = paid
const DROP_COST = 1;
const dropPay = () => dev || money >= DROP_COST ? (money -= DROP_COST, updateMoney(), !0) : void toast("Not enough money!");
// things thrown into a fight (component toss = { k, t ms left }), tossLeft = left for this fight, tossSel = chosen kind waiting for a tap into the box. TOSS_L = length of a bug with CON 10
// fruit: bugs of both teams within reach × their length that do not fight go to it, gone in ms; stick: speed × slow for bugs whose centre is within half length len / half width wid (× TOSS_L)
const TOSS_L = () => KIND_PX * beetleArt.LEN, TOSS = { fruit: { name: "Fermented fruit", ms: 1e4, reach: 6.3 }, stick: { name: "Stick", ms: 2e4, slow: .3, len: 1.58, wid: .27 } };
function setToss(k) {
tossSel = k;
for (const q in TOSS) { const b = $("bt-" + q); b.classList.toggle("prim", q === k), b.disabled = !tossLeft || fightDone }
}
function tossAt(x, y) {
const k = tossSel, m = TOSS_L() / 2;
if (fightMs < 0) return toast("Wait until all bugs land");
x >= 0 && y >= 0 && x <= boxLW && y <= boxLH && dropPay() && (tossLeft--, SFX.feed(), ecsSpawn({ toss: { k, t: TOSS[k].ms }, pos: { x: clamp(x, m, boxLW - m), y: clamp(y, m, boxLH - m), dir: "stick" === k ? random() * PI : 0 } }));
setToss(null)
}
const onStick = (x, y) => [...C.toss].some(([e, o]) => { const p = C.pos.get(e), dx = x - p.x, dy = y - p.y, c = cos(p.dir), s = sin(p.dir), L = TOSS_L(); return "stick" === o.k && abs(dx * c + dy * s) < TOSS.stick.len * L && abs(dy * c - dx * s) < TOSS.stick.wid * L });
function canPlaceFood() { return combatState ? foodLeft > 0 : ecsQuery("food").length < MAX_FOOD }
// damage number of the hit bug b at p (moves with it): team = its team, no damage = dodged; small steps aside so numbers of quick hits do not cover each other
const spawnPop = (p, b, team, txt, crit, h = .6 * bugLen(b), dx = nextEid * 5 % 15 - 7) => ecsSpawn({ pop: { p, h, dx, team, crit, txt, t: 1 } }),
spawnDmgPop = (p, b, team, amount, crit) => spawnPop(p, b, team, amount ? "-" + (amount < .5 ? amount.toFixed(1) : round(amount)) + (crit ? "!" : "") : "0", crit);
// n dust grains of radius r fly from p at v px/s (Species graphics); hue = ground mark of a dead bug (older graphics); t > 1 = later; top = above the bugs; dir = only into a cone of 52° around this angle; s = seed of the grains
const spawnDust = (p, n, v, r, col = "#a08a62", t = 1, hue, top, dir) => ecsSpawn({ mark: { n, v, r, col, hue, t, top, dir, s: random() * TAU }, pos: { x: p.x, y: p.y, dir: 0 } });
// soil thrown out by a Digger, in the ground colour of the arena T0–T5
const SOIL = ["#c9a77a", "#9a8a5c", "#7a5c3e", "#d9c7a4", "#d6bd90", "#8b8788"],
digDust = (p, n, v, r = 1.1) => spawnDust(p, n, v, r, SOIL[enemyTier], 1, null, 1),
digUp = p => (SFX.dig(), digDust(p, 24, 38, 1.3));
function openBox() {
simLastT = 0, updateMoney(), achOwn(0), showScreen("s-box"), broke() && bugsOwned.length && toast("No money for an entry: open the Booker ⚔")
}
function startSimLoop() {
simLastT = 0, tickDebt = 0, simFrame = requestAnimationFrame(simLoop)
}
function syncSimLoop() {
$("s-box").classList.contains("active") ? simFrame || startSimLoop() : stopSimLoop()
}
function stopSimLoop() {
simFrame && cancelAnimationFrame(simFrame), simFrame = null
}
let boxLW = 360, boxOX = 0, boxOY = 0, boxS = 1,
boxLH = 300, boxB = 1, boxZ = 1, boxV = .97, camX = 0, camY = 0; // boxB = scale that fits the full-size box, boxZ = view zoom 1–4, boxV = box size in the view (1 = fills it; kept when the box size changes), camX camY = world point in the view centre
// Fixed game world (full box area in game px, side ratio follows the window within 1:2..2:1, kept during a fight); the canvas only zooms it (boxS)
const BOX_AREA = 26e4, BOX_RATIO_MIN = .5, BOX_RATIO_MAX = 2;
// Fight box area = (tierMax + 1) / 4 of the full box (T0 only 1/4, T3 open = full)
// peaceful box: size step 1 / 2 / 3 from 50 / 75 / 100 places, at least 1 / 2 after a T0 / T1 boss win
// fight box shrinks: from SHRINK[0] ms on a piston takes 1/5 of the longer side in each of SHRINK[1] steps, a new one every SHRINK[2] ms, each moves for SHRINK[3] ms; tall box: from the bottom up, wide box: from the right to the left
// the box itself keeps its size boxW × boxH; boxLW, boxLH = the free space, boxCut = [width, height] the piston has taken
const SHRINK = [6e4, 4, 19e3, 4e3];
let boxCut = [0, 0];
const boxW = () => boxLW + boxCut[0], boxH = () => boxLH + boxCut[1];
const shrinkAt = ms => { const k = floor((ms - SHRINK[0]) / SHRINK[2]); return ms < SHRINK[0] ? 0 : min(1, (k + min(1, (ms - SHRINK[0] - k * SHRINK[2]) / SHRINK[3])) / SHRINK[1]) };
// seconds to the next step (HUD), 0 = none within 15 s
const shrinkIn = () => { const k = max(0, ceil((fightMs - SHRINK[0]) / SHRINK[2])), s = (SHRINK[0] + k * SHRINK[2] - fightMs) / 1e3; return k < SHRINK[1] && s <= 15 && !fightDone ? ceil(s) : 0 };
function sysShrink(dt) {
const f = shrinkAt(fightMs), d0 = f - shrinkAt(fightMs - dt);
if (d0 <= 0) return;
f - d0 === floor((f - d0) * SHRINK[1]) / SHRINK[1] && (toast("The box is shrinking"), SFX.piston(), shake());
const y = boxH() >= boxW(), k = y ? "y" : "x", K = y ? "Y" : "X", c = d0 * SHRINK[1] / 5 * (y ? boxH() : boxW()), L = (y ? boxLH : boxLW) - c, push = (o, ...ks) => o && ks.forEach(q => o[q] > L - 4 && (o[q] = L - 4));
y ? boxLH = L : boxLW = L, boxCut[+y] += c, boxW0 = boxLW, boxH0 = boxLH;
// the piston pushes everything in front of it (bugs: clampToBox); an obstacle longer than the free space stays at the wall
ecsQuery("pos").forEach(e => {
const p = C.pos.get(e), o = C.obstacle.get(e);
if (o) {
const [cx, cy, a, h, w] = capOf(o.kind, o.v), r = y ? o.rot : o.rot + HALF_PI, m = p[k] + o.r * (cx * sin(r) + cy * cos(r)), t = o.r * (h * abs(sin(a + r)) + w);
return void(p[k] -= max(0, min(m + t - L, max(0, m - t))))
}
C.bug.has(e) || push(p, k), push(C.walk.get(e), "seek" + K), push(C.combat.get(e), "mem" + K, "call" + K, "callDone" + K, "go" + K), push(C.combat.get(e)?.fleeC, k)
})
}
const boxK = () => Math.sqrt((combatState ? min(tierMax + 1, 4) : max(floor(boxCap / 25) - 1, min(tierMax, 2)) + 1) / 4);
function resizeBoxCV() {
const dpr = pxRatio(), k = boxK(), rect = boxCv.getBoundingClientRect(), W = rect.width || 360, H = rect.height || 300,
keep = ecsQuery("combat").length, ar = clamp(W / H, BOX_RATIO_MIN, BOX_RATIO_MAX), FW = keep ? boxW() / k : Math.sqrt(BOX_AREA * ar), FH = keep ? boxH() / k : BOX_AREA / FW;
boxB = min(W / FW, H / FH), boxLW = k * FW - boxCut[0], boxLH = k * FH - boxCut[1], boxCv.width = floor(W * dpr), boxCv.height = floor(H * dpr), boxView(boxV / k, boxW() / 2, boxH() / 2)
}
// view zoom z around the world point cx cy (kept inside the box unless free; a box smaller than the view stays centred); pinch (input.js), the zoom slider and boxFollow
function boxView(z, cx, cy, free) {
z === boxZ || (boxV = z * boxK());
const dpr = pxRatio(), vw = boxCv.width / dpr / (boxS = boxB * (boxZ = clamp(z, 1, 4))), vh = boxCv.height / dpr / boxS, f = dpr * boxS;
camX = free ? cx : vw >= boxW() ? boxW() / 2 : clamp(cx, vw / 2, boxW() - vw / 2), camY = free ? cy : vh >= boxH() ? boxH() / 2 : clamp(cy, vh / 2, boxH() - vh / 2);
boxOX = vw / 2 - camX, boxOY = vh / 2 - camY, boxCx.setTransform(f, 0, 0, f, f * boxOX, f * boxOY), $("box-zoom").value = boxZ
}
// FOW on and zoom above 1×: the view keeps the focused bug or young in its centre (also beyond the box edge), otherwise it stays inside the box; no change while a bug is dragged in the peaceful box
function boxFollow() {
if (drag && !drag.fix) return;
const e = fow && boxZ > 1 ? ecsQuery("pos").find(e => (C.bug.get(e) || C.young.get(e)?.bug) === inspected) : null, p = e != null && C.pos.get(e);
p ? boxView(boxZ, p.x, p.y, 1) : boxView(boxZ, camX, camY)
}
let boxW0 = 0, boxH0 = 0, boxC0 = !1;
function rescaleBox() {
if (boxW0 && boxC0 === combatState && (boxW0 !== boxLW || boxH0 !== boxLH)) {
const sx = boxLW / boxW0, sy = boxLH / boxH0;
ecsQuery("pos").forEach(e => { const p = C.pos.get(e); p.x *= sx, p.y *= sy })
}
boxW0 = boxLW, boxH0 = boxLH, boxC0 = combatState
}
function bugsInBoxView() {
return ecsQuery("bug", "pos").filter(e => !C.combat.get(e)?.decoy).map(e => {
const b = C.bug.get(e),
tm = C.team.get(e) || {
team: -1
},
cb = C.combat.get(e) || {};
return {
eid: e,
b: b,
team: tm.team,
dead: cb.dead || !1,
curHp: cb.curHp,
maxHp: cb.maxHp,
killsThis: cb.killsThis || 0
}
})
}
function placeObst(k, placed, inCombat) {
const v = ri(obstVar(k)), r = (12 + ri(10)) * (["Bone", "Clover"].includes(OBST_NAME[k]) ? 3 : 1);
for (let a = 0; a < 30; a++) {
const x = rf(40, boxLW - 40), y = rf(40, boxLH - 40);
if (placed.some(o => hypot(o.x - x, o.y - y) < o.r + r + 18)) continue;
if (inCombat && (abs(x - .18 * boxLW) < r + 26 || abs(x - .82 * boxLW) < r + 26)) continue;
const o = { r, kind: k, v, rot: (45 * ri(8) + rf(10, 35)) * DEG, x, y };
return placed.push(o), o
}
}
const spawnObst = o => o && ecsSpawn({ obstacle: { r: o.r, kind: o.kind, v: o.v, rot: o.rot, sh: o.sh }, pos: { x: o.x, y: o.y, dir: 0 } });
function genObstacles(inCombat) {
const placed = [];
for (let i = 1 + ri(3); i--;) spawnObst(placeObst(rnd(obstKinds), placed, inCombat))
}
// After a win: pick 1 of 3 new obstacle kinds (None = skip) into the saved peaceful world, then the result screen
function offerObst() {
const left = shuf(OBST_NAME.map((_, k) => k).filter(k => !obstKinds.includes(k)));
if (left.length < 3) return ov("ov-res", 1);
const d = popup("CHOOSE AN OBSTACLE"), row = document.createElement("div"), done = () => (d.remove(), ov("ov-res", 1));
row.style = "display:flex;gap:8px", d.appendChild(row);
left.slice(0, 3).forEach(k => {
const b = document.createElement("button"), cv = document.createElement("canvas"), g = cv.getContext("2d");
cv.width = cv.height = 56, cv.style = "display:block;margin:0 auto 4px", g.translate(28, 28), drawObst(g, k, 17, 0);
b.appendChild(cv), b.append(OBST_NAME[k]), b.onclick = () => (obstKinds.push(k), savedWorld.obs.push({ kind: k }), done()), row.appendChild(b)
});
const no = document.createElement("button");
no.className = "bt", no.textContent = "None", no.onclick = done, d.appendChild(no);
// 2 small confetti bursts at both sides of the title
const r = d.firstChild.getBoundingClientRect();
confetti([[r.left - 14, r.left - 4, r.bottom], [r.right + 4, r.right + 14, r.bottom]], 1)
}
// full-screen popup with a title; returns its element (remove() closes it)
function popup(title) {
const d = document.createElement("div");
d.style = "position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:160;display:flex;flex-direction:column;align-items:center;justify-content:safe center;gap:12px;padding:20px;overflow:auto";
d.innerHTML = `<div class="dos-title" style="font-size:1.5rem">${title}</div>`;
return document.body.appendChild(d)
}
function bugEntity(b, x, y, dir, tm) {
return {
bug: b,
pos: { x: x, y: y, dir: dir },
vel: { wanderAngle: dir, angVel: 0 },
walk: { act: "thinking", actT: 0, scanRemain: 0, seekX: null, seekY: null },
team: { team: tm }
}
}
const eachObstacle = fn => ecsQuery("obstacle", "pos").map(e => fn(C.obstacle.get(e), C.pos.get(e), e));
function snapObstacles() {
return eachObstacle((o, p) => ({ r: o.r, kind: o.kind, v: o.v, rot: o.rot, sh: o.sh, x: p.x, y: p.y }))
}
function snapFood() {
return ecsQuery("food", "pos").map(e => { const p = C.pos.get(e); return { x: p.x, y: p.y } })
}
// peaceful world with the box size its positions belong to (boxW0 × boxH0); a restore into another box size rescales them
const worldSnap = () => ({ box: [boxW0, boxH0], obs: snapObstacles(), food: snapFood(), young: ecsQuery("young", "pos").map(e => ({ ...C.young.get(e), pos: { ...C.pos.get(e) } })) });
// fight bug e lands at the fight time at; after landing: legs in (DROP_LEG[0] ms), one thinking pause (intMs), legs out (DROP_LEG[1] ms), then AI and walking (legT)
function dropIn(e, at) {
const c = C.combat.get(e);
c.dropT = at, c.legT = at + DROP_LEG[0] + intMs(e) + DROP_LEG[1], c.decoy || setAct(e, "thinking", max(1, c.legT - max(0, fightMs)))
}
function spawnBox() {
combatState && (savedWorld ||= worldSnap());
boxLW = boxW(), boxLH = boxH(), boxCut = [0, 0];
resizeBoxCV(), rescaleBox();
if (combatState) {
ecsClear(), inspected = null;
genObstacles(!0)
} else {
if (savedWorld) {
const [w, h] = savedWorld.box || [], sx = w ? boxLW / w : 1, sy = h ? boxLH / h : 1, sc = o => (o.x *= sx, o.y *= sy, o);
ecsQuery("obstacle").forEach(ecsKill), ecsQuery("food").forEach(ecsKill);
savedWorld.obs.forEach(o => spawnObst(o.x == null ? placeObst(o.kind, snapObstacles(), 0) : sc(o)));
savedWorld.food.forEach(f => ecsSpawn({ food: {}, pos: { ...sc(f), dir: 0 } }));
savedWorld.young.forEach(({ pos, ...y }) => (y.trail.forEach(t => (t[0] *= sx, t[1] *= sy)), ecsSpawn({ young: y, pos: sc(pos), vel: {} })));
savedWorld = null
}
ecsQuery("obstacle").length || genObstacles(!1);
const have = new Map();
ecsQuery("bug").forEach(e => {
const b = C.bug.get(e);
bugsOwned.includes(b) && !b.away ? have.set(b, e) : ecsKill(e)
});
awayStep(0), bugsHome().forEach(b => {
if (have.has(b)) return;
// each bug starts thinking or walking at a random point of that act, so they do not all start or stop together
const e = ecsSpawn(bugEntity(b, rf(30, boxLW - 30), rf(30, boxLH - 30), random() * TAU, -1));
random() < .5 ? think(e) : walkGo(e), C.walk.get(e).actT *= random()
});
return void syncHud(!0)
}
// teams start at 18 % / 82 % of the width, T0–T2 closer at 30 % / 70 %
const q = [[], []], side = (arr, tm) => {
const gap = boxLH / (arr.length + 1);
arr.forEach((b, i) => {
const c = bugEntity(b, abs(tm - (enemyTier < 3 ? .3 : .18)) * boxLW + rf(-.04, .04) * boxLW, gap * (i + 1 + rf(-.25, .25)), (0 === tm ? 0 : PI) + rf(-.35, .35), tm);
const mhp = maxHpOf(b), lv = decoys.get(b);
c.combat = newCombat(b, max(1, min(b.curHp, mhp)), mhp);
lv && (c.combat.decoy = lv, c.combat.bit = {});
const e = ecsSpawn(c);
lv && setAct(e, "fighting"), q[tm].push(e)
})
};
side([...fightTeam, ...decoys.keys()], 0), side(enemies, 1);
// drop-in: fall starts after 1 s, landings by 3 s, teams alternate, random order inside a team; fightMs < 0 until the last landing (loop.js tick)
const ts = q[0].concat(q[1]).map(() => rf(1e3 + dropMs(), 3e3)).sort((a, b) => a - b), ord = [];
q.forEach(shuf);
for (let k = ri(2); q[0].length || q[1].length; k ^= 1) q[k].length || (k ^= 1), ord.push(q[k].shift());
fightMs = -ts.at(-1), ord.forEach((e, i) => dropIn(e, ts[i] + fightMs)), syncHud(!0)
}
