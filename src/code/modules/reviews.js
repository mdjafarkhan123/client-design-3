/**
 * reviews.js
 * Phones and tablets: the reviews are a row of swipeable cards, and this adds the dots under it
 * (one per card, tap to jump) and makes the row reachable by keyboard.
 * From 992px the cards are a static wall and the dots are not used.
 * Without scripts the row still swipes.
 * Loaded when the reviews section approaches the viewport.
 */

const LABEL_TOKEN = "{n}";

export function init() {
    const track = document.querySelector("[data-reviews-track]");
    const dotsWrap = document.querySelector("[data-reviews-dots]");
    if (!track || !dotsWrap) return;

    const carousel = window.matchMedia("(max-width: 991.98px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dotLabel = dotsWrap.dataset.dotLabel ?? `Show review ${LABEL_TOKEN}`;
    let cards = [];
    let dots = [];
    let current = -1;

    const setCurrent = (index) => {
        if (index === current) return;
        current = index;
        dots.forEach((dot, i) => {
            dot.setAttribute("aria-current", String(i === index));
            dot.classList.toggle("is-active", i === index);
        });
    };

    // Which card is at the left edge (or the last one, once the row is scrolled to its end).
    const fromScroll = () => {
        if (!cards.length) return;
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        if (atEnd) return setCurrent(cards.length - 1);
        const start = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        let nearest = 0;
        let best = Infinity;
        cards.forEach((card, i) => {
            const distance = Math.abs(card.offsetLeft - start - track.scrollLeft);
            if (distance < best) {
                best = distance;
                nearest = i;
            }
        });
        setCurrent(nearest);
    };

    let frame = 0;
    track.addEventListener(
        "scroll",
        () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(fromScroll);
        },
        { passive: true },
    );

    const goTo = (index) => {
        const start = parseFloat(getComputedStyle(track).paddingLeft) || 0;
        track.scrollTo({
            left: cards[index].offsetLeft - start,
            behavior: reduceMotion.matches ? "auto" : "smooth",
        });
    };

    const build = () => {
        dotsWrap.replaceChildren();
        // Cards left out on phones have no box, so they are skipped.
        cards = [...track.querySelectorAll("[data-review]")]
            .filter((card) => card.offsetParent !== null)
            .sort((a, b) => a.offsetLeft - b.offsetLeft);
        dots = cards.map((_, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "reviews__dot";
            dot.setAttribute("aria-label", dotLabel.replace(LABEL_TOKEN, String(i + 1)));
            dot.addEventListener("click", () => goTo(i));
            dotsWrap.append(dot);
            return dot;
        });
        current = -1;
        fromScroll();
    };

    // The scrolling row is focusable so arrow keys can scroll it; the wall is not.
    const apply = () => {
        if (carousel.matches) {
            track.tabIndex = 0;
            dotsWrap.hidden = false;
            build();
        } else {
            track.removeAttribute("tabindex");
            dotsWrap.hidden = true;
        }
    };
    carousel.addEventListener("change", apply);
    apply();
}
