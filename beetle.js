// Bug graphics "Species" (bugTheme 4): genes morph.kind (species) and morph.col (0–5); look only, except the species with a Trait (TRAITS in abilities.js). Here: genes, poses shared by the WebGL fight (fightgl.js) and the canvas, canvas drawing
const KIND_KEYS = Object.keys(beetleArt.SHAPES), KIND_LABEL = Object.fromEntries(KIND_KEYS.map(k => [k, beetleArt.SHAPES[k].name])), BOSS_KIND = "rare", KIND_COMMON = KIND_KEYS.filter(k => k !== BOSS_KIND);
const kindOn = cfg => 4 === bugTheme && cfg.kind;
const randomKind = (m, ks = KIND_COMMON) => (m.kind = rnd(ks), m.col = ri(6), m);
// collection: species the player can get (Shop, random species of a child). KIND_BOSS = tier of the BOSS win that opens it, the others are open from the start; kindsGot = opened ones, kept for all games (localStorage bugbox_kinds); Dev = all open, nothing is added
const KIND_BOSS = Object.fromEntries([["giant", "n4", "n27", "n37"], ["n7", "n15", "n46"], ["n16", "n17", "n38"], ["n5", "n11", "n45"], ["n6", "n34", "n43"], ["n21", "n40", "n47"]].flatMap((ks, T) => ks.map(k => [k, T])));
let kindsGot = [];
try { kindsGot = JSON.parse(localStorage.getItem("bugbox_kinds")) || [] } catch (e) {}
const kindOpen = k => dev || !(k in KIND_BOSS) || kindsGot.includes(k), kindsOpen = () => KIND_COMMON.filter(kindOpen);
// opens species, returns the new ones
function kindsAdd(ks) {
const n = [...new Set(ks)].filter(k => !kindOpen(k));
if (n.length) { kindsGot.push(...n); try { localStorage.setItem("bugbox_kinds", JSON.stringify(kindsGot)) } catch (e) {} }
return n
}
// sample picture of a species in every bug graphics, scaled down to fit or up to zoom
function drawSpecies(ctx, k, w, h, col = 0, zoom = 1) {
const m = { kind: k, col, bodyLength: 22, bodyWidth: 6, legLen: 9, headGearSize: 0, mand: 10 }, [x0, y0, x1, y1] = kindBox(m), s = min(zoom, w / (x1 - x0), h / (y1 - y0));
drawKind(ctx, m, w / 2 - s * (x0 + x1) / 2, h / 2 - s * (y0 + y1) / 2, 0, { scale: s, shadow: !1 })
}
// after a BOSS win: the new species, then next
function kindsShow(ks, next) {
if (!ks.length) return next();
const d = popup("NEW SPECIES"), row = document.createElement("div"), ok = document.createElement("button");
row.className = "mw-grid", row.style.justifyContent = "center", d.appendChild(row);
ks.forEach(k => { const i = document.createElement("div"), cv = document.createElement("canvas"); i.className = "mw-item", cv.className = "mw-cv", drawSpecies(hidpi(cv, 86, 86), k, 86, 86, 0, 3), i.append(cv, KIND_LABEL[k]), row.appendChild(i) });
d.insertAdjacentHTML("beforeend", '<div style="font-size:1rem;color:#aabbaa;text-align:center">Now in the Shop and among cross-species children, in all your games.</div>');
ok.className = "ok bt", ok.id = "bt-kinds", ok.textContent = "OK", ok.onclick = () => (d.remove(), next()), d.appendChild(ok)
}
// an old save without a species (or with the one of the bosses) gets it once by the bug id
const kindById = (m, id = 0) => (m.kind = KIND_COMMON[id % KIND_COMMON.length], m.col = floor(id * 7.3) % 6);
// parents of one species always pass it on, else 45 % parent A, 45 % parent B, 10 % another open one; the colour comes from the same parent
function inheritKind(m, a, b) {
const p = ensureMorph(a), q = ensureMorph(b), r = random();
if (p.kind !== q.kind && r >= .9) return void randomKind(m, kindsOpen().filter(k => k !== p.kind && k !== q.kind));
({ kind: m.kind, col: m.col } = r < (p.kind === q.kind ? .5 : .45) ? p : q)
}
const [LEN_LO, LEN_HI] = beetleArt.CON_LEN, KIND_PX = (LEN_LO + (LEN_HI - LEN_LO) * 9 / 19) / beetleArt.LEN, kindK = m => KIND_PX * (m.size || 1); // px per picture unit; a boss is bigger by morph.size
// stats read back from the body (cards and wiki may draw a morph without a bug)
const kindLook = m => { const z = m.size || 1, d = s => clamp(round(s), 1, 20); return { sp: m.kind + "." + m.col, st: { con: d(1 + 19 * (m.bodyLength / z - LEN_LO) / (LEN_HI - LEN_LO)), str: d(m.mand || 10), arm: d(1 + 19 * (m.bodyWidth / z - 2) / 9), agi: d(1 + 19 * (m.legLen / z - 5) / 9), per: d(1 + 19 * m.headGearSize / 9) } } },
lookKey = L => [L.sp, ...Object.values(L.st)].join();

// --- poses
// legs of a walking bug follow its real way and turn since the last frame (after collisions): [phase in step cycles, share of right / left legs, step size 0–1]
function kindLegs(m, p, t, dt, dx, dy, dd) {
const q = t.legs ||= { gait: 0, amp: [1, 1], walk: 0, v: 0, w: 0 }, on = min(1, 10 * dt), h = dt || 1, s = kindMake(m).A.step * kindK(m);
q.v += (sign(dx * cos(p.dir) + dy * sin(p.dir)) * hypot(dx, dy) / h - q.v) * on, q.w += (dd / h - q.w) * on;
const o = q.w * s * 2.2, r = q.v - o, l = q.v + o, f = max(abs(r), abs(l));
// by the distance on the ground, but never over 4 cycles / s; below 5 px/s the steps get shorter
q.gait += 4 * (1 - Math.exp(-f * beetleArt.STAND / (2 * s) / 4)) * dt, q.amp = f > .01 ? [r / f, l / f] : [1, 1], q.walk = min(1, f / 5)
}
// bite, u = s since its start (hit at .53): the feet stand, the body leans back and the jaws open, snap forward, shut, return. [shift back in units, jaws −.4 shut … 1 open]
const smooth = u => u * u * (3 - 2 * u),
kindBite = u => u < .45 ? [12 * smooth(u / .45), smooth(u / .45)] : u < .53 ? [12 - 30 * ((u - .45) / .08) ** 2, 1 - 1.4 * max(0, (u - .48) / .05)] : [-18, -.4].map(v => v * (1 - smooth(clamp((u - .62) / .33, 0, 1)))),
// jaw = [wind-up progress 0–1, ms left after the bite (500 → 0), wind-up ms left] (jawOf); the last 80 ms of the wind-up are the snap
kindJaw = ([p, bt, left = 1 / 0]) => bt > 0 ? kindBite(.53 + (500 - bt) / 1e3) : p <= 0 ? [0, 0] : left < 80 ? kindBite(.53 - left / 1e3) : kindBite(.45 * clamp(p / (1 - 80 * (1 - p) / left), 0, 1));
// a hit bug jerks away from the bite in 0.06 s and returns in 0.6 s, its feet stand; look only. [x, y in units, shift of the feet in the body frame]
const HIT_MS = 660, hitFlash = t => clamp(((t.hitT || 0) - 460) / 200, 0, 1);
function kindRecoil(t, cb, dir) {
const s = (HIT_MS - (t.hitT || 0)) / 1e3, k = t.hitT > 0 ? (cb.hitK || 20) * (s < .06 ? s / .06 : 1 - smooth((s - .06) / .6)) : 0, x = k * cb.hitDx, y = k * cb.hitDy, c = -sin(dir), i = cos(dir);
return [x, y, [-x * c - y * i, x * i - y * c]]
}
// death, u 0–1: the bug rolls over and stays on its back with folded legs
const kindDead = u => ({ curl: .75 * u, back: u > .5, fx: hypot(cos(u * PI), .55 * sin(u * PI)), lift: .25 * sin(u * PI), crack: 3 });
// cfg: jaw, pull off, tuck 0–1 legs fold, 1–2 unfold, over = kindDead(…), hold; walk = kindLegs state, or px walked × .32
const kindPose = (cfg, A, walk) => {
const k = cfg.tuck || 0, [pull, jaw] = kindJaw(cfg.jaw || [0, 0]);
return { ..."number" == typeof walk ? { gait: walk / .32 * beetleArt.STAND / (2 * A.step * kindK(cfg)), walk: 1 } : walk, t: walk ? performance.now() / 1e3 : 0, curl: .9 * (k > 1 ? 2 - k : k), pull, jaw, hold: cfg.hold, ...cfg.over }
};

// --- canvas (cards, peaceful box, fight without WebGL)
const KIND_KEEP = 200, kindPics = new Map();
let kindCv = null;
const kindMake = (m, L = kindLook(m)) => memo("kind" + lookKey(L), () => { const A = beetleArt.make(L); return { A, x: beetleArt.extent(A) } });
// picture sheet of a look: q = its scale (1 = 3 px per unit), crack 0–3; the least used one is dropped first
function kindPic(cfg, px) {
const { CELL, paint, paintBody } = beetleArt, q = px > 1.6 ? 1 : px > .8 ? .5 : .25, L = kindLook(cfg), key = [lookKey(L), cfg.crack || 0, q].join();
let P = kindPics.get(key);
if (P) kindPics.delete(key);
else {
const { A } = kindMake(cfg, L), img = beetleArt.cv(CELL.w * q, CELL.h * q), g = img.getContext("2d");
kindCv ||= beetleArt.cv(CELL.w, CELL.h);
const f = kindCv.getContext("2d");
f.clearRect(0, 0, CELL.w, CELL.h), paint(f, A, !1), cfg.crack && paintBody(f, A, !1, cfg.crack);
g.imageSmoothingQuality = "high", g.drawImage(kindCv, 0, 0, img.width, img.height);
P = { A, q, img, tints: {} }
}
kindPics.set(key, P), kindPics.size > KIND_KEEP && kindPics.delete(kindPics.keys().next().value);
return P
}
// the sheet washed over with a colour, a = strength
const kindTint = (P, col, a) => P.tints[col] ||= (() => { const c = beetleArt.cv(P.img.width, P.img.height), g = c.getContext("2d"); g.drawImage(P.img, 0, 0), g.globalCompositeOperation = "source-atop", g.globalAlpha = a, g.fillStyle = col, g.fillRect(0, 0, c.width, c.height); return c })();
// draws the parts from sheet img; sh = shadow offset [x, y] in picture units
function kindParts(ctx, P, img, pose, sh) {
beetleArt.pose(P.A, pose, (r, x, y, ax, ay, bx, by, _, far = [1, 0, 0]) => {
sh && (x += sh[0] * far[0], y += sh[1] * far[0], ax += sh[0] * far[1], ay += sh[1] * far[1], bx += sh[0] * far[2], by += sh[1] * far[2]);
ctx.save(), ctx.transform(ax / r[2], ay / r[2], bx / r[3], by / r[3], x, y), ctx.drawImage(img, r[0] * P.q, r[1] * P.q, r[2] * P.q, r[3] * P.q, 0, 0, r[2], r[3]), ctx.restore()
})
}
// the picture has the body centre 12 units behind 0, 0
const KIND_UP = 12;
// tint = colour over the whole bug (hit flash, corpse, team colours); only = shadow alone (jump, drop-in)
function drawKind(ctx, cfg, x, y, rot, { alpha = 1, scale = 1, walk = null, shadow = !0, glow = null, tint = null, only = 0 } = {}) {
const k = kindK(cfg), M = ctx.getTransform(), P = kindPic(cfg, hypot(M.a, M.b) * scale * k), pose = kindPose(cfg, P.A, walk), c = cos(rot), s = sin(rot);
ctx.save(), ctx.translate(x, y), ctx.rotate(rot), ctx.scale(scale * k * (pose.fx ?? 1), scale * k), ctx.translate(0, -KIND_UP);
const al = ctx.globalAlpha * alpha;
shadow && (ctx.globalAlpha = .4 * al, kindParts(ctx, P, kindTint(P, "#0a0603", 1), pose, [9 * (c + s), 9 * (c - s)]));
ctx.globalAlpha = al, glow && (ctx.shadowColor = glow, ctx.shadowBlur = 14);
only || kindParts(ctx, P, tint ? kindTint(P, tint, .75) : P.img, pose), ctx.restore()
}
// extent [x0, y0, x1, y1] of the drawn bug, head up, body centre at 0, 0
const kindBox = cfg => { const { w, t, b } = kindMake(cfg).x, k = kindK(cfg); return [-w * k, (t - KIND_UP) * k, w * k, (b - KIND_UP) * k] };
// y of the eyes in the same frame
const kindEye = cfg => { const { A } = kindMake(cfg); return (A.U([0, A.M.Y(A.m.ey)])[1] - KIND_UP) * kindK(cfg) };
