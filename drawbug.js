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
function bugCardH(b, w = 54, h = 54, now) {
const c = document.createElement("canvas"), ctx = hidpi(c, w, h), draw = () => {
// light spot under the dark species
if (4 === bugTheme) { const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, "rgba(214,200,170,.55)"), g.addColorStop(1, "rgba(214,200,170,0)"), ctx.fillStyle = g, ctx.fillRect(0, 0, w, h) }
drawMorphCentered(ctx, b, w, h, PI / 4)
};
now || 4 !== bugTheme ? draw() : cardQ.push(draw) > 1 || requestAnimationFrame(cardStep);
return c
}
