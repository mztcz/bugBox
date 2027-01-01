const GAME_VERSION = "76.80";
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
// volumes 0–1: sfx = Sound, mus = Music; mv = music (0–4 = A–E); n = count of sounds started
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
// sndOut, sndK = where the next tones and hisses go and how loud; lin = straight fade-out
let sfxOut = null, sfxNoise = null, sndOut = null, sndK = 1;
function sfxEnv(o, t, a, d, p, f, lin) {
const c = sound.ctx, g = c.createGain(), t0 = c.currentTime + t;
g.gain.setValueAtTime(1e-4, t0), g.gain.linearRampToValueAtTime(p * sndK, t0 + a), g.gain[lin ? "linearRampToValueAtTime" : "exponentialRampToValueAtTime"](1e-4, t0 + a + d);
(f ? o.connect(f) : o).connect(g).connect(sndOut), o.start(t0, ...o.buffer ? [.8 * Math.random()] : []), o.stop(t0 + a + d + .05)
}
const slide = (q, v, z, t) => (q.setValueAtTime(v, sound.ctx.currentTime), z && (q.setValueAtTime(v, sound.ctx.currentTime + t[0]), q.exponentialRampToValueAtTime(z, sound.ctx.currentTime + t[0] + t[1]))),
filter = (type, f, q = 1) => { const b = sound.ctx.createBiquadFilter(); return b.type = type, b.frequency.value = f, b.Q.value = q, b },
tone = (type, f, t, a, d, p, z, cut, lin) => { const o = sound.ctx.createOscillator(); o.type = type, slide(o.frequency, f, z, [t, a + d]), sfxEnv(o, t, a, d, p, cut && filter("lowpass", cut), lin) },
hiss = (type, f, q, t, a, d, p, z) => { const s = sound.ctx.createBufferSource(), b = filter(type, f, q); s.buffer = sfxNoise, s.loop = !0, slide(b.frequency, f, z, [t, a + d]), sfxEnv(s, t, a, d, p, b) },
midi = n => 440 * 2 ** ((n - 69) / 12), rep = (n, f) => { for (let i = 0; i < n; i++) f(i) },
// one sound of a kind at most every 45 ms; .4 = about as loud as the beeps
sfx = (f, last = -1) => () => {
sound.n++;
if (!sound.sfx) return;
const c = actx();
if (c.currentTime < last + .045) return;
last = c.currentTime, sndInit(c), sndOut = sfxOut, sndK = 1, sfxOut.gain.value = .4 * sound.sfx, f()
},
sndInit = c => {
if (sfxOut) return;
sfxOut = c.createGain(), sfxOut.connect(c.createDynamicsCompressor()).connect(c.destination);
sfxNoise = c.createBuffer(1, c.sampleRate, c.sampleRate), sfxNoise.getChannelData(0).forEach((_, i, d) => d[i] = Math.random() * 2 - 1)
};
const ABIL_SND = { con: [180, .12, "triangle", .16, 110], str: [130, .1, "square", .1, 70], per: [1400, .09, "sine", .08, 1e3], arm: [520, .11, "triangle", .12, 780] }, abilSndT = {};
const SFX = {
bite: sfx(() => { const v = .85 + .35 * Math.random(); hiss("bandpass", 2300 * v, 2.4, 0, .001, .05, .75), hiss("bandpass", 900 * v, 2, .025, .001, .06, .6) }),
crit: sfx(() => (hiss("bandpass", 1500, 1.4, 0, .001, .12, 1), tone("square", 170, 0, .002, .13, .3, 60), hiss("highpass", 3600, 1, .03, .001, .07, .4))),
dig: sfx(() => rep(5, i => hiss("bandpass", 500 + 500 * Math.random(), 1.2, .09 * i, .005, .07, .42))),
block: sfx(() => (tone("triangle", 720, 0, .001, .1, .35, 520), hiss("bandpass", 3e3, 6, 0, .001, .05, .4))),
spray: sfx(() => hiss("highpass", 2600, .7, 0, .02, .5, .45)),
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
// music: one track = [s per step, f(step count, start in s from now)]; rows = peaceful / fight, columns = sound.mv; A, B = loops of beeps, C–E = tracks of Beetle Box
// loop: bpm, base Hz, lead wave, 4 chords (semitones), 8-step arpeggio (chord tone index, 3+ = octave up, -1 rest), fight beat; one step = 1/8 note
const loop = (bpm, f0, w, ch, pat, hard) => [30 / bpm, (n, t) => {
const st = 30 / bpm, cd = ch[n >> 3 & 3], k = pat[n & 7], at = sound.ctx.currentTime + t, hz = s => f0 * 2 ** (s / 12);
k >= 0 && beep(hz(cd[k % 3] + 12 * (k / 3 | 0)), st * (hard ? .5 : 1.6), w, hard ? .035 : .07, 0, at, sndOut);
hard ? (beep(hz(cd[0] - 12), st * .8, "square", .05, 0, at, sndOut), n & 1 || beep(150, .12, "sine", .35, 40, at, sndOut)) : n & 7 || beep(hz(cd[0] - 12), st * 8, "sine", .12, 0, at, sndOut)
}],
// track: bpm, loudness, 4 chords [bass, tones] (MIDI notes), f(1/16 of the bar, start, s per 1/16, chord, bar)
track = (bpm, k, ch, f) => [15 / bpm, (n, t) => (sndK = k, f(n & 15, t, 15 / bpm, ch[n >> 4 & 3], n >> 4))],
chance = p => Math.random() < p,
pluck = (n, t, p, d = .7) => (tone("triangle", midi(n), t, .004, d, p), tone("sine", midi(n + 12), t, .003, .4 * d, .35 * p)),
pad = (ns, t, d, p, w = "sawtooth", cut = 620) => ns.forEach((n, i) => tone(w, midi(n + .05 * i - .06), t, .35 * d, .77 * d, p, 0, cut, 1)),
bass = (n, t, d, p, w = "triangle") => tone(w, midi(n), t, .008, d, p, 0, 520),
kick = (t, p = .8) => tone("sine", 135, t, .002, .2, p, 42), tom = (t, f, p) => tone("sine", f, t, .002, .22, p, .55 * f),
snare = (t, p) => (hiss("bandpass", 1700, .8, t, .001, .13, p), tone("triangle", 190, t, .001, .08, .6 * p, 120)),
hat = (t, p) => hiss("highpass", 7e3, 1, t, .001, .035, p), wood = (t, f, p) => tone("sine", f, t, .001, .05, p, .8 * f);
let melN = 2;
const MUSIC = [[
loop(72, 262, "sine", [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]], [0, 1, 2, 3, 2, 1, 0, 1], 0),
loop(60, 220, "triangle", [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], [0, 2, 1, 3, 1, 2, 0, -1], 0),
track(72, 1, [[45, [57, 60, 64, 67]], [41, [57, 60, 65, 69]], [48, [55, 60, 64, 67]], [43, [55, 59, 62, 69]]], (i, t, s, c) => {
i || (pad(c[1], t, 16 * s, .022), bass(c[0], t, 12 * s, .16));
i % 2 || chance(.62) && pluck(rnd(c[1]) + 12, t, .07 + .05 * Math.random(), 1.3), 14 === i && chance(.4) && wood(t, 760, .07)
}),
track(84, 1, [[50, [62, 65, 69, 72]], [48, [60, 64, 67, 71]], [46, [58, 62, 65, 69]], [45, [57, 61, 64, 69]]], (i, t, s, c, b) => {
i % 2 || pluck(c[1][[0, 2, 1, 3, 2, 1, 3, 2][i / 2]], t, i ? .075 : .12, .9), i && 10 !== i || bass(c[0] - 12, t, 6 * s, .17);
i % 4 === 2 && wood(t, 1100, .045), b % 2 && i % 4 === 0 && chance(.6) && pluck(rnd(c[1]) + 12, t + s, .06, 1.5)
}),
track(60, .6, [[40, [59, 64, 66, 71]], [45, [57, 61, 64, 71]], [42, [57, 61, 66, 69]], [38, [57, 62, 66, 69]]], (i, t, s, c) => {
i || (pad(c[1], t, 16 * s, .05, "sine", 1500), pad([c[0]], t, 16 * s, .06, "triangle", 300));
if ([4, 7, 12].includes(i) && chance(.75)) { const n = rnd(c[1]) + 12; pluck(n, t, .1, 2.2), pluck(n, t + 3 * s, .035, 1.8) }
chance(.05) && hiss("bandpass", 4200 + 1500 * Math.random(), 14, t, .01, .12, .1)
})], [
loop(140, 220, "sawtooth", [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]], [0, 1, 2, 1, 3, 2, 1, 2], 1),
loop(156, 147, "square", [[0, 3, 7], [-4, -1, 3], [-2, 2, 5], [-5, -1, 2]], [0, 0, 2, 1, 3, 1, 2, 1], 1),
track(132, .4, [[33, [57, 60, 64]], [33, [57, 60, 64]], [29, [57, 60, 65]], [31, [55, 59, 62]]], (i, t, s, c, b) => {
i % 4 || kick(t), i % 8 === 4 && snare(t, .4), hat(t, i % 2 ? .06 : .13), i % 2 || bass(c[0] + (i % 8 === 6 ? 12 : 0), t, 1.6 * s, .34, "sawtooth");
[0, 3, 6, 10, 12].includes(i) && c[1].forEach(n => tone("square", midi(n), t, .003, .09, .03, 0, 1500));
b % 4 > 1 && i % 2 === 0 && (melN = Math.max(0, Math.min(6, melN + rnd([-1, 0, 1]))), pluck([69, 71, 72, 74, 76, 79, 81][melN], t, .09, .22))
}),
track(112, .4, [[38, [50, 57, 62]], [38, [50, 57, 62]], [39, [51, 58, 63]], [36, [48, 55, 60]]], (i, t, s, c, b) => {
[0, 3, 6, 8, 10, 13, 15].includes(i) && tom(t, i % 3 ? 105 : 78, .62), i % 8 === 4 && snare(t, .3), i % 4 === 2 && wood(t, 1400, .14);
i % 8 || (bass(c[0], t, 6 * s, .32, "sawtooth"), c[1].forEach(n => tone("sawtooth", midi(n), t, .01, 5 * s, .045, 0, 900)));
b % 2 && i % 3 === 2 && pluck(rnd([62, 63, 66, 67, 69, 70]), t, .1, .35)
}),
track(150, .4, [[40, [64, 67, 71]], [36, [64, 67, 72]], [43, [62, 67, 71]], [38, [62, 66, 69]]], (i, t, s, c, b) => {
[0, 6, 8].includes(i) && kick(t, .75), i % 8 === 4 && snare(t, .38), i % 2 || hat(t, .12);
pluck(c[1][[0, 1, 2, 1][i % 4]] + (i > 7 ? 12 : 0), t, i % 4 ? .05 : .09, .17), [0, 3, 6, 8, 11, 14].includes(i) && bass(c[0], t, 2 * s, .32, "square");
b % 4 === 3 && i > 11 && tom(t, 220 - 9 * i, .5)
})]];
// g = gain per side (0 peaceful, 1 fight), t = next step time, n = step count, side = playing side, sw = time of the last switch
const mus = { g: [], t: [0, 0], n: [0, 0], side: -1, sw: 0 };
// called every 100 ms: schedules 0.3 s ahead, 1 s cross-fade on a combat state change or volume change
// Booker keeps the music side it was opened with
function musTick() {
const c = sound.ctx;
if (!c || "running" !== c.state) return;
sndInit(c);
mus.g.length || (mus.g = [0, 1].map(() => { const g = c.createGain(); return g.gain.value = 0, g.connect(c.destination), g }));
const side = mus.side >= 0 && $("s-boo").classList.contains("active") ? mus.side : combatState ? 1 : 0, now = c.currentTime;
side !== mus.side && (mus.side = side, mus.sw = now, mus.g.forEach((g, i) => (g.gain.cancelScheduledValues(now), g.gain.setValueAtTime(g.gain.value, now), g.gain.linearRampToValueAtTime(i === side ? sound.mus : 0, now + 1))));
mus.g.forEach((g, i) => {
if (!sound.mus || i !== side && now > mus.sw + 1) return void(mus.t[i] = 0);
const [st, f] = MUSIC[i][sound.mv];
mus.t[i] < now && (mus.t[i] = now + .05), sndOut = g;
for (; mus.t[i] < now + .3; mus.t[i] += st) f(mus.n[i]++, mus.t[i] - now)
})
}
