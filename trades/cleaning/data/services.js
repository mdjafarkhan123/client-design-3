/**
 * services.js
 * Service entries (each makes a service page), the services section copy and the plans.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

/* ============================ What a standard clean covers ============================ */
// The standard checklist for each room; service pages add their own items to it.
const standardRooms = {
    kitchen: ["Counters, sink & backsplash", "Outside of appliances", "Floors vacuumed & mopped"],
    bathrooms: ["Toilet, tub & shower", "Mirrors & fixtures polished", "Floors washed"],
    living: ["Dusting of every surface", "Beds made, linens changed", "Floors vacuumed & mopped"],
    home: ["Trash out & bins wiped", "Light switches wiped", "Entry & stairs"],
};

/* ============================ Prices ============================ */
// "$189" → 189, and back; `off` takes a percentage off and rounds to the dollar: off("$189", 20) → "$151".
const dollars = (price) => Number(price.replace(/[^0-9.]/g, ""));
const off = (price, percent) => (price ? `$${Math.round(dollars(price) * (1 - percent / 100))}` : "");
// Every recurring visit is this much cheaper than a one-off standard clean (the Recurring service, Bi-weekly plan).
const recurringDiscount = 20;

// The standard clean's prices by home size. The Standard and Recurring services and the plans read them, so a
// price change here changes all three. An empty `price` reads "Custom".
const standardRows = [
    { home: "Studio or 1 bedroom", short: "Studio", detail: "1 bath · up to 800 sq ft", time: "2 hrs", price: "$129" },
    { home: "2 bedrooms", short: "2 bd", detail: "1–2 baths · up to 1,200 sq ft", time: "2–3 hrs", price: "$159" },
    { home: "3 bedrooms", short: "3 bd", detail: "2 baths · up to 1,800 sq ft", time: "3 hrs", price: "$189", popular: true },
    { home: "4 bedrooms", short: "4 bd", detail: "3 baths · up to 2,600 sq ft", time: "3–4 hrs", price: "$229" },
    { home: "5+ bedrooms", short: "5+", detail: "Larger homes & estates", time: "Quote by text", price: "" },
];
const recurringRows = standardRows.map((row) => ({
    ...row,
    detail: row.price ? `${row.detail.split(" · ")[0]} · save ${recurringDiscount}% on each visit` : row.detail,
    price: off(row.price, recurringDiscount),
}));

/* ============================ Services ============================ */
// One entry per service: each makes a service page, a menu item, a footer link and an overview card.
// `service` matches a value in quoteForm.fields.service.options, so "Book now" pre-selects it.
// `menu` is the label in menus and the footer; `chip` the short label on the phone menu's chips.
// `icon` is a symbol in public/sprite.svg; `menuNote` follows the price in the Services menu.
// `image` names a photo in trades/<trade>/images/services/. Phones show `short` descriptions.
// `price` (the "from" price) is added below: the lowest price in the service's `page.price.rows`, or empty for a
// "Custom" quote when no row has a price. `{from}` in `page.seoDescription` is filled with it.
// `formShort` names the service in the quote form's answers summary (defaults to `chip`).
// `page` is the copy of the service's own page (src/pages/services/[slug].astro; shared labels are in
// service-page.js): `heading` makes the h1 and title ("Deep cleaning in Denver, CO"), `label` a shorter name for
// breadcrumbs, `noun` fills headings such as "When to book a deep clean". In `included.rooms`, `items` are in
// every clean and `extras` are what this service adds (marked with a plus and counted on the photo); a room may
// override its `name` and `icon`. `price.rows` with an empty `price` read "Custom"; `popular` marks one row; `short` names the row on the phone size picker.
// `suits.hint` points to a better-fitting service. `results` describes this service's before & after jobs
// (trades/<trade>/data/home.js results.cases with the same `service`); without jobs the section is left out.
export const services = {
    eyebrow: "Our services",
    title: "Cleaning for every",
    accent: "corner",
    titleEnd: "of your home",
    description:
        "Starting prices — your exact price depends on your home's size, and we text it before you book. No surprises on the day.",
    descriptionShort: "Starting prices — we text your exact price before you book. Swipe to see every service.",
    link: { label: "Compare all services", href: "/services/" },
    from: "From",
    custom: "Custom",
    book: "Book now",
    quote: "Get a quote",
    // {name} is the service name; read by screen readers instead of the repeated button text.
    bookLabel: "Book now: {name}",
    quoteLabel: "Get a quote: {name}",
    dotsLabel: "Choose a service to show",
    dotLabel: "Show {name}",
    items: [
        {
            service: "standard",
            // Address of its page (/services/<slug>/): set once, never change it after launch.
            slug: "standard-cleaning",
            menu: "Standard cleaning",
            chip: "Standard",
            icon: "sparkles",
            menuNote: "the weekly refresh",
            name: "Standard Cleaning",
            image: "standard",
            alt: "A cleaner vacuuming the rug in a bright living room",
            description: "Dusting, vacuuming, mopping, kitchens and bathrooms — the full weekly refresh.",
            short: "Dusting, vacuuming, mopping, kitchens and bathrooms.",
            // The service page (/services/standard-cleaning/). Placeholder copy written for Denver: write for each client.
            page: {
                heading: "Standard cleaning",
                noun: "standard clean",
                intro: "Dusting, vacuuming, mopping, kitchens and bathrooms: the full top-to-bottom refresh that keeps a cared-for home feeling new. Your exact price comes by text.",
                seoDescription: `Standard house cleaning in ${publicSite.city}, ${publicSite.region} from {from}. Insured, background-checked cleaners, every supply included and a free re-clean guarantee.`,
                card: {
                    title: "Every visit includes",
                    items: ["Kitchen & bathrooms sanitised", "Dusting of every surface", "Floors vacuumed & mopped", "Beds made, trash out"],
                    meta: [
                        { icon: "clock-3", label: "2–3 hours" },
                        { icon: "users", label: "1–2 cleaners" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "The same checklist in every room, every visit, so nothing depends on who's cleaning that day.",
                    rooms: {
                        kitchen: { items: [...standardRooms.kitchen, "Microwave inside & out", "Table & chairs wiped", "Cabinet fronts spot-cleaned"] },
                        bathrooms: { items: [...standardRooms.bathrooms, "Sinks & counters scrubbed", "Towels folded & hung", "Bins emptied"] },
                        living: { items: [...standardRooms.living, "Mirrors & glass polished", "Cushions straightened", "Window sills dusted"] },
                        home: { items: [...standardRooms.home, "Door handles sanitised", "Hallways vacuumed", "Final walk-through"] },
                    },
                },
                suits: {
                    description: "A standard clean is for homes that are already cared for and just need the weekly work done properly.",
                    cases: [
                        { icon: "calendar-check", title: "A busy week or month", description: "Come home to clean floors and a fresh kitchen without giving up your weekend." },
                        { icon: "users", title: "Before friends drop by", description: "Bathrooms, kitchen and living areas guest-ready in a few hours." },
                        { icon: "house-heart", title: "Keeping a home on track", description: "Book once whenever you need it, or switch to recurring and save." },
                        { icon: "paw-print", title: "Homes with pets", description: "Hair off the floors and soft furniture, with pet-safe products." },
                    ],
                    hint: { question: "Not cleaned in a few months?", label: "Start with a deep clean", service: "deep" },
                },
                price: {
                    description: "Priced by home size, never by the hour. Tell us about your home and we text your exact price — the price you pay on the day.",
                    column: "Standard clean, from",
                    rows: standardRows,
                    addons: [
                        { label: "Inside fridge", price: "+$35" },
                        { label: "Inside oven", price: "+$35" },
                        { label: "Interior windows", price: "+$45" },
                        { label: "Laundry", price: "+$25" },
                    ],
                },
                results: "Drag to compare. A real standard clean for a Denver client — photographed before and after a single visit.",
                reviews: { count: "1,800+", plural: "standard cleans" },
                related: ["deep", "recurring", "move"],
            },
        },
        {
            service: "deep",
            slug: "deep-cleaning",
            menu: "Deep cleaning",
            chip: "Deep clean",
            formShort: "Deep",
            icon: "spray-can",
            menuNote: "top-to-bottom detail",
            name: "Deep Cleaning",
            image: "deep",
            alt: "Gloved hands scrubbing the grout between bathroom tiles",
            description: "Top-to-bottom detail: baseboards, inside appliances, grout and built-up grime.",
            short: "Baseboards, inside appliances, grout and build-up.",
            page: {
                heading: "Deep cleaning",
                noun: "deep clean",
                intro: "Top-to-bottom detail for homes that need more than a refresh: baseboards, inside appliances, grout and built-up grime. Your exact price comes by text.",
                seoDescription: `Deep house cleaning in ${publicSite.city}, ${publicSite.region} from {from}: baseboards, inside appliances, grout and build-up. Insured cleaners and a free re-clean guarantee.`,
                card: {
                    title: "Adds to a standard clean",
                    items: ["Baseboards & door frames", "Inside oven & fridge", "Grout & tile scrub", "Under & behind furniture"],
                    meta: [
                        { icon: "clock-3", label: "3–5 hours" },
                        { icon: "users", label: "2 cleaners" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "A deep clean covers everything in a standard clean, then goes after the build-up a weekly clean never reaches.",
                    extraLabel: "Deep clean adds",
                    extraTag: "deep",
                    image: "deep-included",
                    imageAlt: "A cleaner in green gloves wiping the inside of an open oven door",
                    rooms: {
                        kitchen: {
                            items: standardRooms.kitchen,
                            extras: ["Inside oven & range hood", "Inside fridge & microwave", "Cabinet fronts degreased", "Behind the stove & fridge"],
                        },
                        bathrooms: {
                            items: standardRooms.bathrooms,
                            extras: ["Grout & tile scrubbed", "Soap scum & limescale removed", "Exhaust fan & vents dusted", "Inside vanity drawers"],
                        },
                        living: {
                            items: standardRooms.living,
                            extras: ["Under & behind furniture", "Ceiling fans & light fixtures", "Window sills & tracks", "Lampshades & décor detailed"],
                        },
                        home: {
                            items: standardRooms.home,
                            extras: ["Baseboards hand-wiped", "Doors, frames & handles", "Air vents & returns", "Spot-cleaned walls"],
                        },
                    },
                },
                suits: {
                    description: "Most homes need one deep clean, then regular visits keep it that way. These are the moments clients book us for.",
                    cases: [
                        { icon: "sparkles", title: "Your first clean with us", description: "We reset the whole home once, so every regular visit after it is quicker and cheaper." },
                        { icon: "calendar-heart", title: "Before guests or a holiday", description: "Kitchen, guest bath and living areas detailed the week your family arrives." },
                        { icon: "sun", title: "Spring and seasonal resets", description: "Baseboards, vents, fans and window tracks — the dust a busy season leaves behind." },
                        { icon: "baby", title: "New baby, pets or allergies", description: "Under furniture, vents and soft surfaces, with eco-friendly products safe for little ones." },
                    ],
                    hint: { question: "Cleaned in the last month?", label: "A standard clean is enough", service: "standard" },
                },
                price: {
                    description: "Priced by home size, never by the hour. Tell us about your home and we text your exact price — the price you pay on the day.",
                    column: "Deep clean, from",
                    rows: [
                        { home: "Studio or 1 bedroom", short: "Studio", detail: "1 bath · up to 800 sq ft", time: "3 hrs", price: "$229" },
                        { home: "2 bedrooms", short: "2 bd", detail: "1–2 baths · up to 1,200 sq ft", time: "3–4 hrs", price: "$259" },
                        { home: "3 bedrooms", short: "3 bd", detail: "2 baths · up to 1,800 sq ft", time: "4–5 hrs", price: "$299", popular: true },
                        { home: "4 bedrooms", short: "4 bd", detail: "3 baths · up to 2,600 sq ft", time: "5–6 hrs", price: "$349" },
                        { home: "5+ bedrooms", short: "5+", detail: "Larger homes & estates", time: "Quote by text", price: "" },
                    ],
                    addons: [
                        { label: "Inside cabinets", price: "+$40" },
                        { label: "Interior windows", price: "+$45" },
                        { label: "Laundry", price: "+$25" },
                        { label: "Wall washing", price: "+$60" },
                    ],
                },
                results: `Drag to compare. Real deep cleans for ${publicSite.city} clients — photographed before and after a single visit.`,
                reviews: { count: "1,100+", plural: "deep cleans" },
                related: ["standard", "move", "recurring"],
            },
        },
        {
            service: "move",
            slug: "move-in-move-out-cleaning",
            menu: "Move in / move out",
            chip: "Move in / out",
            formShort: "Move in/out",
            icon: "truck",
            menuNote: "empty-home clean",
            name: "Move In / Move Out",
            image: "move",
            alt: "A cleaner mopping the floor of an empty home beside moving boxes",
            description: "Empty-home cleaning that gets you move-in ready — or your deposit back.",
            short: "Empty-home cleaning — get your deposit back.",
            page: {
                heading: "Move-in & move-out cleaning",
                // Shorter name for the breadcrumb and the page's labels.
                label: "Move-out cleaning",
                noun: "move-out clean",
                intro: "Empty-home cleaning, inside every cabinet, closet and appliance, so you hand back the keys with confidence or move straight in. Your exact price comes by text.",
                seoDescription: `Move-in and move-out cleaning in ${publicSite.city}, ${publicSite.region} from {from}. Inside cabinets, closets and appliances, built to landlord checklists. Insured cleaners.`,
                card: {
                    title: "Adds to a standard clean",
                    items: ["Inside every cabinet & drawer", "Inside oven & fridge", "Closets & shelves wiped", "Walls spot-cleaned"],
                    meta: [
                        { icon: "clock-3", label: "4–7 hours" },
                        { icon: "users", label: "2–3 cleaners" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "Built around the checklist landlords and property managers use, room by room, for a home with nothing in it.",
                    extraLabel: "Move-out adds",
                    extraTag: "move-out",
                    rooms: {
                        kitchen: {
                            items: standardRooms.kitchen,
                            extras: ["Inside every cabinet & drawer", "Inside oven & fridge", "Range hood degreased", "Dishwasher & sink detailed"],
                        },
                        bathrooms: {
                            items: standardRooms.bathrooms,
                            extras: ["Inside cabinets & drawers", "Grout & tile scrubbed", "Limescale removed", "Exhaust fan dusted"],
                        },
                        living: {
                            items: standardRooms.living,
                            extras: ["Inside closets & shelves", "Window sills & tracks", "Baseboards hand-wiped", "Ceiling fans & fixtures"],
                        },
                        home: {
                            items: standardRooms.home,
                            extras: ["Walls spot-cleaned", "Doors, frames & handles", "Air vents & returns", "Garage swept on request"],
                        },
                    },
                },
                suits: {
                    description: "For homes with the furniture gone: the clean that gets a deposit back or a new place ready to live in.",
                    cases: [
                        { icon: "truck", title: "Handing back the keys", description: "Cleaned to the landlord's checklist so your deposit inspection goes smoothly." },
                        { icon: "house-heart", title: "Moving into a new home", description: "Cabinets, closets and appliances cleaned before your boxes go in." },
                        { icon: "badge-check", title: "Selling or listing a home", description: "Empty rooms photographed at their best for the listing and the showings." },
                        { icon: "building-2", title: "Between tenants", description: "Property managers book us for a reliable turnaround between leases." },
                    ],
                    hint: { question: "Still living in the home?", label: "A deep clean fits better", service: "deep" },
                },
                price: {
                    description: "Priced by home size, never by the hour. Tell us about the home and we text your exact price — the price you pay on the day.",
                    column: "Move-out clean, from",
                    rows: [
                        { home: "Studio or 1 bedroom", short: "Studio", detail: "1 bath · up to 800 sq ft", time: "4 hrs", price: "$279" },
                        { home: "2 bedrooms", short: "2 bd", detail: "1–2 baths · up to 1,200 sq ft", time: "4–5 hrs", price: "$319" },
                        { home: "3 bedrooms", short: "3 bd", detail: "2 baths · up to 1,800 sq ft", time: "5–6 hrs", price: "$369", popular: true },
                        { home: "4 bedrooms", short: "4 bd", detail: "3 baths · up to 2,600 sq ft", time: "6–7 hrs", price: "$429" },
                        { home: "5+ bedrooms", short: "5+", detail: "Larger homes & estates", time: "Quote by text", price: "" },
                    ],
                    addons: [
                        { label: "Interior windows", price: "+$45" },
                        { label: "Wall washing", price: "+$60" },
                        { label: "Garage sweep", price: "+$40" },
                        { label: "Blinds detailed", price: "+$35" },
                    ],
                },
                results: `Drag to compare. A real move-out clean for a ${publicSite.city} client — photographed before and after a single visit.`,
                reviews: { count: "600+", plural: "move-out cleans" },
                related: ["deep", "standard", "airbnb"],
            },
        },
        {
            service: "recurring",
            slug: "recurring-cleaning",
            menu: "Recurring cleaning",
            chip: "Recurring",
            icon: "repeat",
            menuNote: "same cleaner each visit",
            name: "Recurring Cleaning",
            image: "recurring",
            alt: "A smiling cleaner wiping a kitchen island",
            description: "Weekly, bi-weekly or monthly visits with the same trusted cleaner.",
            short: "Weekly, bi-weekly or monthly, same cleaner.",
            page: {
                heading: "Recurring cleaning",
                noun: "recurring clean",
                intro: "Weekly, bi-weekly or monthly visits from the same trusted cleaner, who learns your home and how you like it. Your exact price comes by text.",
                seoDescription: `Weekly, bi-weekly and monthly house cleaning in ${publicSite.city}, ${publicSite.region} from {from} a visit. The same insured cleaner each time; skip or pause anytime.`,
                card: {
                    title: "Every visit includes",
                    items: ["The same cleaner each time", "Full standard clean", "Skip or pause anytime, free", "Up to 25% off every visit"],
                    meta: [
                        { icon: "clock-3", label: "2–3 hours" },
                        { icon: "users", label: "Same cleaner" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "Every visit is a full standard clean, done by the same cleaner, who learns where things go and what matters to you.",
                    rooms: {
                        kitchen: { items: [...standardRooms.kitchen, "Microwave inside & out", "Table & chairs wiped", "Cabinet fronts spot-cleaned"] },
                        bathrooms: { items: [...standardRooms.bathrooms, "Sinks & counters scrubbed", "Towels folded & hung", "Bins emptied"] },
                        living: { items: [...standardRooms.living, "Mirrors & glass polished", "Cushions straightened", "Window sills dusted"] },
                        home: { items: [...standardRooms.home, "Door handles sanitised", "Hallways vacuumed", "Final walk-through"] },
                    },
                },
                suits: {
                    description: "A recurring plan is for homes that should simply stay clean, without anyone having to think about it.",
                    cases: [
                        { icon: "users", title: "Busy families", description: "Kids, sports and work: the house stays on top of itself every other week." },
                        { icon: "paw-print", title: "Pet owners", description: "Hair and paw prints handled before they build up, with pet-safe products." },
                        { icon: "calendar-check", title: "Working from home", description: "A fixed day and arrival window that fits around your calls." },
                        { icon: "house-heart", title: "Anyone who'd rather not", description: "Your evenings and weekends back, for less than a one-time clean each visit." },
                    ],
                    hint: { question: "Home needs a reset first?", label: "Start with a deep clean", service: "deep" },
                },
                price: {
                    description: "The same full clean as a one-time visit, for less each time: save 15% monthly, 20% bi-weekly or 25% weekly.",
                    column: "Bi-weekly visit, from",
                    rows: recurringRows,
                    addons: [
                        { label: "Inside fridge", price: "+$35" },
                        { label: "Inside oven", price: "+$35" },
                        { label: "Laundry", price: "+$25" },
                        { label: "Interior windows", price: "+$45" },
                    ],
                },
                reviews: { count: "400+", plural: "homes on a plan" },
                related: ["standard", "deep", "airbnb"],
            },
        },
        {
            service: "airbnb",
            slug: "airbnb-cleaning",
            menu: "Airbnb & rentals",
            chip: "Airbnb",
            icon: "bed-double",
            menuNote: "guest-ready turnovers",
            name: "Airbnb & Rentals",
            image: "airbnb",
            alt: "A freshly made bed with crisp linen in a rental bedroom",
            description: "Guest-ready turnovers with fresh linen, restock checks and photo reports.",
            short: "Guest-ready turnovers with linen and restock.",
            page: {
                heading: "Airbnb & rental cleaning",
                label: "Airbnb cleaning",
                noun: "turnover clean",
                intro: "Guest-ready turnovers between check-out and check-in: fresh linen, restock checks and a photo report after every clean. Your exact price comes by text.",
                seoDescription: `Airbnb and short-term rental cleaning in ${publicSite.city}, ${publicSite.region} from {from}. Same-day turnovers, linen changes, restock checks and photo reports.`,
                card: {
                    title: "Every turnover includes",
                    items: ["Linens changed & beds styled", "Towels & toiletries restocked", "Kitchen reset for guests", "Photo report when done"],
                    meta: [
                        { icon: "clock-3", label: "Same-day" },
                        { icon: "users", label: "Linen & restock" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "Everything a standard clean covers, plus the resets and checks that keep your reviews at five stars.",
                    extraLabel: "Turnover adds",
                    extraTag: "turnover",
                    rooms: {
                        kitchen: {
                            items: standardRooms.kitchen,
                            extras: ["Dishes washed & put away", "Coffee & pantry restocked", "Fridge cleared of guest food", "Dishwasher run & emptied"],
                        },
                        bathrooms: {
                            items: standardRooms.bathrooms,
                            extras: ["Fresh towels set out", "Toiletries restocked", "Hair & water spots checked", "Bath mat swapped"],
                        },
                        living: {
                            items: standardRooms.living,
                            extras: ["Linens changed & beds styled", "Under-bed check for left items", "Closets & drawers checked", "Pillows & throws arranged"],
                        },
                        home: {
                            items: standardRooms.home,
                            extras: ["Damage & lost-item photos", "Thermostat & lights reset", "Welcome setup", "Trash out to the curb"],
                        },
                    },
                },
                suits: {
                    description: "For hosts and property managers who need every guest to walk into the same spotless place.",
                    cases: [
                        { icon: "bed-double", title: "Short-term rental hosts", description: "Turnovers timed to your booking calendar, even with same-day check-ins." },
                        { icon: "building-2", title: "Property managers", description: "One team and one standard across every unit you look after." },
                        { icon: "sparkles", title: "A new listing", description: "A deep first turnover so the listing photos and first guests see it at its best." },
                        { icon: "clipboard-list", title: "Hosts who live away", description: "Photo reports and restock notes after every clean, so you never have to check." },
                    ],
                    hint: { question: "Long-term tenants moving out?", label: "Book a move-out clean", service: "move" },
                },
                price: {
                    description: "Priced per turnover by home size, with linen changes and restock checks included. Tell us about the place and we text your exact price.",
                    column: "Turnover, from",
                    rows: [
                        { home: "Studio or 1 bedroom", short: "Studio", detail: "1 bath · up to 800 sq ft", time: "1.5 hrs", price: "$119" },
                        { home: "2 bedrooms", short: "2 bd", detail: "1–2 baths · up to 1,200 sq ft", time: "2 hrs", price: "$139" },
                        { home: "3 bedrooms", short: "3 bd", detail: "2 baths · up to 1,800 sq ft", time: "2.5–3 hrs", price: "$169", popular: true },
                        { home: "4 bedrooms", short: "4 bd", detail: "3 baths · up to 2,600 sq ft", time: "3–4 hrs", price: "$209" },
                        { home: "5+ bedrooms", short: "5+", detail: "Larger homes & estates", time: "Quote by text", price: "" },
                    ],
                    addons: [
                        { label: "Linen laundering", price: "+$25" },
                        { label: "Restock supplies", price: "at cost" },
                        { label: "Inside oven", price: "+$35" },
                        { label: "Hot tub check", price: "+$30" },
                    ],
                },
                reviews: { count: "3,000+", plural: "turnovers" },
                related: ["deep", "move", "recurring"],
            },
        },
        {
            service: "office",
            slug: "office-cleaning",
            menu: "Office cleaning",
            chip: "Office",
            icon: "building-2",
            menuNote: "after hours",
            name: "Office Cleaning",
            image: "office",
            alt: "A cleaner wiping down desks in a small office",
            description: "After-hours cleaning for offices, studios and small businesses.",
            short: "After-hours cleaning for small businesses.",
            page: {
                heading: "Office cleaning",
                noun: "office clean",
                intro: "After-hours cleaning for offices, studios and small businesses, on the days that suit you, by an insured crew. We visit, then send a fixed price.",
                seoDescription: `Office and commercial cleaning in ${publicSite.city}, ${publicSite.region}: after-hours visits, an insured crew and a fixed monthly price after a free walkthrough.`,
                card: {
                    title: "Every visit includes",
                    items: ["Desks & work surfaces", "Kitchen & break room", "Restrooms sanitised", "Floors & entry"],
                    meta: [
                        { icon: "clock-3", label: "After hours" },
                        { icon: "users", label: "Insured crew" },
                        { icon: "shield-check", label: "Free re-clean" },
                    ],
                },
                included: {
                    description: "A written checklist for your space, agreed at the walkthrough and followed on every visit.",
                    rooms: {
                        kitchen: { name: "Kitchen & break room", items: ["Counters, sink & tables", "Microwave & fridge fronts", "Coffee station wiped", "Dishes into the dishwasher", "Trash & recycling out", "Floors mopped"] },
                        bathrooms: { name: "Restrooms", items: ["Toilets & urinals sanitised", "Sinks, mirrors & fixtures", "Soap & paper restocked", "Floors washed", "Bins emptied", "Partitions wiped"] },
                        living: { name: "Work areas", icon: "building-2", items: ["Desks & work surfaces", "Phones & keyboards wiped", "Chairs & glass dusted", "Meeting rooms reset", "Carpets vacuumed", "Trash emptied"] },
                        home: { name: "Entry & common areas", items: ["Entry glass & doors", "Reception desk", "Light switches & handles", "Stairs & hallways", "Lift buttons wiped", "Final lock-up check"] },
                    },
                },
                suits: {
                    description: "For small businesses that want the place clean every morning without managing a cleaner.",
                    cases: [
                        { icon: "building-2", title: "Small offices", description: "Up to 30 desks cleaned after hours, one to five nights a week." },
                        { icon: "sparkles", title: "Studios & salons", description: "Floors, mirrors and stations reset for the next day's clients." },
                        { icon: "badge-check", title: "Clinics & practices", description: "Waiting rooms and restrooms kept spotless for patients." },
                        { icon: "calendar-check", title: "A one-off deep clean", description: "Before an inspection, a move or the new year." },
                    ],
                    hint: { question: "Cleaning a home instead?", label: "See standard cleaning", service: "standard" },
                },
                price: {
                    description: "Every office is different, so we visit, scope the job and send a fixed price within 24 hours. No hourly bills, no long contracts.",
                    column: "Price",
                    // Optional overrides of the shared home wording in service-page.js.
                    head: "Your office",
                    tableLabel: "{label} prices by office size",
                    factors: [
                        { icon: "ruler", label: "Floor area" },
                        { icon: "calendar", label: "Visits per week" },
                        { icon: "layers", label: "Build-up & condition" },
                        { icon: "circle-plus", label: "Add-ons you pick" },
                    ],
                    rows: [
                        { home: "Small office", short: "Small", detail: "Up to 1,500 sq ft · up to 10 desks", time: "1–2 hrs a visit", price: "" },
                        { home: "Medium office", short: "Medium", detail: "Up to 4,000 sq ft · up to 30 desks", time: "2–3 hrs a visit", price: "", popular: true },
                        { home: "Large office", short: "Large", detail: "Over 4,000 sq ft", time: "Crew of 2–4", price: "" },
                        { home: "Studio, salon or shop", short: "Shop", detail: "Floors, glass & stations", time: "1–2 hrs a visit", price: "" },
                        { home: "Clinic or practice", short: "Clinic", detail: "Restrooms & waiting rooms", time: "2–3 hrs a visit", price: "" },
                    ],
                    addons: [
                        { label: "Carpet shampoo", price: "quote" },
                        { label: "Interior windows", price: "+$45" },
                        { label: "Fridge clear-out", price: "+$35" },
                        { label: "Supplies restock", price: "at cost" },
                    ],
                },
                reviews: { count: "50+", plural: "local offices" },
                related: ["standard", "deep", "airbnb"],
            },
        },
    ],
    addons: {
        title: "Popular add-ons",
        items: [
            { label: "Inside fridge", icon: "refrigerator", price: "+$35" },
            { label: "Inside oven", icon: "cooking-pot", price: "+$35" },
            { label: "Interior windows", icon: "app-window", price: "+$45" },
            { label: "Laundry & folding", short: "Laundry", icon: "shirt", price: "+$25" },
            { label: "Inside cabinets", short: "Cabinets", icon: "archive", price: "+$40" },
        ],
    },
};

/* ============================ "From" prices ============================ */
for (const item of services.items) {
    const prices = item.page.price.rows.map((row) => row.price).filter(Boolean);
    item.price = prices.length ? prices.reduce((low, price) => (dollars(price) < dollars(low) ? price : low)) : "";
    item.page.seoDescription = item.page.seoDescription.replaceAll("{from}", item.price);
}
// The lowest price of any service ("prices from $103" on the services overview).
export const lowestPrice = services.items
    .map((item) => item.price)
    .filter(Boolean)
    .reduce((low, price) => (dollars(price) < dollars(low) ? price : low));

/* ============================ Plans ============================ */
// The plans price the popular standard row (a 3-bed home): one-time at full price, then less each visit.
const planPrice = standardRows.find((row) => row.popular).price;
// The one-time, bi-weekly and weekly plans for a 3-bed, 2-bath standard clean (prices from standardRows) (src/components/PricePlans.astro):
// the homepage and the services overview show them. `frequency` matches a quoteForm frequency value.
export const plans = {
    // The quote form opens with this service chosen.
    service: "standard",
    switcherLabel: "Show a plan",
    // Phones (plan choices): read by screen readers on each plan's choice button.
    pickLabel: "Choose {name}",
    popular: "Most popular",
    was: "Was",
    perVisit: "per visit",
    items: [
        {
            frequency: "once",
            name: "One-time clean",
            tab: "One-time",
            // Phones list the plans as choices: this line sits under the name.
            note: "A one-off reset",
            price: planPrice,
            description: "A one-off reset before guests arrive or after a busy month.",
            features: [
                "Full top-to-bottom standard clean",
                "All supplies & equipment included",
                "Kitchen & bathrooms sanitised",
                "24-hour free re-clean guarantee",
            ],
            cta: "Book one-time",
        },
        {
            frequency: "biweekly",
            name: "Bi-weekly",
            tab: "Bi-weekly",
            note: "Save 20% every visit",
            price: off(planPrice, recurringDiscount),
            was: planPrice,
            save: "save 20%",
            tabSave: "−20%",
            featured: true,
            description: "Our most-booked plan: a consistently clean home, every other week.",
            features: [
                "Everything in One-time",
                "The same cleaner every visit",
                "Priority scheduling",
                "Skip or pause anytime, free",
            ],
            cta: "Book bi-weekly",
        },
        {
            frequency: "weekly",
            name: "Weekly",
            tab: "Weekly",
            note: "Save 25% · our lowest price",
            price: off(planPrice, 25),
            was: planPrice,
            save: "save 25%",
            tabSave: "−25%",
            description: "For busy families and pet owners who want it always fresh.",
            features: [
                "Everything in Bi-weekly",
                "Our lowest price per visit",
                "A free add-on every month",
                "Holiday & weekend priority",
            ],
            cta: "Book weekly",
        },
    ],
};

// The address of a service's page.
export const servicePath = (item) => `/services/${item.slug}/`;
