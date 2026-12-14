# Reskinning the template for a client

The site is a template: every name, city, price, review and photo is a placeholder (Brightnest Cleaning Co.,
Denver, `(555)` numbers, AI photos). A reskin changes data, images and Markdown only — no `.astro`, SCSS or
script edits. If a step below needs a code edit, fix the template so the next reskin does not.

Work through the steps in order: later ones read what earlier ones set.

**Trades.** The client's files are one trade folder, `trades/<trade>/` (`TRADES.md`): start from the demo
trade the client picked, copy it to `trades/<client>/`, and change that copy. `TRADE=<client> npm run dev`
previews it; `TRADE=<client> npm run build` builds it at the root of the client's domain. Every file below
is in that trade folder: `data/` (all text), `blog/`, `images/`, `videos/`.

## 1. Client facts — `trades/<trade>/data/client.js`

`facts` (read through `src/data/client.js` as `publicSite`) is read by every page, the header and footer, the page titles, the structured data and the
sitemap. Change every field:

- `name`, `owner`, `foundingYear` — the first word of `name` is the wordmark, the rest its subtitle. The
  owner's first name signs review replies; years in business are counted from `foundingYear`.
- `city`, `region`, `state`, `areaName`, `areas`, `address` — titles, headings ("House cleaning in Aurora,
  CO"), the footer, the map centre, `LocalBusiness.areaServed` and the directions link. `state` (the full
  name) fills the licence line, the legal terms and the questions; `address.postalCode` is the quote form's
  ZIP example.
- `contact` — `phoneHref` is digits with the country code (`+1…`); every call and text button uses it.
- `hours` (at the top of the file) — `days`, `daysLong`, `open`, `close`, `closed`; every page writes the
  hours from them. `schema` is the schema.org `openingHours` value.
- `rating` and `facebookRating` — the real Google and Facebook numbers. Never added to structured data
  (Google treats a site's own rating of itself as self-serving).
- `social` — leave a link `""` and it is not rendered.
- `payments`; `homesCleaned` and `cleaners`, the company numbers on the homepage and About page.
- `websiteUrl` and `leadWebhookUrl`: steps 10 and 11.

## 2. Palette and logo

- **Palette:** `publicSite.palette` — `"eco"` (default), `"fresh"`, `"sunny"` or `"lawn"`. Palettes are
  defined in `src/styles/critical.css` (`[data-palette=…]`); a new one copies that block with new values,
  and every card must stay a different colour from the page background.
- **Logo:** replace `trades/<trade>/images/logo/logo.svg` with the client's mark (drawn in a 40 × 40 box). Shapes
  with class `logo__bg` and `logo__icon` take the palette's colours; shapes with their own fill keep them.
  The wordmark is text from `publicSite.name`.
- **Favicon:** `public/favicon.svg` (also the apple-touch icon and the structured-data `logo`).
- **Share image:** the hero photo `trades/<trade>/images/hero/hero-desktop.jpg`, cropped to 1200 × 630 at build.
  A page can pass its own through Layout's `ogImage` prop.

## 3. Services — `trades/<trade>/data/services.js`

One entry in `services.items` makes a service page (`/services/<slug>/`), a menu item, a footer link, an
overview card, a quote-form option and its `Service` structured data. The header comment explains each
field. Each entry's `page` copy is "write for each client". Add or remove entries freely; no page file is
written per service, and the quote form's options and the job tags follow the list.

Prices are typed once, in each service's `page.price.rows`. The "from" price on cards, menus and the SEO
description (`{from}`) is the lowest row; the services overview shows the lowest of all. The standard clean's
rows (`standardRows`, top of the file) also make the Recurring service (less `recurringDiscount`) and the
plans. A service with no row price reads "Custom". The services overview's `seo.description`
(`services-overview.js`) names the services in words: rewrite it when the list changes.

Menu for another trade: `navigation` in `site.js`. Keep Services first, Contact last, the phone and
quote button on the right.

## 4. Cities — `areas.js`

- `serviceAreas` — the chips, map dots (`x`/`y` in percent) and `zip.codes`, the ZIP codes the ZIP check
  accepts (`[from, to]` is a range).
- `crewBases` — the client's real bases and the cities each covers (map and `/areas/`). Copy that names
  the bases ("local crews in Denver, Lakewood and Centennial", "three crew bases") reads this list.
- `cityEntries` — one entry per city in `publicSite.areas`. With `page`, it makes an area page
  (`/areas/<slug>/`), its card and footer link; the home city has none (the homepage is its page). Copy,
  neighbourhoods and drive times are "write for each client"; `page.drive` is the crew's drive to that city
  (the hero's "Crew 10 min away"). A city without a page links to `/areas/`.
- Page copy: `areas-overview.js`, `area-page.js`.

## 5. Photos and videos — `trades/<trade>/images/`, `videos/`

Replace a photo with a file of the **same name**; the data picks photos by name. A missing photo stops the
build with a message naming the file. JPG, roughly the size of the one it replaces.

| Folder              | What                                                                      |
| ------------------- | ------------------------------------------------------------------------- |
| `images/hero/`      | homepage hero (`hero-desktop.jpg`, `hero-mobile.jpg`) and the share image |
| `images/services/`  | one per service entry's `image`                                           |
| `images/areas/`     | one per city entry's `image`                                              |
| `images/results/`   | before/after pairs (`home.js` `results.cases`)                            |
| `images/work/`      | job photos and posters (`jobs.js`)                                        |
| `images/about/`     | founder, crew, team (`about/team/<name>.jpg`, named in `about.js`)        |
| `images/reviews/`   | photos attached to reviews                                                |
| `images/blog/`      | article photos (named in each article's front matter)                     |
| `images/careers/`, `images/cta/` | the careers photo and the call-to-action cleaner             |
| `videos/`           | crew job videos (`jobs.js`); videos are shown before photos               |

## 6. Jobs and Our work — `trades/<trade>/data/jobs.js`

One entry per real job: service, area, photos, video. The homepage work section, `/our-work/` and each
service page's results read from it.

## 7. Reviews — `trades/<trade>/data/reviews.js`

Real Google and Facebook reviews only, word for word, with name, city, `source` (`"google"` or `"facebook"`)
and `stars`. No other review sites. Write owner replies without a signature: `sign()` adds the owner's name.

## 8. Questions — `trades/<trade>/data/questions.js`

The one question list; pages pick their questions from it. Check every answer against how the client
really works (prices, supplies, pets, keys, cancellation).

## 9. Articles — `trades/<trade>/blog/*.md`

One Markdown file per article; the front matter names its photo, alt text, category and related `service`.
Rewrite or delete the Denver articles (a price article must use the client's prices). `thank-you.js` names
the articles shown after a quote; keep those ids real.

## 10. Per-client copy and legal text

- Search the trade's `data/` for `write for each client` (city entries, service pages) and rewrite those blocks; then
  read and rewrite the client's own story and offers: `about.js`, `careers.js`, `home.js` (hero, offer,
  owner), `site.js` (announcement bar), `pricing.js`.
- Then search the trade's `data/` and `blog/` for the placeholder city and brand (`Denver`, `Brightnest`)
  and the `(555)` number; nothing should remain.
- **Legal:** `legal.js` (the state comes from `client.js`) — have the client (or their lawyer)
  check the privacy and terms pages against how they really work. Keep the text-message terms.

## 11. Leads and chat

- `publicSite.leadWebhookUrl` — the CRM webhook every quote form posts to. Send a test lead.
- Chat: the bubble texts the client until their chat widget is connected; then replace the `<aside>` chat
  markup in `src/layout/Layout.astro` (copy in `chat`, `site.js`).

## 12. Domain

- `publicSite.websiteUrl` — canonical links, the sitemap and structured data use it.
- `public/robots.txt` — the `Sitemap:` line must use the same domain.

## 13. Build and check

1. `npm run build` — must finish with no error (a missing photo or unknown article id fails here). Read
   every `[build-checks]` warning (`src/integrations/build-checks.js`): a job, review, question or link
   still tagged with a removed service or city; an article price no data file has; an article quote signed
   by an old owner; a title over 60 characters, a description outside 70–165, or one used twice. A long
   title's company name already shortens to its first word, and the "| Brand" ending goes if it is still too
   long.
2. `npm run preview` and look at every page at 1440 and 390 wide.
3. Checks before launch:
    - no link leads to a 404; the sitemap lists every page except thank-you and 404;
    - each page has one `h1` (titles and descriptions are checked by the build);
    - the structured data parses (Google Rich Results Test on the homepage, one service and one area page);
    - axe shows no violations in the chosen palette;
    - layout shift stays near 0 and each page's inline CSS stays under 14 KB gzipped (`CLAUDE.md` § Styling);
    - a test quote reaches the CRM; call and text buttons dial the client.
