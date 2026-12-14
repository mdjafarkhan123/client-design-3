/**
 * legal-page.js
 * Copy shared by the privacy policy and terms of service (src/pages/[legal].astro). Each page's own text is
 * its entry in legal.js.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { articlePage } from "./blog.js";

const brand = publicSite.name.split(" ")[0];

export const legalPage = {
    seo: {
        // {name} is the page's name from legal.js.
        title: `{name} | ${brand}`,
    },

    hero: {
        eyebrow: "Legal",
        separator: " · ",
        // {minutes} is counted from the page's words.
        readTime: "{minutes} min read",
        updated: "Last updated",
        effective: "Applies from",
    },

    contents: {
        title: "On this page",
        label: "Page contents",
        // Phones fold the list under this line; {n} is the number of sections.
        jump: "Jump to a section ({n})",
    },

    // The light card under the contents: the same as the article's.
    railCard: articlePage.railCard,

    // The contact card at the end of the text.
    contact: {
        email: "Email",
        phone: "Call or text",
        mail: "Mail",
    },
};
