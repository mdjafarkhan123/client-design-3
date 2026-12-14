# Swipe dots: tap size

**Why it waits:** Jafar decides the look. Lighthouse flags the phone swipe dots (Our work crew videos) under
"target size": each dot is 8px with 6px gaps, and the larger tap area is a pseudo-element Lighthouse ignores.
Meeting the 24px rule spreads the dots visibly apart. Mobile accessibility on that page scores 97 when the dots
show (found 2026-11-23, page-speed work).
**Brings it back:** Jafar asks for accessibility 100 everywhere, or changes the dot design.
**Known constraints:** styles in `src/styles/globals/base.scss` (`.swipe-dots`); swipedots.js fills them.
