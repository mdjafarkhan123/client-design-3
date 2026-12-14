/**
 * ourwork.js
 * Our work page: the service chips filter the jobs, "Show more" reveals the next jobs a page at a time, and a
 * job's title or video badge opens its window (a <dialog>) with every photo and the video. The chips are
 * buttons with aria-pressed, so they work by keyboard; a hidden status line announces how many jobs show.
 * An address such as /our-work/?service=deep (the service pages' "All deep clean jobs" link) starts on that
 * service. Without scripts the chips and button stay hidden and every job shows.
 * Loaded when the job list approaches the viewport; does nothing on pages without it.
 */

const fill = (text, values) =>
    Object.entries(values).reduce((out, [key, value]) => out.replaceAll(`{${key}}`, String(value)), text);

export function init() {
    if (init.done) return;
    init.done = true;
    setupDialogs();

    const bar = document.querySelector("[data-work-filters]");
    const grid = document.querySelector("[data-work-grid]");
    const more = document.querySelector("[data-work-more]");
    if (!bar || !grid || !more) return;

    const chips = [...bar.querySelectorAll("[data-work-filter]")];
    const items = [...grid.querySelectorAll("[data-work-service]")];
    const moreText = more.querySelector("[data-work-more-text]");
    const showing = document.querySelector("[data-work-showing]");
    const status = document.querySelector("[data-work-status]");
    // Phones get their own, smaller page (`data-work-page-phone`).
    const phone = window.matchMedia("(max-width: 767.98px)").matches;
    const pageSize = Number((phone && more.dataset.workPagePhone) || more.dataset.workPage) || 9;

    let filter = "all";
    let shown = pageSize;

    const matching = () => items.filter((item) => filter === "all" || item.dataset.workService === filter);

    // Shows the first `shown` matching jobs and updates the button and the count line.
    const render = () => {
        const list = matching();
        items.forEach((item) => (item.hidden = true));
        list.slice(0, shown).forEach((item) => (item.hidden = false));

        const visible = Math.min(shown, list.length);
        const next = Math.min(pageSize, list.length - visible);
        more.hidden = next <= 0;
        if (moreText) {
            moreText.textContent = next === 1 ? more.dataset.workMoreOne : fill(more.dataset.workMoreLabel, { n: next });
        }
        if (showing) showing.textContent = fill(showing.dataset.workShowingLabel, { shown: visible, total: list.length });
        return { list, visible };
    };

    const announce = (visible, total) => {
        if (!status) return;
        const active = chips.find((chip) => chip.dataset.workFilter === filter);
        status.textContent = fill(status.dataset.workStatusLabel, {
            shown: visible,
            total,
            service: active?.dataset.workName ?? "",
        }).replace(/\s+/g, " ");
    };

    const choose = (chip) => {
        filter = chip.dataset.workFilter;
        shown = pageSize;
        chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
        return render();
    };

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const { list, visible } = choose(chip);
            announce(visible, list.length);
        });
    });

    // Focus moves to the first newly shown job, so keyboard users carry on where the new ones start.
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
    const start = new URLSearchParams(window.location.search).get("service");
    const startChip = chips.find((chip) => chip.dataset.workFilter === start);
    if (startChip) choose(startChip);
    else render();
}

// Each job's title and video badge open its window; it closes with its button, Escape or a click outside.
function setupDialogs() {
    document.querySelectorAll("[data-job-open]").forEach((button) => {
        const dialog = document.getElementById(button.dataset.jobOpen);
        if (!dialog) return;
        button.hidden = false;
        button.addEventListener("click", () => dialog.showModal());
    });
    document.querySelectorAll(".job-dialog").forEach((dialog) => {
        dialog.querySelector("[data-job-close]")?.addEventListener("click", () => dialog.close());
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) dialog.close(); // backdrop
        });
        // A quote button inside opens the quote form on top; the job window closes first so focus stays there.
        dialog.querySelectorAll("[data-quote-open]").forEach((button) => {
            button.addEventListener("click", () => dialog.close());
        });
    });
}
