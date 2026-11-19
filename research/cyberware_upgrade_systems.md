# Cyberware / Augmentation Customization and Slot-Based Upgrade Systems

Research date: 2026-11-19. Search budget was about 15 tool calls. Fandom wikis (cyberpunk.fandom.com, shadowrun.fandom.com) returned HTTP 402, and VGC returned 403, so several primary pages could not be read in full. Many figures below come from search-result summaries of guide sites; each one is tagged with its source. Treat guide-site numbers as "reported", not "verified".

## Q1. What limits customization, and why do those limits create interesting choices?

### Takeaway
Almost every system pairs a **shared budget** with a **body/chassis-specific slot**. The budget can be capacity, essence, tonnage, EN load, Praxis or grid area. The slot rule is "one per location" or "fits this shape". Interesting choices appear when the budget is tighter than the slots, and when you can go **over budget for a continuous, visible penalty** instead of being blocked outright (CP2077 Edgerunner, AC6 arm overload, Deus Ex MD overclock).

### Cited Findings
**Cyberpunk 2077 2.0 / Phantom Liberty (Sept 2023)**
- 2.0 replaced attribute requirements with a single Cyberware Capacity limit. Each implant costs a different amount of capacity, and higher tiers cost more — [Shacknews patch notes](https://www.shacknews.com/article/137150/cyberpunk-2077-update-2-patch-notes); [Sportskeeda](https://sportskeeda.com/esports/cyberpunk-2077-phantom-liberty-2-0-what-cyberware-capacity-increase-it)
- Implants are "attuned" to an attribute. A higher attribute makes the implant's bonus stronger, so attributes scale ware instead of gating it — [Game8](https://game8.co/games/Cyberpunk-2077/archives/427124); [Shacknews how-to](https://shacknews.com/article/137236/how-to-increase-cyberware-capacity-cyberpunk-2077)
- Ways to gain capacity: levels and the Engineer skill (reportedly +5 at Engineering 10 and +10 at 30), random Capacity Shard drops, and the Renaissance Punk perk (+4 per attribute at 9 or higher) — [Shacknews how-to](https://shacknews.com/article/137236/how-to-increase-cyberware-capacity-cyberpunk-2077); [Gamer Guides shards](https://gamerguides.com/cyberpunk-2077/guide/cyberware-and-armor/cyberware/cyberware-capacity-shards-how-to-increase-cyberware-capacity-in-patch-2-0)
- After a respec, V has 24 capacity. That is one guide's figure; I found no sourced starting value for a new character — [Shacknews how-to](https://shacknews.com/article/137236/how-to-increase-cyberware-capacity-cyberpunk-2077)
- **Edgerunner perk (overcapacity):** requires Technical Ability 20 and License to Chrome. It allows up to +50 capacity over the limit at −0.5% max health per point over, reportedly capped at −25%. Twinfinite also reports a +0.1% chance per point over to enter a "Fury" state on kills; I found that figure in only one source — [Fextralife Edgerunner](https://cyberpunk2077.wiki.fextralife.com/Edgerunner); [ProGameGuides](https://progameguides.com/cyberpunk-2077/how-to-exceed-cyberware-capacity-limit-in-cyberpunk-2077-2-0); [Twinfinite](https://twinfinite.net/guides/all-edgerunners-perks-cyberpunk-2077-2-0-update/)
- Players weigh Edgerunner against Renaissance Punk, which gives capacity "without making you easier to kill" — [Gamer Guides](https://gamerguides.com/cyberpunk-2077/guide/cyberware-and-armor/cyberware/cyberware-capacity-shards-how-to-increase-cyberware-capacity-in-patch-2-0); [Steam discussion](https://steamcommunity.com/app/1091500/discussions/0/3875967769031983972)
- Quest director Paweł Sasko (VGC interview, reported via search snippet) said the capacity perk lets you push ware further "at the expense of some downsides". PC Gamer frames the 2.0 overhaul around "believability" — [VGC](https://www.videogameschronicle.com/features/cyberpunks-expansion-totally-overhauls-the-original-game) (403, not read in full); [PC Gamer](https://pcgamer.com/as-cdpr-resurrected-cyberpunk-2077-it-focused-on-one-word-believability)
- PC Gamer's Morgan Park called revamped cyberware 2.0's "single best change" (headline, 19 Sept 2023; body not retrievable) — [PC Gamer](https://pcgamer.com/cyberpunk-2077-20s-single-best-change-is-letting-me-become-a-chromed-up-cyborg)

**Shadowrun (tabletop and CRPGs)**
- Essence is the budget: characters start at 6, and each implant permanently lowers it (Dragonfall wiki). Swapping in a lower-essence grade does not refund essence; the difference becomes a "buffer" for future ware — [Dragonfall cyberware wiki](https://shadowrun-series.fandom.com/wiki/Shadowrun:_Dragonfall_Cyberware)
- Dragonfall example prices: datajack 0.5 Essence / ¥500. A player notes that +1 AP costs 0.5 Essence and ¥15,000 — [Dragonfall wiki](https://shadowrun-series.fandom.com/wiki/Shadowrun:_Dragonfall_Cyberware); [Steam comments](https://steamcommunity.com/sharedfiles/filedetails/comments/166836800)

**Cyberpunk RED (tabletop)**
- Each install rolls listed Humanity Loss dice and subtracts the result from Humanity. EMP is the tens digit of Humanity, so heavy chrome erodes social and empathy ability. Removal restores half the loss (rounded down) and needs the same facility tier as installation (fan handbook citing Core Rulebook pp. 228–231) — [CRPH Humanity](https://crph.pages.dev/Player-Handbook/Progression/Humanity)
- Humanity Loss is the same regardless of quality tier, so better ware costs more money but no less humanity — [CRPH](https://crph.pages.dev/Player-Handbook/Progression/Humanity)
- Creation-time loss is a flat number; a later install is a dice roll. Example: Reinforced Cyberlimb Upgrade costs 3 at creation and 1d6 later (Black Chrome) — [Fantasy Grounds docs](https://fantasygroundsunity.atlassian.net/wiki/spaces/FGCP/pages/2140766288/Cyberpunk+RED+Cyberware); [Cyberpunk Wiki](https://cyberpunk.fandom.com/wiki/Reinforced_Cyberlimb_Upgrade)
- Optional Mission Kit rules add monthly environmental Humanity loss and incident loss (for example 1d6 for a first kill) — [CRPH](https://crph.pages.dev/Player-Handbook/Progression/Humanity)

**Deus Ex: Mankind Divided (2016)**
- Experimental augs are bought with Praxis but raise a system "overclock" meter. In the red you lose health and get glitches. To fix it you permanently disable another aug, so it is a hard sacrifice. Praxis cost per experimental aug conflicts between sources (1 vs 2 Praxis) — [Gamepressure](https://www.gamepressure.com/deusexmankinddivided/experimental-augmentations/z7918e); [Deus Ex wiki: Focus Enhancement](https://deusex.fandom.com/wiki/Focus_Enhancement); [Shacknews guide](https://shacknews.com/article/96443/deus-ex-mankind-divided-walkthrough-and-guide-praxis-points-crafting-augmentation)

**Armored Core VI (2023)**
- Three load budgets: Total Load against the legs' Load Limit, Arms Load Limit for arm weapons, and EN Load. Exceeding Load Limit or EN Load blocks sortie (a hard stop). Exceeding Arms Load only degrades tracking and recoil (soft penalty). The Weight Control OS tuning reportedly bypasses the overweight block — [Dot Esports](https://dotesports.com/armored-core/news/armored-core-6-difference-between-total-load-and-arm-load-explained); [Prima](https://primagames.com/gaming/armored-core-6-all-detailed-ac-stat-and-part-spec-terms-explained); [Fextralife](https://armoredcore6.wiki.fextralife.com/Stats)
- Fixes cascade: stronger arms are heavier and draw more power, so solving one limit pressures the others — [GamesRadar](https://www.gamesradar.com/armored-core-6-weight-load-overencumbered)

**BattleTech / MechWarrior Online**
- Two separate budgets, tonnage and critical slots, plus hardpoint type per location. Engine, gyro and actuators take crits first — [MWO Dev Blog 6](https://smallcdn.mwomercs.com/news/2012/04/193-dev-blog-6-mechlab); [MWO wiki Mech Lab](https://mwo.fandom.com/wiki/Mech_Lab)

**System Shock 2 (1999)**
- Cyber modules are an earned currency spent at upgrade units on stats and skills. OS upgrades are rare one-time perks. Example: Tank gives +5 HP (+10 in the 25th Anniversary Remaster) — [Gamebanshee](https://gamebanshee.com/systemshock2/osupgrades.php); [Wikipedia](https://en.wikipedia.com/wiki/System_Shock_2)

### Inferences
- The richest pattern for a repair shop is **multiple coupled budgets** (AC6 weight/EN, BattleTech tons/crits). A stronger actuator raises torque but also weight, power draw and heat, so one requirement pulls on others.
- **Soft limits beat hard limits for decision-making.** The penalty scales per point over (CP2077: 0.5% HP per point; AC6 arm overload: worse tracking), so "how far over is worth it" becomes the choice. That maps directly onto overtuning ±% with failure risk.
- Humanity in Cyberpunk RED is attached to the **person**, not the part. In a shop game, the customer's body (tolerance, humanity, existing ware) can be the budget the player spends on their behalf, which creates ethical tension.

### Gaps
- Exact CP2077 2.0 capacity cost per tier (T1–T5++) and slot counts per body part: the Fandom wiki was blocked.
- Pre-2.0 CP2077 (attribute-gated cyberware, rarity colors): not researched due to budget.
- Neuropozyne in HR/MD: one passing mention; no gameplay role found. Neuropozyne is lore in HR, where augmented people need it to prevent rejection; that is unverified here.

## Q2. How are trade-offs expressed numerically?

### Takeaway
Most systems use multiplicative grade modifiers (Shadowrun) or a linear "cost per point over" (CP2077 Edgerunner), plus physical side stats such as weight, heat and crit slots that attach to every gain.

### Cited Findings
- **Shadowrun 5e grade table**, as Essence / Availability / Cost: Used ×1.25 / −4 / ×0.75; Standard ×1.0 / +0 / ×1; Alphaware ×0.8 / +2 / ×1.2; Betaware ×0.7 / +4 / ×1.5; Deltaware ×0.5 / +8 / ×2.5. Beta and delta are not available at character creation — [SR5 Core via fliphtml5](https://fliphtml5.com/ctvpr/btoo/SR5_Core_Rulebook/453) (search summary)
- SR4 uses the same essence multipliers but steeper cost (Alpha ×2, Beta ×4, Delta ×10). Do not mix editions — [SR4 corebook p.305 (search summary)](https://gitea-lukarin.duckdns.org/lukas/server-admin-panel/media/branch/feature/move-to-svelte/assets/shadowrun/Shadowrun-4E-Corebook-p305.pdf)
- **CP2077 Edgerunner**: +1 capacity over the limit costs −0.5% max HP (up to −25%) and, per Twinfinite, +0.1% Fury chance on kill — sources in Q1.
- **MWO heat sinks**: a single heat sink costs 1 ton and 1 crit. A double heat sink has the same weight and dissipates 2× the heat but costs 3 crits. A medium laser takes 1 crit and a large laser 2. Endo-Steel saves weight but costs 14 crits (forum guide) — [MWO Dev Blog 6](https://smallcdn.mwomercs.com/news/2012/04/193-dev-blog-6-mechlab); [MWO forum guide](https://mwomercs.com/forums/topic/66144-mech-building-guide-101/nextunread)
- **Tarkov**: ergonomics drives ADS speed and aim stamina. Weight also slows ADS and drains stamina. Stocks and grips usually raise ergonomics and lower recoil, while big scopes add weight. A third-party "Evo Ergo" analysis claims a +6 ergo part can perform like −7 ergo once weight is counted (AI-generated summary; low confidence). The 1.0.4.5 attachment rework (2026) changed recoil and suppressor values — [Tarkov wiki Performance modifiers](https://escapefromtarkov.fandom.com/wiki/Performance_modifiers); [gist.ly summary](https://gist.ly/youtube-summarizer/optimizing-weapon-modding-in-tarkov-predict-ads-speed-minimize-recoil); [dtgre 2026 meta](https://www.dtgre.com/2026/05/escape-from-tarkov-best-weapons-2026-meta-guide.html)
- **Cyberpunk RED prices** (fan catalog, not official): cyberarm Poor 100eb / Standard 500eb / Excellent 1000eb — [Neon Red catalog (Scribd)](https://www.scribd.com/document/643087946/Neon-Red-Catalog-001)

### Inferences
- A clear template for the shop: **main stat + secondary cost**, each as a small integer. Example: actuator tuning +10% torque leads to +x heat or current and +y% failure chance. Shadowrun shows that a 4–5-step grade ladder of simple multipliers is enough to make whole economies.
- The Tarkov "Evo Ergo" lesson: hidden stat interactions frustrate players. Show the combined effect (the final torque value against the requirement) rather than making players compute it.

### Gaps
- Exact Tarkov per-attachment numbers, and Borderlands part-to-stat mapping: not retrieved.

## Q3. How are quality tiers and used/grey-market parts modeled?

### Takeaway
Shadowrun is the reference model. "Used" is a real grade: cheaper (×0.75 cost) and easier to get (−4 availability), but costing more essence (×1.25). Availability and legality are a separate axis from quality.

### Cited Findings
- SR5 Used grade: Essence ×1.25, Avail −4, Cost ×0.75 — [SR5 Core (fliphtml5)](https://fliphtml5.com/ctvpr/btoo/SR5_Core_Rulebook/453)
- High grades raise availability (Delta +8), which gates them by time and connections, not only money — same source.
- CP2077 2.0 collapsed rarity colors into Tiers 1–5 (plus ++ variants) and lets cyberware be upgraded with crafting components — [Sportskeeda](https://sportskeeda.com/esports/cyberpunk-2077-phantom-liberty-2-0-what-cyberware-capacity-increase-it); [Den of Geek](https://www.denofgeek.com/games/cyberpunk-2077-2-0-biggest-changes-whats-new-update-patch-notes/)
- Cyberpunk RED quality (Poor/Standard/Excellent) changes price but not Humanity loss — [CRPH](https://crph.pages.dev/Player-Handbook/Progression/Humanity); [Neon Red catalog](https://www.scribd.com/document/643087946/Neon-Red-Catalog-001)

### Inferences
- For a repair stall, condition % already behaves like Shadowrun's Used grade. Make low-condition parts cheap and available but carry a body or failure cost (more heat, more failure chance, more "tolerance" consumed), so stock choice becomes a real decision.
- A separate legality flag (Shadowrun R/F) can create customer-side risk: a gray-market part meets the spec cheaply, but some customers (cops, corp employees) refuse it or attract trouble.

### Gaps
- Shadowrun legality codes (R = Restricted, F = Forbidden) and their gameplay effect: the wiki was blocked, so this is not sourced here.

## Q4. How is the customization UI presented, and what feels good or bad?

### Takeaway
Spatial UIs (grids, body silhouettes) turn budgeting into a visible puzzle. Players like this at first, but it can become tedium. Ghostrunner 2 dropped its Tetris grid for drag-and-drop.

### Cited Findings
- Ghostrunner (2020): upgrades are tetromino-shaped modules on a "motherboard" grid that expands with Memory Shards — [TechRaptor review](https://Techraptor.net/gaming/reviews/ghostrunner-review); [Ghostrunner wiki mirror](https://cf-inc.shapes.inc/fandom/ghostrunner/abilities-and-upgrades)
- Ghostrunner 2 (2023) replaced the Tetris grid with "a more straightforward drag-and-drop system", up to 20 chip slots — [Gamer Guides GR2 review](https://gamerguides.com/ghostrunner-2/review)
- Dredge: Black Salt Games replaced a plain inventory list that "didn't really contribute to gameplay" with a spatial grid. A developer says "everything revolved around that spatial inventory". An interviewer, not the developer, compares it to RE4 — [Game Developer (Gamasutra)](https://gamasutra.com/design/trawling-in-the-deep-how-black-salt-games-made-spooky-fishing-rpg-i-dredge-i-); [AusGamers](https://www.ausgamers.com/features/read/3646015); [Well Played](https://www.well-played.com.au/black-salt-games-on-night-fishing-and-cosmic-horror-in-dredge/)
- Backpack Battles: adjacency is the core. Items show star-marked cells that need specific neighbors. A diamond marks a second effect type, and usually an item fills only one star of another item. Potions next to weapons cut cooldown — [Backpack Battles wiki](https://backpackbattles.wiki.gg/wiki/Game_Mechanics); [PC Gamer](https://pcgamer.com/games/arrange-your-items-to-optimize-your-fights-in-asynchronous-autobattler-backpack-battles)
- BattleTech/MWO mech lab: you choose where on the chassis components go, limited by crit slots, tonnage and hardpoint type — [MWO Dev Blog 6](https://smallcdn.mwomercs.com/news/2012/04/193-dev-blog-6-mechlab)
- CP2077 2.0 shows the capacity number on the cyberware screen, alongside the body-part slot layout — [Shacknews how-to](https://shacknews.com/article/137236/how-to-increase-cyberware-capacity-cyberpunk-2077)

### Inferences
- A cyber-arm "part board" with fixed sockets (shoulder, elbow, wrist actuator, grip, sensor) plus one shared budget bar (power or heat) is closer to MechLab than to a Tetris grid. That fits "meet requirement X" jobs better than free-form packing.
- Adjacency (Backpack Battles stars) maps naturally to cyber parts: a cooling module next to an overtuned actuator lowers its failure risk.
- Ghostrunner 2's retreat suggests spatial puzzles should be short and per-job (one customer, one limb), not a persistent inventory to re-sort.

### Gaps
- RE4 attaché case, Dredge's damaged-hull slots (hull damage disabling grid cells), and Diablo/PoE sockets: no sourced details retrieved.
- No sourced player-reception data for the CP2077 ripperdoc UI.

## Q5. What do players find fun or frustrating? Designer commentary

### Takeaway
Players reward systems where pushing past a limit is allowed but costs something visible (Edgerunner, overclock). Friction comes from hidden math, random-only progression (capacity shards), and hard sacrifices without undo (Deus Ex MD's permanent disable).

### Cited Findings
- 2.0 cyberware called the "single best change" — [PC Gamer, 19 Sept 2023](https://pcgamer.com/cyberpunk-2077-20s-single-best-change-is-letting-me-become-a-chromed-up-cyborg)
- Capacity shards are almost always random drops with no guaranteed source — [Shacknews how-to](https://shacknews.com/article/137236/how-to-increase-cyberware-capacity-cyberpunk-2077)
- Community debate over whether the Edgerunner HP penalty is worth it — [Steam discussion](https://steamcommunity.com/app/1091500/discussions/0/3875967769031983972); [Gamer Guides](https://gamerguides.com/cyberpunk-2077/guide/cyberware-and-armor/cyberware/cyberware-capacity-shards-how-to-increase-cyberware-capacity-in-patch-2-0)
- A r/cyberpunkred Medtech analysis thread argues that Cyberpunk RED cyberware is "full of fun choices" — [Reddit mirror](https://lr.sudovanilla.org/r/cyberpunkred/comments/1frl3cv/analysis_cyberwares_are_full_of_fun_choices_to) (title only; not read)
- A Deus Ex MD guide notes the overclock trade-off forces permanent deactivation — [Gamepressure](https://www.gamepressure.com/deusexmankinddivided/experimental-augmentations/z7918e)

### Inferences
- Lessons for the stall game:
  1. Each customer job should be **requirement plus budget plus body tolerance**, for example a dock worker who needs wrist torque ≥ 55, has a ¥ budget and has 2 free power units.
  2. Allow overtuning as a **soft limit with a scaled per-point risk**, shown as a number (Edgerunner model), not a hidden roll.
  3. Use **grade multipliers** for condition and source (new, refurbished, used, gray-market), Shadowrun-style, with legality as a separate axis.
  4. Give each gain a **coupled cost** (heat, current, weight), MechLab-style, so "just max torque" is never free.
  5. **Consequences come back**: an overtuned arm fails later and the customer returns. This is the shop-side version of Cyberpunk RED's humanity loss and Deus Ex's glitches.
  6. Show the final stat against the requirement live while tuning, to avoid Tarkov-style hidden math.

### Gaps
- CDPR interview text (Sasko/VGC, Matyasik) could not be read in full. Eidos Montreal commentary on overclock, R. Talsorian and Catalyst designer notes, GDC talks: none located within budget.
- Crossout, Kerbal, Borderlands, and pre-2.0 CP2077 reception were not covered.
