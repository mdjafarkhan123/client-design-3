/**
 * reviewlist.js
 * Reviews page: the service chips filter the review wall, and "Show more" reveals the next reviews a page at a
 * time. The chips are buttons with aria-pressed, so they work by keyboard; a hidden status line announces how
 * many reviews show. Without scripts the chips and button stay hidden and every review shows.
 * Loaded when the review list approaches the viewport; does nothing on pages without it.
 */

const fill = (text, values) =>
    Object.entries(values).reduce((out, [key, value]) => out.replaceAll(`{${key}}`, String(value)), text);

export function init() {
    const bar = document.querySelector("[data-review-filters]");
    const wall = document.querySelector("[data-review-wall]");
    const more = document.querySelector("[data-review-more]");
    if (!bar || !wall || !more) return;

    const chips = [...bar.querySelectorAll("[data-review-filter]")];
    const items = [...wall.querySelectorAll("[data-review-service]")];
    const moreText = more.querySelector("[data-review-more-text]");
    const showing = document.querySelector("[data-review-showing]");
    const status = document.querySelector("[data-review-status]");
    // Phones get their own, smaller page (`data-review-page-phone`).
    const phone = window.matchMedia("(max-width: 767.98px)").matches;
    const pageSize = Number((phone && more.dataset.reviewPagePhone) || more.dataset.reviewPage) || 12;

    let filter = "all";
    let shown = pageSize;

    const matching = () => items.filter((item) => filter === "all" || item.dataset.reviewService === filter);

    // Shows the first `shown` matching reviews and updates the button and the count line.
    const render = () => {
        const list = matching();
        items.forEach((item) => (item.hidden = true));
        list.slice(0, shown).forEach((item) => (item.hidden = false));

        const visible = Math.min(shown, list.length);
        const remaining = list.length - visible;
        more.hidden = remaining <= 0;
        if (moreText) moreText.textContent = fill(more.dataset.reviewMoreLabel, { n: Math.min(pageSize, remaining) });
        if (showing) showing.textContent = fill(showing.dataset.reviewShowingLabel, { shown: visible, total: list.length });
        return { list, visible };
    };

    const announce = (visible, total) => {
        if (!status) return;
        const active = chips.find((chip) => chip.dataset.reviewFilter === filter);
        status.textContent = fill(status.dataset.reviewStatusLabel, {
            shown: visible,
            total,
            service: active?.dataset.reviewName ?? "",
        }).replace(/\s+/g, " ");
    };

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            filter = chip.dataset.reviewFilter;
            shown = pageSize;
            chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
            const { list, visible } = render();
            announce(visible, list.length);
        });
    });

    // Focus moves to the first newly shown review, so keyboard users carry on reading where the new ones start.
    more.addEventListener("click", () => {
        const before = shown;
        shown += pageSize;
        const { list, visible } = render();
        const first = list[before];
        if (first) {
            first.tabIndex = -1;
            first.focus();
        }
        announce(visible, list.length);
    });

    bar.hidden = false;
    render();
}
