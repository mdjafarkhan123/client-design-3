/**
 * beforeafter.js
 * Before & after: drag the split with a pointer, or focus the slider and use the arrow keys
 * (a range input). Every [data-compare] on the page works on its own: the service pages' results
 * section (whose list of homes swaps the photo pair, the caption and the button below) and the
 * homepage's Our work tiles (CompareTile). Without scripts each shows a fixed 50% split.
 * Loaded when the results or work section approaches the viewport.
 */

export function init() {
    document.querySelectorAll("[data-compare]").forEach(setup);
}

function setup(compare) {
    if (compare.dataset.compareReady) return;
    compare.dataset.compareReady = "true";

    const range = compare.querySelector("[data-compare-range]");
    const pairs = [...compare.querySelectorAll("[data-compare-pair]")];
    const section = compare.closest(".results");

    const setPosition = (value) => {
        const position = Math.min(100, Math.max(0, value));
        compare.style.setProperty("--position", `${position}%`);
        if (range) range.value = String(Math.round(position));
    };

    /* ---------- Drag ---------- */
    let dragging = false;
    const fromPointer = (event) => {
        const rect = compare.getBoundingClientRect();
        setPosition(((event.clientX - rect.left) / rect.width) * 100);
    };

    compare.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        // Stops the browser dragging the photo itself, which would cancel the pointer.
        event.preventDefault();
        dragging = true;
        compare.setPointerCapture(event.pointerId);
        fromPointer(event);
    });
    compare.addEventListener("pointermove", (event) => {
        if (dragging) fromPointer(event);
    });
    const stop = () => {
        dragging = false;
    };
    compare.addEventListener("pointerup", stop);
    compare.addEventListener("dragstart", (event) => event.preventDefault());
    compare.addEventListener("pointercancel", stop);

    /* ---------- Keyboard (range input) ---------- */
    if (range) {
        range.hidden = false;
        range.addEventListener("input", () => setPosition(Number(range.value)));
    }
    compare.classList.add("is-ready");

    /* ---------- Homes list ---------- */
    const casesWrap = section?.querySelector("[data-compare-cases]");
    const buttons = casesWrap ? [...casesWrap.querySelectorAll("[data-case]")] : [];
    if (!buttons.length || buttons.length !== pairs.length) return;

    const meta = section.querySelector("[data-compare-meta]");
    const cta = section.querySelector(".results__cta");
    const ctaText = cta?.querySelector(".btn__text");

    const show = (index) => {
        const button = buttons[index];
        buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
        pairs.forEach((pair, i) => {
            pair.hidden = i !== index;
        });
        if (meta) meta.textContent = button.dataset.caseMeta;
        if (cta) cta.dataset.quoteService = button.dataset.caseService;
        if (ctaText) ctaText.textContent = button.dataset.caseCta;
        setPosition(50);
    };

    buttons.forEach((button, index) => button.addEventListener("click", () => show(index)));
    casesWrap.hidden = false;
}
