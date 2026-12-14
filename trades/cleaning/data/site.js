/**
 * site.js
 * Site-wide copy: page metadata defaults, menus, header, footer, quote form and shared labels.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { areaCities, areaPath } from "./areas.js";
import { servicePath, services } from "./services.js";

/* ============================ Page metadata ============================ */
export const seo = {
    home: {
        title: `House Cleaning in ${publicSite.city}, ${publicSite.region} | ${publicSite.name}`,
        description:
            `Top-rated house cleaning across ${publicSite.areaName}. Insured, background-checked cleaners, a free re-clean guarantee and an exact price by text in minutes.`,
    },
    organizationDescription:
        `${publicSite.name} provides residential and office cleaning across ${publicSite.areaName}: standard, deep, move-in/move-out and recurring cleaning.`,
    priceRange: "$$",
    currency: "USD",
    catalogName: "House cleaning services",
    // Describes the default sharing image (the hero photo) on social cards.
    shareImageAlt: "A cleaner wiping down a bright, tidy kitchen counter",
};

/* ============================ Shared labels ============================ */
export const navigation = {
    skipLink: "Skip to content",
    // Read after the brand name on the logo link: "Brightnest Cleaning Co. — Home".
    homeLabel: "Home",
    openLabel: "Open menu",
    closeLabel: "Close menu",
    menuLabel: "Menu",
    mainLabel: "Main navigation",
    mobileLabel: "Mobile navigation",
    // Top items link to real pages. `menu` names the dropdown an item opens ("services" or "areas").
    // A page is marked current in the menu, and so is its parent for pages under it (/services/deep-cleaning/).
    items: [
        { label: "Services", href: "/services/", menu: "services" },
        { label: "Areas", href: "/areas/", menu: "areas" },
        { label: "Pricing", href: "/pricing/" },
        { label: "Our work", href: "/our-work/" },
        { label: "About", href: "/about/" },
        { label: "Blog", href: "/blog/" },
        { label: "Contact", href: "/contact/" },
    ],
    // Made from the service entries in services.js. `short` is the label on the phone menu's chips.
    services: {
        toggleLabel: "Show services",
        note: "Not sure which clean you need?",
        all: { label: "Compare all services", short: "All services", href: "/services/" },
        items: services.items.map((item) => ({
            label: item.menu,
            short: item.chip,
            href: servicePath(item),
            icon: item.icon,
            detail: `${item.price ? `From ${item.price}` : "Custom quote"} · ${item.menuNote}`,
        })),
    },
    // Made from publicSite.areas; the home city links to the homepage and carries the "Home base" tag.
    areas: {
        toggleLabel: "Show service areas",
        kicker: "Areas we clean",
        title: `${publicSite.areaName}, ${publicSite.region}`,
        homeTag: "Home base",
        note: "Check your ZIP code",
        all: { label: "All areas", short: "All areas", href: "/areas/" },
        items: areaCities.map((city) => ({
            label: city,
            short: city,
            href: areaPath(city),
            home: city === publicSite.city,
        })),
    },
};

/* ============================ Inner-page hero and breadcrumbs ============================ */
// Every inner page opens with a page hero (src/components/PageHero.astro). The page passes its own eyebrow,
// heading and description; these are the shared button and breadcrumb labels.
export const pageHero = {
    cta: "Get my free quote",
    // The photo hero shows the number; the plain hero a short "Call us" (the number on phones).
    call: `Call ${publicSite.contact.phone}`,
    callShort: "Call us",
    // Proof beside the rating on photo heroes; the homepage hero shows the same.
    proof: [
        { icon: "shield-check", label: "Insured & bonded" },
        { icon: "leaf", label: "Eco-friendly" },
    ],
};

export const breadcrumbs = {
    label: "Breadcrumb",
    home: "Home",
};

/* ============================ Announcement bar ============================ */
export const announcement = {
    label: "Special offer",
    text: "New clients save $40 on their first clean.",
    // Phones show this shorter line as the link instead.
    short: "Save $40 on your first clean",
    link: "Claim offer",
};

/* ============================ Header actions ============================ */
export const header = {
    phoneCaption: publicSite.hours.short,
    callLabel: `Call ${publicSite.contact.phone}`,
    cta: "Free quote",
};

/* ============================ Mobile menu ============================ */
export const mobileMenu = {
    cta: "Get my free quote",
    call: "Call",
    text: "Text us",
    hours: `Open ${publicSite.hours.days} · ${publicSite.hours.range}`,
};

/* ============================ Sticky phone bar ============================ */
export const stickyBar = {
    label: "Quick contact",
    call: "Call",
    text: "Text",
    cta: "Get my free quote",
};

/* ============================ Quote form ============================ */
// One form: step 1 sits in the hero; every [data-quote-open] button opens the same form
// in a dialog (a modal on desktop, a full-screen sheet on phones).
export const quoteForm = {
    offer: "$40 off your first clean",
    sheetTitle: "Free quote",
    sheetSub: "2 quick steps · about 60 seconds",
    closeLabel: "Close quote form",
    stepLabel: "Step {n} of 2",
    steps: [
        {
            name: "Your home",
            title: "Get your free quote",
            description: "Takes 60 seconds — we text your exact price.",
        },
        {
            name: "Your details",
            title: "Where should we send your price?",
            description: "Leave a phone or an email — one is enough. No spam, ever.",
        },
    ],
    fields: {
        service: {
            label: "Type of cleaning",
            // One option per service in services.js: `value` is its `service` (what the CRM receives; keep it
            // stable), `label` its `menu`, `short` its `formShort` or `chip` (the answers summary on step 2).
            options: services.items.map((item) => ({ value: item.service, label: item.menu, short: item.formShort ?? item.chip })),
        },
        bedrooms: {
            label: "Bedrooms",
            selected: "3",
            options: [
                { value: "1", label: "1 bedroom", short: "1 bed" },
                { value: "2", label: "2 bedrooms", short: "2 bed" },
                { value: "3", label: "3 bedrooms", short: "3 bed" },
                { value: "4", label: "4 bedrooms", short: "4 bed" },
                { value: "5", label: "5+ bedrooms", short: "5+ bed" },
            ],
        },
        bathrooms: {
            label: "Bathrooms",
            selected: "2",
            options: [
                { value: "1", label: "1 bathroom", short: "1 bath" },
                { value: "2", label: "2 bathrooms", short: "2 bath" },
                { value: "3", label: "3 bathrooms", short: "3 bath" },
                { value: "4", label: "4+ bathrooms", short: "4+ bath" },
            ],
        },
        zip: {
            label: "ZIP code",
            placeholder: `e.g. ${publicSite.address.postalCode}`,
            error: "Enter your 5-digit ZIP code.",
        },
        frequency: {
            label: "How often?",
            selected: "biweekly",
            options: [
                { value: "once", label: "One-time" },
                { value: "weekly", label: "Weekly" },
                { value: "biweekly", label: "Bi-weekly" },
                { value: "monthly", label: "Monthly" },
            ],
        },
        name: {
            label: "Full name",
            placeholder: "Jane Cooper",
            error: "Enter your name.",
        },
        phone: {
            label: "Phone",
            placeholder: "(555) 000-0000",
            error: "Enter a 10-digit phone number.",
        },
        email: {
            label: "Email",
            placeholder: "you@email.com",
            error: "Enter a valid email address.",
        },
        // Shown when both phone and email are empty: one of them is required.
        contactError: "Enter a phone number or an email so we can send your price.",
    },
    next: "Next: your details",
    back: "Back to your home details",
    edit: "Edit",
    editLabel: "Edit your home details",
    submit: "Get my free quote",
    sending: "Sending…",
    // Under the send button: "{text} {privacy} {and} {terms}." The two pages explain texts and STOP in full.
    consent: {
        text: "By submitting, you agree to receive calls and texts about your quote. Msg & data rates may apply. Reply STOP to opt out. We never share your details. See our",
        privacy: { label: "privacy policy", href: "/privacy/" },
        and: "and",
        terms: { label: "terms", href: "/terms/" },
    },
    sendError: `Sorry, that didn't go through. Please try again or call ${publicSite.contact.phone}.`,
    foot: [
        { icon: "lock", label: "No spam, no obligation" },
        { icon: "zap", label: "Reply in ~5 min" },
    ],
    // Where the visitor goes after the form sends (src/pages/thank-you.astro).
    thanks: "/thank-you/",
};

/* ============================ Chat bubble (placeholder) ============================ */
// A launcher that texts us until the client's real chat widget is connected (then replace the markup in Layout.astro).
export const chat = {
    label: "Text us",
    regionLabel: "Chat",
    accessible: "Chat with us — opens a text message",
    unread: "1",
};

/* ============================ Article card (src/components/PostCard.astro) ============================ */
export const postCard = {
    readLabel: "Read article",
    // {title} is filled in so every link says which article it opens.
    readAccessible: "Read article: {title}",
    authorRole: "Founder & owner",
};

/* ============================ Shared rating text ============================ */
export const rating = {
    // Screen-reader sentence; {score} and {count} are filled in.
    accessible: "Rated {score} out of 5 from {count} Google reviews",
    reviews: `${publicSite.rating.count} reviews`,
    fromGoogle: `from ${publicSite.rating.count} Google reviews`,
};

/* ============================ Footer ============================ */
export const footer = {
    intro: {
        title: `Trusted house cleaning across ${publicSite.areaName} since ${publicSite.foundingYear}. Licensed, bonded, insured and background-checked.`,
    },
    socialLabel: "Follow us",
    social: [
        { key: "facebook", label: "Facebook", icon: "facebook" },
        { key: "instagram", label: "Instagram", icon: "instagram" },
        { key: "youtube", label: "YouTube", icon: "youtube" },
        { key: "google", label: "Google reviews", icon: "logo-google" },
    ],
    callCard: {
        caption: `Call or text · ${publicSite.hours.label}`,
    },
    // Each column's `all` link closes it in bold with an arrow.
    columns: [
        {
            title: "Services",
            items: navigation.services.items.map(({ label, href }) => ({ label, href })),
            all: { label: "All services", href: "/services/" },
        },
        {
            title: "Company",
            items: [
                { label: "About us", href: "/about/" },
                { label: "Reviews", href: "/reviews/" },
                { label: "Our work", href: "/our-work/" },
                { label: "Pricing", href: "/pricing/" },
                { label: "Careers", href: "/careers/" },
                { label: "Blog", href: "/blog/" },
                { label: "Contact", href: "/contact/" },
            ],
        },
        {
            title: "Service areas",
            items: navigation.areas.items.map(({ label, href }) => ({ label, href })),
            all: { label: "All areas", href: "/areas/" },
        },
    ],
    contactTitle: "Contact",
    paymentsLabel: "We accept",
    resources: {
        items: [
            { label: "Privacy policy", href: "/privacy/" },
            { label: "Terms of service", href: "/terms/" },
        ],
    },
    contact: {
        location: `${publicSite.address.street}, ${publicSite.address.locality}, ${publicSite.address.region} ${publicSite.address.postalCode}`,
    },
};
