/**
 * jobs.js
 * Real jobs the crew photographed or filmed. One list feeds the homepage's Our work section, the Our work page
 * (/our-work/) and each service page's before & after proof, so a job reads the same everywhere.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { services } from "./services.js";

/* ============================ Service tags ============================ */
// The short tag a job shows for its service: each service's `chip` in services.js (keys are its `service`).
export const serviceTags = Object.fromEntries(services.items.map((item) => [item.service, item.chip]));

/* ============================ Jobs ============================ */
// Newest first: the Our work page lists them in this order. `id` names the job where pages pick it (home.js
// work). `area` is the neighbourhood or town; `city` is added after it when different ("Wash Park, Denver").
// `serviceLabel` is the full service name in captions; `tab` is the job's short name in a service page's list
// of homes (defaults to `title`).
// `media` is a mixed list, in any order:
// - { type: "video", poster, title, length, filmedBy, src | url, alt }: `poster` is an image path under
//   src/assets/images/ without ".jpg". Add a video as `src` (a file name in trades/<trade>/videos/, plays on the
//   site) or `url` (the client's YouTube or Facebook link, opens there). Without either, the card shows the
//   poster and caption only, with no play button or length.
// - { type: "compare", before, after, alt: { before, after } }: a drag-to-compare photo pair.
// - { type: "photo", image, alt }: one after photo.
// Photos are AI placeholders written for Denver; the four homepage videos are free stock samples (originals in
// design-reference/videos-original/). Replace both with each client's own.
export const jobs = [
    {
        id: "kitchen-capitol-hill",
        title: "Kitchen deep clean",
        tab: "Kitchen",
        service: "deep",
        serviceLabel: "Deep cleaning",
        area: "Capitol Hill",
        city: "Denver",
        time: "3.5 hrs",
        cleaners: "2 cleaners",
        month: "March 2026",
        media: [
            {
                type: "video",
                poster: "work/video-kitchen-surfaces",
                title: "Disinfecting every kitchen surface",
                length: "0:10",
                filmedBy: "Ana",
                src: "kitchen-surfaces.mp4",
                alt: "A cleaner in a white protective suit wiping down a kitchen table",
            },
            {
                type: "compare",
                before: "results/kitchen-before",
                after: "results/kitchen-after",
                alt: {
                    before: "A kitchen counter covered in dirty dishes, pans and spills",
                    after: "The same kitchen with a clear, gleaming counter and sink",
                },
            },
        ],
    },
    {
        id: "oven-aurora",
        title: "Oven & range detail",
        tab: "Oven",
        service: "deep",
        serviceLabel: "Deep cleaning",
        area: "Aurora",
        city: "Aurora",
        time: "1 hr",
        cleaners: "1 cleaner",
        month: "March 2026",
        media: [
            {
                type: "compare",
                before: "work/oven-before",
                after: "work/oven-after",
                alt: {
                    before: "An open oven with burnt-on grease on the door, racks and floor",
                    after: "The same oven, its glass door, racks and inside wiped clean",
                },
            },
        ],
    },
    {
        id: "airbnb-lodo",
        title: "Airbnb turnover",
        service: "airbnb",
        serviceLabel: "Airbnb cleaning",
        area: "LoDo",
        city: "Denver",
        time: "2 hrs",
        cleaners: "1 cleaner",
        month: "March 2026",
        media: [
            {
                type: "video",
                poster: "work/video-floor-sweep",
                title: "A quick sweep before the next guests",
                length: "0:13",
                filmedBy: "Maya",
                src: "floor-sweep.mp4",
                alt: "A broom sweeping scraps of paper off a wooden floor",
            },
            {
                type: "photo",
                image: "work/airbnb-bedroom",
                alt: "A guest bedroom with a freshly made white bed and rolled towels waiting on the throw",
            },
        ],
    },
    {
        id: "office-rino",
        title: "Office kitchenette",
        service: "office",
        serviceLabel: "Office cleaning",
        area: "RiNo",
        city: "Denver",
        time: "2.5 hrs",
        cleaners: "2 cleaners",
        month: "March 2026",
        media: [
            {
                type: "compare",
                before: "work/office-before",
                after: "work/office-kitchenette",
                alt: {
                    before: "An office kitchenette counter piled with dirty mugs, plates and coffee spills",
                    after: "A spotless office kitchenette with a clean counter, sink and coffee machine",
                },
            },
        ],
    },
    {
        id: "moveout-highlands",
        title: "Move-out clean",
        tab: "Move-out",
        service: "move",
        serviceLabel: "Move-out cleaning",
        area: "Highlands",
        city: "Denver",
        time: "5 hrs",
        cleaners: "2 cleaners",
        month: "February 2026",
        media: [
            {
                type: "video",
                poster: "work/video-kitchen-vacuum",
                title: "Vacuuming the kitchen, corner to corner",
                length: "0:20",
                filmedBy: "Luis",
                src: "kitchen-vacuum.mp4",
                alt: "A cleaner vacuuming a kitchen floor in front of the oven and fridge",
            },
            {
                type: "compare",
                before: "results/moveout-before",
                after: "results/moveout-after",
                alt: {
                    before: "An empty bedroom with a dusty floor, trash bags and a dirty window",
                    after: "The same empty bedroom with a polished floor and a bright, clean window",
                },
            },
        ],
    },
    {
        id: "bathroom-wash-park",
        title: "Bathroom restoration",
        tab: "Bathroom",
        service: "deep",
        serviceLabel: "Deep cleaning",
        area: "Wash Park",
        city: "Denver",
        time: "2 hrs",
        cleaners: "1 cleaner",
        month: "February 2026",
        media: [
            {
                type: "compare",
                before: "results/bathroom-before",
                after: "results/bathroom-after",
                alt: {
                    before: "A bathroom with a grimy shower door, cluttered sink and towels on the floor",
                    after: "The same bathroom with a sparkling shower, clean sink and folded towels",
                },
            },
        ],
    },
    {
        id: "fridge-centennial",
        title: "Fridge clean-out",
        tab: "Fridge",
        service: "deep",
        serviceLabel: "Deep cleaning",
        area: "Centennial",
        city: "Centennial",
        time: "45 min",
        cleaners: "1 cleaner",
        month: "February 2026",
        media: [
            {
                type: "compare",
                before: "work/fridge-before",
                after: "work/fridge-after",
                alt: {
                    before: "A crammed fridge with old containers, spills and sticky shelves",
                    after: "The same fridge emptied, its shelves and drawers wiped clean",
                },
            },
        ],
    },
    {
        id: "shower-highlands-ranch",
        title: "Shower glass & tile",
        service: "recurring",
        serviceLabel: "Recurring cleaning",
        area: "Highlands Ranch",
        city: "Highlands Ranch",
        time: "1 hr",
        cleaners: "1 cleaner",
        month: "January 2026",
        media: [
            {
                type: "video",
                poster: "work/video-glass-spray",
                title: "Streak-free glass, spray to shine",
                length: "0:10",
                filmedBy: "Ana",
                src: "glass-spray.mp4",
                alt: "A cleaner spraying a tall glass panel before wiping it",
            },
            {
                type: "compare",
                before: "work/shower-before",
                after: "work/shower-after",
                alt: {
                    before: "A shower with hard-water spots on the glass and mould along the tile grout",
                    after: "The same shower with clear glass and bright white tile",
                },
            },
        ],
    },
    {
        id: "living-lakewood",
        title: "Living room refresh",
        tab: "Living room",
        service: "standard",
        serviceLabel: "Standard cleaning",
        area: "Lakewood",
        city: "Lakewood",
        time: "1.5 hrs",
        cleaners: "1 cleaner",
        month: "January 2026",
        media: [
            {
                type: "compare",
                before: "results/living-before",
                after: "results/living-after",
                alt: {
                    before: "A messy living room with toys, blankets and a cluttered coffee table",
                    after: "A tidy living room with a grey sofa, clear coffee table and freshly vacuumed rug",
                },
            },
        ],
    },
    {
        id: "kids-bedroom-littleton",
        title: "Kids' bedroom reset",
        tab: "Kids' room",
        service: "standard",
        serviceLabel: "Standard cleaning",
        area: "Littleton",
        city: "Littleton",
        time: "1 hr",
        cleaners: "1 cleaner",
        month: "January 2026",
        media: [
            {
                type: "compare",
                before: "work/kids-bedroom-before",
                after: "work/kids-bedroom-after",
                alt: {
                    before: "A child's bedroom with toys, clothes and books covering the floor",
                    after: "The same bedroom with a clear, vacuumed floor and a neatly made bed",
                },
            },
        ],
    },
];

/* ============================ Helpers ============================ */
export const jobById = (id) => {
    const job = jobs.find((entry) => entry.id === id);
    if (!job) throw new Error(`No job "${id}" in trades/<trade>/data/jobs.js`);
    return job;
};
export const jobPlace = (job) => (job.area === job.city ? job.area : `${job.area}, ${job.city}`);
export const jobMedia = (job, type) => job.media.find((item) => item.type === type);
// How many photos a job has: a before & after pair counts as two.
export const jobPhotoCount = (job) =>
    job.media.reduce((sum, item) => sum + (item.type === "compare" ? 2 : item.type === "photo" ? 1 : 0), 0);
// A job's video only counts when it plays (a file on the site or an outside link).
export const jobVideo = (job) => {
    const video = jobMedia(job, "video");
    return video && (video.src || video.url) ? video : undefined;
};
