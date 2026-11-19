# Design theory: why job, repair and craft simulators are fun, and how they avoid tedium

Scope: design thinking from talks, essays, papers and developer interviews, applied to a cyberpunk cyberware repair stall (diagnose, measure, replace; parts economy; customers; 7-day rent; packet-analysis job). Research date: 2026-11-19. Each source's date is given where known. Most talk material comes from write-ups, not transcripts. Those cases are marked.

---

## 1. Why do people enjoy simulators of mundane work?

### Takeaway
The strongest evidence points to three things. The work is idealized, with setup, mess and friction removed so only the satisfying core is left. Feedback is instant and visible, with a clear before/after. And there is a clear path to competence, which real work often lacks. Self-determination theory (competence, autonomy) is the main academic framework. Direct empirical evidence on job simulators specifically is thin: one large Oxford study found small mood gains from PowerWash Simulator.

### Cited Findings
- **The idea came from removing the real-world friction.** FuturLab CEO Kirsty Rigden enjoyed actually power-washing her patio, but "all the set-up and mess quickly took away from that." The game came from that observation and from Reddit power-washing videos. — [Shacknews interview](https://shacknews.com/article/131441/powerwash-simulator-developer-interview); [FuturLab: how did PowerWash Simulator come to be](https://www.futurlab.co.uk/news/world-intellectual-property-day-how-did-powerwash-simulator-come-to-be)
- **The goal was to copy how the videos feel, not how the job works.** The design director said the game aims to "replicate the satisfaction of watching those videos" rather than simulate power washing. Power and pipe management were left out on purpose. "Anticipation and payoff contribute a great deal to the satisfaction experienced." — [80.lv, Dan Chequer interview, 22 Jan 2024](https://80.lv/articles/level-design-of-powerwash-simulator)
- **"Satisfying" is the word players use most.** FuturLab says it was exactly what they were aiming for. The design priority was to "keep everything else out of the way of the player." — [Kotaku, PowerWash devs on making cleaning fun](https://kotaku.com/powerwash-sim-devs-on-making-cleaning-fun-advanced-cro-1847319502)
- **Self-determination theory.** Ryan, Rigby and Przybylski (2006, *Motivation and Emotion*) ran four studies. Felt autonomy and competence in a game predicted enjoyment, preference and well-being change. The paper also links these to intuitive controls and presence. — [Paper PDF (rochester.edu)](https://www.rochester.edu/warner/lida/wp-content/uploads/2022/11/02bfe513dd59366750000000.pdf); [CSDT PENS page](https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/)
- **The PENS scale has a validation caveat.** A later study (Int. J. Human-Computer Studies vol. 118) found that "competence" and "intuitive controls" load as one construct. In practice, smooth controls and feeling competent may be the same thing. — [PENS questionnaire repository](https://game-evaluation.github.io/questionnaires/repository/pens.html)
- **Clear paths to success, unlike real work.** An NTU lecturer said work-sim games "offer clear pathways to success," compared with ambiguous feedback at work. Other commentators point to control and low cognitive load ("like slow TV"). This is journalism quoting academics, not research findings. — [NTU news](https://ntu.edu.sg/sss/news-events/news/detail/stressed-out-workers-are-'moonlighting'); [The Spinoff, Jan 2022](https://thespinoff.co.nz/society/19-01-2022/escaping-escapism-the-rise-of-mundane-simulator-games)
- **A critical view.** Vice argues these games present an idealized version of work: efficient, productive, and always winnable. — [Vice](https://www.vice.com/en/article/why-do-we-play-video-games-that-simulate-work)
- **Empirical data: the Oxford PowerWash study (25 Sep 2024).** 67,328 sessions from 8,695 players in 39 countries. The model predicts that 72.1% of players are likely to get a mood lift, mostly within the first 15 minutes. The effect is small, and the authors call causality "tentative at best." 72% is a modelled estimate, not a count of players. — [Oxford news release](https://www.ox.ac.uk/news/2024-09-25-new-study-reveals-positive-mood-changes-during-video-game-play); [PC Gamer](https://www.pcgamer.com/games/sim/oxford-study-finds-that-playing-powerwash-simulator-improves-mood-though-not-as-much-as-sex)
- **Shop sims need two systems that feed each other.** Recettear is the benchmark because shop and dungeon each feed the other: "what you do in one system will impact your options in the other." The author finds pure-sim shops with timers "hollow," and says Moonlighter's shop is shallow because it is gated by the dungeon. — [Game Developer, Josh Bycer, 20 Jul 2018](https://gamedeveloper.com/design/the-appeal-of-the-shop-simulator-genre)

### Inferences
- For the repair stall, the "power-washing video" equivalent is probably the before/after of a broken limb working again. A good test is whether a 10-second clip of a repair would be satisfying to watch with no context.
- Cut real-world friction that adds no decisions, like PowerWash cutting pipes and power. Keep friction that creates a choice (which test to run, which part to buy). Remove friction that is only chores (walking to a shelf, menu navigation).
- The packet-analysis job is the second system that can make the stall less "hollow." It should feed the repair loop, and the repair loop should feed it back (for example, packet jobs reveal fault patterns or supplier prices, and repairs unlock packet jobs). It should not run in parallel with no connection.

### Gaps
- No peer-reviewed study specifically on why players like job simulators was found. One UC Irvine dissertation appeared, but only its table of contents was visible. I used SDT as a general framework.
- No developer interviews were found on the appeal of Euro Truck Simulator, Lawn Mowing Simulator or House Flipper.

---

## 2. Restoration, "oddly satisfying" feedback and game feel (juice)

### Takeaway
Satisfaction comes from contrast, from "completion pings" at the level of each part, and from tight, immediate audio and visual feedback. Many small layered effects add up to the feel, more than any single effect. Clarity has to come first: the player must be able to see what is dirty or broken.

### Cited Findings
- **Core variables.** PowerWash's design rests on three relationships: pressure, range and coverage. Every tool changes their mix, and the player chooses their own method toward a fixed end state. — [80.lv, 2024](https://80.lv/articles/level-design-of-powerwash-simulator)
- **Each part has its own completion cue.** Each washable element triggers a visual and audio cue when finished. Elements are split along the edges players expect, and their names include where they are ("Front Door," "Upper Wall Trim") to help find the last dirty patches. — [80.lv, 2024](https://80.lv/articles/level-design-of-powerwash-simulator)
- **Contrast is a design priority.** A patio table was recoloured from dark grey to cream so the dirt would show. Vehicle undersides were made invisible so players would not wonder whether they needed cleaning. — [80.lv, 2024](https://80.lv/articles/level-design-of-powerwash-simulator)
- **Layered dirt.** Tougher grime sits under easier dirt, which requires upgrades as the career progresses. New dirt types (rust on the vintage car) decided where a level goes in the campaign. — [80.lv, 2024](https://80.lv/articles/level-design-of-powerwash-simulator); [Kotaku](https://kotaku.com/powerwash-sim-devs-on-making-cleaning-fun-advanced-cro-1847319502)
- **A Little to the Left (Game Developer, 15 Feb 2022).** On mouse-over, every object grows, lifts and tilts to show it can be moved. Snapping hints at weight and friction. Sounds come from everyday life (paper sliding, dials ticking, glass, metal, wood). Music is kept for achievements. Each object generally has one verb. Puzzles are built from verbs (tilt, drag, sort) applied to household nouns. — [Game Developer](https://www.gamedeveloper.com/design/the-methodical-catharsis-of-tidying-in-a-little-to-the-left)
- **Unpacking (GDC 2022).** More than 14,000 foley files. The pick-up animation is one frame long, so a slow sound "felt laggy," and the team kept sound timing tight so it felt tactile. — [Game Developer: auditory tales from Unpacking](https://www.gamedeveloper.com/marketing/auditory-tales-from-the-making-of-zen-puzzler-unpacking)
- **"Juice it or Lose it" (Jonasson and Purho, 2012).** They turned a plain Breakout clone into a game that feels great only by layering feedback (squash and stretch, particles, small screenshake, sound), without adding mechanics. Each tweak alone is minor; the effect is cumulative. Sources disagree on the venue (Nordic Game vs GDC Europe 2012). — [GDC Vault](https://gdcvault.com/play/1016487/contactUs); [summary](https://gamejuice.pages.dev/articles/juice-it-or-lose-it-lessons)
- **"The Art of Screenshake" (Jan Willem Nijman, Vlambeer, around 2013).** It asks why one game feels great and a similar one feels terrible. It covers screenshake, hit-stop and slow motion, particles and sound. Venue and date vary between sources. — [summary, rpgplayground](https://rpgplayground.com/research-making-a-juicy-game/)
- **Counterpoint.** Folmer Kelly's "Don't Juice It or Lose It" argues that heavy polish can cost immersion. — [same summary](https://rpgplayground.com/research-making-a-juicy-game/)

### Inferences
- **Repair juice for cyberware:** a small lift and highlight on mouse-over for every removable part. Screws that click and rotate. Connectors that snap in with a sound matched to the material. A short power-up sequence (LEDs, finger twitch) when a fixed part is reconnected. A "ping" for each subsystem, like PowerWash's elements, with named locations.
- **Make fault states easy to see:** corrosion, scorch and fluid leaks should contrast strongly with clean metal. Avoid hidden areas the player might wonder about.
- **Keep the verbs per part small (one or two).** Escalate by adding new fault types, like PowerWash's dirt types, not new UI.
- In a web game, budget for audio latency. The Unpacking lesson is that sound must land on the same frame as the action.

### Gaps
- I found no primary transcripts of Swink's *Game Feel* (2008) or of the juice talks. The points above come from summaries.
- I found no sources about restoration specifically in Car Mechanic Simulator or House Flipper.

---

## 3. Competence, mastery, flow, and the repetition problem

### Takeaway
Fun lasts as long as the player is still learning a pattern. Once the pattern is mastered, it gets boring. So a repair loop that becomes "measure everything, replace the red one" will run out of fun exactly when the player has solved it. The cure is to keep changing what has to be learned (new rules, faults and constraints) and to layer in story so that repeating the loop is itself rewarded.

### Cited Findings
- **Koster: boredom follows mastery.** His 2003 Austin keynote says players stay with a game until they master its pattern, and then it becomes boring. *A Theory of Fun* (2004) says "Fun from games arises out of mastery." The popular line "fun is just another word for learning" is a commentator's paraphrase. — [Koster 2003 keynote PDF](https://www.raphkoster.com/wp-content/uploads/2026/07/Austin-Game-Conference-2003-Keynote-Theory-of-Fun.pdf); [Theory of Fun PDF excerpt](https://www.raphkoster.com/gaming/atof/theoryoffun.pdf)
- **Koster's "atomic theory of fun"** discusses reward variability as a way to keep interest and reduce "farming." — [raphkoster.com](https://www.raphkoster.com/?p=4090)
- **Daniel Cook's loops and arcs (secondary summaries only).** Loops are repeated actions that build mastery. Arcs are authored content that is consumed. Players burn out on repeating arcs, and chaining arcs creates a "content treadmill." — [Mechanics of Magic sketchnote](https://mechanicsofmagic.com/2022/05/04/sketchnote-loops-and-arcs-2/); [course slide PDF](https://mechanicsofmagic.com/wp-content/uploads/2022/04/5_3-Sketchnote.pdf)
- **"Players will optimize the fun out of a game."** The Golden Idol designers cite this saying to explain why they changed their validation system. Players brute-forced whole-scroll checks. — [Game Developer, 1 Nov 2022](https://gamedeveloper.com/design/case-of-the-golden-idol)
- **Hades: story told through repetition.** The goal was to "take the pain out of dying and having to restart." Story moves forward through a persistent structure, like the meta-upgrades in roguelikes. Events are picked from weighted pools based on state (for example, meeting a character while low on health), so their order varies. "Reactivity has always been a goal of our narrative design." — [Game Developer, 13 Feb 2020](https://gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death)
- **Kasavin's working method:** "What would these characters talk about and what would they notice? Add those interactions." He warns that the event connections were hard to manage without a visualization tool. — [GameSpot](https://gamespot.com/articles/hades-writer-explains-script-philosophy-after-player-discovers-incredible-detail/1100-6482650/)
- **A Little to the Left prefers short, focused, varied puzzles** over long repetition. Each puzzle should "deliver on its promise." — [Game Developer, 2022](https://www.gamedeveloper.com/design/the-methodical-catharsis-of-tidying-in-a-little-to-the-left)

### Inferences
- **A mechanical repair loop is a mastered pattern.** If "measure all, replace red" always works, the player has solved the game. Possible ways to break the dominant strategy:
  1. Make measurements cost something (time, consumables, customer patience), so measuring everything is not free.
  2. Add faults where the red reading is a symptom, not the cause. Replacing the red part fails, or the fault comes back on day N+2.
  3. Add a new fault class or rule every day or two, so the pattern has to be relearned. See Papers, Please in section 5.
  4. Add customer constraints (a budget, "keep the original part," "must be done before the shift") that change which repair is correct.
- **Hades-style reactivity for regulars:** customers who return should remember the part you fitted, comment on it, or come back because of it. This turns repeated repairs into story progress.
- **Build a tool to see narrative and event links early,** given Kasavin's warning about managing them.

### Gaps
- I found no primary Lostgarden text by Daniel Cook. The loops-and-arcs points are secondary.
- I found no transcript of a flow (Csikszentmihalyi) analysis applied to job sims.

---

## 4. Diagnosis and troubleshooting as gameplay (deduction, information as a resource)

### Takeaway
Detective-game design has the clearest transferable principles. The player must make the deduction themselves; the game must not hand it over. Validation should come only after the player commits, and it can be partial ("two or fewer wrong"). Wrong guesses should cost a little, enough to stop brute force but not so much that testing a hypothesis gets punished. Show only the information needed for the answer plus deliberate misdirection. Multiple-choice "pretend detection" removes the deduction itself.

### Cited Findings
- **Three pillars (Antony de Fault, Film Stories, 11 Nov 2021):**
  1. Deductions must be validated, and never before the player inputs them.
  2. The player must feel ownership; a larger possibility space feels more personal.
  3. Investigation is research: exploring information, eliminating options, testing hypotheses.
  Wrong deductions should be cheap (a small loss of time or resources). "Three strikes" only suits small possibility spaces. Where only one attempt is allowed, prefer a worse outcome over a fail state. — [Film Stories](https://filmstories.co.uk/features/the-three-pillars-of-investigative-gameplay/)
- **The Case of the Golden Idol (Game Developer, 1 Nov 2022):** Checking the whole answer as right or wrong frustrated players, and brute force was easy. The fix was the indicator "two or fewer slots are incorrect." Rich, lived-in scenes overwhelmed players, so they cut down to "only… contents that were either necessary to the solution or create interesting misdirections." Clues that gave the answer away were hidden. Several clue paths can lead to the same conclusion. "Pretend detective games" that offer three options "deny the player the actual act of deduction." Free-text parsers frustrate too, so they used a middle ground: fill-in slots with grammatical context. 5-7 rounds of playtesting were needed, because designers can't judge difficulty when they know the answers. — [Game Developer](https://gamedeveloper.com/design/case-of-the-golden-idol)
- **Obra Dinn (from a secondary analysis):** the game confirms identities only in batches of three correct, so single guesses cannot be brute-forced. — [GCORES analysis (Chinese)](https://www.gcores.com/articles/108794)
- **Mark Brown (Game Maker's Toolkit) sorts detective games** into deduction, contradiction and investigation types, and calls validation the genre's most important part. — [summary](https://gameindustrylibrary.com/documents/what-makes-a-great-detective-game-by-mark-brown)
- **Information flow as a mechanic.** The Secret Hitler designer argues the best mechanics "balance or change the flow of information." In social deduction games, information is traded against other resources. — [Medium, Maranges](https://medium.com/@tommygents/hidden-information-in-secret-hitler-f71d0251ee82); [Medium](https://medium.com/@zaxayon/on-games-part-2-social-deduction-games-cf4212740a92)
- **Jon Ingold (inkle)** wrote that the "deduction mechanic" means linking facts to produce new conclusions that move the story forward, and that it is rarely done well. Seen in search snippets only; the page returned 403. — [inkle, "Elementary, my dear Watson"](https://medium.com/@inklestudios/elementary-my-dear-watson-dc4a7c7e45af)
- **Meier: information and pacing.** Err "on the side of providing the player with too much information." Unexpected results from familiar inputs are disorienting. Stacked complex decisions make players feel out of control. — [Game Developer, 7 Mar 2012](https://www.gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions)

### Inferences
- **Map deduction-game principles onto the repair loop:**
  - *Hypothesis first:* the customer's symptom ("my hand shakes when it's cold," "the grip drops after 10 minutes") should narrow the candidates. Each measurement costs time or a consumable, so the player picks which test to run instead of running all of them.
  - *Validation after commitment:* the player declares a diagnosis or does the replacement, then the system responds. Partial feedback ("the tremor is reduced but not gone") works like Golden Idol's "two or fewer wrong" and allows refining without brute force.
  - *Cheap but real cost for wrong guesses:* a wasted part, lost time, or a slightly less happy customer. Never a game over.
  - *Misdirection by design:* multi-cause faults (a worn bearing plus a bad firmware setting), red readings that are downstream effects, and used parts that read fine but fail later.
  - *Avoid "pretend diagnosis":* don't show three candidate faults to pick from. Let the player choose where to measure and what to swap.
  - *Meier's caveat:* the tools and readings themselves should be clear and consistent. The difficulty should come from inferring the cause, not from a confusing UI.
- **Packet analysis can use the same validation design:** the player marks the suspicious packets or field, and the game reports how many are wrong without saying which.

### Gaps
- I found no specific Thinky Direct or Thinky Games talk on diagnostic mechanics.
- I found no Lucas Pope primary talk transcript on Obra Dinn deduction design; the 2018 GDC Twitch talk is covered only by summaries — [Game Developer](https://gamedeveloper.com/design/watch-lucas-pope-discuss-the-making-of-i-return-of-the-obra-dinn-i-).
- I found no developer interview on diagnosis design in Car Mechanic Simulator. A consumer review says CMS 2021 added "more diagnosis," but it is unreliable — [GameGeeker](https://gamegeeker.com/games/car-mechanic-simulator-2021/review?country=US).

---

## 5. Meaningful choice, economy and trade-offs; avoiding repetition through escalation; delayed consequences

### Takeaway
Meier's framework gives the test for a choice: it needs a trade-off, it must depend on the situation, its consequences must last, and the player must have enough information. Papers, Please is the canonical job sim for rule escalation and economic pressure. It adds rules day by day, sets money against morality, ties pay to a family that has to be fed, and mixes scripted and randomized encounters. Developer-written postmortems on shop-economy tuning are scarce.

### Cited Findings
- **Meier, GDC 2012 "Interesting Decisions"** (write-up by Leigh Alexander, 7 Mar 2012):
  - Uninteresting choices are ones you make at random or always the same way (always picking the first option).
  - Interesting choices involve a trade-off, are situational ("Good decisions are situational"), and persist.
  - Decision types: risk vs reward, short vs long term, expressing a play style, customization.
  - Give feedback: "The worst thing you can do is just move on."
  - Manage pacing between overwhelming and boring.
  - About a third of tested ideas get cut.
  — [Game Developer](https://www.gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions); [GDC Vault video](https://gdcvault.com/play/1015756/Interesting)
- **Papers, Please (Leigh Alexander, Game Developer, 3 Sep 2013):**
  - Scheduling was the hardest part: "adding even one little encounter or rule would blow out all the scheduling for the rest of the game."
  - New rules were not announced through the morning bulletin alone, because players ignored it; a character says them in person.
  - Bribes and bonuses conflict with ethics, and outcomes were written so they "didn't necessarily seem 'good' or 'bad'."
  - The family is deliberately vague, so players project their own family onto it.
  - Scripted characters keep their dialogue, but randomized details (faces, names) change between playthroughs, and scripted and random encounters are interleaved.
  — [Game Developer](https://www.gamedeveloper.com/design/designing-the-bleak-genius-of-i-papers-please-i-)
- **Pope calls Papers, Please a "design first" project.** The rigid structure of bureaucracy suits how he likes to design mechanics. — [Reason interview, 2013](https://reason.com/2013/09/26/papers-please-politics-in-games-and-the/printer/)
- **Shop pricing pitfall (player feedback, not developers).** Moonlighter's guess-and-watch-reactions pricing was called opaque, with players resorting to spreadsheets or guides. The sequel reportedly rebuilt pricing as a stack of multipliers, which split opinion. — [Vaporlens summary](https://vaporlens.app/app/606150/moonlighter.md); [fan mechanics wiki](https://saschb2b.github.io/game-mechanics/games/moonlighter-2/shop-pricing)
- **Shop sims rely on two systems feeding each other**, and pure-timer sims feel hollow. — [Bycer, Game Developer, 2018](https://gamedeveloper.com/design/the-appeal-of-the-shop-simulator-genre)
- **Golden Idol tested 5-7 times because "players will optimize the fun out"**, a warning that applies to any economy with a dominant strategy. — [Game Developer, 2022](https://gamedeveloper.com/design/case-of-the-golden-idol)

### Inferences
- **New vs used parts as a Meier trade-off:**
  - Situational: a customer short on money or a rush job favours used parts; a regular or a high-stakes limb favours new.
  - Persistent: a used part with 60% condition fails on day N+3, and the customer comes back angry, or for a paid re-repair.
  - Risk vs reward: margin now vs reputation later.
  - The player must have enough information (a visible condition %, perhaps a hidden variance band) for the choice to be meaningful and not a gamble.
- **7-day rent as the Papers, Please family screen:** it creates money-vs-morality pressure, such as installing a sketchy used part, accepting a shady packet job, or overcharging a desperate customer. Keep the moral framing neither good nor bad.
- **Rule escalation plan, like Papers, Please:** introduce one new thing per day (day 2 tuning, day 3 multi-cause faults, day 4 counterfeit parts, day 5 a corporate firmware lock, and so on). Have a character say each one in person rather than a text bulletin. Plan for the warning that adding one rule disrupts the whole schedule, by tracking the day-by-day content in one table.
- **Delayed consequences / reputation:** this research found no primary source dedicated to it. The closest are Meier's "persistent" decisions and Hades' reactive return visits. One design could be regulars whose return and comments reflect the earlier repair quality.
- **Avoid "spreadsheet feel" in pricing:** Moonlighter players fell back on spreadsheets when price feedback was opaque. Show customer reactions and part-value cues clearly, or make the pricing choice coarse (fair, discount, gouge) instead of a hidden optimum.

### Gaps
- I did not find the source texts for Soren Johnson's *Designer Notes* or Keith Burgun's writing on choice; searches did not surface them.
- I found no GDC economy-design talk focused on shop games, and no developer-written economy postmortem for Moonlighter, Potion Craft, Shop Titans or Potionomics.
- I found no design literature focused on reputation systems or delayed consequences in job sims.
- I found no GDC talk on "short-session loops."

---

## Cross-cutting heuristics checklist (synthesised from the above)
1. Idealize the job: cut friction that has no decision in it, keep friction that holds a choice (PowerWash, 80.lv 2024).
2. Give every subpart its own completion cue with a named location, and make broken vs fixed states contrast strongly (PowerWash).
3. Sound must land on the same frame as the action; layer small effects (Unpacking GDC 2022; Juice it or Lose it 2012).
4. Information should cost something, but the readings themselves should be clear (Meier 2012; Film Stories 2021).
5. Validate a diagnosis only after the player commits; give partial feedback; keep the cost of a wrong guess low but real (Golden Idol 2022; Film Stories 2021).
6. Never show a multiple-choice list of faults (Golden Idol 2022).
7. Plan a new rule or fault class every one or two days; have a character introduce it (Papers, Please 2013).
8. Choices need trade-offs, must depend on the situation, must persist, and need enough information (Meier 2012).
9. Make repetition advance story through reactive, weighted event pools (Hades 2020).
10. Expect players to find and grind the dominant strategy; playtest with people who don't know the answers (Golden Idol 2022; Koster).
