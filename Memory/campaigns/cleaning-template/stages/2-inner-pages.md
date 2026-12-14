# Cleaning template — stage 2: inner pages

**Plan:** `docs/plans/cleaning-template/plan.md` — page list, data split, shared components and batch order
approved by Jafar 2026-11-19. Every part reads the core, `search.md` and `navigation.md`, then the topics named.
Design parts edit `design.pen`, so only one runs at a time; a build part may run beside the next design part.
Each design part delivers complete desktop (1440) pages and ends with Jafar's approval; phone (390) versions of
every page come later in their own pass (Jafar, 2026-11-19). Built pages stack below 1200px; the pass redraws
`BoVNM` too.
Jafar reviews whole pages, never a kit or components on their own (2026-11-19). Design parts
make the AI placeholder photos in `design.pen`; build parts copy them into `src/assets/images/`.

| Part | Reads | Delivers | Waits for | Done when | State |
| --- | --- | --- | --- | --- | --- |
| 11 Plan version 2 | `research-inner-pages.md` | topics, roadmap | — | Jafar approves the core and this order | Waiting for Jafar's word-by-word approval; he said start design |
| 12 Design: inner-page kit | — | Page Hero (photo and plain), Breadcrumbs, reading-text styles, header, menus and footer pointing at pages, shared sections as components | 11 | approved through the first complete pages | Drawn 2026-11-19 (desktop), `parts/inner-kit.md` |
| 13 Build: foundation | `reskin.md` | data split, shared sections, Page Hero, Breadcrumbs, structured data, quote form everywhere, menus and footer | 12, 14 | build passes; homepage at 1440 and 390 matches the design; menu works by keyboard | Done 2026-11-20 — proof: commits "Part 13 step 1–8"; Our work section waits for 27 |
| 14 Design: services | `services.md` | complete service page (Deep cleaning), then services overview, built from the kit | 12 | Jafar approves each page | Done 2026-11-19 — proof: `design.pen` `b5C4m`, `b5tnK` |
| 15 Build: services | `services.md` | six service pages from entries, overview, their data and placeholder copy | 13, 14 | checks in `services.md`; axe clean at 1440 and 390 | Done 2026-11-20 — proof: commits "Part 15"; matches `b5C4m`, `b5tnK`; axe clean |
| 16 Design: areas | `areas.md` | area page, areas overview | 14 | Jafar approves | Done 2026-11-19 — proof: `design.pen` `kDMUn`, `M5hgTO` |
| 17 Build: main pages A | `areas.md` § Areas overview, `company.md`, `prices-questions.md` | areas overview, about, reviews, pricing; one question list (main pages before templates, Jafar 2026-11-21) | 13, 16, 18 | checks in each topic; axe clean | Done 2026-11-21 — proof: `parts/main-pages-a.md`, commits from `9950ded` |
| 18 Design: company, prices, questions | `company.md`, `prices-questions.md` | about, reviews, pricing (no FAQ page, Jafar 2026-11-20) | 16 | Jafar approves | Done 2026-11-20 — proof: `design.pen` `z80LC`, `x6yqph`, `bFLkQ`; `parts/company-prices-questions.md` |
| 19 Build: main pages B | `getting-in-touch.md`, `company.md`, `our-work.md`, `blog.md` § list | contact, thank-you, careers, forms; Our work page and job entries; blog archive with Markdown posts | 17, 20, 22, 26 | checks in each topic; forms post to a test URL; axe clean | Done 2026-11-21 — proof: `parts/main-pages-b.md`, commits `3eb0dc0`–`a7ecde7` |
| 20 Design: getting in touch | `getting-in-touch.md`, `company.md` | contact, thank-you, careers | 18 | Jafar approves | Done 2026-11-20 — proof: `design.pen` `MeBZR`, `u1rfg`, `aGX1H` |
| 21 Build: page templates | `areas.md`, `blog.md`, `getting-in-touch.md` | area page from city entries (five), blog post (three articles in full), privacy and terms, not found | 19 | checks in those topics; axe clean | Done 2026-11-21 — proof: `parts/page-templates.md`, commits "Part 21" |
| 26 Design: our work | `our-work.md` | Our work page, homepage work section, service-page link | — | Jafar approves | Done 2026-11-20 — proof: `design.pen` `cP39V`, `Fyaof` |
| 22 Design: blog and reading pages | `blog.md`, `getting-in-touch.md` | blog list, article, privacy and terms, not found | 20 | Jafar approves | Done 2026-11-20 — `parts/reading-pages.md` |
| 23 Phone pass | `navigation.md`, each page's topic | 390 design of every page (homepage, menu, inner pages) in batches, then the build below 1200px | 21 | Jafar approves each phone page; built pages match at 390; axe clean | Done 2026-11-22 — `parts/phone-pass.md` |
| 24 Launch pass, version 2 | `search.md`, `reskin.md` | whole-site checks, `RESKIN.md` | 15, 17, 19, 21 | no 404 links; structured data parses; sitemap right; axe clean in four palettes; speed as part 10 | Done 2026-11-23 — [note](../parts/launch-pass-2.md) |
| 25 Test reskin | `reskin.md` | made-up company in a copy | 24 | data, images and Markdown only; time and fixes recorded | Done 2026-11-23 — 16 min; fixes `844bca7`–`bcf34b8`; rerun data-only |

Links to pages not built yet are expected between parts 13 and 21; part 24 proves none remain.
