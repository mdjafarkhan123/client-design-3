/**
 * areas.js
 * Service-area cities, map dots and the ZIP codes the ZIP check accepts.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { listWords } from "../../../src/data/format.js";

/* ============================ Crew bases ============================ */
// Where each crew starts its day. `city` is the base's town (its map dot becomes a base pill); `covers` are the
// cities it serves; `drive` is its average drive. A client may have one base or several.
// The base in the home city sits in the middle of the map. Placeholders: write for each client.
export const crewBases = [
    {
        name: "Denver base",
        crew: "Central crew",
        city: "Denver",
        covers: ["Denver", "Aurora", "Englewood", "Westminster"],
        drive: "10 min",
    },
    {
        name: "Lakewood base",
        crew: "West crew",
        city: "Lakewood",
        covers: ["Lakewood", "Golden", "Arvada"],
        drive: "12 min",
    },
    {
        name: "Centennial base",
        crew: "South crew",
        city: "Centennial",
        covers: ["Centennial", "Littleton", "Highlands Ranch", "Parker"],
        drive: "15 min",
    },
];

// The crew bases' towns, for copy such as "Local crews based in Denver, Lakewood and Centennial".
export const baseCities = crewBases.map((base) => base.city);

/* ============================ Service areas ============================ */
// `cities` are the chips; `zips` are the ZIP codes the ZIP check accepts (placeholders — replace per client).
// Map dots sit at x / y percent of the map; `phone` positions are used on phones, which show fewer dots.
export const serviceAreas = {
    eyebrow: "Service areas",
    title: "Proudly cleaning across",
    accent: publicSite.areaName,
    description: `Local crews based in ${listWords(baseCities)} — so your cleaner is never far away.`,
    mapLabel: `Map of our ${publicSite.areaName} service area`,
    center: `${publicSite.city}, ${publicSite.region}`,
    cities: [
        "Denver",
        "Aurora",
        "Lakewood",
        "Littleton",
        "Englewood",
        "Arvada",
        "Westminster",
        "Golden",
        "Centennial",
        "Highlands Ranch",
        "Parker",
    ],
    dots: [
        { city: "Arvada", x: 34.8, y: 28.1, phone: { x: 20.4, y: 21 } },
        { city: "Westminster", x: 64.3, y: 16, phone: { x: 69.1, y: 14.4 } },
        { city: "Aurora", x: 81.3, y: 45.3, phone: { x: 83.2, y: 50.2 } },
        { city: "Lakewood", x: 19.8, y: 54, phone: { x: 15.9, y: 62.7 } },
        { city: "Golden", x: 13.1, y: 35 },
        { city: "Englewood", x: 61.8, y: 69.5 },
        { city: "Littleton", x: 32, y: 78.1, phone: { x: 29.5, y: 86 } },
        { city: "Centennial", x: 76.7, y: 83.3, phone: { x: 72.8, y: 81.9 } },
        { city: "Highlands Ranch", x: 53.2, y: 91.9 },
    ],
    zip: {
        label: "Not sure if we cover you?",
        field: "Enter your ZIP code",
        button: "Check",
        error: "Enter your 5-digit ZIP code.",
        // {zip} and {city} are filled in.
        covered: "Good news — we clean in {zip} ({city}).",
        coveredCta: "Get my price",
        // Not on the list: invite a call rather than turn the visitor away.
        notCovered: "We don't list {zip} yet, but we may still be able to help. Call or text us to check.",
        notCoveredCta: "Call to check",
        // City name for each ZIP code; ranges are written as [from, to].
        codes: [
            { city: "Denver", zips: [[80202, 80239], 80246, 80247, 80249, 80264, 80290] },
            { city: "Aurora", zips: [[80010, 80019], 80045, 80247] },
            { city: "Lakewood", zips: [80214, 80215, [80226, 80228], [80232, 80235]] },
            { city: "Littleton", zips: [[80120, 80130]] },
            { city: "Englewood", zips: [80110, 80113] },
            { city: "Arvada", zips: [[80002, 80007]] },
            { city: "Westminster", zips: [80020, 80021, 80030, 80031, 80035, 80234] },
            { city: "Golden", zips: [[80401, 80403]] },
            { city: "Centennial", zips: [80111, 80112, 80015, 80016] },
            { city: "Highlands Ranch", zips: [80126, 80129, 80130] },
            { city: "Parker", zips: [80134, 80138] },
        ],
    },
};

// Labels on the drawn map (src/components/AreaMap.astro) when it shows the crew bases.
export const areaMap = {
    legend: { base: "Crew base", city: "City we clean" },
    // Read by screen readers. {area} and {count} are filled in.
    basesLabel: "Map of our {area} service area with our {count} crew bases",
};

/* ============================ City entries ============================ */
// One entry per city with its own card on the areas overview; an entry with a `page` also gets an area page.
// `image` names a photo in trades/<trade>/images/areas/ (the card and the area page hero); `neighbourhoods` lists
// the neighbourhoods (the card shows the first four, then `more`, or how many others the list holds); `note`
// says where the city sits ("East metro"), shown under its links; `lead` opens the card's text.
// `page` is the area page's own copy ({from} in `description` is the lowest service price): it must read as written for that city (see docs/plans areas.md).
// `homes` is how many homes there this week; `drive` the crew's drive to this city, shown in the hero (defaults
// to its crew base's average drive); `nearby` the neighbouring area pages with their drive from this city. Questions tagged "area:<city>" are in questions.js.
// Cities in serviceAreas.cities without an entry are listed as plain chips.
// Placeholders for the Denver suburbs: write for each client.
export const cityEntries = [
    {
        city: "Denver",
        image: "denver",
        lead: "Our home city.",
        neighbourhoods: ["Capitol Hill", "Washington Park", "Highland", "Stapleton"],
        more: 20,
        note: "Home base",
    },
    {
        city: "Aurora",
        image: "aurora",
        neighbourhoods: [
            "Saddle Rock",
            "Tallyn's Reach",
            "Southshore",
            "Heather Gardens",
            "Murphy Creek",
            "Hoffman Heights",
            "Del Mar",
            "Mission Viejo",
            "Seven Hills",
            "Aurora Highlands",
            "Painted Prairie",
        ],
        note: "East metro",
        page: {
            description:
                "House cleaning in Aurora, CO from {from}: standard, deep and move-out cleans from Saddle Rock to Southshore. Same-week visits, no travel fee. Free quote by text.",
            hero: "Trusted house cleaning for Aurora homes, from Saddle Rock to Hoffman Heights. Our crew is based 10 minutes away, so same-week visits are normal.",
            homes: 28,
            drive: "10 min",
            intro: [
                "We clean around 40 Aurora homes every week: townhomes in Heather Gardens, family homes in Saddle Rock and new builds out by Southshore.",
                "Our Aurora crew starts the day 10 minutes away, so most clients get a visit the same week — and the same cleaner comes back every time.",
            ],
            nearby: {
                description: "Our east and south metro crews cover the cities around Aurora too, at the same prices.",
                cities: [
                    { city: "Centennial", drive: "15 min" },
                    { city: "Littleton", drive: "25 min" },
                    { city: "Lakewood", drive: "30 min" },
                    { city: "Highlands Ranch", drive: "25 min" },
                    { city: "Denver", drive: "15 min" },
                ],
            },
        },
    },
    {
        city: "Lakewood",
        image: "lakewood",
        neighbourhoods: [
            "Belmar",
            "Green Mountain",
            "Bear Creek",
            "Lakewood Heights",
            "Union Square",
            "Glennon Heights",
            "Morse Park",
            "Eiber",
            "Westland",
            "Foothills",
        ],
        note: "West metro",
        page: {
            description:
                "House cleaning in Lakewood, CO from {from}: weekly, deep and move-out cleans from Belmar to Green Mountain, by a crew based in Lakewood. Free quote by text.",
            hero: "Trusted house cleaning for Lakewood homes, from Belmar to Green Mountain. Our west crew is based in Lakewood itself, so same-week visits are normal.",
            homes: 24,
            drive: "12 min",
            intro: [
                "We clean around 30 Lakewood homes every week: lofts and townhomes near Belmar, ranch homes in Lakewood Heights and bigger houses up on Green Mountain.",
                "Our west crew starts the day here in Lakewood, about 12 minutes from most streets. Pets, stairs and steep hillside driveways are all part of a normal week.",
            ],
            nearby: {
                description: "Our west and central crews cover the cities around Lakewood too, at the same prices.",
                cities: [
                    { city: "Littleton", drive: "20 min" },
                    { city: "Centennial", drive: "25 min" },
                    { city: "Highlands Ranch", drive: "30 min" },
                    { city: "Aurora", drive: "30 min" },
                    { city: "Denver", drive: "15 min" },
                ],
            },
        },
    },
    {
        city: "Littleton",
        image: "littleton",
        neighbourhoods: [
            "Downtown Littleton",
            "Columbine Valley",
            "Ken Caryl",
            "Southbridge",
            "Columbine",
            "Bow Mar",
            "Littleton Village",
            "Polo Reserve",
            "Woodlawn",
        ],
        note: "South metro",
        page: {
            description:
                "House cleaning in Littleton, CO from {from}: weekly, deep and move-out cleans for historic and family homes, Downtown to Ken Caryl. Free quote by text.",
            hero: "Trusted house cleaning for Littleton homes, from Downtown Littleton to Ken Caryl. Our south crew is based 15 minutes away, so same-week visits are normal.",
            homes: 21,
            drive: "15 min",
            intro: [
                "We clean around 25 Littleton homes every week: older houses near Main Street, split-levels in Columbine and newer family homes out in Ken Caryl.",
                "Older homes mean original woodwork, radiators and narrow stairs, and our south crew knows how to look after them. They start the day 15 minutes away, in Centennial.",
            ],
            nearby: {
                description: "Our south and west crews cover the cities around Littleton too, at the same prices.",
                cities: [
                    { city: "Centennial", drive: "15 min" },
                    { city: "Highlands Ranch", drive: "15 min" },
                    { city: "Lakewood", drive: "20 min" },
                    { city: "Aurora", drive: "25 min" },
                    { city: "Denver", drive: "25 min" },
                ],
            },
        },
    },
    {
        city: "Centennial",
        image: "centennial",
        neighbourhoods: [
            "Willow Creek",
            "Cherry Knolls",
            "Piney Creek",
            "Southglenn",
            "Homestead",
            "Walnut Hills",
            "Heritage Greens",
            "Foxridge",
            "Smoky Hill",
        ],
        note: "South metro",
        page: {
            description:
                "House cleaning in Centennial, CO from {from}: weekly, deep and move-out cleans from Southglenn to Piney Creek, by a crew based in Centennial. Free quote by text.",
            hero: "Trusted house cleaning for Centennial homes, from Southglenn to Piney Creek. Our south crew is based right here in Centennial, so same-week visits are normal.",
            homes: 31,
            drive: "15 min",
            intro: [
                "We clean around 35 Centennial homes every week: family homes in Willow Creek and Cherry Knolls, townhomes by Southglenn and larger houses out in Piney Creek.",
                "Our south crew starts each day here in Centennial. Many clients work from home, so our cleaners work quietly around calls and leave your office until last.",
            ],
            nearby: {
                description: "Our south and central crews cover the cities around Centennial too, at the same prices.",
                cities: [
                    { city: "Highlands Ranch", drive: "10 min" },
                    { city: "Littleton", drive: "15 min" },
                    { city: "Aurora", drive: "15 min" },
                    { city: "Lakewood", drive: "25 min" },
                    { city: "Denver", drive: "25 min" },
                ],
            },
        },
    },
    {
        city: "Highlands Ranch",
        image: "highlands-ranch",
        neighbourhoods: [
            "Northridge",
            "Eastridge",
            "Southridge",
            "Westridge",
            "Backcountry",
            "Firelight",
            "Town Center",
            "Redstone Park",
        ],
        note: "South metro",
        page: {
            description:
                "House cleaning in Highlands Ranch, CO from {from}: weekly, deep and move-out cleans across all four ridges and Backcountry. HOA-friendly crews. Free quote by text.",
            hero: "Trusted house cleaning for Highlands Ranch homes, from Northridge to Backcountry. Our south crew is based 15 minutes away, so same-week visits are normal.",
            homes: 26,
            drive: "15 min",
            intro: [
                "We clean around 30 Highlands Ranch homes every week: family homes across all four ridges, and the larger houses out in Backcountry.",
                "Most homes here sit in HOA communities, some behind a gate. Our crews are used to gate codes, quiet hours and parking rules, and start the day 15 minutes away in Centennial.",
            ],
            nearby: {
                description: "Our south crew covers the cities around Highlands Ranch too, at the same prices.",
                cities: [
                    { city: "Centennial", drive: "10 min" },
                    { city: "Littleton", drive: "15 min" },
                    { city: "Aurora", drive: "25 min" },
                    { city: "Lakewood", drive: "30 min" },
                    { city: "Denver", drive: "30 min" },
                ],
            },
        },
    },
];

// The crew base that covers a city, if any.
export const baseFor = (city) => crewBases.find((base) => base.covers.includes(city));

// Area pages: one per city entry with a `page`, except the home city, whose searches the homepage targets.
// A city without a page links to the areas overview, so no link ever leads to a missing page.
export const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const areaPages = cityEntries.filter((entry) => entry.page && entry.city !== publicSite.city);
export const areaPath = (city) => {
    if (city === publicSite.city) return "/";
    return areaPages.some((entry) => entry.city === city) ? `/areas/${slugify(city)}/` : "/areas/";
};
export const areaCities = publicSite.areas;

// Where each area city sits, shown under its link on service pages ("East metro · 80010–80019").
export const areaNote = (city) => cityEntries.find((entry) => entry.city === city)?.note ?? "";

// A city's main ZIP codes, from the ZIP check list: its first range when it starts with one ("80010–80019"),
// otherwise its lowest to highest code.
export const zipRange = (city) => {
    const entry = serviceAreas.zip.codes.find((item) => item.city === city);
    if (!entry) return "";
    const all = Array.isArray(entry.zips[0]) ? entry.zips[0] : entry.zips.flat();
    const low = Math.min(...all);
    const high = Math.max(...all);
    return low === high ? String(low) : `${low}–${high}`;
};
