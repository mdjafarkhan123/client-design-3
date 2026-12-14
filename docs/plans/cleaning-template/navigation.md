# Cleaning template — moving around the site

Part of [the plan](plan.md); read its core first. Covers the header, menus, footer, breadcrumbs and the blocks
every inner page shares. Layouts are Claude's to judge in the homepage's design system (Jafar, 2026-11-19);
lines marked "Proposed:" are settled by the approved design.

## What happens

### Header and menus

- The header, announcement bar, phone and "Free quote" button stay as on the homepage, on every page.
- Menu links go to real pages, also from the homepage (pages can rank; homepage anchors cannot). Homepage
  sections keep their IDs for in-page links.
- Menu: Services ▾ (the six service pages, then "All services"), Areas ▾ (the area cities, then "All areas"),
  Pricing, Our work, About, Blog, Contact (Jafar, 2026-11-21: Contact added last, Reviews only in the footer;
  Services stays first, the convention for every contractor trade). The phone and "Free quote" stay at the right.
- The menu marks the current page (and its parent for detail pages) for sight and for screen readers.
- The phone menu offers the same pages; its service chips link to the service pages.

### Footer

- Columns link to real pages: Services (each service, "All services"), Company (About, Reviews, Our work, Pricing,
  Careers, Blog, Contact), Service areas (each area page, "All areas"), then privacy and terms.
- A city without its own page (see [search.md](search.md)) is listed without a link.

### Page hero (shared component)

- Every inner page opens with a page hero: breadcrumbs, eyebrow, an `h1` with the
  homepage's accent word style, one or two lines, and the quote button plus call link.
- Proposed: selling pages (service, area, pricing) show proof in the hero (rating, insured) and a photo; company
  and reading pages (about, reviews, contact, blog, careers, legal) use a lighter hero without a photo.
- On phones the hero is designed for phones: short line, buttons within the first screen.

### Breadcrumbs (shared component)

- Shown inside the page hero on every inner page, never on the homepage. The last item is the current page and
  is not a link. Built from the page's address, so they always match the `BreadcrumbList` data.

### Shared homepage sections

The homepage's How it works, Reviews, Guarantee, FAQ and Final CTA become shared components that inner pages
reuse (Jafar, 2026-11-19). Each takes its copy and items from the page that uses it, such as reviews about one
service or questions about pricing. The homepage looks the same after the change.

- Proposed closer: every inner page ends with the Final CTA. Selling pages show the Guarantee and questions
  (or Reviews) before it, in that order, so the Guarantee card never sits directly above the Final CTA card:
  never two inset box cards back to back (Jafar, 2026-11-19). Careers and Thank-you end without it: their
  visitor is not buying (Jafar, 2026-11-20).
- The Final CTA bridges into the footer (Jafar, 2026-11-20): a white card, photo on the left, whose lower half
  sits over the footer's top edge, so the CTA and footer read as one ending, not two dark blocks. No gap between
  them; the footer under it has square corners. Phones get the same move in the phone pass.

### Quote form, phone bar, chat

- Every quote button on every page opens the one quote form (desktop modal, phone sheet), as on the homepage.
- The contact page shows the form inline in place of a hero form.
- A service page's quote button opens the form with that service already chosen. A ZIP check, wherever it
  appears, fills the form's ZIP as on the homepage.
- The phone call/text/quote bar and the chat bubble stay on every page.

## Checks

- Any page → open the menu by keyboard → every link reaches a real page; the current page is marked.
- Inner page → breadcrumbs read Home › parent › page; the last is plain text; each link works.
- Service page → press "Get a quote" → the form opens with that service selected.
- Homepage before and after the shared-component change → screenshots at 1440 and 390 match.

## Not doing

- A mega menu with photos — six services fit a simple list.

## Sources

- [search.md](search.md) — page list and linking rules
- `design.pen` Components `yYkRO` and "Home — Desktop" `p44mm`, "Home — Mobile" `BoVNM` — the approved design
