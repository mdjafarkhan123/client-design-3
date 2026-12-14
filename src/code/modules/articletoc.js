/**
 * articletoc.js
 * Article page: marks the section being read in "In this article" (aria-current on its link).
 * On phones the list is folded (<details>); picking a section closes the fold again.
 * The list works as plain links without it. Safe on pages without the contents list.
 */

export function init() {
    const links = [...document.querySelectorAll(".article-toc__link")];
    if (!links.length) return;

    const fold = document.querySelector(".article-toc__fold");
    if (fold) {
        links.forEach((link) => link.addEventListener("click", () => fold.removeAttribute("open")));
    }

    const sections = links
        .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
        .filter((item) => item.heading);
    if (!sections.length) return;

    const mark = (current) => {
        sections.forEach(({ link }) => {
            if (link === current) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
        });
    };

    // The current section is the last heading above a line 30% down the window.
    const update = () => {
        const line = window.innerHeight * 0.3;
        let current = sections[0].link;
        for (const { link, heading } of sections) {
            if (heading.getBoundingClientRect().top <= line) current = link;
        }
        mark(current);
    };

    let queued = false;
    window.addEventListener(
        "scroll",
        () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => {
                queued = false;
                update();
            });
        },
        { passive: true },
    );
    window.addEventListener("resize", update, { passive: true });
    update();
}
