# 7 — Sections B

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections 7–10
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** why-us table, how it works, before/after drag and pricing match `design.pen` at 1440 and 390; drag works by keyboard

## Result

- In `index.astro` after about: `#why-us` (`xr3Sw`/`ypkBk`), `#how-it-works` (`CfB5a`/`UFX3e`), `#results`
  (`Fyaof`/`i3mZex`), `#pricing` (`OmNPy`/`L7vvea`). Copy in `data.js` (`whyUs`, `howItWorks`, `results`,
  `pricing`); styles in `home.scss`. No new components: step cards, plan cards and the table are one-offs.
- Why-us is a real `<table>`; phones show short labels and a dash (text stays for screen readers) with a legend.
- How it works: phone timeline, three cards from 992.
- Before/after: `beforeafter.js` drags by pointer (blocks native image drag) and by a hidden range input
  (arrow keys; the handle shows focus). The homes list swaps the photo pair, caption and the button's
  text and `service`. Photos in `src/assets/images/results/<name>-before|after.jpg`; the three extra pairs are
  AI placeholders made in `design.pen` frame `GI6Hm` (generated-17…22).
- Pricing: `pricing.js` shows one plan at a time below 1200 (bi-weekly first); all three from 1200. Without
  scripts all plans list. Plan buttons pre-select how often: new `Button` `frequency` prop →
  `data-quote-frequency`, read in `quoteform.js`.
- Shared fix: `h2 .marked-text` is now `--color-tertiary` in `critical.css`, as the design has it (services and
  about headings were dark).
- Checked 2026-11-19 with headless Playwright at 1440, 1024, 768, 390: layout against the design, no sideways
  scroll, no console errors; drag by mouse, arrow keys move the split, homes switch by keyboard and update the
  button; "Book weekly" opens the form with Weekly, custom quote with Office; scripts off shows all plans and
  the first home.

## Left for later

- Touch drag tested only with mouse events; try on a real phone in part 10.
- Before/after photos and the "real Denver clients" line are placeholders; swap per client.
