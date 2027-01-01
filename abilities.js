const bugLen = b => b ? ensureMorph(b).bodyLength : 22;
const callRadius = b => bugLen(b) * 7, loudRadius = b => bugLen(b) * 3, tauntRadius = loudRadius, dashRange = b => bugLen(b) * 7, flankRange = b => bugLen(b) * 2, flankEnd = cb => { cb.flankA = 0, cb.cd.flanking = ABILITIES.flanking.cd };
const GRAB_HOLD_MS = 2500, FRONT_CONE = 20 * DEG, KB_DAMP = .72;
const ABILITIES = {};
[
["dash", "Dash", "agi", 5e3, 2000, `Leaps at 8x walking speed for up to {d}s at a target between biting reach and 7 body lengths away, and bites the instant it arrives, skipping the wind-up.`],
["jump", "Jump", "agi", 15e3, 600, `As soon as it reaches biting range with the target within 20 degrees of its nose, leaps over the target in {d}s, turning 150-210 degrees in mid-air, and lands at its rear, then turns straight back to it. The target must turn on its own to bite back.`],
["knockout", "Knock Out", "str", 12e3, 2000, `On a bite, stuns the target for {d}s + 0.1s per point your STR beats its CON (min 0.2s). Braced bugs are immune.`],
["kickback", "Kick Back", "str", 5e3, 350, `On a bite, shoves the target 1.5 of its body lengths, plus 0.14 for every point your STR beats its CON (minus 0.14 per point short, min 0.25), stuns it {d}s and, while sliding, spins it 60 degrees per body length shoved (max 180), plus a random -20 to +20 in steps of 10. Braced bugs go half as far, no stun, no spin.`],
["flanking", "Flanking", "per", 6e3, 0, `Once within 2 own body lengths of the target, even in biting reach, sidesteps around it to reach its rear, then bites. Gives up when bitten, when muted by Loud, when the target gets 3 body lengths away, or after circling 270 degrees. The cooldown starts when the flank ends.`],
["strongbite", "Strong Bite", "str", 9e3, 0, `Charges after a bite: the next bite deals double damage.`],
["swiftbite", "Swift Bite", "agi", 7e3, 0, `Charges after a bite: the next bite needs half the usual wind-up (${rules.prep[0]} ms at AGI 1 to ${rules.prep[1]} ms at AGI 20).`],
["backflip", "Backflip", "agi", 12e3, 600, `After its 3rd bite on the same target, if the target is not stunned, leaps backward and keeps backing off on foot, {d}s in total; the first half is airborne. Slides along any wall it backs into.`],
["grab", "Grab", "str", 6e3, 0, `Seizes an enemy from behind its flanks and drags it 1 body length backward at half walking speed (max ${GRAB_HOLD_MS / 1e3}s). The victim cannot act.`],
["mark", "Mark", "per", 6e3, 3e3, `While it has a target, marks the target's spot with a green X for {d}s. Every ally within 7 body lengths that cannot see an enemy heads there; on arrival with nothing in sight it turns 270 degrees, then resumes its search.`],
["phoenix", "Phoenix", "con", 0, 5000, `Once per fight: on death, lies still for {d}s, then rises again at 5% HP.`],
["fake", "Fake Death", "per", 0, 3000, `Plays dead for {d}s, twice per fight: below 50% HP, then below 25% HP. Enemies stop targeting it.`],
["loud", "Loud", "per", 10e3, 4800, `After a bite attempt, screams for {d}s: every enemy within 3 body lengths cannot use any ability.`],
["cry", "Cry", "per", 0, 7e3, `Passive. When bitten, cries for {d}s: every ally within 7 body lengths that cannot see an enemy comes to its aid and follows it while it moves.`],
["v360", "360", "per", 0, 0, `Passive. Notices anything beside or behind it within a quarter of its sight range.`],
["braced", "Braced", "arm", 0, 0, `Passive. Immune to Knock Out and Kick Back stun; Kick Back shoves it half as far and never spins it.`],
["focus", "Focus", "per", 0, 0, `Passive. Targets the weakest visible enemy by current HP instead of the closest one.`],
["tank", "Tank", "str", 0, 0, `Passive. Keeps walking even while biting and counts as twice as heavy (CON + STR + ARM) when bugs push each other, so it can push bugs up to 4 times its weight. Pushing slows it down: to 1/3 of its speed against a bug of the same weight, more against heavier ones. An enemy it is pushing misses 15% of its bites.`],
["zoom", "Zoom", "agi", 0, 0, `Passive. Walks and turns 1.6x as fast, Dash included.`],
["flee", "Flee", "per", 0, 0, `Once per fight, below 25% HP, turns away and runs for 2.5-7s (shorter with higher PER) before hunting again. While it runs, enemies target it only when they see no other enemy. Bitten while stuck, it fights back instead. Plays dead first if it can.`],
["resilient", "Resilient", "con", 0, 0, `Passive. 20% more max HP than its CON alone gives.`],
["chitin", "Chitin", "arm", 0, 0, `Passive. Every bite it takes does 15% less damage.`],
["thickshell", "Thick Shell", "arm", 0, 0, `Passive. A bite from within 20 degrees of its nose does 20% less damage.`],
["badtaste", "Bad Taste", "con", 6e3, 0, `Whoever bites it needs twice the usual wind-up for its next bite.`],
["laststand", "Last Stand", "arm", 0, 0, `Passive. Below 25% HP every bite it takes does 40% less damage.`],
["hardback", "Hard Back", "arm", 0, 0, `Passive. A bite in the side or the back does x1 damage, like a bite from the front, instead of x1.5 / x2.`],
["spikes", "Spikes", "arm", 0, 0, `Passive. Whoever bites it loses 40% of the HP its armor took off that bite. The biter's own armor does not reduce it. In a fight it can kill; a love bite leaves at least 1 HP.`],
["glutton", "Glutton", "con", 0, 0, `Passive. Food heals it twice as much.`],
["antennae", "Antennae", "per", 0, 0, `Passive. Sees 50% farther.`],
["scent", "Scent Trail", "per", 0, 4e3, `Passive. When it loses its target, follows the target's scent for {d}s instead of looking around.`],
["alarm", "Alarm Scent", "per", 0, 5e3, `Passive. On death, releases a cloud 7 body lengths wide for {d}s: allies inside it need 30% less wind-up to bite.`],
["wary", "Wary", "per", 0, 0, `Passive. Does not target an enemy whose STR beats its CON by 5 or more while it sees another one.`],
["learn", "Learn", "per", 0, 0, `Passive. Every bite it takes from an enemy raises its dodge chance against that enemy by 5 points, up to +25 (dodge up to 50%).`],
["scuttle", "Scuttle", "agi", 5e3, 1500, `When bitten, walks and turns at double speed for {d}s.`],
["clamp", "Clamp", "str", 7e3, 2e3, `On a bite, holds on: the target turns at half speed for {d}s.`],
["taunt", "Taunt", "arm", 8e3, 3e3, `When it sees an enemy that stands still or does not head its way (more than 45 degrees off), every enemy within 3 body lengths that sees it must target it for {d}s. Beats the closest-enemy choice, Wary, revenge, the weakest-attacker switch and a boss lock; ignored by Focus. Muted by Loud: cannot use it, and its running Taunt holds no one while muted.`]
].forEach(([id, name, stat, cd, dur, txt]) => ABILITIES[id] = { name, stat, cd, dur, txt });
// Traits: one fixed skill of some species (kinds), not an ability: no stat needed, no ability slot, not muted by Loud; passed on with the species
const TRAITS = {
spray: { name: "Spray", kinds: ["n6", "n5"], cd: 13e3, dur: 3e3, txt: `When bitten, sprays the biter: it is pushed 1 body length away, stands still for 0.5s and is blind for {d}s. A blind bug finds only an enemy it touches, cannot dodge and misses 45% of its bites.` },
block: { name: "Block", kinds: ["n4", "n38"], cd: 0, dur: 0, txt: `Once per fight: the first bite that hits it does nothing.` }
}, traitOf = b => Object.keys(TRAITS).find(id => TRAITS[id].kinds.includes(ensureMorph(b).kind));
const ABIL_IDS = Object.keys(ABILITIES);
const ABIL_MAX = 4, ABIL_INHERIT_ONE = .5, ABIL_INHERIT_BOTH = .75;
const ABIL_ROLL_CHANCE = [.25, .2, .1, .05, 0];
const ABIL_BY_STAT = {};
SK.forEach(k => ABIL_BY_STAT[k] = ABIL_IDS.filter(id => ABILITIES[id].stat === k));
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]] } return a };
const bitePrepOf = (b, k = 1) => statLin(b, "agi", ...rules.prep) * k + rf(-125, 125),
biteDone = (e, b, k = 1, cb = C.combat.get(e)) => (SFX[cb.snd](), cb.snd = "bite", C.walk.get(e).biteT = 500, cb.bitePrep = cb.bitePrepMax = bitePrepOf(b, k * cb.prepK), cb.prepK = 1);
// bite reach from the body centre: half body + drawn jaws, 2 px at STR 1 to 6 px at STR 20 for every species (the snap itself adds 3 px)
function engageDistOf(b) { const m = ensureMorph(b); return m.bodyLength / 2 + statLin(b, "str", 2, 6) * (m.size || 1) }
// distance from the jaw tips of a bug that looks in direction a to the outline of the bug tb at q; 0 or less = the bite touches it
function biteGap(b, p, tb, q, a = p.dir) { const r = engageDistOf(b), l = bugLen(b) / 2, c = bodyCap(tb, q); return hypot(...toCore(p.x + l * cos(a), p.y + l * sin(a), q, c)) - c[0] - r + l }
function bugRadius(b) { const m = ensureMorph(b); return m.bodyLength / 2 + m.headSize }
const statLin = (b, k, a, z) => a + (z - a) * (b[k] - 1) / 19;
const visRangeOf = b => statLin(b, "per", ...rules.sight) * (hasAbil(b, "antennae") ? 1.5 : 1);
const fovHalfOf = b => statLin(b, "per", ...rules.fov) * PI / 360;
// k = share of the sight range (a bug in leaves, moss, fern or clover), but never below just outside biting reach
const sightOf = (b, k = 1) => { const v = visRangeOf(b); return k < 1 ? max(v * k, min(v, engageDistOf(b) + bugRadius(b))) : v },
// sees the bug oe standing at op
seesBug = (b, p, oe, op = C.pos.get(oe)) => seesPoint(b, p, op.x, op.y, softAt(1, op.x, op.y, bugRadius(C.bug.get(oe))));
function seesPoint(b, p, x, y, k) {
const dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy, vr = sightOf(b, k);
if (d2 >= vr * vr) return !1;
if (hasAbil(b, "v360") && d2 < vr * vr * .0625) return !0;
return abs(norm(atan2(dy, dx) - p.dir)) <= fovHalfOf(b)
}
const liveE = x => { const c = C.combat.get(x); return c && !c.dead && c.curHp > 0 && !(c.under > 0) };
const memMsOf = b => statLin(b, "per", 3e3, 12e3), scanOf = b => statLin(b, "per", 0, PI);
const huntTierOf = b => { const i = b.per, h = rules.hunt; return i <= h[0] ? 1 : i <= h[1] ? 2 : i <= h[2] ? 3 : 4 };
const rollVar = () => .8 + .4 * random(), armorCut = (b, d) => { const k = rules.armK, a = k && k[0] * b.arm; return max(d * (1 - rules.armMax), k ? d * (1 - a / (a + k[1] + k[2] * d)) : d - statLin(b, "arm", ...rules.arm)) };
// crit (trilobit2): PER chance per bite; a crit ignores the victim's armor
function critRoll(b) { return rules.crit && random() < statLin(b, "per", ...rules.crit) }
const abilShow = (cb, id, set = ABILITIES) => (cb.abTxt = set[id].name, cb.abT = 2e3);
// chance of tb to dodge a bite of atkB it sees, without Learn; kickLen = Kick Back shove of b on tb in body lengths of tb, before Braced
const dodgeOf = (tb, atkB) => { const d = rules.dodgeAgi; return d ? clamp(d[0] + d[1] * (tb.agi - atkB.agi), 0, d[2]) : statLin({ s: tb.per * rules.dodgeW + tb.agi * (1 - rules.dodgeW) }, "s", ...rules.dodge) * (1 - statLin(atkB, "per", ...rules.dodgePer)) },
kickLen = (b, tb) => max(.25, 1.5 + .14 * (b.str - (tb.con + rules.kickArm * tb.arm) / (1 + rules.kickArm)));
function biteDodged(atkB, p, tb, tp, atkTeam, tcb, atkE) {
const miss = C.combat.get(atkE).blindT > 0 && random() < .45;
if (!miss && (tcb.blindT > 0 || rules.dodgeSee && !seesBug(tb, tp, atkE))) return !1;
const base = dodgeOf(tb, atkB), r = miss ? -1 : random() - base;
if (r >= (hasAbil(tb, "learn") ? max(0, min(.25, .05 * (tcb.learn[atkE] || 0), rules.dodgeMax - base)) : 0)) return !1;
return r >= 0 && abilShow(tcb, "learn"), spawnDmgPop(tp, tb, atkTeam ? 0 : 1, 0), !!++tcb.st.dodged
}
function wakeToFight(e) {
const t = C.walk.get(e);
t && !aiAct(t) && (t.scanRemain = 0, t.seekX = t.turnA = null, setAct(e, "fighting"))
}
function flee(e, a, panic, corner) {
const t = C.walk.get(e), cb = C.combat.get(e), p = C.pos.get(e), ms = 2e3 + intMs(e);
if ("fleeing" !== t.act) wakeToFight(e), setAct(e, "fleeing", ms);
else if (panic) t.actT += ms;
else return;
cb.fleeAb = !panic, cb.fleeA = a, cb.fleeC = corner, cb.fleeX = p.x, cb.fleeY = p.y, cb.fleeT = panic ? p.dir + norm(a - p.dir) / 2 : null
}
function biteNoticed(te) {
wakeToFight(te);
const tp = C.pos.get(te), ttm = C.team.get(te), tcb = C.combat.get(te);
if (!tp || !ttm) return;
"fleeing" === C.walk.get(te).act && (hypot(tp.x - tcb.fleeX, tp.y - tcb.fleeY) < bugLen(C.bug.get(te)) ? setAct(te, "fighting") : (tcb.fleeX = tp.x, tcb.fleeY = tp.y));
ecsQuery("bug", "pos", "team", "walk").forEach(oe => {
if (oe === te || C.team.get(oe).team !== ttm.team) return;
const ocb = C.combat.get(oe);
if (ocb && ocb.dead) return;
seesBug(C.bug.get(oe), C.pos.get(oe), te) && wakeToFight(oe)
})
}
// HP loss of a fight bug; counts only the HP it really had left; kcb = biter
function hpHit(cb, dmg, kcb) {
const d = min(dmg, max(0, cb.curHp));
cb.st.received += d, kcb.st.dealt += d, cb.curHp -= dmg
}
const isRaid = e => "rb" === fightMode && 1 === C.team.get(e)?.team;
// true = blocked: no damage and no other effect of the bite
function applyBite(cb, ab, p, te, tb, tp, mult, atkTeam, atkE) {
const tcb = C.combat.get(te), fd = abs(norm(atan2(p.y - tp.y, p.x - tp.x) - tp.dir)),
hb = fd >= PI / 3 && hasAbil(tb, "hardback"), flankMult = fd < PI / 3 || hb ? 1 : fd < TAU / 3 ? 1.5 : 2;
if (atkE != null && (tcb.flankA > 0 || fd >= PI / 3 && (rules.smart ? random() >= statLin(tb, "per", ...rules.smart) : tb.per < rules.smartInt))) { tcb.avengeE = atkE, tcb.avengeA = atan2(p.y - tp.y, p.x - tp.x), tcb.flankA > 0 && flankEnd(tcb) }
// decoy: no damage, counts the bites of each attacker
if (tcb.decoy) return tcb.bit[atkE] = (tcb.bit[atkE] || 0) + 1, void(C.walk.get(te).hitT = HIT_MS);
const trait = traitOf(tb);
if ("block" === trait && !tcb.blocked) return tcb.blocked = 1, cb.ambush = 0, cb.hotMs = tcb.hotMs = fightMs, cb.snd = "block", abilShow(tcb, trait, TRAITS), !0;
hb && abilShow(tcb, "hardback");
const crit = critRoll(ab), raw = statLin(ab, "str", ...rules.dmg) * rollVar() * flankMult * mult * behMul(ab, cb, p, atkE, atkTeam, te, tcb) * (crit ? rules.critK : 1), ha = atan2(tp.y - p.y, tp.x - p.x);
let dmg = crit ? raw : armorCut(tcb.digT > 0 ? { arm: tb.arm / 2 } : tb, raw);
crit && (cb.snd = "crit"), cb.ambush = 0, tcb.wounds++, cb.hotMs = tcb.hotMs = fightMs;
allies(te, atkTeam ? 0 : 1).forEach(o => { const q = C.pos.get(o), ob = C.bug.get(o), d = hypot(q.x - tp.x, q.y - tp.y); "guardian" === behOf(ob) && d < 7 * bugLen(ob) && (wakeToFight(o), C.combat.get(o).avengeE = atkE, C.combat.get(o).avengeA = atan2(p.y - q.y, p.x - q.x)) });
// Spikes: the biter loses 40 % of what the victim's armor took off, its own armor ignored
const sp = hasAbil(tb, "spikes") && .4 * (raw - dmg);
if (hasAbil(tb, "chitin")) dmg *= .85;
if (hasAbil(tb, "thickshell") && fd < FRONT_CONE) dmg *= .8, abilShow(tcb, "thickshell");
if (hasAbil(tb, "laststand") && tcb.curHp < tcb.maxHp * .25) dmg *= .6, abilShow(tcb, "laststand");
hasAbil(tb, "learn") && (tcb.learn[atkE] = (tcb.learn[atkE] || 0) + 1);
abilReady(te, "badtaste") && (cb.prepK = 2, abilFire(te, "badtaste"));
abilReady(te, "scuttle") && (tcb.scutT = ABILITIES.scuttle.dur, abilFire(te, "scuttle"));
hpHit(tcb, dmg, cb), C.walk.get(te).hitT = HIT_MS;
// hitK = recoil of the picture: a boss is heavier by the square of morph.size, so a smaller biter moves it less
tcb.hitDx = cos(ha), tcb.hitDy = sin(ha), tcb.hitK = (crit ? 30 : 20) * min(1, (ab.morph.size || 1) / (tb.morph.size || 1)) ** 2;
const sh = bugLen(tb) * .15 * rsign();
tcb.imX -= tcb.hitDy * sh, tcb.imY += tcb.hitDx * sh;
// a raid boss throws the bitten bug away from it by the length of the boss; slides like Kick Back and adds to it
if (isRaid(atkE)) { const s = bugLen(ab) * (1 - KB_DAMP); tcb.kbX += tcb.hitDx * s, tcb.kbY += tcb.hitDy * s }
spawnDmgPop(tp, tb, atkTeam ? 0 : 1, dmg, crit), spawnDust({ x: tp.x - tcb.hitDx * bugLen(tb) / 4, y: tp.y - tcb.hitDy * bugLen(tb) / 4 }, crit ? 12 : 6, 18, .5, "#c9b95a");
hasAbil(tb, "cry") && (tcb.callT = ABILITIES.cry.dur, tcb.callR = callRadius(tb), tcb.callTeam = atkTeam ? 0 : 1, tcb.callCry = 1, tcb.callX = tp.x, tcb.callY = tp.y);
dieCheck(tcb, tb, tp, cb);
if ("spray" === trait && tcb.curHp > 0 && !(tcb.cd.spray > 0)) {
const s = bugLen(tb) * (1 - KB_DAMP);
tcb.cd.spray = TRAITS.spray.cd, cb.blindT = TRAITS.spray.dur, cb.stunT = max(cb.stunT, 500), cb.kbX -= tcb.hitDx * s, cb.kbY -= tcb.hitDy * s;
abilShow(tcb, trait, TRAITS), SFX.spray(), spawnDust(tp, 26, 127, 6.2, "#d6de96", 1, null, 1, ha + PI)
}
sp > 0 && (hpHit(cb, sp, tcb), abilShow(tcb, "spikes"), spawnDmgPop(p, ab, atkTeam, sp), dieCheck(cb, ab, p, tcb))
}
// death after a hit (phoenix revives later in sysCombatAI); kcb = killer
function dieCheck(cb, b, p, kcb) {
if (cb.curHp > 0 || hasAbil(b, "phoenix") && !cb.phoenixUsed && !cb.muted) return;
cb.dead = !0, cb.curHp = 0, cb.fakeT = 0, SFX.die(), hasAbil(b, "alarm") && (cb.alarmT = ABILITIES.alarm.dur), kcb.killsThis = (kcb.killsThis || 0) + 1, kcb.memT = 0, kcb.searchPhase = 0;
spawnDust(p, 18, 22, 1.1, void 0, 1.1, b.hue)
}
const COMBAT_DEFAULTS = {
dead: !1, killsThis: 0,
// snd = sound of the next bite; blocked = Block used up; blindT = blinded by Spray (ms)
snd: "bite", blocked: 0, blindT: 0,
kbX: 0, kbY: 0, hitDx: 0, hitDy: 0,
stunT: 0,
flyT: 0, flyDx: 0, flyDy: 0, flySp: 0, flyE: -1, airT: 0, airMs: 1, spinRemain: 0, spinDir: 1,
dashT: 0, dashHitPend: 0,
strongPend: 0, swiftPend: 0, backflipT: 0,
grabTarget: -1, grabbedBy: -1, grabDragLeft: 0, grabTimeLeft: 0, grabDx: 0, grabDy: 0,
flankA: 0,
callT: 0, callR: 0, callTeam: -1, callX: 0, callY: 0, callCry: 0, callDoneX: 0, callDoneY: 0, goOn: 0, goX: 0, goY: 0, loudT: 0, curTarget: -1,
aimTarget: -1, aimLock: 0, avengeE: -1, avengeA: 0, lostSide: 1, wasInRange: 0, regather: 0,
pickE: -1, swT: 0, biteE: -1, biteN: 0,
memT: 0, memX: 0, memY: 0, memA: 0, searchPhase: 0, fleeA: 0, fleeX: 0, fleeY: 0, fleeT: null, fled: 0, fleeAb: 0, shoveMs: -1e9,
mvA: 0, mvSpd: 0,
imX: 0, imY: 0,
// personality: digT = still digging in (ms), under = longest rest underground, digAt = next digging at, hotMs = last bite given or taken, wounds = bites taken, amT = ambusher stands still, lungeT = its rush, lungeAt = next one at, ambush = its next bite is stronger
digT: 0, under: 0, digAt: 0, hotMs: -1e9, wounds: 0, amT: 0, lungeT: 0, lungeAt: 0, ambush: 0,
prepK: 1, holdT: 0, scutT: 0, clampT: 0, alarmT: 0, trailE: -1, trailT: 0,
phoenixUsed: 0, phoenixT: 0, fakeUsed: 0, fakeT: 0, tauntE: -1, tauntT: 0, muted: 0, abT: 0, abTxt: ""
};
// st = this match's numbers of the bug, kept in match.st (one MC = one sum)
const newCombat = (b, curHp, maxHp, w = bitePrepOf(b)) => ({ ...COMBAT_DEFAULTS, cd: {}, learn: {}, st: match.st[b.id] ||= { dealt: 0, received: 0, dodged: 0 }, curHp, maxHp, bitePrep: w, bitePrepMax: w });
const abilOrder = b => SK.filter(k => b[k] >= 5).sort((x, y) => b[y] - b[x] || (x < y ? -1 : 1));
// personality of a bug (beh): id → [name, text]; distances in own body lengths. Bosses keep only the bite effects
const BEH = {
hunter: ["Hunter", "walks 20 % faster while it looks for an enemy, bites 7 % harder"],
creeper: ["Wall crawler", "follows the walls and strikes only what comes within 4.5 body lengths"],
ambusher: ["Ambusher", "mostly stands still; rushes at 2× speed at an enemy within 4 body lengths and its first bite is 1.5× (once per 9 s)"],
guardian: ["Guardian", "stays near an ally and goes after anyone who bites one; bites 1.25× whoever is attacking an ally"],
berserker: ["Berserker", "every bite it gets makes it bite 3.2 % faster, up to 45 %"],
opportunist: ["Opportunist", "goes for enemies below 60 % HP and bites them 1.3×; until then lets its allies start the fight (first 45 s)"],
wanderer: ["Wanderer", "walks at random and fights whatever it bumps into, bites 3 % harder"],
pack: ["Pack bug", "stays near an ally, shares its target and bites 1.18× with an ally within 3 body lengths"],
digger: ["Digger", "buries itself in 3 s (its armor counts half meanwhile), then strikes from below at 2×; again after 14 s"]
}, BEH_KEYS = Object.keys(BEH),
// a bug from an older save gets one by its id
behOf = b => b.beh ||= BEH_KEYS[b.id % BEH_KEYS.length],
// 46 % parent A, 46 % parent B, 8 % one that neither has
inheritBeh = (a, b, r = random()) => r < .46 ? behOf(a) : r < .92 ? behOf(b) : rnd(BEH_KEYS.filter(k => k !== behOf(a) && k !== behOf(b)));
const allies = (e, team) => ecsQuery("bug", "pos", "team", "combat").filter(o => o !== e && C.team.get(o).team === team && liveE(o) && !C.combat.get(o).decoy);
function behMul(b, cb, p, e, team, te, tcb) {
switch (behOf(b)) {
case "hunter": return 1.07;
case "wanderer": return 1.03;
case "ambusher": return cb.ambush ? 1.5 : 1;
case "guardian": return tcb.curTarget !== e && C.team.get(tcb.curTarget)?.team === team ? 1.25 : 1;
case "opportunist": return tcb.curHp < .6 * tcb.maxHp ? 1.3 : 1;
case "pack": return allies(e, team).some(o => hypot(C.pos.get(o).x - p.x, C.pos.get(o).y - p.y) < 3 * bugLen(b)) ? 1.18 : 1
}
return 1
}
function rollAbilities(b, out, used) {
for (const k of abilOrder(b)) {
if (out.length >= ABIL_MAX) break;
if (used.has(k) || !(random() < (ABIL_ROLL_CHANCE[out.length] || 0))) continue;
const pool = ABIL_BY_STAT[k].filter(id => !out.includes(id));
pool.length && (out.push(rnd(pool)), used.add(k))
}
return out
}
function inheritAbilities(child, a, b) {
const pa = a.abilities || [], pb = b.abilities || [], out = [], used = new Set();
for (const k of abilOrder(child)) {
if (out.length >= ABIL_MAX) break;
for (const c of shuf(ABIL_BY_STAT[k].map(id => ({ id: id, n: pa.includes(id) + pb.includes(id) })).filter(c => c.n)))
if (random() < (2 === c.n ? ABIL_INHERIT_BOTH : ABIL_INHERIT_ONE)) { out.push(c.id), used.add(k); break }
}
rollAbilities(child, out, used);
return child.abilities = out, out
}
function hasAbil(b, id) { return b && b.abilities && b.abilities.includes(id) }
const traitTag = b => { const t = traitOf(b); return t ? `<span style="color:#fb6">◆${TRAITS[t].name}</span> ` : "" };
function abilTags(b) {
if (!b || !b.abilities) return "";
const t = traitTag(b);
return (t || b.abilities.length ? " | " : "") + t + b.abilities.map(id => `<span style="color:#c8f;font-size:.9rem;">⬢${ABILITIES[id].name}</span>`).join(" ")
}
