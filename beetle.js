// Bug graphics "Species" (bugTheme 4): genes morph.kind (species) and morph.col (0–5), pictures of beetle-art.js baked per look and drawn as parts
const KIND_KEYS = Object.keys(beetleArt.SHAPES), KIND_LABEL = Object.fromEntries(KIND_KEYS.map(k => [k, beetleArt.SHAPES[k].name]));
const kindOn = cfg => 4 === bugTheme && cfg.kind;
const randomKind = m => (m.kind = rnd(KIND_KEYS), m.col = ri(6), m);
// each 1/3 parent A, 1/3 parent B, 1/3 another
const inheritKind = (m, a, b) => { const p = ensureMorph(a), q = ensureMorph(b); m.kind = inheritThird(p.kind, q.kind, KIND_KEYS), m.col = inheritThird(p.col, q.col, [0, 1, 2, 3, 4, 5]) };
// parts follow the stats (log scale 1–20); a boss is bigger by morph.size
const kindDeg = m => { const z = m.size || 1, d = s => round(20 * clamp(Math.log(s) / Math.log(20), 0, 1)) / 20; return { atk: d(m.mand || 10), arm: d(1 + 19 * (m.bodyWidth / z - 2) / 9), spd: d(1 + 19 * (m.legLen / z - 5) / 9), per: d(1 + 2 * m.headGearSize) } };
// px per picture unit: head to tail = body + head of the old graphics, so bite reach and size stay
const kindK = m => (m.bodyLength + 2 * m.headSize) / beetleArt.LEN;
const KIND_KEEP = 200, kindPics = new Map();
let kindCv = null;
const kindMake = (cfg, dg = kindDeg(cfg)) => memo("kind" + [cfg.kind, cfg.col, ...Object.values(dg)], () => { const A = beetleArt.make({ sp: cfg.kind + "." + cfg.col, deg: dg }); return { A, x: beetleArt.extent(A) } });
// picture sheet of a look: q = its scale (1 = 3 px per unit), crack 0–3; the least used one is dropped first
function kindPic(cfg, px) {
const { CELL, paint } = beetleArt, q = px > 1.6 ? 1 : px > .8 ? .5 : .25, dg = kindDeg(cfg), key = [cfg.kind, cfg.col, ...Object.values(dg), cfg.crack || 0, q].join();
let P = kindPics.get(key);
if (P) kindPics.delete(key);
else {
const { A } = kindMake(cfg, dg), img = document.createElement("canvas"), g = img.getContext("2d");
kindCv ||= Object.assign(document.createElement("canvas"), { width: CELL.w, height: CELL.h });
const f = kindCv.getContext("2d");
f.setTransform(1, 0, 0, 1, 0, 0), f.clearRect(0, 0, CELL.w, CELL.h), paint(f, A, cfg.crack || 0);
img.width = CELL.w * q, img.height = CELL.h * q, g.imageSmoothingQuality = "high", g.drawImage(kindCv, 0, 0, img.width, img.height);
P = { A, q, img, tints: {} }
}
kindPics.set(key, P), kindPics.size > KIND_KEEP && kindPics.delete(kindPics.keys().next().value);
return P
}
// the sheet washed over with a colour, a = strength
const kindTint = (P, col, a) => P.tints[col] ||= (() => { const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = P.img.width, c.height = P.img.height, g.drawImage(P.img, 0, 0), g.globalCompositeOperation = "source-atop", g.globalAlpha = a, g.fillStyle = col, g.fillRect(0, 0, c.width, c.height); return c })();
// step angle per px walked over the leg phase per px (0.32): the feet do not slide
const kindPose = (cfg, A, walk) => {
const f = 1.57 / A.step / kindK(cfg) / .32, w = cfg.legW || [walk, walk], tk = cfg.tuck || 0, [p, bt] = cfg.jaw || [0, 0], u = 500 - bt,
open = bt > 0 ? u < 60 ? 1 - u / 60 : u < 300 ? 0 : (u - 300) / 600 : lerp(1 / 3, 1, ease(clamp(p, 0, 1)));
return { gait: null == w[0] ? null : [w[1] * f, w[0] * f], amp: cfg.legA ? [cfg.legA[1], cfg.legA[0]] : [1, 1], walk: null == w[0] ? 0 : 1, curl: .9 * (tk > 1 ? 2 - tk : tk), jaw: (open - .3) / .7, pull: (cfg.pull || 0) / kindK(cfg) }
};
// draws the parts from sheet img; sh = shadow offset [x, y] in picture units
function kindParts(ctx, P, img, pose, sh) {
beetleArt.pose(P.A, pose, (r, x, y, ax, ay, bx, by, _, far = [1, 0, 0]) => {
sh && (x += sh[0] * far[0], y += sh[1] * far[0], ax += sh[0] * far[1], ay += sh[1] * far[1], bx += sh[0] * far[2], by += sh[1] * far[2]);
ctx.save(), ctx.transform(ax / r[2], ay / r[2], bx / r[3], by / r[3], x, y), ctx.drawImage(img, r[0] * P.q, r[1] * P.q, r[2] * P.q, r[3] * P.q, 0, 0, r[2], r[3]), ctx.restore()
})
}
// tint = colour over the whole bug (hit flash, corpse, team colours); only = shadow alone (jump, drop-in)
function drawKind(ctx, cfg, x, y, rot, { alpha = 1, scale = 1, walk = null, shadow = !0, glow = null, tint = null, only = 0 } = {}) {
const k = kindK(cfg), M = ctx.getTransform(), P = kindPic(cfg, hypot(M.a, M.b) * scale * k), pose = kindPose(cfg, P.A, walk), c = cos(rot), s = sin(rot);
ctx.save(), ctx.translate(x, y), ctx.rotate(rot), ctx.scale(scale * k, scale * k), ctx.translate(0, -12 - cfg.headSize / k);
const al = ctx.globalAlpha * alpha;
shadow && (ctx.globalAlpha = .4 * al, kindParts(ctx, P, kindTint(P, "#0a0603", 1), pose, [9 * (c + s), 9 * (c - s)]));
ctx.globalAlpha = al, glow && (ctx.shadowColor = glow, ctx.shadowBlur = 14);
only || kindParts(ctx, P, tint ? kindTint(P, tint, .75) : P.img, pose), ctx.restore()
}
// extent [x0, y0, x1, y1] of the drawn bug, head up, body centre at 0, 0
const kindBox = cfg => { const { w, t, b } = kindMake(cfg).x, k = kindK(cfg), d = -12 * k - cfg.headSize; return [-w * k, t * k + d, w * k, b * k + d] };
