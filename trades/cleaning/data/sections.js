/**
 * sections.js
 * Default copy for the shared sections (How it works, Before & after, Guarantee, Final CTA) that the
 * homepage and inner pages reuse. A page can pass its own copy to the component instead.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */


/* ============================ How it works ============================ */
// `short` is the phone description; `time` sits in the small chip under each step.
export const howItWorks = {
    eyebrow: "How it works",
    title: "Quoted in 5 minutes.",
    accent: "Spotless",
    titleEnd: "by the weekend.",
    stepLabel: "Step {n}",
    steps: [
        {
            icon: "clipboard-list",
            title: "Get your free quote",
            description: "Answer 5 quick questions about your home. We text your exact price in minutes — no walkthrough.",
            short: "Answer 5 quick questions — we text your exact price. No walkthrough.",
            time: "Takes 60 seconds",
            timeShort: "60 seconds",
        },
        {
            icon: "calendar-check",
            title: "Pick a day that suits you",
            description: "Choose a date and arrival window. We confirm by text and remind you the day before.",
            short: "Choose a date and arrival window. We confirm by text and remind you.",
            time: "Same-week openings",
        },
        {
            icon: "sparkles",
            title: "Relax — we've got it",
            description: "Your vetted cleaner arrives with every supply. Not happy with anything? We re-clean it free.",
            short: "Your vetted cleaner brings every supply. Not happy? We re-clean free.",
            time: "Most homes: 2–4 hours",
            timeShort: "Most homes: 2–4 hrs",
        },
    ],
    cta: "Get my free quote",
    orCall: "or call",
};

/* ============================ Before & after ============================ */
// Labels for the drag-to-compare section; each page passes its own heading, description and jobs.
export const beforeAfter = {
    before: "Before",
    after: "After",
    sliderLabel: "Before and after: move to compare",
    casesLabel: "Choose a home",
};

/* ============================ Job videos ============================ */
// Video cards (src/components/VideoCard.astro). {title}, {name} and {site} are filled in.
export const videoCard = {
    filmedBy: "filmed by {name}",
    lengthLabel: "Video length",
    play: "Play video: {title}",
    playExternal: "Watch {title} on {site} (opens in a new tab)",
    close: "Close video",
};

/* ============================ Plan extras ============================ */
// Optional rows under the plan cards (src/components/PricePlans.astro): the add-on tiles (the services overview
// and pricing page; prices in services.js `addons`) and the custom-quote banner (homepage and pricing page).
export const planExtras = {
    addons: {
        title: "Add to any clean",
        description: "Tick them in the quote form. Weekly plans get one free each month.",
    },
    custom: {
        title: "Office, commercial or post-construction?",
        short: "Office or commercial?",
        description: "We'll visit, scope the job and send a fixed quote within 24 hours.",
        descriptionShort: "We'll scope the job and send a fixed quote within 24 hours.",
        cta: "Request a custom quote",
        // The quote form opens with this service chosen.
        service: "office",
    },
};

/* ============================ Guarantee ============================ */
export const guarantee = {
    seal: { value: "100%", label: "Guaranteed" },
    kicker: "Our happiness guarantee",
    // Phones show this beside the seal instead.
    kickerShort: "100% Happiness Guarantee",
    title: "Not happy? We'll re-clean it",
    accent: "free",
    dash: "—",
    titleEnd: "within 24 hours.",
    description:
        "Tell us within 24 hours and we'll come back and make it right at no cost. Still not happy? You get your money back. No forms, no fuss.",
    cta: "Book with confidence",
};

/* ============================ Final call to action ============================ */
// No second form: the button opens the one quote form.
export const finalCta = {
    eyebrow: "Free quote",
    title: "Ready for a cleaner home?",
    accent: "Get your price",
    titleEnd: "today.",
    description: "Answer a few quick questions and we'll text you an exact price — usually within 5 minutes during business hours.",
    descriptionShort: "We'll text your exact price — usually within 5 minutes during business hours.",
    // `short` is the phone version of each line.
    checklistLabel: "What happens next",
    checklist: [
        { text: "Exact price, no walkthrough needed", short: "No walkthrough needed" },
        { text: "No obligation and no contracts", short: "No obligation, no contracts" },
        { text: "$40 off your first clean" },
    ],
    cta: "Get my free quote",
    phoneCaption: "Prefer to talk?",
    photo: { alt: "A smiling cleaner in a green polo carrying a caddy of cleaning supplies at a home's open front door" },
};
