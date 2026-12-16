// Stat inheritance methods: the only place that computes a child's stats (game, Lab Sim and Tree tabs, tools).
// No DOM, no game state: a method gets the parents and returns stats; it writes nothing. Uses core.js random, ri, rsign, clamp, shuf, capSum.
// Row = [name, base, mutated stats, % of mutation −1 / 0 / +1 / +2]
//  base: p = parents' average, .5 random up or down; n = average, .5 up; r = random integer between the parents; R = the same from min − 1 to max + 1;
//        e = two embryos (each stat from a random parent, −1 25 % / +1 25 %), the one with the higher sum is born
//  mutated: 2 = 2 random stats, 6 = all, xy = x or y (50:50) + 1 of z, xyz = x, y + 1 of z (x, y = the 2 highest stats by the parents' sum, ties random, z = the other 4)
// "game" = the game's rule (lab.js computeOffspring); every other row is a proposal, not a game rule.
const INHERIT = {
game: ["Game", "p", "2", [25, 25, 25, 25]],
gameUp: ["Game, .5 up", "n", "2", [25, 25, 25, 25]],
avgShift: ["Average + shifted mutation", "n", "6", [20, 40, 30, 10]],
embryo2: ["Two embryos", "e"],
p2m: ["p2m", "p", "2", [17, 22, 27, 34]],
pn2m: ["pn2m", "n", "2", [36, 27, 21, 16]],
r2m: ["r2m", "r", "2", [20, 24, 26, 30]],
pn6m: ["pn6m", "n", "6", [46, 27, 17, 10]],
p6m: ["p6m", "p", "6", [37, 28, 20, 15]],
p2mxyz: ["p2mxyz", "p", "xy", [17, 22, 27, 34]],
r2mxyz: ["r2mxyz", "r", "xy", [20, 24, 26, 30]],
RR2mxyz: ["RR2mxyz", "R", "xy", [20, 24, 26, 30]],
p3mxyz: ["p3mxyz", "p", "xyz", [26, 25, 25, 24]],
r3mxyz: ["r3mxyz", "r", "xyz", [29, 26, 24, 21]]
};
// mutation −1 / 0 / +1 / +2 by the % row
const inhMut = q => { const r = random(); let c = 0, i = 0; for (; i < 3 && r >= (c += q[i]) / 100; i++); return i - 1 };
// child stats of a and b by method m: st = stats (1–20, capSum), mu = mutation applied per stat (after the 1–20 clamp, before capSum), base = value before the mutation
function inheritStats(a, b, m = "game") {
const [, base, how, q] = INHERIT[m], st = {}, mu = {}, bs = {};
if ("e" === base) {
const em = () => { const s = {}, o = {}; SK.forEach(k => { const r = random(); o[k] = random() < .5 ? a[k] : b[k], s[k] = clamp(o[k] + (r < .25 ? -1 : r < .5 ? 1 : 0), 1, 20) }); return [s, o] }, x = em(), y = em(), [s, o] = statSum(x[0]) >= statSum(y[0]) ? x : y;
SK.forEach(k => (st[k] = s[k], bs[k] = o[k], mu[k] = s[k] - o[k]))
} else {
SK.forEach(k => { const s = a[k] + b[k], lo = min(a[k], b[k]); st[k] = bs[k] = "r" === base ? lo + ri(abs(a[k] - b[k]) + 1) : "R" === base ? clamp(lo - 1 + ri(abs(a[k] - b[k]) + 3), 1, 20) : (s + (s % 2 && ("n" === base ? 1 : rsign()))) / 2 });
const z = "xy" === how || "xyz" === how ? shuf(SK.slice()).sort((x, y) => a[y] + b[y] - a[x] - b[x]) : 0;
("2" === how ? shuf(SK.slice()).slice(0, 2) : "6" === how ? SK : "xy" === how ? [z[ri(2)], rnd(z.slice(2))] : [z[0], z[1], rnd(z.slice(2))])
.forEach(k => { const v = clamp(st[k] + inhMut(q), 1, 20); mu[k] = v - st[k], st[k] = v })
}
return capSum(st), { st, mu, base: bs }
}
