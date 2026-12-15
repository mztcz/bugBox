// Tool-rodokmen model (no DOM): breeding rounds on top of the game's own functions.
// Needs the game files core.js state.js bug.js abilities.js morph.js mate.js lab.js and a global rdSeed(seed).
// Methods other than "hra" are proposals of the tool, not game rules:
// [base: p = average .5 random, n = average .5 up, r = random integer between the parents, R = the same from min − 1 to max + 1 (1–20);
//  mutated stats: 2 = 2 random, 6 = all, xy = x or y + 1 of z, xyz = x, y + 1 of z; % of −1 / 0 / +1 / +2]
const RD_METHODS = {
hra: null,
p2m: ["p", "2", [17, 22, 27, 34]],
pn2m: ["n", "2", [36, 27, 21, 16]],
r2m: ["r", "2", [20, 24, 26, 30]],
pn6m: ["n", "6", [46, 27, 17, 10]],
p6m: ["p", "6", [37, 28, 20, 15]],
p2mxyz: ["p", "xy", [17, 22, 27, 34]],
r2mxyz: ["r", "xy", [20, 24, 26, 30]],
RR2mxyz: ["R", "xy", [20, 24, 26, 30]],
p3mxyz: ["p", "xyz", [26, 25, 25, 24]],
r3mxyz: ["r", "xyz", [29, 26, 24, 21]]
};
// the game's computeOffspring, kept before the tool page routes the Lab's breeding through rdChild
const rdGameOff = computeOffspring;
const rdMut = q => { let r = random() * 100, i = 0; for (; i < 3 && (r -= q[i]) >= 0; i++); return i - 1 };
// child of a and b: name, gen, line, hue, morph from the game's computeOffspring; stats by method m; abilities by inheritAbilities
function rdChild(a, b, m) {
const c = rdGameOff(a, b), M = RD_METHODS[m];
if (M) {
const [base, how, q] = M, mu = {}, xyz = shuf(SK.slice()).sort((x, y) => a[y] + b[y] - a[x] - b[x]);
SK.forEach(k => { const s = a[k] + b[k], lo = min(a[k], b[k]); c[k] = "r" === base ? lo + ri(abs(a[k] - b[k]) + 1) : "R" === base ? clamp(lo - 1 + ri(abs(a[k] - b[k]) + 3), 1, 20) : (s + (s % 2 && ("n" === base ? 1 : rsign()))) / 2 });
("2" === how ? shuf(SK.slice()).slice(0, 2) : "6" === how ? SK : "xy" === how ? [xyz[ri(2)], rnd(xyz.slice(2))] : [xyz[0], xyz[1], rnd(xyz.slice(2))])
.forEach(k => { const v = clamp(c[k] + rdMut(q), 1, 20); mu[k] = v - c[k], c[k] = v });
capSum(c), c.meta = { mu }, inheritAbilities(c, a, b)
}
return makeBug({ ...c, wins: 0, losses: 0, pa: a.id, pb: b.id })
}
// target value: "pwr" = stat sum, else one stat; order: target, then Pwr, then newer
const rdVal = (b, t) => "pwr" === t ? statSum(b) : b[t], rdCmp = t => (x, y) => rdVal(y, t) - rdVal(x, t) || statSum(y) - statSum(x) || y.id - x.id;
// state: rows[0] = start bugs; rows[r] = {all: pool (advancing of r − 1) + kids, adv: Set of advancing ids or null while in progress}
function rdStart(seed, N, t, m) {
rdSeed(seed), bid = 1, bugsOwned = [];
const all = Array.from({ length: N }, () => makeBug(genStats(1)));
return { N, t, m, rows: [{ all, adv: new Set(all.map(b => b.id)) }] }
}
const rdDone = S => S.rows.filter(r => r.adv).length - 1,
rdLast = S => S.rows[S.rows.length - 1],
rdCur = S => { let r = rdLast(S); return r.adv && S.rows.push(r = { all: rdTerr(S, S.rows.length - 1), adv: null }), bugsOwned = r.all, r },
// terrarium after row i, sorted by target
rdTerr = (S, i) => S.rows[i].all.filter(b => S.rows[i].adv.has(b.id)).sort(rdCmp(S.t)),
rdPool = S => { const r = rdCur(S), p = S.rows[S.rows.length - 2]; return r.all.filter(b => p.adv.has(b.id)) };
function rdBreed(S, a, b) { const r = rdCur(S), c = rdChild(a, b, S.m); return a.mated = b.mated = 1, r.all.push(c), c }
// best two unmated bugs of the pool
function rdAutoPair(S) { const p = rdPool(S).filter(b => !b.mated).sort(rdCmp(S.t)); return p.length > 1 && rdBreed(S, p[0], p[1]) }
function rdEnd(S) { const r = rdCur(S); r.adv = new Set([...r.all].sort(rdCmp(S.t)).slice(0, S.N).map(b => b.id)), r.all.forEach(b => b.mated = 0) }
function rdRound(S) { while (rdAutoPair(S)); rdEnd(S) }
// rounds until the best bug reaches Pwr 60 (cap = max rounds); returns the round count
function rdReach(seed, N, m, cap = 200) { const S = rdStart(seed, N, "pwr", m); for (let g = 1; g <= cap; g++) if (rdRound(S), rdTerr(S, g).some(b => statSum(b) >= STAT_SUM_MAX)) return g; return cap + 1 }
