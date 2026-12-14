# 6 — Sections A

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections 4–6
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** logo carousel, services + add-ons and about owner match `design.pen` at 1440 and 390

## Result

- In `index.astro` after the hero: review-site logos `#ratings` (`JnUj9`/`UUP3R`), services `#services`
  (`d4M33D`/`smdyb`), the promise ribbon (`sgG3Y`/`wU0bX`, built here because it sits between 5 and 6) and
  about `#about` (`nTu2C`/`u9gTS`). Copy in `data.js` (`reviewSites`, `services`, `promises`, `about`).
- Logo strip styles are in `critical.css` (it shows above the fold at 1080px tall); the rest in `home.scss`.
  Logo strip and ribbon are CSS marquees with a hidden second copy; reduced motion stops them.
- Phones: services are a scroll-snap row; `serviceslider.js` (no Splide now) adds the dots. Grid of 2 from
  768, 3 from 992. About shows the team photo and collage from 1200.
- New shared bits: `Button` `variant="tint"`, `service` and `label` props; `CheckItem` `short` prop;
  `.text-long` / `.text-short` utilities (phone text below 768). Logo and `house-heart`/`users` symbols in
  `public/sprite.svg`. Photos in `src/assets/images/services/` and `about/`.
- Checked 2026-11-19 with headless Playwright at 1440, 1024, 768 and 390: layout against the design, no
  sideways scroll, no console errors; phone dots follow the swipe; "Book now: Deep Cleaning" opens the form
  with Deep selected, also by keyboard.

## Left for later

- "Meet our team" links to `/about`, which does not exist yet (part 10 decides).
- Review-site scores other than Google are placeholders; set per client.
