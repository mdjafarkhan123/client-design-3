# 24 — Launch pass, version 2

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`search.md` and `reskin.md`
**Stage:** Done (2026-11-23)
**Code:** `main`
**Done when:** no 404 links; structured data parses; sitemap right; axe clean in four palettes; speed as part 10
(CLS almost 0, first load under 500 KB, GSAP after interaction); `RESKIN.md` written

## Steps

- [x] Static whole-site check of `dist` (2026-11-22): every internal link and `#` anchor resolves, sitemap lists
  the 28 indexed pages (no thank-you, no 404), one `h1`, canonical, titles ≤ 60, descriptions 70–165, unique,
  JSON-LD parses on all 30 pages, no `aggregateRating`. Fixes are in commit e46255c.
- [x] axe in all four palettes at 1440 and 390, all 30 pages: clean. No sideways scroll, no console errors, first
  load 197–365 KB, GSAP never loads before interaction (measured before the CSS split; the split is pixel-identical).
- [x] Desktop layout shift: inner pages scored 0.13–0.34 because their first section peeks into the 1440 screen
  while its styles were deferred. Fixed, now ≤ 0.04 except areas (below).
- [x] Critical CSS split per page (Jafar, 2026-11-22: "take a decision that is best for best performance"):
  shared `critical.css` (845 lines) + `pages/inner/critical.css` + one file per page + shared blocks in
  `pages/sections/critical/`; Layout props `critical`, `criticalLater`, `quoteAboveFold`. Inline CSS went from
  86 KB (14 KB gz) to 25–42 KB (5–8 KB gz). Rules: `CLAUDE.md`/`AGENTS.md` § Styling (budget 14 KB gz).
- [x] Audit rerun after the split (2026-11-22): axe clean in four palettes on all 30 pages at 1440 and 390, no
  sideways scroll or console errors, 189–362 KB, GSAP after interaction. CLS over 0.05 only on areas (crew bases)
  and careers (varies: photo centred against a list styled late). Rules moved to page critical.css; areas 0.
- [x] `RESKIN.md` written. Site-wide copy in `site.js` (homepage title and description, business
  description, footer intro) now reads city, brand and year from `client.js`.
- [x] Careers CLS (2026-11-23): the quote card over the photo sat in the flow before careers.scss loaded,
  making the photo 1947 px tall. Its position, width and avatar size moved to careers `critical.css`. Careers
  0 in 8 of 8 runs at 1440 and 3 of 3 at 390; areas 0. Both pages pixel-identical to e46255c at 1440 and 390.
  Largest inline CSS on the site 8.8 KB gz (our-work).

## Next

Nothing left. Optional later: `sections/critical/summary.css` (10 KB) and `not-found` may hold rules below the
first screen.

Found for later: seven unused files in `src/assets/images/` (`brandlogo.png`, `logo.png`, `robert*.png`,
`facebook.avif`, `google.avif`); not deleted, left for Jafar.

Audit tools (rebuild them if the scratchpad is gone): headless Chromium per memory `headless-design-checks`;
a CDP script that records CLS sources via `PerformanceObserver('layout-shift')`, and a diff that loads a page with
`Network.setBlockedURLs(['*.css'])` and compares computed styles; pixel compare with ImageMagick `compare -metric AE`.

## Proof

- Pixel compare of all 30 pages at 1440 and 390 against commit 37f3899: identical except the edited article
  description (and the thank-you page that lists it).
