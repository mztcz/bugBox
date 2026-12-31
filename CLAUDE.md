# CLAUDE.md — bugBox

## Projekt
- HTML5 hra o broucích. Veškerý text ve hře i kódu anglicky.
- Uživatel je neprogramátor, pracuje z Android telefonu.
- Rozcestník (sekce File map) určuje, které soubory číst; čti jen ty.
- Podrobnosti herního souboru jsou v `.claude/rules/<soubor>.md` a načtou se samy, když ho otevřeš nástrojem Read. Hledání (Grep) je nenačte, proto před úpravou soubor vždy nejdřív otevři (stačí potřebná část).
- Nástroje v `.claude/` nazývej typovými jmény (hook-…, skill-…, agent-…, tool-…). Soubory ani spouštěcí slova bez odsouhlasení nepřejmenovávej.

## Kód
- **Herní pravidla, čísla, limity, balanc (věci které mají dopad na hráče které hráč potom zažije) měň jen přesně podle zadání. Každou další herní změnu nejdřív navrhni s dopadem a čekej na schválení. Neschválené nedělej!**
- **Všechny věci, které chceš udělat nebo změnit sám od sebe, nejdřív projdi s uživatelem a nech schválit.**
- Vždy ECS architektura, efektivní kód.
- Méně kódu, méně proměnných, méně názvů; stejná hra.
- Sdílené funkce volané z více míst místo mnoha podobných kusů kódu.
- Žádné redundance, duplicity ani mrtvý kód.
- Čti jen nutné části souborů.
- Při každé změně kódu zvyš verzi o +1 minor, po X.99 následuje (X+1).0: `GAME_VERSION` v core.js, řádek 1. Změna jen .md souborů nebo souborů v `.claude/` verzi nemění.
- File map (rozcestník v CLAUDE.md a `.claude/rules/`) měň jen při okp. Změny souborů a symbolů do té doby sbírej v chatu.
- Pokyn „okp“ = samostatná zpráva uživatele „okp“ = konec session: proveď skill skill-okp (.claude/skills/skill-okp/SKILL.md). Novou session nikdy nezakládej, uživatel si ji zakládá sám.
- Smoke test (`node .claude/tool-smoke-test.cjs`) se smí pouštět jenom když uživatel napíše okp. Vlastní jiné testy (např. headless prohlížeč) jsou povolené kdykoliv.
- Uživatele nikdy nežádej, aby četl nebo upravoval kód.
- Před každým měřením, testem nebo botem ověř zadání proti pravidlům hry v kódu (kdo smí do kterého módu, kdy má brouk schopnosti, co se ukládá mezi zápasy). Nereálné scénáře neměř.
- Před každou prací, která podle odhadu potrvá déle než 60 s (měření, testy, boti, větší úpravy kódu), napiš odhad času. Nad 2 min se nejdřív zeptej.
- Měření: nejdřív nejlevnější ukazatel (např. cílení, frekvence schopnosti, dosah) na zhruba 30 soubojích; výhry měř až potom a jen tam, kde se efekt ukázal.
- Měření počítej po dávkách 50 soubojů a skonči, jakmile je výsledek jasný (efekt větší než dvojnásobek šumu, nebo zjevně nulový).
- Když najdeš chybu nebo slepou uličku, rovnou přidej hotový návrh opravy, aby uživatel jen schválil.
- Metody dědičnosti statů jen v inherit.js; hra, záložky i nástroje je odtud načítají, nikdy nekopírují.
- Přejmenování = všude: zobrazený text, id, proměnné, nástroje (`tools/`) i načítaná uložená data. Nikdy jen zobrazený text s jiným názvem v kódu.

## Workflow
- Repo: https://github.com/mztcz/bugBox
- Claude Chat vymýšlí a píše zadání, Claude Code zapisuje do repa. Claude Code: commituj jen změněné soubory, push jen do session větve, žádný pull request. První push nové session větve vždy s nastavením upstreamu (`git push -u origin <větev>`). Klon `--depth 1` sleduje jen main, proto před prvním pushem přidej refspec větve (`git config --add remote.origin.fetch +refs/heads/<větev>:refs/remotes/origin/<větev>`) a po pushi ověř `git rev-parse --abbrev-ref @{u}`; jinak stop hook hlásí „větev nemá remote“. Do main jen přes okp (skill-okp). Commit zpráva: 1. řádek anglicky "vX.Y: nejdůležitější změny pro hráče", 1 prázdný řádek, pak anglický seznam změn od posledního commitu; commit při okp nese seznam změn celé session. Vše na gitu anglicky.
- Víc vláken naráz (paralelní sessions nad stejným main) je běžný stav. Slučování řeší Claude celé sám a na merge se uživatele neptá:
  - Main do session větve slučuj (`git fetch origin main`, `git merge origin/main`; mělký klon nejdřív jednou `git fetch --unshallow origin main`): před první úpravou každého nového úkolu a před každým pushem. Nikdy rebase ani force push.
  - Konflikt: zachovej záměr obou stran. `GAME_VERSION` = vyšší z obou verzí +1 minor. File map (CLAUDE.md a `.claude/rules/`) = změny obou stran. Po sloučení otestuj svou změnu znovu, i když konflikt nenastal.
  - Uživatele se ptej jen tehdy, když dvě vlákna mění stejné herní pravidlo, číslo nebo vzhled na různé hodnoty: popiš obě varianty z pohledu hráče, bez slov o gitu.
  - Verze v session větvi je dočasná (dvě vlákna mohou mít stejnou); konečnou dostane při okp. Když se tím verze změní, napiš to 1 řádkem.
  - Pracuj jen ve své větvi. Větve jiných vláken neupravuj, neslučuj a nemaž.
  - Uživatel mezi vlákny přepíná: každá odpověď musí být srozumitelná sama o sobě. Pod blokem SUM (bez SUM na začátku) napiš 1 řádek „Vlákno: <úkol> · <stav: čeká na tebe / hotovo, zkontroluj a napiš okp / v main>“. Otázky pokládej všechny najednou.
- Po každém pushi do main napiš do odpovědi klikací testovací URL https://mztcz.github.io/bugBox/ a k ní verzi vX.Y, která je v main.
- Po každé změně kódu a pushi do session větve je první řádek odpovědi pod blokem SUM klikací URL `https://raw.githack.com/mztcz/bugBox/<plný hash commitu>/index.html` a k ní verze vX.Y. Hash commitu, ne název větve: obchází cache raw.githack.
- Testovací artefakt https://claude.ai/artifact/DAGsKmWecR1uCaAMeUMhoB jen na požádání: posílej jen soubory změněné od jeho poslední verze, URL zůstává. Odpověď, která ho vytvoří nebo aktualizuje, začíná řádkem: odkaz, verze vX.Y, přibližná cena v tokenech (odhad z velikosti obsahu, který prošel kontextem).
- Claude Chat bez zápisu do repa: hned bez ptaní naklonuj main. Když se `GAME_VERSION` liší od verze, kterou uvede uživatel, napiš to 1 řádkem a pracuj na klonu. Když klon zmizí, naklonuj znovu a zopakuj úpravy session. Když klonování selže, požádej o nahrání jen potřebných souborů.
- Claude Chat dodává jen změněné soubory, každý zvlášť, nikdy .zip. Každý soubor kumulativní = originál + všechny úpravy session. Na požádání testovací build `bugbox-vXX.X.html` (všechny .js a .css vložené do index.html), vytvořený skriptem, ne do repa.

## Odpovědi
- česky, tykej
- Odrážky, číslované; čísla unikátní a rostoucí v rámci celé session.
- Na otázky odpovídej nejdřív doslovně, důsledně a na všechny.
- Stručně, přesně, konzistentně. Žádné vágní informace ani neurčité kvalifikátory bez dat či důvodu.
- Když něco nevíš, napiš "nevím". Ověřená fakta mají prioritu.
- Bez vyzvání neopakuj fakt, frázi ani myšlenku, nevkládej do odpovědí kód, úvahy ani mezikroky!
- Nepoužívej slova: nepřesné, absolutní.
- Před odesláním zkontroluj: shodu osoby, opakování slov, diakritiku, chybějící slovesa, jednotky, logickou konzistenci.
- "vvv" od uživatele = v poslední odpovědi je chyba nebo neověřená informace; zkontroluj celou odpověď, ověř a oprav. Sám "vvv" nikdy nepiš.

## Začátek odpovědi při změně kódu nebo souborů
- Odpověď začíná blokem SUM: řádek "SUM: " + stručný seznam všech úprav kódu za celou session (bez slov velkými písmeny), prázdný řádek, 1–4 věty o změnách od poslední odpovědi, na novém řádku "vX.Y:". Pak URL a verze, pak hlavní text, na konec body sekce Konec každé odpovědi.

## Konec každé odpovědi
2 shrnující věty za celou zprávu (obě věty dohromady max 50 slov)
[proc] = stručný návrh, jak poslední krok udělat jinak a lépe (pokud lze)
[sug] = konkrétní návrh kdykoliv lze něco udělat výrazně lépe, rychleji, stručněji nebo za méně tokenů.
[tip] = když by mohl uživatel promptovat nebo postupovat výrazně lépe  (pokud lze)
[sou] související, [alt] alternativní, [opp] oponující informace.
[b] [c] [d] = tři next-step návrhy v infinitivu, spustitelné zadáním jednoho písmene.
2 shrnující věty jsou výjimka z pravidel o opakování a délce: smí opakovat klíčové informace. Hlavní text odpovědi max 5 řádků; tato sekce se do limitu nepočítá. Podrobnosti ověření (co a proč platí/neplatí) jen na vyžádání.

## File map
Bug life simulator. Plain `<script src>` files, no modules. Everything shares one global scope.
Load order = the order in `index.html`. `main.js` is last and is the only file that runs DOM code at load time
(static bindings, version tag). Other files bind handlers only to elements they build or open at runtime.

### Terms
- One room, one box, one canvas. The global `combatState` decides everything:
  **0** = peaceful box (feeding, mating, dragging), **1** = fighting.
- **box** = the canvas and its bugs, in both combat states.
- **Booker** = the screen where the player picks bugs, mode and tier. File `boo.js`, id `s-boo`.
- **Shop** = buying bugs (tabs T0–T5) and items (tab Items). File `shop.js`, id `s-shop`.
- **items** = ids are indexes in `SHOP_ITEMS`; owned ones in `inv`, armed ones in `armed`.
- **box capacity** = 25 × (`boxLv` + 1) owned bugs + young.
- **modes** (`fightMode`): `1 2 3 6` (NvN), `mayhem`, `chaos`, `mc` (mortal combat), `boss`, `rb` raid boss, `wb` world boss.
- **tier** (`enemyTier` 0–5) = tens of the stat sum (`tierOf`): T0 5–9, T1 10–19 … T5 50–60.
- **unlocks** (`tierOpen` = T ≤ `tierMax`): winning a `boss` fight of tier T opens T+1.
- **game won** = first `boss` win at T5 of a game: GAME WON screen.
- **Pure / Dev** (`dev`, saved) = normal game / developer game without locks and money limits.
- **stats** 1–20; formulas run linearly from stat 1 to stat 20 (`statLin`), thresholds (5+, PER hunt tiers, achievements) use the same stat. Stat sum max 60.

### Router: area → file
Details and symbols of each file: `.claude/rules/<file>.md` (e.g. `shop.js.md`).
- `index.html` — markup: screens, buttons, overlays, top bars
- `style.css` — colours, fonts, sizes, spacing, card grid (very long lines: only `grep -o`)
- `core.js` — version (line 1), math helpers, stat order, sound effects, music
- `state.js` — fight rules `RULES`, save / load, new game, unlocks, Dev flag
- `achievements.js` — tutorial, achievements, toasts on unlock, record updates
- `records.js` — Records screen, play time, GAME OVER / GAME WON
- `bug.js` — bug object, names, stats, tiers, value, roles
- `inherit.js` — stat inheritance methods (only place)
- `abilities.js` — ability list, bites, armor, crit, dodge, death
- `cards.js` — bug cards, HP bars, toast, blocked flash
- `screens.js` — screen switching, info tabs, money display
- `morph.js` — bug body shapes, head gear, legs, palettes
- `drawbug.js` — drawing one bug, thumbnails, leg phase
- `render.js` — what is drawn each frame: food, young, HP bars, HUD, damage numbers
- `bg.js` — box background art
- `beetle-art.js` — drawings of the 27 species
- `beetle-gl.js` — WebGL renderer
- `beetle.js` — species: choice, inheritance, legs, bite, death look
- `fightgl.js` — fight drawing in WebGL, loading screen
- `obst-art.js` — obstacle pictures
- `obst.js` — obstacle types, shapes, hitboxes
- `box.js` — box canvas, world size, zoom, Science HUD, spawning
- `shop.js` — Shop, items, inventory, expeditions
- `lab.js` — Lab: Breed, Tree, Sim, NEW BUG! screen
- `boo.js` — Booker: modes, tiers, team picking
- `fight.js` — enemies, bosses, entry fee, prizes, fight start / end, result
- `combatai.js` — fight AI, targeting, ability firing, boss AI
- `move.js` — acts, walking, turning, feeding, collisions, walls
- `mate.js` — mating, love bites, eggs, larvae, pupae
- `ecs.js` — entity system, draw order
- `loop.js` — simulation loop, speed, slow motion, shake, fight drop-in
- `input.js` — touch: hit-testing, dragging, pinch zoom, held bug card
- `main.js` — static bindings, Settings, intro, audio start
- `dz.js` — bug designer
- `wiki.js` — Info / Morphology / Abilities texts
- Saved data (localStorage): `.claude/rules/saved-data.md`

### Naming rules
- `SCREAMING_SNAKE_CASE` — constants that never change.
- `camelCase` — variables and functions.
- **stats** = a single bug's `con str arm agi per` and HP.
  Cross-game totals are **records**. One game's unlocks are **achievements**.
- ECS components: `bug pos vel walk team combat food obstacle young shell pop mark`,
  read with `C.pos.get(entity)`, listed with `ecsQuery("bug","pos")`.
  Fields of `pos`, `walk`, `vel`: `.claude/rules/ecs-components.md`.
- **act** = what a bug does now, one timer: `walk.act` + `walk.actT`.
  Set only with `setAct`. Values: `.claude/rules/ecs-components.md`.
- Mating checks HP.
- Teams: `0` = player, `1` = enemy.

### Running it
Open `index.html` (relative paths, no build step); on-screen crash reporter = red bar at the bottom.

### Tool files
Read `.claude/rules/tools.md` before running or changing a tool.
- **tool-smoke-test** `.claude/tool-smoke-test.cjs` — only at okp
- **hook-context-compress**, **hook-okp-start**, **hook-okp-block** `.claude/settings.json`
- **skill-okp** `.claude/skills/skill-okp/SKILL.md` — only when the user writes "okp"
- **agent-skoukni-kod** `.claude/agents/agent-skoukni-kod.md` — only when the user writes "skoukniKod"
- **tool-fight-sim** `.claude/tool-fight-sim.cjs` — fight simulator (balance)
- **tool-bot-play** `.claude/tool-bot-play.cjs` — bot playing whole games
- **tool-rodokmen** `tools/Tool-rodokmen.html` — the Lab alone; test `tools/Tool-rodokmen-test.cjs`
- **tool-stat-explain** `tools/Tool-stat-explain.html` — animated diagram: what each stat does
- **tool-beetles** `tools/Tool-beetles.html` — test page: species and objects
