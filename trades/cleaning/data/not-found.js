/**
 * not-found.js
 * Copy for the not-found page (src/pages/404.astro), shown for any wrong address with a 404 status and kept
 * out of Google (getting-in-touch.md § Not-found page).
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];

export const notFoundPage = {
    seo: {
        title: `Page not found | ${brand}`,
        description: `This page has moved or no longer exists. Get your free cleaning quote, or find our services, areas and prices.`,
    },

    numerals: "404",
    eyebrow: "Error 404 · Page not found",
    title: "This page got",
    accent: "cleaned away.",
    text: "The link may be old, or the page has moved. Nothing else is missing — your quote is still about five minutes away.",
    cta: "Get my free quote",
    call: `Call ${publicSite.contact.phone}`,

    links: {
        label: "Or pick up where you meant to go",
        items: [
            { icon: "house", label: "Home", href: "/" },
            { icon: "sparkles", label: "Cleaning services", href: "/services/" },
            { icon: "map-pin", label: "Areas we serve", href: "/areas/" },
            { icon: "tag", label: "Prices", href: "/pricing/" },
            { icon: "phone", label: "Contact", href: "/contact/" },
        ],
    },
};
