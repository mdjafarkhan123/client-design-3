# Homepage matches the changed design (before part 17)

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`our-work.md` § Homepage section
**Stage:** Done 2026-11-21 · **Code:** `main`
**Done when:** homepage at 1440 matches `p44mm`; build passes; axe clean at 1440 and 390; sliders work by
keyboard; then part 17 starts

## Steps

- [x] Compared every homepage section with `p44mm` at 1440 (method: export `p44mm` at scale 0.5, crop each
  section, put it beside the built section). Only Our work `Fyaof` changed; small gaps listed below
- [x] Jafar approved `VideoCard` and `CompareTile`; videos: a site file or a YouTube/Facebook link, template ships
  posters only (meeting notes 2026-11-20, `our-work.md`)
- [x] `src/data/jobs.js` (one job list), `home.js` `work`, `sections.js` `videoCard`; images in
  `src/assets/images/work/`; `video`, `play` icons in `public/sprite.svg`
- [x] Section in `src/pages/index.astro` (`#work`), styles `.work` in `home.scss`, components' styles in
  `sections.scss`; `beforeafter.js` runs every `[data-compare]`; new `videos.js` (dialog); `.work` loader in
  `interaction.js`. Build passes and the section looks close to the design
- [x] Fine-tuned to `Fyaof`: title 56/64 at line height 1.02; photo stack no longer stretches the bento (440)
- [x] Reviews head line height 1.02, wall 48px under it; Service areas 560/600 columns, full-width description,
  "Enter your ZIP code"; FAQ card icon `headset` (`public/sprite.svg`)
- [x] Local video tested with a made-up clip (muted, controls, Esc and close stop it, focus returns), clip
  removed. Fixed: the dialog's close icon was squeezed to 0 by the global button padding
- [x] Axe clean at 1440 and 390 (homepage, services pages). Fixed: video tag contrast (text darkened), phone
  video row focusable (`work.videosLabel`). Both sliders move by arrow keys
- [x] Phones: featured tile 4:5 so its caption clears the handle; photos full width. Full phone pass later

## Next

Nothing; part 17 is next (see `NOW.md`).

## Notes

- Home `results` copy was removed; `results.cases` stays for service pages until part 19 moves them into jobs.
- Job photos are named by path under `src/assets/images/` (`results/kitchen-after`), so nothing is duplicated.
