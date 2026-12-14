# 17 — Build: main pages A

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`areas.md` § Areas overview, `company.md` § About and § Reviews, `prices-questions.md`
**Stage:** Done 2026-11-21 — areas overview (9950ded), About, Reviews and Pricing built
**Code:** `main`
**Done when:** areas overview, about, reviews, pricing built from `design.pen` (`M5hgTO`, `z80LC`, `x6yqph`,
`bFLkQ`) at 1440; the checks in each topic pass; build passes; axe clean

## Steps

- [x] `ZipCheck.astro` + `AreaMap.astro` (approved 2026-11-21); homepage unchanged (1440, 390; axe clean)
- [x] Areas overview `/areas/` (`src/pages/areas/index.astro`, copy `src/data/areas-overview.js`, crew bases and
  city entries in `areas.js`, styles `src/styles/pages/areas/areas.scss`); matches `M5hgTO` at 1440; ZIP check
  tested (80010 → Aurora, quote ZIP set; 90210 → call); axe clean 1440 and 390
- [x] About `/about/` (`src/pages/about.astro`, copy `src/data/about.js`, styles `src/styles/pages/about/about.scss`,
  crew photo above the fold in `critical.css` `.crew-photo`; 12 Lucide icons added to `sprite.svg`); matches `z80LC`
  at 1440; axe clean 1440 and 390; homepage "Meet our team" now links `/about/#our-team`
- [x] Reviews `/reviews/` (`src/pages/reviews.astro`, copy `src/data/reviews-page.js`, styles
  `src/styles/pages/reviews/reviews.scss`, hero proof strip in `critical.css` `.proof-strip`; module
  `reviewlist.js`). Jafar approved `ReviewCard` (meeting notes 2026-11-21); Reviews section uses it, homepage
  unchanged. Filter by keyboard tested (Deep clean → 4 of 4); scripts off → all 24; axe clean 1440 and 390
- [x] Pricing `/pricing/` (`src/pages/pricing.astro`, copy `src/data/pricing.js`, styles
  `src/styles/pages/pricing/pricing.scss`; 5 Lucide icons added to `sprite.svg`). `PricePlans` gained `addons` and
  `custom` (copy in `sections.js` `planExtras`, styles `.addons` and `.custom-quote` in `sections.scss`); homepage
  and services overview pixel-identical to the last commit at 1440 and 390. Recurring settled at $103
  (`prices-questions.md`); `design.pen` prices updated to match. Matches `bFLkQ` at 1440; axe clean 1440 and 390;
  seven pricing questions from `questions.js`; no `/faq/` link
- [x] Build, compare with design at 1440, axe, checks in topics

## Next

Part done. Next is part 19 (main pages B): see `NOW.md`.

## Notes

- Phone pass: the drawn phone menu ("Home — Mobile / Menu open") is still the v1 list (FAQ, no Our work or Blog);
  redraw it from the menu in `navigation.md`.
- Phone pass: About team cards and the hiring card are tall at 390 (one per row); the signature wraps.
- Phone pass: on the overview map the legend covers Westminster at 390; hero facts wrap unevenly.

- Reviews differs from `x6yqph` on purpose: breadcrumb Home › Reviews (design shows a stray "Services");
  chip icons left out; counts are the reviews in the data (24), not the design's 360; the wall flows down CSS
  columns, so newest-first reads down each column; move reviews read "Move in / out".
- Phone pass: Reviews hero badges and chips wrap; the wall is one column.
- Pricing differs from `bFLkQ`: breadcrumb Home › Pricing (no stray "Services"); move-out
  prices follow the service page; recurring and supplies questions keep their existing wording.
- Phone pass: the pricing table scrolls sideways inside its card at 390; redraw it as a size picker or stacked rows.
- Design photos: city cards `generated-25.png` to `-30.png`; About's in `src/assets/images/about/`.
