# 21 — Build: page templates

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`areas.md`, `blog.md` § article, `getting-in-touch.md` § Privacy, § Terms, § Not found
**Stage:** Done 2026-11-21
**Code:** `main`
**Done when:** area page (five cities), blog post (three articles in full), privacy, terms and not found built from
`design.pen` (`kDMUn`; the reading pages in `parts/reading-pages.md`) at 1440; the checks in those topics pass;
build passes; axe clean; no 404 links

## Steps

- [x] Area page `/areas/<city>/` — matches `kDMUn`; one page per `cityEntries` entry with a `page`
  (`src/pages/areas/[slug].astro`, shared copy `src/data/area-page.js`, local questions `area:<city>` in
  `questions.js`)
- [x] Blog post `/blog/<slug>/` — matches `pguyV` (`src/pages/blog/[slug].astro`, copy `articlePage` in
  `blog.js`); five articles written in full
- [x] Privacy `/privacy/` and terms `/terms/` — match `iIAcG`, `DR11y`: one route `src/pages/[legal].astro`
  from `legal.js` entries (shared copy `legal-page.js`); reading row moved to `blog/_reading.scss`, used by
  `blog.scss` and `legal/legal.scss`; quote form consent links both pages
- [x] Not found `src/pages/404.astro` — matches `i0zgos`; copy `not-found.js`, styles in critical.css;
  404 status, noindex, not in the sitemap; new `sparkle` icon in `abovethefold.svg`
- [x] Build passes; axe clean at 1440 and 390

## Next

None. Next part: the phone pass (`NOW.md`).

## Proof

- Whole site: `dist` dead-link scan clean; structured data parses; area titles and `h1`s name each city

## Notes

- Legal text is data, not Markdown: numbered sections with blocks (paragraph, list, box, contact card) in
  `legal.js`; its header says it is not legal advice and each client must have it checked (goes into
  `RESKIN.md` in part 24). The state is one `state` constant there.
- Read time is counted from the words (privacy 2 min, terms 3), not the design's 5 and 4.
- Terms "Plans and discounts" adds monthly 15%, matching Pricing and the questions.
- 404's canonical points at `/404/` (Layout always writes one); harmless with noindex.
- Phone pass: legal rail sits above the text; 404 links wrap under the sticky bar.

- `ArticleText.astro` (Jafar approved 2026-11-21): quote box before the middle `h2`, "Tip:" boxes, captioned
  figures, scrolling tables. Writers add nothing.
- The h1 accent is a title's trailing "(…)"; the breadcrumb uses optional `crumb` frontmatter.
- "Before you book, read" links the newest other article; related cards are the three newest others.
- Phone pass: the rail (contents, price card) sits above the text; plan says contents fold on phones.

- Area hero photo is the city's own photo (`src/assets/images/areas/`), not the design's cleaner photo.
- `neighbourhoods` is now the full list; the overview card shows the first four and counts the rest.
- `areaPath` links a city without a page to `/areas/`, so no link can 404.
- AreaMap takes `places`, spread round the rings automatically.
- Fixed on the way: service price table's add-ons styles restored (axe contrast); hero side card is a group.
- Phone pass: long city names wrap the area intro heading to three lines.
