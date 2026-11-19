# Observation, inspection and deduction "work desk" games, and recipe/order games: how they make checking information fun

Researched 2026-11-19. Scope: Papers, Please; Return of the Obra Dinn; Strange Horticulture; The Case of the Golden Idol; Keep Talking and Nobody Explodes (KTANE); Her Story; VA-11 Hall-A; Potionomics; Mind Scanners; That's Not My Neighbor. The goal is lessons for a cyberware-repair diagnosis loop (symptom → magnifier → unscrew → multimeter per module → compare to spec sheet → clean/tune/replace → test → customer returns), plus a packet-log analysis job.

Source dates are given where the source states them. The fan sources (itch.io comments, Steam threads, fan wikis) are marked as such.

---

## 1. How do these games present evidence and reference material?

### Takeaway
The best ones split the information into two places: "the thing in front of you" (a traveler, a scene, a plant, a bomb) and "a reference you must consult" (a rulebook, a field guide, a crew roster, a manual). The puzzle happens in the cross-reference. The reference is deliberately partial or indirect, so looking something up is never the same as being given the answer.

### Cited Findings
**Papers, Please (Lucas Pope, 2013)**
- Each traveler presents paperwork that the player checks against the day's entry rules. Tools: interrogate, demand missing documents, compare fingerprints against identity records, order full-body scans. Outcomes: stamp approve or deny, or detain. — [Wikipedia: Papers, Please](https://en.wikipedia.org/wiki/Papers,_Please)
- Pope on the origin: he noticed what immigration inspectors do when checking documents during his international travel: "I thought that whatever correlations they were doing could be turned into some fun game mechanics." (Game Developer, 2014-02-04) — [Road to the IGF: Papers, Please](https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i-)
- Pope deliberately kept the interface "clunky": physical documents dragged around a cramped desk. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)
- A fan wiki says the early build had no dragging. The player clicked a document on the counter and it appeared on the desk. — [Papers Please Wiki: Game development](https://papersplease.fandom.com/wiki/Game_development) (fan source)

**Return of the Obra Dinn (Pope, 2018)**
- The logbook fills in basic details automatically as each death is found. It holds sketches of the crew, a crew roster and a plan of the ship. The Memento Mortem pocket watch replays the moments before a death, frozen as a 3D scene to walk through. For each person, the player picks a name and a cause of death from a catalogue. — [Wikipedia: Return of the Obra Dinn](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn)
- Pope describes the core activity as "filling out a matrix of features for your list of identities". He favors rigid core mechanics. Late in development he moved the focus from *how* people died to *who* they were, because deaths were usually easy to read and identities were the more interesting puzzle. (Game Developer, 2018-11-26, from Pope's GDC Twitch talk) — [For Lucas Pope, Obra Dinn was a bunch of appealing design problems](https://www.gamedeveloper.com/design/for-lucas-pope-i-return-of-the-obra-dinn-i-was-a-bunch-of-appealing-design-problems)
- Readability: shapes are outlined in inverse color so the environment stays clear. "He didn't want to hide things, since the game wasn't horror." — [same](https://www.gamedeveloper.com/design/for-lucas-pope-i-return-of-the-obra-dinn-i-was-a-bunch-of-appealing-design-problems)

**Strange Horticulture (Bad Viking, 2022)**
- The in-game field guide only partly identifies plants. The clues rotate between sketch and text: "Sometimes the sketch will be the most useful, or even the only detail." Other clues are text such as "curled leaves". The team limited the number of plants because "it would be far too simple if our guide gave away too much." A closer-inspection tool lets the player learn how a plant feels or smells. "Other senses" were added to vary the clues. (Rob Donkin, Game Developer, 2022-03-15) — [Finding the right plant for the job in Strange Horticulture](https://www.gamedeveloper.com/design/strange-horticulture---bad-viking)
- Customer requests often give a quality, a use or a nickname instead of the plant's name, which forces the player to search the book. — [Metaphors and Moonlight review](https://metaphorsandmoonlight.com/game-review-strange-horticulture-by-bad-viking/); [PCGamesN interview on Strange Antiquities](https://www.pcgamesn.com/strange-antiquities/gamescom-interview) (the developers say that early on, "most of the time we gave you the name of the plant, then you'd go to your book")
- The sequel Strange Antiquities (2025) added more reference materials, a closer-inspect system and cross-referencing through an index. — [MonsterVine interview, 2025-11](https://monstervine.com/2025/11/strange-antiquities-interview/)

**The Case of the Golden Idol (Color Gray Games, 2022)**
- Each scene is a frozen moment that the player examines freely. Contents are kept minimal: only clues needed for the solution, or clues meant to misdirect. Several routes can lead to the same conclusion. The answer is a scrolling text with blanks, filled from a limited word bank of words collected by clicking things in the scene. The surrounding text keeps grammatical and semantic context. Early prototypes had players build whole sentences from generic phrases. Testing showed that placing a limited set of phrases into slots worked better. (Andrejs Klavins, Game Developer, 2022-11-01) — [Pursuing the "Aha!" moment](https://www.gamedeveloper.com/design/case-of-the-golden-idol)
- The team first wanted lived-in scenes full of optional clues, like Obra Dinn or Gone Home. That proved too much for players to hold in their heads. — [same](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

**Keep Talking and Nobody Explodes (Steel Crate Games, 2015)**
- The reference is a real manual that the Experts read. The Defuser sees the bomb but not the manual, so information has to be translated across people. — [Wikipedia: KTANE](https://en.wikipedia.org/wiki/Keep_Talking_and_Nobody_Explodes)
- Ben Kane at GDC 2016: "The rules have to be totally unambiguous." Ambiguity makes players feel cheated "even when they guess correctly". Fixes included removing capital O from serials because it looked like 0, and specifying top or bottom in a wire instruction. (Game Developer, 2016-03-14) — [Finding the fun in bomb defusal](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)

**Her Story (Sam Barlow, 2015)**
- The evidence is video clips reachable only by typing keywords into a mid-90s-style police database. The first term, "murder", is pre-filled. Each search shows only five clips, which forces specific queries. This is "search as the mechanic": the reference itself is the puzzle. — [PC Gamer: The story behind Her Story](https://www.pcgamer.com/the-story-behind-her-story); [Pocket Gamer.biz: Making of Her Story](https://www.pocketgamer.biz/feature/62104/making-of-her-story/). The clip count differs between secondary sources (about 200 vs 300), so it is unverified.

**VA-11 Hall-A (Sukeban Games, 2016)**
- Five ingredients (Adelhyde, Bronson Extract, Powdered Delta, Flanergide, Karmotrine) and a recipe book listing every drink. Most orders are explicit. Some are vague (a flavour, a mood), and the player must infer what the customer actually needs. A depressed patron asking for something sweet may be better served something strong. — [Wikipedia: VA-11 Hall-A](https://en.wikipedia.org/wiki/VA-11_Hall-A)

**That's Not My Neighbor (Nacho Sama, 2024)**
- The player compares the visitor's face, ID, entry request and resident file. They can phone the apartment to check whether the resident is home. Decisions: admit, deny, or call the Doppelganger Detection Department. — [Steam discussion](https://steamcommunity.com/app/3431040/discussions/0/550107357479186440); [itch.io comments](https://nachogames.itch.io/thats-not-my-neighbor/comments?after=0) (fan sources)

### Inferences
- Reference material works best when it is **indirect**: it describes traits, not names (Strange Horticulture), lists rules that need applying (Papers, Please), or has to be queried (Her Story). A spec sheet that says "Module B: 4.2 V" invites a direct match. A sheet keyed by symptom, model revision or manufacturer, with a few dependent rows, makes the player cross-reference.
- Physical handling of documents (drag, overlap, a cramped desk) is part of the fun in Papers, Please. In the repair game, the multimeter probes and the spec sheet sharing limited desk space plays the same role.
- Minimal, curated scenes (Golden Idol) beat noisy realism. Every inspectable feature should either matter or be a deliberate red herring.

### Gaps
- No primary source found on Pope's reasons for the rulebook's layout, or on why Papers, Please uses a dragging interface.
- Hacknet, Uplink, Event[0], Orwell, Not For Broadcast, Contraband Police, Do Not Feed the Monkeys, Potion Craft and Coffee Talk were not researched in depth because of the tool budget. Nothing in these notes is about them.

---

## 2. What makes deduction non-trivial?

### Takeaway
None of these games relies on hidden information alone. They add combinations (several fields must agree), rules that change daily, indirect descriptions, deliberate red herrings and visually similar candidates, and they withhold any single "answer key" clue. Time pressure is used sparingly: Papers, Please uses it, while VA-11 Hall-A drops it and critics found the mixing dull.

### Cited Findings
- **Rules stack and change daily.** In Papers, Please the rules change each day and grow stricter, for example by barring certain nationalities or adding new required documents as tensions rise. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please). Each day begins with instructions influenced by story events. — [Giant Bomb concepts](https://www.giantbomb.com/papers-please/3030-41931/concepts/)
- **Procedural cases follow the current rules.** "Most of the immigrants are procedurally generated based on the current day's rules." Scripted encounters are mixed in. (Pope, 2014) — [Game Developer](https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i-); [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)
- **Real-time shift.** Processing in Papers, Please is real time within a limited shift. Pay is per correctly processed entrant, so speed versus accuracy is the core tension. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)
- **Withholding the shortcut.** In Golden Idol, a will was originally a clue but made the third scenario trivial, so it was obscured. A "thought path" scheme chains clues: a key shows which door it opens, the door leads to a room, the room reveals the murderer. — [Game Developer, 2022-11-01](https://www.gamedeveloper.com/design/case-of-the-golden-idol)
- **Red herrings and plausible suspects.** In Golden Idol's "Murder at the Little Mermaid", bloody writing on the wall is a strong red herring. All suspects have weapons, most seem shady and several have motives, so no early clue eliminates most of them. Clues rule out suspects gradually through access or alibi. — [same](https://www.gamedeveloper.com/design/case-of-the-golden-idol)
- **Similar candidates and deliberately unhelpful clues.** Strange Horticulture's art was revised so that plants were "more or less similar", with sketches changed to show different features. "Some clues were deliberately unhelpful." "There was a lot of trial and error!" — [Game Developer, 2022-03-15](https://www.gamedeveloper.com/design/strange-horticulture---bad-viking)
- **Identities over causes.** Obra Dinn deaths were "usually easy to read", so Pope made the hard part identifying who people were, a Clue/Moriarty-style logic grid. — [Game Developer, 2018-11-26](https://www.gamedeveloper.com/design/for-lucas-pope-i-return-of-the-obra-dinn-i-was-a-bunch-of-appealing-design-problems)
- **Search limits.** Her Story shows only five clips per search, so a generic search cannot dump the story. — [Pocket Gamer.biz](https://www.pocketgamer.biz/feature/62104/making-of-her-story/)
- **Decision is the challenge, not execution.** KTANE kept inputs simple. The team wanted "the decision-making" to be the challenge, not "the execution". A hidden pacing system adds disruptions (an alarm, lights going off) when players do well, but avoids "accelerat[ing] a death spiral". — [Game Developer, 2016-03-14](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)
- **A dominant check kills tension.** In That's Not My Neighbor, players report that phoning the room reliably exposes doppelgangers, because an impostor never answers. Other players say this makes the game too easy. — [Steam discussion](https://steamcommunity.com/app/3431040/discussions/0/550107357479186440) (fan source)
- **No pressure means low tension.** VA-11 Hall-A has no time limit and lets players reset a mistake, so the mixing has little tension. — [Wikipedia](https://en.wikipedia.org/wiki/VA-11_Hall-A)
- **Too-easy lookup.** One Strange Horticulture guide calls cross-referencing customer requests against the encyclopedia satisfying but less challenging than plant identification. — [Oortrain: Strange Horticulture explained](https://www.oortrain.com/strange-horticulture/strange-horticulture-explained) (secondary)

### Inferences (for the repair loop)
- "Measure all four modules, replace the red one" fails on every axis above: there is one dominant check, the answer key is displayed directly and no combination is needed. Possible fixes taken from these games:
  - **Spec depends on context.** The required value depends on the model, the firmware revision or a customer-specific mod, which the player reads from a serial plate under the magnifier. This works like Papers, Please's issuing-city and date checks.
  - **Fault is in the relationship, not the reading.** Each module reads "in range", but two readings must satisfy a rule together (for example, output ≈ input × gain). This works like Papers, Please, where every document looks fine alone but they disagree.
  - **Symptom → candidate set.** The customer's complaint is phrased indirectly, like Strange Horticulture's nicknames or VA-11's mood orders, and narrows the suspects without naming them.
  - **Red herrings.** Something cosmetically ugly (scratches, dirt) that is not the cause, like Golden Idol's bloody writing. A cheap "clean" that fixes nothing teaches the player not to act on appearances.
  - **Costly checks.** Each measurement takes time or wears the probe or the screws. This is the counterpart to Her Story's five-result cap and avoids That's Not My Neighbor's "always phone" dominance.
  - **Similar-looking parts.** Display-case parts look alike but differ in a small spec field, following the Strange Horticulture "more or less similar" tuning.
- Keep input execution simple (KTANE). The probe should snap to its contact, so the challenge is choosing *what* to measure and *what it means*.

### Gaps
- No source found quantifying how much time pressure Papers, Please players tolerate. Exact timer lengths were not verified.
- No developer source for That's Not My Neighbor. The community reports are unverified.

---

## 3. How is correctness confirmed, and how are mistakes punished?

### Takeaway
Feedback is either delayed and partial (Obra Dinn's batches of three, Golden Idol's "two or fewer wrong", Papers, Please's citation fax after the traveler has left) or narrative and delayed (VA-11 Hall-A's branches, Papers, Please's family). Partial confirmation stops brute-force guessing while still telling players they are on track.

### Cited Findings
- **Obra Dinn:** fates are validated in sets of three to discourage guessing. The last six are validated in sets of two. The player can revise entries at any time. The game requires 58 of 60. — [Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn). Confirmed entries change from handwriting to typeset text. — [Scientific Gamer](https://scientificgamer.com/thoughts-return-of-the-obra-dinn/). Because of the grouping, the game cannot be finished without being 100% correct. — [The Register, 2019-09-27](https://www.theregister.com/2019/09/27/lucas_pope_return_of_the_obra_dinn_papers_please/). No direct Pope quote explaining the choice of "three" was found.
- **Golden Idol:** marking the whole puzzle right or wrong frustrated players in complex scenarios, because they could not tell which deductions were correct. The "two or fewer slots are incorrect" indicator rewards players who are close. It also reduced difficulty and length. Sub-puzzles (identifying people, a custom puzzle per scenario) give a sense of progress. — [Game Developer, 2022-11-01](https://www.gamedeveloper.com/design/case-of-the-golden-idol)
- **Papers, Please:** protocol violations trigger citations, delivered by fax shortly after the traveler leaves. Pay per correct entrant, minus citation penalties, has to cover rent, food and heat. Going into debt ends the game. Bribes risk imprisonment. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please). Community sources say the first two citations each day are free warnings and later ones cost credits, but the amounts differ between sources and versions. — [Ludo Guide: citations](https://www.ludo.guide/guide/papers-please/citations); [Steam thread](https://steamcommunity.com/app/239030/discussions/0/343786195660615111); older figures on [Giant Bomb](https://www.giantbomb.com/papers-please/3030-41931/concepts/)
- **VA-11 Hall-A:** flawless drinks earn bigger tips. Drinks are the only way to shape the plot, and some endings require getting a character's order right every time. — [Wikipedia](https://en.wikipedia.org/wiki/VA-11_Hall-A)
- **KTANE:** the bomb explodes or does not, with a strike counter. Kane: failure should feel like the player's own fault. — [Game Developer, 2016](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)
- **That's Not My Neighbor:** players asked for a post-run reveal of what was wrong with a doppelganger they let in. A developer comment says this was considered but not added. — [itch.io comments](https://nachogames.itch.io/thats-not-my-neighbor/comments?after=0) (fan source, unverified)
- **Mind Scanners (The Outer Zone, 2021):** the player can restart from any day already played. — [TheSixthAxis review, 2021-05-18](https://www.thesixthaxis.com/2021/05/18/mind-scanners-review/)

### Inferences
- The repair game already has a delayed consequence: the chance that the customer returns. Ideas from these games:
  - The **test run** can work like a Golden Idol partial check, for example "the unit still shows a fault on one channel", without saying which module. This rewards being close without giving the answer away.
  - A **citation-style receipt** after the customer leaves ("the returned unit failed: the replacement part was the wrong revision") shows the player the specific rule they broke, the way Papers, Please does. That's Not My Neighbor players asking for a reveal shows the need for it.
  - Apply **guess deterrence** by cost. Swapping parts until the test passes should cost part value, condition or customer patience, like Obra Dinn's batching, so trial and error is weaker than deducing.
  - Tie money to a recurring obligation (rent, the stall's power bill), as Papers, Please does with the family, so errors matter without instant game over.

### Gaps
- No primary source on how Pope tuned the citation amounts.

---

## 4. How does variety scale over days or levels?

### Takeaway
Variety comes from adding *rule types and document or tool types* on a schedule, not from adding more of the same check. Each new rule creates new kinds of mismatch. The procedural cases are generated from the active rule set and broken up by hand-written special cases.

### Cited Findings
- Papers, Please: Pope said the hardest part was pacing, "arranging everything to carry the game through 30 days" without dry spots or confusion. Fiction was "written as I went, usually to introduce a new mechanic or explain a character's motivation." — [Game Developer, 2014](https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i-)
- Papers, Please introduces new required documents and new tools (fingerprints, body scans, detain) as the story escalates. It has 20 endings and randomized endless modes. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)
- Obra Dinn is organized into ten narrative "disasters" or chapters. A PAX Australia demo showed that out-of-order deaths confused players, and the chapter structure led to the logbook. The crew was planned at 80 and cut to 60. — [Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn); [Game Developer, 2018](https://www.gamedeveloper.com/design/for-lucas-pope-i-return-of-the-obra-dinn-i-was-a-bunch-of-appealing-design-problems)
- KTANE's module rules were first generated procedurally, so they could be swapped between trade-show demos. The shipped game uses fixed rules, but the code keeps a framework to mix them. The hidden pacing system adds disruptions when players do well. — [Wikipedia](https://en.wikipedia.org/wiki/Keep_Talking_and_Nobody_Explodes); [Game Developer, 2016](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)
- Golden Idol was play-tested 5–7 times per scenario. Some scenarios were too confusing and got more clues; others were too clear and were obscured. — [Game Developer, 2022](https://www.gamedeveloper.com/design/case-of-the-golden-idol). The DLC hit a "roof of complexity", so for the sequel the team kept the structure but cut constraints. — [Thinky Games](https://thinkygames.com/features/how-the-case-of-the-golden-idol-developers-made-one-of-the-decades-best-detective-games-twice/)
- Strange Antiquities scaled its predecessor by adding reference materials, closer inspection and an index. — [MonsterVine, 2025-11](https://monstervine.com/2025/11/strange-antiquities-interview/)

### Inferences
- A schedule for the repair stall could look like this. Day 1: one module type and one spec sheet. Then a model revision column, then a counterfeit or grey-market part with a forged label (a Papers, Please forged-document analogue), then a coupled-module rule, then a firmware or packet-log check that must agree with the hardware reading. Each step adds one new *kind* of discrepancy.
- Generate ordinary customers from the active rule set and break them up with hand-written story customers, following the Papers, Please model.
- Watch for a complexity ceiling (Golden Idol's DLC). Retire or simplify old rules when adding new ones.

### Gaps
- No source found on the exact Papers, Please day-by-day rule list. Fan wikis have it, but it was not fetched.

---

## 5. What role do customers, characters and narrative play in making repetitive checks meaningful?

### Takeaway
The check is the only verb, and story is attached to *its outcome*. Who you let in, which plant you hand over, which drink you mix decides what happens. Pressure on the player's own life (family, rent) turns rule-following into a moral trade-off.

### Cited Findings
- Papers, Please: some choices pit rule-following against helping people, such as admitting a supposed spouse with incomplete papers, which could also admit a dangerous person. The EZIC conspiracy plot depends on the player's decisions. Pope kept the presentation non-judgmental so players interpret events themselves. It is widely cited as an "empathy game". — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please). Pope flips the spy trope: "You're not the hero slipping through the border, but the guard checking documents." — [Game Developer, 2014](https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i-)
- A GDC 2015 narrative review argues that checking information connects to the game's narrative and commentary. — [Skaggs, GDC Game Narrative Review (PDF)](https://media.gdcvault.com/gdc2015/GameNarrativeReview/Skaggs_PapersPlease.pdf)
- Strange Horticulture: "every customer needs a reason to visit the shop", so plant requirements were built into the story. Dialogue was kept short to avoid contrived requests. Special events let the player choose which plant to use. — [Game Developer, 2022](https://www.gamedeveloper.com/design/strange-horticulture---bad-viking)
- VA-11 Hall-A has no dialogue choices. Drinks are the only way to shape the plot, and serving what a customer *needs* rather than what they ordered changes the conversation. GamesRadar praised the freedom to follow or deliberately ruin an order. — [Wikipedia](https://en.wikipedia.org/wiki/VA-11_Hall-A)
- Potionomics turns selling into a card game where each customer's patience drops as cards are played. Co-founder Aryo Jati Darmawan says the cards were meant to "reflect how a real negotiation might play out". — [Game Developer: How Potionomics turned price-haggling into a card game](https://www.gamedeveloper.com/road-to-igf-2023/how-potionomics-turned-price-haggling-into-a-card-game); [Inverse review](https://inverse.com/gaming/potionomics-review-best-sim-2022)
- Mind Scanners builds on the administrative work of Papers, Please. The player "cures" people the regime views as deviant, a loop described as a "pitch-perfect metaphor for its themes". — [TheSixthAxis, 2021-05-18](https://www.thesixthaxis.com/2021/05/18/mind-scanners-review/)

### Inferences
- Use the symptom description as both clue and character, as Strange Horticulture and VA-11 do. A customer who downplays a fault, or exaggerates it, adds a reading-people layer on top of the multimeter.
- Offer moral or economic forks: installing a grey-market part because the customer cannot pay, or a cop asking you to leave a tracking module in. These make the check matter in the Papers, Please way.
- A returning customer can carry consequences back as story, not just as a money number.

### Gaps
- No source found on Coffee Talk's design, or on Not For Broadcast's or Contraband Police's narrative integration.

---

## 6. Player reception, designer talks and common complaints

### Takeaway
Praise centres on the "aha" of cross-referencing and on story tied to decisions. Complaints centre on repetition (Papers, Please, VA-11 Hall-A, Mind Scanners), ambiguity that feels unfair (KTANE, That's Not My Neighbor), and dominant or trivial lookups.

### Cited Findings
- Papers, Please: some reviewers found the paperwork tedious. It won the IGF Seumas McNally Grand Prize in 2014 and sold more than five million copies by its tenth anniversary. — [Wikipedia](https://en.wikipedia.org/wiki/Papers,_Please)
- Obra Dinn: Metacritic 89 (PC). It won the IGF Grand Prize. Game Informer criticized the ending. — [Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn)
- VA-11 Hall-A: Eurogamer found the bartending dull, with too little control to feel creative. PC Gamer called it repetitive. — [Wikipedia](https://en.wikipedia.org/wiki/VA-11_Hall-A)
- Mind Scanners: Slant found patient handling less compelling. The restricted toolset and replaying to see every patient can feel like a chore. — [Slant Magazine](https://www.slantmagazine.com/games/mind-scanners-review/)
- KTANE: ambiguity makes players feel cheated even when they are right. Kane credited watching players for finding problems they never reported. — [Game Developer, 2016](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)
- Strange Horticulture: both developers are colorblind, and plant colors and descriptions were corrected after players reported errors ("those flowers aren't blue"). — [Game Developer, 2022](https://www.gamedeveloper.com/design/strange-horticulture---bad-viking)
- Golden Idol: the designers aimed for "Aha!" moments and watched players get stuck in order to tune them. They cite Obra Dinn, Her Story and Outer Wilds, and wanted games where players make the deductions themselves. — [Game Developer, 2022](https://www.gamedeveloper.com/design/case-of-the-golden-idol); [Thinky Games](https://thinkygames.com/features/how-the-case-of-the-golden-idol-developers-made-one-of-the-decades-best-detective-games-twice/)
- Pope said there were not hundreds or thousands of document-checking games to compare against, which gave him creative freedom (2022). — [GamingBible](https://www.gamingbible.com/features/lucas-pope-papers-please-return-of-the-obra-dinn-and-no-sequels-20220523)
- The genre of "cozy descendants" of Pope's games is discussed in [Game Developer: The cozy descendants of Lucas Pope's games](https://www.gamedeveloper.com/design/the-cozy-descendants-of-lucas-pope-s-games) (not fetched).

### Inferences
- Repetition is the main risk for a per-customer repair loop. The fixes from these games are new rule types over time, story customers, and making some checks optional or costly so that the routine is not identical every time.
- Spec sheets must be unambiguous (KTANE). Use clear glyphs and units, and do not rely on color alone for module status (Strange Horticulture's colorblind fixes). "The red one is broken" is both trivial and an accessibility risk.

### Gaps
- The GDC Vault recordings themselves (Kane's 2016 talk, any Pope talk) were not watched. Only the Game Developer write-ups were used.
- Steam review aggregates were not collected.

---

## 7. Concrete lessons for a measure-and-compare repair diagnosis (and packet-log analysis)

### Takeaway
Make the player's job establishing *which rule applies* and *which readings conflict*, not finding the red number. Use partial, costly confirmation, and attach consequences to people.

### Cited Findings (basis)
- Cross-referencing against changing rules, with procedural cases — [Papers, Please, Game Developer 2014](https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i-)
- A matrix of features per identity, with batch confirmation — [Obra Dinn, Game Developer 2018](https://www.gamedeveloper.com/design/for-lucas-pope-i-return-of-the-obra-dinn-i-was-a-bunch-of-appealing-design-problems); [Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn)
- A partial field guide, similar candidates, multi-sense inspection — [Strange Horticulture, Game Developer 2022](https://www.gamedeveloper.com/design/strange-horticulture---bad-viking)
- A word bank with "two or fewer wrong", and withholding trivializing clues — [Golden Idol, Game Developer 2022](https://www.gamedeveloper.com/design/case-of-the-golden-idol)
- Unambiguous rules, decisions over execution — [KTANE, Game Developer 2016](https://gamedeveloper.com/design/finding-the-fun-in-bomb-defusal-with-i-keep-talking-and-nobody-explodes-i-)
- Capped search results — [Her Story, Pocket Gamer.biz](https://www.pocketgamer.biz/feature/62104/making-of-her-story/)
- Vague orders that require reading the customer — [VA-11 Hall-A, Wikipedia](https://en.wikipedia.org/wiki/VA-11_Hall-A)

### Inferences (design proposals, not sourced facts)
1. **A diagnosis sheet as a fill-in matrix.** Before repairing, the player fills in "faulty module = __, cause = __ (worn / mis-tuned / dirty / counterfeit / firmware)" from a small word bank (Golden Idol, Obra Dinn). The test run reports only "N entries wrong" or "still faulty".
2. **Specs that depend on context.** The required values depend on the model or revision on a stamped plate, readable only under the magnifier, and sometimes on a "bulletin" received that day (a Papers, Please daily rule: "Kiroshi rev.3 units: optic driver must read 3.1–3.3 V after recall").
3. **Relational faults.** Some faults show only as an inconsistency between two in-range readings, or between a reading and the packet log (the hardware says the module is fine, but the log shows dropped handshakes, so the cause is firmware or a tampered chip).
4. **Indirect symptoms.** Customers describe sensations ("my hand lags when it's cold"), which maps to a symptom index in the manual (Strange Horticulture's traits, VA-11's mood orders).
5. **Measurements cost something.** Time on a shift clock, probe wear, screw stripping or customer patience (Papers, Please shift, Potionomics patience, Her Story's five-result cap). That makes "measure everything" a real choice rather than a default, and avoids That's Not My Neighbor's always-phone dominance.
6. **Red herrings and similar parts.** Grime or a scratched cover that is not the cause; display-case parts that differ only in a revision field.
7. **Delayed, specific feedback.** Use a citation-style note when the customer returns, naming the rule that was broken. This answers That's Not My Neighbor players' request for a reveal.
8. **Packet-log job.** Use Her Story-style querying (filter or grep with limited results per query) and the Papers, Please discrepancy model: device ID, firmware version and timestamp fields must agree across log lines, and an injected or forged packet shows a mismatch.
9. **Unambiguous, accessible readouts.** Numbers with units and clear glyphs, not color alone (KTANE, Strange Horticulture).
10. **Ramp by rule type.** Add one new kind of discrepancy every few days, retire or simplify old ones, and mix procedural customers with hand-written story customers (Papers, Please pacing, Golden Idol's complexity ceiling).

### Gaps
- Potion Craft's map-based recipe system, Hacknet, Uplink, Event[0], Orwell, Not For Broadcast, Contraband Police, Do Not Feed the Monkeys and Coffee Talk were not covered with sources in this pass. A follow-up search is needed if they matter.
