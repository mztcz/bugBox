// the shell shows cracks by HP: f = share of HP left (Species graphics)
const crackCfg = (b, f = b.curHp == null ? 1 : hpFrac(b)) => { const m = ensureMorph(b); return kindOn(m) && m.crack == null ? { ...m, crack: beetleArt.crackLevel(f) } : m };
function drawBugStyled(ctx, b, x, y, dir, alpha = 1, highlighted = !1, phase = null, hueOv = null, shadow = !0, jaw = null) {
const cfg = crackCfg(b),
hue = hueOv == null ? b.hue : hueOv;
drawMorphBug(ctx, cfg, morphColor(hue), x, y, dir + HALF_PI, {
alpha: alpha, hue: hue, shadow, jaw, over: hueOv != null,
walk: phase,
glow: highlighted ? glowCol(hue) : null
})
}
const glowCol = hue => `hsl(${hue},80%,60%)`;
// leg phase: a number (both sides), or [[left, right] phases, [left, right] amplitudes] once a turn in place has run (turnIP)
const posPhase = t => { if (4 === bugTheme) return t.legs; const P = (t.stride || 0) + 2.2 * (t.turnAcc || 0); return t.lw ? [[P + t.lw[0], P + t.lw[1]], t.la || [1, 1]] : P };
// a fight bug drawn grey: dead, waiting for Phoenix or in Fake Death; greyAt / riseAt = when it turned grey / got up
const isGrey = cb => cb.dead || cb.phoenixT > 0 || cb.fakeT > 0;
function sysAnimPhase(dt) {
ecsQuery("bug", "pos").forEach(e => {
const p = C.pos.get(e), t = C.walk.get(e), q = t.ip || (t.la = null, [0, 0, 0]), dx = p.x - (t._px ?? p.x) - q[0], dy = p.y - (t._py ?? p.y) - q[1];
const dd = norm(p.dir - (t._pd ?? p.dir));
t.stride = (t.stride || 0) + wsOf(t)[6] * hypot(dx, dy), t.turnAcc = (t.turnAcc || 0) + max(0, abs(dd) - q[2]);
t._px = p.x, t._py = p.y, t._pd = p.dir, t.ip = null, 4 === bugTheme && kindLegs(ensureMorph(C.bug.get(e)), p, t, dt, dx + q[0], dy + q[1], dd);
const cb = C.combat.get(e);
cb && (isGrey(cb) ? cb.greyAt ||= performance.now() : cb.greyAt && (cb.riseAt = performance.now(), cb.greyAt = 0))
})
}
// card pictures not baked yet wait in cardQ and are drawn a few per frame, so a long list opens at once; now = draw at once
let cardQ = [];
function cardStep() {
const end = performance.now() + 12;
while (cardQ.length && performance.now() < end) cardQ.shift()();
cardQ.length && requestAnimationFrame(cardStep)
}
// Species picture: every bug at 2x its natural size, centred by its extent, then moved back along its axis until the front end is 5 px from the top and right edge, but a raid / world boss (size 3) only until its eyes are in the centre; the rest is cut off
function drawKindCard(ctx, b, w, h) {
const cfg = crackCfg(b), [, cx, cy] = morphFit(cfg, w, h, PI / 4), f = morphBox(cfg)[1] * Math.SQRT2, x = w / 2 - 2 * cx, y = h / 2 - 2 * cy, d = max(0, min(max(x - f - w + 5, 5 - y - f), cfg.size > 2 ? x - kindEye(cfg) * Math.SQRT2 - w / 2 : 1 / 0));
drawMorphBug(ctx, cfg, morphColor(b.hue), x - d, y + d, PI / 4, { shadow: !1, hue: b.hue, scale: 2 })
}
function bugCardH(b, w = 54, h = 54, now) {
const c = document.createElement("canvas"), ctx = hidpi(c, w, h);
if (4 !== bugTheme) return drawMorphCentered(ctx, b, w, h, PI / 4), c;
const draw = () => drawKindCard(ctx, b, w, h);
c.style.background = "linear-gradient(135deg,#d6cfbd,#b9b19d)", c.style.border = "1px solid #2a2a4a", c.style.boxSizing = "content-box";
now ? draw() : cardQ.push(draw) > 1 || requestAnimationFrame(cardStep);
return c
}
