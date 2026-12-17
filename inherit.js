// Stat inheritance methods: the only place that computes a child's stats (game, Lab Sim and Tree tabs, tools).
// No DOM, no game state: a method gets the parents and returns stats; it writes nothing. Uses the globals random, ri, rnd, rsign, clamp, shuf, capSum (core.js, state.js, bug.js, abilities.js).
// Row = [name, base, mutated stats, % of mutation −2 / −1 / 0 / +1 / +2]
//  base: p = parents' average, .5 random up or down; r = random integer between the parents
//  mutated: 2 = 2 random stats, 6 = all, xy = x or y (50:50) + 1 of z (x, y = the 2 highest stats by the parents' sum, ties random, z = the other 4)
// "game" = the Pure game's rule; Dev breeds by the method chosen in Settings (inhKey, state.js).
const INHERIT = {
game: ["Game", "p", "2", [0, 25, 25, 25, 25]],
r2m: ["r2m", "r", "2", [0, 20, 24, 26, 30]],
r6m: ["r6m", "r", "6", [0, 40, 28, 18, 14]],
r6m1: ["r6m1", "r", "6", [0, 45, 10, 45, 0]],
r6m12: ["r6m12", "r", "6", [15, 15, 40, 15, 15]],
r2mxyz: ["r2mxyz", "r", "xy", [0, 20, 24, 26, 30]]
};
// mutation −2 / −1 / 0 / +1 / +2 by the % row
const inhMut = q => { const r = random(); let c = 0, i = 0; for (; i < 4 && r >= (c += q[i]) / 100; i++); return i - 2 };
// child stats of a and b by method m: st = stats (1–20, capSum), mu = mutation applied per stat (after the 1–20 clamp, before capSum), base = value before the mutation
function inheritStats(a, b, m = "game") {
const [, base, how, q] = INHERIT[m], st = {}, mu = {}, bs = {};
SK.forEach(k => { const s = a[k] + b[k]; st[k] = bs[k] = "r" === base ? min(a[k], b[k]) + ri(abs(a[k] - b[k]) + 1) : (s + (s % 2 && rsign())) / 2 });
const z = "xy" === how ? shuf(SK.slice()).sort((x, y) => a[y] + b[y] - a[x] - b[x]) : 0;
("2" === how ? shuf(SK.slice()).slice(0, 2) : "6" === how ? SK : [z[ri(2)], rnd(z.slice(2))])
.forEach(k => { const v = clamp(st[k] + inhMut(q), 1, 20); mu[k] = v - st[k], st[k] = v });
return capSum(st), { st, mu, base: bs }
}
