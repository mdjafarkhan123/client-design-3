# Cleaning template — getting in touch

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers contact, the thank-you page, privacy and terms, and
the not-found page. The section lists are Claude's proposal (Jafar asked Claude to judge, 2026-11-19); the
approved design settles them.

## What happens

### Contact

Approved as drawn, "Contact (Desktop)" `MeBZR` (2026-11-20):

1. Plain page hero: `h1` "Contact {brand}. We reply in *minutes.*"; facts: usual text reply, rating, opening
   hours, same-day email answers. No menu item is marked current.
2. **Ways to reach us:** call, text and email cards, each with its hours or reply time and a button. Text is
   the dark card, tagged "Most people text".
3. **The quote form inline** on a dark band, beside "What happens next" in three steps (send the form, we
   text your price, pick a day and pay after).
4. **Where we are:** office address (visits by appointment), hours, a "Directions on Google Maps" button, the
   area cities as links plus "See every area", and the areas overview's drawn map with "Our office" at its centre.
5. Five contact questions (shared questions section without its call-or-text card), Final CTA.

- The address, phone, email and hours come from the client file and match the footer and structured data.

### No free-quote page

Jafar, 2026-11-20: no separate `/quote/` landing page. Ads and the Google Business Profile link to the homepage,
a service page or the contact page, where every quote button opens the one quote form.

### Thank-you page (`/thank-you/`)

- Kept (Jafar, 2026-11-20): after the form sends, the visitor goes to `/thank-you/` so ad platforms can count
  each lead by address. This page replaces the form's in-place "we'll text you" screen; it shows the same message
  ("we'll email you" when only an email was given) and the name they entered.
- Approved as drawn (Jafar, 2026-11-20), "Thank You (Desktop)" `u1rfg`: a centred confirmation hero on a soft mint glow (large tick in rings, "Quote request
  received", "Thank you, {name}! Your price is *on its way.*", reply time); one white card with the four next
  steps in a row (step 2 live), the owner's note and an urgent call button; then one centred "While you wait"
  section on the off-white surface: "Get ready for your *first clean*", three blog cards, and a proof line
  (Google 4.9 · Facebook 5.0 · "Read all 400+ reviews"); footer. No review cards, Guarantee band, quote
  button, Final CTA or questions: they already said yes, and step 4 carries the re-clean promise.
- Not in Google; opening it directly without sending a form shows a general thank-you (no name, no step times).

### Privacy and terms

- One reading-page design for both: page hero, numbered sections with a contents list, the date last
  updated, and a contact line. No summary box (Jafar, 2026-11-20).
- Placeholder text written for a US cleaning company, including the text-message wording carriers require: why
  we text, how to stop (reply STOP), and that mobile numbers are never shared with third parties for marketing.
- A visible note in the data and in `RESKIN.md` that each client must have the text checked for their state;
  the template is not legal advice.
- The quote form's consent line links to both pages.
- Approved design "Privacy (Desktop)" `iIAcG` (Jafar, 2026-11-20): hero "Privacy policy, in *plain English.*",
  ten numbered sections with numbered contents, a text-message terms box, a contact card, the rail quote card,
  then the Final CTA. Terms uses the same layout with its own sections.
- Approved design "Terms (Desktop)" `DR11y` (Jafar, 2026-11-20): Privacy's layout, ten sections and a
  cancellation-fee box; facts match Pricing ($40 late fee, pay after, no contracts, 24-hour guarantee).

### Not-found page

- A friendly line, a search-free path back: quote button, call link, links to the services, areas and home.
- Served with a "not found" status and never in the sitemap.
- It must look like a 404 at a glance, not like other inner pages (Jafar, 2026-11-20).
- Approved design "Not Found (Desktop)" `i0zgos` (Jafar, 2026-11-20): one centred card with giant "404"
  numerals fading out under a green wipe streak and sparkles, eyebrow "Error 404 · Page not found", h1 "This
  page got *cleaned away.*", quote and call buttons, five link pills (home, services, areas, prices, contact),
  then the footer; no Final CTA.

## Checks

- Contact → call, text and email links open the right apps; the address matches the footer.
- No link anywhere points to `/quote/`.
- Form sent from any page → lands on `/thank-you/` with the right text or email message.
- `/privacy/` → mentions STOP, and that numbers are not shared for marketing; the form's consent links here.
- A wrong address → the not-found page with a 404 status and working links.

## Still open

- None.

## Not doing

- A second form type for contact messages — the one quote form covers enquiries; the careers form is separate
  (see [company.md](company.md)).

## Sources

- [research-inner-pages.md](research-inner-pages.md) — carrier rules for text messaging
- `Memory/campaigns/cleaning-template/parts/hero-quote-form.md` — how the quote form ends today
