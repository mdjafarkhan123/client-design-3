# 8 — Sections C

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections 11–14
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** reviews, guarantee, service areas with ZIP check, and FAQ match `design.pen` at 1440 and 390

## Result

- In `index.astro` after pricing: `#reviews` (`T1lni`/`L6Nji`), `#guarantee` (`yrim6`/`cUmxv`), `#service-areas`
  (`rRrN7`/`j77b6W`), `#faq` (`xMNdN`/`e0q7Q`). Copy in `data.js` (`reviews`, `guarantee`, `serviceAreas`, `faq`);
  styles in `home.scss`. No new components: review cards, map and contact card are one-offs.
- Reviews: from 992 a three-column wall (middle column dropped 48px) fading out under a "Read all" button; below
  992 a swipeable scroll-snap row of five cards (`phone` order in data) with dots from `reviews.js` (also makes
  the row keyboard-scrollable). Photos on Daniel's card are `src/assets/images/reviews/` (the design's AI placeholders).
  The summary links to `publicSite.social.google`; blank it and it becomes plain text and the button disappears.
- Guarantee: the wrapper is the card itself (1400 max, not the 1240 container), flush against the sections above
  and below as in the design.
- Service areas: a drawn map (rings sized by container query units, dots placed by percent in `data.js`; phones
  show 6 of 9). ZIP check (`zipcheck.js`) reads its ZIP list from `data.js` through data attributes, is hidden
  without scripts, and offers "Get my price" (opens the quote form with the ZIP filled in through a new
  `data-quote-zip` read in `quoteform.js`) or "Call to check". The ZIP list is a placeholder per client.
- FAQ: `Accordion.astro` rewritten (list item, no number, plus/minus icons; it had no other users).
  `accordion.js` adds `is-enhanced` to the list; without scripts every answer shows. Seven questions, with real
  answers written for the six that were placeholders in the design.
- Shared: `Button` `external` prop (target and rel). `interaction.js` now loads `reviews.js` for `.reviews` and
  `zipcheck.js` for `.areas`; `testimonialslider.js` (old template, unused) was left in place.
- Checked 2026-11-19 with headless Playwright at 1440, 820, 390: layout against the design, no sideways scroll,
  no console errors; dots follow the swipe and jump on tap; FAQ opens by Enter and Space, one at a time; ZIP check
  covers short, covered, not covered; covered button opens the form with the ZIP; scripts off shows all answers,
  the review row and no ZIP form.

## Left for later

- Plan § 11 mentions a featured video review; the design has none, so none was built.
- FAQPage structured data and a design comparison of the palettes belong to part 10.
- Reviews and ZIP codes are placeholders; replace with the client's Google reviews and real service ZIPs.
- Touch swipe was tested by scripted scrolling, not on a real phone.
