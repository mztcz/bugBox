// Headless check of Tool-rodokmen methods: terrarium 6, target Pwr, 300 games per method;
// median round in which the best bug reaches Pwr 60 must be 30 ± 2 (hra = game rules, untuned: shown as ref). Usage: node tools/Tool-rodokmen-test.cjs [games] [method ...]
const fs = require("fs"), path = require("path"), vm = require("vm");
const { load, seed } = require("../.claude/tool-fight-sim.cjs");
const ctx = load(), n = +process.argv[2] || 300;
ctx.rdSeed = s => seed(s);
vm.runInContext(fs.readFileSync(path.join(__dirname, "rodokmen.js"), "utf8"), ctx, { filename: "rodokmen.js" });
vm.runInContext("tutStep = -1", ctx);
const ms = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(vm.runInContext("RD_METHODS", ctx));
let bad = 0;
for (const m of ms) {
  const g = Array.from({ length: n }, (_, i) => ctx.rdReach(i + 1, 6, m)).sort((a, b) => a - b), med = g[n >> 1], ok = Math.abs(med - 30) <= 2, ref = "hra" === m;
  ok || ref || bad++, console.log(`${m.padEnd(7)} median G${med}  p10 G${g[n / 10 | 0]}  p90 G${g[n * .9 | 0]}  ${ref ? "ref" : ok ? "OK" : "FAIL"}`);
}
process.exit(bad ? 1 : 0);
