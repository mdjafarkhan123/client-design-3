# Trades: one design, a demo for every contractor trade

This site is **design 1**. It is built once per trade folder in `trades/`: `trades/cleaning/` is the
cleaning demo, `trades/hvac/` would be the HVAC demo. The design code is shared, so a fix reaches every trade.

## What a trade folder holds

```text
trades/<trade>/
  data/     every page's text: client.js (facts), site.js (menus, header, footer, quote form), services.js,
            home.js, about.js, pricing.js, areas.js, blog.js, careers.js, legal.js, … one file per page or topic
  blog/     the articles, one Markdown file each
  images/   about/ areas/ blog/ careers/ cta/ hero/ logo/ results/ reviews/ services/ work/
  videos/   job clips named in jobs.js
```

Everything a visitor reads or sees is in the trade folder, and nothing is shared between trades (Jafar,
2026-11-23): a demo's text and photos are dummy content, and one folder per trade is the easiest to manage.
The design code (`src/`) holds no content. A wording change in a label is made in each trade's folder; a
design change reaches every trade.

## Adding a trade

1. Copy `trades/cleaning/` to `trades/<trade>/` (lower case, hyphens: `pressure-washing`).
2. Change its data files and replace its photos, keeping the file names the data files use. RESKIN.md
   explains each field.
3. `TRADE=<trade> npm run dev` to preview it at `/`.
4. `npm run build:demos` builds every trade into `dist/<trade>/`; `npm run build:demos -- <trade>` only one.

## How it works

- `astro.config.mjs` reads `TRADE` (default `cleaning`) and points the link `src/trade` at that folder
  (`src/integrations/trade.js`). Code imports trade files by that fixed path. Only one trade at a time: a
  dev server shows whichever trade the last build or dev start picked.
- `npm run build:demos` (`scripts/build-demos.js`) sets `DEMO_URL` (the demo host). Demo builds sit under
  `/<trade>/`, are `noindex`, have no sitemap, and `src/integrations/demo-paths.js` adds `/<trade>` to the
  site's root links after the build. `dist/index.html` lists the trades.
- `npm run build` is the client build: one trade at `/`, indexed, with its sitemap.
