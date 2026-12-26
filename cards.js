function hpColor(frac) {
const p = clamp(frac, 0, 1) * 100;
return p >= 75 ? "#00ff66" : p >= 50 ? "#cccc22" : p >= 25 ? "#cc7722" : "#cc3333"
}
const hpBar = frac => `<div style="width:60%;margin-left:25%;height:3px;border:1px solid #555566;background:#0a0a12;"><div class="hpb" style="width:${clamp(frac, 0, 1) * 100}%;height:100%;background:${hpColor(frac)};"></div></div>`;
function abilLine(b, dead) {
const col = dead ? "#555" : "#c8f";
const txt = (b.abilities && b.abilities.length) ? b.abilities.map(id => "\u2b22" + ABILITIES[id].name).join(" ") : "";
return `<div class="card-abils" style="color:${col};">${txt}</div>`
}
function drawHpBar(p, frac, r, col) {
const c = boxCx, w = 20, h = 3, x = p.x - w / 2, y = p.y - r - 8;
c.fillStyle = "#0a0a12", c.fillRect(x, y, w, h);
c.strokeStyle = "#555566", c.lineWidth = 1, c.strokeRect(x, y, w, h);
c.fillStyle = col || hpColor(frac), c.fillRect(x, y, w * clamp(frac, 0, 1), h)
}
function bugCardBody(o) {
const img = `<div style="flex-shrink:0;align-self:flex-start;">${o.showHp ? hpBar(o.dead ? 0 : o.hpFrac) : ""}<div class="card-img" id="${o.imgId}"></div></div>`,
s = round(statSum(o.statsObj)), t = tierOf(s),
c = o.dead ? "#555" : TIER_COL[t],
info = `<div class="card-info"><div class="card-line" style="color:${c}">T${t} ${o.statsObj.role}</div><div class="card-line">${o.line3}</div></div>`;
// name + info left, HP bar + image right, both from the card top
return `<div class="card-head"><div style="flex:1;min-width:0;align-self:flex-start;"><div class="card-name" style="color:#fff">${o.name} <span style="color:${c}">${'<span class="sx">★</span>'.repeat(starsOf(s))}</span><span class="card-lbl"></span></div>${info}</div>${img}</div>${statBars(o.statsObj, { dead: !!o.dead })}${abilLine(o.abilB, o.dead)}`
}
function makeBugCard(o) {
const div = document.createElement("div");
div.className = "card", div.bug = o.img;
o.style && (div.style = o.style);
div.innerHTML = bugCardBody(o);
const ph = div.querySelector("#" + o.imgId);
if (ph) { const cv = bugCardH(o.img, o.imgW, o.imgH); ph.appendChild(cv), cv.style.margin = "0" }
return div
}
// owned bug card: Booker, held bug in the peaceful box, Lab (labCard)
const bugCard = (b, pre, style) => makeBugCard({ name: b.name, line3: gkfLine(b), statsObj: b, abilB: b, dead: !1, showHp: !0, hpFrac: hpFrac(b), imgId: pre + b.id, img: b, style });
// bug(s) killed in the Lab: sound, achievements, Last loss
const culled = name => (SFX.die(), achieve("cull"), achieve("kill"), run.end = name + " culled");
// Lab card with the kill (skull) button; holding the skull 0.5 s = opts.onHold
function labCard(bug, opts) {
opts = opts || {};
const div = bugCard(bug, "lc-ph-" + (opts.uid || "") + "-", "position:relative;" + (opts.extraStyle || ""));
const phEl = div.querySelector(".card-img");
const infoEl = div.querySelector(".card-info");
infoEl.style.position = "relative";
infoEl.style.minHeight = "3rem";
const skullWrap = document.createElement("div");
skullWrap.style = "display:none;align-items:center;justify-content:center;cursor:pointer;position:absolute;inset:0;z-index:2;border:1px solid #2a2a4a;background:#0a0a12;box-sizing:border-box;";
skullWrap.innerHTML = '<span style="font-size:2rem;">💀</span>';
infoEl.appendChild(skullWrap);
const infoKids = () => Array.from(infoEl.children).filter(k => k !== skullWrap);
if (phEl) {
phEl.style.cursor = "pointer";
const bc = phEl.firstChild;
bc.onclick = ev => {
if (ev.stopPropagation(), killPh === phEl) return closeKill(), void flashBlocked(div);
closeKill(), killPh = phEl, flashBlocked(div);
infoKids().forEach(k => k.style.visibility = "hidden"), skullWrap.style.display = "flex";
killPhClose = () => { infoKids().forEach(k => k.style.visibility = ""), skullWrap.style.display = "none" };
opts.onImgTap && opts.onImgTap(div)
}
}
let holdSk = 0;
skullWrap.onpointerdown = e => { e.stopPropagation(), clearTimeout(holdSk), opts.onHold && (holdSk = setTimeout(() => (closeKill(), opts.onHold()), 500)) };
skullWrap.onpointerup = skullWrap.onpointercancel = skullWrap.onpointerleave = () => clearTimeout(holdSk);
skullWrap.onclick = e2 => {
// the release after a hold also clicks: the skull is closed by then
if (e2.stopPropagation(), killPh !== phEl) return;
flashBlocked(div), culled(bug.name), setTimeout(() => {
killPh = null, killPhClose = null;
opts.onKill && opts.onKill(div)
}, 150)
};
return div
}
function freezeCardAsGone(div) {
div.classList.remove("card-sel", "card-sel2", "blocked-fill", "blocked-fade");
delete div.dataset.bid;
div.dataset.gone = "1", div.style.cursor = "default";
const fixedW = div.offsetWidth, fixedH = div.offsetHeight;
div.style.width = fixedW + "px", div.style.height = fixedH + "px", div.style.boxSizing = "border-box";
div.innerHTML = '<div style="font-size:.9rem;color:#445;text-align:center;padding:' + max(0, (fixedH - 20) / 2) + 'px 0;">— gone —</div>'
}
function gkfLine(b) { return `G${b.gen} L${b.line || b.gen} \u00b7 K${b.killsTotal||0}/F${b.fights||0}${b.mated || b.juv ? `<br><span style="color:#c8f;">${b.mated ? "mated" : "young"}</span>` : ""}${b.away ? `<br><span style="color:#fa4;">away ${b.away}</span>` : ""}${b.fx ? "<br>" + (b.fx.str ? "🥩" : "") + (b.fx.pol ? "🛡️" : "") : ""}` }
let fow = 0, killPh = null, killPhClose = null;
function toggleFow() { fow = fow ? 0 : 1, syncFowBtn(), syncHud(!0) }
function syncFowBtn() {
inspected == null && (fow = 0);
const el = $("bt-fow");
const show = inspected != null;
el.style.display = show ? "" : "none";
show && el.classList.toggle("prim", !!fow)
}
const entOf = b => ecsQuery("bug").find(en => C.bug.get(en) === b);
function liveHp(b) {
const cb = C.combat.get(entOf(b));
return cb ? [cb.dead ? 0 : max(1, round(cb.curHp)), cb.maxHp] : [round(b.curHp == null ? maxHpOf(b) : b.curHp), maxHpOf(b)]
}
// every frame: HP bars of the held card and the result cards follow the live HP (bugs of earlier MC steps are not in the box: kept)
const liveBars = () => document.querySelectorAll("#hold-card .card, #res-body .card").forEach(d => {
if (entOf(d.bug) == null) return;
const [hp, mhp] = liveHp(d.bug), s = d.querySelector(".hpb").style;
s.width = 100 * hp / mhp + "%", s.background = hpColor(hp / mhp)
});
function inspectLine(b) {
const [hp, mhp] = liveHp(b);
return `${b.name} | Gen${b.gen} | K${b.killsTotal||0}/F${b.fights||0} | ` +
SK.map((k, i) => `<span style="color:#44ff88;font-size:.9rem;">${SN[i]}:${round(b[k])}</span>`).join(" ") + ` <span style="color:#888;font-size:.9rem;">(${statSum(b)})</span>` +
` | <span style="color:${hp>=mhp?"#44ff88":"#ff5555"};">${hp}/${mhp}</span> ${hp > 0 ? C.walk.get(entOf(b))?.act ?? "" : "Dead"} | Style: ${TURN_STYLES[turnStyleOf(b)][0]}` +
abilTags(b)
}
let toastQ = [], toastBot = 96;
const toastLbl = (el = $("toast")) => (el.textContent = toastQ[0], el.style.boxShadow = toastQ.slice(1, 4).map((_, i) => (i = 3 * i + 3, `${i}px ${-i}px 0 -1px #0d0d2a,${i}px ${-i}px 0 #3a3aff`)).join() || "none");
function toast(m) { toastQ.push(m) > 1 ? toastLbl() : toastNext() }
function toastNext() {
const el = $("toast"), r = $("box-canvas").getBoundingClientRect();
r.height && (toastBot = innerHeight - r.bottom + 10), el.style.bottom = toastBot + "px";
toastLbl(), el.classList.add("show"), setTimeout(() => (el.classList.remove("show"), setTimeout(() => (toastQ.shift(), toastQ.length && toastNext()), 300)), 2000)
}
// blocked tap: blue flash + lock sound + optional toast
const blocked = (div, msg) => (flashBlocked(div), SFX.lock(), msg && toast(msg));
// full-screen colour flash fading out in 0.35 s (new tier)
function screenFlash(col) {
const d = document.createElement("div");
d.style = `position:fixed;inset:0;background:${col};opacity:.6;pointer-events:none;z-index:450;transition:opacity .35s`, document.body.appendChild(d);
requestAnimationFrame(() => requestAnimationFrame(() => d.style.opacity = 0)), setTimeout(() => d.remove(), 400)
}
function flashBlocked(div, ms = 0) {
div.classList.remove("blocked-fade"), div.classList.add("card-sel2", "blocked-fill"), setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
div.classList.add("blocked-fade"), div.classList.remove("blocked-fill", "card-sel2")
})), ms), setTimeout(() => {
div.classList.remove("card-sel2", "blocked-fill", "blocked-fade")
}, ms + 350)
}
