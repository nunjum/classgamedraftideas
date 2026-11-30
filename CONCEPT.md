# CONCEPT: FINAL BOSS / Follow the Chain

> S11 · Ideate the final in-class gamified experience · Ethical Tech CoLab, Fall 2026
> Theme: supply chains × geopolitics × forced labor & transnational crime

## 1. One-line pitch

An investigative browser game in eight parts. Players work as customs officers, journalists, compliance analysts, negotiators, and town councils to trace where forced labor and illicit money hide inside everyday goods. Everything they uncover feeds a **final case** against a conglomerate hidden behind shell companies.

## 2. Core idea: fictional cases, real backstories

Every company, person, place, and vessel in the game is **fictional**, so nobody real is accused in gameplay. But every level is **built on a documented real-world case**. When a player finishes a level, a **"The real backstory"** panel explains what actually happened, how the game maps to it, what is still disputed, and where to read more.

> *"Here's what you just played. Here's the real story behind it."*

| Level | In the game (fictional) | The real backstory |
|---|---|---|
| 00 Red Flag Bingo | Testimonies from composite workers | ILO Indicators of Forced Labour (11 indicators) |
| 01 Customs Desk | "Kestrel Province", *Sea Lantern 7* | UFLPA rebuttable presumption & Entity List (Xinjiang); CBP Withhold Release Orders on fishing vessels |
| 02 Trace the Tiers | Lumen Retail → Brightloom → Kestrel Spinning | Xinjiang cotton passing through traders outside Xinjiang; Tier 1 audits vs. Tier 3–4 risk |
| 03 Refinery Ledger | Port Saffra refinery, Eastern Ressa lots | Sudan's war gold smuggled to UAE refiners (SMRC, The Sentry, Swissaid); OECD 5-step guidance |
| 05 Sanctions Summit | Velmora, Nordhaven, Saffra… | EU Forced Labour Regulation (applies Dec 2027), UFLPA, Section 301 tariffs, beneficial-ownership rollback |
| 06 Cost of a Shirt | Composite garment workers | Clean Clothes Campaign T-shirt price breakdown; Public Eye *Squeezed Dry* (2026) |
| 07 Heavy Metal Town | Ferrum Ridge | Kabwe, Zambia lead contamination and the class action against Anglo American South Africa |
| ☠ Final case | Hydra Holdings, Cobalt Family Trust | RSF-linked front companies in the UAE; US Corporate Transparency Act narrowing |

Sources for every backstory are linked in-game and listed in [`SOURCES.md`](SOURCES.md).

## 3. Why a game?

Supply-chain harm is hard to see because it is spread out. There is no single villain. There is a brand, a supplier, a sub-supplier, a recruiter, a shipping company, a refinery, a trust, and a customs officer under political pressure. A game lets players **take each of those roles**, feel the pressures that come with them (time, volume targets, diplomacy, missing data), and practise the red flags real investigators use. The backstory then closes the gap between the simulation and the world.

## 4. Learning goals

| # | After playing, a student can… |
|---|---|
| LG1 | Name and spot the **11 ILO indicators of forced labour** |
| LG2 | Trace a product from **Tier 0 to Tier 4** and explain where visibility breaks down |
| LG3 | Explain **beneficial ownership**, and how shells, nominees and trusts hide it |
| LG4 | Describe how **geopolitics** (import bans, tariffs, diplomacy, sanctions) changes enforcement |
| LG5 | Apply the **OECD 5-step due-diligence** frame to a sourcing decision |
| LG6 | Explain **who captures value and who carries the cost** in a supply chain |
| LG7 | Connect a simulated scenario to a **real, sourced case**, and say what is proven, alleged, or disputed |

## 5. Campaign structure

```
 HOME (one-page site): hero flow map · level index · backstories · case file
   │
   ├── 00 Red Flag Bingo (warm-up)
   ├── 01 Customs Desk ★ ──┐
   ├── 02 Trace the Tiers ★ ┤  ★ = passes evidence + leads
   ├── 03 Refinery Ledger ★ ┤
   ├── 04 The Fee (team slot)
   ├── 05 Sanctions Summit │
   ├── 06 Cost of a Shirt  │
   ├── 07 Heavy Metal Town ┤
   ├── 08 Shadow Fleet Radar (team slot)
   └── FINAL CASE: Hydra Holdings ◄── evidence = extra subpoenas, leads = pre-revealed nodes
```

Every level ends with: **result → discussion prompt → the real backstory.**

## 6. Level summaries

- **00 Red Flag Bingo:** a caller reads composite testimonies. Stamp each indicator you hear, and wrong marks bounce off. Completed lines become evidence.
- **01 Customs Desk:** an inspection sim. You have 12 hours to open documents across 7 shipments, then release or detain each one. Harm vs. diplomatic Pressure, plus a call from the trade minister.
- **02 Trace the Tiers:** follow a hoodie from brand to cotton field with dice rolls against "fog." A labor claim only counts once 2 independent sources back it up.
- **03 Refinery Ledger:** walk the OECD 5 steps as a refinery compliance officer: policy, review 8 gold lots against a volume target, the audit, then the public report.
- **05 Sanctions Summit:** lobby 7 AI delegations over 3 rounds with crisis cards and an animated vote, then expose the hidden smuggler. A live version for the whole class is in `docs/levels/`.
- **06 Cost of a Shirt:** drag 30 coins into jars, then see the real split. Meet a composite worker and test the living-wage slider, including the markup cascade.
- **07 Heavy Metal Town:** 10 decades of a mining town with delayed health effects and changing owners. Ends with an asymmetry chart of who captured the value and who carried the cost.
- **Final case: Hydra Holdings:** spend subpoenas on an ownership graph, avoid the nominee traps, and name the ultimate beneficial owner.

## 7. Look & feel

Editorial and investigative, built for a mature audience: serif headlines, monospace labels, thin line icons, and a muted palette (brass, brick, slate, sage). Paper "case documents" and official-style stamps. One-page layout with a numbered level index, inspired by the structure of floramaxwell.de but with a sober tone.

## 8. Ethics

1. **Fictional actors, real patterns.** No real private individuals or companies appear in gameplay.
2. **Backstories are sourced and hedged.** Allegations are labelled as allegations; denials are included; ongoing cases are marked "check current status."
3. **Workers are people, not points.** The Harm meter is described as people, and composite workers are written with dignity.
4. **Content warning** before any narrative level about abuse (The Fee).
5. **Re-check sources before each class.** Several cases (Kabwe, Sudan/UAE, UFLPA) are moving.
