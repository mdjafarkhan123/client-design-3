/**
 * areas-overview.js
 * Copy for the areas overview page (/areas/, src/pages/areas/index.astro). Crew bases, city entries, the map and
 * the ZIP list come from areas.js; the questions from questions.js (marked "areas").
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { crewBases } from "./areas.js";
import { countWord } from "../../../src/data/format.js";

const bases = crewBases.length;

export const areasOverview = {
    seo: {
        title: `House Cleaning Areas Near ${publicSite.city} | ${publicSite.name}`,
        description: `Cleaners in ${publicSite.areas.join(", ")} and nearby. ${countWord(bases)} local crew ${bases === 1 ? "base" : "bases"}, one price list and no travel fee. Check your ZIP.`,
    },
    breadcrumb: "Areas",

    hero: {
        eyebrow: "Service areas",
        title: "House cleaning across",
        accent: publicSite.areaName,
        // {cities} and {bases} are filled in from areas.js.
        description:
            "{cities} cities, {bases} local crew bases, one price list. Type your ZIP and we'll tell you in seconds if we come to your street.",
        zip: { label: "Your ZIP code", field: "Your ZIP code", button: "Check my ZIP" },
        ask: "Rather ask a person?",
        askLink: `Call or text ${publicSite.contact.phone}`,
        factsLabel: "Our service area at a glance",
        // {cities} and {bases} are filled in from areas.js.
        facts: [
            { value: "{cities}", text: "Cities we clean every week" },
            { value: "{bases}", text: "Local crew bases" },
            { value: "15 min", text: "Average drive to your door" },
            { value: "$0", text: "Travel fee, in any city" },
        ],
    },

    bases: {
        eyebrow: "Where our crews start",
        // {bases} becomes a word: "Three crew bases,".
        title: "{bases} crew bases,",
        accent: "never far away",
        description:
            "Each crew starts its day close to the homes it cleans. Less time driving means more time cleaning, and visits that start on time.",
        listLabel: "Our crew bases",
        covers: "Covers",
        drive: "avg. drive",
    },

    cities: {
        eyebrow: "Every city we clean",
        title: "Find your city,",
        accent: "meet",
        titleEnd: "your local crew",
        description:
            "Same prices in every city and no travel fee. Open your city to see its neighbourhoods, ZIP codes and reviews from your neighbours.",
        zipLink: { label: "Check my ZIP instead", href: "#hero-zip-input" },
        // {list} and {more} are filled in from the city entry.
        neighbourhoods: "{list} and {more} more neighbourhoods.",
        drive: "Crew drive",
        // Phones show a short line under each city name instead of the description.
        homeMeta: "Our home city",
        countMeta: "{count} neighbourhoods",
        cta: "See the area",
        // Read by screen readers: "See the area: Aurora".
        ctaLabel: "See the area: {city}",
        alsoTitle: "We also clean in",
        notListed: {
            title: "Town not listed?",
            description: "We add streets as crews grow. Text us your address and we'll check today.",
            link: `Text ${publicSite.contact.phone}`,
        },
        // Alt text for each city photo; {city} is filled in.
        photoAlt: "A quiet tree-lined street of family homes in {city}",
    },

    faq: {
        title: "Service area",
        accent: "questions, answered.",
    },

    countWords: ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"],
};
