/**
 * pricing.js
 * Copy for the pricing page (/pricing/, src/pages/pricing.astro), in page order. The table's prices come from
 * each service's own price list in services.js, so a price changed there changes here too; the plans and add-ons
 * also come from services.js, and the questions from questions.js (marked "pricing").
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { services } from "./services.js";

// A service's "from" price, so the description follows services.js.
const from = (service) => services.items.find((item) => item.service === service)?.price;

export const pricingPage = {
    seo: {
        title: `House Cleaning Prices in ${publicSite.city}, ${publicSite.region} | ${publicSite.name}`,
        description: `Upfront house cleaning prices in ${publicSite.city} by home size: standard from ${from("standard")}, deep from ${from("deep")}, move-out from ${from("move")}. No deposit, pay after the clean, 25% off weekly visits.`,
    },
    breadcrumb: "Pricing",

    hero: {
        eyebrow: "Prices",
        title: "House cleaning prices",
        line2: `in ${publicSite.city},`,
        accent: "upfront.",
        description: "Starting prices by home size. Your exact price comes by text in about five minutes — before you book, never after.",
        factsLabel: "Prices at a glance",
        // {rating} is filled in from client.js; `star` adds a star after the value.
        facts: [
            { value: "$0", text: "Deposit — pay after the clean" },
            { value: "{rating}", text: "Average Google rating", star: true },
            { value: "25%", text: "Off every weekly visit" },
            { value: "24 h", text: "Free re-clean if anything's missed" },
        ],
    },

    sizes: {
        eyebrow: "Starting prices",
        title: "What your home",
        accent: "costs",
        titleEnd: "to clean",
        description:
            "Find your home size, then the clean you need. These are starting prices; your text quote may be lower or a little higher once we know the details.",
        tableLabel: "Starting prices by home size and type of clean",
        home: "Your home",
        // One column per service; `service` matches a service in services.js, whose price list fills the column.
        columns: [
            { service: "standard", name: "Standard clean", note: "The regular refresh" },
            { service: "deep", name: "Deep clean", note: "Build-up, top to bottom" },
            { service: "move", name: "Move in / out", note: "Empty home, deposit-ready" },
        ],
        from: "from",
        popular: "Most booked",
        // Sizes without a price (the largest homes) read this across every column.
        custom: "Custom quote by text — send us a few photos",
        note: "Standard cleans on a bi-weekly or weekly plan cost 20–25% less per visit.",
        link: { label: "See the plans", href: "#plans" },
        // Phones: home-size buttons over one card listing that size's prices.
        pickLabel: "Pick your home size",
        cta: "Get my exact price",
    },

    factors: {
        eyebrow: "Your quote",
        title: "What changes",
        accent: "your price",
        description: "Never the hour count. We price the job, so a slow day never costs you more.",
        items: [
            { icon: "ruler", title: "Size of your home", text: "Bedrooms, bathrooms and square feet set the starting price." },
            { icon: "sparkles", title: "How long since the last clean", text: "Heavy build-up takes longer. Recurring visits keep it low." },
            { icon: "paw-print", title: "Pets", text: "Shedding means extra vacuuming. Tell us and it's in the quote." },
            { icon: "plus", title: "Add-ons you pick", text: "Inside the oven, fridge or cabinets, priced per item." },
            { icon: "calendar-sync", title: "How often we come", text: "Bi-weekly saves 20%, weekly 25% — on every visit." },
        ],
    },

    plans: {
        eyebrow: "Extras & savings",
        title: "Add what you need.",
        accent: "Save when you repeat.",
        description:
            "Add-ons are priced per visit and work with any clean. Regular visits cost less each time — prices shown for a 3-bed, 2-bath home.",
    },

    paying: {
        eyebrow: "Paying & cancelling",
        title: "Pay after.",
        accent: "Never before.",
        cardsLabel: "We accept",
        cards: ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"],
        terms: [
            { icon: "wallet", title: "No deposit", text: "We never take a card number before the clean. Nothing to pay to book." },
            { icon: "credit-card", title: "Pay after the clean", text: "You pay once it's done and you've seen it — by card, Apple Pay or Google Pay." },
            { icon: "calendar-clock", title: "Reschedule free", text: "Move or cancel any visit up to 24 hours before. Later than that, a $40 fee covers your cleaner's time." },
            { icon: "pause", title: "No contracts", text: "Pause, skip or stop a plan anytime with a text. No notice period." },
        ],
    },

    faq: {
        title: "Pricing",
        accent: "questions, answered.",
    },
};
