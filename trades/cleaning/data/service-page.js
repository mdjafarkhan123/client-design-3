/**
 * service-page.js
 * Copy shared by every service page (src/pages/services/[slug].astro). Each service's own copy is in its
 * entry's `page` in services.js. Words in braces are filled in per page: {heading}, {label} and {noun} from the
 * entry, {city}, {region}, {area} and {brand} from client.js, {n} and {tag} in counts.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { baseCities } from "./areas.js";
import { listWords } from "../../../src/data/format.js";

export const servicePage = {
    seo: {
        // Over 60 characters, the brand is shortened to its first word.
        title: "{heading} in {city}, {region} | {brand}",
    },
    breadcrumbParent: { label: "Services", href: "/services/" },

    hero: {
        eyebrow: "{label} · {area}",
        title: "{heading} in",
        accent: "{city}, {region}",
    },

    // The price card beside the hero heading.
    card: {
        label: "Price and what's included",
        from: "Starting at",
        unit: "per visit",
        caption: "Your exact price comes by text in minutes — no walkthrough needed.",
        // Phones show this tag beside the price instead of the caption.
        tag: "Exact price by text",
        // Services without a fixed price (office).
        custom: "Custom quote",
        customAmount: "Free",
        customUnit: "walkthrough",
        customCaption: "We visit, scope the job and send a fixed price within 24 hours.",
        customTag: "Fixed price in 24 h",
    },

    included: {
        eyebrow: "What's included",
        title: "Every room,",
        accent: "top to bottom",
        standard: "In every clean",
        legendLabel: "Key",
        // Phones: one room at a time, picked from these tabs.
        roomsLabel: "Pick a room",
        // On rooms with extras: "+4 deep".
        tag: "+{n} {tag}",
        // The card on the photo: services with extras count them, the rest count every task.
        extra: { value: "+{n}", title: "Extra tasks", sub: "on top of a standard clean, room by room" },
        all: { value: "{n}", title: "Tasks every visit", sub: "room by room, on the same checklist" },
        // Screen readers hear this before each extra task.
        extraPrefix: "Extra:",
        rooms: {
            kitchen: { name: "Kitchen", icon: "cooking-pot" },
            bathrooms: { name: "Bathrooms", icon: "bath" },
            living: { name: "Bedrooms & living", icon: "sofa" },
            home: { name: "Whole home", icon: "house" },
        },
    },

    suits: {
        eyebrow: "Who it's for",
        title: "When to book",
        accent: "a {noun}",
    },

    price: {
        eyebrow: "{label} prices",
        title: "What a {noun}",
        accent: "really costs",
        customTitle: "How {noun}",
        customAccent: "pricing works",
        home: "Your home",
        popular: "Most booked",
        custom: "Custom",
        factorsTitle: "What moves the price",
        factors: [
            { icon: "ruler", label: "Home size" },
            { icon: "layers", label: "Build-up & condition" },
            { icon: "paw-print", label: "Pets & shedding" },
            { icon: "circle-plus", label: "Add-ons you pick" },
        ],
        cta: "Get my exact price",
        customCta: "Request a custom quote",
        all: { label: "See all prices", href: "/pricing/" },
        addonsTitle: "Popular add-ons",
        tableLabel: "{label} prices by home size",
        timeLabel: "Typical time",
        priceLabel: "Price",
        // Phones: a size picker shows one home's price card at a time.
        pickLabel: "Pick your home size",
        from: "from",
    },

    results: {
        eyebrow: "{noun} results",
        title: "The",
        accent: "difference",
        titleEnd: "{noun} makes",
        // The button under the photos; it pre-selects this service in the quote form.
        cta: "Book a {noun}",
        // The Our work page, showing this service's jobs.
        link: { label: "All {noun} jobs", href: "/our-work/?service={service}" },
    },

    reviews: {
        title: "Trusted for",
        // `accent` and `titleEnd` are the entry's reviews.count and reviews.plural.
    },

    faq: {
        title: "{label}",
        accent: "questions, answered.",
    },

    areas: {
        eyebrow: "Where we clean",
        title: "{label} across",
        accent: publicSite.areaName,
        description: `Local crews in ${listWords(baseCities)}, so your cleaners arrive on time — wherever you are in the metro.`,
        link: "{label} in {city}",
        // The home city's card links to the homepage.
        home: "{city}, our home city",
        homeNote: "Every neighbourhood",
        listLabel: "{label} by city",
    },

    related: {
        title: "Need something",
        accent: "different?",
        // Phones show `short`.
        all: { label: "All cleaning services", short: "All services", href: "/services/" },
    },

    finalCta: {
        title: "Ready for a real {noun}?",
    },
};
