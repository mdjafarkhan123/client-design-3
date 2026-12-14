/**
 * reviews-page.js
 * Copy for the Reviews page (/reviews/, src/pages/reviews.astro), in page order. The reviews come from
 * reviews.js, the service names on the filter chips from services.js; the Guarantee and Final CTA sections use
 * their shared copy (sections.js).
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const firstName = publicSite.owner.split(" ")[0];

export const reviewsPage = {
    seo: {
        title: `${brand} Reviews from ${publicSite.city} Homes | ${publicSite.name}`,
        description: `Read what ${publicSite.city} customers say about ${brand}: ${publicSite.rating.value} on Google from ${publicSite.rating.count} reviews, with owner replies. Filter by deep, move-out, recurring or office cleaning.`,
    },
    breadcrumb: "Reviews",

    hero: {
        eyebrow: `${brand} reviews`,
        title: `${brand} reviews`,
        line2: `from ${publicSite.city}`,
        accent: "homes like yours.",
        description: `Every review is from a customer we cleaned for, shown newest first. ${firstName} reads and replies to each one herself.`,
        proofLabel: "Our ratings and trust badges",
        // {score}, {count} and {platform} are filled in; links open the profile in a new tab.
        ratingLabel: "Rated {score} out of 5 from {count} {platform} reviews",
        // The platform name and its separator hide on phones, leaving "312 reviews".
        platformSeparator: " ·",
        reviewsCount: "{count} reviews",
        newTab: "(opens in a new tab)",
        // `icon` is the logo in public/sprite.svg. Keep only the badges the client really holds.
        badges: [
            { icon: "logo-google-guaranteed", name: "Google Guaranteed", status: "Backed by Google" },
            { icon: "logo-bbb", name: "Accredited Business", status: "BBB · A+ rating" },
            { icon: "logo-angi", name: "Super Service Award", status: "Angi · 2026" },
        ],
    },

    list: {
        eyebrow: "All reviews",
        title: "In their own words,",
        accent: "unedited",
        titleEnd: "and unfiltered.",
        description:
            "Pick a service to see reviews from people who booked the same clean. Names are shortened for privacy; nothing else is changed.",
        filtersLabel: "Show reviews for",
        all: "All reviews",
        sorted: "Sorted newest first",
        // How many show before "Show more", and how many each press adds.
        pageSize: 12,
        // Phones (below 768px) show fewer reviews per page.
        phonePageSize: 6,
        // {n} is how many more the button shows.
        more: "Show {n} more reviews",
        // {shown} and {total} are filled in; the profile links follow.
        showing: "Showing {shown} of {total}",
        readAll: "Read them all on",
        or: "or",
        // Announced after a filter or "Show more"; {shown}, {total} and {service} are filled in.
        status: "Showing {shown} of {total} {service} reviews",
    },

    leave: {
        eyebrow: "Cleaned with us?",
        title: `Tell ${publicSite.city}`,
        accent: "how we did.",
        description: `Your review helps neighbours choose a cleaner, and tells us what to fix. It takes a minute, and ${firstName} reads every one.`,
        google: "Review us on Google",
        facebook: "Facebook",
        facebookLabel: "Review us on Facebook",
    },
};
