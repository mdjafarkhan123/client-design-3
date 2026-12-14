# Multi-trade demos — meeting notes

History of what Jafar said, so the plan can be checked against it. The plan is the agreement; agents that design
or build read the plan, not these notes. At most 3,000 words; continue in `meeting-notes-2.md`.

## Jafar's first message

> I've been doing a CRM. After contractor, now I have to build a client website. There are many types of
> contractor, let's say 15-60 type of. So basically what I'll do that, I'll make three to four design or five to
> six design and … I'll build all types of contractors website using those template sets and all built by
> AstroJS. … if there is 60 type of contractor, so total offset becomes 60 into 7 420 template … I plan to deploy
> them in Versa … And real client offset will be in Cloudflare … managing those 420 template in GitHub, is this
> the correct approach … I'll have to have 420 repo right.

## Answers

- 2026-11-23 · One repo, designs as code and trades as data, trades under a path per design? · Jafar: "how do I
  show that 60 trades using the same link?" then "we have to have this setup in our current website" · Decided:
  this site is design 1; trades live under `/<trade>/` of one deployment.
- 2026-11-23 · Vercel's free plan is non-commercial · Jafar (dictated as "universal supplier"): "use this …,
  that will not matter" · Decided: demos on Vercel.
- 2026-11-23 · Blog per trade? · Jafar: "we can put dummy blog … The same content exists for all type of
  contractors, so the blog will be dummy" · Decided: one dummy blog shared by all trades.
- 2026-11-23 · Share privacy/terms, careers, service areas, 404, thank-you too? · Jafar: "yes share those too,
  start the setup" · Decided: shared.
- 2026-11-23 · Delete the unused `brandlogo.png`, `logo.png`, `robert*.png`? · Jafar: "yes delete them, continue
  with shared pages" · Decided: deleted; part 3 next, in a new session.
- 2026-11-23 · Shared pages say "cleaning" everywhere, and so do pricing, services, contact, our work, reviews
  and the site-wide copy: write them with trade words, or move them into the trade folder? · Jafar: "move them
  all", then "for each trade we better have … a separate content file … that will pull all the content from
  there … less complexity … maintainable by me" · Decided: nothing shared; every text file, the blog and every
  photo live in each trade's folder. Replaces the shared-pages answers above.
- 2026-11-23 · The starter kit has no trade setup, and each design would need its own trade text · Jafar: "I'll
  handle that, writing all the text. So yeah, please fix that starter kit" · Decided: kit gets the trade setup;
  each design has its own trade folders. Jafar adds the second trade himself, by hand, to practise.
