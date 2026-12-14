import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog articles: one Markdown file per article in trades/<trade>/blog/ (read through the src/trade link) (blog.md in the plan).
// The file name is the address: house-cleaning-cost-denver.md → /blog/house-cleaning-cost-denver/.
// `image` is a photo in trades/<trade>/images/blog/, written relative to the Markdown file.
const blog = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/trade/blog" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            // A short name for the article's breadcrumb; the title when left out.
            crumb: z.string().optional(),
            // The search result text and the card's excerpt.
            description: z.string(),
            category: z.enum(["Pricing", "Guides", "Checklists"]),
            published: z.coerce.date(),
            updated: z.coerce.date().optional(),
            readTime: z.string(),
            image: image(),
            alt: z.string(),
            // Leave out for the company owner (publicSite.owner).
            author: z.string().optional(),
            // A service key from trades/<trade>/data/services.js; the article links to that service page.
            service: z.string().optional(),
            // The homepage's big card.
            featured: z.boolean().default(false),
        }),
});

export const collections = { blog };
