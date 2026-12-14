/**
 * footer.js
 * Phones: footer link groups become an accordion (first group open).
 * Desktop: every group stays open. Without JS all groups are open.
 */

const MOBILE = "(max-width: 991px)";

export function init() {
    const toggles = [...document.querySelectorAll(".footer__toggle")];
    if (!toggles.length) return;

    const panelOf = (toggle) => document.getElementById(toggle.getAttribute("aria-controls"));
    const setOpen = (toggle, isOpen) => {
        toggle.setAttribute("aria-expanded", String(isOpen));
        const panel = panelOf(toggle);
        if (panel) panel.hidden = !isOpen;
    };

    const media = window.matchMedia(MOBILE);
    const apply = () => toggles.forEach((toggle, i) => setOpen(toggle, !media.matches || i === 0));

    toggles.forEach((toggle) =>
        toggle.addEventListener("click", () =>
            setOpen(toggle, toggle.getAttribute("aria-expanded") !== "true"),
        ),
    );
    media.addEventListener("change", apply);
    apply();
}
