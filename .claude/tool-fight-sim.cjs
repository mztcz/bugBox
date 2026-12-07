// BUGBOX fight simulator: Node, no browser, no drawing. Loads the game files from index.html into one VM context
// (DOM, canvas and audio stubbed) and runs the game's own tick() with the fixed step COMBAT_STEP_MS. No game rules are copied here.
// Usage: node .claude/tool-fight-sim.cjs a [n] [ids|all] [tiers]   optional: only these ability ids (comma list) and tiers (comma list, default 1,2,5)
//        node .claude/tool-fight-sim.cjs a [n]   each ability: bug with it vs the same bug without, 1v1 + 3v3, T1 T2 T5 (T0 bugs cannot roll
//                                                abilities: stats max 3, abilities need the stat 5+; the base bug has the ability's stat 5+) (default n 250)
//        node .claude/tool-fight-sim.cjs b [n]   each stat: +3 in one stat, -3 spread over the others (less when they are all 1, T0 sum 7-9), vs even split of the same sum, 1v1 + 3v3 (default n 250)
//        node .claude/tool-fight-sim.cjs c [n]   BOSS T0-T5 vs 1 bug of that tier (random genStats / max tier sum / max tier sum with CON and STR
//                                                at the tier limit); RB T0-T5 vs 1-10 bugs of that tier; WB T0-T5: one WB keeps its HP loss (the game's
//                                                wbKeep) over fights of a fresh team of 3/5/10 bugs until it dies: median fights to kill (max 10) (default n 200, WB n/10)
//        node .claude/tool-fight-sim.cjs custom '{"a":[{"con":5,"str":5,"arm":5,"agi":5,"int":5,"per":5,"abilities":["dash"]}],"b":[...],"mode":1,"tier":3,"n":500}'
//        a/b team entries without stats get genStats(tier); "b" omitted = the game's buildEnemies (bosses for boss modes)
// Balance sets (fight rules V1 = the game now, V2 = proposal, RULES in state.js; flags in any order):
//        node .claude/tool-fight-sim.cjs --rules V1|V2|both --set mA|mB|arch|sum|mix|all [--size 1v1,2v2,3v3,6v6] [--tier T1,..,T5] [--n 300] [--seed s] [--mix "Tank,Brute/Scout,Fencer"]
//        mA: base bug vs the same bug +1/+3/+5/+10 in one stat (max 20); mB: +5 in one stat, -1 in each other (same sum); sum: team with 10 % less
//        stat sum (taken evenly) vs full sum; arch: archetype teams each vs each (pair once, mirror = 100 - x); mix: one lineup pair from --mix.
//        Base bug = even split of the full tier sum (10T+9, T5 60), each stat max the tier limit; all bugs of team A are changed; no abilities.
//        Archetypes: .claude/tool-fight-sim-archetypes.json, name: % of the stat sum in the order CON STR ARM AGI INT PER (0 % = stat 1).
//        Per cell: % wins of A, median fight length from the first bite, draws, % bites dodged, % bites with a crit; goals in GOALS: ANO / NE.
//        --rules both runs the same cells for V1 and V2 and prints V1 -> V2. --seed makes a run repeatable (seeded Math.random per chunk).
// Output: % wins of team A, % draws (no end within CAP_MS game time), median fight length, median HP % left in the winning team.
// Glass taps: STALL_MS game time with no HP change = the game's triple-tap panic (panicAll), as a player does. After a panic the bugs get
// PANIC_WAIT_MS to stop fleeing, walk, see an enemy and bite (measured: next bite after a panic in 1v1 median 12-27 s, 90 % within 58-84 s);
// only then the next panic, max PANIC_MAX per fight, still no bite after the last wait = draw.
// Finished chunks are kept in <tmp>/bugbox-fight-sim-<set>-<n>.jsonl: after a restart the same command continues (the file name holds the game version).
// Base bugs (sets a, b): random genStats of the tier per fight, both sides copies. Tested side swaps team 0/1 every 2nd fight.
// Fight box: tierMax = fight tier (box size of the first time that tier is open). Fights run on all CPU cores (worker_threads).
const fs = require("fs"), path = require("path"), vm = require("vm"), os = require("os");
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
const root = path.resolve(__dirname, "..");
const CAP_MS = 600e3, STALL_MS = 30e3, PANIC_WAIT_MS = 90e3, PANIC_MAX = 5, WB_FIGHTS = 10;

// any DOM / canvas / audio object: every property and call returns the stub itself; numbers read as 0
function stubs() {
  const num = { width: 360, height: 480, clientWidth: 360, clientHeight: 480, innerWidth: 360, innerHeight: 800, devicePixelRatio: 1, length: 0 };
  const fn = function () {}, p = new Proxy(fn, {
    get: (t, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : k in num ? num[k]
      : k === "getBoundingClientRect" ? () => ({ ...num, left: 0, top: 0, x: 0, y: 0 }) : k === "measureText" ? () => ({ width: 0 })
      : k === "classList" ? { add() {}, remove() {}, toggle() {}, contains: () => false } : k === "dataset" || k === "style" ? {} : p,
    set: () => true, apply: () => p, construct: () => p, has: () => true
  });
  return p;
}
// seeded random (mulberry32), reseeded per chunk with --seed; else Math.random
let gen = Math.random;
const seeded = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
function load() {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="([^"]+\.js)"><\/script>/g)].map(m => m[1]);
  const p = stubs(), store = new Map();
  const ctx = {
    document: p, navigator: p, location: p, Image: p, AudioContext: p, webkitAudioContext: p, performance: { now: () => 0 },
    requestAnimationFrame: () => 0, cancelAnimationFrame() {}, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    addEventListener() {}, removeEventListener() {}, getComputedStyle: () => p, matchMedia: () => p, alert() {}, confirm: () => false,
    innerWidth: 360, innerHeight: 800, devicePixelRatio: 1, console, Math: Object.assign(Object.create(null), Object.fromEntries(Object.getOwnPropertyNames(Math).map(k => [k, Math[k]])), { random: () => gen() }), JSON, Date, Object, Array, Map, Set, Promise
  };
  ctx.window = ctx, ctx.globalThis = ctx, ctx.self = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
  // sim setup inside the game scope: real game functions, custom teams through buildEnemies / fightTeam
  vm.runInContext(`
    const simGame = buildEnemies;
    var simFoes = null; buildEnemies = T => simFoes ? simFoes : simGame(T);
    Object.keys(SFX).forEach(k => SFX[k] = () => 0);
    // bite counters of the running fight: attempts, dodges, crits, game time of the first bite
    var simC = {};
    const simBD = biteDodged, simCR = critRoll;
    biteDodged = function (...a) { simC.bites++, simC.first < 0 && (simC.first = fightMs); const r = simBD(...a); return r && simC.dodge++, r };
    critRoll = b => { const r = simCR(b); return r && simC.crit++, r };
    function simBug(o, T) { const s = o.con == null ? genStats(T) : o; return makeBug({ ...Object.fromEntries(SK.map(k => [k, s[k]])), abilities: o.abilities || s.abilities || [] }) }
    const simHp = () => ecsQuery("combat").reduce((s, e) => s + C.combat.get(e).curHp, 0);
    function simFight(A, B, mode, T, cap, keepBoss) {
      dev = 1, money = 1e9, tierMax = T, tutStep = -1, fightMode = mode, B || keepBoss || (bosses = {});
      bugsOwned = A.map(o => simBug(o, T)), fightTeam = bugsOwned.slice(), simFoes = B ? B.map(o => simBug(o, T)) : null;
      simC = { bites: 0, dodge: 0, crit: 0, first: -1 }, startFight(null, T);
      for (let h = -1, still = 0, pn = 0, wait = ${STALL_MS}; !fightDone && fightMs < cap;) {
        tick(COMBAT_STEP_MS, 1), fightMs >= 0 && checkFightEnd();
        if (fightMs < 0) continue;
        const now = simHp();
        if (now !== h) { h = now, still = 0; continue }
        if ((still += COMBAT_STEP_MS) < wait) continue;
        if (pn++ >= ${PANIC_MAX}) break;
        panicAll(), still = 0, wait = ${PANIC_WAIT_MS}
      }
      const f = bugsInBoxView(), hp = t => { const g = f.filter(x => x.team === t); return g.reduce((s, x) => s + max(0, x.curHp), 0) / g.reduce((s, x) => s + x.maxHp, 0) },
        [a0, a1] = teamAlive(ecsQuery("team", "combat")), w = !fightDone ? -1 : a0 ? 0 : a1 ? 1 : -1;
      const r = { w, ms: fightMs, hp: w < 0 ? 0 : hp(w), ...simC };
      "wb" === mode && wbKeep(), endFight(), simFoes = null;
      return r
    }`, ctx);
  return ctx;
}

// one cell = n fights; tested side (A) is team 0 in even fights, team 1 in odd ones
function cell(ctx, c) {
  const res = [];
  for (let i = 0; i < c.n; i++) {
    const [A, B] = c.make ? c.make(ctx) : [c.a, c.b], sw = c.swap !== false && i % 2;
    const r = ctx.simFight(sw ? B : A, sw ? A : B, c.mode, c.tier, CAP_MS);
    res.push({ win: r.w < 0 ? -1 : (r.w === 0) !== !!sw ? 1 : 0, ms: r.ms, hp: r.hp, dur: r.first < 0 ? -1 : r.ms - r.first, bites: r.bites, dodge: r.dodge, crit: r.crit });
  }
  if (c.raw) return res.map(r => [r.win, r.win < 0 ? -1 : r.dur, r.bites, r.dodge, r.crit]);
  const med = a => { a.sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 0 }, done = res.filter(r => r.win >= 0);
  return { win: 100 * res.filter(r => r.win === 1).length / c.n, draw: 100 * (c.n - done.length) / c.n, ms: med(res.map(r => r.ms)), hp: 100 * med(done.map(r => r.hp)) };
}

// WB campaign: one WB per run keeps its HP loss over up to WB_FIGHTS fights of a fresh team; win = median fights to kill it, draw = % runs it survived
function camp(ctx, c) {
  const f = [];
  for (let i = 0; i < c.n; i++) {
    let k = 1;
    for (; k <= WB_FIGHTS; k++) { ctx.simFight(MAKERS.boss(ctx, c)[0], null, "wb", c.tier, CAP_MS, k > 1); if (!ctx.vm(`bosses.wb${c.tier}`)) break }
    f.push(k);
  }
  f.sort((x, y) => x - y);
  return { win: f[f.length >> 1], draw: 100 * f.filter(k => k > WB_FIGHTS).length / c.n, ms: 0, hp: 0 };
}

// cell makers: run inside a worker, use the game's genStats / SK / capSum
const MAKERS = {
  // ability: same random tier bug on both sides (all members of a team), A has the ability
  abil: (ctx, { id, size, tier }) => { const k = ctx.vm("ABILITIES")[id].stat, gen = () => { let x; do x = ctx.genStats(tier); while (x[k] < 5); return x }, s = Array.from({ length: size }, gen), SK = ctx.vm("SK"), st = x => Object.fromEntries(SK.map(q => [q, x[q]]));
    return [s.map(x => ({ ...st(x), abilities: [id] })), s.map(x => ({ ...st(x), abilities: [] }))] },
  // stat: sum S of a random tier bug; B = even split; A = even split, +3 in stat k taken from the other stats in turn (stats min 1, so fewer than 3 at a T0 sum 7-9)
  stat: (ctx, { stat: k, size, tier }) => { const mk = () => { const S = ctx.vm("statSum")(ctx.genStats(tier)), SK = ctx.vm("SK"), ev = Object.fromEntries(SK.map((x, i) => [x, Math.floor(S / SK.length) + (i < S % SK.length)]));
      const a = { ...ev }, oth = SK.filter(x => x !== k); for (let left = 3, j = 0; left && oth.some(o => a[o] > 1); j++) { const o = oth[j % oth.length]; a[o] > 1 && (a[o]--, a[k]++, left--) } return [a, ev] };
    const t = Array.from({ length: size }, mk); return [t.map(x => x[0]), t.map(x => x[1])] },
  // boss modes: random tier bugs; BOSS variants: max tier sum, or max tier sum with CON and STR at the tier limit
  boss: (ctx, { size, tier, v }) => [Array.from({ length: size }, () => {
    if (!v) return {};
    const S = ctx.vm(`min(bossSum(${tier}), SK.length * tierLim(${tier}))`), L = ctx.vm(`tierLim(${tier})`);
    if (v === "max") return ctx.genStats(tier, S);
    const o = { con: L, str: L }, rest = S - 2 * L, ks = ctx.vm("SK").filter(x => !o[x]); ks.forEach((x, i) => o[x] = Math.floor(rest / ks.length) + (i < rest % ks.length)); return o
  }), null]
};
function runJob(ctx, j) {
  ctx.vm(`rules = RULES.${j.rules || "V1"}`), gen = j.seed != null ? seeded(j.seed * 1e5 + j.h) : Math.random;
  return j.camp ? camp(ctx, j) : cell(ctx, { n: j.n, mode: j.mode, tier: j.tier, swap: j.swap, a: j.a, b: j.b, raw: j.raw, make: j.maker && (c => MAKERS[j.maker](c, j)) })
}

if (!isMainThread && workerData !== "lib") {
  const ctx = load(); ctx.vm = e => vm.runInContext(e, ctx); ctx.simFight = ctx.vm("simFight"); ctx.genStats = ctx.vm("genStats");
  parentPort.on("message", j => parentPort.postMessage({ k: j.k, r: runJob(ctx, j) }));
  return;
}

if (require.main !== module) return void (module.exports = { load });
// main: build jobs, split each cell into chunks over the workers; legacy sets merge medians by weighted average of chunk medians,
// balance sets (flags) keep every fight's [win, length from the first bite, bites, dodges, crits] and take exact medians
const flag = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d }, BAL = process.argv.some(a => a.startsWith("--"));
const set = BAL ? flag("set", "all") : process.argv[2] || "a", N = BAL ? +flag("n", 300) : set === "custom" ? JSON.parse(process.argv[3]).n || 500 : +process.argv[3] || (set === "c" ? 200 : 250);
const RS = BAL ? (flag("rules", "V1") === "both" ? ["V1", "V2"] : [flag("rules", "V1")]) : ["V1"], SEED = flag("seed") == null ? null : +flag("seed");
const probe = load(), v = e => vm.runInContext(e, probe), IDS = v("ABIL_IDS"), SK = v("SK"), NAMES = v("Object.fromEntries(ABIL_IDS.map(i => [i, ABILITIES[i].name]))");
const jobs = [];
const ONLY = process.argv[4] && process.argv[4] !== "all" ? process.argv[4].split(",") : IDS, TIERS = process.argv[5] ? process.argv[5].split(",").map(Number) : [1, 2, 5];
if (!BAL) {
if (set === "a") for (const id of ONLY) for (const size of [1, 3]) for (const tier of TIERS) jobs.push({ row: NAMES[id], col: `${size}v${size} T${tier}`, maker: "abil", id, size, tier, mode: size, n: N });
if (set === "b") for (const k of SK) for (const size of [1, 3]) for (const tier of [0, 2, 5]) jobs.push({ row: k.toUpperCase() + "+3", col: `${size}v${size} T${tier}`, maker: "stat", stat: k, size, tier, mode: size, n: N });
if (set === "c") for (const tier of [0, 1, 2, 3, 4, 5]) {
  for (const v of ["", "max", "constr"]) jobs.push({ row: `BOSS T${tier}`, col: ["random", "max sum", "max CON+STR"][["", "max", "constr"].indexOf(v)], maker: "boss", size: 1, v, tier, mode: "boss", n: N, swap: false });
  for (const size of [1, 2, 3, 5, 10]) jobs.push({ row: `RB T${tier}`, col: `${size} bugs`, maker: "boss", size, tier, mode: "rb", n: N, swap: false });
  for (const size of [3, 5, 10]) jobs.push({ row: `WB T${tier}`, col: `${size} bugs`, camp: 1, maker: "boss", size, tier, mode: "wb", n: Math.max(1, N / 10), swap: false });
}
if (set === "custom") { const o = JSON.parse(process.argv[3]); jobs.push({ row: "A", col: `${o.mode} T${o.tier}`, a: o.a, b: o.b || null, mode: o.mode, tier: o.tier, n: o.n || 500, swap: !!o.b }) }
}
// balance goals (approved target), one place: win % ranges [min, max] in %, fight length from the first bite in s, shares in %
const GOALS = { mB: { con: [40, 60], str: [40, 60], arm: [40, 60], agi: [40, 60], int: [35, 60], per: [35, 60] }, dur: { 1: [10, 20], 6: [0, 60] },
  sum: [20, 35], draws: 0, dodge: 50, crit: 50, arch: 60 };
const ARCH = JSON.parse(fs.readFileSync(path.join(__dirname, "tool-fight-sim-archetypes.json"), "utf8"));
// stats of a tier from % shares (order SK): full tier sum S, share × S, each stat 1..tier limit, rest by largest remainder; 0 % = stat 1;
// points still left (stats at the tier limit) go to the first stat below the limit in the order CON STR ARM AGI INT PER, filled up to the limit
function fromShares(pc, T) {
  const S = v(`bossSum(${T})`), L = v(`tierLim(${T})`), t = pc.reduce((a, b) => a + b, 0), x = pc.map(q => q / t * S), o = x.map(q => q ? Math.min(L, Math.max(1, Math.floor(q))) : 1);
  for (let left = S - o.reduce((a, b) => a + b, 0), ks = SK.map((_, i) => i).filter(i => pc[i] && o[i] < L).sort((a, b) => x[b] % 1 - x[a] % 1); left > 0 && ks.length; left--) { const i = ks.shift(); o[i]++ }
  for (let i = 0, left = S - o.reduce((a, b) => a + b, 0); left > 0 && i < o.length; i++) { const d = Math.min(left, L - o[i]); o[i] += d, left -= d }
  return Object.fromEntries(SK.map((k, i) => [k, o[i]]))
}
const even = T => fromShares(SK.map(() => 1), T), team = (o, n) => Array.from({ length: n }, () => ({ ...o }));
const SETS = set === "all" ? ["mA", "mB", "sum", "arch"] : [set], SIZES = flag("size", "1v1,2v2,3v3,6v6").split(",").map(x => +x.split("v")[0]), TS = flag("tier", "T1,T2,T3,T4,T5").split(",").map(x => +x.replace("T", ""));
if (BAL) for (const r of RS) for (const st of SETS) for (const size of SIZES) for (const T of TS) {
  const base = even(T), cell = (row, a, b, x) => jobs.push({ rules: r, set: st, row, col: `${size}v${size} T${T}`, size, tier: T, mode: size, a: team(a, size), b: team(b, size), n: N, raw: 1, seed: SEED, ...x });
  if (st === "mA") for (const k of SK) for (const d of [1, 3, 5, 10]) cell(`${k.toUpperCase()}+${d}`, { ...base, [k]: Math.min(20, base[k] + d) }, base, { stat: k, d });
  if (st === "mB") for (const k of SK) cell(`${k.toUpperCase()}+5`, Object.fromEntries(SK.map(q => [q, q === k ? Math.min(20, base[q] + 5) : Math.max(1, base[q] - 1)])), base, { stat: k });
  if (st === "sum") { const a = { ...base }; for (let left = Math.round(.1 * v(`bossSum(${T})`)); left > 0; left--) { const k = SK.reduce((m, q) => a[q] > a[m] ? q : m); a[k]--; } cell("sum -10%", a, base) }
  if (st === "arch") { const ks = Object.keys(ARCH); ks.forEach((x, i) => ks.slice(i + 1).forEach(y => cell(`${x} v ${y}`, fromShares(ARCH[x], T), fromShares(ARCH[y], T), { pair: [x, y] }))) }
  if (st === "mix") { const [A, B] = flag("mix").split("/").map(l => l.split(",")); jobs.push({ rules: r, set: st, row: flag("mix"), col: `${A.length}v${B.length} T${T}`, tier: T, mode: "chaos", a: A.map(x => fromShares(ARCH[x], T)), b: B.map(x => fromShares(ARCH[x], T)), n: N, raw: 1, seed: SEED }) }
}
const W = os.cpus().length, CH = 50, chunks = [];
// chunk id h = hash of its content (teams, rules, size, tier, offset d): seed of a seeded chunk, and its key in the balance progress file
const hash = x => parseInt(require("crypto").createHash("md5").update(JSON.stringify(x)).digest("hex").slice(0, 8), 16);
jobs.forEach((j, k) => { for (let d = 0; d < j.n; d += CH) { const c = { ...j, d, n: Math.min(CH, j.n - d) }; chunks.push({ ...c, k, c: chunks.length, h: hash(c) }) } });
// progress file: finished chunks survive a restart; balance sets keep one file per game version and match chunks by h, so a changed cell reruns only itself
const prog = path.join(os.tmpdir(), `bugbox-fight-sim-${BAL ? "bal" : set + "-" + N}-v${v("GAME_VERSION")}${set === "a" ? "-" + ONLY.length + ONLY[0] + TIERS.join("") : ""}.jsonl`), acc = jobs.map(() => ({ n: 0, win: 0, draw: 0, ms: 0, hp: 0, f: [] })), t0 = Date.now();
const add = (c, r) => { const a = acc[chunks[c].k], n = chunks[c].n; if (BAL) return void a.f.push(...r); a.n += n, a.win += r.win * n, a.draw += r.draw * n, a.ms += r.ms * n, a.hp += r.hp * n };
const byH = new Map(chunks.map((x, i) => [x.h, i]));
const have = new Set(set === "custom" || set === "mix" || !fs.existsSync(prog) ? [] : fs.readFileSync(prog, "utf8").split("\n").filter(Boolean).flatMap(l => { const { c, h, r } = JSON.parse(l), i = BAL ? byH.get(h) : c; return i == null ? [] : (add(i, r), [i]) }));
const queue = chunks.map((_, c) => c).filter(c => !have.has(c));
let done = have.size;
const fin = () => BAL ? balReport() : report();
queue.length || fin();
const pool = Array.from({ length: Math.min(W, queue.length) }, () => new Worker(__filename));
pool.forEach(w => {
  const send = () => queue.length ? (w.cur = queue.shift(), w.postMessage(chunks[w.cur])) : w.terminate();
  w.on("message", ({ r }) => {
    add(w.cur, r), set === "custom" || set === "mix" || fs.appendFileSync(prog, JSON.stringify(BAL ? { h: chunks[w.cur].h, r } : { c: w.cur, r }) + "\n");
    ++done % 20 || process.stderr.write(`\r${done}/${chunks.length} chunks, ${Math.round((Date.now() - t0) / 1e3)} s`);
    done === chunks.length && fin(), send();
  });
  w.on("error", e => { console.error("worker error: " + e.stack); process.exit(1) });
  send();
});
function report() {
  process.stderr.write("\n");
  const cols = [...new Set(jobs.map(j => j.col))], rows = [...new Set(jobs.map(j => j.row))], R = jobs.map((j, k) => ({ ...j, ...acc[k] }));
  const fmt = r => !r ? "" : r.camp ? (r.win / r.n > WB_FIGHTS ? `>${WB_FIGHTS}f` : `${(r.win / r.n).toFixed(0)}f`) + (r.draw ? ` x${(r.draw / r.n).toFixed(0)}` : "") : `${(r.win / r.n).toFixed(0)}%${r.draw ? ` d${(r.draw / r.n).toFixed(0)}` : ""}`;
  console.log(`set ${set}, ${N} fights per cell, % wins of A (d = % draws: no bite after ${PANIC_MAX} glass panics or no end in ${CAP_MS / 1e3} s; WB rows: f = median fights to kill, x = % WBs alive after ${WB_FIGHTS} fights), v${v("GAME_VERSION")}, ${Math.round((Date.now() - t0) / 1e3)} s`);
  console.log(["", ...cols].join("\t"));
  rows.forEach(row => console.log([row, ...cols.map(c => fmt(R.find(r => r.row === row && r.col === c)))].join("\t")));
  console.log(`median fight length s / median winner HP % per column:`);
  console.log(["", ...cols.map(c => { const g = R.filter(r => r.col === c), s = x => g.reduce((t, r) => t + r[x] / r.n, 0) / g.length; return `${(s("ms") / 1e3).toFixed(0)}s ${s("hp").toFixed(0)}%` })].join("\t"));
  const out = path.join(os.tmpdir(), `bugbox-fight-sim-${set}.json`); fs.writeFileSync(out, JSON.stringify(R.map(r => ({ row: r.row, col: r.col, n: r.n, win: r.win / r.n, draw: r.draw / r.n, ms: r.ms / r.n, hp: r.hp / r.n })), null, 1));
  console.log("full table: " + out);
}
// balance report: per cell and rules win % of A, median s from the first bite (fights with an end), draws, % dodged / crit bites; goals ANO / NE
function balReport() {
  process.stderr.write("\n");
  const R = jobs.map((j, k) => { const f = acc[k].f, end = f.filter(x => x[0] >= 0), b = f.reduce((s, x) => s + x[2], 0), d = end.map(x => x[1]).filter(x => x >= 0).sort((p, q) => p - q);
    return { ...j, win: 100 * f.filter(x => x[0] === 1).length / f.length, dur: d.length ? d[d.length >> 1] / 1e3 : NaN, draws: f.length - end.length, dodge: b ? 100 * f.reduce((s, x) => s + x[3], 0) / b : 0, crit: b ? 100 * f.reduce((s, x) => s + x[4], 0) / b : 0, fail: [] } });
  const fail = (r, g) => r.fail.push(g), at = (x, [lo, hi]) => x >= lo && x <= hi;
  R.forEach(r => {
    r.set === "mB" && !at(r.win, GOALS.mB[r.stat]) && fail(r, "mB");
    r.set === "sum" && !at(r.win, GOALS.sum) && fail(r, "sum");
    GOALS.dur[r.size] && !at(r.dur, GOALS.dur[r.size]) && fail(r, "dur");
    r.draws > GOALS.draws && fail(r, "draws"), r.dodge > GOALS.dodge && fail(r, "dodge"), r.crit > GOALS.crit && fail(r, "crit");
    if (r.set === "mA") { const g = R.filter(q => q.set === "mA" && q.rules === r.rules && q.stat === r.stat && q.col === r.col).sort((p, q) => p.d - q.d); g.every((q, i) => !i || q.win > g[i - 1].win) || fail(r, "mA") }
  });
  // arch: average win % of each archetype over all its cells (mirror cell = 100 - x)
  const archAvg = {}; R.filter(r => r.set === "arch").forEach(r => r.pair.forEach((x, i) => { const a = archAvg[r.rules + x] ||= [0, 0]; a[0] += i ? 100 - r.win : r.win, a[1]++ }));
  const pct = x => isNaN(x) ? "-" : x.toFixed(0), one = r => `${pct(r.win)}% ${isNaN(r.dur) ? "-" : r.dur.toFixed(1)}s p${r.draws} u${pct(r.dodge)} k${pct(r.crit)} ${r.fail.length ? "NE(" + r.fail.join(",") + ")" : "ANO"}`;
  console.log(`fight sim, rules ${RS.join(" -> ")}, ${N} fights per cell, v${v("GAME_VERSION")}, ${Math.round((Date.now() - t0) / 1e3)} s${SEED != null ? ", seed " + SEED : ""}`);
  console.log(`cell: % wins of A, median s from the first bite, p = draws (no end in ${CAP_MS / 1e3} s or no bite after ${PANIC_MAX} glass panics), u = % bites dodged, k = % bites with a crit, ANO / NE(failed goals)`);
  for (const st of [...new Set(R.map(r => r.set))]) {
    console.log(`\n== ${st} ==`);
    const V = R.filter(r => r.set === st && r.rules === RS[0]);
    V.forEach(r => console.log([r.row, r.col, ...RS.map(q => one(R.find(x => x.set === st && x.rules === q && x.row === r.row && x.col === r.col)))].join("\t").replace(/\t(?=[^\t]*$)/, RS.length > 1 ? "  ->  " : "\t")));
    st === "arch" && RS.forEach(q => console.log(`${q} average win %: ` + Object.keys(ARCH).map(x => `${x} ${pct(archAvg[q + x][0] / archAvg[q + x][1])}${archAvg[q + x][0] / archAvg[q + x][1] > GOALS.arch ? " NE" : " ANO"}`).join(", ")));
  }
  if (SETS.includes("arch")) console.log("\narchetype stats per tier: " + Object.keys(ARCH).map(x => x + " " + TS.map(T => `T${T} ` + SK.map(k => fromShares(ARCH[x], T)[k]).join("/")).join(" ")).join("; "));
  console.log("\n== summary: ANO cells / all cells per goal ==");
  const goals = ["mB", "mA", "dur", "sum", "draws", "dodge", "crit"];
  RS.forEach(q => { const g = R.filter(r => r.rules === q), n = k => g.filter(r => k === "mB" || k === "mA" || k === "sum" ? r.set === k : k === "dur" ? GOALS.dur[r.size] : 1);
    console.log(`${q}: ` + goals.filter(k => n(k).length).map(k => `${k} ${n(k).filter(r => !r.fail.includes(k)).length}/${n(k).length}`).join(", ")
      + (SETS.includes("arch") ? `, arch ${Object.keys(ARCH).filter(x => archAvg[q + x][0] / archAvg[q + x][1] <= GOALS.arch).length}/${Object.keys(ARCH).length}` : "") + `, all cells ANO ${g.filter(r => !r.fail.length).length}/${g.length}`) });
  const out = path.join(os.tmpdir(), `bugbox-fight-sim-${set}-${RS.join("")}.json`); fs.writeFileSync(out, JSON.stringify(R.map(({ a, b, ...r }) => r), null, 1));
  console.log("full table: " + out);
}
