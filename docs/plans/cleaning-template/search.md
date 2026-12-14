# Cleaning template — being found on Google

Part of [the plan](plan.md); read its core first. Every version-2 part reads this topic. Jafar asked for a
"super SEO friendly" complete site (2026-11-19). Lines marked "Proposed:" are Claude's, from
[research-inner-pages.md](research-inner-pages.md).

## What happens

### The pages

Each page targets one search, so two pages never compete. `{city}` and `{service}` come from the client data.

| Page | Address | Search it targets | In Google |
| --- | --- | --- | --- |
| Home | `/` | house cleaning {city} | yes |
| Services overview | `/services/` | cleaning services {city} | yes |
| Service (one per service, six now) | `/services/deep-cleaning/` | {service} {city} | yes |
| Areas overview | `/areas/` | cleaning service areas near {city} | yes |
| Area (one per city except the home city, five now) | `/areas/aurora/` | house cleaning {area city} | yes |
| About | `/about/` | {brand}, cleaning company {city} | yes |
| Pricing | `/pricing/` | house cleaning prices {city} | yes |
| Reviews | `/reviews/` | {brand} reviews | yes |
| Our work | `/our-work/` | house cleaning before and after {city} | yes |
| Contact | `/contact/` | {brand} contact, phone | yes |
| Thank you | `/thank-you/` | — (counts leads) | no |
| Blog list | `/blog/` | cleaning tips {city} | yes |
| Article (three now) | `/blog/<slug>/` | its own question, e.g. "deep clean vs standard clean" | yes |
| Careers | `/careers/` | cleaning jobs {city} | yes |
| Privacy, terms | `/privacy/`, `/terms/` | — | yes |
| Not found | any wrong address | — | no |

- Addresses are lower-case words joined by hyphens and end with a slash. The slug of a service, city or article is
  set once in its data entry; changing it later breaks links people have saved.
- The home city (Denver now) has no area page: the homepage already targets "house cleaning {city}", so its
  chip links home.
- An article targets a question, not a service's search: "deep clean vs standard clean" links to both service
  pages and never competes with "deep cleaning {city}".

### On every page

- A title under about 60 characters and a description of about 150, unique to the page. Patterns fill them in
  from the client data, such as "Deep Cleaning in Denver, CO | Brightnest Cleaning Co."; a page's data may
  override them.
- One `h1` that says the page's search in plain words, such as "Deep cleaning in Denver, CO". Headings then
  follow in order.
- Every inner page shows breadcrumbs (Home › Services › Deep cleaning) that match its address.
- A share image: the page's hero photo, cropped to 1200×630 automatically, unless the data names one.
- Every image has alt text from the data, width and height, and loads lazily below the first screen.
- A self-referencing canonical address. Pages marked "no" above carry `noindex` and stay out of the sitemap.

### Links between pages

- Home links to each overview page and each service page; overviews link to every detail page.
- Each service page links to the area pages, related services and its Our work jobs; each area page links to the service
  pages; each article links to the service it is about. Footer links reach every indexed page.
- Link text says where it goes ("Deep cleaning in Aurora"), never "click here" or a bare "Learn more".

### Structured data

The site graph already holds the business and website (part 10). Each page adds its own nodes through Layout's
`schema` prop:

| Page | Adds |
| --- | --- |
| Every inner page | `WebPage` (or the type below) and a `BreadcrumbList` matching the breadcrumbs |
| Service | `Service` with its "from" price, provider (the business) and the cities served; `FAQPage` |
| Area | `Service` areaServed that city; `FAQPage` when it has questions |
| About | `AboutPage`, the founder as `Person` |
| Contact | `ContactPage` |
| Pricing | `FAQPage` |
| Article | `BlogPosting` with author `Person`, dates, image |
| Careers | Proposed: `JobPosting` per open role, only while the role has a closing date |
| Our work | Proposed: `CollectionPage` and a `VideoObject` per video |

- No star ratings or review markup about our own business: Google ignores them and may treat them as spam.
- Facts in structured data come from the client file only, so they always match the page.

### Unique content for city pages

- Proposed: a city page is built only when its data entry has its own intro, neighbourhoods and ZIPs. A city
  missing them stays a chip on the areas page instead of becoming a copy that Google treats as spam.

### Speed

Every page meets the homepage's results from part 10: the largest thing on screen is the hero image or heading,
almost no layout shift, first load under 500 KB, animation code loaded after the first interaction.

## Checks

- Any built page → read its source → one `h1`, unique title and description, canonical, breadcrumbs (inner
  pages), structured data that parses and matches what the page shows.
- The built sitemap → lists every "yes" page and none of the "no" pages.
- Every internal link on every page → resolves (no 404s).
- A city entry without its own intro → the build skips its page and the areas page lists it without a link.

## Not doing

- A page for every service in every city — dozens of near-copies risk the spam policy (Jafar, 2026-11-19).
- Blog category pages — too thin with three articles; categories stay labels.
- Star-rating markup — see above.

## Sources

- [research-inner-pages.md](research-inner-pages.md) — what the references miss; local-SEO practice
- `Memory/campaigns/cleaning-template/parts/launch-pass.md` — the site graph, share image and speed results
