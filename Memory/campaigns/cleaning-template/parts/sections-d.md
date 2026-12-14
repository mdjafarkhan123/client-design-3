# 9 — Sections D

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections 15–18
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** blog, final CTA and chat bubble match `design.pen` at 1440 and 390

## Result

- In `index.astro` after the FAQ: `#blog` (`fDmar`/`AxwN5`) and `#final-cta` (`HLbwS`/`a4SprY`). Copy in `data.js`
  (`blog`, `finalCta`, `chat`); styles in `home.scss` (`.blog`, `.post`, `.cta`). No new components: the featured
  and row articles are one-offs in the page.
- Blog: from 992 the featured card spans two rows beside two row cards; below, featured then rows, with the
  category folded into the meta line and a full-width "See all articles" button. Each card is one link
  (stretched `::after`, `aria-label` "Read article: {title}") and focus outlines the whole card. Photos are
  `src/assets/images/blog/` (the design's AI placeholders, copied from `generated-13…15.png`).
- Article links point at `/blog/<slug>`; the article and list pages do not exist yet (plan: later), as with the
  footer's `/blog`.
- Final CTA: card on the page background, 1400 max like the guarantee. From 992 a photo (`assets/images/cta/`)
  with a Google rating pill; phones drop the photo and show a ghost "Call" button instead of the phone line.
  The quote button opens the one form; no second form.
- Chat bubble: `.chat` in `Layout.astro`, styles in `footer.scss`. A launcher that texts us (`contactLinks.sms`)
  with the design's "1" badge, from 992 up only; phones have the sticky call/text/quote bar and the approved
  mobile design shows no bubble. Replace the markup when the client's chat widget arrives.
- New sprite icon `book-open` in `public/sprite.svg`.
- Checked 2026-11-19 with headless Playwright at 1440, 820, 390: layout against the design, no sideways scroll,
  no console errors; heading wraps, one `h3` per article, quote button opens the dialog, Tab reaches each
  card's link.

## Left for later

- The unread "1" badge on the bubble is decoration from the design; set `chat.unread` to `""` to drop it.
- BlogPosting structured data, the `/blog` pages and a check of the `Read article` links belong to part 10 / later.
- Touch behaviour and the real chat widget were not tested on a device.
