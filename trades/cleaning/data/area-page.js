/**
 * area-page.js
 * Copy shared by every area page (src/pages/areas/[slug].astro). Each city's own copy is in its entry's `page`
 * in areas.js. Words in braces are filled in per page: {city} (the area city), {region}, {home} (the home city),
 * {area} and {brand} from client.js, {drive} from the city entry (or its crew base), {count} in counts.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

export const areaPage = {
    seo: {
        // Over 60 characters, the brand is shortened to its first word.
        title: "House Cleaning in {city}, {region} | {brand}",
    },
    breadcrumbParent: { label: "Areas", href: "/areas/" },

    hero: {
        eyebrow: "{city}, {region} · Crew {drive} away",
        title: "House cleaning in",
        accent: "{city}, {region}",
        // Background photo: the city's photo in trades/<trade>/images/areas/.
        photoAlt: "A sunny residential street of family homes in {city}, {region}",
    },

    // The side card beside the hero heading: coverage, not price (Jafar, 2026-11-19).
    card: {
        kicker: "Serving all of {city}",
        title: "Do we clean",
        accent: "your street?",
        description: "Enter your ZIP. We'll confirm in seconds and start your quote.",
        // The card's heading names the field, so the ZIP check's own label is read by screen readers only.
        zip: { label: "Your ZIP code", field: "Your ZIP code" },
        week: "{count} {city} homes this week",
        // {list} is the first two neighbourhoods.
        where: "{list} & more",
        facts: [
            { icon: "navigation", label: "{drive} away" },
            { icon: "calendar-check", label: "Same week" },
            { icon: "shield-check", label: "Free re-clean" },
        ],
    },

    intro: {
        eyebrow: "Cleaning in {city}",
        title: "Local to every",
        accent: "corner of {city}",
        neighbourhoods: "Neighbourhoods we serve",
        zips: "ZIP codes",
        mapLabel: "Map of the {city} neighbourhoods we clean",
    },

    services: {
        eyebrow: "Services in {city}",
        title: "Everything we clean",
        accent: "in {city}",
        description: "The same services and prices as in {home}, with no travel fee. Open one to see what's included and who it suits.",
        link: { label: "See all services", href: "/services/" },
        // Each card's heading link names the city ("Deep Cleaning in Aurora").
        cardLink: "{name} in {city}",
    },

    // No count: a city's share of the company's reviews is not known, and a guessed one can exceed the total.
    reviews: {
        title: "Loved by",
        accent: "{city}",
        titleEnd: "homes",
    },

    faq: {
        title: "{city} cleaning",
        accent: "questions, answered.",
    },

    nearby: {
        eyebrow: "Nearby areas",
        title: "Also cleaning",
        accent: "near {city}",
        link: "House cleaning in {city}",
        // The home city links to the homepage.
        homeNote: "Our home city",
        drive: "{drive} away",
        all: "All areas we clean",
        allNote: "{count} cities across {area}",
        listLabel: "Areas near {city}",
    },

    finalCta: {
        title: "Ready for a cleaner home in {city}?",
    },
};
