# Cleaning template — prices and questions

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers the pricing page and the one question list; there is no FAQ page.

## What happens

### Pricing

The homepage shows plans for a 3-bed, 2-bath home. The pricing page answers "what will mine cost?" without
promising an instant or exact price: the exact price still comes by text (core). Approved as drawn,
"Pricing (Desktop)" `bFLkQ` (2026-11-20):

1. Plain page hero: `h1` "House cleaning prices in {city}, *upfront.*"; facts $0 deposit, rating, 25% off
   weekly, 24 h re-clean.
2. **Prices by size:** a white table of five home sizes × Standard / Deep / Move in-out "from" prices; 3
   bedrooms marked "Most booked"; 5+ bedrooms priced by text. Deep prices match the deep-cleaning page. On phones
   it becomes a size picker or stacked rows, not a sideways-scrolling table.
3. **What changes your price:** five numbered factors, shown open (size, condition, pets, add-ons, how often).
4. **Plans and add-ons:** the services overview's section, plus the office, commercial or custom banner.
5. **Paying and cancelling:** no deposit, pay after the clean, free reschedule up to 24 hours before, no
   contracts; accepted card chips.
6. Guarantee, pricing questions (shared FAQ section, seven questions), Final CTA.

- Settled in the build (2026-11-21): Recurring is "from $103", the 1-bed standard $129 less 20%; its 2-bed row is
  $127. The table reads each service's own price list, so move in/out shows $369 and $429 for 3 and 4 bedrooms.

### Questions (no FAQ page)

Jafar, 2026-11-20: no FAQ page. Most local contractor sites answer questions on the page where they come up,
and Google stopped showing FAQ results for business sites in 2023, so a separate page adds little. There is no
`/faq/` address and no FAQ link in the menu or footer.

- One list of questions in the data feeds every questions section: each question is marked for the homepage,
  a service, an area, the pricing page or the contact page where it appears. One answer is written once.
- Each questions section keeps the homepage's "Still have a question?" call-or-text card.

## Checks

- Pricing → the table's prices match the homepage plans and service "from" prices for the same size.
- Pricing at 390 → no sideways page scroll; every price readable.
- Questions → every answer opens by keyboard and shows without scripts.
- A question edited once in the data → changes on the homepage, the pricing page and its service page.
- No link anywhere points to `/faq/`.

## Not doing

- A price calculator that gives an instant total — core says never promise an instant price.

## Sources

- `src/data/data.js` `pricing`, `services.addons`, `faq` — current homepage entries
