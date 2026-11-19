# Vehicle and Mechanical Repair Simulation Games: How Repair, Diagnosis, Part Replacement and Tuning Create Fun

Research date: 2026-11-19. 16 tool calls were used, so coverage is uneven. Car Mechanic Simulator (CMS) 2021/2026 and Pacific Drive are well sourced. My Summer Car and Gunsmith Simulator are thinly sourced. Car For Sale Simulator, Jalopy, Mon Bazou, and the Tank/Train/Plane/Motorcycle Mechanic Simulator titles were barely covered or not covered at all (see Gaps).

## Q1. Core loop and job length

### Takeaway
CMS uses a fixed order-based loop: take an order, diagnose, disassemble, replace or repair parts, reassemble, hand over. Reviewers say this loop gets tedious after about a dozen repairs. Pacific Drive puts repair inside a roguelike run loop: drive into the Zone, the car takes damage and picks up quirks, then you go back to the garage to fix and upgrade.

### Cited Findings
- CMS 2021's loop is described as a "rigid puzzle formula" of repeatedly removing and reinstalling parts. It becomes tedious after about a dozen repairs; it is "engaging mainly at the start" and later "tedious, repetitive, and simply boring". Score: 7.0 — [Gamepressure CMS 2021 review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- Early CMS 2021 work centers on brakes, fluids and timing, and some jobs require disassembling nearly the whole car — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- Story quests differ from side quests only by their text description, and the economy mainly adds grind — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- CMS 2026: a Steam page exists (app 4307740) with a planned 2026 release. Store listings disagree on the date (PS Store says 6/2026; one aggregator says 2026-12-31). No critic reviews were found. Announced additions are co-op, a modular engine system, and a day-night cycle that affects order timing. An April 2026 demo preview called it "more streamlined" and noted a soft-lock risk when the player does not follow the prompt exactly — [Steam](https://store.steampowered.com/app/4307740); [PS Store](https://store.playstation.com/en-us/concept/10020040); [Sirus Gaming demo impressions](https://sirusgaming.com/car-mechanic-simulator-2026-demo-impressions/); [gry-online](https://www.gry-online.pl/gry/car-mechanic-simulator-2026/z27146)
- Pacific Drive: Ironwood thinks of the car "as a character", and repeated habitual actions plus personification "build that relationship" (Alex Dracott, creative director, 2022-11-01) — [Game Developer](https://gamedeveloper.com/design/the-secret-sauce-of-pacific-drive-s-spooky-vibes-maintaining-your-car)

### Inferences
- An order-based repair loop needs variety from somewhere other than the fault list itself. Gamepressure's "a dozen repairs" is a rough upper bound on how long a fixed procedure stays fresh.
- Pacific Drive's lesson: when the repaired object is something the player owns and depends on (in your game, possibly the stall's own tools or the player's own cyberware), repair becomes attachment rather than a chore.

### Gaps
- No source gave average minutes per CMS order.
- Sales figures for CMS 2021 / Pacific Drive were not retrieved.

## Q2. How the player learns what is broken (is diagnosis a real puzzle?)

### Takeaway
CMS layers several sources of information: a color-coded examination mode, dedicated tools for each subsystem, a test path, a test drive, and on harder difficulties parts listed as "not discovered". In practice this is mostly a coverage exercise: pick the right tool for each subsystem and the red parts appear. It is not a deduction puzzle. Pacific Drive's Tinker Station is a genuine deduction puzzle with a guess limit.

### Cited Findings
- CMS 2021 examination mode: hold interact on a part group. Colors: white = unexamined, green = fine, yellow/orange = worn, red = replace now. It only covers suspension, exhaust and engine; rust seen during disassembly also marks damage — [Gamepressure diagnostics guide](https://www.gamepressure.com/car-mechanic-simulator-2021/malfunction-diagnostics/z1ebf4)
- Difficulty controls information: Easy shows the full list of parts to fix. On Normal/Expert some or all parts appear as "part not discovered" and must be found by removal. Some damage, such as inside the engine block, only shows after dismantling — [Gamepressure diagnostics](https://www.gamepressure.com/car-mechanic-simulator-2021/malfunction-diagnostics/z1ebf4)
- CMS 2021 tool-to-subsystem mapping and prices: OBD Scanner 1,500 CR (spark plugs, ignition coils, catalysts, ABS, ECU; needs a compatible port, so modern cars only); Compression Tester 300 CR (crankshaft, pistons/conrods, block, rings); Electronic Multimeter 150 CR (battery, alternator, starter, cooling fan, fuses, relays); Tire Tread Tester 150 CR; Fuel Pressure Tester 300 CR (fuel pump, filter, common rail); Test Path 10,000 CR (garage expansion; on-screen gas/brake prompts; reports braking, suspension, bushings, wheel and light alignment) — [Gamepressure diagnostics](https://www.gamepressure.com/car-mechanic-simulator-2021/malfunction-diagnostics/z1ebf4)
- CMS 2026 keeps the same toolset and adds: a Drain Tool; a Test Drive "required for parts the other methods can't examine"; a Dyno showing measured vs factory power with a Gain/Lose figure; a Car Status parts tab listing each part's condition % and Installed/Not Installed/Damaged. Examination mode names the tool a part needs. Skills: "First Glance" (auto-examines parts you approach) and "Visual Inspection" (faster examination) — [MagicGameWorld CMS 2026 diagnostic guide, 2026-03-30](https://www.magicgameworld.com/car-mechanic-simulator-2026-diagnostic-tools-and-examination-guide/)
- Gamepressure praises visual inspection as "the cornerstone of diagnosis" — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- Pacific Drive quirks: random behaviors triggered by a specific action (e.g. opening a door, turning on the radio), ranging from barely noticeable to "downright malicious". Diagnosis follows the template "When [part] does [action], [part] does [behavior]": four columns, 8 guesses per run. A wrong guess shows "BAD GUESS – x/4 CORRECT"; a correct diagnosis refunds the guess. Investigator Module shows which slots are right. Analysis Module spends Anchor Energy to confirm one slot: 0.5 kLIM, +0.5 per further use, 5 kLIM to fully diagnose one quirk. Each upgrade adds a guess. The recommended method is to change one control at a time in the garage, then use the test track. Some quirks distort the fuel/battery gauges, so readings must be cross-checked. Accessibility toggles: unlimited guesses, free hints, quirk frequency — [Pacific Drive wiki: Quirks](https://pacificdrive.wiki/view/Quirks)
- Quirk examples given by guides/devs: the hood pops open unexpectedly; the radio changes station when you turn; real-world inspiration such as headlights switching on above a certain speed on gravel — [GamesRadar interview](https://www.gamesradar.com/how-pacific-drive-developer-ironwood-merged-cars-music-and-mystery-to-make-a-motoring-roguelike); [Game Developer](https://gamedeveloper.com/design/the-secret-sauce-of-pacific-drive-s-spooky-vibes-maintaining-your-car)
- Ironwood does not want to penalize players who don't know which tool to use; they should be able to join in as the car "starts making strange noises" — [Game Developer](https://gamedeveloper.com/design/the-secret-sauce-of-pacific-drive-s-spooky-vibes-maintaining-your-car)
- My Summer Car: engines can overheat, pistons can break and fluids can leak, so players troubleshoot themselves. There are no tutorials; players complain about the lack of guidance — [Vaporlens My Summer Car](https://vaporlens.app/app/516750/my_summer_car); [Destructoid](https://www.destructoid.com/how-to-build-a-working-car-in-my-summer-car/)

### Inferences
- Your multimeter-plus-spec-sheet step resembles CMS's tool-per-subsystem design. Without a deduction layer it risks becoming "measure everything, replace what is out of spec". Pacific Drive's structured hypothesis ("when X does Y, Z does W") plus a limited guess budget and partial-feedback upgrades is a strong, transferable template. Example: "when the customer grips (trigger), the wrist servo (part) jitters (behavior)", with the customer's symptom as the clue.
- CMS hides information through difficulty ("not discovered" parts). In your game, which modules are hidden behind the cover could likewise scale with difficulty.
- Paying for each tool (CMS prices from 150 to 10,000 CR) turns diagnosis capability into progression. The magnifier and multimeter could likewise unlock as upgrades.

### Gaps
- No primary source (dev postmortem) explains how CMS generates faults for each order.

## Q3. How parts are modeled (condition, repair bench, new vs used)

### Takeaway
CMS models each part as a condition %, shown as a color in examination. Worn parts can be repaired on a bench with a chance of success driven by the Renovator skill (there is a minimum condition threshold), or replaced with new parts bought from a shop. Parts are model-specific: a near-identical part from another model cannot be fitted. Pacific Drive uses fixed slots and a durability bar, with cross-part buffs.

### Cited Findings
- CMS 2021 Renovator skill: unlocks part repair and raises the instant repair chance by 2–15% across its levels — [Gamepressure skills](https://www.gamepressure.com/car-mechanic-simulator-2021/skills/z4ebf7)
- A player forum claims parts under 15% cannot be repaired; another player reports a 21% part also missing from the repair list. Anecdotal — [Steam discussion](https://steamcommunity.com/app/1190000/discussions/0/5503948370867658728)
- A CMS 2018 thread reports that a 95% repair chance did not reliably produce a usable condition (2018, not 2021) — [Steam CMS 2018 discussion](https://steamcommunity.com/app/645630/discussions/0/1470840994975374061)
- A gameplay.tips guide claims a 60% full-repair chance at Renovator level 6; the game version is unclear, so this is unverified — [gameplay.tips](https://gameplay.tips/guides/12705-car-mechanic-simulator-2021.html)
- Compatibility: you can forget a rubber bushing, but you cannot install a similar part from another model — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- CMS 2026 shows each part's condition % in the Car Status tab — [MagicGameWorld](https://www.magicgameworld.com/car-mechanic-simulator-2026-diagnostic-tools-and-examination-guide/)
- Pacific Drive car slots: 5 panels, 5 doors, 2 bumpers, 2 headlights, 4 tires, 1 engine, plus seats/racks; the chassis cannot be damaged. An intact hood protects the engine. Installed parts can give defensive buffs to adjacent parts. Expansion racks are crafted (e.g. side rack 2 steel sheet) — [Pacific Drive wiki: Car](https://pacificdrive.wiki/view/Car)

### Inferences
- Your formula (base value × condition % × tune %) is close to CMS, plus a tuning layer that CMS only exposes through the Dyno (gain/loss vs factory power). Showing a "measured vs spec, gain/loss" readout after a test run, Dyno-style, gives immediate payoff for tuning.
- A probabilistic bench repair with a skill-driven chance and a minimum-condition floor (CMS, roughly 15%) creates a meaningful choice: buy new vs gamble on refurbishing. The CMS 2018 complaint about a "95% chance" still failing shows that displayed odds must feel honest.
- Pacific Drive's adjacent-part buffs suggest one way to link modules: in a prosthetic, a worn joint could stress the neighboring servo.

### Gaps
- New vs used part price ratios in CMS (e.g. the used-parts shop, the junkyard) were not retrieved.
- Quality tiers/brands (CMS tuning parts) were not researched in depth.

## Q4. Economy, progression, failure costs

### Takeaway
CMS progression is XP → skill points (with escalating costs) plus purchased tools and garage expansions. Its economy is criticized mainly as grind. Pacific Drive ties progression to crafting resources and anchor energy, which also pays for diagnosis hints.

### Cited Findings
- CMS 2021 skills: Runner (+2–7% move speed), Renovator (repair, +2–15% chance), Fast Hands (+10–75% screw speed), Strong Arms (+10–55% assembly speed), Regular Customer (5–15% store discount, lower parking fees, can estimate a car's value, 25% lootbox chance after an order), Eagle Eye (−0.05 to −0.15 s examination time). Points come from orders/levels. Unlocking costs 1 point, each further upgrade costs 1 more than the last (the 6th costs 6), with 6 levels per skill — [Gamepressure skills](https://www.gamepressure.com/car-mechanic-simulator-2021/skills/z4ebf7)
- The sandbox mode ("no orders, no financial restrictions") is available from the start; the reviewer regrets that this undercuts the career mode — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- Car collecting and barn-find restoration motivate long play: "the desire to build a collection" holds attention "through dozens of identical repairs"; restoring a rusty Pontiac Trans Am from a barn was "quite rewarding" — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- My Summer Car's permadeath, which loses save progress, is a common complaint — [Vaporlens](https://vaporlens.app/app/516750/my_summer_car)
- Car Dealer Simulator (Steam app 2404880; possibly what "Car For Sale" searches resolve to): "Very Positive" across about 7,098 reviews. The store page advises staying firm in price haggling and notes that not all purchased cars work. This is a secondhand search summary and was not verified on the page — [Steam app 2404880](https://store.steampowered.com/app/2404880/)

### Inferences
- Most CMS skills speed things up (screwing, examination, movement), which shows the developers themselves treat the physical steps as friction to be reduced over time. Plan for your unscrew/open steps to get faster or be automated later.
- The Regular Customer "estimate car value" skill is a model for unlocking appraisal information, which suits your used-parts pricing.
- Long-term goals (a collection, restorations) are what carry players through repetitive jobs. A cyberware equivalent: a personal project build or a rare-part collection.

### Gaps
- Comeback-with-failure mechanics (customers returning) were not found in any source; CMS does not appear to have them. The failure consequences in CMS orders (e.g. order rating/pay penalties for leftover broken parts) were not verified.
- Car For Sale Simulator 2023: only SEO blogs were found and their claims conflict; no reliable mechanics data.

## Q5. Fighting repetition, tactile feel, and player reception

### Takeaway
Across these games, praise centers on detail and satisfying disassembly, and the dominant complaint is repetition. CMS's interactions are criticized as mostly clicks with trivial mini-games. Gunsmith Simulator gets the same "satisfying but repetitive" verdict.

### Cited Findings
- CMS 2021 interaction is a "game of clicks". Mini-games are "generally trivial": seized screws need only one extra click. Some spots show animations "of questionable quality" where interaction would help. Even across car models, "everything is based on the same formula" — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- A CMS 2021 reviewer wants more of My Summer Car's realism in assembling from individual parts — [Gamepressure review](https://www.gamepressure.com/editorials/reviews/car-mechanic-simulator-2021-review/zf46e)
- My Summer Car: "stubbornly authentic", and it will "spit a first-time player back out before the engine even turns over" — [GameGeeker](https://gamegeeker.com/games/my-summer-car/review?market=HK)
- Gunsmith Simulator (early access from July 2023, later full release): praised for disassembly that is "extremely detailed, down to the smallest parts" and for satisfying assembly/disassembly; criticized for repetitive cleaning/disassembly grind, tedious unnecessary disassembly, and limited gun variety — [Hooked Gamers](https://hookedgamers.com/pc/gunsmith_simulator/review/article-2580.html); [Vaporlens Gunsmith](https://vaporlens.app/app/1101120/gunsmith_simulator/stats/analysis); [gamebrain](https://gamebrain.co/game/gunsmith-simulator-prologue); [Goblins and Ghouls EA review](https://goblinsandghouls.com/taking-aim-at-gunsmith-simulator-an-honest-review-in-early-access/)
- Pacific Drive: quirks the player can live with or fix give the car personality, and the AI companion comments on them sarcastically over the radio. Ironwood aims for Top Gear-style approachability and makes core parts "not hard to swap out" — [GamesRadar](https://www.gamesradar.com/how-pacific-drive-developer-ironwood-merged-cars-music-and-mystery-to-make-a-motoring-roguelike); [Game Developer](https://gamedeveloper.com/design/the-secret-sauce-of-pacific-drive-s-spooky-vibes-maintaining-your-car)
- Pacific Drive's internal Unreal blueprint "IA_Internal_Soul" tracks quirks and all car stats, which Dracott calls "the central repository for all things 'car'" — [Game Developer](https://www.gamedeveloper.com/design/did-you-know-the-car-in-pacific-drive-has-a-soul-)

### Inferences — lessons for the cyberware repair stall
1. **Diagnosis as deduction, not coverage.** Give each fault a trigger → part → behavior chain that the customer's symptom only partly reveals (Pacific Drive). Make measurement a way to confirm a hypothesis, with a cost or a limited budget, instead of a free scan of everything (CMS).
2. **Partial-feedback hints as upgrades.** Pacific Drive's "x/4 correct" feedback and paid single-slot reveals are a good model for magnifier/multimeter upgrades.
3. **Keep physical steps short, or let them shorten.** CMS skills mostly speed up screwing and examination, and reviewers call one-extra-click mini-games trivial. Either make unscrewing meaningful (e.g. a wrong bit strips the screw and lowers condition) or let it accelerate with progression.
4. **Honest probabilities.** Bench repair with a visible success chance and a minimum-condition floor works, but displayed odds must match outcomes (CMS 2018 complaint).
5. **Long-term goals beyond orders.** Collections and restorations (CMS barn finds) carry players through repetitive orders. Consider a personal build or regulars whose cyberware you keep up over time.
6. **Personality from faults.** Quirk-like behaviors such as "the arm twitches when the customer laughs" make each job a story, not a checklist.
7. **Accessibility toggles.** Pacific Drive's free-guess and free-hint options avoid the My Summer Car problem of no guidance and harsh punishment.
8. **Customer comebacks.** Your post-repair failure-return mechanic does not appear in the sources reviewed, which makes it a potential differentiator. Tie it to visible causes (a used part's condition, an out-of-spec tune) so it reads as fair.

### Gaps
- Jalopy, Mon Bazou, Workshop Simulator, Gun Club VR, Tank/Train/Plane/Motorcycle Mechanic Simulator, Diesel Brothers: not researched within the call budget. A Vaporlens page for Tank Mechanic Simulator exists ([link](https://vaporlens.app/app/407130/tank_mechanic_simulator)) but was not fetched.
- No Steam review percentage/count for CMS 2021 or Pacific Drive was retrieved (Vaporlens had no CMS 2021 analysis).
- Reddit sentiment was not sampled.
- No GDC talk or postmortem from Red Dot Games or Amistech was found.
