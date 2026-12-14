# 12 — Design: inner-page kit

**Campaign:** cleaning-template · **Reads:** the core, `search.md`, `navigation.md`
**Stage:** desktop drawn 2026-11-19; Jafar reviews it through complete pages, not on its own
**Code:** `design.pen` only (not committed yet: it also held unsaved edits from before this session)
**Done when:** the first complete pages built from it are approved at desktop and phone

## Where it is in `design.pen`

- Board "Design System / Inner-page kit" `oU6Uz` (x 0, y 2722): menu with drop-downs, breadcrumbs, both heroes,
  reading text, legal sample, footer note.
- New components: Nav Menu / Services `zWlKy`, Nav Menu / Areas `nZc63`, Breadcrumbs `qU8J0`, Page Hero / Photo
  `ZaPyr` (right side is a slot `KHvKw`, default Summary Card), Page Hero / Plain `RUgVl` (bottom slot `hpXfx`,
  default Facts), Contents `tN1vi`, Article Quote Box `E5N0ah`, Author Box `XaEmE`.
- Footer / Desktop `gbx3s` in root frame `EUzS9` (1440): homepage footer turned into a component, plus
  "All services", Contact, "All areas". The homepage now uses an instance.
- Shared sections in root frame `P9Wjr`: How It Works `CfB5a`, Reviews `T1lni`, Guarantee `yrim6`, FAQ
  `xMNdN`, Final CTA `HLbwS` are now components; the homepage uses instances at the same places (positions
  checked: unchanged except the footer, 36px taller).
- Header / Desktop `V8ov0` menu changed for every page: Services ▾, Areas ▾, Pricing, Reviews, About, Blog.
- Demo "Inner Page Demo — About (Desktop)" `AZht5` below the homepage (y 13923); the service demo was replaced
  by the real page "Service — Deep Cleaning (Desktop)" `b5C4m` (part 14).

## Next

1. Part 14 designs the complete Deep cleaning page from these pieces; Jafar's comments on that page also change
   the kit (edit the components, not the page copies).
2. Phone versions of the kit pieces are drawn with each page's phone design.
3. Delete the About demo `AZht5` once the real About page replaces it.
