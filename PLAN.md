# PLAN: FINAL BOSS / Follow the Chain

## 1. Milestones

| Milestone | When | Output | Done when |
|---|---|---|---|
| **M0: Ideate** (S11) | This week | Personal repo: concept, spec, backlog, plan, playable prototype with real backstories | Repo URL submitted |
| **M1: Merge** | Next class | Ideas moved into the Lab repo; teams claim levels/team slots | PR merged into `final-boss-fall-2026`; every level has an owner |
| **M2: Content pass** | +1 week | Real worker data in Cost of a Shirt; team-slot levels drafted; backstories peer-checked | Every level meets the Definition of Done (SPEC §10) |
| **M3: Playtest** | Session before final | Full class playthrough; issues logged | All P0 issues fixed or cut; sources re-checked |
| **M4: Final Boss Day** | Final session | Live campaign + live Sanctions Summit + backstory debrief | Runs from the GitHub Pages URL |

## 2. Upload to your personal GitHub (S11 submission)

Download the zip, unzip it, then run:

```bash
cd final-boss-ideas
git status                      # repo is already initialised with history
git branch -M main
gh repo create final-boss-ideas --public --source=. --push
# or create an empty repo on github.com, then:
# git remote add origin https://github.com/<you>/final-boss-ideas.git && git push -u origin main
```

Turn on **Settings → Pages → Deploy from a branch → main / (root)** to get a playable link (github.com itself only shows the code). Submit the repo URL and the Pages link.

**Uploading through the GitHub website instead?** `index.html` is self-contained, so *Add file → Upload files → index.html* is enough to make the game work. Upload the rest (docs, source) for the full repo.

## 3. Moving into the Lab repo (in class)

```bash
git clone https://github.com/Ethical-Tech-CoLab/final-boss-fall-2026.git
cd final-boss-fall-2026
git checkout -b ideas/<your-name>
mkdir -p ideas/<your-name> && cp -r ../final-boss-ideas/* ideas/<your-name>/
git add . && git commit -m "Add <your-name>: Follow the Chain prototype + real backstories"
git push -u origin ideas/<your-name>
gh pr create --fill
```

No write access? Fork first and open the PR from your fork. Once the class agrees on a direction, promote the chosen prototype to the repo root.

## 4. Proposed Lab repo layout

```
final-boss-fall-2026/
├── README.md  LICENSE  CONTRIBUTING.md  CODE_OF_CONDUCT.md
├── .github/ISSUE_TEMPLATE/ (bug, level-proposal, backstory-source) + pull_request_template.md
├── docs/            CONCEPT, SPECIFICATION, BACKLOG, PLAN, SOURCES, levels/
├── ideas/<student>/ everyone's original ideas, kept for credit
├── index.html  css/  js/core.js  js/realworld.js  js/levels/
└── data/            (later) JSON case content
```

## 5. Working agreements

- **Branches:** `level/<slug>`, `backstory/<slug>`, `fix/<slug>`. Never push straight to `main`.
- **PRs:** 1 review from another team; backstory PRs also need a source check.
- **Sources:** every backstory fact links to a source; allegations are attributed; add the "last checked" date.
- **Standup (5 min/class):** done / next / blocked.

## 6. Roles

| Role | Responsibility |
|---|---|
| Shell lead | `core.js`, home page, Pages deploy |
| Level teams (2–3) | One level each: design, code, discussion prompts |
| Backstory & sources editor | `realworld.js`, `SOURCES.md`, fact-check, re-check before class |
| Data lead | Swap illustrative worker data for the garment wage dashboard data; optional Sayari records |
| Playtest lead | Runs M3, triages issues |
| Facilitator | Bingo cards, live Summit, debrief |

## 7. Risks

| Risk | Mitigation |
|---|---|
| A backstory goes out of date (appeals, new list additions) | "Last checked" date + re-check task (C5) before class |
| Defamation / unfair accusation | Fictional actors in gameplay; real cases only in attributed, hedged backstories |
| Too many levels, none polished | Built levels are already playable; teams focus on content + 2 team slots |
| Classroom Wi-Fi fails | No runtime APIs; fonts fall back to system fonts (B6: self-host) |
| Trivialising real suffering | Ethics rules (SPEC §8), dignity review, sober visual style |

## 8. Debrief flow (final session, ~15 min)

1. Open the home page **Backstories** section on the projector.
2. For each level played, ask: *What did the game get right? What did it simplify? What's still disputed?*
3. Close with: *Who had the power to fix it, and who carried the risk?*
