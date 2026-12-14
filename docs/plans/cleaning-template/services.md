# Cleaning template — choosing a service

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers the services overview and the service page template. The section lists
are Claude's proposal (Jafar asked Claude to judge, 2026-11-19); the approved design settles them.

## What happens

### Service page — one design, one page per service

Six pages now: standard, deep, move in / move out, recurring, Airbnb & rentals, office. Each is made from that
service's data entry; adding a service means adding an entry and its photos.

Proposed order, each answering the next question a visitor has:

1. **Page hero:** `h1` "{Service} in {city}, {ST}", one line on what it is, "from $" price (office says
   "Custom quote"), rating and insured proof, quote button (service preselected) and call link, a photo.
2. **What's included:** a room-by-room checklist (kitchen, bathrooms, bedrooms and living areas, extras). Deep
   and move-out pages mark what they add beyond a standard clean.
3. **Who it suits:** three or four short cases ("first clean with us", "before guests arrive").
4. **Price:** a price table by home size (placeholders for deep: studio $229, 2-bed $259, 3-bed $299, 4-bed
   $349, 5+ custom), what changes it (home size, condition, pets, add-ons) and this service's add-ons,
   with a link to the pricing page. Recurring shows the per-visit saving.
5. **How it works:** the shared section.
6. **Proof:** a before/after case for this service when one exists in the data, with a link to Our work for
   this service ([our-work.md](our-work.md)), then reviews tagged with this service (the shared Reviews
   section) and the Guarantee.
7. **Questions:** four to six questions about this service (shared FAQ, `FAQPage` data).
8. **Where and what else:** links to the area pages ("Deep cleaning in Aurora") and to two or three related
   services.
9. **Closer:** the Final CTA.

- Office cleaning keeps the same template; its price block offers a custom quote and a call, not "from $".
- Every service entry needs its own included list, cases and questions; the page is not built from the homepage
  card text alone.

### Services overview

1. Page hero (no photo): `h1` "Cleaning services in {city}", one line, quote button.
2. The six services as the homepage's service cards, each linking to its page.
3. Proposed: a "Which clean do I need?" comparison: standard, deep and move-out side by side (what each
   includes, typical time, from price).
4. Add-ons with prices, and the recurring saving.
5. Shared FAQ (general booking questions) and the Final CTA.

## Checks

- Each service page → its `h1`, title and description name the service and the city; the price matches the
  homepage card.
- Deep cleaning page → the checklist marks what deep adds; "Get a quote" opens the form with Deep selected.
- Office cleaning page → no "from $"; the price block offers a custom quote.
- A new service entry with photos → the build makes its page, menu item, footer link and overview card.
- Every service page → links to every area page and to two or three related services.

## Still open

- Real included lists, prices and questions per service come from each client; the template ships believable
  placeholders written for Denver.

## Not doing

- Online booking with a calendar — quotes stay by text (core).

## Sources

- [research-inner-pages.md](research-inner-pages.md) — reference service pages and what a strong one answers
- `src/data/data.js` `services`, `results`, `reviews` — current homepage entries the pages grow from
