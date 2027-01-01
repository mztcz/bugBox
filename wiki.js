function renderAbilWiki() {
const el = $("itab-abil");
if (el.dataset.done) return;
el.dataset.done = "1";
el.innerHTML = SK.map(k =>
`<div class="mw-title">${STAT_FULL[k]}</div>` + ABIL_BY_STAT[k].map(id => {
const a = ABILITIES[id],
cd = a.cd > 0 ? ` &middot; cd ${(a.cd/1000).toFixed(0)}s` : " &middot; passive";
return `<div class="panel"><b style="color:#c8f;">\u2b22 ${a.name}</b> <span style="color:#556;">\u2014 req ${k.toUpperCase()}&ge;5${cd}</span><br>
        <span style="color:#9ab;">${a.txt.replaceAll("{d}", a.dur / 1e3)}</span></div>`
}).join("")).join("") + `<div class="mw-title">Traits</div><p>A Trait comes with the species, not with a stat. It takes no ability slot, Loud cannot mute it and every bug of the species has it.</p>` + Object.values(TRAITS).map(a =>
`<div class="panel"><b style="color:#fb6;">◆ ${a.name}</b> <span style="color:#556;">— ${a.kinds.map(k => KIND_LABEL[k]).join(", ")}${a.cd ? ` &middot; cd ${a.cd / 1e3}s` : ""}</span><br>
        <span style="color:#9ab;">${a.txt.replaceAll("{d}", a.dur / 1e3)}</span></div>`).join("")
}
const STAT_FULL = { con: "Constitution", str: "Strength", arm: "Armor", agi: "Agility", per: "Perception" };
// rebuilt at every opening: the numbers follow the chosen fight rules
function renderInfoWiki() {
const pc = v => round(100 * v) + "%", { dmg, hp, arm, armK, armMax, crit, critK, dodge, dodgePer, dodgeW, dodgeAgi, dodgeMax, walkK, turnK, smart, smartInt } = rules;
$("info-rules").innerHTML =
`<p><b class="c-hdr">ABILITIES</b><br>
      Max <b>4</b> per bug, passive or active alike. At birth each stat of <b>5 or higher</b>, from the highest, may give one ability: <b>${ABIL_ROLL_CHANCE.slice(0, ABIL_MAX).map(pc).join(" / ")}</b> chance for a bug that has 0 / 1 / 2 / 3 so far. Inherited with <b>${pc(ABIL_INHERIT_ONE)}</b> chance from one parent, <b>${pc(ABIL_INHERIT_BOTH)}</b> if both parents have it, one per stat.</p>
     <p><b class="c-hdr">VISION</b><br>
      A bug sees a cone in front of it and nothing else. PER sets both how far and how wide: <b>${rules.fov[0]}&deg; wide at PER 1</b>, <b>${rules.fov[1]}&deg; at PER 20</b>, reaching <b>${rules.sight[0]} px at PER 1</b> to <b>${rules.sight[1]} px at PER 20</b>. Nothing behind that cone exists for it &mdash; but a bite in the side or the back ${smart ? `can make it turn on whoever bit it (<b>${pc(1 - smart[0])} at PER 1</b> to <b>${pc(1 - smart[1])} at PER 20</b>)` : `makes a bug below <b>PER ${smartInt}</b> turn on whoever bit it`}. It remembers an enemy it has lost for <b>3s at PER 1</b> to <b>12s at PER 20</b>.</p>
     <p><b class="c-hdr">SPEED</b><br>
      Walking is <b>${BASE_WALK} px/s at AGI 1</b> to <b>${10 * BASE_WALK} px/s at AGI 20</b>, a half turn while walking takes <b>${(PI / turningOf({ agi: 1 })).toFixed(1)}s at AGI 1</b> down to <b>${(PI / turningOf({ agi: 20 })).toFixed(2)}s at AGI 20</b>.${walkK ? ` High CON + ARM slow walking by up to <b>${pc(walkK)}</b> and turning by up to <b>${pc(turnK)}</b>.` : ""} Free walking and turning on the spot follow the bug's style (inherited like the mandibles), a half turn on the spot at AGI 1 / AGI 20:</p><ul>${TURN_KEYS.map(k => { const s = TURN_STYLES[k], w = WALK_STYLES[k]; return `<li><b>${s[0]}</b>: ${s[1] < 180 ? `smooth up to ${s[1]}&deg;, then equal steps of up to ${s[2]}&deg; at max ${s[6]}&deg;/s (ease ${s[11]}) with pauses of ${s[4]} ms to ${s[5]} ms` : "always smooth"}; pivot ${s[7]} % of the length from the head; inner legs ${s[8] < 0 ? "step back" : "step forward"} &times;${abs(s[8])}${s[9] ? `; moves ${abs(s[9])} &times; length ${s[9] > 0 ? "forward" : "back"}${s[10] ? ` over ${s[10]}&deg;` : ""}` : ""}; half turn <b>${halfTurnS({ agi: 1 }, k).toFixed(2)}s / ${halfTurnS({ agi: 20 }, k).toFixed(2)}s</b>; walks at <b>&times;${w[0]}</b> speed for ${w[1] / 1e3}–${w[2] / 1e3}s${Array.isArray(w[7]) ? ` or ${w[7][1] / 1e3}–${w[7][2] / 1e3}s` : ""}, ${{ sg: "stops every 0.3–0.8 s for 150–300 ms and turns up to 45&deg;", dance: "after 30 % of the walks (also at a wall) dances a full turn on the spot and walks on the same way" }[w[7]] || (w[7] ? "half of the walks straight, half in loops" : `new direction up to ${w[4]}&deg;`)}${w[5] - 1 ? `, thinks &times;${w[5]}` : ""}</li>` }).join("")}</ul><p> Every walk in the game is that speed or a plain multiple of it: <b>&times;2</b> dashing, <b>&times;0.5</b> dragging a grabbed bug.</p>
     <p><b class="c-hdr">BITE WIND-UP</b><br>
      Every bite needs <b>${rules.prep[0]} ms at AGI 1</b> down to <b>${rules.prep[1]} ms at AGI 20</b>, &plusmn;125 ms at random, of standing in range and facing the target. The wind-up only advances while facing.</p>
     <p><b class="c-hdr">DAMAGE FORMULA</b><br>
      <code>damage = STR factor &times; variance &times; flank &times; strongBite</code>, minus armor, then &times;0.85 if the target has Chitin, &times;0.8 for Thick Shell from the front, &times;0.6 for Last Stand below 25% HP. STR factor = <b>${dmg[0]} at STR 1</b> to <b>${dmg[1]} at STR 20</b>.${crit ? ` Critical bite: <b>${pc(crit[0])} at PER 1</b> to <b>${pc(crit[1])} at PER 20</b>, damage &times;${critK}, ignores armor.` : ""}<br>
      variance = <b>0.8&ndash;1.2</b> &middot; strongBite = <b>2</b> on a charged bite, else <b>1</b>.<br>
      Max HP = <b>${round(hp[0])} at CON 1</b> to <b>${round(hp[1])} at CON 20</b>. Dodge chance = ${dodgeAgi ? `<b>${pc(dodgeAgi[0])} + ${pc(dodgeAgi[1])} &times; (AGI &minus; attacker AGI)</b>, from <b>0%</b> to <b>${pc(dodgeAgi[2])}</b>` : `<b>${pc(dodge[0])}</b> to <b>${pc(dodge[1])}</b> by its stats (${pc(dodgeW)} PER, ${pc(1 - dodgeW)} AGI), cut by <b>${pc(dodgePer[0])}</b> (attacker PER 1) to <b>${pc(dodgePer[1])}</b> (attacker PER 20) of its value; only a bite it sees can be dodged`} (Learn adds up to 25 more, but only up to ${pc(dodgeMax)} in total; a higher own chance stays).</p>
     <p><b class="c-hdr">ARMOR</b><br>
      Every bite, in a fight or a love bite, loses ${armK ? `a share of its damage by the ARM of the target, a smaller one the stronger the bite is: a bite of 15 loses <b>${[1, 20].map(a => `${pc(1 - armorCut({ arm: a }, 15) / 15)} at ARM ${a}`).join("</b> to <b>")}</b>` : `<b>${arm[0]} at ARM 1</b> to <b>${arm[1]} at ARM 20</b> of the target`}, but keeps at least <b>${pc(1 - armMax)}</b> of its value. Armor comes after STR factor, variance, flank and strongBite, and before Chitin (&times;0.85), Thick Shell (&times;0.8) and Last Stand (&times;0.6). Chitin Polish gives <b>+1 ARM</b> for the next fight.</p>
     <p><b class="c-hdr">FLANK ZONES</b> (angle between the incoming hit and where the target faces \u2014 each zone spans 120&deg;)<br>
      &bull; <b>Front</b> 0&ndash;60&deg; &rarr; <b class="c-money">&times;1</b> &nbsp; &bull; <b>Side</b> 60&ndash;120&deg; &rarr; <b class="c-money">&times;1.5</b> &nbsp; &bull; <b>Rear</b> 120&ndash;180&deg; &rarr; <b class="c-money">&times;2</b></p>
     <p><b class="c-hdr">PERSONALITY</b><br>
      Every bug has one, enemies too; a child takes it from a parent (46 % each) or gets another (8 %).<br>
      ${Object.values(BEH).map(([n, t]) => `&bull; <b>${n}</b>: ${t}.`).join("<br>\n      ")}</p>
     <p><b class="c-hdr">RIVALS</b> (1v1 to 6v6)<br>
      Three enemy teams to choose from: ${RIVALS.map(([n, , , a, z]) => `<b>${n}</b> stat sum in the ${pc(a)}&ndash;${pc(z)} part of the tier`).join("; ")}. Their HP comes from CON like the HP of your bugs. The Magnifier shows their stats. The three stay until you fight.</p>
     <p><b class="c-hdr">MONEY</b><br>
      Base fee by tier T0&ndash;T5: <b class="c-money">${FEE.map(f => "$" + f).join(", ")}</b>. Entry and prize per enemy = base fee of its tier &times; ${RIVALS.map(([n, f, w]) => `<b>${n}</b> ${f} / ${w}`).join(", ")}, MAYHEM, CHAOS, each MC step and Mirror Shard ${RIVALS[1][1]} / ${RIVALS[1][2]}, BOSS 2 / ${BOSS.boss[2]}, RB 2 / ${BOSS.rb[2]}, WB 2 / ${BOSS.wb[2]}. Tutorial fights are free.<br>
      <b>Shop</b>: bugs from the lower part of each tier. A price is the base fee &times; 1.7 for the lowest stat sum of a tier, up to 3.2 for the highest; a new offer after every finished fight. <b>Sell</b> (Shop) pays a quarter of that price.<br>
      <b>Food</b> in the box, paid when a bug eats, by its tier: ${FEE.map(f => "$" + round(f / 10)).join(", ")}. Larvae eat for free. In a fight each drop costs $${DROP_COST} instead.<br>
      <b>Places</b>: every bug, egg, larva and pupa takes 1 of your <b>${boxCap}</b> places. A full box stops mating, breeding and buying. Box Expansion (Shop, Items) adds 1, up to 100; each costs 32 % more. The box itself grows at 50, 75 and 100 places.<br>
      <b>Team sizes</b>: in each tier 2v2 opens after 3 wins of 1v1, 3v3 after 3 wins of 2v2, 6v6 after 3 wins of 3v3.<br>
      <b>No money for any entry</b>: the Booker lets you give up one bug, another one then fights 1v1 for free against Easy of its tier for ${pc(.8)} of the base fee. The last bug can be sold or released (game over).</p>
     <p><b class="c-hdr">ARENAS</b><br>
      Each tier fights in its own place: T0 table, T1 meadow, T2 forest floor, T3 attic, T4 river bank, T5 quarry (look only; the older bug graphics have random backgrounds).</p>
     <p><b class="c-hdr">GROUND</b><br>
      Leaves, moss, fern, clover, petals, paper, pine needles, feathers and down can be walked over: speed &times;<b>${COVER[0]}</b>, and a bug standing in them is seen only from <b>${pc(COVER[1])}</b> of the usual distance (never less than just outside biting reach). Puddles, sand, cobwebs and rubber bands slow to &times;<b>${PUDDLE[0]}</b> and do not hide. All other obstacles are solid.</p>
     <p><b class="c-hdr">FIGHT DROPS</b><br>
      Each costs <b class="c-money">$${DROP_COST}</b>: food (hold a finger in the box, 3 per fight), a fruit or a stick (button under the box, then tap the box, 3 per fight together), and a shake of the box (3 quick taps).<br>
      &bull; <b>${TOSS.fruit.name}</b>: for ${TOSS.fruit.ms / 1e3} s it draws bugs of both teams within ${TOSS.fruit.reach} of their body lengths that are not fighting. It does not heal.<br>
      &bull; <b>${TOSS.stick.name}</b>: for ${TOSS.stick.ms / 1e3} s bugs crossing it have ${pc(TOSS.stick.slow)} of their speed.</p>
     <p><b class="c-hdr">SHRINKING BOX</b><br>
      After <b>${SHRINK[0] / 1e3} s</b> of a fight a piston comes in from the bottom (wide box: from the right) and pushes bugs and obstacles. It takes 1/5 of the box in each of ${SHRINK[1]} steps, one every ${SHRINK[2] / 1e3} s; 1/5 stays free.</p>
     <p><b class="c-hdr">SCIENCE MODE</b> (Settings)<br>
      Adds a toggle row over the box: <b>VIS ABI NAME HP DMG COL</b> \u2014 vision cones, cooldown readouts, names, HP bars, damage numbers and team colours.</p>`
}
function renderMorphWiki() {
const el = $("itab-morph");
const key = [bugTheme, kindsOpen().length].join();
if (el.dataset.done === key) return;
el.dataset.done = key;
const baseCfg = { bodySegments: 2, segmentGradient: 3, bodyLength: 22, bodyWidth: 6, headSize: 4, legLen: 9, headGear: "eyes", headGearSize: 0, mandType: "sickle", mand: 10 };
const row = (title, items) =>
`<div class="mw-title">${title}</div><div class="mw-grid">` +
items.map(([lbl], i) => `<div class="mw-item"><canvas class="mw-cv" data-r="${title}-${i}"></canvas><span style="text-align:center">${lbl}</span></div>`).join("") + "</div>";
const sections = [["Species", KIND_KEYS.map((k, i) => [KIND_LABEL[k] + (k === BOSS_KIND ? "<br>only bosses" : kindOpen(k) ? "" : `<br>🔒 T${KIND_BOSS[k]} boss`), { kind: k, col: i % 6 }])], ...4 === bugTheme ? [
["Colours (each species has 6)", [0, 1, 2, 3, 4, 5].map(i => [`Colour ${i + 1}`, { kind: "n2", col: i }])],
["Cracks (HP left)", [["100 %", 0], ["below 78 %", 1], ["below 50 %", 2], ["below 24 %", 3]].map(([l, i]) => [l, { kind: "n6", col: 1, crack: i }])],
["Jaws (STR)", [1, 10, 20].map(v => [`STR ${v}`, { mand: v }])],
["Width (ARM)", [1, 10, 20].map(v => [`ARM ${v}`, { kind: "n4", bodyWidth: 2 + 9 * (v - 1) / 19 }])],
["Legs (AGI)", [1, 10, 20].map(v => [`AGI ${v}`, { kind: "n37", legLen: 5 + 9 * (v - 1) / 19 }])],
["Antennae (PER)", [1, 10, 20].map(v => [`PER ${v}`, { kind: "n34", headGearSize: floor((v - 1) / 2) }])]
] : [
["Head gear (PER 1 / 20)", GEAR_KEYS.flatMap(g => [0, 9].map(z => [`${GEAR_LABEL[g]} ${z + 1}`, { headGear: g, headGearSize: z }]))],
["Mandibles (STR 20)", MAND_KEYS.map(t => [MAND_LABEL[t], { mandType: t, mand: 20 }])],
["Legs (AGI 20)", LEG_KEYS.map(t => [LEG_LABEL[t], { legType: t, legLen: 14 }])],
["Head size (PER)", [2, 3, 4, 5, 6].map(v => [`Size ${v}`, { headSize: v }])],
["Body (CON \u00d7 STR)", [["Short thin", { bodyLength: 9, bodyWidth: 2 }], ["Mid", { bodyLength: 17, bodyWidth: 6 }], ["Long", { bodyLength: 27, bodyWidth: 6 }], ["Long wide", { bodyLength: 27, bodyWidth: 11 }]]],
["Segment gradient", [1, 2, 3, 4, 5].map(v => [`Grad ${v}`, { segmentGradient: v, bodySegments: 3, bodyLength: 24 }])],
["Legs (AGI)", [5, 9, 14].map(v => [`Len ${v}`, { legLen: v }])]
]];
el.innerHTML = (4 === bugTheme ? '<p>27 species, each in 6 colours. Only the species with a Trait (see Abilities) fight differently. Parents of one species always pass it on, else a child gets the species and colour of one parent (45 % each) or another open one (10 %). Hornbaron is only a boss. A locked species (🔒) opens for all your games after a BOSS win in its tier; until then it is not in the Shop, enemies can have it. Length follows CON, width ARM, antennae PER, legs AGI, jaws STR. The shell cracks as the bug loses HP. The older drawings are in Settings, Bug graphics.</p>' : '<p>Length follows CON, width ARM, head and head gear size PER, legs AGI, mandibles STR. Segments, gradient, gear type, mandible type, leg type and hue are independent; gear, mandible and leg types are inherited.</p>') + sections.map(([t, items]) => row(t, items)).join("");
sections.forEach(([t, items]) => items.forEach(([lbl, mod], i) => {
const cv = el.querySelector(`[data-r="${t}-${i}"]`), ctx = hidpi(cv, 86, 86);
"Species" === t ? (ctx.globalAlpha = kindOpen(mod.kind) ? 1 : .35, drawSpecies(ctx, mod.kind, 86, 86, mod.col)) : drawMorphCentered(ctx, { hue: 140, morph: { ...baseCfg, ...(4 === bugTheme && { kind: "n8", col: 0 }), ...mod } }, 86, 86)
}))
}
