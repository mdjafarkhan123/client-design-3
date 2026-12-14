/**
 * our-work.js
 * Copy for the Our work page (/our-work/, src/pages/our-work.astro), in page order (our-work.md § Our work
 * page). The jobs themselves, with their photos and videos, are in trades/<trade>/data/jobs.js.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const { city } = publicSite;

export const ourWorkPage = {
    seo: {
        title: `House Cleaning Before & After Photos in ${city} | ${brand}`,
        description: `Real before and after photos and videos from ${city} homes we've cleaned: kitchens, bathrooms, move-outs and more, with how long each job took.`,
    },
    breadcrumb: "Our work",

    hero: {
        eyebrow: `Our work · ${city} metro`,
        title: `${city} homes we've cleaned,`,
        accent: "before & after.",
        description: "Every photo and video here is from a real job, taken by our crew on the day. Nothing staged, no stock photos.",
        // The job shown big under the heading, by its `id` in jobs.js: its before & after pair and its video.
        featured: "kitchen-capitol-hill",
        featuredLabel: "Featured job",
        // {title} and {area} are the job's; {place} is "Capitol Hill, Denver".
        featuredTitle: "{title} in {area}",
        drag: "Drag to compare",
    },

    // Every job with a video that plays, newest first, up to `limit`.
    videos: {
        eyebrow: "From the crew",
        title: "Watch the crew",
        accent: "at work.",
        description: "Short clips our cleaners film on real jobs: the real pace, the real products, no actors.",
        more: "More videos on Facebook",
        limit: 4,
        // Names the video row, which phones scroll sideways.
        label: "Crew videos",
        // The dots under the row on phones.
        dotsLabel: "Choose a crew video",
        dotLabel: "Show video {n}",
    },

    jobs: {
        eyebrow: "Every job",
        title: "Find a clean",
        accent: "like yours.",
        description:
            "Pick a service to see jobs like the one you need. Each shows the neighbourhood, how long it took and the photos our crew took on the day.",
        filtersLabel: "Show jobs for",
        all: "All jobs",
        sorted: "Newest first",
        // How many show before "Show more", and how many each press adds.
        pageSize: 9,
        // Phones (below 768px) show fewer at a time.
        phonePageSize: 4,
        // {n} is how many more the button shows.
        more: "Show {n} more jobs",
        moreOne: "Show 1 more job",
        // {shown} and {total} are filled in; the Facebook link follows.
        showing: "Showing {shown} of {total} jobs",
        facebook: "More on our Facebook page",
        newTab: "(opens in a new tab)",
        // Announced after a filter or "Show more"; {shown}, {total} and {service} are filled in.
        status: "Showing {shown} of {total} {service} jobs",
        // Card badges and the button that opens a job. {title} is the job's, {n} a count.
        video: "{length} video",
        photos: "{n} photos",
        timeLabel: "Time taken",
        placeLabel: "Where",
        open: "See every photo of {title}",
        openVideo: "Watch the video of {title}",
    },

    // The job window: every photo and the video, then a quote button.
    job: {
        close: "Close",
        // {service} is the job's service label, e.g. "Deep cleaning".
        cta: "Get a quote for {service}",
        photos: "Photos",
    },

    reviews: {
        title: "What they said",
        accent: "after",
        titleEnd: "we left.",
    },

    finalCta: {
        title: "Want results like these?",
    },
};
