// WebGL2 picture of beetles with live light: one texture pair per look (no limit on their number), all parts of a frame drawn as instanced quads
const beetleGL = canvas => {
const { CELL, make, paint, pose, extent, cv, tile, bodySpace, warp } = beetleArt, CW = CELL.w, CH = CELL.h, NF = 16, S = 3;
const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
if (!gl) return null;
const VS = `#version 300 es
layout(location=0) in vec2 c; layout(location=1) in vec4 m; layout(location=2) in vec4 n; layout(location=3) in vec4 r; layout(location=4) in vec4 e;
uniform vec4 V; uniform vec2 Z; out vec2 u, w; out vec4 col, ax; flat out int k; out float al;
void main(){ vec2 p = vec2(m.x*c.x + m.z*c.y + n.x, m.y*c.x + m.w*c.y + n.y); u = r.xy + r.zw * c; w = p; k = int(n.z + .5); al = n.w; col = e;
 ax = vec4(normalize(m.xy) * sign(r.z), normalize(m.zw) * sign(r.w)); vec2 s = (p - V.xy) * V.z / Z * 2.; gl_Position = vec4(s.x, -s.y, 0., 1.); }`;
// k: 0 picture, 1 shadow, 4 beetle part. col of a part = gloss, body stripe light, red hit flash, grey of a dead bug
const FS = `#version 300 es
precision highp float; in vec2 u, w; in vec4 col, ax; flat in int k; in float al; out vec4 o; uniform sampler2D A, N; uniform vec2 S;
void main(){
 vec4 a = texture(A, u); if (k == 1) { o = vec4(.04, .024, .012, 1.) * a.a * al; return; } if (k == 0) { o = a * al; return; }
 if (a.a < .004) discard;
 vec3 t = texture(N, u).rgb * 2. - 1., n = normalize(vec3(ax.xy * t.x + ax.zw * t.y, t.z));
 vec3 l = normalize(vec3(-.52, -.6, .78) + vec3((.42 - w.x / S.x) * .7, (.4 - w.y / S.y) * .7, 0.)), h = normalize(l + vec3(0., 0., 1.));
 float nl = max(dot(n, l), 0.), nh = max(dot(n, h), 0.); vec3 b = a.rgb / a.a; b *= b; float metal = col.x;
 vec2 y = ax.zw; vec3 h2 = normalize(h - vec3(y, 0.) * dot(h.xy, y) * .8), n2 = normalize(n - vec3(y, 0.) * dot(n.xy, y) * .6); float st = max(dot(n2, h2), 0.); st = col.y * (.5 * pow(st, 60.) + .3 * pow(st, 12.));
 float g = smoothstep(.0, .05, dot(b, vec3(.33)));
 vec3 c = b * (.07 + 1.05 * nl * nl * nl) + g * ((b * (.8 + 1.3 * metal) + .02) * pow(nh, 16.) + vec3(1., .97, .92) * (.55 + .45 * metal) * pow(nh, 60.) + (b * 2.1 + .2 + .16 * metal) * st);
 c = sqrt(c / (1. + .3 * c)); c = mix(c, vec3(dot(c, vec3(.35, .5, .15))) * .85, col.w); c = mix(c, vec3(1., .16, .16), col.z); o = vec4(c, 1.) * a.a * al; }`;
let U, D, buf, lost = false, n = 0, B = [];
const init = () => {
const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s), gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x }, pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)), gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)), gl.linkProgram(pr), gl.useProgram(pr);
U = Object.fromEntries(["V", "Z", "A", "N", "S"].map(k => [k, gl.getUniformLocation(pr, k)])), gl.uniform1i(U.A, 0), gl.uniform1i(U.N, 1), gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()), gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW), gl.enableVertexAttribArray(0), gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
gl.bindBuffer(gl.ARRAY_BUFFER, buf = gl.createBuffer()), grow(2048);
for (let i = 1; i < 5; i++) gl.enableVertexAttribArray(i), gl.vertexAttribDivisor(i, 1);
gl.enable(gl.BLEND), gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
};
const grow = q => { const d = new Float32Array(q * NF); D && d.set(D), D = d, gl.bufferData(gl.ARRAY_BUFFER, D.byteLength, gl.DYNAMIC_DRAW) };
canvas.addEventListener("webglcontextlost", e => { e.preventDefault(), lost = true });
init();
const tex = (src, unit = 0) => {
const x = gl.createTexture();
gl.activeTexture(gl.TEXTURE0 + unit), gl.bindTexture(gl.TEXTURE_2D, x), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src), gl.generateMipmap(gl.TEXTURE_2D);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE), gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
return x
};
// height of the parts from their outlines → normals, half resolution, in small steps; the belly has the outline of the body, so it takes its height
let skin = null;
const REG = [[...CELL.body, "body"], [...CELL.belly, "belly"], [...CELL.jaw, ""], [...CELL.ant, ""], [...CELL.leg, ""], ...[0, 1, 2].flatMap(i => [[...CELL.thigh(i), ""], [...CELL.shin(i), ""]])];
function* region(src, w, d, A, [X, Y, RW, RH, kind]) {
const rw = RW >> 1, rh = RH >> 1, qw = Math.ceil(rw / 2) + 2, qh = Math.ceil(rh / 2) + 2, x0 = X >> 1, y0 = Y >> 1, base = new Uint8Array(qw * qh);
let any = 0;
for (let y = 0; y < qh - 2; y++) for (let x = 0; x < qw - 2; x++) x * 2 < rw && y * 2 < rh && src[((y0 + y * 2) * w + x0 + x * 2) * 4 + 3] > 110 && (any = base[(y + 1) * qw + x + 1] = 1);
if (!any) return;
const H = "belly" === kind ? A.H : inflate(base, qw, qh), used = new Uint8Array(qw * qh);
if ("body" === kind) for (const [j, mask] of A.m.masks.entries()) {
yield;
const mg = cv(qw, qh).getContext("2d", { willReadFrequently: true }), mk = new Uint8Array(qw * qh);
mg.translate(1, 1), mg.scale(.25, .25), bodySpace(mg, A, [0, 0]), warp(mg, A, mask, 1);
const md = mg.getImageData(0, 0, qw, qh).data;
let all = 0, on = 0;
for (let i = 0; i < mk.length; i++) md[i * 4 + 3] > 127 && base[i] && (mk[i] = 1, all++, on += used[i]);
// a plate on a wider rim only swells, a separate part starts from its own edge
const v = inflate(mk, qw, qh), inside = on > all * .85;
for (let i = 0; i < mk.length; i++) mk[i] && (H[i] = inside ? H[i] + v[i] * .35 : v[i] + (j ? 1.2 : .5), used[i] = 1)
}
"body" === kind && (A.H = H), yield;
const hh = new Float32Array(rw * rh);
for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) {
const fx = x / 2 + .75, fy = y / 2 + .75, ix = fx | 0, iy = fy | 0, tx = fx - ix, ty = fy - iy, i = iy * qw + ix, j = ((y0 + y) * w + x0 + x) * 4;
hh[y * rw + x] = ((H[i] * (1 - tx) + H[i + 1] * tx) * (1 - ty) + (H[i + qw] * (1 - tx) + H[i + qw + 1] * tx) * ty) * 2.5 + (src[j] + src[j + 1] + src[j + 2]) / 765 * 1.1 + ("body" === kind ? (skin[((y * 1.7 & 127) * 128 + (x * 1.7 & 127)) * 4] - 128) / 400 : 0)
}
yield;
for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) {
const i = y * rw + x, a = (hh[i - (x > 0)] - hh[i + (x < rw - 1)]) * .5, b = (hh[y ? i - rw : i] - hh[y < rh - 1 ? i + rw : i]) * .5, m = 127.5 / Math.hypot(a, b, 1), j = ((y0 + y) * w + x0 + x) * 4;
d[j] = a * m + 127.5, d[j + 1] = b * m + 127.5, d[j + 2] = m + 127.5
}
}
// a look in small steps (each call of next() is one); the last one returns the finished bug
function* prepare(b) {
const A = make(b, true);
yield;
const c = cv(CW, CH), g = c.getContext("2d");
paint(g, A, true);
yield;
const w = CW / 2, h = CH / 2, N = cv(w, h), q = N.getContext("2d", { willReadFrequently: true });
q.drawImage(c, 0, 0, w, h);
const src = q.getImageData(0, 0, w, h).data, out = q.createImageData(w, h), d = out.data;
skin ||= tile("skin").getContext("2d").getImageData(0, 0, 128, 128).data;
for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = 128, d[i + 2] = d[i + 3] = 255;
yield;
for (const r of REG) yield* region(src, w, d, A, r);
yield;
q.putImageData(out, 0, 0);
const [bx, by, bw, bh] = CELL.body, clean = cv(bw, bh), J = A.m.jaw;
clean.getContext("2d").drawImage(c, bx, by, bw, bh, 0, 0, bw, bh);
const tA = tex(c);
yield;
A.H = null;
const P = { A, tA, tN: tex(N, 1), clean, crack: 0, x: extent(A) };
A.m = { half: A.m.half, ey: A.m.ey, bot: A.m.bot, jaw: { tx: J.tx, ty: J.ty, r: J.r } };
return P
}
function setCrack(P, lv) {
P.crack = lv;
const c = cv(P.clean.width, P.clean.height), z = c.getContext("2d"), { A } = P;
z.drawImage(P.clean, 0, 0);
if (lv) bodySpace(z, A, [0, 0]), z.globalCompositeOperation = "source-atop", z.translate(0, A.mid - 12 / A.N), z.scale(1 / A.N, 1 / A.N), beetleArt.cracks(z, null, lv, A.m.half * A.v.arm * A.N * .85, beetleArt.rng(8));
gl.activeTexture(gl.TEXTURE0), gl.bindTexture(gl.TEXTURE_2D, P.tA), gl.texSubImage2D(gl.TEXTURE_2D, 0, CELL.body[0], CELL.body[1], gl.RGBA, gl.UNSIGNED_BYTE, c), gl.generateMipmap(gl.TEXTURE_2D)
}
const FULL = [0, 0, 1, 1], NO = [0, 0, 0, 0];
function put(t, N, a, b, c, d, x, y, k, al, uv = FULL, col = NO) {
(n + 1) * NF > D.length && grow(D.length / NF * 2);
const l = B[B.length - 1];
l && l.t === t ? l.n++ : B.push({ t, N, s: n, n: 1 }), D.set([a, b, c, d, x, y, k, al, ...uv, ...col], n++ * NF)
}
return {
gl, tex, clear: () => { n = 0, B = [] }, prepare,
get lost() { return lost },
free: P => { gl.deleteTexture(P.tA), gl.deleteTexture(P.tN) },
picture: (t, x, y, w, h, al = 1, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot); put(t, null, w * c, w * s, -h * s, h * c, x - (w * c - h * s) / 2, y - (w * s + h * c) / 2, 0, al) },
// o: x, y, a (heading 0 = up), s px per unit, lift 0–1, up = shift forward, fx = width (1 → 0 → 1 while it rolls over), al, crack, hit 0–1, grey 0–1 + pose fields
bug(P, o) {
const { A } = P, lift = o.lift || 0, up = o.up || 0, fx = o.fx ?? 1, al = o.al ?? 1, ca = Math.cos(o.a) * o.s, sa = Math.sin(o.a) * o.s, mt = .25 + .75 * A.gloss, ex = [o.hit || 0, o.grey || 0], plain = [mt, 0, ...ex], body = [mt, 1, ...ex];
(o.crack || 0) !== P.crack && setCrack(P, o.crack || 0);
const quad = (kd, q, dx, dy) => (r, x, y, ax, ay, bx, by, kind, [f, fa, fb] = [1, 0, 0]) => { y -= up, x *= fx, ax *= fx, bx *= fx, put(P.tA, P.tN, ca * ax - sa * ay + dx * fa, sa * ax + ca * ay + dy * fa, ca * bx - sa * by + dx * fb, sa * bx + ca * by + dy * fb, o.x + ca * x - sa * y + dx * f, o.y + sa * x + ca * y + dy * f, kd, q, [r[0] / CW, r[1] / CH, r[2] / CW, r[3] / CH], 1 === kd ? NO : "body" === kind ? body : plain) }, e = o.s * (1 + lift * 5);
o.shadow === 0 || pose(A, o, quad(1, .4 * (1 - lift * .4) * al, 8 * e, 10 * e)), o.only || pose(A, o, quad(4, al, 0, 0))
},
// v: w, h (css px), dpr, x, y (world point in the middle), z (css px per world unit), W, H (lit world), box = nothing is drawn outside 0, 0 … W, H
draw(v) {
const w = Math.round(v.w * v.dpr), h = Math.round(v.h * v.dpr);
(canvas.width !== w || canvas.height !== h) && (canvas.width = w, canvas.height = h);
gl.disable(gl.SCISSOR_TEST), gl.viewport(0, 0, w, h), gl.clearColor(.039, .039, .071, 1), gl.clear(gl.COLOR_BUFFER_BIT);
if (v.box) { const k = v.z * v.dpr, a = Math.round(w / 2 - v.x * k), b = Math.round(h / 2 + (v.y - v.H) * k); gl.enable(gl.SCISSOR_TEST), gl.scissor(a, b, Math.round(v.W * k), Math.round(v.H * k)) }
 gl.uniform4f(U.V, v.x, v.y, v.z, 0), gl.uniform2f(U.Z, v.w, v.h), gl.uniform2f(U.S, v.W, v.H);
gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n * NF);
for (const b of B) {
gl.activeTexture(gl.TEXTURE0), gl.bindTexture(gl.TEXTURE_2D, b.t), b.N && (gl.activeTexture(gl.TEXTURE1), gl.bindTexture(gl.TEXTURE_2D, b.N));
for (let i = 1; i < 5; i++) gl.vertexAttribPointer(i, 4, gl.FLOAT, false, NF * 4, b.s * NF * 4 + (i - 1) * 16);
gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, b.n)
}
n = 0, B = []
}
}
};
// rounded height from a mask (soap film over the outline)
function inflate(mask, w, h, it = 110) {
const u = new Float32Array(w * h), v = new Float32Array(w * h);
for (; it--;) for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) mask[i] && (u[i] += 1.88 * ((u[i - 1] + u[i + 1] + u[i - w] + u[i + w] + 1) / 4 - u[i]));
for (let i = 0; i < u.length; i++) u[i] = u[i] > 0 ? Math.sqrt(u[i]) : 0;
for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; v[i] = (u[i] * 4 + (u[i - 1] + u[i + 1] + u[i - w] + u[i + w]) * 2 + u[i - w - 1] + u[i - w + 1] + u[i + w - 1] + u[i + w + 1]) / 16 }
return v
}
