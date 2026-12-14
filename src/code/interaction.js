/**
 * interaction.js
 * Orchestrator — the only file that loads immediately.
 * Everything else is imported dynamically on demand.
 *
 * Loading strategy:
 *  1. menu.js          → immediate (tiny, must work before interaction)
 *     quoteform.js     → immediate (hero form and every quote button)
 *     thankyou.js      → immediate (Thank-you page heading)
 *  2. animation.js     → on first user interaction OR after 10s
 *  3. lazy.js          → on first user interaction OR after 10s
 *  4. Section modules  → when their section is 200px from the viewport
 */

// ─────────────────────────────────────────────
// 1. MOBILE MENU — loads immediately, it's ~20 lines
// ─────────────────────────────────────────────
import { initMobileMenu } from "./modules/menu.js";
initMobileMenu();

// The quote form sits in the hero and every quote button opens it,
// so it must work from the first tap.
import { initQuoteForm } from "./modules/quoteform.js";
initQuoteForm();

// Thank-you page: the visitor's name and contact way, before they read the heading.
import { initThankYou } from "./modules/thankyou.js";
initThankYou();

// ─────────────────────────────────────────────
// 2. CORE (Lenis + GSAP + lazy load)
//    Triggered by first interaction or 10s timeout
// ─────────────────────────────────────────────
let coreLoaded = false;
let coreTimeoutId;

async function loadCore() {
    if (coreLoaded) return;
    coreLoaded = true;

    // Cancel the 10s timeout if interaction fired first
    clearTimeout(coreTimeoutId);

    // Remove all remaining event listeners — only the
    // fired event was removed by once:true, the rest stay
    CORE_EVENTS.forEach((e) => window.removeEventListener(e, loadCore));

    try {
        const [animationModule, lazyModule] = await Promise.all([
            import("./modules/animation.js"),
            import("./modules/lazy.js"),
        ]);
        animationModule.init();
        lazyModule.init();
    } catch (err) {
        console.error("[core] Failed to load:", err);
    }
}

const CORE_EVENTS = [
    "scroll",
    "mousemove",
    "mousedown",
    "touchstart",
    "keydown",
];

CORE_EVENTS.forEach((e) =>
    window.addEventListener(e, loadCore, { once: true, passive: true }),
);

// Fallback — load after 10s even with no interaction
coreTimeoutId = setTimeout(() => {
    CORE_EVENTS.forEach((e) => window.removeEventListener(e, loadCore));
    loadCore();
}, 10000);

// ─────────────────────────────────────────────
// 3. SECTION MODULES — each loads when its section
//    is 200px from entering the viewport
// ─────────────────────────────────────────────
const SECTION_MODULES = {
    ".services": () => import("./modules/serviceslider.js"),
    ".results": () => import("./modules/beforeafter.js"),
    // Homepage Our work: before & after tiles and the video dialog.
    ".work": () =>
        Promise.all([import("./modules/beforeafter.js"), import("./modules/videos.js")]).then((modules) => ({
            init: () => modules.forEach((module) => module.init()),
        })),
    // Our work page: the featured job under the hero, the crew videos, and the job list (filters, "Show more"
    // and each job's window, whose photos and video need the other two modules).
    ".work-feature": () =>
        Promise.all([import("./modules/beforeafter.js"), import("./modules/videos.js")]).then((modules) => ({
            init: () => modules.forEach((module) => module.init()),
        })),
    ".crew-videos": () => import("./modules/videos.js"),
    ".work-list": () =>
        Promise.all([
            import("./modules/ourwork.js"),
            import("./modules/beforeafter.js"),
            import("./modules/videos.js"),
        ]).then((modules) => ({
            init: () => modules.forEach((module) => module.init()),
        })),
    ".plans": () => import("./modules/pricing.js"),
    ".reviews": () => import("./modules/reviews.js"),
    // Reviews page: service filter chips and "Show more".
    ".review-list": () => import("./modules/reviewlist.js"),
    // Every ZipCheck on the page (homepage areas, areas overview hero, area pages).
    ".zip-check": () => import("./modules/zipcheck.js"),
    // Careers: the apply form, and each role's "Apply" link ticking its role. Visitors may jump straight to
    // the form, so either section loads it.
    ".roles": () => import("./modules/careerform.js"),
    ".job-form": () => import("./modules/careerform.js"),
    ".faq": () => import("./modules/accordion.js"),
    // Article page: marks the section being read in "In this article".
    ".article-toc": () => import("./modules/articletoc.js"),
    ".footer": () => import("./modules/footer.js"),
    // Dots under phone swipe rows (homepage videos and later rows); one load sets up every row on the page.
    // The row is watched, not its dots: they stay hidden until the module runs.
    "[data-swipe-track]": () => import("./modules/swipedots.js"),
    // Phone tabs that show one panel at a time (service pages: rooms, home sizes); one load sets up all of them.
    // A panel is watched, not the buttons: they stay hidden until the module runs.
    "[data-switch-panel]": () => import("./modules/switcher.js"),
};

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach(async (entry) => {
            if (!entry.isIntersecting) return;

            const selector = entry.target.dataset.lazyModule;
            const loader = SECTION_MODULES[selector];

            if (!loader) return;

            sectionObserver.unobserve(entry.target);

            try {
                const module = await loader();
                module.init?.();
            } catch (err) {
                console.error(
                    `[section] Failed to load module for ${selector}:`,
                    err,
                );
            }
        });
    },
    { rootMargin: "200px" },
);

// Attach observer to each section that has a module
Object.keys(SECTION_MODULES).forEach((selector) => {
    const el = document.querySelector(selector);
    if (el) {
        el.dataset.lazyModule = selector;
        sectionObserver.observe(el);
    }
});
