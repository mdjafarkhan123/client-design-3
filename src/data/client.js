/**
 * client.js
 * The current trade's client facts (src/trade/data/client.js, the one file to change first when reskinning)
 * with the values every page derives from them. Pages, components and data files import from here.
 * src/trade points at trades/<trade>/; astro.config.mjs sets it from TRADE (default "cleaning").
 */

import { facts } from "../trade/data/client.js";

export const publicSite = {
    ...facts,
    // Demo builds (scripts/build-demos.js) are served from the demo host, not the client's domain.
    websiteUrl: process.env.DEMO_URL || facts.websiteUrl,
};

// Whole years since the founding year ("10 yrs"); the homepage, About page and copy read it.
export const yearsInBusiness = new Date().getFullYear() - publicSite.foundingYear;
// "2,400+": the homes-cleaned number as the pages show it.
export const homesCleaned = `${publicSite.homesCleaned.toLocaleString("en-US")}+`;

// Derived links used by every call, text and quote button.
export const contactLinks = {
    tel: `tel:${publicSite.contact.phoneHref}`,
    sms: `sms:${publicSite.contact.phoneHref}`,
    mail: `mailto:${publicSite.contact.email}`,
    // Quote buttons open the quote form with scripts; without them they go to the contact page's form.
    quote: "/contact/#quote",
    // Google Maps directions to the office address.
    directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        [publicSite.address.street, publicSite.address.locality, publicSite.address.region, publicSite.address.postalCode].join(", "),
    )}`,
};
