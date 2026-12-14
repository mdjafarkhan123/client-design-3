# 1 — Design homepage

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections
**Stage:** Design
**Code:** `main`
**Done when:** Jafar approves the homepage design in `design.pen`, desktop and mobile

## Steps

- [x] Research, foundations, components, Home desktop and mobile, menu screen, logo carousel
- [x] Eco palette on every frame (`theme.palette: "eco"`); comparison board `OFedp` kept
- [x] Blog section; one 2-step quote form (board "Quote Form — Flow" `UZlgR`); "instant price" wording removed
- [x] Jafar took the v2 review copies and approved the homepage (2026-11-19): "Home — Desktop" `yWmpQ`,
  "Home — Mobile" `c4hMoJ`; header component says "Call or text · Mon–Sat"
- [x] v3 approved (2026-11-19, Guarantee stays charcoal). It is now "Home — Desktop" `p44mm` (x 3035); the
  old desktop is "Home — Desktop (v2 archive)" `yWmpQ` (x 7420, sizes frozen as numbers, safe to delete).
  What v3 changed is in the meeting notes (stand-out pass through the Google badge)
- [x] Type tokens hold v3 sizes: `fs-fluid-xl` 90/44, `fs-accent-xl` 100/48, `fs-fluid-lg` 64/34,
  `fs-accent-lg` 72/38, `fs-fluid-md` 40/26, `fs-accent-md` 46/29; new `fs-fluid-ml` 56/34 and `fs-accent-ml`
  64/38 for two-column titles. Comparison board `OFedp` frozen as numbers. Ribbon text and stats stay numbers
- [x] Mobile port in "Home — Mobile (v3)" `BoVNM` (x 5630): hero H1 "Top-rated house cleaning in *Denver,
  CO*" with wipe, eyebrow, subhead, Google badge rating; ribbon after Services (26/30px); reviews keep the
  swipe carousel (5 cards, owner reply, photos, G only, no video) plus "Read all 312 reviews on Google";
  chip has the G and no arrow; Guarantee charcoal; wipe under "Get your price"
- [x] Jafar approved the mobile (2026-11-19): `BoVNM` is "Home — Mobile" (x 4635); old mobile is
  "Home — Mobile (v2 archive)" `c4hMoJ` (x 9060). Part 1 is done

## Next

Part 1 is done. Not yet committed: `design.pen` (Jafar saved it at 14:29; the last rename came seconds
later, so check the frame names after reopening), the plan's meeting notes and these Memory files. Components changed in v3: Review Card `TX4vy` (hidden Photos and Owner Reply parts,
Google G source), Rating `v8wDw` (hidden Google Badge).
Unbuilt idea: price pill and "Most booked" tag on service photos (changes Service Card `eq8Bp`).

Build notes for part 2: hand-typed radii (16–40) and ~8 card-title styles should map to tokens. How the form
reaches GoHighLevel (embedded form, or our form posting to it) is a build decision to make with Jafar.
Hand-written hex colours (overlays, fades, map rings, glows, shadows, seal ring) are eco values; derive them
from tokens in Astro. Palette comparison heroes still say "instant price"; they are frozen copies.
The `palette` axis lists lawn first; frames set `palette` explicitly.
Swap component children by insert and delete, not `Replace`. Photos are placeholders. `design.pen` must be
saved in pen.dev before committing; check its time on disk.
