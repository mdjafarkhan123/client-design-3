# Cleaning template website

## Core

**What Jafar wants:** a premium, conversion-focused website for a cleaning company, designed in `design.pen`
with its own design system: a template Uplift Contractor (Jafar's business) reuses for every cleaning client.
Its job: turn visitors into calls, texts and quote requests. It is a complete, "super SEO friendly" site,
homepage and inner pages, rebranded by changing content, images and settings (Jafar, 2026-11-19).

**Who it is for:** home and business owners looking for a cleaner on a phone or laptop, often landing from Google
on an inner page, comparing local companies and deciding in seconds whom to trust. Then the cleaning-company
owner, who needs leads while out on jobs. Then Jafar, who reskins it for each client.

**What success means:** on any page and device, a visitor sees what is offered, roughly what it costs, why to
trust it and how to ask for a quote within one screen. Each page can rank for its own local search.

**Rules for every part:**

- Conversion first: a call or quote button is always close at hand, with proof (reviews, guarantee, insurance)
  near it.
- Template, not one brand: names, city, prices and photos (AI for now) are placeholders. Client facts sit in one
  client file; each service or city entry makes its pages ([reskin.md](reskin.md)). Design values are variables
  named after the `critical.css` tokens.
- Colours: eco (charcoal `#1B2A2F`, mint `#3DDC84`) by default; fresh water, sunny and lawn stay switchable.
  Surfaces never blend with the page background (Jafar, mandatory).
- One quote form, many buttons: our own 2-step form posts leads to Jafar's CRM webhook (connected later); every
  quote button opens it. Promise a texted exact price, never an instant one
  (Jafar, 2026-11-19).
- Built for search: each page targets one search ([search.md](search.md)).
- Inner pages match the homepage's design system and section styles. Their content comes from Claude's
  judgment and proven practice, not the references' weak inner pages (Jafar, 2026-11-19).
- Repeated parts are design-system components, built before the screens that reuse them.
- Desktop first (1440), then phones (390) with their own layouts, never the desktop squeezed (Jafar,
  2026-11-19).

**Edges:** version 1, the design system and homepage, is built. Version 2 adds the inner pages in
[search.md](search.md), designed in `design.pen` and built batch by batch (Jafar, 2026-11-19). CRM webhook and
chat widget come later; static map.
**Not doing:** a page per service per city, online booking, a CMS yet, a fixed brand.

## Topics

Version 2 topics, one file each; every version-2 part reads `search.md` and `navigation.md`, then its own:

- [search.md](search.md) — page list, addresses, titles, links, breadcrumbs, structured data
- [navigation.md](navigation.md) — header, menus, footer, page hero, breadcrumbs, shared sections
- [services.md](services.md) — services overview and service pages
- [areas.md](areas.md) — areas overview and city pages
- [company.md](company.md) — about, reviews, careers
- [our-work.md](our-work.md) — Our work page, the homepage work section, job photos and videos
- [prices-questions.md](prices-questions.md) — pricing page and the one question list (no FAQ page)
- [getting-in-touch.md](getting-in-touch.md) — contact, thank-you, privacy, terms, not found
- [blog.md](blog.md) — blog list and article pages
- [reskin.md](reskin.md) — where client content lives, `RESKIN.md`, the test reskin

## Still open for the whole campaign

- None. Questions that block one part are under "Still open" in its topic.

### Homepage sections

The section list is a draft (Jafar, 2026-11-19): research of the reference sites may add sections; it is unlikely
to remove any. Proposed: residential-led with commercial as one service, since most local cleaning leads are homes.

Proposed order after research ([research.md](research.md)):

1. Announcement bar: first-clean offer and a link to the quote.
2. Header: logo, nav, phone number, "Get a free quote" button.
3. Hero: city and service in the headline, proof line, quote button and phone, and step 1 of the quote form
   (service, bedrooms, bathrooms, ZIP, how often); step 2 asks for a name and a phone or an email (at least one; Jafar, 2026-11-19), then a "we'll text you" screen ("we'll email you" when only an email is given).
   Other buttons open the same form: a modal on desktop, a full-screen sheet on phones.
4. Logo carousel (changed by Jafar, 2026-11-19): the same moving strip, now with 5–6 real trust logos in one
   colour, each with its badge: Google 4.9, Facebook 5.0, Google Guaranteed, BBB A+, Angi, Nextdoor (the
   client's real ones). Contractors have reviews on Google and Facebook only. Logos: `design-reference/logos/`.
5. Services: six cards with "from $" prices, then add-on extras with prices.
6. About the owner with numbers (homes cleaned, rating, years, guarantee).
7. Why us: a comparison table, us against a typical cleaning company.
8. How it works: three steps ending in a button.
9. Our work (Jafar, 2026-11-20): a row of crew videos, then a photo bento where big tiles are before/after
   and small tiles plain photos, and "See all our work" ([our-work.md](our-work.md)).
10. Pricing: one-time, every two weeks (most popular), weekly; a banner for office and custom quotes.
11. Reviews: rating summary, a featured video review, review cards.
12. Guarantee band: free re-clean within 24 hours, or money back.
13. Service areas: map, city chips, ZIP check.
14. FAQ beside a "call or text us" card.
15. Blog (Jafar, 2026-11-19, for SEO): one featured article and two compact ones, each with category, date, read
    time, an `h3` title and descriptive "Read" link; "See all articles". Local, cost-and-checklist topics. Phones:
    featured card, then compact rows. The section mostly feeds links to the article pages, which rank.
16. Final CTA: headline, checklist of what happens next, a "Get my free quote" button that opens the quote form,
    and the phone number. No second form (Jafar, 2026-11-19).
17. Footer: name, address, phone, hours, service and area links, a Blog link, accepted payments.
18. On every screen: a chat bubble; on phones, a sticky call / text / quote bar.

## Sources

- `design-reference/reference` — the five Framer reference sites; screenshots in `design-reference/screenshots/`
- `design-reference/*.webp` — reference screenshots from Jafar
- [research-inner-pages.md](research-inner-pages.md) — the references' inner pages and local-SEO practice
