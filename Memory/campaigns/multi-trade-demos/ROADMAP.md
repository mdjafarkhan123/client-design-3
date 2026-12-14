# Multi-trade demos — roadmap

**Plan:** `docs/plans/multi-trade-demos/plan.md` — short path; core and order proposed 2026-11-23, Jafar said
"start the setup"

| Part | Reads | Delivers | Waits for | Done when | State |
| --- | --- | --- | --- | --- | --- |
| 1 Kickoff | — | plan, notes, roadmap | — | committed | Done |
| 2 Trade folders and build | core | `trades/cleaning/`, trade-safe links, demo build into `dist/<trade>/`, client build at `/` | 1 | `/cleaning/` pages match today's at 1440 and 390; a link check over `dist/` finds no broken link, font, icon or image; client build unchanged | Done |
| 3 All content in the trade folder | core | every text file, the blog and all photos moved into `trades/cleaning/`; nothing shared (Jafar, 2026-11-23) | 2 | `src/` holds no content; all 30 built pages match the pre-move build | Done |
| 4 Second trade | core | one more trade folder (a copy of `trades/cleaning/` with dummy text and its photos), made by Jafar himself | 3 | both trades build; the second shows no cleaning words or photos | Not started |
| 5 Vercel and guide | core | the demo deployed; "adding a trade" guide | 4, Jafar's Vercel account | live links open for both trades; a fresh agent adds a trade from the guide alone | Not started |
