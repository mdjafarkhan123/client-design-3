/**
 * serviceslider.js
 * Phones: the service cards are a native swipe row (CSS scroll-snap).
 * This module adds the dots under it: they follow the swipe and jump to a card.
 * From tablet up the cards are a grid and the dots stay hidden (CSS).
 * Loaded when the services section approaches the viewport.
 */

export function init() {
    const track = document.querySelector("[data-services-track]");
    const dotsWrap = document.querySelector("[data-services-dots]");
    if (!track || !dotsWrap) return;

    const cards = [...track.children];
    if (cards.length < 2) return;

    const label = dotsWrap.dataset.dotLabel || "Show {name}";
    const dots = cards.map((card, index) => {
        const name = card.querySelector("h3")?.textContent.trim() || String(index + 1);
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "services__dot";
        dot.setAttribute("aria-label", label.replace("{name}", name));
        dot.addEventListener("click", () => {
            const left = card.offsetLeft - track.firstElementChild.offsetLeft;
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
        });
        dotsWrap.append(dot);
        return dot;
    });

    const setCurrent = (current) => {
        dots.forEach((dot, index) => dot.setAttribute("aria-current", String(index === current)));
    };

    // The current card is the one nearest the start of the row; the last card counts once the row
    // is scrolled to its end.
    let frame = 0;
    const update = () => {
        frame = 0;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 2) {
            setCurrent(cards.length - 1);
            return;
        }
        const start = track.scrollLeft + cards[0].offsetLeft;
        let current = 0;
        let best = Infinity;
        cards.forEach((card, index) => {
            const distance = Math.abs(card.offsetLeft - start);
            if (distance < best) {
                best = distance;
                current = index;
            }
        });
        setCurrent(current);
    };

    track.addEventListener(
        "scroll",
        () => {
            if (!frame) frame = requestAnimationFrame(update);
        },
        { passive: true },
    );

    update();
    dotsWrap.hidden = false;
}
