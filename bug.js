function statColor(v) {
const n = round(v);
return TIER_COL[n <= 4 ? 1 : n <= 9 ? 2 : n <= 14 ? 3 : 4]
}
const TIER_COL = ["", "#cc7722", "#cccc22", "#00ff66", "#22dddd", "#aa44ff"];
const statSum = o => SK.reduce((s, k) => s + o[k], 0);
const STAT_SUM_MAX = 60, STAT_LIM = [3, 5, 7, 10, 13, 15];
const tierOf = s => min(5, floor(s / 10)), bossSum = T => T > 4 ? STAT_SUM_MAX : 10 * T + 9,
tierRate = T => 2 ** (T + 1),
// economy: FEE = base amount of a tier (entry fees, prizes, prices, food); a bug with stat sum s at the share tierPos of its tier costs bugCost, sells for a quarter, eats for foodCost
FEE = [10, 25, 60, 140, 320, 700], tierMin = T => T ? 10 * T : SK.length, tierSum = (T, k) => round(tierMin(T) + k * (bossSum(T) - tierMin(T))),
tierPos = s => { const T = tierOf(s); return (s - tierMin(T)) / (bossSum(T) - tierMin(T)) },
bugCost = b => { const s = statSum(b); return round(FEE[tierOf(s)] * (1.7 + 1.5 * tierPos(s))) }, sellCost = b => max(1, round(bugCost(b) / 4)), foodCost = b => round(FEE[tierOf(statSum(b))] / 10),
starsOf = s => s >= STAT_SUM_MAX ? 5 : s < 10 ? 0 : max(0, s % 10 - 5), ROLES = [["Bulwark", "Ripper", "Shellback", "Runner", "Scout"], ["Tough", "Strong", "Armored", "Swift", "Recon"], ["Eggshell", "Weakling", "Ladybug", "Slug", "Mole"], ["Soft", "Weak", "Fragile", "Slow", "Blind"]],
roleOf = o => { const i = shuf(SK.map((_, j) => j)).sort((a, b) => o[SK[b]] - o[SK[a]]), v = i.map(j => o[SK[j]]), R = (g, j) => ROLES[g][i[j]], T = tierOf(statSum(o)), h = T > 2 ? 3 : 2, l = max(2, T + 1), n = SK.length - 1;
return v[1] >= v[2] + h ? R(1, 1) + " " + R(0, 0) : v[0] >= v[1] + h ? R(0, 0) : v[n - 1] <= v[n - 2] - l ? R(3, n - 1) + " " + R(2, n) : v[n] <= v[n - 1] - l ? R(2, n) : "Brawler" };
function genStats(T, S = T > 0 ? 10 * T + min(ri(10), ri(10)) : 7 + ri(3)) {
const lim = STAT_LIM[T], ks = shuf(SK.slice()), s = {};
S = min(S, SK.length * lim);
for (let n = SK.length - 1; n >= 0; n--) { const lo = max(1, S - lim * n); S -= s[ks[n]] = lo + ri(min(lim, S - n) - lo + 1) }
return s
}
const capSum = (o, lo = () => 1) => { let ks; while (statSum(o) > STAT_SUM_MAX && (ks = SK.filter(k => o[k] > lo(k))).length) o[rnd(ks)]--; return o };
const statScale = () => { const m = max(0, ...bugsOwned.flatMap(b => SK.map(k => b[k]))); return statCap = max(statCap, m >= 11 || tierOpen(3) ? 20 : m >= 6 || tierOpen(2) ? 10 : 5) };
function statBars(statsObj, dead) {
const scale = 100 / statScale(),
total = round(statSum(statsObj));
return `<div class="sr" style="justify-content:flex-end;"><span class="sv" style="width:2ch;display:flex;justify-content:center;font-size:.8rem;color:${dead?"#555":"#888"}">(${total})</span></div>` + SK.map((k, i) => {
const sv = statsObj[k],
bc = dead ? "#444" : statColor(sv);
return `<div class="sr"><span class="sl" style="font-size:.8rem;">${SN[i]}</span><div class="st"><div class="sf" style="width:${clamp(scale*sv,0,100)}%;background:${bc}"></div></div><span class="sv" style="font-size:.8rem;color:${dead?"#555":"#888"}">${round(sv)}</span></div>`
}).join("")
}
const SYL1 = ["Kr", "Veth", "Dor", "Br", "Zeph", "Th", "Ol", "Nex", "Grix", "Vael", "Mir", "Jex", "Wyr", "Sk", "Ph"],
SYL2 = ["ax", "eth", "oru", "rix", "ael", "rax", "ion", "elm", "yx", "ath", "oz", "im"];
const rnd = a => a[ri(a.length)], genName = () => rnd(SYL1) + rnd(SYL2);
const sylSplit = n => { const p = SYL1.find(s => n.startsWith(s)) || SYL1[0]; return [p, n.slice(p.length) || SYL2[0]] };
function childName(a, b) {
const [a1, a2] = sylSplit(a.name), [b1, b2] = sylSplit(b.name),
used = n => bugsOwned.some(x => x.name === n) || youngAll().some(y => y.bug.name === n);
// a parent's 2nd syllable first (A before B): with the other parent's 1st syllable, then with a random 1st syllable
for (const f of [() => b1 + a2, () => a1 + b2, () => rnd(SYL1) + a2, () => rnd(SYL1) + b2, genName])
for (let i = 5; i--;) { const n = f(); if (!used(n)) return n }
}
// o: all 5 stats needed; without abilities they are rolled
function makeBug(o) {
const b = {
id: bid++,
name: genName(),
gen: 1,
hue: 20 * ri(18),
morph: randomMorph(),
beh: rnd(BEH_KEYS),
killsTotal: 0,
fights: 0,
...o
};
return b.abilities ||= rollAbilities(b, [], new Set), b.curHp ??= maxHpOf(b), b.role = roleOf(b), syncMorph(b), b
}
// share of max HP of a bug with stat sum below 10 (without running fight items)
const smallK = b => min(1, (statSum(b) - (b.fx?.on ? b.fx.d + b.fx.a : 0)) / 10) ** 2;
// a young bug (juv) has half max HP
function maxHpOf(b) { return round(statLin(b, "con", ...rules.hp) * smallK(b) * (hasAbil(b, "resilient") ? 1.2 : 1) * (b.hpMul || 1) * (b.juv ? .5 : 1)) }
function hpFrac(b) { return clamp(b.curHp / maxHpOf(b), 0, 1) }
