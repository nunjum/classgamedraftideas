# L6 — Cost of a Shirt

> **Genre:** Drag-and-drop allocation puzzle + "reveal" + what-if slider
> **Players:** 1 or whole class (projected, with live voting) · **Time:** 6–8 min · **Teaches:** LG6 (who carries the cost), LG2 (value chain)

## 1. Premise
A shirt sells for **$30**. Thirty coins sit on the counter. Your job is to put them where you think the money actually goes. Then the game shows you the real split, and how little it would cost to pay a living wage.

## 2. Stage 1 — Guess the split
Drag 30 coins into buckets:

| Bucket | Includes |
|---|---|
| 🏬 Retailer | Store/rent, staff, retail margin |
| 🏷 Brand | Design, marketing, overhead, profit |
| 🚢 Transport, duties & intermediaries | Shipping, insurance, import tariffs, agents |
| 🏭 Factory | Overhead, profit, machinery |
| 🧵 Materials | Fabric, trims, yarn, cotton |
| 👷 Garment worker wages | The people who sew it |

The game locks your guess and shows a bar chart of **your guess vs. the class average** (live mode).

## 3. Stage 2 — The reveal
Animated coins move to the "reference split." The usual pattern: retail and brand together take the majority, and **worker wages are a small fraction of the price** (often cited as only a few percent).

> ⚠ **Data rule:** we don't hard-code numbers from memory. The reveal uses a `data/shirt-split.json` file that the team fills from **cited** sources (industry cost breakdowns, NGO wage reports, and the class's South Asia garment export + wage dashboard). Each bucket shows its source on hover. If sources disagree, show a range.

## 4. Stage 3 — Worker lens
Pick a garment worker profile (composite, fictional): **Dhaka**, **Delhi**, or **Lahore**.
* Show monthly minimum wage vs. a living-wage benchmark (from the dashboard data)
* Hours of work needed to buy the shirt they made
* "What one month costs": rent, food, school fees, remittance home

## 5. Stage 4 — What-if slider
**"How much would the shirt cost if the worker earned a living wage?"**
* Slider: raise the wage share from current → living-wage level
* Toggle who absorbs it: 🏷 brand margin / 🏬 retailer / 🛒 consumer price / split
* Output: new retail price and change in brand margin. The usual "aha" is that the price increase is small relative to $30 if the cost isn't marked up at every step.
* Toggle **"markup cascade"** to show how each actor adding their % margin on top multiplies a small cost increase.

## 6. Stage 5 — Hidden costs (optional)
Flip cards that aren't in the price at all: river pollution from dyeing, overtime and health costs, recruitment fees paid by workers, forced labor in the cotton (links to L1/L2: Kestrel Province). **"Who pays these?"**

## 7. Scoring
Not about winning. You get:
* **Accuracy badge:** how close your Stage 1 guess was (sum of absolute error)
* **Evidence token** (to hub) for completing the living-wage what-if
* Class mode: a "most surprised" award for the bucket the room got most wrong

## 8. Debrief prompts
1. Which bucket did you overestimate most? Why do we assume workers get more?
2. If a living wage adds less than a coffee to the price, why hasn't it happened? (Power, competition, markup cascade, sourcing mobility)
3. Is "the consumer should pay more" the right frame? Who else could pay?

## 9. Build notes
* Pure HTML/JS: drag-and-drop with keyboard alternative (+/- buttons per bucket)
* Charts: simple SVG bars; colors are paired with labels
* Data: `shirt-split.json` (with `source` + `range` per bucket), `wage-profiles.json` from the garment dashboard
* Backlog: E5.1 allocation UI · E5.2 sourced dataset · E5.3 what-if engine · E5.4 live class voting (QR code + shared form, optional)
