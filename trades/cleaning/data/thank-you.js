/**
 * thank-you.js
 * Copy for the Thank-you page (/thank-you/, src/pages/thank-you.astro), in page order. The quote form sends
 * the visitor here after a lead is sent (getting-in-touch.md § Thank-you page). The page is not in Google.
 *
 * thankyou.js fills in what the visitor typed, kept in the browser for this visit only (never in the address,
 * which ad and analytics tools record). Opened directly, the page shows the general text.
 *   {name}  first name      {last4}  the phone number's last four digits
 *   {email} email address   {time}   when the request was sent, e.g. "2:14 pm"
 * Each `text` line is used when the visitor gave a phone number, `email` when they gave only an email.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { contactLinks, publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const replyTime = "5 minutes";
const outOfHours = `Sent outside our hours (${publicSite.hours.label})? You'll hear from us first thing the next morning we're open.`;

export const thankYouPage = {
    seo: {
        title: `Thank you — your quote is on its way | ${brand}`,
        description: `Your quote request reached ${publicSite.name}. We'll send your exact price in about ${replyTime}.`,
    },

    hero: {
        eyebrow: "Quote request received",
        title: "Thank you, {name}!",
        titleFallback: "Thank you!",
        line2: "Your price is",
        accent: "on its way.",
        body: {
            general: `We'll send your exact price by text or email, usually within ${replyTime}. ${outOfHours}`,
            text: `We'll text your exact price to the number ending in {last4}, usually within ${replyTime}. ${outOfHours}`,
            email: `We'll email your exact price to {email}, usually within ${replyTime}. ${outOfHours}`,
        },
    },

    next: {
        title: "What happens next",
        // The pill beside the title; the reply time shows only after a real request.
        live: "Step 2 of 4",
        liveTime: ` · usually ${replyTime}`,
        // Step 2 is the live one: the visitor is waiting for it.
        current: 2,
        steps: [
            {
                title: "Request received",
                description: "Your details are with us",
                // Shown instead of `description` after a real request.
                descriptionSent: "Today at {time}",
            },
            {
                title: "We text your exact price",
                titleEmail: "We email your exact price",
                description: "From a real person, not a bot",
            },
            {
                title: "Pick a day that suits you",
                description: "Just reply to our text",
                descriptionEmail: "Just reply to our email",
            },
            {
                title: "We clean, you pay after",
                description: "Free re-clean if anything's missed",
            },
        ],
        owner: {
            quote: "I read every request myself. Expect a text, never a sales call.",
            quoteEmail: "I read every request myself. Expect an email, never a sales call.",
            name: `${publicSite.owner} · Founder`,
        },
        urgent: {
            title: "Need a clean today?",
            description: "Same-day slots go by phone.",
            call: `Call ${publicSite.contact.phone}`,
            link: contactLinks.tel,
        },
    },

    wait: {
        eyebrow: "While you wait",
        title: "Get ready for your",
        accent: "first clean.",
        description: "Three quick reads that answer what most first-time clients ask us.",
        // Article file names in trades/<trade>/blog, in card order.
        posts: ["first-clean-prep", "deep-clean-vs-standard-clean", "do-i-need-to-be-home"],
        proofLabel: "Our ratings",
        // {score} and {count} are filled in from client.js.
        google: "{count} Google reviews",
        googleAccessible: "Rated {score} out of 5 from {count} Google reviews",
        facebook: "{count} Facebook reviews",
        facebookAccessible: "Rated {score} out of 5 from {count} Facebook reviews",
        // {total} is the two counts added up, rounded down to the hundred.
        all: { label: "Read all {total}+ reviews", href: "/reviews/" },
    },
};
