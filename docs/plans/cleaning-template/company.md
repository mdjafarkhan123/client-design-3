# Cleaning template — getting to know the company

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and
[navigation.md](navigation.md). Covers the about, reviews and careers pages. The section lists are Claude's
proposal (Jafar asked Claude to judge, 2026-11-19); the approved design settles them.

## What happens

### About

Approved by Jafar 2026-11-19 as "About (Desktop)" `z80LC` in `design.pen`:

1. Page hero (plain): `h1` "About {brand}, {city}'s cleaners since {year}", one line on who we are, quote and
   call buttons, four facts (homes cleaned, rating, years, cleaners).
2. **Team photo:** one wide photo of the whole crew, so visitors see people on the first screen.
3. **Owner story:** founder photo, a short letter in the owner's voice, a pull quote, signature, and a
   four-step timeline from the founding year.
4. **Who walks into your home:** how many applicants are hired, four hiring steps (background check,
   interviews and references, paid training, shadow cleans), then insured, bonded, licensed, eco products —
   each trust fact stated once.
5. **Team:** cards with photo, first name, role and years with us; the last card is "We're hiring", linking
   to careers.
6. Reviews (shared).
7. **Four promises:** same cleaner, exact price before booking, a text on arrival and departure, free re-clean
   within 24 hours. The guarantee is the fourth promise, so the About page has no Guarantee band.
8. Final CTA.

### Reviews

Approved by Jafar 2026-11-19 as "Reviews (Desktop)" `x6yqph` in `design.pen`:

1. Page hero (plain): `h1` "{brand} reviews from {city} homes like yours", one line, quote and call buttons;
   below, Google and Facebook ratings with review counts and links, then the client's trust badges (Google
   Guaranteed, BBB, Angi) as real logos. Contractors have reviews on Google and Facebook only.
2. **All reviews:** Review Cards in three columns, newest first, each showing service · city and its source
   (Google or Facebook); some carry an owner reply, and not every review is five stars. Filter chips by service
   with counts work by keyboard; without scripts every review shows. "Show more" and links to both profiles.
3. Guarantee, then an open "Tell {city} how we did" row with Google and Facebook review buttons, then Final CTA.

- Reviews are placeholders from the data, tagged with service, city and source so service and area pages can
  pick them.
- No star-rating markup (see [search.md](search.md)).

### Careers

1. Page hero: `h1` "Cleaning jobs in {city}", one line on pay and schedule, "Apply now" button.
2. **Why work with us:** pay range, steady hours, paid training, supplies provided, team (placeholders).
3. **Open roles:** each with title, type (full or part time), pay, area and a closing date, from the data. With
   no open roles the page says so and still takes applications.
4. **How hiring works**, the same steps as About: apply, quick call, background check (we pay), two interviews
   (one a paid trial clean beside a lead) and two references, 40 hours of paid training and three shadow cleans;
   then **What we look for** (Jafar approved, 2026-11-20).
6. Phones: the sticky bar keeps Call and Text, and its main button is "Apply now", jumping to the apply form
   (Jafar, 2026-11-21).
7. No Final CTA: the page ends on the apply form, with a small "Looking for a cleaner? Get a free quote" link.
5. **Apply form:** name, phone, email, which roles, availability, experience, and a consent line. It is
   separate from the quote form and never counted as a lead. It posts to the same CRM webhook as quotes,
   tagged as type "job application" (Jafar, 2026-11-21).

## Checks

- About → the trust facts match the client file and the homepage; one `h1`.
- Reviews → filter "Deep cleaning" → only deep-cleaning reviews show; scripts off → all reviews show.
- Careers with no roles in the data → "No open roles right now" and the form still works.
- Careers form → submit valid details → a confirmation shows; the quote thank-you page is not used.

## Still open

- Nothing.

## Not doing

- Pulling live Google reviews — reviews stay in the data until a client's widget or feed is chosen.
- A photo gallery here — job photos and videos live on the Our work page ([our-work.md](our-work.md)).

## Sources

- [research-inner-pages.md](research-inner-pages.md) — reference about pages
- `src/data/data.js` `about`, `promises`, `guarantee`, `reviews`, `reviewSites`
