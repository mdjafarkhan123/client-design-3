# Cleaning template — finding us in your city

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers the areas overview and the area page template. Both pages were approved at desktop by Jafar on
2026-11-19: "Area — Aurora (Desktop)" `kDMUn` and "Areas — Overview (Desktop)" `M5hgTO` in `design.pen`.

## What happens

### Area page — one design, one page per city

Five pages now (Aurora, Lakewood, Littleton, Centennial, Highlands Ranch, from `publicSite.areas`); the home city has none (see
[search.md](search.md)). Each is made from the city's data entry and must read as written for that city.

Approved order:

1. **Page hero (photo):** breadcrumbs Home › Areas › {city}; `h1` "House cleaning in {area city}, {ST}", a local
   line ("Our crew is based 10 minutes away"), quote button and call link, a photo. Its side card answers
   coverage, not price: "Do we clean your street?" with the ZIP check, homes cleaned there this week, distance,
   same-week visits and free re-clean (Jafar, 2026-11-19: a price card does not fit a location page). The page has
   no second ZIP check.
2. **Local intro:** two short paragraphs unique to the city (who we clean for there, typical homes, how quickly
   we come), neighbourhood chips and the ZIP list, beside the drawn map centred on the city.
3. **Services here:** the homepage service cards with prices, each linking to its service page ("Deep cleaning
   in Aurora" as link text).
4. **Reviews from this city:** reviews tagged with the city; with fewer than three, the closest ones fill in.
5. **Guarantee.**
6. **Local questions:** two or three about this city (travel fee, how soon, HOA or building access), only when
   the entry has them.
7. **Nearby areas:** links to the neighbouring area pages, the home city and "All areas".
8. **Final CTA.**

- A city entry needs its own intro, neighbourhoods and ZIPs before its page is built (see
  [search.md](search.md)); without them it stays a chip on the overview.

### Areas overview

Its visitor first asks "do you come to my town, and how soon?"; every section answers that.

1. **Page hero (plain):** breadcrumbs Home › Areas; `h1` "House cleaning across {area name}", one line, and the
   ZIP check in place of the quote button, with a call-or-text line under it. The ZIP check gives the same
   answers as the homepage; the page has no second one. Facts: cities served, crew bases, average drive, no
   travel fee.
2. **Crew bases:** each base with the cities it covers and its average drive, beside the homepage's drawn map
   with the bases marked and a legend.
3. **City list:** a photo card for the home city and every city with a page (neighbourhoods, crew drive, "See the
   area"; the card's city name is the descriptive link; the home city links home). Then "We also clean in" chips
   for cities without a page, unlinked, and "Town not listed? Text us".
4. **Guarantee**, then **questions** (same price everywhere, how soon, ZIP not listed), then **Final CTA**.

- Crew bases and the cities each covers come from the client data, so a reskin can have one base or several.

## Checks

- Each area page → `h1`, title and description name that city; its intro text appears on no other page.
- Area page → ZIP check with a covered ZIP → "Get my price" opens the form with the ZIP filled in.
- Area page → every service card links to its service page with descriptive link text.
- A city entry without an intro → no page; the overview lists it without a link; no 404 links anywhere.

## Still open

- Real neighbourhoods, ZIPs and local notes come from each client; the template ships believable placeholders
  for the Denver suburbs.

## Not doing

- A service × city page for each pair — see [search.md](search.md).
- A live Google map — the static drawn map stays (core).

## Sources

- [research-inner-pages.md](research-inner-pages.md) — doorway-page practice
- `src/data/data.js` `serviceAreas`, `publicSite.areas` — current map, chips and ZIP list
