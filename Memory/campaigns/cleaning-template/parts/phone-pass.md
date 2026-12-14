# 23 — Phone pass

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`navigation.md`, and each page's own topic as its batch comes up
**Stage:** Done 2026-11-22
**Code:** `design.pen`, then `main`
**Done when:** every page has a 390 design in `design.pen` that Jafar approves, page by page; the built pages
match them at 390; build passes; axe clean at 390 and 1440; nothing scrolls sideways

## Steps

Phone pages sit in one row at y 24600, each at its desktop page's `x` (homepage: `BoVNM` stays where it is).
Each one is its own composition (memory: mobile-design-adaptive), not the desktop stacked.

- [x] A–G approved by Jafar 2026-11-21; frame ids in `meeting-notes-2.md` (homepage `BoVNM`, menu `v4psm`,
  phone heroes `r3YEnF` and `jgNEc`)
- [x] H. Build each approved batch below 1200px; check at 390 against the design

## Next

Step H progress (all 2026-11-21; details in Git):
- Batch A homepage done: axe clean 390/1440 and menu open; no sideways scroll at 390/800/1440. Left as built:
  menu proof row shows the Google badge and wraps hours; FAQ call button shows the number.
- Shared `swipedots.js` + `.swipe-dots`: row gets `id` + `data-swipe-track`, dots `data-swipe-dots="<id>"`. Use it
  for every new phone swipe row.
- Shared phone heroes (`r3YEnF`, `jgNEc`) in critical.css; props Button `phoneTitle`, Rating `textShort`.
- Deep cleaning (`GGjAc`) done; module `switcher.js` (`[data-switcher="<list id>"]` buttons, `[data-switch-panel]`).
- Services (`RXnvo`), areas (`eD8G5`, `K4iLBP`) done: ServiceCard `row`, PricePlans `picker`; areas.scss
  mobile-first; `.summary--area` in critical.css.
- Batch E done 2026-11-22 (pricing `MEeJz`, about `sZiHn`, reviews `ZPsKS`), axe clean 390/1440, no sideways
  scroll. Pricing: `.size-pick` (switcher.js) below 768, table from 768. about.scss mobile-first; team is a swipe
  row (`#team-list`, no role on the `ul` — axe). Reviews: `.proof-strip` phone base in critical.css (Reviews page
  only), `data-review-page-phone` = 6. Left as built: our real section copy, not the design's draft wording.
- Batch F done 2026-11-22 (contact, thank-you, our work, careers), axe clean 390/1440, no sideways scroll,
  desktop unchanged. contact/careers scss mobile-first (restored at 768). Thank-you shows articles 2–3 twice
  (`row` below 992, full from 992; the hidden copy is `display: none`). Our work: hero video is a dark bar on
  phones (critical.css), `data-work-page-phone` = 4. Kept our copy (hero titles, "Apply" buttons).
- Batch G done 2026-11-22 (blog, article, privacy, terms, 404), axe clean 390/1440, no sideways scroll, desktop
  unchanged. Blog list cards take `post--list` (row card below 768). Article/legal contents are a `<details>`
  fold, forced open from 768 via `::details-content` (older browsers keep the toggle); price card hidden below 768.
  "Keep reading" is a swipe row (`#related-list`). 404 buttons and links full width below 768.
  Left as built: our copy ("All articles" count not added, 404 links label wording).

Careers sticky bar: "Apply now" to `#apply` (Jafar, 2026-11-21), built via Layout `stickyCta`; design `dhoob` updated.
Job Card `kAHNL` media is fixed at 377 wide: phone instances override it to 338; the build sizes it fluidly.
