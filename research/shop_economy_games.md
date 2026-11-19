# Shop-management, appraisal and haggling games: how their economies make buying, stocking, pricing and selling fun

Research date: 2026-11-19. Sources are mostly fan wikis, forums, store pages and press. Fan numbers are marked as approximate. The Recettear fandom wiki returned HTTP 402 and could not be read directly, so its numbers appear only through search snippets.

## 1. How is buying/stock decided (merchants, auctions, random supply, demand forecasting)?

### Takeaway
Supply comes in three kinds: wholesale with the catalogue gated by level (Recettear), supply you gather yourself through risk such as dungeon runs (Recettear, Moonlighter), and buying from walk-in sellers who may lie (Recettear buy-ins, Dealer's Life, Probably Stolen, Pawnbroker Simulator). Demand forecasting is usually a light layer: news events or trends (Recettear), a daily price app (TCG Card Shop Simulator) or per-item popularity (Moonlighter).

### Cited Findings
- **Recettear (EasyGameStation 2007, English release by Carpe Fulgur 10 Sep 2010):** Customers can bring goods in for Recette to buy, and the player has to haggle well below cost. Market swings from news events and trending items keep the shop varied (IGN, cited on Wikipedia). Adventurers carry a limited amount; if one falls and cannot be healed, most of the inventory has to be dropped. — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale)
- Recettear: merchant level decides store size and which wholesale goods can be bought. — [Penny Arcade forum guide](https://forums.penny-arcade.com/discussion/comment/17747955)
- **Probably Stolen (Questing Goose / tinyBuild, released 28 Oct 2026, cyberpunk pawnshop):** Suppliers may overstate an item's value, and contraband often has problems that show up only after the deal. Each customer may be a security informant, a revolutionary or a fallen elite. The player can approve, refuse, report or ignore a sale. — [playtester.io](https://playtester.io/probably-stolen-cyberpunk-pawnshop-simulator)
- **Car For Sale Simulator 2023 (Red Axe Games, Early Access):** The loop is to buy used cars, inspect them, repair them, sell scrap parts and negotiate with buyers. — [Steam](https://store.steampowered.com/app/2248760/); [VP Esports](https://vpesports.com/?p=67431)
- **Pawn Shop Simulator (Las Vegas):** Stock comes from storage auctions as well as walk-in clients. — [search summary of Steam listing; weak source, 3 user reviews]
- **TCG Card Shop Simulator:** Sealed packs and opened cards are separate assets. A sealed pack has a known retail value; opening it is a gamble on singles. Guides advise building steady retail stock before opening packs. — [whisperofthehouse guide](https://www.whisperofthehouse.com/tcg-card-shop-simulator/money-guide); [Upcomer wiki](https://tcg-card-shop-sim.upcomer.com/wiki/TCG_Price)

### Inferences
- A merchant who visits every 2 days with 3-4 items matches Recettear's "limited, gated catalogue" pattern. It works best if the catalogue is gated by a progression stat (reputation or shop level) and the player sometimes misses a part they need. That turns each visit into a choice between buying now and waiting.
- The "sealed vs open" split in TCG maps onto "new boxed part (known 100%) vs used part (hidden condition)": one is a safe, predictable margin and the other is a gamble.

### Gaps
- No documented formula for Recettear wholesale prices or catalogue unlocks by level was found.
- No primary source on merchant-visit cadence design in any of these games.

## 2. How are quality, condition, rarity and authenticity represented and appraised? How is hidden information revealed?

### Takeaway
The strongest designs never show the true value directly. Dealer's Life hides real values and estimates them through a Competence skill. Probably Stolen uses item-specific inspection actions (look at cigarettes, test and filter water, get permits for weapons). Hidden flaws that appear after purchase are the risk lever.

### Cited Findings
- **Dealer's Life (Abyte Entertainment, 31 Jan 2019; Steam "Very Positive", 93% of 1,261 reviews):** Real values are never shown. Estimates depend on the player's Competence skill, and experience helps spot counterfeits. A customer's appearance reflects their psychological traits. — [Steam](https://store.steampowered.com/app/982270/Dealers_Life/)
- **Probably Stolen:** Cigarettes need a visual check, water must be tested and filtered, and weapons need permits and modifications. Rare goods need proper appraisal to avoid overpaying. The player can relabel counterfeits as genuine, sell counterfeits to rich elites, or lower a product's quality. — [playtester.io](https://playtester.io/probably-stolen-cyberpunk-pawnshop-simulator)
- **Pawnbroker Simulator (released 11 Mar 2026):** Players inspect items brought in by customers to decide whether they are real or fake. A MyGamer review calls examining items and negotiating prices "the heart of the game" but notes a slow, routine pace. — [MyGamer review](https://www.mygamer.com/pawnbroker-simulator-pc-review/?amp=1); [dlcompare](https://www.dlcompare.com/gaming-news/pawnbroker-simulator-become-a-pawn-shop-tycoon)
- **Shop Titans:** Price depends on item type and quality tier, not on customer type (except the King). Higher-quality items cost more energy to surcharge. — [BlueStacks guide (fan, unofficial)](https://www.bluestacks.com/blog/game-guides/shop-titans/shopt-money-guide-en.html)
- **Moonlighter 2:** A quality multiplier from the backpack puzzle changes final value (sequel only). — [game-mechanics notes](https://saschb2b.github.io/game-mechanics/games/moonlighter-2/shop-pricing)

### Inferences
- Condition % and tune % should be partly hidden on used parts and revealed by actions that cost time or money, such as a diagnostic scan or bench test. A display like "condition 60-80%" that narrows after inspection follows the Dealer's Life Competence model.
- "Problems discovered after the deal" (Probably Stolen) is the same mechanic as "the repair fails later and the customer comes back." It should be visible as a probability before purchase, so the player feels it was their gamble and not random punishment.

### Gaps
- No exact formulas found for Dealer's Life Competence accuracy or Pawnbroker Simulator inspection tools.
- No found source details the Holy Potatoes! A Weapon Shop?! quality system (not researched due to call budget).

## 3. How is pricing/haggling done and what feedback tells the player they priced right?

### Takeaway
Two main models exist. In Recettear and Dealer's Life the player names a percentage or offer, and the customer has a hidden budget or ceiling that you learn by trial. Combo or "Near Pin" bonuses reward precision. In Moonlighter, prices are set ahead of time and you read four emoji reactions, with a ledger that remembers the boundaries. Potionomics replaced price guessing with a deckbuilder because a single guess is a thin decision.

### Cited Findings
- **Recettear haggling:** You bargain when a buyer picks an item, and bargaining badly makes the buyer leave. Successful bargains give merchant XP. — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale)
- Recettear "Just" combo: a sale or purchase accepted on the first offered price starts a combo, and merchant XP doubles with each further one (2^n). Haggling slows relationship gains. — [Penny Arcade forum guide](https://forums.penny-arcade.com/discussion/comment/17747955)
- Recettear "Near Pin": selling very close to (but not over) the customer's maximum budget shows a bonus message. Each customer type has a budget shared by all customers of that type. Budgets grow with a hidden reputation that rises faster when you don't haggle. The girl starts around 600 pix; one community formula gives 30,300 pix at level 5 and a maximum of 60,000. Wiki tables list about 113% as the girl's normal-sell sweet spot; players report about 112% for the girl and about 128% for the man (anecdotal). — [Steam thread](https://steamcommunity.com/app/70400/discussions/0/864975026916713079); [Recettear wiki Pricing Strategies (snippet only)](https://recettear.fandom.com/wiki/Pricing_Strategies); [Reddit tips (mirror)](https://reddit.birdcat.cafe/r/Recettear/comments/1jx9p3/lets_get_a_list_of_tipstricks_going)
- PC Gamer (Jody Macgregor, updated 5 Nov 2022) calls Recettear "still the best fantasy shopkeeper tycoon game," subtitled "A sunny RPG about crushing debt." The article mentions undocumented bonuses for pricing near the ideal and for chains of first-try sales (snippet only; full text not retrieved). — [PC Gamer](https://www.pcgamer.com/au/10-years-on-recettear-an-item-shops-tale-is-still-the-best-fantasy-shopkeeper-tycoon-game/)
- **Moonlighter (Digital Sun, 2018):** Customers show four live faces toward a price: excited (cheap), happy (normal), irritated but still pays (high), or put off. A ledger logs the best price that triggered each reaction. — [Siliconera, 1 Jun 2018](https://siliconera.com/?p=709874)
- Moonlighter 2 guide thresholds relative to the "perfect" price: Cheap <88%, Perfect 88-104%, Expensive 105-120%, Overpriced 121%+ (sequel; guide source). — [search summary of Prima/game-mechanics guides](https://saschb2b.github.io/game-mechanics/games/moonlighter-2/shop-pricing)
- Moonlighter criticism: a reviewer called it "a dungeon crawler with a shallow shopkeeping mechanic"; a blog argued none of the pricing "is that strategic"; one user-research participant got frustrated until the mechanic was explained. — [GameSkinny](https://www.gameskinny.com/eqtab/moonlighter-review-a-dungeon-crawling-adventure-with-a-twist); [Willem blog](https://willem-icfe-en.beehiiv.com/p/pricing-in-moonlighter)
- **Potionomics (Voracious Games, Oct 2022):** Early in development the player guessed the price a customer would pay, like Recettear. It became a card battle based on Magic: The Gathering. "Openers" are "opening lines in a sales pitch to hook someone in." The designer balanced it by brute force: "a score system" tracked in a spreadsheet. Cards are unlocked through relationship levels with vendors, which creates the loop "haggling with the cards to receive more money, which allows you time and access to gifts to get access to more cards." — [Game Developer, Joel Couture, 6 Mar 2023](https://www.gamedeveloper.com/road-to-igf-2023/how-potionomics-turned-price-haggling-into-a-card-game)
- Potionomics haggling uses a 20-card deck with Patience as the main resource; closers always end the haggle attempt. — [gamerjournalist](https://gamerjournalist.com/how-to-make-money-in-potionomics/); Destructoid compares it to Slay the Spire — [Destructoid](https://www.destructoid.com/potionomics-pax-preview/)
- **Dealer's Life "Trade Engine":** Depending on the offer compared with perceived value, a customer may counter, accept, reject and leave, get angry, or give a final offer. — [Steam](https://store.steampowered.com/app/982270/Dealers_Life/)
- **Shop Titans:** You can sell at list price or "surcharge" for double, which costs energy; discounting cheap gear restores energy. — [BlueStacks guide](https://www.bluestacks.com/blog/game-guides/shop-titans/shopt-money-guide-en.html)
- **TCG Card Shop Simulator:** An in-game TCG Price app shows daily price trends; guides report that pricing 10-20% above market worked early on. — [Upcomer wiki](https://tcg-card-shop-sim.upcomer.com/wiki/TCG_Price); [whisperofthehouse](https://www.whisperofthehouse.com/tcg-card-shop-simulator/money-guide)

### Inferences
- Precise feedback matters more than the formula. Moonlighter's 4-tier faces plus a ledger, and Recettear's "Near Pin" and "Just" combo, give clear reward signals. A repair stall could show a customer's reaction band and keep a per-model price memo.
- The Shop Titans surcharge/discount energy trade-off is a cheap way to turn pricing into resource management: being greedy with one customer has to be paid for by being generous with another.
- The reputation-for-not-haggling rule in Recettear deliberately sets short-term profit against long-term budget growth. That fits the reputation stat directly.

### Gaps
- No primary formula for the Recettear customer budget or the haggle acceptance curve (wiki blocked).
- The reasoning in the Potionomics interview for dropping price guessing is implied, not stated outright.

## 4. Inventory limits and their gameplay effect; storage expansion as progression

### Takeaway
Limits matter at two points: carrying capacity during gathering (Recettear adventurers, Moonlighter backpack curses) and display or shelf space (Recettear's window spots, Moonlighter's showcases). Expansion is the main progression reward.

### Cited Findings
- Recettear: shelf spots near the window attract more buyers; merchant level unlocks shop improvements and store size. — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale); [Penny Arcade](https://forums.penny-arcade.com/discussion/comment/17747955)
- Moonlighter patch "Time Is Money" (18 Jul 2018): items in crystal showcases get a popularity boost and are protected from theft; richer customers can now buy outside showcases. — [NoobFeed](https://www.noobfeed.com/news/6776/latest-moonlighter-patch-brings-changes-to-its-item-popularity-system)
- Probably Stolen: the player manages and expands inventory, and can hide stolen goods or contraband from the authorities. — [playtester.io](https://playtester.io/probably-stolen-cyberpunk-pawnshop-simulator)

### Inferences
- In a 24-slot drawer with 6 open at the start, slots should differ by position, not just count: display slots that customers see versus hidden drawer slots, and later a hidden compartment for leaked corporate parts. That combines Moonlighter's showcases with Probably Stolen's hiding.
- Moonlighter's backpack curses (constraints on placement, such as destroying an adjacent item) were not researched in detail here; see Gaps.

### Gaps
- No source fetched on Moonlighter backpack curse rules or Wilmot's Warehouse.

## 5. Debt/rent deadlines and pressure curves; risk/reward items (stolen goods, counterfeits)

### Takeaway
A fixed debt (Recettear: 820,000 pix in a month) gives a clear arc, and escalating weekly payments appear in post-game Survival Mode. Probably Stolen's rent rises no matter how you perform, and falling behind creates a downward spiral that pushes players toward riskier deals. Papers, Please makes a daily bill list compete with moral choices.

### Cited Findings
- Recettear: the debt is 820,000 pix due within one month. Missing the deadline forces Recette to sell the shop, but you can restart keeping merchant level and items (not money). Endless Mode has no debt; Survival Mode has escalating weekly debt (Normal and Hell). — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale)
- Recettear's first payment was due on day 8 (a 2011 player Q&A). — [gamingqna](https://gamingqna.blogspot.com/2011/08/do-i-pay-my-debt-payment-at-beginning.html)
- Recettear sales: about 10,000 expected; 26,000 pre-orders within a month; 500,000 on Steam by July 2017; Metacritic 82. — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale)
- Probably Stolen: rent rises regardless of performance. Falling behind makes the store less attractive, which cuts foot traffic and revenue and widens the gap; "Recovering often requires riskier deals." Fencing stolen goods risks Security or mob justice. Contraband can bring raids and confiscation, which can be bribed away. Higher margins carry harsher consequences. Reputation gives access and protection but makes you a target. — [playtester.io](https://playtester.io/probably-stolen-cyberpunk-pawnshop-simulator)
- Dealer's Life: random events depend on reputation, for example scamming a stranger who turns out to be linked to the mafia. — [Steam](https://store.steampowered.com/app/982270/Dealers_Life/)
- Papers, Please (Lucas Pope, 2013): at the end of each day, wages minus penalties plus bribes are set against rent, food, heat and medicine. Too many fines can mean no heat, which makes the children sick. Debt ends the run. — [PC Gamer review](https://pcgamer.com/papers-please-review-1); [Game Informer](https://gameinformer.com/b/features/archive/2013/11/29/top-50-challenge-papers-please.aspx)

### Inferences
- A 7-day rent cycle should rise in steps (Recettear Survival / Probably Stolen) so the leaked-parts option becomes tempting exactly when rent is tight. Show the risk before the choice (police risk meter) and give a way out (a bribe, or hiding the item) so getting caught feels like the player's own decision.
- Keeping a Recettear-style soft failure (restart while keeping some progress) reduces frustration from a hard deadline.
- A Papers, Please-style itemised end-of-day bill sheet makes money pressure readable without a spreadsheet.

### Gaps
- Recettear's exact weekly payment amounts (10k, 50k, 100k, 200k, 460k are commonly cited) could not be checked against an accessible source, so they are left out of the findings.
- Probably Stolen's actual numbers (rent curve, raid probability) are not public; the game launched three weeks ago and no reviews were found.

## 6. What keeps the economy interesting over many days; what makes it tedious?

### Takeaway
Variety comes from changing demand (news, trends, popularity decay), customer types with different budgets, an unlock rhythm (catalogue, cards, slots) and a story-driven deadline. Tedium appears when one pricing answer works for everything (Moonlighter's popularity was ignored until the patch), or when routines repeat without new information (TCG and Pawnbroker reviews).

### Cited Findings
- Moonlighter: popularity fell after many sales of the same item, but customers did not avoid unpopular items until the July 2018 patch made it matter. — [NoobFeed](https://www.noobfeed.com/news/6776/latest-moonlighter-patch-brings-changes-to-its-item-popularity-system)
- Moonlighter player: "haven't even been paying attention to the supply and demand and popularity things... doesn't seem to matter" (anecdotal). — [Steam discussion](https://steamcommunity.com/app/606150/discussions/0/1697174779845106125)
- TCG Card Shop Simulator: GameSpew 8/10 calls it addictive, with a "smart, pack-opening mechanic that'll see you through its slow spots"; a community summary says it later becomes repetitive and grindy. — [GameSpew](https://www.gamespew.com/2026/09/tcg-card-shop-simulator-review/); [vaporlens summary](https://vaporlens.app/app/3070070/tcg_card_shop_simulator.md)
- Pawnbroker Simulator: slow, routine-driven pace. — [MyGamer](https://www.mygamer.com/pawnbroker-simulator-pc-review/?amp=1)
- Car For Sale Simulator: you will most likely lose money on repairs early; painting parts (not the whole car) is usually slightly profitable. Simple at first but becomes absorbing. — [SteamAH guide, May 2023](https://steamah.com/car-for-sale-simulator-2023-prices-customers-lowballers-guide/); [VP Esports](https://vpesports.com/?p=67431)
- Recettear reviewers found the shopkeeping addictive and the dungeons mixed. — [Wikipedia](https://en.wikipedia.org/wiki/Recettear:_An_Item_Shop%27s_Tale)
- Potionomics: the designer framed every system from its "thematic concept" first and chose a familiar mechanic (cards) because talking-based games can feel alienating. — [Game Developer](https://www.gamedeveloper.com/road-to-igf-2023/how-potionomics-turned-price-haggling-into-a-card-game)

### Inferences
- A gambling moment (TCG pack opening) carries players through slow parts. For a repair stall, the equivalent is diagnosing a used part or running the first test after repair.
- Demand mechanics only work if they visibly change what customers do; otherwise players ignore them (Moonlighter before the patch).
- The car game's "repairs lose money early" shows a margin curve that reveals itself over time: the player learns which repairs are worth doing. For cyberware, parts where tuning adds value above its cost should exist alongside ones where it doesn't.

### Gaps
- No GDC postmortems found for Recettear, Moonlighter or Potionomics economics specifically (searched only lightly).

## 7. Concrete lessons for a cyberware repair stall (inferences only, based on findings above)

### Takeaway
Keep the base × condition% × tune% formula hidden behind readable feedback (reaction faces, price memo, inspection bands). Make each risk visible before the choice, and tie long-term growth (reputation, unlocks) to fair dealing so that greed always has a cost.

### Cited Findings
- (See sections 1-6; this section only synthesises.)

### Inferences
- **Used vs new:** Show used parts as a condition range that narrows after paid inspection (Dealer's Life Competence, Probably Stolen inspection actions). The chance of a return should be shown as a risk level so the comeback feels earned.
- **Merchant every 2 days:** Use a limited, level-gated catalogue (Recettear). Occasionally offer a "suspicious bargain" (a corporate leak) with a visible police-risk tag.
- **Buy-back from customers:** Use Recettear-style buy-in haggling, with sellers who may overstate value (Probably Stolen). Some sellers are informants, which ties into police risk.
- **Pricing feedback:** 4-tier customer reactions plus a per-model ledger (Moonlighter). A precision bonus such as "Near Pin" plus a first-offer combo (Recettear) adds skill expression.
- **Reputation:** Raise customer budgets for fair or no-haggle deals (Recettear), and possibly a Shop Titans-style energy trade between greedy and generous deals.
- **Rent:** Stepped weekly increases with an itemised end-of-week bill (Papers, Please / Recettear Survival). A soft failure that keeps progress (Recettear NG restart).
- **Slots:** Separate display, drawer and hidden slots; expansion is the main reward (Moonlighter showcases, Recettear store size, Probably Stolen hiding).
- **Avoid:** Demand systems that don't change customer behaviour; one dominant markup; routine without new information.

### Gaps
- Not covered due to tool-call budget: Holy Potatoes! A Weapon Shop?!, Supermarket Simulator, Gas Station Simulator, Wilmot's Warehouse, Potion Craft haggling, Stardew shipping comparison, Moonlighter backpack curses.
