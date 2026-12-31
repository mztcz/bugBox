// WebGL picture of a fight (Species graphics) on #box-gl under the box canvas: arena, obstacles, bugs; loading screen; finished looks are kept for the next fight. Without WebGL the box canvas draws all
const glCv = $("box-gl"), GL_KEEP = 48, glLooks = new Map, glPics = new Map;
let GL = null, glOn = 0, glWait = 0, glJob = 0; // GL !1 = not available; glOn = the fight is ready; glWait = loading, the simulation stands; glJob = running preparation
const glGet = () => { try { GL ??= beetleGL(glCv) || !1 } catch (e) { GL = !1 } return GL && !GL.lost },
fightGL = () => glOn && combatState && 4 === bugTheme && !GL.lost && GL;
glCv.addEventListener("webglcontextrestored", () => (GL = null, glBg = {}, glLooks.clear(), glPics.clear(), combatState && glLoad()));
const glPic = (key, make) => glPics.get(key) || (glPics.set(key, GL.tex(make())), glPics.get(key)),
// small picture drawn in a circle of radius 1
glDot = (key, draw) => glPic(key, () => { const c = beetleArt.cv(64, 64), g = c.getContext("2d"); g.translate(32, 32), g.scale(32, 32), draw(g); return c }),
glObst = o => glPic("ob" + [o.kind, o.v], () => obstPic(o.kind, o.v));
// arena texture of the whole box, baked again when the box gets another size
let glBg = {};
function glArena() {
if (!bgOn) return glDot("plain", g => (g.fillStyle = "#120f0a", g.fillRect(-1, -1, 2, 2)));
if (bgBake() && glBg.key !== bgKey) glBg.t && GL.gl.deleteTexture(glBg.t), glBg = { key: bgKey, t: GL.tex(bgCv) };
return glBg.t
}
// looks of bugs: [key, look]; bugs that look the same (Mirror Shard, decoys) get one each, because each has its own cracks
const glNeed = bugs => { const n = {}; return bugs.map(b => { const L = kindLook(ensureMorph(b)), k = lookKey(L); return [k + "#" + (n[k] = (n[k] || 0) + 1), L] }) };
// prepares looks one after another, about `slice` ms of work per frame; !1 = another preparation has started
async function glPrepare(need, slice, each = () => 0) {
const me = ++glJob;
let end = performance.now() + slice;
for (const [key, L] of need) {
const old = glLooks.get(key), it = old ? null : GL.prepare(L);
for (let q = { done: old, value: old }; ;) {
if (q.done) { glLooks.delete(key), glLooks.set(key, q.value); break }
q = it.next();
if (performance.now() < end) continue;
await new Promise(requestAnimationFrame), end = performance.now() + slice;
if (me !== glJob) return q.done && GL.free(q.value), !1
}
each()
}
const used = new Set(need.map(n => n[0]));
for (const [k, P] of glLooks) glLooks.size > GL_KEEP && !used.has(k) && (GL.free(P), glLooks.delete(k));
return !0
}
// picked bugs get ready while the player still chooses in the Booker
const glAhead = team => 4 === bugTheme && team.length && !glWait && glGet() && glPrepare(glNeed(team), 8);
// loading screen before the drop-in: the share of finished parts; 100 % after the first frame is drawn
async function glLoad() {
glOn = 0, $("load").style.display = "none";
if (4 !== bugTheme) return;
if (!glGet()) return void toast("WebGL is not available: simple bug pictures");
const ents = ecsQuery("bug", "combat"), obs = eachObstacle(o => o), all = ents.length + obs.length / 4 + 2;
let done = 0, n = 0;
const show = d => (done += d, $("load-pct").textContent = `LOADING ${floor(100 * done / all)} %`, $("load-bar").style.width = 100 * done / all + "%", $("load-n").textContent = `Beetles ${n} / ${ents.length}`), rest = () => new Promise(raf2);
glWait = 1, $("load").style.display = "flex", show(0), await rest();
try {
bgWait = 0, glArena(), show(1), await rest();
for (const o of obs) glObst(o), capOf(o.kind, o.v), show(1 / 4), await rest();
for (let i = 0, t = performance.now(); i < ents.length; i++) kindMake(ensureMorph(C.bug.get(ents[i]))), performance.now() - t > 25 && (await rest(), t = performance.now());
const need = glNeed(ents.map(e => C.bug.get(e)));
if (await glPrepare(need, 25, () => (n++, show(1)))) ents.forEach((e, i) => C.combat.get(e).look = glLooks.get(need[i][0])), glOn = 1, drawFrame(), GL.gl.finish(), show(1), await rest()
} catch (e) { glOn = 0, console.error(e), toast("Beetle pictures failed: simple bug pictures") }
glWait = 0, $("load").style.display = "none"
}
// look of a bug designed during the fight, at once
const glNow = m => { for (const it = GL.prepare(kindLook(m)); ;) { const q = it.next(); if (q.done) return q.value } },
// one fight bug; o = pose, k = its size (1 = normal)
glBug = (cb, m, x, y, dir, o, k = 1) => GL.bug(cb.look, { up: KIND_UP, ...o, x, y, a: dir + HALF_PI, s: kindK(m) * k }),
glGlow = (p, r, col) => GL.picture(glDot("glow" + col, g => { const c = g.createRadialGradient(0, 0, 0, 0, 0, 1); c.addColorStop(.3, col), c.addColorStop(1, "transparent"), g.fillStyle = c, g.fillRect(-1, -1, 2, 2) }), p.x, p.y, 2 * r, 2 * r, .55),
// shows the frame: the view of the box canvas, cut at the box edge
glShow = () => { const dpr = pxRatio(); GL.draw({ w: boxCv.width / dpr, h: boxCv.height / dpr, dpr, x: camX, y: camY, z: boxS, W: boxW(), H: boxH(), box: 1 }) };
