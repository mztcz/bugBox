function callFor(e, p, team, ents, cb) {
let best = null, bd = 1 / 0;
ents.forEach(ce => {
if (ce === e) return;
const ccb = C.combat.get(ce);
if (!(ccb.callT > 0) || ccb.callTeam !== team || ccb.dead) return;
if (ccb.callX === cb.callDoneX && ccb.callY === cb.callDoneY) return;
const cp = C.pos.get(ce), d = hypot(cp.x - p.x, cp.y - p.y);
d <= ccb.callR && d < bd && (bd = d, best = ccb)
});
return best
}
function panicAll() {
SFX.knock();
shake();
ecsQuery("bug", "pos", "combat").forEach(e => {
const cb = C.combat.get(e), t = C.walk.get(e), p = C.pos.get(e);
if (cb.dead) return;
achieve("scare"), achStep("scared", [5], "scared"), achieve({ 5: "scare5x", 10: "terrify", 15: "ptsd" }[cb.scares = (cb.scares || 0) + 1]);
const cx = p.x < boxLW / 4 ? 0 : p.x > boxLW * .75 ? boxLW : null, cy = p.y < boxLH / 4 ? 0 : p.y > boxLH * .75 ? boxLH : null, k = cx != null && cy != null ? ri(3) : 0,
c = k && { x: k > 1 ? boxLW - cx : cx, y: k > 1 ? cy : boxLH - cy, j: 0 };
flee(e, c ? atan2(c.y - p.y, c.x - p.x) : (floor(atan2(p.y - boxLH / 2, p.x - boxLW / 2) / HALF_PI) + random()) * HALF_PI, 1, c), cb.stunT = cb.under = cb.digT = 0, t.seekX = boxLW / 2 + rf(-30, 30), t.seekY = boxLH / 2 + rf(-30, 30)
})
}
const abilReady = (e, id) => { const cb = C.combat.get(e); return !cb.muted && hasAbil(C.bug.get(e), id) && !(cb.cd[id] > 0) };
const abilFire = (e, id) => { const cb = C.combat.get(e); cb.cd[id] = ABILITIES[id].cd, abilShow(cb, id), SFX.abil(ABILITIES[id].stat) };
const ACTION_KEYS = ["flyT", "airT", "dashT", "spinRemain", "dashHitPend",
"digT", "under", "backflipT", "grabTarget", "grabbedBy", "grabDragLeft",
"grabTimeLeft", "mvSpd", "imX", "imY", "aimLock", "aimTarget"];
const clearActionState = cb => ACTION_KEYS.forEach(k => cb[k] = COMBAT_DEFAULTS[k]);
// a started wind-up that does not go on (target gone) is held BITE_HOLD ms, then goes back at 3× the wind-up speed; holdT = ms since its last progress
const BITE_HOLD = 4e3;
const COUNTDOWNS = ["stunT", "loudT", "tauntT", "scutT", "clampT", "abT", "backflipT", "dashT", "airT", "lungeT", "blindT"];
function tickTimers(cb, p, dt) {
cb.bitePrep < cb.bitePrepMax && (cb.holdT += dt) > BITE_HOLD && (cb.bitePrep = min(cb.bitePrepMax, cb.bitePrep + 3 * dt));
const ticks = dt / COMBAT_STEP_MS;
if (cb.kbX || cb.kbY) {
cb.imX += cb.kbX * ticks; cb.imY += cb.kbY * ticks;
const damp = pow(KB_DAMP, ticks);
cb.kbX *= damp; cb.kbY *= damp;
abs(cb.kbX) < .15 && (cb.kbX = 0);
abs(cb.kbY) < .15 && (cb.kbY = 0);
const st = cb.kbX || cb.kbY ? cb.spinRemain * (1 - damp) : cb.spinRemain;
p.dir += cb.spinDir * st, cb.spinRemain -= st;
}
for (const k in cb.cd) cb.cd[k] -= dt;
cb.airT > 0 && cb.airT <= dt && spawnDust(p, 10, 22, .9);
for (const k of COUNTDOWNS) cb[k] > 0 && (cb[k] -= dt);
cb.callT > 0 && (cb.callT -= dt, cb.callCry && (cb.callX = p.x, cb.callY = p.y));
cb.grabTimeLeft > 0 && (cb.grabTimeLeft = max(0, cb.grabTimeLeft - dt));
if (cb.flyT > 0) {
const f = min(cb.flyT, dt / cb.airMs);
cb.flyT -= f, cb.imX += cb.flyDx * f, cb.imY += cb.flyDy * f, p.dir += cb.flySp * f;
}
}
// free walk of a fight bug that sees no enemy, by its personality
function behWalk(e, b, p, cb, t, team, dt) {
const k = behOf(b), v = C.vel.get(e), L = bugLen(b);
if ("ambusher" === k && fightMs < SHRINK[0]) return (cb.amT -= dt) < -1600 && (cb.amT = rf(4e3, 7e3)), void(cb.amT > 0 && "walking" === t.act && setAct(e, "thinking", cb.amT));
if ("walking" !== t.act || t.slide != null) return;
if ("creeper" === k) {
if (fightMs >= SHRINK[0]) return;
const [d, n] = [[p.x, PI], [boxLW - p.x, 0], [p.y, -HALF_PI], [boxLH - p.y, HALF_PI]].sort((x, y) => x[0] - y[0])[0];
v.wanderAngle = n + (sign(norm(p.dir - n)) || 1) * HALF_PI * clamp(1.5 - d / (2 * L), 0, 1)
} else if ("guardian" === k || "pack" === k) {
const [d, a, o] = allies(e, team).map(o => { const q = C.pos.get(o); return [hypot(q.x - p.x, q.y - p.y), atan2(q.y - p.y, q.x - p.x), o] }).sort((x, y) => x[0] - y[0])[0] || [0];
// two of the same kind: only the one with the lower entity follows
d > 1.75 * L && !(behOf(C.bug.get(o)) === k && o > e) && (v.wanderAngle = a)
}
}
// Digger: 1 = it digs, rests underground or has just struck (no other AI); a fleeing bug does not start, the end of its flight would make it walk underground
function digStep(e, b, p, cb, tm, dt) {
const calm = fightMs < SHRINK[0];
if (!cb.digT && !cb.under && (!calm || "fleeing" === C.walk.get(e).act || "digger" !== behOf(b) || fightMs < max(3e3, cb.digAt) || softAt(0, p.x, p.y, bugRadius(b)) < 1)) return;
const L = bugLen(b), [d = 1 / 0, o] = allies(e, tm.team ? 0 : 1).filter(o => !(C.combat.get(o).airT > 0)).map(o => { const q = C.pos.get(o); return [hypot(q.x - p.x, q.y - p.y) - bugRadius(b) - bugRadius(C.bug.get(o)), o] }).sort((x, y) => x[0] - y[0])[0] || [];
if (cb.digT) return random() < .024 * dt && digDust(p, 1, 32), (cb.digT = max(0, cb.digT - dt)) || (clearActionState(cb), cb.under = 16e3, digDust(p, 10, 12)), 1;
if (cb.under) {
if (d < .55 * L) {
const q = C.pos.get(o), ob = C.bug.get(o), ocb = C.combat.get(o);
cb.under = 0, cb.digAt = fightMs + 14e3, p.dir = atan2(q.y - p.y, q.x - p.x), cb.abTxt = "From below", cb.abT = 2e3;
// comes up right at the target, so its jaws touch it
for (let i = 0; i < 4; i++) { const g = max(0, biteGap(b, p, ob, q)); p.x += g * cos(p.dir), p.y += g * sin(p.dir) }
digUp(p);
biteDodged(b, p, ob, q, tm.team, ocb, e) || (applyBite(cb, b, p, o, ob, q, 2, tm.team, e), biteNoticed(o)), biteDone(e, b)
} else if (!calm || (cb.under = max(0, cb.under - dt)) === 0) cb.under = 0, cb.digAt = fightMs + 7e3, digUp(p);
return 1
}
return d > 2.6 * L && (wakeToFight(e), SFX.dig(), cb.digT = 3e3)
}
function sysCombatAI(dt) {
const dtS = dt / 1e3;
const ents = ecsQuery("bug", "pos", "team", "combat");
const snap = new Map();
ents.forEach(e => { const p = C.pos.get(e); snap.set(e, { x: p.x, y: p.y, dir: p.dir, k: softAt(1, p.x, p.y, bugRadius(C.bug.get(e))) }) });
shuf(ents);
ents.forEach(e => {
const b = C.bug.get(e),
p = C.pos.get(e),
tm = C.team.get(e),
cb = C.combat.get(e),
t = C.walk.get(e);
const sk = cb.scutT > 0 ? 2 : 1, bodyL = bugLen(b), engageDist = engageDistOf(b), spd = spdOf(b) * sk, turn = turningOf(b) * dtS * sk * (cb.clampT > 0 ? .5 : 1), tier = huntTierOf(b), go = a => (turnToward(e, a, turn), cb.mvA = p.dir, cb.mvSpd = spd);
if (cb.decoy || fightMs < cb.legT) return void tickTimers(cb, p, dt);
// hidden from this bug: Fake Death, or a decoy it has bitten enough
const fake = ocb => ocb.fakeT > 0 || ocb.bit?.[e] >= ocb.decoy, bossAI = tm.team && BOSS[fightMode], bh = behOf(b), calm = !bossAI && fightMs < SHRINK[0] && fightMs - cb.hotMs > 5e3,
// personality: until the box shrinks, and 5 s after its last bite, some leave enemies farther than this alone
care = calm && { ambusher: 4, creeper: 4.5, wanderer: 2.2 }[bh] * bodyL || 1 / 0,
blind = cb.blindT > 0,
// a blind bug finds only an enemy it touches
foe = oe => { const op = C.pos.get(oe); return C.team.get(oe).team !== tm.team && liveE(oe) && !fake(C.combat.get(oe)) && hypot(op.x - p.x, op.y - p.y) < care && !(blind && biteGap(b, p, C.bug.get(oe), op, atan2(op.y - p.y, op.x - p.x)) > 0) };
if (cb.dead && !(cb.phoenixT > 0)) { cb.alarmT > 0 && (cb.alarmT -= dt), clearActionState(cb); return }
tickTimers(cb, p, dt);
cb.muted = ents.some(oe => { const ocb = C.combat.get(oe), op = C.pos.get(oe); return ocb.loudT > 0 && !ocb.dead && C.team.get(oe).team !== tm.team && hypot(op.x - p.x, op.y - p.y) < loudRadius(C.bug.get(oe)) });
if (cb.curHp <= 0 && !cb.dead) { cb.phoenixUsed = 1; cb.phoenixT = ABILITIES.phoenix.dur; cb.dead = true; SFX.die(); cb.curHp = 0; clearActionState(cb); return }
if (cb.dead && cb.phoenixT > 0) {
cb.phoenixT -= dt;
if (cb.phoenixT > 0) return;
cb.phoenixT = 0, cb.dead = false, cb.curHp = cb.maxHp * .05, abilFire(e, "phoenix");
}
if (cb.fakeT > 0 && (cb.fakeT = max(0, cb.fakeT - dt))) return;
if (abilReady(e, "fake") && cb.fakeUsed < 2 && !cb.fakeT && cb.curHp < cb.maxHp * (cb.fakeUsed ? .25 : .5)) {
cb.fakeUsed++; cb.fakeT = ABILITIES.fake.dur; clearActionState(cb); abilFire(e, "fake"); return;
}
if (cb.grabbedBy >= 0) {
const hcb = C.combat.get(cb.grabbedBy);
if (!hcb || hcb.dead || hcb.grabTarget !== e || hcb.grabDragLeft <= 0) { cb.grabbedBy = -1; cb.stunT = 0; if (hcb && hcb.grabTarget === e) hcb.grabTarget = -1 }
else { cb.mvSpd = 0; return }
}
if (cb.grabTarget >= 0) {
const gcb = C.combat.get(cb.grabTarget);
if (!gcb || gcb.dead || gcb.grabbedBy !== e || cb.grabDragLeft <= 0 || (cb.grabTimeLeft || 0) <= 0) {
if (gcb && gcb.grabbedBy === e) { gcb.grabbedBy = -1; gcb.stunT = 0 }
cb.grabTarget = -1; cb.grabDragLeft = 0; cb.grabTimeLeft = 0;
} else {
const step = spd * .5 * dtS;
cb.imX -= cb.grabDx * step, cb.imY -= cb.grabDy * step;
gcb.imX -= cb.grabDx * step, gcb.imY -= cb.grabDy * step;
cb.grabDragLeft -= step;
gcb.stunT = max(gcb.stunT, 60);
if (cb.grabDragLeft <= 0) { gcb.grabbedBy = -1; gcb.stunT = 0; cb.grabTarget = -1 }
}
}
if (!bossAI && cb.stunT <= 0 && digStep(e, b, p, cb, tm, dt)) return;
const melee = (g = 0) => ents.some(oe => {
const ob = C.bug.get(oe), op = C.pos.get(oe);
return liveE(oe) && C.team.get(oe).team !== tm.team && (biteGap(b, p, ob, op, atan2(op.y - p.y, op.x - p.x)) <= g || biteGap(ob, op, b, p, atan2(p.y - op.y, p.x - op.x)) <= g)
});
// fermented fruit: a bug that does not fight (no enemy within biting reach + 0.2 length, not stunned, fleeing, taunted or in the air) goes to the nearest one and turns round at it; food comes first for a wounded bug that sees it
const [fd, fp] = C.toss.size && cb.stunT <= 0 && "fleeing" !== t.act && !(cb.tauntT > 0 || cb.flyT > 0 || cb.airT > 0) && cb.grabTarget < 0 && [...C.toss].filter(([, o]) => "fruit" === o.k).map(([o]) => { const q = C.pos.get(o); return [hypot(q.x - p.x, q.y - p.y), q] }).sort((x, y) => x[0] - y[0])[0] || [1 / 0];
if (fd < TOSS.fruit.reach * bodyL && !melee(.2 * bodyL) && !(hurt(e) && seenFood(b, p))) {
const a = atan2(fp.y - p.y, fp.x - p.x);
wakeToFight(e), cb.aimLock = 0, cb.aimTarget = cb.curTarget = -1;
return void(fd > bodyL / 2 + .23 * TOSS_L() ? (go(a), cb.mvSpd *= facing(p, a)) : p.dir = norm(p.dir + .6 * dtS))
}
if (!aiAct(t)) {
const spotted = cb.tauntT > 0 || ("rushing" === t.act ? melee() : ents.some(oe => foe(oe) && seesBug(b, p, oe)));
if (!spotted && ("rushing" === t.act || !callFor(e, p, tm.team, ents, cb))) return void behWalk(e, b, p, cb, t, tm.team, dt);
wakeToFight(e)
}
if (cb.stunT > 0) return;
let target = null,
minD2 = 1 / 0,
lockOk = 0;
const inCone = oe => { const op = C.pos.get(oe); return abs(norm(atan2(op.y - p.y, op.x - p.x) - p.dir)) < FRONT_CONE };
const focusOn = hasAbil(b, "focus");
let focusHp = 1 / 0;
const fovHalf = fovHalfOf(b);
const myS = snap.get(e);
const wary = hasAbil(b, "wary");
let scary = 1, skip = 0, seen = 0, hold = 0;
// a bug running away by Flee is a target only when no other enemy is seen
const fled = [];
const consider = (oe, d2) => {
const sc = wary && C.bug.get(oe).str - b.con >= 5 ? 1 : 0;
if (sc > scary) return void(skip = 1);
sc < scary && (scary = sc, skip = target != null, minD2 = focusHp = 1 / 0);
if (focusOn) { const hp = C.combat.get(oe).curHp; if (hp < focusHp) { focusHp = hp; target = oe; minD2 = d2 } }
else if (d2 < minD2) { minD2 = d2; target = oe }
};
ents.forEach(oe => {
if (!foe(oe)) return;
const ocb = C.combat.get(oe), os = snap.get(oe),
dx = os.x - myS.x,
dy = os.y - myS.y,
d2 = dx * dx + dy * dy;
if (d2 >= sightOf(b, os.k) ** 2 || abs(norm(atan2(dy, dx) - myS.dir)) > fovHalf) return;
if (ocb.fleeAb && "fleeing" === C.walk.get(oe).act) return void fled.push([oe, d2]);
seen = 1, oe === cb.lockE && (lockOk = 1), consider(oe, d2);
});
seen || fled.forEach(([oe, d2]) => (oe === cb.lockE && (lockOk = 1), consider(oe, d2)));
// "!" over a bug that sees an enemy after it saw none, at most once per 5 s
if (seen || fled.length) fightMs - (cb.sawMs ?? -1e3) > 200 && !(fightMs < cb.spotMs) && (cb.spotMs = fightMs + 5e3, spawnPop(p, b, tm.team, "!", 1, bugRadius(b) + 15, 0)), cb.sawMs = fightMs;
skip && target !== cb.curTarget && abilShow(cb, "wary");
if ("opportunist" === bh && !bossAI) {
const hpOf = o => C.combat.get(o).curHp / C.combat.get(o).maxHp, weak = ents.filter(o => foe(o) && hpOf(o) < .6 && seesBug(b, p, o)).sort((x, y) => hpOf(x) - hpOf(y))[0];
weak != null ? target = weak : hold = calm && target != null && fightMs < 45e3 && minD2 > (3.3 * bodyL) ** 2 && allies(e, tm.team).length
}
if ("pack" === bh && !bossAI && !(minD2 <= engageDist ** 2)) {
const o = allies(e, tm.team).find(o => { const q = C.pos.get(o), x = C.combat.get(o).curTarget; return x >= 0 && hypot(q.x - p.x, q.y - p.y) < 7 * bodyL && foe(x) });
o != null && (target = C.combat.get(o).curTarget)
}
if (cb.avengeE >= 0) {
if (!liveE(cb.avengeE)) cb.avengeE = -1;
else {
const dOf = te => { const ts2 = snap.get(te); return ts2 ? hypot(ts2.x - myS.x, ts2.y - myS.y) : 1 / 0 };
if (!(target != null && dOf(target) <= engageDist)) target = cb.avengeE;
if (target === cb.avengeE && dOf(cb.avengeE) <= engageDist) cb.avengeE = -1
}
}
if (!blind && (rules.smart || b.per >= rules.smartInt)) {
if ((cb.swT -= dt) <= 0) {
cb.swT = 3000;
let pick = -1, pickHp = 1 / 0, n = 0;
const near = bugLen(b) * 3;
ents.forEach(oe => {
const ocb = C.combat.get(oe);
if (ocb.dead || ocb.curTarget !== e || C.team.get(oe).team === tm.team) return;
const os = snap.get(oe);
hypot(os.x - myS.x, os.y - myS.y) < near && (n++, ocb.curHp < pickHp && (pickHp = ocb.curHp, pick = oe))
});
cb.pickE = n > 1 && (!rules.smart || random() < statLin(b, "per", ...rules.smart)) ? pick : -1
}
if (cb.pickE >= 0) {
liveE(cb.pickE) ? target = cb.pickE : cb.pickE = -1
}
}
bossAI && (cb.lockE = target = cb.pickE >= 0 && inCone(cb.pickE) ? cb.pickE : lockOk ? cb.lockE : target);
// Taunt: forced target, beats everything above; Focus ignores it, a muted or feigning taunter holds no one
if (cb.tauntT > 0 && !focusOn && !blind) { const ocb = C.combat.get(cb.tauntE); !liveE(cb.tauntE) ? cb.tauntT = 0 : ocb.muted || fake(ocb) || (target = cb.tauntE) }
cb.flyE >= 0 && (liveE(cb.flyE) ? target = cb.flyE : cb.flyE = -1);
// Opportunist waits for a wounded enemy: faces the nearest one, keeps within 5 body lengths
if (hold && cb.avengeE < 0 && !(cb.tauntT > 0) && cb.pickE < 0) { const o = snap.get(target), a = atan2(o.y - p.y, o.x - p.x); return cb.curTarget = -1, void(minD2 > (5 * bodyL) ** 2 ? go(a) : turnToward(e, a, turn)) }
let minD = 1 / 0;
cb.curTarget = target == null ? -1 : target;
// Taunt fires when it sees an enemy standing still or heading more than 45 degrees away from it
if (abilReady(e, "taunt") && ents.some(oe => { const op = C.pos.get(oe); return foe(oe) && seesBug(b, p, oe) && (C.vel.get(oe).v < .05 || abs(norm(atan2(p.y - op.y, p.x - op.x) - op.dir)) > PI / 4) })) {
ents.forEach(oe => { const op = C.pos.get(oe), ocb = C.combat.get(oe); foe(oe) && hypot(op.x - p.x, op.y - p.y) <= tauntRadius(b) && seesBug(C.bug.get(oe), op, e) && (ocb.tauntE = e, ocb.tauntT = ABILITIES.taunt.dur) });
abilFire(e, "taunt")
}
if (target) { const ts = snap.get(target); minD = hypot(ts.x - myS.x, ts.y - myS.y) }
if (abilReady(e, "flee") && "fleeing" !== t.act && !cb.fled && cb.curHp < .25 * (cb.maxHp || 1)) cb.fled = 1, flee(e, p.dir + rf(45, 110) * DEG * rsign()), cb.aimLock = 0, cb.aimTarget = -1, abilFire(e, "flee");
if ("fleeing" === t.act) {
if (cb.fleeT != null) return void(turnToward(e, cb.fleeT, turn, 1) && (cb.fleeT = null));
const fc = cb.fleeC, v = C.vel.get(e);
fc && (steerNoise(v, dtS), cb.fleeA = atan2(fc.y - p.y, fc.x - p.x) + (fc.j += v.angVel));
const fT = hurt(e) && seenFood(b, p);
return go(fT ? cb.fleeA + clamp(norm(atan2(fT.y - p.y, fT.x - p.x) - cb.fleeA), -PI / 6, PI / 6) : cb.fleeA), void(cb.mvSpd *= RUSH)
}
if (!blind && hurt(e) && !melee() && seenFood(b, p)) return cb.aimLock = 0, cb.aimTarget = -1, void setAct(e, "rushing");
if (target) {
const tp = C.pos.get(target),
tcb = C.combat.get(target),
tb = C.bug.get(target),
toT = atan2(tp.y - p.y, tp.x - p.x);
cb.goOn = 0;
// attackReach = centre distance at which the jaws touch the target from this side; near = close enough to keep turning while walking
const attackReach = minD - biteGap(b, p, tb, tp, toT), near = engageDist + bugRadius(tb);
if (abilReady(e, "mark")) {
abilFire(e, "mark");
cb.callT = ABILITIES.mark.dur, cb.callR = callRadius(b), cb.callTeam = tm.team, cb.callCry = 0, cb.callX = tp.x, cb.callY = tp.y;
}
const air = cb.flyT > 0;
let airT = cb.airT > 0 || tcb.airT > 0;
let facingOK = false, aiming = false;
if (!air) {
const aimDiff = norm(toT - p.dir);
if (cb.aimTarget !== target) { cb.aimTarget = target; cb.aimLock = 0 }
if (minD <= near || abs(aimDiff) > HALF_PI) cb.aimLock = 0;
if (tier === 4) cb.aimLock = 0;
if (!cb.aimLock) {
const far = minD > near && tier !== 4;
turnToward(e, p.dir + aimDiff, turn, 1) ? far && (cb.aimLock = 1) : aiming = far;
}
cb.lostSide = sign(aimDiff) || cb.lostSide || 1;
cb.trailE = target, cb.trailT = ABILITIES.scent.dur, cb.memT = memMsOf(b), cb.memX = tp.x, cb.memY = tp.y, cb.memA = tp.dir, cb.searchPhase = 0;
facingOK = abs(aimDiff) < FRONT_CONE;
facingOK && (cb.flyE = -1);
if (cb.regather) { if (facingOK) cb.regather = 0; else aiming = true }
}
if (abilReady(e, "dash") && !cb.dashT && !cb.dashHitPend && minD > attackReach && minD <= dashRange(b)) {
cb.dashT = ABILITIES.dash.dur; abilFire(e, "dash"); cb.dashHitPend = 1; cb.airT = cb.airMs = min(cb.dashT, (minD - attackReach) / (spd * 8) * 1e3);
}
if (cb.dashHitPend && minD <= attackReach) {
cb.dashHitPend = 0; cb.dashT = 0; cb.airT = 0;
biteDodged(b, p, tb, tp, tm.team, tcb, e) || (applyBite(cb, b, p, target, tb, tp, 1, tm.team, e), biteNoticed(target));
biteDone(e, b);
}
let moveSpd = cb.dashT > 0 ? spd * 8 : minD > attackReach && seesBug(b, p, target) ? spd * RUSH * facing(p, toT) : spd;
"ambusher" === bh && !bossAI && minD > attackReach && minD < 4 * bodyL && fightMs >= cb.lungeAt && (cb.lungeT = 1300, cb.lungeAt = fightMs + 9e3, cb.ambush = 1, cb.abTxt = "Ambush", cb.abT = 2e3);
if (cb.lungeT > 0) moveSpd *= 2;
if (aiming) moveSpd = 0;
if (abilReady(e, "grab") && cb.grabTarget < 0 && tcb.grabbedBy < 0 && minD <= attackReach && !airT) {
if (abs(norm(toT + PI - tp.dir)) > HALF_PI) {
cb.grabTarget = target; tcb.grabbedBy = e; wakeToFight(target); abilFire(e, "grab"); cb.grabDragLeft = bodyL; cb.grabTimeLeft = GRAB_HOLD_MS;
cb.grabDx = cos(toT); cb.grabDy = sin(toT);
}
}
const fr = flankRange(b), gap = minD - bugRadius(tb);
abilReady(e, "flanking") && !cb.flankA && gap < fr && (cb.flankA = 1.5 * PI);
if (cb.backflipT > 0) {
cb.mvA = p.dir + PI, cb.mvSpd = spd;
} else if (!air) {
if (cb.flankA > 0 && !cb.muted && gap < 1.5 * fr && abs(norm(toT + PI - tp.dir)) <= TAU / 3) {
const predict = (sgn) => {
const ta = toT + HALF_PI * sgn, st = spd * dtS;
const nx = p.x + cos(ta) * st, ny = p.y + sin(ta) * st;
return abs(norm(atan2(ny - tp.y, nx - tp.x) - tp.dir));
};
const strafeSign = predict(1) >= predict(-1) ? 1 : -1,
tangentA = toT + strafeSign * (HALF_PI - (gap > fr ? .2 : 0));
cb.aimLock = 0, cb.mvA = tangentA, cb.mvSpd = spd, airT = 1, (cb.flankA -= spd * dtS / minD) > 0 || flankEnd(cb);
} else if (cb.flankA > 0 && flankEnd(cb), minD > attackReach) cb.mvA = p.dir, cb.mvSpd = moveSpd;
}
// Tank walks on while it bites; the push itself is in resolveBodies
if (hasAbil(b, "tank") && minD <= attackReach && !cb.mvSpd) cb.mvA = p.dir, cb.mvSpd = moveSpd * facing(p, toT);
if (minD <= attackReach && facingOK && abilReady(e, "jump") && !airT) {
// lands clear of the target: both bodies and heads fit between the centres, at least the length of the target away
const L = bugRadius(tb) + max(bugRadius(b), bugRadius(tb));
cb.flyT = 1, cb.flyDx = tp.x + cos(toT) * L - p.x, cb.flyDy = tp.y + sin(toT) * L - p.y, cb.flySp = PI * (5 / 6 + random() / 3), cb.flyE = target, cb.airT = cb.airMs = ABILITIES.jump.dur, airT = 1;
abilFire(e, "jump");
}
const bite = (target, tb, tp, tcb, toT) => {
// shoved by an enemy Tank in the last 100 ms: 15 % of its bites miss
if (!(fightMs - cb.shoveMs < 100 && random() < .15 && ++tcb.st.dodged) && !biteDodged(b, p, tb, tp, tm.team, tcb, e)) {
let strongMult = 1;
if (cb.strongPend) { strongMult = 2; cb.strongPend = 0 }
const blocked = applyBite(cb, b, p, target, tb, tp, strongMult, tm.team, e);
biteNoticed(target);
if (!blocked) {
const braced = hasAbil(tb, "braced");
if (abilReady(e, "kickback")) { const d = kickLen(b, tb) * (braced ? .5 : 1), kbDist = bugLen(tb) * d * (1 - KB_DAMP); tcb.kbX += cos(toT) * kbDist, tcb.kbY += sin(toT) * kbDist; if (!braced) { tcb.stunT = max(tcb.stunT, ABILITIES.kickback.dur); const sa = (min(PI, d * PI / 3) + (floor(random() * 5) - 2) * PI / 18) * rsign(); tcb.spinRemain = abs(sa); tcb.spinDir = sign(sa); tcb.regather = 1 } abilFire(e, "kickback") }
if (abilReady(e, "knockout")) {
if (!braced) { tcb.stunT = max(200, ABILITIES.knockout.dur + 100 * (b.str - tb.con)); tcb.regather = 1 }
abilFire(e, "knockout");
}
abilReady(e, "clamp") && (tcb.clampT = ABILITIES.clamp.dur, abilFire(e, "clamp"));
cb.biteE === target || (cb.biteE = target, cb.biteN = 0), cb.biteN++;
if (cb.biteN >= 3 && tcb.stunT <= 0 && abilReady(e, "backflip")) { cb.backflipT = ABILITIES.backflip.dur, cb.airT = cb.airMs = cb.backflipT / 2; abilFire(e, "backflip") }
}
}
biteDone(e, b, cb.swiftPend ? .5 : 1), cb.swiftPend = 0;
if (abilReady(e, "strongbite") && !cb.strongPend) { cb.strongPend = 1; abilFire(e, "strongbite") }
if (abilReady(e, "swiftbite") && !cb.swiftPend) { cb.swiftPend = 1; abilFire(e, "swiftbite") }
if (abilReady(e, "loud")) { cb.loudT = ABILITIES.loud.dur; abilFire(e, "loud") }
};
const inRange = minD <= attackReach * (cb.wasInRange ? 1.1 : 1);
cb.wasInRange = inRange ? 1 : 0;
const opp = bossAI && !(inRange && facingOK) && ents.find(oe => {
const op = C.pos.get(oe);
return oe !== target && foe(oe) && inCone(oe) && biteGap(b, p, C.bug.get(oe), op) <= 0
}), canBite = inRange && facingOK || opp;
if (canBite && !airT) {
cb.holdT = 0;
if (cb.bitePrep > 0) cb.bitePrep -= dt * ("berserker" === bh ? 1 + min(.45, .032 * cb.wounds) : 1) / (ents.some(oe => { const ocb = C.combat.get(oe), op = C.pos.get(oe); return ocb.alarmT > 0 && C.team.get(oe).team === tm.team && hypot(op.x - p.x, op.y - p.y) < callRadius(C.bug.get(oe)) }) ? .7 : 1);
} else if (!inRange && !opp) {
cb.bitePrep = max(cb.bitePrep, 0);
}
canBite && cb.bitePrep <= 0 && !airT && (opp || biteGap(b, p, tb, tp) <= 0) && (opp ? bite(opp, C.bug.get(opp), C.pos.get(opp), C.combat.get(opp), atan2(C.pos.get(opp).y - p.y, C.pos.get(opp).x - p.x)) : bite(target, tb, tp, tcb, toT));
} else {
cb.aimLock = 0, cb.aimTarget = -1;
cb.dashT = 0, cb.dashHitPend = 0;
cb.memT > 0 && (cb.memT -= dt);
if (cb.avengeE >= 0) {
turnToward(e, cb.avengeA, turn, 1) && (cb.avengeE = -1);
return
}
if (cb.trailT > 0 && hasAbil(b, "scent") && liveE(cb.trailE) && !(C.combat.get(cb.trailE).fakeT > 0)) {
const q = C.pos.get(cb.trailE);
cb.trailT === ABILITIES.scent.dur && abilShow(cb, "scent");
cb.trailT -= dt, cb.memX = q.x, cb.memY = q.y, cb.memA = q.dir;
return void go(atan2(q.y - p.y, q.x - p.x))
}
if (!cb.goOn) {
const call = callFor(e, p, tm.team, ents, cb);
call && (cb.goOn = 1, cb.goX = call.callX, cb.goY = call.callY)
}
if (cb.goOn) {
const dxc = cb.goX - p.x, dyc = cb.goY - p.y;
if (hypot(dxc, dyc) > bugLen(b)) {
turnToward(e, atan2(dyc, dxc), turn, 1) && (cb.mvA = p.dir, cb.mvSpd = spd);
return
}
cb.goOn = 0, cb.callDoneX = cb.goX, cb.callDoneY = cb.goY, cb.memT = 0;
cb.searchPhase = 2, t.scanRemain = scanOf(b), cb.lostSide = rsign()
}
if (cb.memT > 0 && tier < 4 && cb.searchPhase === 0) {
const dxm = cb.memX - p.x, dym = cb.memY - p.y, dm = hypot(dxm, dym);
if (dm > 12) {
turnToward(e, atan2(dym, dxm), turn, 1) && (cb.mvA = p.dir, cb.mvSpd = spd * .5);
return
}
if (tier === 1) { cb.memT = 0, decide(e); return }
cb.searchPhase = tier === 3 ? 1 : 2;
t.scanRemain = scanOf(b);
cb.lostSide = rsign()
}
if (cb.searchPhase === 1) {
if (!turnToward(e, cb.memA, turn, 1)) return
cb.searchPhase = 2
}
cb.searchPhase || (cb.searchPhase = 2, t.scanRemain = PI);
const step = min(t.scanRemain, turn);
p.dir = norm(p.dir + step * (cb.lostSide || 1)), t.scanRemain -= step;
if (t.scanRemain <= 0) decide(e), t.scanRemain = 0, cb.memT = 0, cb.searchPhase = 0
}
})
}
// damage numbers live 0.9 s, ground marks and dust 2.8 s, thrown things TOSS ms
function sysFightFx(dt) {
ecsQuery("pop").forEach(e => { const d = C.pop.get(e); (d.t -= dt / 900) > 0 || ecsKill(e) });
C.toss.forEach((o, e) => (o.t -= dt) > 0 || ecsKill(e));
ecsQuery("mark").forEach(e => (C.mark.get(e).t -= dt / 2800) > 0 || ecsKill(e))
}
