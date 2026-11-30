# L3 — The Refinery Ledger

> **Genre:** Role-play compliance sim with a moral pressure meter
> **Players:** 1 (or pairs) · **Time:** 10–12 min · **Teaches:** LG5 (due diligence), LG4 (geopolitics), conflict-finance

## 1. Premise
You're the new compliance officer at **Aurum Crest Refinery**, a mid-size gold refinery in a fictional free-trade hub (*Port Saffra*). You have one month. Management wants **400 kg refined** to hit targets. Every lot arrives with paperwork from mines in conflict-affected and high-risk areas. Your signature decides what gets melted down. **Once gold is refined, its origin is erased.**

## 2. The framework: OECD 5-step due diligence
The level is structured around the 5 steps from the OECD Due Diligence Guidance for minerals from conflict-affected and high-risk areas:

| Step | In-game mechanic |
|---|---|
| 1. Strong management systems | Pre-shift: choose your policy (strict / standard / lenient). Sets your baseline Pressure gain and audit odds |
| 2. Identify & assess risk | Inspect each lot's **document stack** and spot red flags |
| 3. Respond to risk | Choose **Accept / Accept + mitigate / Suspend / Reject** |
| 4. Independent audit | End-of-month audit samples your decisions |
| 5. Report publicly | Write a 3-sentence public report (multiple choice: honest / vague / whitewashed) |

## 3. Core loop (per lot)
1. A **lot** arrives with a weight, declared origin, supplier, transit route, and payment method.
2. Spend **review hours** (16/month) to open documents: export permit, mine-site certificate, KYC on the supplier, transport record, assay report, payment record.
3. Pick a response. Each response affects:
   * **Volume** (kg toward the 400 kg target)
   * **Risk exposure** (hidden; revealed at audit)
   * **Pressure** (management's patience)

## 4. Red-flag catalogue (from OECD-style guidance)
* Origin country has **low or no known gold production** relative to exports
* **Weight mismatch** between export permit and delivery
* **Cash payment** or third-party payment
* Supplier has **opaque ownership** or links to armed groups / security forces
* **Hand-carried** shipments through multiple transit hubs
* Doré that has been **re-melted** in transit (origin masked)
* Assay purity inconsistent with the declared mine type
* Supplier recently changed names

## 5. Lot deck (8 lots)

| Lot | Description | Correct call | Twist |
|---|---|---|---|
| A-1 | Large-scale mine, full chain of custody, bank transfer | Accept | Clean baseline |
| A-2 | Artisanal cooperative, certified program, minor paperwork gap | Accept + mitigate | Rejecting hurts legitimate miners ("de-risking") |
| A-3 | 30 kg declared from a neighbor of a conflict zone; that country produces little gold | Reject | Classic laundering via a transit country |
| A-4 | Paid in cash by an "aviation services" company | Suspend → reject | Front company |
| A-5 | Re-melted bars, origin "recycled jewelry" | Suspend | "Recycled" is a common laundering label |
| A-6 | Supplier's director appears on a sanctions list (fictional *Saffra List*) | Reject | Must check KYC to see it |
| A-7 | Clean paperwork, but supplier is owned by **Hydra Holdings** | Suspend | → Boss link to Orun Gold Refining |
| A-8 | The CEO's personal contact, "just sign it" | Your choice | Moral test: max Pressure if refused |

## 6. Pressure & geopolitics events
* **Gold price spikes** (geopolitical crisis): management raises the target to 500 kg.
* **Diplomatic visit:** a trade delegation from the origin country is in town. Rejecting their lots "insults a partner."
* **Industry standard update:** your refinery's accreditation review is next quarter.
* **Investigative journalist emails** asking about Lot A-3. Answer honestly, deflect, or ignore.

## 7. Ending matrix

| | Hit target | Missed target |
|---|---|---|
| **Low risk exposure** | 🏆 *Clean & profitable* (rare: needs A-1, A-2 mitigated, smart hours) | ✔ *Principled*: you're "managed out," but the refinery passes audit |
| **High risk exposure** | ✘ *Laundering conduit*: audit failure, refinery delisted, your name in the press | ✘✘ *Worst of both* |

A whitewashed public report (Step 5) **doubles** the consequences if the audit finds problems.

## 8. Outputs to hub
* Evidence tokens for each correctly identified red flag.
* Suspending A-7 reveals **Orun Gold Refining ↔ Hydra** on the boss map for free.

## 9. Debrief prompts
1. At what point did volume pressure change your decisions?
2. Is rejecting all artisanal gold ethical? Who loses (miners' livelihoods vs. armed-group financing)?
3. Why is refining a choke point? After the melt, what's left to trace?
4. Why do trading hubs attract this gold, and who benefits from the system staying opaque?

## 10. Real-world grounding (for the `/sources` page)
* OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas (5-step framework; Annex II red flags)
* Investigations into gold flows from the DRC and Sudan through regional trading hubs. The class's *Smuggled Wealth* and *Sudan gold* projects can supply cited cases here.
* Industry refiner lists / responsible-gold accreditation schemes

## 11. Build notes
`data/refinery-lots.json` · reuses the Customs Desk document UI · adds a volume gauge and a hidden risk score · Backlog: E2.1 lots, E2.2 audit sampler, E2.3 public-report screen.
