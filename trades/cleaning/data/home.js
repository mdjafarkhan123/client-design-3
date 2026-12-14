/**
 * home.js
 * Homepage section copy, in page order.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { homesCleaned, publicSite, yearsInBusiness } from "../../../src/data/client.js";
import { pageHero } from "./site.js";
/* ============================ Hero ============================ */
export const hero = {
    eyebrow: `Locally owned · Since ${publicSite.foundingYear}`,
    // The city line ("Denver, CO") is added from publicSite and set in the accent font.
    title: "Top-rated house cleaning in",
    accent: `${publicSite.city}, ${publicSite.region}`,
    description:
        "Come home to a spotless house, every single time. Insured, background-checked cleaners, eco-friendly products, and your exact price by text in minutes.",
    // Phones show this shorter line.
    descriptionShort:
        "Come home to a spotless house, every single time. Insured, background-checked cleaners and an exact price by text.",
    cta: "Book a cleaning",
    call: `Call ${publicSite.contact.phone}`,
    proof: pageHero.proof,
    image: {
        alt: "A cleaner wiping down a bright, tidy kitchen counter",
    },
};

/* ============================ Promise ribbon ============================ */
// Scrolling band after the services. `accent` items are set in the italic accent font.
export const promises = {
    label: "Our promises",
    items: [
        { text: "Same cleaner every visit" },
        { text: "insured & bonded", accent: true },
        { text: "Pet-safe products" },
        { text: "re-clean guarantee", accent: true },
        { text: "Exact price by text" },
        { text: "no contracts", accent: true },
    ],
};

/* ============================ About the owner ============================ */
export const about = {
    eyebrow: `Locally owned · ${publicSite.city} proud`,
    title: "We clean every home like it's",
    accent: "our own.",
    description: `${publicSite.name.split(" ")[0]} started in ${publicSite.foundingYear} with one van, two cleaners and a simple promise: show up on time, do it right, and treat every home with respect. Today our team of ${publicSite.cleaners} vetted cleaners looks after ${homesCleaned} ${publicSite.city} homes — and we still answer the phone ourselves.`,
    descriptionShort: `Started in ${publicSite.foundingYear} with one van and a simple promise: show up on time, do it right, treat every home with respect. Today ${publicSite.cleaners} vetted cleaners look after ${homesCleaned} ${publicSite.city} homes.`,
    // `short` is the phone version of each line.
    checklist: [
        {
            text: "Every cleaner background-checked, trained and insured",
            short: "Background-checked, trained & insured",
        },
        { text: "The same cleaner every visit, so they learn your home", short: "The same cleaner every visit" },
        {
            text: "Eco-friendly, pet-safe and kid-safe products included",
            short: "Pet- and kid-safe products included",
        },
    ],
    badge: {
        title: "Locally owned",
        text: `Serving ${publicSite.city} since ${publicSite.foundingYear}`,
    },
    images: {
        founder: { alt: `${publicSite.owner}, founder of ${publicSite.name}, standing in a clean kitchen` },
        team: { alt: "Three cleaners from the team holding their cleaning kits" },
        // The owner's name sits beside it, so the avatar is decorative.
        avatar: { alt: "" },
    },
    owner: {
        name: publicSite.owner,
        role: "Founder & owner",
    },
    team: { label: "Meet our team", href: "/about/#our-team" },
    statsLabel: "Our numbers",
    // `short` is the phone label. `star` adds a star after the value.
    stats: [
        { value: homesCleaned, label: `${publicSite.city} homes cleaned`, short: "Homes cleaned" },
        { value: String(publicSite.rating.value), label: "Average Google rating", short: "Google rating", star: true },
        { value: `${yearsInBusiness} yrs`, label: `Serving ${publicSite.areaName}`, short: `In ${publicSite.city}` },
        { value: "100%", label: "Happiness guarantee", short: "Guaranteed" },
    ],
};

/* ============================ Why us (comparison table) ============================ */
// Each row compares us with a typical company. `them` is "no", or a short text such as "Sometimes"
// (shown on wider screens; phones show a dash and the legend explains it). `short` is the phone label.
const brandName = publicSite.name.split(" ")[0];
export const whyUs = {
    eyebrow: `Why ${brandName}`,
    title: `Why ${publicSite.city} families`,
    accent: "switch",
    titleEnd: "to us",
    description: `Most cleaning companies send whoever is free. We send the same vetted cleaner, at a price you saw before booking — and we fix anything you're not happy with.`,
    descriptionShort: "The same vetted cleaner, a price you saw before booking, and we fix anything you're not happy with.",
    cta: "Get my free quote",
    note: "No contracts. Cancel or reschedule anytime.",
    tableCaption: `What you get with ${brandName} compared with typical cleaning companies`,
    head: { feature: "What you get", featureShort: "You get", us: brandName, them: "Typical cleaners", themShort: "Others" },
    yes: "Yes",
    no: "No",
    legend: "= sometimes, or for an extra fee",
    rows: [
        { label: "Background-checked, insured cleaners", short: "Vetted, insured cleaners", them: "Sometimes" },
        { label: "The same cleaner every visit", short: "Same cleaner every visit", them: "no" },
        { label: "Upfront, flat pricing online", short: "Upfront price online", them: "Visit to quote" },
        { label: "Eco-friendly supplies included", short: "Supplies included", them: "Extra fee" },
        { label: "24-hour free re-clean guarantee", short: "24-hr re-clean guarantee", them: "no" },
        { label: "Text updates & easy rebooking", short: "Text updates & easy rebooking", them: "no" },
        { label: "No contracts, cancel anytime", short: "No contracts", them: "Lock-in" },
    ],
};

/* ============================ Our work ============================ */
// The homepage's sneak peek at real jobs (trades/<trade>/data/jobs.js). Each slot names a job `id`: `videos` take the
// job's video, `featured` and `tall` its before & after pair, `photos` its after photo.
export const work = {
    eyebrow: "Our work",
    title: "See the",
    accent: "difference",
    titleEnd: "we make",
    description: `Real ${publicSite.city} homes, filmed and photographed by our crew on the day. Tap a video to watch, or drag a photo to compare.`,
    cta: { label: "See all our work", href: "/our-work/" },
    featuredLabel: "Featured job",
    // Names the video row, which phones scroll sideways.
    videosLabel: "Job videos",
    dotsLabel: "Choose a job video",
    dotLabel: "Show video {n}",
    videos: ["kitchen-capitol-hill", "moveout-highlands", "airbnb-lodo", "shower-highlands-ranch"],
    featured: "kitchen-capitol-hill",
    photos: ["office-rino", "living-lakewood"],
    tall: "bathroom-wash-park",
};

/* ============================ Pricing ============================ */
// `frequency` is a quoteForm frequency value: each plan's button pre-selects it.
// `was` and `save` show on discounted plans. One plan is `featured` (dark card, "Most popular").
export const pricing = {
    eyebrow: "Pricing",
    title: "Simple, upfront pricing.",
    accent: "No surprises.",
    description: "Prices shown for a 3-bed, 2-bath home. Book a recurring plan and save up to 25% on every visit.",
    descriptionShort: "For a 3-bed, 2-bath home. Pick how often — recurring plans save up to 25%.",
    payment: "No deposit. Pay after the clean by card, Apple Pay or Google Pay.",
    paymentShort: "No deposit — pay after the clean.",
};

/* ============================ Blog ============================ */
// The articles are Markdown files in trades/<trade>/blog: the one marked `featured` is the big card,
// the two newest others the small ones.
export const blog = {
    eyebrow: "Cleaning tips",
    title: "Cleaning advice from",
    accent: "real",
    titleEnd: "cleaners",
    // Phones break the heading as "Cleaning advice / from real cleaners".
    titleShort: "Cleaning advice",
    titleEndShort: "from",
    description: `Honest prices, checklists and how-tos from our crew — answers to the questions ${publicSite.city} homeowners ask us most.`,
    descriptionShort: "Honest prices, checklists and how-tos from our crew.",
    all: { label: "See all articles", href: "/blog/" },
};
