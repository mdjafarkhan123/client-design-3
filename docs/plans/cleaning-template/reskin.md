# Cleaning template — reskinning for a client

Part of [the plan](plan.md); read its core first. Covers how Jafar turns the template into a client's site:
"just changing the content, images, and other thing in a very convenient way" (Jafar, 2026-11-19).

## What happens

### Where things live

- **Client file:** one file with the business facts: name, owner, founding year, address, phone, email, hours,
  city and region, areas, rating, social profiles, payments, licence, palette, website address, lead webhook.
  Every page, the footer, the structured data and the sitemap read from it.
- **Data folder:** `data.js` splits into a `src/data/` folder (Jafar, 2026-11-19): the client file, one file of
  service entries, one of city entries, reviews, questions, and the copy for each page. The project rule "keep
  all editable text in `src/data/data.js`" changes to name the folder, in `CLAUDE.md` and `AGENTS.md`, in the
  same part that makes the split.
- **Entries make pages:** one service entry makes a service page, menu item, footer link, overview card and
  structured data; one city entry makes an area page, chip and footer link. No page file is written per service
  or city.
- **Menu for other trades:** the list in `site.js`. Keep Services first, Contact last, phone and quote button
  at the right. Swap the middle by trade: quote-only trades (HVAC, electrical, fencing) may drop Pricing or
  add Financing or Specials; visual trades call Our work "Projects"; emergency trades add a 24/7 item.
- **Articles:** Markdown files (see [blog.md](blog.md)).
- **Images:** a folder per page or entry type in `src/assets/images/`, picked by the name in the data. A photo is
  replaced by a file of the same name. A missing photo stops the build with a message naming the file, rather
  than publishing a broken page.
- **Brand:** palette by one setting; logo, favicon and share image in known places named in `RESKIN.md`.

### Reskin checklist

- `RESKIN.md` at the project root lists the steps in order, with what each changes: client file, palette and
  logo, services, cities, photos, reviews, questions, articles, legal text check, webhook and chat widget,
  domain (`websiteUrl` and the `robots.txt` sitemap line), then the build and the checks to run.
- Text that mentions the city or brand uses the client file, so it changes without editing copy; text that must
  be rewritten per client (story, local notes) is marked in the data as "write for each client".

### Proving it

- Proposed: the last part reskins the template to a made-up second company in another city and palette, using
  only the steps in `RESKIN.md`, and records the time taken and anything that needed a code edit. Each such
  edit is fixed in the template. The work stays in a separate copy and never lands on `main`.

## Checks

- Change the city and phone in the client file → every page, the footer and structured data show the new ones.
- Add a service entry with photos → its page, menu item, footer link and overview card appear.
- Remove a photo a page needs → the build fails and names the file.
- The test reskin → done with data, images and Markdown only; time and fixes recorded.

## Not doing

- A CMS in version 2 — Jafar adds a custom CMS later so clients upload jobs, photos and videos themselves
  (2026-11-20). Entries keep one shape, read through one loader, so the CMS can replace the files.

## Sources

- `src/data/data.js` header comment — the current reskin note
- `Memory/campaigns/cleaning-template/parts/launch-pass.md` — per-client launch list
