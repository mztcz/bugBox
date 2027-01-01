const TEAM_HUE = [210, 30], TEAM_COL = ["#4c9bff", "#f2543c"]; // [player, enemy]: bug tint, HP bars and damage numbers
const VIS_COL = "rgba(180,255,120,.35)";
const nearVisR = b => max(morphR(b) + 2, hasAbil(b, "v360") ? visRangeOf(b) * .25 : 0);
const drawLabel = (txt, x, y, col, px = 7) => (boxCx.fillStyle = col, boxCx.font = px + "px Courier New", boxCx.textAlign = "center", boxCx.lineJoin = "round", boxCx.lineWidth = px / 4, boxCx.strokeStyle = "rgba(12,6,2,.92)", boxCx.strokeText(txt, x, y), boxCx.fillText(txt, x, y));
const drawRing = (p, r, col) => (boxCx.save(), boxCx.strokeStyle = col, boxCx.globalAlpha = .4, boxCx.lineWidth = 1, boxCx.beginPath(), boxCx.arc(p.x, p.y, r, 0, 7), boxCx.stroke(), boxCx.restore());
function drawVisOverlay() {
if (!sci("vis") && !sci("vis1") && !sci("vis2")) return;
ecsQuery("bug", "pos").forEach(e => {
const cb = C.combat.get(e);
if (cb && cb.dead) return;
const p = C.pos.get(e),
b = C.bug.get(e);
if (sci(combatState ? ((C.team.get(e) || {}).team === 1 ? "vis2" : "vis1") : "vis")) {
const visR = visRangeOf(b);
const fovH = fovHalfOf(b);
boxCx.beginPath(), boxCx.moveTo(p.x, p.y), boxCx.arc(p.x, p.y, visR, p.dir - fovH, p.dir + fovH), boxCx.closePath();
boxCx.strokeStyle = VIS_COL, boxCx.lineWidth = 1, boxCx.stroke(), boxCx.fillStyle = "rgba(180,255,120,.06)", boxCx.fill();
boxCx.beginPath(), boxCx.arc(p.x, p.y, nearVisR(b), 0, 7), boxCx.stroke(), boxCx.fill();
}
})
}
function drawCooldowns() {
if (!sci("abi")) return;
boxCx.font = "8px 'Courier New'", boxCx.textAlign = "left";
ecsQuery("bug", "pos").forEach(e => {
const cb = C.combat.get(e) || {};
if (cb.dead && !(cb.phoenixT > 0) && !(cb.fakeT > 0)) return;
const b = C.bug.get(e),
p = C.pos.get(e),
list = (b.abilities || []).filter(id => id === "phoenix" ? !cb.phoenixUsed : id === "fake" ? cb.fakeUsed < 2 : !0);
const r = morphR(b);
let yy = p.y + 4;
list.forEach(id => {
const has = ABILITIES[id].cd > 0, cd = cb.cd?.[id] || 0;
boxCx.fillStyle = has ? (cd <= 0 ? "#4f8" : "#fa6") : "#c8f";
boxCx.fillText(`${ABILITIES[id].name}${has?" "+(cd<=0?"\u2713":(cd/1000).toFixed(1)):""}`, p.x + r + 4, yy), yy += 9
})
})
}
// red hit flash; tutorial: blue tint with blue glow fading in 0.35 s
const tint = (b, col, a, x, y, dir, jaw) => a > 0 && a <= 1 && drawMorphBug(boxCx, ensureMorph(b), col, x, y, dir + HALF_PI, { alpha: a, shadow: !1, jaw, glow: "#4cf" === col ? col : null }),
// mandible and body state [wind-up progress 0–1, biteT ms, wind-up ms left]: fight wind-up cb.bitePrep, love-bite wind-up t.prepT
jawOf = (t, cb) => [cb ? 1 - cb.bitePrep / cb.bitePrepMax : t.prepT > 0 ? 1 - t.prepT / t.prepMax : 0, t.biteT || 0, cb ? cb.bitePrep : t.prepT],
drawTut = (b, x, y, dir, jaw) => tutTint?.b === b && tint(b, "#4cf", 1 - (performance.now() - tutTint.at) / 350, x, y, dir, jaw),
drawHit = (b, t, ...a) => (tint(b, "#ff2828", hitFlash(t), ...a), drawTut(b, ...a));
const drawFood = (p, c1, c2, g = boxCx) => {
g.fillStyle = c1, dot(g, p.x, p.y, 4);
g.fillStyle = c2, dot(g, p.x - 1, p.y - 1, 1.5)
};
// thrown fruit and stick (384 px = 4 TOSS_L, 60 units = TOSS_L)
const tossPic = k => memo("toss" + k, () => {
const c = beetleArt.cv(384, 384), g = c.getContext("2d"), ell = (f, ...a) => (g.fillStyle = f, g.beginPath(), g.ellipse(...a, 0, TAU), g.fill()),
rad = (x, y, r0, r1, ...s) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); return s.forEach((v, i) => q.addColorStop(i / (s.length - 1), v)), q };
g.scale(1.6, 1.6), g.translate(120, 120), g.lineCap = "round";
if ("fruit" === k) {
// puddle of juice, soft shadow, split plum with brown flesh, stone, stem, mould, foam
ell(rad(0, 3, 12, 35, "rgba(150,70,30,.75)", "rgba(150,70,30,.45)", "rgba(150,70,30,0)"), 1, 4, 35, 31, 0);
ell(rad(5, 8, 10, 31, "rgba(0,0,0,.6)", "rgba(0,0,0,0)"), 5, 8, 31, 27, 0);
ell(rad(-8, -9, 2, 34, "#b0527e", "#6a2048", "#2a0a1e"), 0, 0, 26, 23, .3);
ell("#3a1220", 7, 3, 14, 12, .5), ell(rad(4, 0, 1, 14, "#f0b860", "#c07830", "#74401c"), 7, 3, 12.5, 10.5, .5), ell("#4a2410", 8, 4, 5, 3.4, .7), ell("#7a4a26", 7, 3, 2.4, 1.2, .7);
g.strokeStyle = "#3c5520", g.lineWidth = 3, g.beginPath(), g.moveTo(-15, -14), g.quadraticCurveTo(-21, -19, -20, -26), g.stroke();
for (const [x, y, r] of [[-14, 6, 4], [-9, 11, 2.8], [-17, 0, 2.2]]) ell("rgba(196,206,180,.75)", x, y, r, r * .8, .4);
for (const [x, y, r] of [[19, 12, 3.2], [23, 7, 2.2], [15, 17, 2.4], [-2, -3, 1.8], [22, 15, 1.6]]) ell("rgba(255,240,205,.8)", x, y, r, r, 0), ell("#fff", x - r * .3, y - r * .3, r * .3, r * .3, 0);
ell(rad(-9, -12, 0, 8, "rgba(255,255,255,.85)", "rgba(255,255,255,0)"), -9, -12, 8, 5, -.5)
} else for (const [x, y, col, w] of [[5, 8, "rgba(0,0,0,.45)", 17], [0, 0, "#3e2614", 17], [0, -1.5, "#7a5230", 11], [0, -4, "#a87a4c", 3]]) g.strokeStyle = col, g.lineWidth = w, g.beginPath(), g.moveTo(-92 + x, y), g.quadraticCurveTo(x, y + 9, 92 + x, y - 3), g.moveTo(26 + x, y + 3), g.lineTo(50 + x, y - 26), g.stroke();
return c
}),
// the fruit shrinks in its last 3 s, the stick fades in its last 1 s
drawToss = (e, G) => {
const { k, t } = C.toss.get(e), p = C.pos.get(e), w = 4 * TOSS_L() * ("fruit" === k ? .5 + .5 * min(1, t / 3e3) : 1), al = "stick" === k ? min(1, t / 1e3) : 1;
if (G) return G.picture(glPic("toss" + k, () => tossPic(k)), p.x, p.y, w, w, al, p.dir);
boxCx.save(), boxCx.globalAlpha = al, boxCx.translate(p.x, p.y), boxCx.rotate(p.dir), boxCx.drawImage(tossPic(k), -w / 2, -w / 2, w, w), boxCx.restore()
};
// buried Digger: soft shadow and clods of soil (turned by a), a dashed ring around an own bug; bug radius 1
const drawMound = (g, a, own) => {
const s = g.createRadialGradient(0, 0, 0, 0, 0, 1.3);
[[0, .55], [.45, .25], [1, 0]].forEach(([o, k]) => s.addColorStop(o, `rgba(30,18,8,${k})`)), g.fillStyle = s, dot(g, 0, 0, 1.3);
g.globalAlpha = .75, g.fillStyle = SOIL[enemyTier];
for (let i = 0; i < 9; i++) dot(g, .6 * cos(i * .7 + a), .5 * sin(i * .7 + a), .2);
g.globalAlpha = 1, own && (g.strokeStyle = "rgba(120,180,255,.7)", g.lineWidth = .09, g.setLineDash([.2, .2]), g.beginPath(), g.arc(0, 0, 1.15, 0, TAU), g.stroke())
};
// dust grains of a mark (spawnDust), each has its own direction, speed, size and life 0.35–0.75 s
function drawDust(m, p, G) {
const s = 2.8 * (1 - m.t), fr = v => v - floor(v);
if (s >= 0 && s < .75) for (let i = 1; i <= m.n; i++) {
const a = m.dir == null ? i * 2.4 + m.s : m.dir + .9 * fr(i * .382 + m.s) - .45, d = m.v * (.3 + fr(i * .755 + 7 * m.s)) * .27 * (1 - Math.exp(-3.7 * s)), u = s / (.35 + .4 * fr(i * .57 + 3 * m.s)), r = m.r * (.5 + fr(i * .618 + 5 * m.s)) * (1 + s), x = p.x + cos(a) * d, y = p.y + sin(a) * d;
if (u >= 1) continue;
G ? G.picture(glDot("dust" + m.col, g => (g.fillStyle = m.col, dot(g, 0, 0, .95))), x, y, 2 * r, 2 * r, .55 * (1 - u)) : (boxCx.globalAlpha = (m.top ? .85 : .55) * (1 - u), boxCx.fillStyle = m.col, dot(boxCx, x, y, r))
}
boxCx.globalAlpha = 1
}
// piston of the shrinking fight box: dark steel, on top a rim with a brass strip, below it a brass screw that turns while the piston moves; lengths in arena units (ARENA_K); drawn as coming from the bottom, turned for a wide box
function drawPiston() {
const [cx, cy] = boxCut;
if (!cx && !cy) return;
const c = boxCx, W = (cx ? boxLH : boxLW) * ARENA_K, H = (cx || cy) * ARENA_K, h = 54, m = W / 2, r = 74,
fill = (x, y, w, l, up, ...cs) => { const g = c.createLinearGradient(x, y, up ? x : x + w, up ? y + l : y); cs.forEach(([o, q]) => g.addColorStop(o, q)), c.fillStyle = g, c.fillRect(x, y, w, l) };
c.save(), c.translate(cx && boxLW, boxLH), cx && c.rotate(-HALF_PI), c.scale(1 / ARENA_K, 1 / ARENA_K);
fill(0, -26, W, 26, 1, [0, "transparent"], [1, "rgba(0,0,0,.5)"]);
c.beginPath(), c.rect(0, 0, W, H), c.clip();
fill(0, 0, W, H, 0, [0, "#1c1c1e"], [.12, "#5b5b5e"], [.3, "#2e2e31"], [.7, "#3d3d41"], [.9, "#6a6a6e"], [1, "#161618"]);
fill(m - r, h, 2 * r, H, 0, [0, "#3a2c17"], [.3, "#e9cf9b"], [.5, "#b58a4c"], [1, "#33240f"]);
c.strokeStyle = "rgba(30,18,6,.75)", c.lineWidth = 7, c.beginPath();
for (let y = h - 30 + 2.4 * H % 30; y < H + 30; y += 30) c.moveTo(m - r, y), c.quadraticCurveTo(m, y + 22, m + r, y + 8);
c.stroke(), fill(0, 0, W, h, 1, [0, "#54504c"], [.18, "#23201e"], [.6, "#3a3633"], [1, "#0c0b0a"]);
c.fillStyle = "rgba(255,255,255,.16)", c.fillRect(0, 3, W, 3), c.fillStyle = "#c9a15c", c.fillRect(0, h - 9, W, 7), c.restore()
}
function sysRender(inCombat) {
const G = fightGL(); // WebGL fight picture under the box canvas: everything on the ground and the bugs go there
const fe = inspected && (ecsQuery("bug", "pos").find(en => C.bug.get(en) === inspected || C.bug.get(en).id === inspected.id) ?? ecsQuery("young").find(en => C.young.get(en).bug === inspected));
fe == null && (inspected = null), syncFowBtn();
// the box world (obstacles, food, young, bugs) is drawn only inside the box; HP bars, names and later layers may go outside
boxCx.save(), boxCx.beginPath(), boxCx.rect(0, 0, boxLW, boxLH), boxCx.clip();
sysRenderObstacles(!1, G), drawVisOverlay();
if (inCombat) {
ecsQuery("combat", "pos").forEach(e => {
const cb = C.combat.get(e), p = C.pos.get(e);
cb.alarmT > 0 && (boxCx.globalAlpha = .15 * min(1, cb.alarmT / 1e3), boxCx.fillStyle = "#fd4", dot(boxCx, p.x, p.y, callRadius(C.bug.get(e))), boxCx.globalAlpha = 1)
});
ecsQuery("mark").forEach(e => {
const m = C.mark.get(e), p = C.pos.get(e);
if (m.top) return;
if (4 === bugTheme) return drawDust(m, p, G);
if (!m.hue) return;
boxCx.globalAlpha = .4 * min(1, m.t), boxCx.fillStyle = `hsl(${m.hue},40%,18%)`, boxCx.fillRect(p.x - 8, p.y - 4, 16, 8), boxCx.globalAlpha = 1
});
}
ecsQuery("toss", "pos").forEach(e => drawToss(e, G));
ecsQuery("food", "pos").forEach(e => { const p = C.pos.get(e); G ? G.picture(glDot("food", g => (g.scale(.2, .2), drawFood({ x: 0, y: 0 }, "#c86", "#eb9", g))), p.x, p.y, 10, 10) : drawFood(p, "#c86", "#eb9") });
// tutorial blue food mark: 1 s on, then fades in 0.35 s
const mk = tutMark && !inCombat && 1 - max(0, performance.now() - tutMark.at - 1e3) / 350;
mk > 0 && (boxCx.globalAlpha = mk, drawFood(tutMark, "#4cf", "#aef"), boxCx.globalAlpha = 1);
ecsQuery("shell", "pos").forEach(drawShell), ecsQuery("young", "pos").forEach(drawYoung);
const ents = inCombat ? ecsQuery("bug", "pos", "team", "combat").filter(e => fightMs >= C.combat.get(e).dropT - dropMs()) : ecsQuery("bug", "pos", "vel", "walk");
const rk = e => { const t = C.walk.get(e); return (t.pair?.phase && t.pair.b === e ? 1 : 0) + (t.top ? 2 : 0) };
// corpses at the bottom, a raid boss above all bugs
const fk = e => isRaid(e) ? 2 : +!isGrey(C.combat.get(e));
const drawOrder = inCombat ? [...ents].sort((a, bb) => fk(a) - fk(bb)) :
[...ents].sort((a, bb) => rk(a) - rk(bb));
const post = [];
drawOrder.forEach(e => {
const b = C.bug.get(e),
p = C.pos.get(e), t = C.walk.get(e);
if (!inCombat) {
const jaw = jawOf(t);
drawBugStyled(boxCx, b, p.x, p.y, p.dir, 1, b === inspected, posPhase(t), null, !0, jaw);
drawHit(b, t, p.x, p.y, p.dir, jaw);
const r = morphR(b);
post.push(() => {
(!fow && (b === inspected || hpFrac(b) < 1 || scienceOn && sci("hp"))) && drawHpBar(p, hpFrac(b), r);
scienceOn && sci("nam") && drawLabel(b.name, p.x, p.y - r - 11, "#4cf");
trophy && b === bestBug() && drawLabel("🏆", p.x, p.y - r - 19, "#fd4", 10)
});
return;
}
const tm = C.team.get(e),
cb = C.combat.get(e);
const cfg = crackCfg(b, cb.dead ? 0 : cb.curHp / cb.maxHp), kind = kindOn(cfg), r = kind ? bugRadius(b) + 4 : morphR(b), top = b === inspected,
// up again (Phoenix, Fake Death): legs unfold in DROP_LEG[1] ms
up = (performance.now() - cb.riseAt) / DROP_LEG[1];
G && (sci("col") && glGlow(p, r * 1.7, TEAM_COL[tm.team]), top && glGlow(p, r * 1.5, "#fff2c0"));
if (kind && isGrey(cb)) {
const over = kindDead(min(1, (performance.now() - cb.greyAt) / 400));
return void(G ? glBug(cb, cfg, p.x, p.y, p.dir, over) : drawMorphBug(boxCx, { ...cfg, over }, null, p.x, p.y, p.dir + HALF_PI))
}
if (isGrey(cb)) {
// legs fold under the body while the colour fades (0.4 s)
const u = min(1, (performance.now() - cb.greyAt) / 400), k = floor(10 * u) / 10, m = { ...cfg, tuck: u };
drawBugStyled(boxCx, { ...b, morph: m }, p.x, p.y, p.dir, 1 - k, b === inspected, null, sci("col") ? TEAM_HUE[tm.team] : null);
drawMorphBug(boxCx, m, "#6e6e76", p.x, p.y, p.dir + HALF_PI, { alpha: k, flat: 1, glow: b === inspected ? glowCol(b.hue) : null });
return;
}
// Digger: underground only soil is seen; digging = it shakes and fades to half
if (cb.under > 0) { const R = bugLen(b) * .385; return boxCx.save(), boxCx.translate(p.x, p.y), boxCx.scale(R, R), drawMound(boxCx, e, 0 === tm.team), boxCx.restore() }
const al = cb.digT > 0 ? .5 + cb.digT / 6e3 : 1;
G && (cb.look ||= glNow(cfg));
const jaw = jawOf(t, cb);
let [offX, offY, hold] = kind ? kindRecoil(t, cb, p.dir).map((v, i) => i < 2 ? v * kindK(cfg) : v) : [cb.hitDx, cb.hitDy].map(v => LUNGE * hitFlash(t) * v);
if (cb.loudT > 0) { const amp = (cfg.legLen * 0.5 / 3) * sin(cb.loudT / 20), sa = p.dir + HALF_PI; offX += cos(sa) * amp, offY += sin(sa) * amp }
al < 1 && (offX += .6 * sin(fightMs / 25));
boxCx.globalAlpha = 1;
// drop-in (dr): shadow alone grows from 0.2×, at 35 % the bug appears 2× big and high, shrinks and sinks, both 1× at landing; legs fold under the body (tk 1), wait, unfold one after another (tk 1–2) before legT
const dr = cb.dropT > fightMs, u = dr ? 1 - cb.airT / dropMs() : 1, ld = fightMs - cb.dropT, tk = up < 1 ? 1 + up : ld < 0 || fightMs >= cb.legT ? 0 : max(min(1, ld / DROP_LEG[0]), 2 - (cb.legT - fightMs) / DROP_LEG[1]),
k = dr ? 1 - clamp((u - .35) / .65, 0, 1) : cb.airT > 0 ? sin(PI * (1 - cb.airT / cb.airMs)) * (cb.dashT > 0 ? .5 : 1) : 0, by = p.y + offY - bugLen(b) * k * (dr ? 2 : cb.dashT > 0 ? .5 : 1), s = 1 + (dr ? 1 : .15) * k;
const z = dr ? .2 + .8 * u : 1 - .7 * k, full = { ...cfg, tuck: tk, hold, over: kind && up < 1 ? kindDead(1 - up) : null };
k && (G ? glBug(cb, cfg, p.x + offX, p.y + offY, p.dir, { only: 1 }, z) : 3 !== bugTheme && morphShadow(boxCx, cfg, p.x + offX, p.y + offY, p.dir + HALF_PI, z));
if (u < .35) return;
if (G) glBug(cb, cfg, p.x + offX, by, p.dir, { ...kindPose({ ...full, jaw }, cb.look.A, k ? null : t.legs), crack: full.over?.crack ?? cfg.crack, al, hit: .6 * hitFlash(t), shadow: +!k }, s), drawTut(b, p.x + offX, by, p.dir, jaw);
else {
boxCx.save(), boxCx.translate(p.x + offX, by), boxCx.scale(s, s);
drawBugStyled(boxCx, { ...b, morph: full }, 0, 0, p.dir, al, b === inspected, k ? null : posPhase(t), sci("col") ? TEAM_HUE[tm.team] : null, !k, jaw);
boxCx.restore();
drawHit(b, t, p.x + offX, by, p.dir, jaw)
}
post.push(() => {
if (cb.stunT > 0) drawLabel("\u2726", p.x, p.y - r - 13, "#fd4", 9)
const f = max(0, cb.curHp / cb.maxHp);
sci("hp") && drawHpBar(p, f, r, TEAM_COL[tm.team])
if (sci("nam")) drawLabel(b.name, p.x, p.y - r - 11, 0 === tm.team ? "#44ccff" : "#ffaa44")
if (cb.abT > 0) drawLabel(cb.abTxt, p.x, p.y - r - 19, "#c8f")
});
if (cb.callT > 0 && sci("visr")) drawRing(p, cb.callR, cb.callCry ? "#f88" : "#8f8")
if (cb.loudT > 0 && sci("visr")) drawRing(p, loudRadius(b), "#ff8")
if (cb.callT > 0 && !cb.callCry && sci("visr")) {
boxCx.save(), boxCx.strokeStyle = "#8f8", boxCx.globalAlpha = .8, boxCx.lineWidth = 1.5, boxCx.beginPath();
boxCx.moveTo(cb.callX - 4, cb.callY - 4), boxCx.lineTo(cb.callX + 4, cb.callY + 4);
boxCx.moveTo(cb.callX + 4, cb.callY - 4), boxCx.lineTo(cb.callX - 4, cb.callY + 4);
boxCx.stroke(), boxCx.restore();
}
boxCx.globalAlpha = 1;
});
// soil flying off a Digger, always on the canvas above the bugs
inCombat && 4 === bugTheme && ecsQuery("mark").forEach(e => C.mark.get(e).top && drawDust(C.mark.get(e), C.pos.get(e)));
sysRenderObstacles(!0, G), boxCx.restore(), drawPiston(), post.forEach(fn => fn()), G && glShow();
if (fow) {
const fp = C.pos.get(fe), fb = C.bug.get(fe) || inspected,
fr = visRangeOf(fb), fh = fovHalfOf(fb), fhr = nearVisR(fb);
boxCx.save(), boxCx.beginPath(), boxCx.rect(-9, -9, boxW() + 18, boxH() + 18);
boxCx.moveTo(fp.x + fhr * cos(fp.dir + fh), fp.y + fhr * sin(fp.dir + fh));
boxCx.arc(fp.x, fp.y, fhr, fp.dir + fh, fp.dir - fh + TAU), boxCx.arc(fp.x, fp.y, fr, fp.dir - fh, fp.dir + fh), boxCx.closePath();
boxCx.fillStyle = boxCx.shadowColor = "#000", boxCx.shadowBlur = fr / 4, boxCx.fill("evenodd"), boxCx.restore();
boxCx.strokeStyle = VIS_COL, boxCx.lineWidth = 1.5, boxCx.stroke()
}
if (inCombat && sci("dmg")) {
// the size on the display never depends on the zoom
const dpr = pxRatio();
boxCx.save(), boxCx.setTransform(dpr, 0, 0, dpr, 0, 0), boxCx.textAlign = "center", boxCx.lineJoin = "round", boxCx.strokeStyle = "rgba(12,6,2,.92)";
ecsQuery("pop").forEach(e => {
const d = C.pop.get(e), px = d.crit ? 19 : 14, x = (d.p.x + boxOX) * boxS + d.dx, y = (d.p.y - d.h + boxOY) * boxS - 20 * (1 - d.t);
boxCx.globalAlpha = clamp(d.t * .9 / .4, 0, 1), boxCx.font = `700 ${px}px system-ui,sans-serif`, boxCx.lineWidth = px / 4, boxCx.strokeText(d.txt, x, y), boxCx.fillStyle = TEAM_COL[d.team], boxCx.fillText(d.txt, x, y)
}), boxCx.restore()
}
drawCooldowns();
const [a0, a1, h0, h1] = inCombat ? teamAlive(ents) : [];
if (inCombat && scienceOn) { boxCx.save(), boxCx.fillStyle = "#fff", boxCx.font = "9px 'Courier New'", boxCx.textAlign = "center", boxCx.textBaseline = "top";
const y = boxOY > 24 ? -24 : 4; // above the box when there is room
boxCx.fillText(`${a0} (${h0}%) : ${a1} (${h1}%)`, boxLW / 2, y), boxCx.fillText(fmtT(max(0, fightMs)), boxLW / 2, y + 11), boxCx.restore() }
inCombat && dev && drawLabel(round(1e3 / frameMs) + " FPS", 24 / boxS - boxOX, 14 / boxS - boxOY, "#4f8", 11 / boxS);
const si = inCombat && shrinkIn();
si && drawLabel(`Box shrinks in ${si} s`, boxLW / 2, boxLH - 6, "#fd4", 9);
const infoEl = $("box-info");
if (inspected) { infoEl.innerHTML = inspectLine(inspected); return }
if (!inCombat) return void(infoEl.textContent = `${bugsOwned.length} bug${1!==bugsOwned.length?"s":""} \u2014 select a bug to inspect`);
infoEl.textContent = `Fight #${fightNum} \u2014 YOURS: ${a0} alive \u00b7 ${a1} alive :ENEMY \u2014 food ${foodLeft} \u00b7 fruit / stick ${tossLeft}`
}
function teamAlive(ents) {
ents = ents.filter(e => !C.combat.get(e).decoy);
const live = ents.filter(e => { const c = C.combat.get(e); return !c.dead || c.phoenixT > 0 });
const n = tm => live.filter(e => tm === C.team.get(e).team).length, h = tm => { let c = 0, m = 0; ents.forEach(e => { const cb = C.combat.get(e); tm === C.team.get(e).team && (c += max(0, cb.curHp), m += cb.maxHp) }); return round(100 * c / (m || 1)) };
return [n(0), n(1), h(0), h(1)]
}
// young: egg, larva (animated only while crawling, y.mv) (grub, caterpillar, worm), pupa / cocoon, shells and husks
const eggShape = (c, r) => (c.fillStyle = "#8d8a80", dot(c, 0, 0, r, r * .74), c.fillStyle = "#a5a298", dot(c, -r * .22, -r * .22, r * .4, r * .28)),
wob = y => y.ready && y.wait < YOUNG_SHAKE ? sin(y.t * 34) * .12 * (1 - y.wait / YOUNG_SHAKE) : 0,
zigPath = (c, z) => (c.beginPath(), pathPts(c, z.length, i => z[i])),
inLarva = (c, p, f) => (c.save(), c.translate(p.x, p.y), c.rotate(p.dir + HALF_PI), f(), c.restore());
const LARVA = [(c, y, p) => {
const [L, w] = lSize(y);
inLarva(c, p, () => {
for (let i = 6; i >= 1; i--) { const u = i / 6, r = w * (1 - .45 * u * u) * (1 + .12 * sin(y.mv * 7 - i * .9)); c.fillStyle = i % 2 ? "#eadcc0" : "#dccba9", dot(c, sin(u * PI) * w * .25, -L / 2 + u * L, r, r * .7), c.strokeStyle = "rgba(110,80,40,.35)", c.lineWidth = .4, c.stroke() }
c.fillStyle = "#7a4a22", dot(c, 0, -L / 2 - w * .1, w * .62, w * .55), c.strokeStyle = "#3a2210", c.lineWidth = .6;
for (const s of [-1, 1]) c.beginPath(), c.moveTo(s * w * .25, -L / 2 - w * .5), c.lineTo(s * w * .1, -L / 2 - w * .85), c.stroke()
})
}, (c, y, p) => {
const w = lSize(y)[1], pts = larvaPts(y, p);
for (let i = 7; i >= 0; i--) {
const [x, yy] = pts[i], r = w * (i ? 1 - .3 * i / 8 : .8) * (1 + .06 * sin(y.mv * 6 - i));
c.fillStyle = i ? `hsl(${y.bug.hue},55%,${i % 2 ? 60 : 52}%)` : `hsl(${y.bug.hue},40%,28%)`, dot(c, x, yy, r);
if (!i) continue;
const nx = i < 7 ? pts[i - 1][0] - pts[i + 1][0] : 1, ny = i < 7 ? pts[i - 1][1] - pts[i + 1][1] : 0, l = hypot(nx, ny) || 1;
c.fillStyle = "rgba(0,0,0,.45)";
for (const s of [-1, 1]) dot(c, x - ny / l * r * .6 * s, yy + nx / l * r * .6 * s, r * .16)
}
}, (c, y, p) => {
const [L, w] = lSize(y);
inLarva(c, p, () => {
for (let i = 7; i >= 0; i--) {
const u = i / 7, cy = -L / 2 + u * L, r = w * (.45 + .55 * sin(min(1, u * 1.3 + .15) * PI * .8)), x = sin(y.mv * 5 + i * .8) * w * .35 * i / 8;
c.fillStyle = i % 2 ? "#d9d2c2" : "#c9c0ad", dot(c, x, cy, r, r * .8);
i % 2 || (c.strokeStyle = "rgba(70,60,45,.5)", c.lineWidth = .5, c.beginPath(), c.ellipse(x, cy, r * .95, r * .25, 0, PI * .1, PI * .9), c.stroke())
}
c.fillStyle = "#1d1914";
for (const s of [-1, 1]) dot(c, s * w * .18, -L / 2 - w * .1, w * .13 + .3)
})
}];
// t = emerge time (0 = closed), k = pupation fade-in
function drawPupa(c, y, p, t, k = 1) {
const [rx, ry] = pupaGeo(y.bug), open = ease(t / 1.2);
c.save(), c.translate(p.x, p.y), c.rotate(p.dir + HALF_PI + (t ? 0 : wob(y)));
if (!y.pv) for (const s of [-1, 1]) {
const g = c.createLinearGradient(-rx, 0, rx, 0);
c.save(), c.translate(s * open * rx * .9, 0), c.rotate(s * open * .15), c.beginPath(), c.ellipse(0, 0, rx, ry, 0, s < 0 ? HALF_PI : -HALF_PI, s < 0 ? HALF_PI * 3 : HALF_PI), c.closePath(), c.clip();
g.addColorStop(0, "#5c3816"), g.addColorStop(.45, "#a8743a"), g.addColorStop(1, "#4e2e12"), c.fillStyle = g, c.globalAlpha *= k, c.fillRect(-rx, -ry, rx * 2, ry * 2), c.strokeStyle = "rgba(40,22,8,.6)", c.lineWidth = .5;
for (let i = 1; i < 6; i++) c.beginPath(), c.ellipse(0, -ry + i * ry / 3, rx, ry * .12, 0, 0, PI), c.stroke();
c.restore()
} else {
t && (c.beginPath(), c.rect(-rx * 2, -ry * .45, rx * 4, ry * 3), c.clip());
c.globalAlpha *= k, c.fillStyle = "#d8d2c4", dot(c, 0, 0, rx * 1.05, ry * 1.08), c.strokeStyle = "rgba(250,246,236,.85)", c.lineWidth = .35;
for (let i = 0; i < 16; i++) c.beginPath(), c.ellipse(0, (-ry + i * .618 % 1 * ry * 2) * .9, rx * 1.05, ry * .3, sin(i * 2.39) * .25, 0, PI * 1.4), c.stroke();
t && (c.strokeStyle = "#9c9484", c.lineWidth = .6, zigPath(c, zig(-rx, -ry * .45, rx, -ry * .45, 6, ry * .08)), c.stroke())
}
c.restore()
}
function drawYoung(e) {
const y = C.young.get(e), p = C.pos.get(e), c = boxCx, L = () => LARVA[y.lt](c, y, p), fade = (a, f) => (c.save(), c.globalAlpha *= a, f(), c.restore()), k = ease(y.t / 4.8);
c.save(), y.bug === inspected && (c.shadowColor = glowCol(y.bug.hue), c.shadowBlur = 14);
if ("egg" === y.st) {
c.translate(p.x, p.y), c.rotate(wob(y)), eggShape(c, y.r);
y.ready && y.wait < YOUNG_SHAKE && (c.strokeStyle = "rgba(40,36,30,.8)", c.lineWidth = .5, zigPath(c, zig(-y.r * .5, -y.r * .2, y.r * .5, y.r * .15, 5, y.r * .12)), c.stroke())
} else if ("emerge" === y.st) {
const [x, yy, d] = bugAt(y, p, y.t);
c.shadowBlur = 0, drawBugStyled(c, y.bug, x, yy, p.dir, 1, y.bug === inspected, d > 0 ? .32 * d : null), drawPupa(c, y, p, max(.01, y.t))
} else "hatch" === y.st ? fade(ease(y.t / .9), L) : "larva" === y.st ? L() : "pupating" === y.st ? (fade(1 - k, L), drawPupa(c, y, p, 0, k)) : drawPupa(c, y, p, 0);
c.restore()
}
function drawShell(e) {
const s = C.shell.get(e), p = C.pos.get(e), c = boxCx;
c.save(), c.globalAlpha = min(1, (s.life - s.t) / 3);
if ("husk" === s.k) drawPupa(c, s.o, p, 1.8);
else c.translate(p.x, p.y), c.rotate(s.rot), "egg" === s.k ? (zigPath(c, s.poly), c.closePath(), c.clip(), eggShape(c, s.r), c.fillStyle = "rgba(0,0,0,.18)", dot(c, 0, 0, s.r * .7, s.r * .5)) :
(c.fillStyle = "#9b988e", c.beginPath(), c.moveTo(0, -s.s), c.lineTo(s.s * .8, s.s * .5), c.lineTo(-s.s * .6, s.s * .4), c.closePath(), c.fill());
c.restore()
}
