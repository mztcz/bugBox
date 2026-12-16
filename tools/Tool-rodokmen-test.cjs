// Headless check of the inheritance methods (inherit.js) with the Lab Tree model (lab.js): box 6, target Pwr, 300 games per method;
// median round in which the best bug reaches Pwr 60 must be 30 ± 2 for p2m … r3mxyz (game, gameUp, avgShift, embryo2 are shown as ref). Usage: node tools/Tool-rodokmen-test.cjs [games] [method ...]
const vm = require("vm");
const { load } = require("../.claude/tool-fight-sim.cjs");
const ctx = load(), n = +process.argv[2] || 300, REF = ["game", "gameUp", "avgShift", "embryo2"];
vm.runInContext("tutStep = -1", ctx);
const ms = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(vm.runInContext("INHERIT", ctx));
let bad = 0;
for (const m of ms) {
  const g = Array.from({ length: n }, (_, i) => ctx.treeReach(i + 1, 6, m)).sort((a, b) => a - b), med = g[n >> 1], ok = Math.abs(med - 30) <= 2, ref = REF.includes(m);
  ok || ref || bad++, console.log(`${m.padEnd(8)} median G${med}  p10 G${g[n / 10 | 0]}  p90 G${g[n * .9 | 0]}  ${ref ? "ref" : ok ? "OK" : "FAIL"}`);
}
process.exit(bad ? 1 : 0);
