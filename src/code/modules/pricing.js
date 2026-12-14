/**
 * pricing.js
 * Phones and tablets: a segmented control shows one plan at a time (the featured plan first).
 * From desktop (1200px) up CSS shows all three plans and hides the control.
 * Plan choices (PricePlans `picker`): below 768px each plan has its own choice button instead, and `is-picking` on
 * the list makes CSS list every plan and open the chosen one. Both controls pick the same plan.
 * Without scripts every plan is listed.
 * Loaded when the plans (src/components/PricePlans.astro) approach the viewport.
 */

export function init() {
    const switcher = document.querySelector("[data-plan-switcher]");
    if (!switcher) return;

    const tabs = [...switcher.querySelectorAll("[data-plan]")];
    const cards = [...document.querySelectorAll("[data-plan-card]")];
    if (!tabs.length || tabs.length !== cards.length) return;
    const picks = cards.map((card) => card.querySelector("[data-plan-pick]")).filter(Boolean);
    const hasPicks = picks.length === cards.length;

    const show = (index) => {
        tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === index)));
        if (hasPicks) picks.forEach((pick, i) => pick.setAttribute("aria-pressed", String(i === index)));
        cards.forEach((card, i) => card.classList.toggle("is-current", i === index));
    };

    tabs.forEach((tab, index) => tab.addEventListener("click", () => show(index)));
    picks.forEach((pick, index) => pick.addEventListener("click", () => show(index)));

    const list = cards[0].parentElement;
    const featured = cards.findIndex((card) => card.hasAttribute("data-featured"));
    show(featured >= 0 ? featured : 0);
    list.classList.add("is-switching");

    // Phones with plan choices: `is-picking` lists every plan and the choice buttons replace the switcher.
    const wide = window.matchMedia("(min-width: 768px)");
    const layout = () => {
        const picking = hasPicks && !wide.matches;
        list.classList.toggle("is-picking", picking);
        picks.forEach((pick) => (pick.hidden = !picking));
        switcher.hidden = picking;
    };
    layout();
    wide.addEventListener("change", layout);
}
