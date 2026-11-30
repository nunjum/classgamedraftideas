# FINAL BOSS: Follow the Chain

*S11 — Ideation for the final in-class gamified experience (Ethical Tech CoLab, Fall 2026)*

A co-op investigation game about **supply chains, geopolitics, forced labor, and transnational crime**. Players inspect shipments, trace suppliers tier by tier, and finally take on **Hydra Holdings**, a fictional conglomerate hidden behind shell companies.

## ▶ Play it

**`index.html` is a single self-contained file**: all styles and code are built in. Double-click it to play locally, even without the other folders.

### Put it online (GitHub Pages)
github.com only *shows the code* of an HTML file; it doesn't run it. To play in the browser:
1. Upload `index.html` (or the whole repo) to your GitHub repo.
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
3. After about a minute, your game is live at `https://<your-username>.github.io/<repo-name>/`.

### Editing
The readable source lives in `css/`, `js/` and `dev.html`. Open `dev.html` while you edit, then rebuild the single file:
```bash
python3 tools/build.py     # regenerates index.html
```

The site is one scrolling page in an editorial, investigative style: serif headlines, small monospace labels, thin line icons, and a muted palette. The hero is an animated map of simulated trade flows, followed by ticker strips, a numbered level index, a live meter bar, and a case file of evidence. Each level opens in a slide-up panel. Keyboard: `S` levels, `A` warm-up, `B` final case.

| # | Level | What you do |
|---|---|---|
| 00 | **Red Flag Bingo** | Listen to the caller's testimonies, stamp the ILO indicators you hear, and get your marks verified |
| 01 | **Customs Desk** ★ | Run the port: flip documents open on a tight clock, stamp shipments released or detained, and field the trade minister's call |
| 02 | **Trace the Tiers** ★ | Dig through a fog-covered tier ladder with dice rolls; a clue board needs 2 sources per labor claim |
| 03 | **The Refinery Ledger** ★ | Follow the OECD 5-step process with a volume gauge, a CEO lot, an animated audit, and a public report |
| 05 | **Sanctions Summit** | Lobby 7 AI delegations around a round table, react to crisis cards, watch an animated vote, and find the smuggler |
| 06 | **Cost of a Shirt** | Drag coins into jars, see the reveal, meet a worker, and test a living-wage slider with markup cascade |
| 07 | **Heavy Metal Town** | Steer a smoking town sim across 10 decades, with delayed health effects and an asymmetry chart at the end |
| ☠ | **Hydra Holdings** | The boss: subpoena an animated ownership graph and name the beneficial owner |

★ = feeds evidence and pre-revealed nodes into the boss. Every 3 pieces of evidence = +1 subpoena.
Levels 04 *The Fee* and 08 *Shadow Fleet Radar* are open team slots.

> **Cost of a Shirt:** the price split follows the Clean Clothes Campaign estimate (approx.). The three worker profiles are composites with illustrative numbers. Replace `WORKERS` in `js/levels/shirt.js` with your garment wage dashboard data.

### Code layout
```
index.html          BUILT single-file game (generated; don't edit by hand)
dev.html            page shell for development (loads css/ and js/)
tools/build.py      inlines css/ + js/ into index.html
css/style.css       design system
js/icons.js         line-icon set; renders emoji shorthand in level data as SVG icons
js/realworld.js     real backstory + sources for each level
js/core.js          state, HUD, stage overlay, animation helpers, registerLevel()
js/main.js          home page: level list, console screen, reveal-on-scroll
js/levels/*.js      one file per level; each calls FinalBoss.registerLevel({...})
```
Adding a level means creating one file in `js/levels/`, adding a `<script>` tag to `dev.html`, running `tools/build.py`, and calling `registerLevel({ id, num, order, title, blurb, mount(root, api) })`. Call `api.finish()` when the player is done.

## 📁 Docs
| File | What's in it |
|---|---|
| [`docs/CONCEPT.md`](docs/CONCEPT.md) | Pitch, learning goals, **10 game ideas**, campaign structure, ethics |
| [`docs/SPECIFICATION.md`](docs/SPECIFICATION.md) | Systems, level contract, level specs, accessibility, definition of done |
| [`docs/BACKLOG.md`](docs/BACKLOG.md) | Prioritized epics and user stories, ready to become GitHub Issues |
| [`docs/PLAN.md`](docs/PLAN.md) | Milestones, how to upload / move into the Lab repo, roles, risks |
| [`docs/SOURCES.md`](docs/SOURCES.md) | **The real backstory** behind every level, with linked sources |

### Level design docs (`docs/levels/`)
| Level | Doc |
|---|---|
| L0 Red Flag Bingo (warm-up) | [`L0-red-flag-bingo.md`](docs/levels/L0-red-flag-bingo.md) |
| L2 Trace the Tiers | [`L2-trace-the-tiers.md`](docs/levels/L2-trace-the-tiers.md) |
| L3 The Refinery Ledger | [`L3-refinery-ledger.md`](docs/levels/L3-refinery-ledger.md) |
| L5 Sanctions Summit (live finale) | [`L5-sanctions-summit.md`](docs/levels/L5-sanctions-summit.md) |
| L6 Cost of a Shirt | [`L6-cost-of-a-shirt.md`](docs/levels/L6-cost-of-a-shirt.md) |
| L7 Heavy Metal Town | [`L7-heavy-metal-town.md`](docs/levels/L7-heavy-metal-town.md) |

## 🤝 Joining the Lab repo
These ideas will be merged into [`Ethical-Tech-CoLab/final-boss-fall-2026`](https://github.com/Ethical-Tech-CoLab/final-boss-fall-2026). See `docs/PLAN.md` §2.

## ⚖️ Fictional cases, real backstories
Every company, person, place, and vessel **in the game** is fictional, so nobody real is accused in gameplay. But every level is built on a documented case. When you finish a level, a **"The real backstory"** panel explains what actually happened (UFLPA and Xinjiang cotton, CBP orders against named fishing vessels, Sudan's war gold and UAE refiners, Kabwe's lead contamination, the Clean Clothes Campaign T-shirt breakdown, beneficial-ownership loopholes), what's disputed, and where to read more. All of it is collected in [`docs/SOURCES.md`](docs/SOURCES.md).

## License
Code: MIT · Content: CC BY 4.0 (proposed)
