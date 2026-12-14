/**
 * services-overview.js
 * Copy for the services overview page (/services/, src/pages/services/index.astro). The service cards, prices,
 * plans and add-ons come from services.js; the questions from questions.js (marked "services").
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { lowestPrice } from "./services.js";

export const servicesOverview = {
    seo: {
        title: `Cleaning Services in ${publicSite.city}, ${publicSite.region} | ${publicSite.name}`,
        description: `House, deep, move-out, recurring, Airbnb and office cleaning across ${publicSite.areaName}. Insured local cleaners, prices from ${lowestPrice} and an exact price by text.`,
    },
    breadcrumb: "Services",

    hero: {
        eyebrow: "Our services",
        title: "Cleaning services in",
        accent: `${publicSite.city}, ${publicSite.region}`,
        description:
            "Six ways to a cleaner home or office, all done by the same vetted, insured local team. Pick a service and we'll text you the exact price.",
        factsLabel: "At a glance",
        // {count}, {rating} and {lowest} are filled in from the data.
        facts: [
            { value: "{count}", text: "Cleaning services" },
            { value: "{rating}", text: "Average Google rating", star: true },
            { value: "{lowest}", text: "Lowest price per visit" },
            { value: "24 h", text: "Free re-clean guarantee" },
        ],
    },

    grid: {
        eyebrow: "Choose a service",
        // {count} becomes a word: "Six services, one trusted local team".
        title: "{count} services, one",
        accent: "trusted",
        titleEnd: "local team",
        description:
            "Starting prices for a small home. Open a service to see what's included, who it suits and the full price list.",
        // Phones show the shorter description, and the link as a full-width button under the list.
        descriptionShort: "Starting prices for a small home. Tap a service for what's included and the full price list.",
        link: { label: "Which clean do I need?", short: "Not sure? Compare the main cleans", href: "#compare" },
        countWords: ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"],
    },

    compare: {
        eyebrow: "Which clean do I need?",
        title: "Standard, deep",
        accent: "or move-out?",
        description:
            "A standard clean keeps a cared-for home fresh. Book a deep clean when it's been a while, and a move-out clean for an empty home and your deposit.",
        // Phones show the shorter description.
        descriptionShort:
            "Standard keeps a cared-for home fresh. Deep is for when it's been a while. Move-out is for an empty home and your deposit.",
        cta: "Get my free quote",
        note: "Not sure? Text us a photo and we'll tell you.",
        tableLabel: "What standard, deep and move-out cleans include",
        corner: "What's done",
        // The services compared, by their `service` value, with the column label. Phones show one clean at a
        // time as a card: `card` is its name there, `link` the button to its page.
        columns: [
            { service: "standard", label: "Standard", card: "Standard clean", link: "See standard cleaning" },
            { service: "deep", label: "Deep", card: "Deep clean", link: "See deep cleaning", featured: true },
            { service: "move", label: "Move-out", card: "Move-out clean", link: "See move-out cleaning" },
        ],
        switcherLabel: "Show a clean",
        // `true` is included, `false` is not, any text is shown as it is ("Add-on").
        rows: [
            { label: "Kitchen, bathrooms, dusting, floors", values: [true, true, true] },
            { label: "Baseboards, doors & light switches", values: [false, true, true] },
            { label: "Inside the oven & fridge", values: ["Add-on", true, true] },
            { label: "Grout, tile & limescale scrub", values: [false, true, true] },
            { label: "Inside cabinets & drawers", values: ["Add-on", "Add-on", true] },
            { label: "Inside closets & empty rooms", values: [false, false, true] },
        ],
        // Phones: "{time} for a 3-bed home" under the card's name.
        time: { label: "Typical time, 3-bed home", short: "{time} for a 3-bed home", values: ["2–3 hrs", "4–5 hrs", "5–6 hrs"] },
        priceLabel: "Starting at",
        from: "from",
        details: "See details",
        // Read by screen readers: "See details: Deep cleaning".
        detailsLabel: "See details: {name}",
        yes: "Included",
        no: "Not included",
    },

    extras: {
        eyebrow: "Extras & savings",
        title: "Add what you need.",
        accent: "Save when you repeat.",
        description:
            "Add-ons are priced per visit and work with any clean. Regular visits cost less each time — prices shown for a 3-bed, 2-bath home.",
        // Phones lead with the saving: "Save when you repeat / add what you need".
        titleShort: "Save when you repeat",
        accentShort: "add what you need",
        descriptionShort: "Regular visits cost less each time. Prices shown for a 3-bed, 2-bath home.",
        // Phones: the last add-on tile links to the full price list.
        more: { title: "Full price list", label: "Pricing", href: "/pricing/" },
        payment: "No deposit. Pay after the clean by card, Apple Pay or Google Pay.",
    },

    faq: {
        title: "Booking a clean",
        accent: "questions, answered.",
    },
};
