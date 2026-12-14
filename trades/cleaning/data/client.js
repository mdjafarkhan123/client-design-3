/**
 * client.js (cleaning trade)
 * Client facts: the one file to change first when reskinning for a client or making a new trade.
 * Every page, the footer, the structured data and the sitemap read them through trades/<trade>/data/client.js, which
 * adds the derived values (years in business, call and text links) and the demo address.
 * Everything shown as Brightnest, Denver or (555) numbers is a placeholder.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

/* ============================ Public site settings ============================ */
// Opening hours: every page writes them from these parts (footer, header, contact, questions, thank-you).
const hours = {
    days: "Mon–Sat",
    daysLong: "Monday to Saturday",
    open: "7am",
    close: "7pm",
    // The days the office is shut, for "Closed Sundays and major holidays."
    closed: "Sundays",
    // schema.org openingHours format.
    schema: "Mo-Sa 07:00-19:00",
};
// The state's full name: the licence line, the legal terms and the questions.
const state = "Colorado";

export const facts = {
    // "First word" renders as the wordmark, the rest as its small subtitle.
    name: "Brightnest Cleaning Co.",
    owner: "Maria Alvarez",
    foundingYear: 2016,
    websiteUrl: "https://www.brightnestcleaning.com",
    // Colour theme from critical.css: "eco" (default), "fresh", "sunny" or "lawn".
    palette: "eco",
    city: "Denver",
    region: "CO",
    state,
    areaName: "Greater Denver",
    areas: ["Denver", "Aurora", "Lakewood", "Littleton", "Centennial", "Highlands Ranch"],
    address: {
        street: "123 Main St",
        locality: "Denver",
        region: "CO",
        postalCode: "80202",
        country: "US",
    },
    contact: {
        email: "hello@brightnestcleaning.com",
        phone: "(555) 014-2290",
        // Digits only, with country code, for tel: and sms: links.
        phoneHref: "+15550142290",
    },
    hours: {
        ...hours,
        // "Mon–Sat · 7am – 7pm" (footer, thank-you), "Mon–Sat, 7am to 7pm" (copy), "7am–7pm" (short lines),
        // "7–7" (the contact page's fact).
        label: `${hours.days} · ${hours.open} – ${hours.close}`,
        text: `${hours.days}, ${hours.open} to ${hours.close}`,
        range: `${hours.open}–${hours.close}`,
        span: `${hours.open.replace(/[ap]m$/, "")}–${hours.close.replace(/[ap]m$/, "")}`,
        short: `Call or text · ${hours.days}`,
    },
    rating: {
        value: 4.9,
        count: 312,
        source: "Google",
    },
    // The Facebook page's recommendation score and count (Reviews page and trust strip).
    facebookRating: {
        value: "5.0",
        count: 48,
    },
    // Where quote-form leads are sent (Jafar's CRM webhook). Connected later.
    leadWebhookUrl: "",
    // Placeholder profiles; replace or blank them per client (blank links are not rendered).
    social: {
        facebook: "https://www.facebook.com/brightnestcleaning",
        instagram: "https://www.instagram.com/brightnestcleaning",
        youtube: "https://www.youtube.com/@brightnestcleaning",
        google: "https://g.page/brightnestcleaning",
    },
    payments: ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"],
    license: `Licensed & insured in ${state}`,
    // Company numbers shown on the homepage and About page. `homesCleaned` shows as "2,400+".
    homesCleaned: 2400,
    cleaners: 40,
};
