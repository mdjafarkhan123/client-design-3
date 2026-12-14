/**
 * contact.js
 * Copy for the Contact page (/contact/, src/pages/contact.astro), in page order. The phone, email, address and
 * hours come from client.js, so they always match the footer and the structured data. The questions are the
 * ones marked "contact" in questions.js; the Final CTA uses its shared copy (sections.js).
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const { address, hours } = publicSite;

export const contactPage = {
    seo: {
        title: `Contact ${brand} | Call or Text | ${publicSite.city} House Cleaning`,
        description: `Call or text ${publicSite.contact.phone} or email ${publicSite.contact.email}. A real person in our ${publicSite.city} office replies in minutes, ${hours.days} ${hours.open} to ${hours.close}. Free quotes by text.`,
    },
    breadcrumb: "Contact",

    hero: {
        eyebrow: "Contact",
        title: `Contact ${brand}.`,
        line2: "We reply in",
        accent: "minutes.",
        description: `Call, text or email. A real person from our ${publicSite.city} office answers, ${hours.text}. No call centre, no robots.`,
        factsLabel: "How fast we answer",
        // "{rating}" shows the Google rating from client.js; `star` adds a star after the value.
        facts: [
            { value: "5 min", text: "Usual reply to a text" },
            { value: "{rating}", text: `Average ${publicSite.rating.source} rating`, star: true },
            { value: hours.span, text: `Open ${hours.daysLong}` },
            { value: "Same day", text: "Answer to every email" },
        ],
    },

    ways: {
        eyebrow: "Ways to reach us",
        title: "Call, text",
        accent: "or email.",
        description: "Same team on every line. Text is quickest for a price; call when the clean is this week.",
        // `kind` picks the link (tel, sms or mail) and the value shown (the phone number or the email).
        // `featured` is the dark card with its `tag`.
        items: [
            {
                kind: "tel",
                icon: "phone",
                label: "Call us",
                notes: [
                    { icon: "calendar-clock", text: hours.text },
                    { icon: "zap", text: "Best when the clean is this week" },
                ],
                cta: "Call now",
            },
            {
                kind: "sms",
                icon: "message-circle",
                label: "Text us",
                featured: true,
                tag: "Most people text",
                notes: [
                    { icon: "timer", text: "Usually answered in 5 minutes" },
                    { icon: "camera", text: "Send photos for a faster price" },
                ],
                cta: "Send a text",
            },
            {
                kind: "mail",
                icon: "mail",
                label: "Email us",
                notes: [
                    { icon: "inbox", text: "Answered the same working day" },
                    { icon: "file-text", text: "Good for offices and long questions" },
                ],
                cta: "Write an email",
            },
        ],
    },

    quote: {
        eyebrow: "Free quote",
        title: "Rather type it out?",
        accent: "Get your price here.",
        description: "The same form as every quote button on the site. Two short steps, then a real person texts your exact price.",
        nextTitle: "What happens next",
        steps: [
            { title: "You send the form", text: "About 60 seconds. Phone or email — one is enough." },
            { title: "We text your exact price", text: "Usually within 5 minutes during opening hours." },
            { title: "Pick a day that suits you", text: "No deposit. You pay after the clean, once you've seen it." },
        ],
    },

    where: {
        eyebrow: "Where we are",
        title: `Based in ${publicSite.city},`,
        accent: "out every day.",
        office: {
            label: "Office",
            value: `${address.street}, ${address.locality}, ${address.region} ${address.postalCode}`,
            note: "Office visits by appointment — our crews are out cleaning.",
        },
        hours: {
            label: "Hours",
            value: hours.text,
            note: `Closed ${hours.closed} and major holidays.`,
        },
        directions: "Directions on Google Maps",
        directionsLabel: "Directions on Google Maps to our office (opens in a new tab)",
        citiesTitle: "Cities we clean",
        allAreas: "See every area we serve",
        // The map's centre pill.
        mapCenter: `Our office · ${publicSite.city}`,
    },

    faq: {
        title: "Quick",
        accent: "answers first.",
    },
};
