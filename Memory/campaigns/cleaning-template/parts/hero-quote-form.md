# 5 — Hero + quote form

**Campaign:** cleaning-template · **Reads:** the core in `docs/plans/cleaning-template/plan.md`, then § Homepage sections 3
**Stage:** Done 2026-11-19
**Code:** `main`
**Done when:** the form validates, every quote button opens it, no JS errors, and it posts to a test URL

## Result

- Hero in `index.astro`; its styles and form step 1 in `critical.css` (above the fold); step 2, done screen
  and dialog in `home.scss`. Copy in `data.js` (`hero`, `quoteForm`). Photos exported from `design.pen` to
  `src/assets/images/hero/`.
- One form (`#quote-form` inside `#quote`). `quoteform.js` (loaded immediately) runs the steps, checks and
  submit. Any `[data-quote-open]` moves the form into `#quote-dialog` and back on close; when the hero form
  is already mostly on screen it only focuses it. `data-quote-service="deep"` on a button pre-selects a
  service (for part 6 "Book now" buttons; values in `quoteForm.fields.service.options`).
- Leads post form-encoded with `mode: "no-cors"` to `publicSite.leadWebhookUrl`, so a CRM webhook needs no
  CORS setup; only network failures show the error. Empty URL: the done screen shows and the console warns.
- Step 2 needs a name and a phone or an email (Jafar, 2026-11-19); email-only leads get "Check your inbox".
- Without scripts both steps show and the form posts natively (`@media (scripting: none)`).
- Checked 2026-11-19 with headless Playwright at 1440 and 390: errors, Enter to step 2, summary, phone
  formatting, done screen, modal/sheet, Esc returns focus, no console errors, no sideways scroll; two test
  leads reached a local webhook.

## Left for later

- Jafar's CRM webhook URL goes in `publicSite.leadWebhookUrl` (part 10 checks it is set).
