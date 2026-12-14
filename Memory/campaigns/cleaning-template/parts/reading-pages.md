# 22 — Design: blog and reading pages

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`blog.md`, `getting-in-touch.md` § Privacy and terms, `navigation.md`
**Stage:** Done 2026-11-20 — Jafar approved all five pages
**Code:** `design.pen` only
**Done when:** Jafar approves the blog list, article, privacy/terms and not-found desktop pages

## Steps

- [x] Blog list — "Blog (Desktop)" `Izobf` (x 23825, y 13908), Jafar: "go with your best recommendation" (2026-11-20)
- [x] Article — "Article (Desktop)" `pguyV` (x 25425), drawn 2026-11-20 from the kit's Reading Row; waits for Jafar
- [x] Self-review of Careers, Blog, Article (Jafar asked, 2026-11-20) — fixes listed below
- [x] Privacy — "Privacy (Desktop)" `iIAcG` (x 27025), drawn 2026-11-20 from the article's frame; waits for Jafar
- [x] Article and Privacy approved by Jafar (2026-11-20)
- [x] Terms — "Terms (Desktop)" `DR11y` (x 28625), Privacy's layout with 10 sections and a cancellation-fee box;
  facts match Pricing ($40 late fee, pay after, no contracts, 24-hour guarantee); waits for Jafar
- [x] Not found — "Not Found (Desktop)" `i0zgos` (x 30225): plain hero "This page got *cleaned away.*", quote and
  call buttons, four tiles (Home, services, areas, prices) in the hero's bottom slot, rounded footer, no Final
  CTA. Jafar 2026-11-20: "doesn't look like a not found page"
- [x] Not found redrawn: centred "404 Card" `VnLbT`, giant 404 numerals fading out with a green wipe streak and
  sparkles, h1 "This page got *cleaned away.*", quote + call buttons, five link pills
- [x] Terms and Not found approved by Jafar (2026-11-20)

## Next

None; recorded in `getting-in-touch.md`.

## Earlier review rounds (2026-11-20)

- Careers/Blog/Article self-review and the first article review are in `design.pen`; details in commits
  `cc72cac` and `80cc260`.
- Jafar 2026-11-20: no summary boxes (article quick answer and privacy "In short" removed; nobody writes
  them). Article photo now fills the hero's bottom slot; the text opens with a lead paragraph.

## Judge review (2026-11-20, Jafar asked)

- Fixed: h1 ran into the right column (article h1 now `fs-fluid-ml` 56 / accent `fs-accent-ml`); hero and
  body cards touched (24 px gap); contents marked item 2 current (now item 1); tip repeated Maria's quote (now the free monthly add-on from Pricing);
  related cards out of date order (now Oct 28, Oct 9, Aug 18); straight quotes curled.
- Matched: article dek = blog/homepage card description (one Markdown description); byline avatar is
  Maria's photo on the article and the Blog featured card (was "MA").
- Added: "Getting ready for your first clean" (numbered list, in-text photo with caption) so the template shows
  every prose style the build needs; light "Want your exact price?" card under contents (sticky rail).
- Left: Final CTA straight apostrophes; card titles "(2026 prices)" vs h1 accent.

## Notes

- New page frames need `theme: {palette: "eco"}`; copy Announcement `dOhZA`, Header `jPAY7`, Footer `v9AEBP`.
- Pencil bounds go stale; trust fresh screenshots.
