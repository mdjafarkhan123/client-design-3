/**
 * about.js
 * Copy for the About page (/about/, src/pages/about.astro), in page order. The Reviews and Final CTA sections
 * use their shared copy (sections.js, reviews.js). Team photos are picked by each member's `image` name from
 * trades/<trade>/images/about/team/.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { homesCleaned, publicSite, yearsInBusiness } from "../../../src/data/client.js";
import { baseCities } from "./areas.js";
import { countWord, listWords } from "../../../src/data/format.js";

const brand = publicSite.name.split(" ")[0];
const firstName = publicSite.owner.split(" ")[0];
const { cleaners } = publicSite;

export const about = {
    seo: {
        title: `About ${publicSite.name} | ${publicSite.city} Cleaners`,
        description: `Meet ${publicSite.owner} and the ${cleaners} vetted, insured cleaners behind ${brand}. Locally owned in ${publicSite.city} since ${publicSite.foundingYear}, with the same cleaner every visit.`,
    },
    breadcrumb: "About us",

    hero: {
        eyebrow: `About ${brand}`,
        title: `About ${brand},`,
        line2: `${publicSite.city}'s cleaners`,
        accent: `since ${publicSite.foundingYear}.`,
        description: `A locally owned team of ${cleaners} vetted cleaners, led by founder ${publicSite.owner}. The same cleaner every visit, a real person on the phone, and a free re-clean if anything is missed.`,
        factsLabel: `${brand} at a glance`,
        // `star` adds a star after the value. The same numbers as the homepage's About section.
        facts: [
            { value: homesCleaned, text: `${publicSite.city} homes cleaned` },
            { value: String(publicSite.rating.value), text: `Average ${publicSite.rating.source} rating`, star: true },
            { value: `${yearsInBusiness} yrs`, text: `Serving ${publicSite.areaName}` },
            { value: String(cleaners), text: "Vetted, insured cleaners" },
        ],
    },

    crew: {
        alt: `The ${brand} cleaning team in green uniforms standing in front of a house with their supplies and van`,
        caption: `The ${publicSite.city} crew, spring 2026`,
    },

    story: {
        eyebrow: "Our story",
        title: "One van, two cleaners",
        accent: "and a promise.",
        photoAlt: `${publicSite.owner}, founder of ${publicSite.name}, standing in a clean kitchen`,
        photoName: `${publicSite.owner}, founder`,
        photoNote: "Cleaned the first 300 homes herself",
        paragraphs: [
            `I started ${brand} in ${publicSite.foundingYear} after six years of cleaning homes for other companies. I watched clients get a different stranger every week, prices that changed on the day, and nobody who picked up the phone.`,
            `So we kept it simple: the same cleaner every visit, a price you see before you book, and me — or someone who knows your name — on the other end of the line. ${countWord(yearsInBusiness)} years and ${homesCleaned.replace("+", "")} homes later, that hasn't changed.`,
        ],
        quote: "“If I wouldn't be proud to show it to my own mother, it isn't finished.”",
        signature: publicSite.owner,
        role: "Founder & owner",
        company: publicSite.name,
        timelineLabel: `${brand} through the years`,
        // The last milestone is today and gets the bright marker.
        timeline: [
            { year: String(publicSite.foundingYear), text: `One van, two cleaners and our first 12 ${publicSite.city} homes.` },
            { year: "2018", text: "Ten cleaners, and the same-cleaner promise in writing." },
            // The crew-bases line names the bases outside the home city; it is left out when there are none.
            ...(baseCities.length > 1 ? [{ year: "2021", text: `Crew bases open in ${listWords(baseCities.slice(1))}.` }] : []),
            { year: String(new Date().getFullYear()), text: `${homesCleaned} homes, ${cleaners} cleaners, still locally owned.` },
        ],
    },

    hiring: {
        eyebrow: "How we hire and train",
        title: "Who walks into",
        accent: "your home",
        description: `You're trusting us with your keys, your pets and your things. So nobody cleans a ${brand} home until they've passed every one of these steps — and they're our own employees, never day-hire contractors.`,
        // Reads "1 in 12 applicants makes it onto our team."
        stat: { value: "1", word: "in", total: "12", text: "applicants makes it onto our team." },
        stepsLabel: "Our hiring steps",
        steps: [
            {
                icon: "shield-check",
                title: "Background check",
                text: "National criminal and identity check before the first interview, renewed every year.",
            },
            {
                icon: "messages-square",
                title: "Two interviews and two references",
                text: `One with ${firstName} or our operations manager, one on the job. We call every reference.`,
            },
            {
                icon: "graduation-cap",
                title: "40 hours of paid training",
                text: "Our own room-by-room checklist, safe products, and how to care for every surface.",
            },
            {
                icon: "users",
                title: "Shadow cleans with a lead",
                text: "Three paid cleans beside a lead cleaner before anyone cleans a home alone.",
            },
        ],
        coverLabel: "Insurance and licences",
        cover: [
            { icon: "umbrella", title: "$2M insured", text: "General liability" },
            { icon: "lock", title: "Bonded", text: "Theft protection" },
            { icon: "file-badge", title: "Licensed", text: `State of ${publicSite.state}` },
            { icon: "leaf", title: "Eco products", text: "Pet- and kid-safe" },
        ],
    },

    team: {
        eyebrow: "Our team",
        title: "The people",
        accent: "behind",
        titleEnd: "the clean",
        description: `Every cleaner is our own employee, paid above the ${publicSite.city} average. Most of our leads have been with us for five years or more — which is why your cleaner stays the same.`,
        // {name} is the member's first name.
        photoAlt: "{name}, smiling in the green team uniform",
        years: "{years} yrs with us",
        // Phones: the team is a swipe row with dots under it.
        listLabel: "Our team",
        dotsLabel: "Choose a team member",
        dotLabel: "Show team member {n}",
        members: [
            { name: "Daniel", role: "Operations manager", years: 9, image: "daniel" },
            { name: "Priya", role: "Client care — answers your texts", years: 6, image: "priya" },
            { name: "Rosa", role: `Lead cleaner, ${publicSite.city} crew`, years: 8, image: "rosa" },
            { name: "Marcus", role: "Lead cleaner, Lakewood crew", years: 5, image: "marcus" },
            { name: "Lena", role: "Lead cleaner, Centennial crew", years: 5, image: "lena" },
            { name: "Tomás", role: "Trainer, runs our 40-hour course", years: 7, image: "tomas" },
            { name: "Grace", role: `Cleaner, ${publicSite.city} crew`, years: 3, image: "grace" },
        ],
        join: {
            title: "Your name",
            accent: "could be here.",
            text: `We're hiring cleaners in ${publicSite.areaName}. Paid training, steady weekday hours, supplies provided.`,
            cta: "See cleaning jobs",
            href: "/careers/",
        },
    },

    promises: {
        eyebrow: "What we promise",
        title: "Four promises",
        accent: "we put in writing",
        description: `They're on every quote we send, and every cleaner learns them in week one. If we ever break one, call ${firstName} directly.`,
        // The owner's name sits beside it, so the avatar is decorative.
        avatarAlt: "",
        line: `${firstName}'s direct line`,
        lineLabel: `Call ${firstName}'s direct line, ${publicSite.contact.phone}`,
        items: [
            {
                icon: "user-round-check",
                title: "The same cleaner every visit",
                text: "If they're ill or on holiday, we text you who's coming before the day.",
            },
            {
                icon: "message-square-text",
                title: "Your exact price before you book",
                text: "We text it first. The price on the day is the price you agreed.",
            },
            {
                icon: "bell-ring",
                title: "A text when we arrive and leave",
                text: "With a photo of anything we think you should see.",
            },
            {
                icon: "refresh-ccw",
                title: "A free re-clean within 24 hours",
                text: "Missed a spot? We come back free. Still unhappy? Your money back.",
                highlight: true,
            },
        ],
    },
};
