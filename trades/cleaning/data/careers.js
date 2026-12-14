/**
 * careers.js
 * Copy and open roles for the Careers page (/careers/, src/pages/careers.astro), in page order
 * (company.md § Careers). The apply form posts to the same CRM webhook as quotes (publicSite.leadWebhookUrl),
 * tagged `type: "job application"`, and is never counted as a lead.
 * Pay, hours, people and dates are placeholders: set them per client.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { contactLinks, publicSite } from "../../../src/data/client.js";
import { baseCities } from "./areas.js";
import { listWords } from "../../../src/data/format.js";

const brand = publicSite.name.split(" ")[0];
const { city } = publicSite;
// The hiring manager who calls applicants back, and the trainer (both on the About page's team).
const hiringManager = "Daniel";
const trainer = "Tomás";

/* ============================ Open roles ============================ */
// One entry per open role. A role leaves the page once its `closes` date has passed at build time; with no
// open roles the page says so and still takes applications.
// `type`: "full" or "part". `pay`: hourly range in dollars. `where`: the crew, `city`: its town (structured
// data). `posted` and `closes`: YYYY-MM-DD. `short`: the role's chip in the apply form.
export const roles = [
    {
        id: "house-cleaner",
        title: "House cleaner",
        short: "House cleaner",
        type: "full",
        description: "Clean regular homes as one of a two-person team.",
        pay: { min: 20, max: 22 },
        where: `${city} crew`,
        city,
        posted: "2026-11-15",
        closes: "2026-12-15",
    },
    {
        id: "lead-cleaner",
        title: "Lead cleaner",
        short: "Lead cleaner",
        type: "full",
        description: "Run a two-person team and check every home before you leave. One year of cleaning experience.",
        pay: { min: 23, max: 26 },
        where: "Lakewood crew",
        city: "Lakewood",
        posted: "2026-11-10",
        closes: "2026-12-10",
    },
    {
        id: "part-time-cleaner",
        title: "Part-time cleaner",
        short: "Part-time",
        type: "part",
        description: "Weekday mornings, 20 to 25 hours a week. Good around school runs.",
        pay: { min: 21, max: 23 },
        where: "Centennial crew",
        city: "Centennial",
        posted: "2026-11-18",
        closes: "2027-01-05",
    },
];

/* ============================ Page copy ============================ */
export const careersPage = {
    seo: {
        title: `${city} Cleaning Jobs — Weekdays, Paid Training | ${brand}`,
        description: `House cleaner jobs in ${city}: $20–$26 an hour, Monday to Friday day shifts, 40 hours of paid training. No experience needed. Apply in 5 minutes.`,
    },
    breadcrumb: "Careers",

    // Phones: the sticky bar's main button jumps to the apply form instead of opening the quote form.
    stickyBar: { cta: "Apply now", href: "#apply", icon: "arrow-down" },

    hero: {
        eyebrow: `Careers · Now hiring in ${city}`,
        title: `Cleaning jobs in ${city}.`,
        line2: "Weekdays,",
        accent: "home by five.",
        description: `Full- and part-time cleaners for our ${listWords(baseCities)} ${baseCities.length > 1 ? "crews" : "crew"}. No experience needed — we pay you to learn.`,
        apply: "Apply in 5 minutes",
        text: "Text us a question",
        factsLabel: "The job at a glance",
        facts: [
            { value: "$20–26", text: "An hour by role, plus tips" },
            { value: "Mon–Fri", text: "Day shifts, off by 5" },
            { value: "40 hrs", text: "Of paid training" },
            { value: "Weekly", text: "Pay, every Friday" },
        ],
    },

    why: {
        eyebrow: "Why clean with us",
        title: "A cleaning job",
        accent: "that treats you right.",
        description: `Every cleaner is our own employee — never a contractor — paid above the ${city} average. Most of our leads have stayed five years or more.`,
        photoAlt: `Two ${brand} cleaners laughing as they carry supply caddies from the company van`,
        quote: `“I came for a job in 2018. Eight years on, I lead our ${city} crew.”`,
        quoteName: "Rosa",
        quoteRole: `Lead cleaner · 8 years with ${brand}`,
        benefits: [
            {
                icon: "banknote",
                title: `Pay above the ${city} average`,
                text: "$20–$26 an hour depending on role, with raises at 6 and 12 months.",
            },
            {
                icon: "calendar-check",
                title: "Steady weekday hours",
                text: "Monday to Friday, 8 to 4:30. Saturdays only if you want them.",
            },
            {
                icon: "graduation-cap",
                title: "Paid to learn",
                text: "40 hours with our trainer, then three paid cleans beside a lead.",
            },
            {
                icon: "truck",
                title: "Supplies and van provided",
                text: "You never buy products. Drive time between homes is paid.",
            },
            {
                icon: "house",
                title: "The same homes each week",
                text: "Regular clients who know your name, not a stranger every day.",
            },
            {
                icon: "heart-pulse",
                title: "Time off and health stipend",
                text: "Paid time off from day one, health stipend after 90 days.",
            },
        ],
    },

    roles: {
        // {count} is the number of open roles.
        eyebrow: "Open roles · {count} hiring now",
        eyebrowNone: "Open roles",
        title: "Pick a role,",
        accent: "or apply anyway.",
        description: "Each role closes on the date shown. We hire every month, so an application without a role still gets read.",
        descriptionNone: "Our crews are full for now, but we hire every month. Send an application and it still gets read.",
        none: "No open roles right now",
        types: { full: "Full time", part: "Part time" },
        pay: "Pay",
        // {min} and {max} are dollars an hour.
        payValue: "${min}–${max} / hr",
        where: "Where",
        closes: "Apply by",
        apply: "Apply",
        // {role} is the role's title.
        applyLabel: "Apply for {role}",
        anyway: {
            title: "No role that fits right now?",
            text: "Apply anyway. We keep every application for six months and call when a spot opens near you.",
            cta: "Send an application",
        },
        noneAnyway: {
            title: "We hire every month",
            text: "Send an application now. We keep it for six months and call when a spot opens near you.",
        },
    },

    hiring: {
        eyebrow: "How hiring works",
        title: "From application",
        accent: "to first home in three weeks.",
        description: `The same steps every ${brand} cleaner went through. Clients trust us with their keys because of them.`,
        steps: [
            { when: "5 minutes", title: "Apply", text: "The form below. No résumé needed." },
            {
                when: "Within 2 working days",
                title: "Quick call",
                text: `Ten minutes with ${hiringManager} about hours and where you live.`,
            },
            {
                when: "We pay for it",
                title: "Background check",
                text: "A national criminal and identity check before any interview.",
            },
            {
                when: "About a week",
                title: "Two interviews",
                text: `One with ${hiringManager}, one on the job: a paid two-hour clean beside a lead. We call your two references.`,
            },
            {
                when: "40 hours + 3 cleans",
                title: "Paid training",
                text: `Our course with ${trainer}, then three paid shadow cleans before you clean alone.`,
            },
        ],
        lookFor: {
            title: "What we look for",
            text: "Attitude over experience. We teach the cleaning.",
            items: [
                "No cleaning experience needed",
                "On time, every time",
                "Takes pride in the small details",
                "18 or older, legal to work in the US",
                "Can lift 25 lb and stay on your feet",
                "Happy to pass a background check",
            ],
        },
    },

    apply: {
        eyebrow: "Apply now",
        title: "Apply in",
        accent: "five minutes.",
        description: `No résumé, no cover letter. Tell us who you are and when you can work, and ${hiringManager} calls you back within two working days.`,
        checks: [
            "Your details go to our hiring team only",
            "Every application gets a reply, yes or no",
            `Prefer to talk? Text ${publicSite.contact.phone}`,
        ],
        customer: {
            text: "Looking for a cleaner, not a job?",
            cta: "Get a free quote",
            href: contactLinks.quote,
        },
    },

    // The apply form (careerform.js). Separate from the quote form; posts to the lead webhook as a job application.
    form: {
        type: "job application",
        title: "Job application",
        description: "For jobs only. It never goes to our sales team.",
        fields: {
            name: { label: "Full name", placeholder: "Your name", error: "Please enter your name." },
            phone: {
                label: "Phone",
                placeholder: "(555) 000-0000",
                error: "Please enter a 10-digit phone number, so we can call you back.",
            },
            email: {
                label: "Email",
                placeholder: "you@example.com",
                error: "Please check your email address, or leave it blank.",
            },
            roles: {
                label: "Which roles?",
                hint: "Pick any",
                // The open roles' chips come first, then this one.
                any: { value: "any", label: "Any role" },
            },
            availability: {
                label: "When can you work?",
                hint: "Pick any",
                options: [
                    { value: "weekday-mornings", label: "Weekday mornings" },
                    { value: "full-weekdays", label: "Full weekdays" },
                    { value: "saturdays", label: "Saturdays" },
                ],
            },
            experience: {
                label: "Cleaning experience",
                hint: "None is fine",
                options: [
                    { value: "none", label: "None yet" },
                    { value: "under-1", label: "Under 1 year" },
                    { value: "1-3", label: "1–3 years" },
                    { value: "3-plus", label: "3+ years" },
                ],
                selected: "none",
            },
            consent: {
                text: `${brand} may contact me about this application by phone, text or email. See the`,
                link: "privacy policy",
                href: "/privacy/",
                error: "Please tick the box so we may contact you.",
            },
        },
        submit: "Send my application",
        sending: "Sending…",
        sendError: `Your application didn't send. Check your connection and try again, or text us at ${publicSite.contact.phone}.`,
        foot: [
            { icon: "lock", label: "Never shared" },
            { icon: "timer", label: "Reply in 2 working days" },
        ],
        // Shown in place of the form once it is sent. {name} is the applicant's first name.
        done: {
            title: "Thanks, {name}!",
            titleFallback: "Thanks!",
            text: `Your application is with our hiring team. ${hiringManager} will call you within two working days — yes or no, you'll hear back.`,
        },
    },
};

/* ============================ Helpers ============================ */
// Roles still open on the given day (build day by default).
export const openRoles = (today = new Date()) => {
    const day = today.toISOString().slice(0, 10);
    return roles.filter((role) => role.closes >= day);
};
// "Dec 15" from "2026-12-15".
export const shortDate = (iso) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
