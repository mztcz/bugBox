const WALK_MIN = 500, WALK_MAX = 1e4;
function setAct(e, act, ms = 1 / 0) {
const t = C.walk.get(e);
return t.slide = null, t.ws = t.sgS = 0, t.act = act, t.actT = ms
}
const intMs = e => statLin(C.bug.get(e), "per", 5e3, 500);
const think = (e, k = 1) => setAct(e, "thinking", k * intMs(e) + rf(-250, 250));
const aiAct = t => "fighting" === t.act || "fleeing" === t.act;
const newDir = (e, a = TAU / 3) => C.vel.get(e).wanderAngle = C.pos.get(e).dir + rsign() * rf(0, a);
// Fight rules (Settings Fight system): trilobit1 = the first fight rules of the game, trilobit2, trilobit3 = default. [a, z] = value at stat 1 → stat 20 (statLin).
// hp CON max HP; dmg STR bite damage; armMax max armor cut; arm trilobit1 flat cut ARM; armK trilobit2 armor A = k0 · ARM, cut = A / (A + k1 + k2 · damage);
// crit PER chance per bite, critK damage ×, a crit ignores armor; dodge chance by the dodge stat PER · dodgeW + AGI · (1 − dodgeW), dodgePer attacker PER cuts it relatively, dodgeSee only
// when the victim sees the biter; dodgeAgi trilobit1 [base, × AGI difference, max]; dodgeMax with Learn; prep AGI bite delay ms; fov PER full view angle °; sight PER view range px;
// walkK / turnK speed × (1 − k · (CON + ARM − 2) / 38); smart PER chance: revenge turn 1 − smart, weakest-attacker switch smart; smartInt trilobit1 PER gate
// (revenge below, switch from); hunt PER hunt tier limits; kickArm Kick Back uses (CON + ARM) / 2 instead of CON; honey Honey Drop HP; shelter Bark Shelter HP/s
// RULES_ALL = the same in all fight rules
const RULES_ALL = { armMax: .75, dodgeMax: .5, hunt: [3, 6, 8] }, RULES = {
trilobit1: { ...RULES_ALL, hp: [12, 120], dmg: [1, 10], arm: [0, 5], armK: null, crit: null, critK: 1, dodge: null, dodgePer: null, dodgeSee: 0, dodgeAgi: [.12, .02, .25],
prep: [2000, 1000], fov: [90, 94.5], sight: [75, 300], walkK: 0, turnK: 0, smart: null, smartInt: 5, kickArm: 0, honey: 5, shelter: 1 },
trilobit2: { ...RULES_ALL,
hp: [71.82, 159.6], dmg: [10.22, 21.15], arm: null, armK: [2.61, 10, 0.738], // DOČASNÉ (temporary)
crit: [0.2183, 0.4477], critK: 1.5, // DOČASNÉ (temporary); crit ignores armor: PLATÍ (final)
dodge: [0, 0.6004], dodgePer: [0.2037, 0.5462], dodgeW: .5, dodgeSee: 1, dodgeAgi: null, // DOČASNÉ (temporary)
prep: [1498, 857.4], fov: [76, 190], sight: [75, 300], walkK: .245, turnK: .198, smart: [0, 1], // DOČASNÉ (temporary)
kickArm: 1, // PLATÍ (final)
honey: 13, shelter: 2.5 }, // DOČASNÉ (temporary)
trilobit3: { ...RULES_ALL,
hp: [71.82, 159.6], dmg: [10.22, 21.15], arm: null, armK: [3.7, 24, 0.738], // DOČASNÉ (temporary)
crit: [0.16, 0.38], critK: 1.5, // DOČASNÉ (temporary); crit ignores armor: PLATÍ (final)
dodge: [0, 0.85], dodgePer: [0.1, 0.25], dodgeW: .8, dodgeSee: 1, dodgeAgi: null, // DOČASNÉ (temporary)
prep: [1498, 900], fov: [76, 140], sight: [75, 200], walkK: .1, turnK: .08, smart: [0, 1], // DOČASNÉ (temporary)
kickArm: 1, // PLATÍ (final)
honey: 13, shelter: 2.5 } // DOČASNÉ (temporary)
};
let rules = RULES.trilobit3;
// switch fight rules (Settings, not in a fight): owned bugs, young and bosses keep their HP share
const setRules = k => { const all = [...bugsOwned, ...youngAll().map(y => y.bug), ...Object.values(bosses), ...shopPool.flat()], f = all.map(hpFrac); rules = RULES[k]; all.forEach((b, i) => b.curHp = max(1, round(f[i] * maxHpOf(b)))) },
rulesKey = () => Object.keys(RULES).find(k => RULES[k] === rules);
// breeding method (inherit.js INHERIT key) from Settings, saved in set[6]; Pure always breeds by the default INH_DEF
const INH_DEF = "xr1m";
let inhKey = INH_DEF;
const inhNow = () => dev ? inhKey : INH_DEF;
// Settings Text size in %, kept outside the game save (localStorage bugbox_text), so a new game keeps it: every HTML font size is in rem (style.css: 1rem = 10 px × --fs)
let textSize = 100;
const setTextSize = v => { const h = document.documentElement; textSize = +v, h.style.setProperty("--fs", v / 100), h.classList.toggle("txt-big", v > 100); try { localStorage.setItem("bugbox_text", v) } catch (e) {} };
try { setTextSize(localStorage.getItem("bugbox_text") || 100) } catch (e) {}
const SN = ["CON", "STR", "ARM", "AGI", "PER"];
let dzAnim = 0,
money = 100,
bugsOwned = [],
bugsGone = [],
bid = 1,
fightTeam = [],
fightMode = 1,
enemyTier = 0,
dev = 0,
statCap = 5,
tierMax = 0,
obstKinds = [0, 1],
inv = {}, armed = {}, boxCap = 5, winsBy = {}, trophy = 0, medal = 0,
labSt = newLab();
const tierOpen = T => T <= tierMax, lockAttr = (T, c) => ` style="${tierOpen(T) ? "" : "opacity:.3;"}${c && TIER_COL[T] ? "border-color:" + TIER_COL[T] : ""}"`,
tierGate = T => T > 5 || tierOpen(T) || dev || void(SFX.lock(), toast("Defeat tier boss to open"));
function newLab() { return { phase: "pick", pA: null, pB: null, larva: null } }
// team sizes: each opens in a tier after 3 wins of the one before it there; winsBy = wins by tier and size ("0v1": 3)
const SIZES = [1, 2, 3, 6], sizeBefore = n => SIZES[SIZES.indexOf(n) - 1], sizeWins = (T, n) => winsBy[T + "v" + sizeBefore(n)] || 0, sizeOpen = (T, n) => dev || !sizeBefore(n) || sizeWins(T, n) >= 3;
const MODES = [...SIZES, "boss", "mayhem", "chaos", "mc", "rb", "wb"],
ri = n => floor(random() * n),
rf = (a, b) => a + random() * (b - a),
clamp = (v, a, b) => max(a, min(b, v)),
lerp = (a, b, k) => a + (b - a) * k,
rsign = () => random() < .5 ? -1 : 1,
ownedById = id => bugsOwned.find(b => b.id === id),
bugsHome = () => bugsOwned.filter(b => !b.away),
// bug without the running fight item bonuses (Protein Chunk, Chitin Polish)
fxOff = b => (b.fx?.on && (b.str -= b.fx.d, b.arm -= b.fx.a, delete b.fx), b),
// only way a bug leaves the game: d = predicate, end = how it died (b.end, shown in the Hall of Fame); removed bugs go to the archive bugsGone (saved, shown crossed in the Lab Tree)
bugsDrop = (d, end) => (bugsOwned.filter(d).forEach(b => { b.end = end, bugsGone.push(b), hallPut(b) }), bugsOwned = bugsOwned.filter(b => !d(b))),
fmtT = ms => { const d = floor(ms / 100), p = n => String(n).padStart(2, "0"); return p(floor(d / 600)) + ":" + p(floor(d / 10) % 60) + "." + d % 10 };
// ip = turn in place (no forward move): runs turnIP (move.js) unless Dev Settings Turn = Old; ip = a TURN_STYLES key forces that style
function turnToward(e, want, step, ip) {
const p = C.pos.get(e), v = C.vel.get(e), d = norm(want - p.dir);
step *= v.tk ||= rf(.9, 1.1);
if (ip && turnMode !== "old") return turnIP(e, d, step, ip) && !(v.tk = 0, v.tw = null);
return v.tw = null, abs(d) <= step ? (p.dir = norm(want), v.tk = 0, !0) : (p.dir = norm(p.dir + sign(d) * step), !1)
}
function norm(a) { a %= TAU; return a > PI ? a - TAU : a < -PI ? a + TAU : a }
function hidpi(canvas, w, h) {
const dpr = pxRatio();
canvas.width = round(w * dpr), canvas.height = round(h * dpr), canvas.style.width = w + "px", canvas.style.height = h + "px";
const ctx = canvas.getContext("2d");
return ctx.setTransform(dpr, 0, 0, dpr, 0, 0), ctx
}
// Saved game (one game): key bugbox_save, format SAVE_VER; gameOn = intro left (saving allowed). In a fight the save keeps fight HP and dead, loading applies them like Leave
const SAVE_KEY = "bugbox_save", SAVE_VER = 4, saveOk = s => s?.v === SAVE_VER && Array.isArray(s.bugs);
let gameOn = 0;
const gameSnap = () => ({ v: SAVE_VER, hpFull: 1, dev, money: money + shopCart.reduce((s, b) => s + bugCost(b), 0), shop: shopPool, winsBy, bid, fightNum, tierMax, statCap, obstKinds, achSt, run, bugs: bugsOwned, gone: bugsGone, world: savedWorld || worldSnap(), bosses: Object.fromEntries(Object.entries(bosses).filter(([k]) => "w" !== k[0])), sci: [scienceOn, sciSt], set: [[sound.sfx, sound.mus, sound.mv], bgOn, [bugTheme], gait, palette, rulesKey(), inhKey], items: [inv, armed, boxCap, trophy, medal],
fight: combatState && { T: enemyTier, d: fightDone, f: bugsInBoxView().filter(f => 0 === f.team && !C.combat.get(f.eid).buried).map(f => ({ b: { id: f.b.id }, curHp: f.curHp, killsThis: f.killsThis, dead: f.dead })) } });
function saveGame() { try { gameOn && (wbKeep(), localStorage.setItem(SAVE_KEY, JSON.stringify(gameSnap()))) } catch (e) {} }
function dropSave(bad) { try { gameOn = 0, bad && localStorage.setItem(SAVE_KEY + "_bad", bad), localStorage.removeItem(SAVE_KEY) } catch (e) {} }
const newGame = ask => (!ask || confirm("Restart game?")) && (dropSave(), location.reload());
function loadGame(s) {
({ dev, money, bid, fightNum, tierMax, statCap, obstKinds, achSt, bugs: bugsOwned, gone: bugsGone = [], world: savedWorld, shop: shopPool = [], winsBy = {} } = s);
Object.assign(run, s.run), Object.assign(bosses, s.bosses), Object.values(bosses).forEach(b => b.id = bid++), scienceOn = s.sci[0], s.sci[1].forEach((o, i) => Object.keys(sciSt[i]).forEach(k => k in o && (sciSt[i][k] = o[k])));
// bug graphics = [theme]; a plain number is from a save before v76.47: it gets the Species graphics
s.set && ([sound.sfx, bgOn, , gait, palette] = s.set, bugTheme = s.set[2]?.[0] ?? 4, rules = RULES[s.set[5]] || rules, inhKey = INHERIT[s.set[6]] ? s.set[6] : "game", sound.sfx.length ? [sound.sfx, sound.mus, sound.mv] = sound.sfx : sound.sfx = sound.sfx ? .8 : 0), s.items && ([inv, armed, boxCap, trophy, medal = 0] = s.items);
// saves before v76.69: Box Expansion level 0–3 = 25–100 places (no items = level 0), all team sizes of the open tiers stay open
s.shop || (boxCap = 25 * ((s.items?.[2] || 0) + 1), SIZES.forEach(n => { for (let T = 0; T <= tierMax; T++) winsBy[T + "v" + n] = 3 }));
// saves v76.69–v76.79: bugs with a stat sum below 10 had only (sum / 10)² of their HP
const hpUp = (o, b = o) => b && (o.curHp /= min(1, statSum(b) / 10) ** 2);
s.shop && !s.hpFull && ([...bugsOwned, ...youngAll().map(y => y.bug), ...Object.values(bosses), ...shopPool.flat()].forEach(b => (hpUp(b), b.curHp = min(maxHpOf(b), round(b.curHp)))), s.fight?.f?.forEach(f => hpUp(f, ownedById(f.b.id))));
// saves before v76.11: young bugs had full max HP
bugsOwned.forEach(b => b.juv && (b.curHp = min(b.curHp, maxHpOf(b))));
// the length always comes from CON (saves keep the length of an older scale)
[...bugsOwned, ...bugsGone, ...youngAll().map(y => y.bug), ...Object.values(bosses), ...shopPool.flat()].forEach(b => ensureMorph(b).bodyLength = statMorph(b).bodyLength * (b.morph.size || 1));
s.run.hallRun || hallLoad();
// species the player owns and those of beaten bosses are open (saves before v76.78); locked ones leave the shelf
kindsAdd([...[...bugsOwned, ...youngAll().map(y => y.bug)].map(b => b.morph.kind), ...Object.keys(KIND_BOSS).filter(k => KIND_BOSS[k] < tierMax || run.won)]);
shopPool.flat().forEach(b => kindOpen(b.morph.kind) || randomKind(b.morph, kindsOpen()));
const F = s.fight;
F && (fxEnd(), enemyTier = F.T, F.d || achieve("abandon"), F.f.forEach(f => { const b = ownedById(f.b.id); b && !f.dead && (b.curHp = max(1, round(f.curHp))) }), buryDead(F.f.filter(f => f.dead)), dev && growUp())
}
