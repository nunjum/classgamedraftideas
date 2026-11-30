# L2 — Trace the Tiers

> **Genre:** Reverse detective / deck-builder (digital + printable card version)
> **Players:** 1–4 (co-op) · **Time:** 10–15 min · **Teaches:** LG2 (tier visibility), LG1 (indicators), LG3 (ownership hints)

## 1. Premise
A viral video claims a popular hoodie is made with forced labor. The brand says "our factories are audited." Your newsroom has **10 days** before publication to prove it either way. Start at the brand (Tier 0) and dig down to the cotton field (Tier 4).

## 2. The tier ladder

| Tier | Example (Hoodie) | What's normally visible | What's normally hidden |
|---|---|---|---|
| T0 Brand | *Lumen Retail* | Sustainability report, supplier list | Who its suppliers' suppliers are |
| T1 Assembly | *Brightloom Apparel* (cut & sew) | Audit summary, export records | Subcontracting during peak season |
| T2 Fabric | Knitting & dyeing mill | Customs exporter name | Which yarn went into which order |
| T3 Yarn | Spinning mill | Sometimes a certificate | Lint origin, labor transfers |
| T4 Raw material | Cotton gin / farms | Almost nothing | Who picked it, and under what conditions |

Visibility **drops at every tier**. That's the main lesson.

## 3. Core loop (per tier)

1. **Reveal tier card.** Shows the company name, country, and a "fog level" from 1–5.
2. **Choose an investigation method** (spending days and budget):

| Method | Cost | Strength | Weakness |
|---|---|---|---|
| 📦 Shipment / trade records | 1 day | Links buyer↔seller reliably | Shows the company, not labor conditions |
| 🏢 Corporate registry | 1 day | Reveals owners and sister companies | Offshore shells block it (fog +2) |
| 📋 Audit report request | 2 days | Shows factory conditions | Announced audits get "staged"; T1 only |
| 🛰 Satellite imagery | 2 days | Shows facilities, new dorms, fences | Can't show who's inside |
| 🗣 Worker interviews (via NGO) | 3 days | Strongest labor evidence | Risky for workers; needs a safety plan |
| 📰 Open-source / local media | 1 day | Cheap context | May be unverified or propaganda |

3. **Roll fog:** method strength vs. tier fog determines **Clear / Partial / Blocked** results.
4. **Collect clue cards.** Each clue is tagged *link*, *ownership*, or *labor indicator*.
5. **Advance** when you have a *link* clue to the next tier, or **stop** and publish with what you have.

## 4. Clue cards (sample deck, 18 cards)

| Clue | Type | Tier |
|---|---|---|
| Bill of lading: Brightloom → Lumen, 18k units | link | T0→T1 |
| Brightloom shipped 2× its audited capacity in Q4 | labor (unauthorized subcontracting) | T1 |
| Fabric supplier shares an address with a "trading company" | ownership | T2 |
| Yarn certificate names Kestrel Spinning Co. | link | T2→T3 |
| Satellite: new dormitory blocks + perimeter fence at Kestrel | labor (restriction of movement?) | T3 |
| Kestrel job ads: "transferred workers, centrally managed" | labor (abuse of vulnerability) | T3 |
| Registry: Kestrel owned by Tidewell Investments | ownership → Boss | T3 |
| Gin purchase ledger from Kestrel Province | link | T3→T4 |
| Worker interview: wages paid to a "manager," not to workers | labor (withholding of wages) | T4 |
| **Red herring:** anonymous forum post claiming child labor at T1 | unverified | T1 |
| **Red herring:** competitor-funded "report" | unverified | T2 |

**Verification rule:** a labor claim only counts if it's backed by **2 independent clue types** (e.g. satellite + interview). This teaches corroboration.

## 5. Events (draw one every 3 days)
* **Brand legal letter:** "Publish and we sue." Lose 1 day unless you have 2+ verified clues.
* **Supplier switch:** the brand drops Brightloom ("cut and run"). Discuss: does that help workers?
* **Source at risk:** an interviewee is identified. Choose to protect the source (lose the clue) or publish (+evidence, +Harm).
* **Peak season:** T1 subcontracting doubles, and a new hidden T1.5 card appears.

## 6. Scoring & endings
| Ending | Condition |
|---|---|
| 🏆 **Airtight story** | Reached T4, 3+ verified labor indicators, ownership clue found |
| ✔ **Solid story** | Reached T3, 2 verified indicators |
| ⚠ **Retraction risk** | Published with unverified clues |
| ✘ **No story** | Out of days before T2 |

Output to hub: `evidence[]` = verified indicators; ownership clues unlock **Tidewell** on the Boss map without spending a subpoena.

## 7. Printable version
* 5 tier cards, 6 method cards, 18 clue cards, 6 event cards, 1 d6 for fog.
* Fog roll: d6 + method strength (1–3) ≥ fog level + 2 → Clear; = fog+1 → Partial; else Blocked.

## 8. Variants (replayability)
Swap the product deck: **EV battery** (cobalt/graphite), **chocolate** (cocoa farms), **PPE gloves** (rubber), **seafood**. Same engine, new JSON.

## 9. Debrief prompts
1. Where did your visibility collapse, and what would have fixed it (law, data, tech)?
2. Was the brand lying, or did it genuinely not know? Does that matter?
3. When the brand "cut and ran," who lost?

## 10. Build notes
* Data: `data/tiers-hoodie.json` (tiers, methods, clues, events).
* Real-data tie-in: shipment links can mirror the structure of Sayari trade records (shipper → consignee → HS code), but **entity names stay fictional**.
* Backlog: E1.1 engine · E1.2 hoodie deck · E1.3 printable PDF · E1.4 second product deck.
