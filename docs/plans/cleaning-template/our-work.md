# Cleaning template — seeing the work

Part of [the plan](plan.md); read its core first, then [search.md](search.md) and [navigation.md](navigation.md).
Covers the Our work page, the homepage's work section and where job photos and videos appear elsewhere. Jafar
asked for it as "very important": clients share photos and videos of their jobs, the homepage gives a sneak peek
and the Our work page shows them all (Jafar, 2026-11-20). He named it "whatever you say"; Claude chose "Our work".

## What happens

### One list of jobs

- Each job is one entry in the data: title, service, place (neighbourhood and city), time taken, month, number
  of cleaners, and a mixed list of media in any order: videos, photos and before/after pairs.
- Videos earn more trust than photos (Jafar, 2026-11-20), so a job with a video shows it first and videos
  sit above the photo grid.
- The same entry feeds the Our work page, the homepage section and the proof section of its service page, so
  one job always shows the same facts everywhere. Example: "Bathroom restoration · Deep clean · Wash Park,
  Denver · 2 hrs" reads the same on all three.
- Photos and videos come from the client; the template uses AI placeholders. Later the client adds jobs
  in Jafar's custom CMS, from a laptop or a phone at the job ([reskin.md](reskin.md)).

### Our work page

Approved by Jafar 2026-11-20 as "Our Work (Desktop)" `cP39V` in `design.pen`:

1. **Page hero (plain):** breadcrumbs, eyebrow "Our work · Denver metro", `h1` "Denver homes we've cleaned,
   before & after.", one line ("Every photo and video here is from a real job…"), quote and call buttons. Below,
   the featured job: a wide drag-to-compare photo with a caption card (title, service, time, cleaners, month)
   beside that job's walkthrough video, so a video is on the first screen.
2. **Watch the crew at work:** a dark band of four upright phone videos, each with service tag, length, title,
   place and the cleaner who filmed it; a link to more videos on Facebook.
3. **Find a clean like yours:** service filter chips with counts (keyboard-operable; without scripts every
   job shows), then job cards in three columns, newest first. Each card: before/after photo with a drag handle
   (or one after photo), photo count, a "0:42 video" badge when the job has a video, service tag, time, title
   and place. "Show 9 more jobs" and the count below.
4. **Reviews** (shared): "What they said after we left."
5. **Final CTA** (shared): "Want results like these?"

- Tapping a card opens the job: all its photos and its video, then a quote button. Videos play muted with
  controls and never autoplay with sound.

### Homepage section

The homepage's before/after section becomes the work sneak peek (Jafar, 2026-11-20), drawn in "Home — Desktop"
`p44mm` as "Our Work" `Fyaof`, laid out from Jafar's idea and approved 2026-11-20: heading "See the difference we make" and a "See all
our work" button; a row of four crew videos (different services); then a photo bento where the big tiles are
before/after sliders (the featured job, a tall bathroom job) and the small tiles plain after photos. No second
photo section is added. The phone homepage gets the same change in the phone pass.

### Service pages

The service page's before/after section keeps its job tabs (jobs of that service) and adds a link such as "All
deep-clean jobs" to the Our work page filtered to that service.

## Checks

- Our work → choose "Deep clean" → only deep-clean jobs show and the count matches; scripts off → all show.
- A job with a video → its card shows the video badge and the job opens on the video.
- A job without a before photo → the card shows the after photo only, with no handle.
- Homepage → "See all our work" → the Our work page; the featured job matches its caption there.
- Any video → starts only when pressed, muted, with controls; the page stays within the speed rules in
  [search.md](search.md).

- A job's video is either a file on the site or a link to the client's YouTube or Facebook. A card shows its play
  button and length once a video is added. The template ships Jafar's four sample videos (files or YouTube
  links) on the homepage cards, so the play icon shows as designed (Jafar, 2026-11-21).

## Still open

- Which store each client's videos use (site file or YouTube/Facebook link); the data accepts both.

## Not doing

- A page per job — the job opens over the Our work page; thin pages would compete with service pages.
- Autoplaying videos — they cost speed and data on phones.

## Sources

- `design.pen` "Our Work (Desktop)" `cP39V`, Job Card `kAHNL` and Video Card `s8Wfa4` (Inner-page kit,
  Group / Our work), homepage section `Fyaof`
- `design-reference/Construction.webp` (recent projects with "View all") and the gutter-company screenshot
  (before/after strip) — inspiration only
