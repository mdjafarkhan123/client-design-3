# 19 — Build: main pages B

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then
`getting-in-touch.md` § Contact and § Thank-you, `company.md` § Careers, `our-work.md`, `blog.md` § list
**Stage:** Done 2026-11-21
**Code:** `main`
**Done when:** contact, thank-you, careers, our work, blog list built from `design.pen` (`MeBZR`, `u1rfg`,
`aGX1H`, `cP39V`, blog list in `parts/reading-pages.md`) at 1440; the checks in each topic pass; forms post to a
test URL; build passes; axe clean

## Steps

- [x] Contact `/contact/` — matches `MeBZR`; `contactLinks.quote` is `/contact/#quote`; axe clean 1440, 390
- [x] Thank-you `/thank-you/` — matches `u1rfg`; noindex; the quote form passes name, contact way and last 4
  digits in sessionStorage (never the URL). Blog is a content collection (`src/content/blog`); axe clean
- [x] Careers `/careers/` — matches `aGX1H`; roles drop off after `closes`; apply form posts
  `type=job application` to the lead webhook; axe clean
- [x] Our work `/our-work/` — matches `cP39V`; ten jobs in `jobs.js`, newest first; `results` left `home.js`
  and service pages build their before & after from `jobs.js`; axe clean 1440, 390 and with a job window open
- [x] Blog list `/blog/` — matches `Izobf`; featured (or newest) article in the hero, the rest 3 across, newest
  first; `/blog/2/` once more than 12 (`blog.js` `list.pageSize`); PostCard gained `feature` and `card`; axe
  clean 1440, 390
- [x] Build, compare with design at 1440, axe, checks in topics — build passes (17 pages); axe clean on all five
  at 1440 and 390; the only dead internal links are part 21's (five city pages, five articles, privacy, terms)

## Next

Done 2026-11-21. Part 21 continues in `parts/page-templates.md`.

## Notes

- Contact: the Ways section keeps the off-white background so its white cards stand out (design draws it white).
- Without scripts, homepage quote buttons now go to `/contact/#quote` rather than the hero form.
- Phone pass: the email address breaks mid-word in its card at 390; hero facts wrap unevenly.
- Article links 404 until part 21 builds the article pages.
- Thank-you says 5 minutes (the site's figure), not the design's 8.
- Our work differs from `cP39V` on purpose: the crew band shows the jobs' four playable sample videos (their
  stock posters and titles), not the design's AI posters with no video; chip counts are the real job count
  (10), not the drawn 48. The featured kitchen job also sits in the grid so the Deep clean count is true.
- VideoObject `uploadDate` is the job's month (1st of it): a placeholder until clients give real dates.
- Phone pass: the hero h1 keeps whole lines only from 1200px; the job window needs a phone layout.
- Blog list: only four articles besides the featured one, so the grid's second row holds one card (design draws
  six). Author role is the shared "Founder & owner", not the design's "Founder · cleaned 300 homes herself".
