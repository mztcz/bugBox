// obstacle kinds in the order of saved games (id = index); pictures and effects: obst-art.js
const OBST_NAME = "Rock,Leaf,Twig,Pebbles,Acorn,Bark,Moss,Puddle,Sand,Petal,Brick,Feather,Bone,Cobweb,Egg,Crystal,Carapace,Snail shell,Thorn,Berries,Log slice,Amber,Matchstick,Paper scrap,Oak leaf,Maple leaf,Fern frond,Pine needles,Curled leaf,Ivy leaf,Reed stalk,Clover,Daisy,Bud,Root tangle,Wood chip,Charcoal,Flint shard,Slate slab,Glass bead,Rusty nail,Screw,Button,Coin,Cork,Rubber band,Chalk stub,Sponge,Down puff,Droppings".split(",");
const obstArt = k => OBJ_ART[OBST_NAME[k]], obstVar = k => OBJ_VARIANTS(OBST_NAME[k]);
// picture of a kind and variant, 3.2 × 3.2 radii
const obstPic = (k, v) => memo("ob" + [k, v], () => objPicture(OBST_NAME[k], v)),
drawObst = (g, k, r, v) => g.drawImage(obstPic(k, v), -1.6 * r, -1.6 * r, 3.2 * r, 3.2 * r);
// soft obstacles: bugs walk over them [speed ×, sight × of anyone looking at a bug in it (1 = does not hide)]; all other kinds are solid
const COVER = [.6, .45], PUDDLE = [.45, 1], softOf = k => ({ hide: COVER, slow: PUDDLE })[obstArt(k)[0]];
const solids = () => ecsQuery("obstacle", "pos").filter(e => !softOf(C.obstacle.get(e).kind));
// strongest effect i (0 speed, 1 sight) of the soft obstacles under a bug of radius r at x, y (at least half of the bug in it)
// and of a thrown stick (speed only)
const softAt = (i, x, y, r) => ecsQuery("obstacle", "pos").reduce((k, e) => { const s = softOf(C.obstacle.get(e).kind); if (!s || s[i] >= k) return k; const [d, , , cr] = obstCap(e, x, y); return d < cr + r / 2 ? s[i] : k }, !i && onStick(x, y) ? TOSS.stick.slow : 1);
// Capsule hitbox per kind and variant, measured from the pixels of a small picture (without its shadow) on first use: [centre x, centre y, axis angle, half segment, radius], lengths as ratios of r
const OBST_CAP = [], capOf = (k, v) => (OBST_CAP[k] ||= [])[v] ||= (() => {
const N = 96, U = N / 3.2, px = objPicture(OBST_NAME[k], v, N).getContext("2d").getImageData(0, 0, N, N).data, xs = [], ys = [];
for (let i = 3; i < px.length; i += 4) px[i] > 150 && (xs.push(((i >> 2) % N - N / 2) / U), ys.push((floor((i >> 2) / N) - N / 2) / U));
const n = xs.length || 1, sum = a => a.reduce((s, x) => s + x, 0), mx = sum(xs) / n, my = sum(ys) / n;
let sxx = 0, syy = 0, sxy = 0;
xs.forEach((x, i) => { const dx = x - mx, dy = ys[i] - my; sxx += dx * dx, syy += dy * dy, sxy += dx * dy });
const a = atan2(2 * sxy, sxx - syy) / 2, c = cos(a), s = sin(a),
q = f => (f = f.sort((p, r) => p - r), [f[floor(.01 * (f.length - 1))] || 0, f[floor(.99 * (f.length - 1))] || 0]),
[t0, t1] = q(xs.map((x, i) => (x - mx) * c + (ys[i] - my) * s)), [u0, u1] = q(xs.map((x, i) => (ys[i] - my) * c - (x - mx) * s)),
m = (t0 + t1) / 2, mu = (u0 + u1) / 2, w = (u1 - u0) / 2;
return [mx + m * c - mu * s, my + m * s + mu * c, a, max(0, (t1 - t0) / 2 - w), w]
})();
