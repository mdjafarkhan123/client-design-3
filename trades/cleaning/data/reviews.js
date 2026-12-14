/**
 * reviews.js
 * Review-site ratings and customer reviews.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

// The owner signs every reply with their first name from client.js: sign("Thanks!") → "Thanks! — Maria".
const sign = (text) => `${text} — ${publicSite.owner.split(" ")[0]}`;

/* ============================ Review-site logos ============================ */
// Google and Facebook reviews first, then trust badges: never Yelp-style directories (Jafar, 2026-11-20).
// `icon` is the logo symbol in public/sprite.svg; `score` is the badge text (a rating or an award).
// A `wordmark` logo already spells the name, so the name is read by screen readers only;
// `label` replaces the shown name (the BBB logo spells "BBB", so it reads "Accredited").
// Replace the scores with the client's real ones, and drop badges the client does not hold.
export const reviewSites = {
    title: `Rated ${publicSite.rating.value} out of 5`,
    description: "on Google & Facebook, BBB A+ accredited",
    // Phones show this single line instead.
    short: `Rated ${publicSite.rating.value} on Google & Facebook`,
    listLabel: "Our ratings and trust badges",
    sites: [
        { name: "Google", icon: "logo-google", score: String(publicSite.rating.value) },
        { name: "Facebook", icon: "logo-facebook", score: publicSite.facebookRating.value },
        { name: "Google Guaranteed", icon: "logo-google-guaranteed", score: "Verified" },
        { name: "BBB", icon: "logo-bbb", score: "A+", label: "Accredited" },
        { name: "Angi", icon: "logo-angi", score: "Super Service", wordmark: true },
        { name: "Nextdoor", icon: "logo-nextdoor", score: "Fave", wordmark: true },
    ],
};

/* ============================ Reviews ============================ */
// Placeholder reviews: replace with the client's real Google reviews before launch.
// Each is tagged with its `service` (a quoteForm service value) and `city`, so service and area pages show
// their own (see reviewsFor below). `source` is where it was left ("google" when missing, or "facebook");
// `stars` is its rating (5 when missing).
// `column` (0-2) places a card in the desktop wall; `phone` (1-5) is its place in the phone carousel,
// and cards without one are left out on phones. `photos` names files in trades/<trade>/images/reviews/.
export const reviews = {
    eyebrow: "Reviews",
    title: "Loved by",
    // The city line below ("Denver homes") is added from publicSite.
    accent: "2,400+",
    titleEnd: `${publicSite.city} homes`,
    count: `${publicSite.rating.count} Google reviews`,
    newTab: "(opens in a new tab)",
    // Read by screen readers in place of the stars; {n} is the review's star count.
    starsLabel: "Rated {n} out of 5",
    readAll: `Read all ${publicSite.rating.count} reviews on Google`,
    readAllShort: "Read all reviews on Google",
    ownerReply: "Response from the owner",
    // Where each review was left: a review's `source` (Google when it has none).
    sources: {
        google: { label: "Google", icon: "google-g", sprite: "abovethefold" },
        facebook: { label: "Facebook", icon: "logo-facebook", sprite: "sprite" },
    },
    wallLabel: "Customer reviews",
    carouselLabel: "Customer reviews, swipe sideways",
    dotsLabel: "Choose a review",
    dotLabel: "Show review {n}",
    photoAlt: [
        "A bright kitchen island with a clean sink, a succulent and a folded towel",
        "A smiling cleaner wiping down a white kitchen island",
        "An empty, freshly cleaned room with moving boxes and a cleaning caddy",
    ],
    items: [
        {
            name: "Jessica Ramirez",
            service: "recurring",
            city: "Denver",
            initials: "JR",
            meta: "Local Guide · 23 reviews",
            date: "2 weeks ago",
            column: 0,
            phone: 1,
            quote: "We tried four cleaning companies in six years. Brightnest is the first that's been consistent every single time — same cleaner, same standard, and a text before they arrive. Ana even remembers which candles we like left on the counter.",
            reply: sign("Thank you, Jessica! Ana loves looking after your home. See you on the 14th."),
        },
        {
            name: "Hannah L.",
            service: "recurring",
            city: "Lakewood",
            initials: "HL",
            meta: "Local Guide · 64 reviews",
            date: "2 months ago",
            column: 0,
            quote: "Same cleaner every other Friday for a year now. Never missed once.",
        },
        {
            name: "Ryan P.",
            service: "standard",
            city: "Aurora",
            initials: "RP",
            meta: "12 reviews",
            date: "2 months ago",
            column: 0,
            quote: "Showed up on time, worked fast, and left the place smelling great. Booking the next one now.",
        },
        {
            name: "Kayla M.",
            service: "standard",
            city: "Centennial",
            initials: "KM",
            meta: "Local Guide · 41 reviews",
            date: "1 week ago",
            column: 1,
            phone: 2,
            quote: "Got my price by text in five minutes, a reminder the night before, and came home to a spotless house. The price was exactly what they quoted.",
        },
        {
            name: "Daniel R.",
            service: "move",
            city: "Littleton",
            initials: "DR",
            meta: "8 reviews · 3 photos",
            date: "3 weeks ago",
            column: 1,
            phone: 3,
            quote: "Our move-out clean got us the full deposit back. The landlord actually asked who we used. Worth every penny.",
            photos: ["review-photo-1", "review-photo-2", "review-photo-3"],
        },
        {
            name: "Sofia G.",
            service: "standard",
            city: "Highlands Ranch",
            initials: "SG",
            meta: "Local Guide · 9 reviews",
            date: "3 months ago",
            column: 1,
            quote: "Honest pricing and genuinely kind people. They fixed the one spot I mentioned the same day.",
        },
        {
            name: "Marcus T.",
            service: "deep",
            city: "Denver",
            initials: "MT",
            meta: "5 reviews",
            date: "1 month ago",
            column: 2,
            phone: 5,
            quote: "Booked a deep clean before my parents visited. Two cleaners, four hours, and the oven looks brand new. They texted when they were on the way and again when they left.",
        },
        {
            name: "Priya S.",
            service: "recurring",
            city: "Aurora",
            initials: "PS",
            meta: "Local Guide · 17 reviews",
            date: "1 month ago",
            column: 2,
            phone: 4,
            quote: "Two dogs and three kids — Ana keeps up with all of it. Pet-safe products and she remembers every little preference.",
        },
        {
            name: "Olivia W.",
            service: "airbnb",
            city: "Denver",
            initials: "OW",
            meta: "3 reviews",
            date: "3 months ago",
            column: 2,
            quote: "Our Airbnb turnovers have never been this easy. Fresh linen, photos after every clean, and five-star reviews from guests about how clean it is. Highly recommend.",
        },
        // Reviews without a `column` appear only on service and area pages, not on the homepage wall.
        {
            name: "Lauren B.",
            service: "deep",
            city: "Lakewood",
            initials: "LB",
            meta: "Local Guide · 18 reviews",
            date: "3 weeks ago",
            quote: "Baseboards, vents, ceiling fans — things I'd stopped seeing. Two cleaners spent five hours and didn't skip a corner.",
        },
        {
            name: "Chris N.",
            service: "deep",
            city: "Aurora",
            initials: "CN",
            meta: "6 reviews",
            date: "1 month ago",
            stars: 4,
            quote: "Booked a spring deep clean. Window tracks and the grout in both showers look new. They ran half an hour late, but texted ahead to tell me.",
            reply: sign("Thanks for the honest review, Chris. We've added more time between visits on that route."),
        },
        {
            name: "Emily K.",
            service: "deep",
            city: "Centennial",
            initials: "EK",
            meta: "Local Guide · 31 reviews",
            date: "2 months ago",
            quote: "First clean with them was a deep clean before switching to bi-weekly. Worth starting that way — every visit since has been quick.",
        },
        {
            name: "Tom H.",
            service: "move",
            city: "Denver",
            initials: "TH",
            meta: "4 reviews",
            date: "1 month ago",
            quote: "Landlord did the walkthrough with his checklist and found nothing. Inside every cabinet, the oven, even the window tracks.",
        },
        {
            name: "Grace O.",
            service: "move",
            city: "Lakewood",
            initials: "GO",
            meta: "Local Guide · 12 reviews",
            date: "2 months ago",
            source: "facebook",
            quote: "Booked a move-in clean before our furniture arrived. Cabinets and closets were spotless before a single box went in.",
        },
        {
            name: "Ben A.",
            service: "move",
            city: "Aurora",
            initials: "BA",
            meta: "9 reviews",
            date: "3 months ago",
            quote: "Three-bed move-out on short notice, done in one afternoon. Full deposit back the next week.",
        },
        {
            name: "Nina V.",
            service: "airbnb",
            city: "Denver",
            initials: "NV",
            meta: "Superhost · 22 reviews",
            date: "2 weeks ago",
            quote: "Same-day turnovers on a busy weekend and the photo report lands in my inbox every time. My guests mention how clean it is.",
        },
        {
            name: "Jake M.",
            service: "airbnb",
            city: "Littleton",
            initials: "JM",
            meta: "5 reviews",
            date: "1 month ago",
            source: "facebook",
            quote: "They restock coffee and toiletries from my closet and text me when anything runs low. I haven't visited the unit in months.",
        },
        {
            name: "Aisha R.",
            service: "airbnb",
            city: "Aurora",
            initials: "AR",
            meta: "Local Guide · 15 reviews",
            date: "2 months ago",
            quote: "Two rentals, one team, the same standard every time. Our cleanliness rating went to 5.0 in a month.",
        },
        {
            name: "Mark D.",
            service: "office",
            city: "Denver",
            initials: "MD",
            meta: "Office manager · 7 reviews",
            date: "3 weeks ago",
            quote: "They clean our 20-desk office three nights a week. We arrive to empty bins, clean kitchens and spotless restrooms.",
        },
        {
            name: "Sara P.",
            service: "office",
            city: "Lakewood",
            initials: "SP",
            meta: "11 reviews",
            date: "1 month ago",
            source: "facebook",
            quote: "Fixed monthly price after a quick walkthrough, and they sent our landlord their insurance certificate the same day.",
        },
        {
            name: "Dr. Leo F.",
            service: "office",
            city: "Centennial",
            initials: "LF",
            meta: "4 reviews",
            date: "2 months ago",
            quote: "Our waiting room and restrooms have never looked better. Patients notice, and so do we.",
        },
        {
            name: "Megan C.",
            service: "office",
            city: "Highlands Ranch",
            initials: "MC",
            meta: "Local Guide · 26 reviews",
            date: "3 months ago",
            quote: "Our salon is reset every evening — floors, mirrors and stations — ready for the first client at 8.",
        },
        {
            name: "Owen J.",
            service: "standard",
            city: "Lakewood",
            initials: "OJ",
            meta: "7 reviews",
            date: "1 month ago",
            quote: "Booked a one-time clean before friends stayed over. Kitchen and bathrooms sparkled and they were done in under three hours.",
        },
        {
            name: "Rachel T.",
            service: "recurring",
            city: "Littleton",
            initials: "RT",
            meta: "Local Guide · 20 reviews",
            date: "1 month ago",
            source: "facebook",
            quote: "Bi-weekly for eight months now. Same cleaner, same day, and skipping a week before our holiday was one text.",
        },
    ],
};

// How old a review is, in days, from its date text ("3 weeks ago"), so lists can show the newest first.
const DAYS = { day: 1, week: 7, month: 30, year: 365 };
const reviewAge = (date) => {
    const match = /(\d+)\s+(day|week|month|year)/.exec(date);
    return match ? Number(match[1]) * DAYS[match[2]] : 0;
};
export const newestFirst = (items) => [...items].sort((a, b) => reviewAge(a.date) - reviewAge(b.date));

// Reviews for a service page (`service`) or an area page (`city`); with no filter, all of them.
export const reviewsFor = ({ service, city } = {}) =>
    reviews.items.filter((item) => (!service || item.service === service) && (!city || item.city === city));
