# Multi-trade demos

## Core

**What Jafar wants:** "I'll have 6 or 7 type of design … but the contractor category is more than 50." Each
design is shown in every contractor trade, so an HVAC owner sees 6–7 HVAC websites before hiring him. This
site is design 1. It must build one demo per trade from one copy of the design code, never one copied
website per trade.

**Who it is for:** Jafar, who finds contractors on Facebook and Google and sends them demo links; and the
contractor, a busy owner who opens the link on a phone and decides in seconds whether it looks like his
business.

**What success means:** adding a trade is adding one folder of text and photos. One build makes every
trade's demo under its own path, like `design1.vercel.app/hvac/`. A fix to the design reaches every trade.
A paying client is the same design built at the root of his own domain, on Cloudflare.

**Rules for every part:**

- Designs are code; trades are data. A trade's folder holds all of that trade's content and nothing is
  shared (Jafar, 2026-11-23: "for each trade … a separate content file … less complexity"): every page's
  text, the blog, legal, careers, areas, 404, thank-you, and every photo and video. Example: the HVAC folder
  says "AC repair", never a page layout.
- Demo content is dummy text and photos (blog: any titles). A new trade starts as a copy of a trade folder.
  Prospects know it is a demo.
- Every link, font, icon and image works both under a trade path (`/hvac/`) and at a client's root (`/`).
- The cleaning demo must look and read the same as today's site after the move.
- Demos are hosted on Vercel (Jafar, 2026-11-23); paying clients on Cloudflare.

**Edges:** design 1 (this site) built for many trades, cleaning first, plus one more trade as proof, the
build script, Vercel deploy and a guide for adding a trade. **Not doing:** designs 2–7; the prospect's own
name in the demo link; writing 60 trades now (trades are added when Jafar starts contacting that niche).

## How it works

- `trades/<trade>/` holds `data/` (every text file), `blog/`, `images/`, `videos/`. `src/data/` keeps only
  code helpers (`client.js` derived values, `format.js`).
- A build reads one trade, chosen by name. The demo build runs it once per trade into `dist/<trade>/` and
  puts all of them in one `dist/` for one Vercel project. The client build puts one trade at `/`.
- Proposed: demo builds are `noindex` with no sitemap, so Google never lists 60 fake businesses.
- Proposed: the root of a demo deployment lists its trades, so a bare `design1.vercel.app` is not a 404.

## Decided for later designs

- Designs 2–7 start from `Website-Starter-Kit`, which has the same trade setup (`trades/example/`). Each design
  keeps its own trade folders; Jafar writes each design's trade text (2026-11-23).

## Still open for the whole campaign

- Which trade is the second (proof) trade, and where its photos come from — blocks part 4.
