const GAME_VERSION = "76.78";
const {PI,max,min,hypot,sin,cos,atan2,round,abs,sign,pow,floor,ceil}=Math;
// random = the game's only random source; rng can be swapped for a seeded one (seedRng, mulberry32), e.g. by the Lab Sim and Tree tabs
let rng = Math.random;
const random = () => rng(), seedRng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const TAU=2*PI, HALF_PI=PI/2, DEG=PI/180;
// smoothstep 0–1
const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
// screen pixels per CSS px; raf2 = fn after 2 frames (the layout is done by then)
const pxRatio = () => devicePixelRatio || 1, raf2 = fn => requestAnimationFrame(() => requestAnimationFrame(fn));
// distance and midpoint of two fingers [x, y]
const twoFinger = (a, b) => [hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// filled circle, with ry a filled ellipse
const dot = (g, x, y, rx, ry, rot = 0) => (g.beginPath(), ry ? g.ellipse(x, y, rx, ry, rot, 0, 7) : g.arc(x, y, rx, 0, 7), g.fill());
const $ = id => document.getElementById(id);
function pathPts(g, n, fn) { for (let i = 0; i < n; i++) { const [x, y] = fn(i); i ? g.lineTo(x, y) : g.moveTo(x, y) } }
const SK = ["con", "str", "arm", "agi", "per"];
// volumes 0–1: sfx = Sound, mus = Music; mv = music variant (0 A, 1 B); n = count of sounds started
const sound = { sfx: .8, mus: .4, mv: 0, ctx: null, n: 0 };
function actx() { return sound.ctx || (sound.ctx = new(window.AudioContext || window.webkitAudioContext)) }
// one tone; with dest (music gain node) it ignores the Sound volume, at = start time
function beep(freq, dur, type, vol, slide, at, dest) {
if (!dest && (sound.n++, !sound.sfx)) return;
const c = actx(), t = at || c.currentTime, o = c.createOscillator(), g = c.createGain();
o.type = type || "square", o.frequency.setValueAtTime(freq, t);
slide && o.frequency.exponentialRampToValueAtTime(max(20, slide), t + dur);
g.gain.setValueAtTime((vol || .15) * (dest ? 1 : sound.sfx), t), g.gain.exponentialRampToValueAtTime(.001, t + dur);
o.connect(g), g.connect(dest || c.destination), o.start(t), o.stop(t + dur)
}
// sounds of the sister game Beetle Box: filtered noise and sliding tones, t = start in s, a + d = rise and fall in s, p = loudness
let sfxOut = null, sfxNoise = null;
function sfxEnv(o, t, a, d, p, f) {
const c = sound.ctx, g = c.createGain(), t0 = c.currentTime + t;
g.gain.setValueAtTime(1e-4, t0), g.gain.linearRampToValueAtTime(p, t0 + a), g.gain.exponentialRampToValueAtTime(1e-4, t0 + a + d);
(f ? o.connect(f) : o).connect(g).connect(sfxOut), o.start(t0, ...o.buffer ? [.8 * Math.random()] : []), o.stop(t0 + a + d + .05)
}
const slide = (q, v, z, t) => (q.setValueAtTime(v, sound.ctx.currentTime), z && (q.setValueAtTime(v, sound.ctx.currentTime + t[0]), q.exponentialRampToValueAtTime(z, sound.ctx.currentTime + t[0] + t[1]))),
filter = (type, f, q = 1) => { const b = sound.ctx.createBiquadFilter(); return b.type = type, b.frequency.value = f, b.Q.value = q, b },
tone = (type, f, t, a, d, p, z, cut) => { const o = sound.ctx.createOscillator(); o.type = type, slide(o.frequency, f, z, [t, a + d]), sfxEnv(o, t, a, d, p, cut && filter("lowpass", cut)) },
hiss = (type, f, q, t, a, d, p, z) => { const s = sound.ctx.createBufferSource(), b = filter(type, f, q); s.buffer = sfxNoise, s.loop = !0, slide(b.frequency, f, z, [t, a + d]), sfxEnv(s, t, a, d, p, b) },
midi = n => 440 * 2 ** ((n - 69) / 12), rep = (n, f) => { for (let i = 0; i < n; i++) f(i) },
// one sound of a kind at most every 45 ms; .4 = about as loud as the beeps
sfx = (f, last = -1) => () => {
sound.n++;
if (!sound.sfx) return;
const c = actx();
if (c.currentTime < last + .045) return;
last = c.currentTime;
if (!sfxOut) {
sfxOut = c.createGain(), sfxOut.connect(c.createDynamicsCompressor()).connect(c.destination);
sfxNoise = c.createBuffer(1, c.sampleRate, c.sampleRate), sfxNoise.getChannelData(0).forEach((_, i, d) => d[i] = Math.random() * 2 - 1)
}
sfxOut.gain.value = .4 * sound.sfx, f()
};
const ABIL_SND = { con: [180, .12, "triangle", .16, 110], str: [130, .1, "square", .1, 70], per: [1400, .09, "sine", .08, 1e3], arm: [520, .11, "triangle", .12, 780] }, abilSndT = {};
const SFX = {
bite: sfx(() => { const v = .85 + .35 * Math.random(); hiss("bandpass", 2300 * v, 2.4, 0, .001, .05, .75), hiss("bandpass", 900 * v, 2, .025, .001, .06, .6) }),
crit: sfx(() => (hiss("bandpass", 1500, 1.4, 0, .001, .12, 1), tone("square", 170, 0, .002, .13, .3, 60), hiss("highpass", 3600, 1, .03, .001, .07, .4))),
dig: sfx(() => rep(5, i => hiss("bandpass", 500 + 500 * Math.random(), 1.2, .09 * i, .005, .07, .42))),
die: sfx(() => (hiss("lowpass", 1400, 1, 0, .002, .4, .8, 160), tone("sawtooth", 210, 0, .004, .4, .16, 50, 800))),
land: sfx(() => (tone("sine", 125, 0, .002, .13, .6, 50), hiss("lowpass", 900, 1, 0, .001, .08, .4))),
jump: sfx(() => hiss("bandpass", 500, 1.5, 0, .03, .16, .4, 1800)),
feed: sfx(() => hiss("bandpass", 1100, 3, 0, .002, .05, .5)),
hatch: sfx(() => (rep(4, i => hiss("bandpass", 2600, 4, .08 * i, .001, .03, .6)), [67, 71, 74, 79].forEach((n, i) => tone("triangle", midi(n), .35 + .09 * i, .005, .5, .18)))),
sell: sfx(() => (tone("triangle", 1320, 0, .002, .12, .25), tone("triangle", 1980, .07, .002, .22, .25))),
win: sfx(() => [60, 64, 67, 72].forEach((n, i) => tone("triangle", midi(n), .11 * i, .005, .6, .25))),
lose: sfx(() => [60, 56, 53, 48].forEach((n, i) => tone("triangle", midi(n), .17 * i, .005, .7, .22))),
piston: sfx(() => (hiss("lowpass", 420, 2, 0, .4, 3.2, .55, 260), rep(13, i => (tone("square", 92, .2 + .28 * i, .002, .05, .13, 70, 700), hiss("bandpass", 2400, 8, .2 + .28 * i, .001, .03, .3))))),
knock: sfx(() => rep(3, i => (tone("sine", 185, .13 * i, .001, .12, 1, 90), hiss("bandpass", 620, 3, .13 * i, .001, .06, .9)))),
tap: sfx(() => hiss("bandpass", 1900, 3, 0, .001, .035, .35)),
buy() { beep(990, .06, "square", .07); setTimeout(() => beep(1320, .12, "square", .07), 70) },
mate() { beep(600, .2, "sine", .1, 760); setTimeout(() => beep(700, .25, "sine", .1, 900), 180) },
lock() { beep(110, .12, "square", .1) },
// active ability of one stat (AGI = jump); one sound per stat per 0.3 s
abil(s) { const t = performance.now(); t - (abilSndT[s] || 0) > 300 && (abilSndT[s] = t, ABIL_SND[s] ? beep(...ABIL_SND[s]) : SFX.jump()) }
};
// music loops [bpm, base Hz, lead wave, 4 chords (semitones), 8-step arpeggio (chord tone index, 3+ = octave up, -1 rest), fight beat]:
// peaceful A, peaceful B, fight A, fight B; one step = 1/8 note
const MUSIC = [
[72, 262, "sine", [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]], [0, 1, 2, 3, 2, 1, 0, 1], 0],
[60, 220, "triangle", [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], [0, 2, 1, 3, 1, 2, 0, -1], 0],
[140, 220, "sawtooth", [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]], [0, 1, 2, 1, 3, 2, 1, 2], 1],
[156, 147, "square", [[0, 3, 7], [-4, -1, 3], [-2, 2, 5], [-5, -1, 2]], [0, 0, 2, 1, 3, 1, 2, 1], 1]
];
// g = gain per side (0 peaceful, 1 fight), t = next step time, n = step count, side = playing side, sw = time of the last switch
const mus = { g: [], t: [0, 0], n: [0, 0], side: -1, sw: 0 };
// called every 100 ms: schedules 0.3 s ahead, 1 s cross-fade on a combat state change or volume change
// Booker keeps the music side it was opened with
function musTick() {
const c = sound.ctx;
if (!c || "running" !== c.state) return;
mus.g.length || (mus.g = [0, 1].map(() => { const g = c.createGain(); return g.gain.value = 0, g.connect(c.destination), g }));
const side = mus.side >= 0 && $("s-boo").classList.contains("active") ? mus.side : combatState ? 1 : 0, now = c.currentTime;
side !== mus.side && (mus.side = side, mus.sw = now, mus.g.forEach((g, i) => (g.gain.cancelScheduledValues(now), g.gain.setValueAtTime(g.gain.value, now), g.gain.linearRampToValueAtTime(i === side ? sound.mus : 0, now + 1))));
mus.g.forEach((g, i) => {
if (!sound.mus || i !== side && now > mus.sw + 1) return void(mus.t[i] = 0);
const [bpm, f0, w, ch, pat, hard] = MUSIC[2 * i + sound.mv], st = 30 / bpm, hz = s => f0 * 2 ** (s / 12);
mus.t[i] < now && (mus.t[i] = now + .05);
for (; mus.t[i] < now + .3; mus.t[i] += st) {
const n = mus.n[i]++ % 32, cd = ch[n >> 3], k = pat[n & 7], at = mus.t[i];
k >= 0 && beep(hz(cd[k % 3] + 12 * (k / 3 | 0)), st * (hard ? .5 : 1.6), w, hard ? .035 : .07, 0, at, g);
hard ? (beep(hz(cd[0] - 12), st * .8, "square", .05, 0, at, g), n & 1 || beep(150, .12, "sine", .35, 40, at, g)) : n & 7 || beep(hz(cd[0] - 12), st * 8, "sine", .12, 0, at, g)
}
})
}
