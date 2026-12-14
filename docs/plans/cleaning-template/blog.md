# Cleaning template — reading the blog

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers the blog list and the article page. The section lists are Claude's
proposal (Jafar asked Claude to judge, 2026-11-19); the approved design settles them.

## What happens

### Articles are Markdown files

- Each article is one Markdown file with its title, description, category, dates, author, photo and alt text at
  the top, then the text (Jafar, 2026-11-19). Adding or replacing an article means adding or replacing a file and
  its photo; the list, homepage blog section, sitemap and structured data follow.
- The three homepage articles are written in full as placeholders (about 800–1,200 words each, honest and
  useful, for Denver): house cleaning cost, deep vs standard clean, move-out checklist.
- The newest three articles fill the homepage blog section; one may be marked featured.
- Five placeholder articles: the three above plus "How to get your home ready for your first cleaning" and
  "Do I need to be home? Keys, pets and alarms", which the Thank-you page shows (Jafar, 2026-11-21).
- One shared card, `PostCard.astro`, for every article card (Jafar, 2026-11-21).

### Blog list (`/blog/`)

1. Page hero: `h1` "Cleaning tips and guides", one line; the featured article fills the hero's bottom slot.
2. The rest as a 3-across grid of cards: photo, category, date, read time, title; no author or excerpt on
   cards (approved design "Blog (Desktop)" `Izobf`, 2026-11-20).
3. Category labels on the cards (Pricing, Guides, Checklists); no separate category pages (see
   [search.md](search.md)).
4. Proposed: after 12 articles, numbered pages (`/blog/2/`).
5. Final CTA.

### Article page (`/blog/<slug>/`)

1. Breadcrumbs, category, `h1`, author with photo and role, published and updated dates, read time.
2. The article photo.
3. Proposed: "In this article" contents built from the `h2`s, beside the text on desktop and folded on phones.
4. The text, styled for long reading: a comfortable line length, headings, lists, tables, quotes, images.
5. **A quote box inside the article** after the introduction or halfway, and a link to the related service
   page named in the article's data.
6. An author box (owner, short bio, link to About).
7. Two or three related articles, then the Final CTA.

Approved design "Article (Desktop)" `pguyV` (Jafar, 2026-11-20): the photo fills the hero's bottom slot; the
text opens with a lead paragraph; the quote box follows "what a clean covers"; a light "Want your exact price?"
card sits under the contents in the sticky rail.

Phones (approved 2026-11-21): the blog list hides the hero's quote and call buttons (the sticky bar has them)
and shows the other articles as compact rows; the article shows a folded contents bar, drops the rail price
card, and ends with a swipe row of related articles.

- `BlogPosting` structured data from the file's details (see [search.md](search.md)).

## Checks

- A new Markdown file with a photo → appears in the list, the sitemap and, if newest, the homepage section.
- Article → one `h1`; the contents list links to each `h2`; dates show and match the structured data.
- Article → the related-service link and the inside-article quote button work.
- Article at 390 → no sideways scroll, including tables.

## Not doing

- Comments, tags or search — not needed for a local business blog.
- Summary or quick-answer boxes on articles (Jafar, 2026-11-20): nobody writes them per article. The article
  uses only its Markdown details and text; the photo sits in the hero.

## Sources

- `src/data/data.js` `blog` — current homepage articles
- `Memory/campaigns/cleaning-template/parts/sections-d.md` — homepage blog section and its links
