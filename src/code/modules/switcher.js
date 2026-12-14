/**
 * switcher.js
 * Phones: a row of buttons shows one panel of a list at a time (service pages: the room tabs in What's included
 * and the home-size picker in Price).
 * Markup: `<div data-switcher="<list id>" hidden>` holding `<button data-switch aria-pressed>` buttons, one per
 * `[data-switch-panel]` child of the list; a panel with `data-featured` shows first. The module adds `is-switching`
 * to the list and `is-current` to the shown panel; CSS hides the other panels only where the buttons show.
 * Without scripts the buttons stay hidden and every panel is listed.
 * Loaded when the first switch panel approaches the viewport.
 */

function setup(group) {
    const list = document.getElementById(group.dataset.switcher);
    if (!list || group.dataset.ready) return;

    const buttons = [...group.querySelectorAll("[data-switch]")];
    const panels = [...list.querySelectorAll(":scope > [data-switch-panel]")];
    if (!buttons.length || buttons.length !== panels.length) return;
    group.dataset.ready = "true";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const show = (index) => {
        buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
        panels.forEach((panel, i) => panel.classList.toggle("is-current", i === index));
    };

    buttons.forEach((button, index) =>
        button.addEventListener("click", () => {
            show(index);
            // A row wider than the screen brings the tapped button fully into view.
            if (group.scrollWidth > group.clientWidth) {
                const left = button.offsetLeft - (group.clientWidth - button.offsetWidth) / 2;
                group.scrollTo({ left, behavior: reduceMotion.matches ? "auto" : "smooth" });
            }
        }),
    );

    const featured = panels.findIndex((panel) => panel.hasAttribute("data-featured"));
    show(featured >= 0 ? featured : 0);
    list.classList.add("is-switching");
    group.hidden = false;
}

export function init() {
    document.querySelectorAll("[data-switcher]").forEach(setup);
}
