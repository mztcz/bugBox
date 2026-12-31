const dropMs = () => ABILITIES.jump.dur;
const DROP_LEG = [80, 500]; // fight drop-in: legs in / out ms
let simLastT = 0,
tickDebt = 0,
slowT = 0; // real ms left of the last-kill slow motion (0.3×)
// screen shake of the box canvas (panic)
const shake = () => (boxWrap.classList.remove("shake"), void boxWrap.offsetWidth, boxWrap.classList.add("shake"), setTimeout(() => boxWrap.classList.remove("shake"), 500));
function drawBoxBackdrop() {
const G = fightGL();
glCv.style.display = G ? "" : "none";
// whole canvas (a following zoom view may show beyond the box edge)
boxCx.save(), boxCx.setTransform(1, 0, 0, 1, 0, 0), boxCx.clearRect(0, 0, boxCv.width, boxCv.height), boxCx.restore();
if (G) return G.picture(glArena(), boxLW / 2, boxLH / 2, boxLW + 2 * boxCut[0], boxLH + 2 * boxCut[1]);
if (bgOn && combatState && 3 !== bugTheme && drawBg()) return;
boxCx.fillStyle = "#0a0809", boxCx.fillRect(0, 0, boxLW, boxLH), boxCx.fillStyle = "#120f0a";
for (let i = 0; i < boxLW; i += 8)
for (let j = 0; j < boxLH; j += 8)(i + j) % 16 == 0 && boxCx.fillRect(i, j, 2, 2);
boxCx.strokeStyle = "#2a2a1a", boxCx.lineWidth = 2, boxCx.strokeRect(2, 2, boxLW - 4, boxLH - 4),
boxCx.fillStyle = "rgba(255,220,50,0.06)", boxCx.font = `${min(.09*boxLW,52)}px 'Courier New'`,
boxCx.textAlign = "center", boxCx.textBaseline = "middle", boxCx.fillText("BUGBOX", boxLW / 2, boxLH / 2)
}
function simLoop(ts) {
simFrame = requestAnimationFrame(simLoop);
if (glWait) return void(simLastT = 0);
const real = simLastT ? min(ts - simLastT, 100) : 16.67;
simLastT = ts;
if (!combatState) ecsQuery("bug").length !== bugsHome().length && spawnBox();
tickDebt += real * simSpd * (slowT > 0 ? .3 : 1) / COMBAT_STEP_MS, slowT -= real;
let guard = 0;
while (tickDebt >= 1 && guard++ < MAX_STEPS_PER_FRAME) {
tickDebt -= 1, tick(COMBAT_STEP_MS, combatState), combatState && fightMs >= 0 && checkFightEnd();
}
if (guard >= MAX_STEPS_PER_FRAME) tickDebt = 0;
frameMs = lerp(frameMs, real, .05), sysAnimPhase(real / 1e3), syncHud(), liveBars(), drawFrame()
}
let frameMs = 16; // mean frame time (FPS in Dev)
function drawFrame() {
// backdrop after boxFollow: both layers use the same view
boxFollow(), drawBoxBackdrop();
sysRender(combatState);
// small box frame last, so bugs at the edge never cover it
boxK() < 1 && (boxCx.strokeStyle = combatState ? "#fa4" : "#4cf", boxCx.lineWidth = 2, boxCx.strokeRect(-1, -1, boxLW + 2, boxLH + 2))
}
function tick(dt, fight) {
// drop-in: second half of the jump arc, landing sound (also a designed bug during the fight); no AI before the last landing of the teams
const pre = fight && fightMs < 0;
fight && !fightDone && (fightMs += dt, ecsQuery("combat").forEach(e => { const c = C.combat.get(e); pre && (c.airMs = 2 * dropMs(), c.airT = clamp(c.dropT - fightMs, 0, dropMs())), c.dropT <= fightMs && c.dropT > fightMs - dt && (SFX.land(), spawnDust(C.pos.get(e), 14, 26, 1.1)) }));
if (pre) return;
fight && !fightDone && sysShrink(dt);
const dtS = dt / 1e3,
all = ecsQuery("bug", "pos", "vel", "walk");
all.forEach(e => {
const t = C.walk.get(e), b = C.bug.get(e);
t.hitT > 0 && (t.hitT = max(0, t.hitT - dt)), t.biteT > 0 && (t.biteT = max(0, t.biteT - dt));
drag?.moved && drag.e === e || C.combat.get(e)?.fakeT > 0 || (t.actT -= "walking" === t.act && t.slide == null && (t.sgS > 0 || 5e3 * C.vel.get(e).v < spdOf(b) * dt) ? 0 : dt) > 0 || ("thinking" === t.act || "fleeing" === t.act ? decide(e) : t.slide != null ? wallNext(e) : walkEnd(e))
});
fight ? (sysCombatAI(dt), sysFightFx(dt)) : sysShelter(dtS, all);
const ents = fight ? all.filter(e => !aiAct(C.walk.get(e)) && !C.combat.get(e).dead) : all;
sysGoToPoint(ents);
sysSteer(dt, ents), sysMove(dtS, all);
fight || (sysRareAct(dt, ents), sysMate(dt, ents), sysYoung(dt)), sysFeed();
sysResolve(all, dtS)
}
let speedBeforePause = 1;
function syncSpeedLabel() {
$("bt-speed").textContent = "Speed " + (simSpd === 0 ? speedBeforePause : simSpd) + "×";
$("bt-pause").textContent = simSpd === 0 ? "\u25b6 PLAY" : "\u275a\u275a PAUSE"
}
