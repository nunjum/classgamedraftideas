# SPECIFICATION: FINAL BOSS / Follow the Chain

Version 0.3 · 30 Nov 2026 · status: playable prototype (7 levels + final case)

## 1. Scope

| In scope (v1, in-class) | Out of scope (v1) |
|---|---|
| Static site: HTML/CSS/vanilla JS, no build step, GitHub Pages | Accounts, servers, databases |
| One-page home + 7 playable levels + final case | Real-time multiplayer networking |
| Shared state: meters, evidence, leads passed to the final case | Live API calls (Sayari/Tavily) at runtime |
| "Real backstory" panel per level with linked sources | Naming real companies/people as wrongdoers in gameplay |
| Facilitator discussion prompts | Native mobile apps |

## 2. Players & session

- Students in class, solo or in pairs. One laptop per pair, plus a projector for debrief.
- Each level takes 6–12 minutes. The full campaign is about 60–75 minutes, or groups split the levels as stations.
- Desktop first, but responsive down to 390 px.

## 3. Architecture

```
index.html            BUILT single file (all CSS/JS inlined): what you deploy
dev.html              development shell that loads css/ and js/
tools/build.py        inlines css/ + js/ into index.html
css/style.css         design tokens + components
js/icons.js           line-icon set; renders emoji shorthand in level data as SVG icons
js/core.js            state, HUD, stage overlay, helpers, registerLevel(), endScreen()
js/realworld.js       backstory content + sources per level (FinalBoss.REAL)
js/main.js            home page: level index, flow-map canvas, backstories, case file
js/levels/<id>.js     one file per level
```

### 3.1 Level contract

```js
FinalBoss.registerLevel({
  id: 'customs', num: '01', order: 1, star: true,       // star = feeds the final case
  title: 'Customs Desk', minutes: 8, teaches: '…', blurb: '…', tags: [['…']],
  mount(root, api) { /* render into root */ },
  unmount() { /* stop timers / animation loops */ }
});
// inside a level
FinalBoss.apply({ integrity: +10, harm: 0, pressure: +5 });
FinalBoss.addEvidence('Customs Desk', 'ILO: retention of ID documents', 'S-104');
FinalBoss.S.flags.kestrel = true;          // lead → pre-reveals a node in the final case
api.finish();                              // marks level complete
FinalBoss.util.endScreen(root, {...});     // auto-appends the real backstory for this level
```

### 3.2 Backstory contract (`js/realworld.js`)

```js
FinalBoss.REAL.customs = {
  title, lead,                 // one-line framing
  facts:   [ '…' ],            // each fact traceable to a source below
  maps:    [ '…' ],            // how game elements map to the real case
  disputed: '…',               // optional: denials, ongoing litigation, data caveats
  sources: [ ['Label', 'https://…'] ]
};
```

Rules: write in your own words (no long quotes), label allegations as allegations, include denials, and add a "last checked" date.

## 4. Global systems

| System | Meaning | Range |
|---|---|---|
| Integrity | Correct, evidence-backed decisions | 0–100 |
| Harm | Goods made with forced labor or conflict gold that got through (represents people) | 0–100, lower is better |
| Pressure | Political/commercial backlash from over-enforcement, refusals, false accusations | 0–100 |
| Evidence | Verified red flags (exhibits in the case file) | every 3 = +1 subpoena (max +3) |
| Leads (`S.flags`) | Entities exposed in levels: `kestrel`, `orunref`, `seaop`, `hydra`, `tidewell` | pre-revealed in the final case |

## 5. Level specs (as built)

| Level | Resource | Core verbs | Win/score | Leads out |
|---|---|---|---|---|
| 00 Bingo | 15 calls | mark → lock in | lines (≤3 evidence) | none |
| 01 Customs | 12 inspection hours | open doc, release, detain | correct calls; flags revealed only after deciding | kestrel, orunref, seaop |
| 02 Tiers | 14 days | choose method, roll d6 vs fog, advance, publish | deepest tier + verified tiers (2 labor clues) | hydra, tidewell |
| 03 Refinery | 12–18 review hours (by policy) | open doc, accept / mitigate / suspend / reject, report | volume vs risk matrix; audit; honest report | orunref, hydra |
| 05 Summit | 4 tokens/round × 3 | lobby, leak, end round, accuse | strong clauses passed (6/8 votes), smuggler caught | none |
| 06 Shirt | 30 coins | drag/allocate, slider, toggles | guess error; living-wage what-if | none |
| 07 Town | 5 actions/decade × 10 | expand, screen, remediate, demand, sue… | ending by contamination & health; asymmetry chart | tidewell |
| Final case | 5 subpoenas + bonus | subpoena node, accuse | correct UBO + ≥2 of 3 flagged suppliers linked | none |

## 6. Visual design system

- **Type:** Newsreader (serif headlines), Inter (UI), IBM Plex Mono (labels). Falls back to Georgia/system/monospace offline.
- **Color:** bg `#0e0e10`, card `#16161a`, ink `#ebe7df`, brass `#d2ad5b`, brick `#c26b5a`, red `#bf513f`, slate `#7f9cb8`, sage `#77a593`.
- **Components:** paper case documents (flip open), double-ruled stamps, mono chips, thin meters, ticker strips, numbered index rows, backstory accordions.
- **Motion:** eased transitions, flip and slide animations, canvas flow map, smoke particles, self-drawing charts. Respects `prefers-reduced-motion`. No confetti or bounce.
- **Icons:** thin line SVGs only (`js/icons.js`). No emoji are rendered.

## 7. Accessibility

Keyboard operable (Enter/Space on all interactive cards, Esc closes levels, S/A/B shortcuts on home). Colour is never the only signal (labels and stamps accompany it). Contrast ≥ 4.5:1 for body text. Reduced-motion support.

## 8. Content & ethics

1. All entities in gameplay are fictional; real cases appear only in sourced backstories.
2. Allegations are attributed (e.g. "according to The Sentry", "according to the claimants' lawyers"), and denials are included.
3. Ongoing cases are flagged; sources are re-checked before each class.
4. Cost of a Shirt: the price split follows the Clean Clothes Campaign estimate (approx.); worker profiles are composites with illustrative numbers until replaced with dashboard data.
5. No graphic violence; a content warning precedes narrative abuse content.

## 9. Testing

- Automated: a headless Chrome playthrough (Playwright) of every level, checking for console errors and taking screenshots.
- Manual: playtest with 3+ classmates; log issues with the `playtest` label.

## 10. Definition of done (per level)

- [ ] Playable start to finish in ≤ 12 minutes
- [ ] Calls `api.finish()` and updates meters/evidence
- [ ] Has a `FinalBoss.REAL[id]` backstory with ≥ 2 sources
- [ ] Keyboard playable; no console errors
- [ ] Peer-reviewed by another team (content + sources)
