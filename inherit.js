// Stat inheritance methods: the only place that computes a child's stats (game, Lab Sim and Tree tabs, tools).
// No DOM, no game state: a method gets the parents and returns stats; it writes nothing. Uses the globals random, ri, rnd, rsign, clamp, shuf, capSum (core.js, state.js, bug.js, abilities.js).
// Row = [name, base, mutated stats, % of mutation −2 / −1 / 0 / +1 / +2]
//  base: p = parents' average, .5 random up or down; r = random integer between the parents; x = random integer from the lower parent − 1 to the higher parent + 1 (1–20)
//  mutated: 1 = 1 random stat, 2 = 2 random stats, 5 = all, xy = x or y (50:50) + 1 of z (x, y = the 2 highest stats by the parents' sum, ties random, z = the other 3)
// Pure breeds by INH_DEF, Dev by the method chosen in Settings (inhKey, default INH_DEF, state.js); "game" = the Pure rule up to v76.28.
const INHERIT = {
game: ["Game", "p", "2", [0, 25, 25, 25, 25]],
r2m: ["r2m", "r", "2", [0, 20, 24, 26, 30]],
r5m: ["r5m", "r", "5", [0, 40, 28, 18, 14]],
r5m1: ["r5m1", "r", "5", [0, 45, 10, 45, 0]],
r5m12: ["r5m12", "r", "5", [15, 15, 40, 15, 15]],
r2mxyz: ["r2mxyz", "r", "xy", [0, 20, 24, 26, 30]],
xr1m: ["xr1m", "x", "1", [0, 25, 25, 25, 25]]
};
// lowest and highest base value of a stat from the parents' values x, y
const inhBase = (base, x, y) => "p" === base ? [floor((x + y) / 2), ceil((x + y) / 2)] : "r" === base ? [min(x, y), max(x, y)] : [max(1, min(x, y) - 1), min(20, max(x, y) + 1)];
// mutation −2 / −1 / 0 / +1 / +2 by the % row
const inhMut = q => { const r = random(); let c = 0, i = 0; for (; i < 4 && r >= (c += q[i]) / 100; i++); return i - 2 };
// child stats of a and b by method m: st = stats (1–20, capSum), mu = mutation applied per stat (after the 1–20 clamp, before capSum), base = value before the mutation
function inheritStats(a, b, m = "game") {
const [, base, how, q] = INHERIT[m], st = {}, mu = {}, bs = {};
SK.forEach(k => { const s = a[k] + b[k], [lo, hi] = inhBase(base, a[k], b[k]); st[k] = bs[k] = "p" === base ? (s + (s % 2 && rsign())) / 2 : lo + ri(hi - lo + 1) });
const z = "xy" === how ? shuf(SK.slice()).sort((x, y) => a[y] + b[y] - a[x] - b[x]) : 0;
("1" === how ? [rnd(SK)] : "2" === how ? shuf(SK.slice()).slice(0, 2) : "5" === how ? SK : [z[ri(2)], rnd(z.slice(2))])
.forEach(k => { const v = clamp(st[k] + inhMut(q), 1, 20); mu[k] = v - st[k], st[k] = v });
return capSum(st), { st, mu, base: bs }
}
// possible child range [min, max] per stat and of the stat sum (pwr) of a and b by method m (Lab: next to the selected parents' bars); capSum can lower a stat to 60 − the other stats' max
function inheritRange(a, b, m = "game") {
const [, base, how, q] = INHERIT[m], mi = q.findIndex(v => v) - 2, ma = 2 - [...q].reverse().findIndex(v => v), r = {}, sum = [0, 0], d = {};
SK.forEach(k => { const [lo, hi] = inhBase(base, a[k], b[k]), u = "5" !== how;
sum[0] += lo, sum[1] += hi, d[k] = [clamp(lo + mi, 1, 20) - lo, clamp(hi + ma, 1, 20) - hi];
r[k] = [clamp(lo + (u ? min(0, mi) : mi), 1, 20), clamp(hi + (u ? max(0, ma) : ma), 1, 20)] });
// stat sum: all stats mutate, or the 1 or 2 that change it most (xy: one of the 2 highest by the parents' sum + one of the others)
const v = SK.map(k => a[k] + b[k]).sort((x, y) => y - x), ps = "1" === how ? SK.map(k => [k]) : SK.flatMap(x => SK.filter(y => y !== x && ("xy" !== how || a[x] + b[x] >= v[1] && a[y] + b[y] <= v[2])).map(y => [x, y]));
r.pwr = [min, max].map((f, i) => min(STAT_SUM_MAX, sum[i] + ("5" === how ? SK.reduce((t, k) => t + d[k][i], 0) : f(...ps.map(p => p.reduce((t, k) => t + d[k][i], 0))))));
SK.forEach(k => r[k][0] = max(1, min(r[k][0], STAT_SUM_MAX - SK.reduce((t, j) => t + (j !== k && r[j][1]), 0))));
return r
}
