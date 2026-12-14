/**
 * swipedots.js
 * Dots under any swipe row: the row has an `id` and `data-swipe-track` (interaction.js loads this module when
 * it nears the viewport), and `<div class="swipe-dots" data-swipe-dots="<row id>" data-dot-label="Show video {n}" hidden>`.
 * One dot per card in the track; the dots follow the swipe and a tap scrolls to that card.
 * The dots show only while the track actually scrolls sideways, so a row that becomes a grid on wider screens
 * hides them by itself. Without scripts the row still swipes.
 * Loaded when a section with dots approaches the viewport.
 */

const TOKEN = "{n}";

function setup(dotsWrap) {
    const track = document.getElementById(dotsWrap.dataset.swipeDots);
    if (!track || dotsWrap.dataset.ready) return;
    dotsWrap.dataset.ready = "true";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const label = dotsWrap.dataset.dotLabel || `Show item ${TOKEN}`;
    let cards = [];
    let dots = [];
    let current = -1;

    const setCurrent = (index) => {
        if (index === current) return;
        current = index;
        dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === index)));
    };

    // The current card is the one nearest the row's start; the last one counts once the row is at its end.
    const fromScroll = () => {
        if (!cards.length) return;
        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) return setCurrent(cards.length - 1);
        const start = track.scrollLeft + cards[0].offsetLeft;
        let nearest = 0;
        let best = Infinity;
        cards.forEach((card, i) => {
            const distance = Math.abs(card.offsetLeft - start);
            if (distance < best) {
                best = distance;
                nearest = i;
            }
        });
        setCurrent(nearest);
    };

    const goTo = (index) => {
        track.scrollTo({
            left: cards[index].offsetLeft - cards[0].offsetLeft,
            behavior: reduceMotion.matches ? "auto" : "smooth",
        });
    };

    const build = () => {
        const scrolls = track.scrollWidth > track.clientWidth + 4;
        dotsWrap.hidden = !scrolls;
        if (!scrolls) return;
        cards = [...track.children].filter((card) => card.offsetParent !== null);
        if (dots.length === cards.length) return fromScroll();
        dotsWrap.replaceChildren();
        dots = cards.map((_, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "swipe-dots__dot";
            dot.setAttribute("aria-label", label.replace(TOKEN, String(i + 1)));
            dot.addEventListener("click", () => goTo(i));
            dotsWrap.append(dot);
            return dot;
        });
        current = -1;
        fromScroll();
    };

    let frame = 0;
    track.addEventListener(
        "scroll",
        () => {
            if (!frame)
                frame = requestAnimationFrame(() => {
                    frame = 0;
                    fromScroll();
                });
        },
        { passive: true },
    );
    new ResizeObserver(build).observe(track);
}

export function init() {
    document.querySelectorAll("[data-swipe-dots]").forEach(setup);
}
