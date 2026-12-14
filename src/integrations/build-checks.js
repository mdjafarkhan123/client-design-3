/**
 * build-checks.js
 * Reskin checks run by `npm run build` (astro.config.mjs). They only warn, never stop the build: each warning
 * names something a reskin usually forgets. RESKIN.md lists them.
 *
 * Before the build (data and Markdown):
 * - a job, review, question or service link tagged with a service that services.js no longer has;
 * - a question tagged "area:<city>" for a city not in serviceAreas.cities;
 * - an article price ("$189") that no data file has, and an article quote signed by someone other than the owner.
 * After the build (the pages):
 * - an indexed page whose title is over 60 characters, whose description is outside 70–165, or whose title or
 *   description another page already uses.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const titleMax = 60;
const descriptionRange = [70, 165];
// "$189", "$1,000".
const price = /\$\d+(?:,\d{3})*/g;

const decode = (text) =>
    text
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">");

// Every value in an object tree, with its path ("services.items.2.page.related.0").
function* walk(value, trail = []) {
    if (value && typeof value === "object") {
        for (const [key, item] of Object.entries(value)) yield* walk(item, [...trail, key]);
    } else {
        yield [trail, value];
    }
}

async function dataChecks(root, warn) {
    // The client facts in src/data and the current trade.s files (src/trade/data, a link to trades/<trade>/data).
    const modules = {};
    for (const folder of ["src/data", "src/trade/data"]) {
        const dataDir = path.join(root, folder);
        for (const file of fs.readdirSync(dataDir).filter((name) => name.endsWith(".js"))) {
            modules[`${folder}/${file}`] = await import(path.join(dataDir, file));
        }
    }
    const { services } = modules["src/trade/data/services.js"];
    const { serviceAreas } = modules["src/trade/data/areas.js"];
    const { publicSite } = modules["src/data/client.js"];
    const serviceKeys = new Set(services.items.map((item) => item.service));
    const cities = new Set(serviceAreas.cities);
    const prices = new Set();

    for (const [file, exports] of Object.entries(modules)) {
        for (const [trail, value] of walk(exports)) {
            if (typeof value !== "string") continue;
            const key = trail[trail.length - 1];
            const parent = trail[trail.length - 2];
            const where = `${file} ${trail.join(".")}`;
            for (const match of value.matchAll(price)) prices.add(match[0]);
            // `service: "airbnb"`, `related: ["airbnb"]` and `on: ["service:airbnb"]` must name a service.
            // A service key is a lower-case word ("move"); copy under a key named `service` is skipped.
            const isKey = /^[a-z][a-z-]*$/.test(value);
            const inList = /^\d+$/.test(String(key));
            if (((key === "service" && isKey) || (parent === "related" && inList)) && !serviceKeys.has(value)) {
                warn(`${where}: "${value}" is not a service in services.js`);
            }
            if (parent === "on" && value.startsWith("service:") && !serviceKeys.has(value.slice(8))) {
                warn(`${where}: "${value}" is not a service in services.js`);
            }
            if (parent === "on" && value.startsWith("area:") && !cities.has(value.slice(5))) {
                warn(`${where}: "${value}" is not a city in serviceAreas.cities`);
            }
        }
    }

    const blogDir = path.join(root, "src/trade/blog");
    for (const file of fs.readdirSync(blogDir).filter((name) => name.endsWith(".md"))) {
        const text = fs.readFileSync(path.join(blogDir, file), "utf8");
        const unknown = [...new Set([...text.matchAll(price)].map((match) => match[0]))].filter((price) => !prices.has(price));
        if (unknown.length) warn(`src/trade/blog/${file}: prices not in the trade data files, check they still match: ${unknown.join(", ")}`);
        for (const match of text.matchAll(/^>\s*—\s*([^,\n]+)/gm)) {
            const name = match[1].trim();
            if (name !== publicSite.owner) warn(`src/trade/blog/${file}: quote signed "${name}", but the owner is ${publicSite.owner}`);
        }
    }
}

function pageChecks(dist, warn) {
    const pages = [];
    const visit = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) visit(full);
            else if (entry.name.endsWith(".html")) pages.push(full);
        }
    };
    visit(dist);
    const seen = { title: new Map(), description: new Map() };
    for (const file of pages.sort()) {
        const html = fs.readFileSync(file, "utf8");
        if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
        const page = `/${path.relative(dist, file).replace(/index\.html$/, "")}`;
        const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
        const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
        if (title.length > titleMax) warn(`${page}: title is ${title.length} characters (keep it under ${titleMax}): ${title}`);
        if (description.length < descriptionRange[0] || description.length > descriptionRange[1]) {
            warn(`${page}: description is ${description.length} characters (keep it ${descriptionRange.join("–")})`);
        }
        for (const [kind, text] of [["title", title], ["description", description]]) {
            if (seen[kind].has(text)) warn(`${page}: same ${kind} as ${seen[kind].get(text)}`);
            else seen[kind].set(text, page);
        }
    }
}

export default function buildChecks() {
    let root;
    return {
        name: "build-checks",
        hooks: {
            "astro:config:done": ({ config }) => {
                root = fileURLToPath(config.root);
            },
            "astro:build:start": async ({ logger }) => {
                await dataChecks(root, (text) => logger.warn(text));
            },
            "astro:build:done": ({ dir, logger }) => {
                pageChecks(fileURLToPath(dir), (text) => logger.warn(text));
            },
        },
    };
}
