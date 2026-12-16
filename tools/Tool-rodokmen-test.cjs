// Headless checks (Node, game files via tool-fight-sim load). Usage: node tools/Tool-rodokmen-test.cjs [games] [method ...]
// 1. equality: computeOffspring(a, b, "game") vs computeOffspring of main v75.53 (commit 5f96f9e), same seed, 1000 pairs: stats and meta (incl. meta.mu) must match; differences are printed, nothing is fixed (game rule)
// 2. medians: every INHERIT method, box 6, target Pwr, N games; round model of the old Lab Tree (rounds, best N stay), median round reaching Pwr 60 must be 30 ± 2 (game, gameUp, avgShift, embryo2 = ref)
const vm = require("vm"), { execSync } = require("child_process");
const { load, seed } = require("../.claude/tool-fight-sim.cjs");
const ctx = load(), n = +process.argv[2] || 300, REF = ["game", "gameUp", "avgShift", "embryo2"], run = s => vm.runInContext(s, ctx);
run("tutStep = -1");
let bad = 0;
// 1. v75.53 rule: its mutQ4 and computeOffspring, with the applied mutation per stat recorded as meta.mu
const old = execSync("git show 5f96f9e:lab.js", { cwd: __dirname + "/..", encoding: "utf8" }), line = s => old.slice(old.indexOf(s), old.indexOf("\n", old.indexOf(s)));
run(line("const mutQ4").replace("const mutQ4", "var mutQ4o") + "\n" + old.slice(old.indexOf("function computeOffspring"), old.indexOf("\n}\n", old.indexOf("function computeOffspring")) + 3)
  .replace("function computeOffspring", "function co7553").replace("meta: {} }", "meta: { mu: {} } }")
  .replace("child[k] = clamp(child[k] + mutQ4(), 1, 20)", "(v => (child.meta.mu[k] = v - child[k], child[k] = v))(clamp(child[k] + mutQ4o(), 1, 20))"));
const pick = c => ({ ...Object.fromEntries(run("SK").map(k => [k, c[k]])), meta: c.meta }), norm = o => JSON.stringify(o, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v);
let diff = 0;
for (let i = 1; i <= 1000; i++) {
  seed(i * 7); const a = ctx.makeBug(ctx.genStats(1 + i % 5)), b = ctx.makeBug(ctx.genStats(1 + (i >> 1) % 5));
  seed(i); const x = norm(pick(run("co7553")(a, b))); seed(i); const y = norm(pick(ctx.computeOffspring(a, b, "game")));
  x !== y && diff++ < 5 && console.log(`pair ${i}\n  v75.53 ${x}\n  game   ${y}`);
}
diff && bad++, console.log(`v75.53 equality: 1000 pairs, differences ${diff} ${diff ? "FAIL" : "OK"}`);
// 2. Round model on N fresh T1 game bugs (best two pair, 1 kid each, the best N stay); round in which the best bug first reaches Pwr 60 (cap + 1 = never)
const treeReach = (sd, N, m, cap = 200) => {
  seed(sd), run(`bugsOwned = Array.from({ length: ${N} }, () => makeBug(genStats(1)))`);
  // bugsOwned = the round's bugs (names of kids avoid them, like in the game)
  const [co, mk, sum, MAX, start, own] = run("[computeOffspring, makeBug, statSum, STAT_SUM_MAX, bugsOwned, a => bugsOwned = a]"), cmp = (x, y) => sum(y) - sum(x) || y.id - x.id;
  let box = start.slice();
  for (let g = 1; g <= cap; g++) { const p = box.sort(cmp), all = own([...p]); for (let i = 0; i + 1 < p.length; i += 2) all.push(mk({ ...co(p[i], p[i + 1], m), wins: 0, losses: 0 })); box = all.sort(cmp).slice(0, N); if (box.some(b => sum(b) >= MAX)) return g }
  return cap + 1
};
const ms = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(run("INHERIT"));
for (const m of ms) {
  const g = Array.from({ length: n }, (_, i) => treeReach(i + 1, 6, m)).sort((a, b) => a - b), med = g[n >> 1], ok = Math.abs(med - 30) <= 2, ref = REF.includes(m);
  ok || ref || bad++, console.log(`${m.padEnd(8)} median G${med}  p10 G${g[n / 10 | 0]}  p90 G${g[n * .9 | 0]}  ${ref ? "ref" : ok ? "OK" : "FAIL"}`);
}
process.exit(bad ? 1 : 0);
