# 10 — Launch pass

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, `SEO_GUIDANCE.md`
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** build passes; structured data, accessibility, speed and palette checks below pass

## Result

- Structured data is one `@graph` built in `Layout.astro`: `LocalBusiness` (now with image, logo, cities served
  from `publicSite.areas`, and an `OfferCatalog` of the six services with their "from" prices) and `WebSite`.
  Pages add their own nodes through a new `schema` prop; the homepage adds `FAQPage` from `faq.items`.
- No `aggregateRating` on the business: Google treats a business rating its own site publishes as self-serving.
- No `BlogPosting` on the homepage: it belongs on the article pages, which do not exist yet
  (now stage 2, `stages/2-inner-pages.md`).
- Sharing image: the hero photo cropped to 1200×630 by `getImage` is the default `og:image`/`twitter:image`
  (alt in `seo.shareImageAlt`); Twitter card is now `summary_large_image`. A page can still pass `ogImage`.
- Accessibility fixes from axe: blog cards are plain `article`s (the `role="listitem"` on them was invalid;
  `blog.listLabel` removed); the add-on chip row is focusable with a label so phones can scroll it by keyboard;
  the announcement bar and chat bubble sit in labelled `aside`s (`announcement.label`, `chat.regionLabel`).
- Checked 2026-11-19 with headless Playwright + axe-core at 1440 and 390, in all four palettes: no violations
  except the footer's giant wordmark (decorative, `aria-hidden`, kept by design); one `h1`, heading order holds,
  every image has alt and size, no duplicate IDs, every `#` link and `aria-labelledby` resolves, no sideways
  scroll, no console errors. LCP is the hero image, CLS 0.001; first load 393 KB desktop / 275 KB phone; HTML
  31 KB gzipped; GSAP loads after the first interaction.
- Palette reskin: eco, fresh, sunny and lawn screenshotted full page side by side; every card and band stays
  distinct from the page background.
- Design comparison: each section was compared with `design.pen` in parts 4–9; this pass checked the whole page
  hangs together, not a new pixel comparison.

## Left for later

- Links that 404 until the inner pages exist: `/blog`, the three `/blog/<slug>`, `/about`, `/careers`, `/privacy`,
  `/terms` (footer and blog). Stage 2 builds them.
- Per client before launch: real facts in `publicSite` (structured data uses them), `websiteUrl` and the
  `robots.txt` sitemap line, webhook URL, chat widget, reviews, ZIPs.
