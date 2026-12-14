/**
 * blog.js
 * Copy for the blog list (/blog/, src/pages/blog/[...page].astro), in page order (blog.md § Blog list).
 * The articles themselves are Markdown files in trades/<trade>/blog/; the one marked `featured: true` (or else
 * the newest) fills the hero, the rest follow newest first.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const { city } = publicSite;

export const blogPage = {
    seo: {
        title: `Cleaning Tips & Guides for ${city} Homes | ${brand}`,
        description: `Honest cleaning prices, checklists and how-tos from the ${brand} crew, written for the questions ${city} homeowners ask us most.`,
        // Pages 2 and on; {n} is the page number.
        pageTitle: `Cleaning Tips & Guides, page {n} | ${brand}`,
    },
    breadcrumb: "Blog",
    // Pages 2 and on add a crumb; {n} is the page number.
    pageCrumb: "Page {n}",

    hero: {
        eyebrow: `Cleaning tips · ${city}`,
        title: "Cleaning tips and guides",
        line2: "from",
        accent: "real cleaners.",
        description: `Honest prices, checklists and how-tos from our crew, written for the questions ${city} homeowners ask us most.`,
        // The badge on the featured article's photo.
        featuredBadge: "Most read",
    },

    list: {
        eyebrow: "All articles",
        title: "Every guide,",
        accent: "newest first.",
        description: "Written by our own team, checked against real jobs. If a guide leaves a question open, text us and we'll answer it.",
        // Articles per page before numbered pages (/blog/2/) start.
        pageSize: 12,
        pagesLabel: "Blog pages",
        previous: "Newer articles",
        next: "Older articles",
        // {n} is the page number.
        pageLabel: "Page {n}",
        empty: "More guides are on their way. Until then, text us your question and we'll answer it.",
    },
};

// Copy for every article page (/blog/<slug>/, src/pages/blog/[slug].astro), in page order (blog.md § Article page).
// The article's own words, photo and dates come from its Markdown file.
const firstName = publicSite.owner.split(" ")[0];

export const articlePage = {
    seo: {
        // {title} is the article's title; the brand is dropped when the whole title runs past 60 characters.
        title: `{title} | ${brand}`,
    },
    breadcrumbParent: { label: "Blog", href: "/blog/" },

    hero: {
        // Between the category and the read time in the eyebrow.
        separator: " · ",
        // The owner's line under their name; other authors show their name only.
        ownerRole: `Founder · cleaned 300 ${city} homes herself`,
        published: "Published",
        updated: "Updated",
    },

    contents: {
        title: "In this article",
        label: "Article contents",
        // Phones fold the list under this line; {n} is the number of sections.
        jump: "Jump to a section ({n})",
    },

    // The light card under the contents in the sticky rail.
    railCard: {
        title: "Want your exact price?",
        text: "We text it, usually in 5 minutes.",
        cta: "Get my free quote",
        // {phone} is the client's phone number.
        call: "or call {phone}",
    },

    // The dark box placed before the middle heading of every article.
    inlineCta: {
        eyebrow: "Skip the guesswork",
        title: "Get your exact price by text",
        text: "Usually within 5 minutes during business hours.",
        cta: "Get my free quote",
    },

    // Wide tables scroll sideways on phones; screen readers announce the scroll area with this name.
    tableLabel: "Table, scroll sideways to see every column",

    // The two links after the text: the newest other article, then the article's service page.
    nextReads: {
        article: "Before you book, read",
        service: "Ready to book? See our",
        // Follows the service's menu name: "standard cleaning service".
        serviceSuffix: "service",
    },

    authorBox: {
        eyebrow: "Written by",
        role: "Founder & owner",
        bio: `${firstName} started ${brand} with one van in ${publicSite.foundingYear} and still meets every new cleaner before their first home.`,
        link: { label: "More about us", href: "/about/" },
    },

    related: {
        title: "Keep",
        accent: "reading.",
        all: { label: "All articles", href: "/blog/" },
        // Articles shown under the text.
        count: 3,
        // Phones swipe the articles; the dots under them.
        dotsLabel: "Choose an article",
        dotLabel: "Show article {n}",
    },
};
