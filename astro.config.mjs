import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";
import sitemap from "@astrojs/sitemap"; // Import the Astro sitemap integration
import buildChecks from "./src/integrations/build-checks.js";
import demoPaths from "./src/integrations/demo-paths.js";
import { useTrade } from "./src/integrations/trade.js";

// The trade this build shows: trades/<TRADE>/ (default "cleaning"). `TRADE=hvac npm run dev` previews another.
const trade = useTrade(process.env.TRADE);
// Demo builds (npm run build:demos) set DEMO_URL and serve each trade under /<trade>/; a client build sits at /.
const demo = Boolean(process.env.DEMO_URL);
const { publicSite } = await import("./src/data/client.js");

// https://astro.build/config
export default defineConfig({
    // Production URL for the sitemap and canonical links; set it in trades/<trade>/data/client.js (websiteUrl).
    site: publicSite.websiteUrl,
    base: demo ? `/${trade}` : "/",
    
    // Enable sitemap auto-generation on build
    integrations: [
        // Demos are noindex: no sitemap. Their root links get the /<trade> prefix after the build.
        ...(demo ? [demoPaths()] : []),
        ...(demo ? [] : [sitemap({
            // Pages kept out of Google: the Thank-you page (noindex) is only reached by sending the quote form.
            filter: (page) => !page.endsWith("/thank-you/"),
        })]),
        // Reskin warnings (never errors): services or cities removed but still tagged, article prices and quotes,
        // title and description lengths. See src/integrations/build-checks.js.
        buildChecks(),
    ],

    vite: {
        plugins: [yaml()],
        build: {
            cssCodeSplit: true,
        },
        css: {
            preprocessorOptions: {
                scss: {
                    // This tells Sass it can look in these folders automatically
                    loadPaths: ["./src/styles"],
                },
            },
        },
    },
});
