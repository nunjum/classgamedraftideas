# L7 — Heavy Metal Town

> **Genre:** Turn-based town/externality simulation (inspired by the Kabwe, Zambia lead & zinc legacy)
> **Players:** 1–3 · **Time:** 10–15 min (10 turns = 10 decades) · **Teaches:** LG6 (intergenerational harm), LG4 (commodity geopolitics), externalities & asymmetry

## 1. Premise
You are the council of **Ferrum Ridge**, a fictional town built around a lead-and-zinc mine and smelter. You play **100 years in 10 turns**. Metal prices rise and fall with wars and booms in distant countries. The mine brings jobs and export revenue, and it leaves behind lead dust that stays in the soil for generations.

*Fictional town; the design is inspired by documented legacy-mining cases like Kabwe. The class's Project Trace (Zinc Asymmetry Framework) supplies cited background.*

## 2. Town stats

| Stat | Meaning |
|---|---|
| 💰 Revenue | Taxes and royalties from the mine |
| 👷 Jobs | Local employment |
| 🧒 Child health | Inverse of average blood-lead level in children (hidden at first) |
| 🌱 Soil contamination | Accumulates; decays extremely slowly |
| 🏛 Trust | Community trust in the council |
| 🌍 Leverage | Bargaining power vs. the mining company / foreign buyers |

**Key asymmetry:** Revenue and Jobs respond **this turn**. Contamination builds **forever**, and Child health effects show up **one to two turns later**.

## 3. Turn structure (one decade)
1. **World event card** sets the metal price (boom / bust / sanctions / war demand / green-tech demand for zinc).
2. **Ownership card:** who runs the mine this decade (colonial company → state-owned → privatized foreign owner → abandoned/informal). Each owner changes rules (who pays for cleanup, safety standards).
3. **Council allocates 5 action points:**

| Action | Effect |
|---|---|
| ⛏ Expand production | +Revenue, +Jobs, ++Contamination |
| 🧪 Pay for health screening | Reveals Child health stat; −Revenue |
| 🧹 Soil remediation (one district) | −Contamination locally; expensive; slow |
| 🏘 Relocate a school/clinic | +Child health; −Trust (displacement) |
| 📢 Demand cleanup from owner | Uses Leverage; may fail if owner is offshore/shell |
| ⚖ Legal claim / international attention | Costs 2 turns to resolve; can unlock a cleanup fund |
| 🧑‍🔧 Support informal recyclers / miners | +Jobs after closure; +Contamination unless funded safely |

4. **Consequence phase:** reveal delayed effects from earlier turns.

## 4. Narrative beats
* **Turn 3 — The boom:** global demand surges; investors offer to double output.
* **Turn 5 — Privatization:** a foreign holding company buys the mine. Its owner traces to a shell in Port Saffra (→ optional Boss link).
* **Turn 6 — Closure:** the mine shuts when prices crash. Jobs collapse; the waste dumps stay.
* **Turn 7 — Informal mining:** residents reprocess waste piles to survive.
* **Turn 8 — The report:** an international study names Ferrum Ridge among the most polluted places. Who is responsible: the original company, the state, or the last owner?
* **Turn 10 — The new demand:** zinc is "critical" for the energy transition. A new company wants to reopen the tailings. Final decision.

## 5. Endings (based on final stats)
* 🌱 **Repair:** contamination falling, child health recovering, cleanup funded by past owners
* ⚖ **Partial justice:** some remediation, ongoing exposure
* 💀 **Sacrifice zone:** revenue was extracted, harm stays local
* 🔁 **Repeat:** reopened for green-tech zinc without cleanup conditions

## 6. The asymmetry chart (end screen)
A line chart of all 10 decades: **who captured the value** (foreign owners, buyers, national treasury) vs **who carried the cost** (local children's health, soil). This is the "Zinc Asymmetry" visual and the main takeaway.

## 7. Debrief prompts
1. Why did delayed health effects make it easier to keep expanding?
2. When ownership changed hands five times, who was liable for the past?
3. Is reopening the mine for "green" zinc a just transition? What conditions would make it one?
4. How does this connect to forced labor and crime? (Informal mining, lack of enforcement, shell ownership)

## 8. Build notes
* Data-driven: `data/ferrum-events.json`, `data/owners.json`
* Simple deterministic model with ±random price swings (seeded so the class can compare runs)
* Uses the dataviz palette for the end chart
* Sources page: cite the class's Project Trace materials and published reports on Kabwe lead contamination; **no real individuals depicted**
* Backlog: E6.1 sim model · E6.2 event deck · E6.3 asymmetry chart · E6.4 balance playtest
