/**
 * zipcheck.js
 * "Not sure if we cover you?" — checks a ZIP code against the list in src/trade/data/areas.js
 * (read from the page, so the script holds no business data) and offers a next step.
 * Runs every ZipCheck on the page (src/components/ZipCheck.astro). Without scripts critical.css hides them.
 * Loaded when the first ZIP check approaches the viewport.
 */

const cityFor = (zips, zip) => {
    const code = Number(zip);
    const match = zips.find(({ zips: list }) =>
        list.some((entry) => (Array.isArray(entry) ? code >= entry[0] && code <= entry[1] : code === entry)),
    );
    return match?.city;
};

function setUp(form) {
    const input = form.querySelector("[data-zip-input]");
    const result = form.querySelector("[data-zip-result]");
    const message = form.querySelector("[data-zip-message]");
    const covered = form.querySelector("[data-zip-covered]");
    const notCovered = form.querySelector("[data-zip-not-covered]");
    const text = JSON.parse(form.dataset.zipText ?? "{}");
    const zips = JSON.parse(form.dataset.zipCodes ?? "[]");
    if (!input || !result || !message || !zips.length) return;

    const show = (copy, kind) => {
        message.textContent = copy;
        result.hidden = false;
        result.dataset.state = kind;
        covered.hidden = kind !== "covered";
        notCovered.hidden = kind !== "not-covered";
    };

    // Digits only.
    input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(0, 5);
        input.removeAttribute("aria-invalid");
        result.hidden = true;
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const zip = input.value.trim();
        if (!/^\d{5}$/.test(zip)) {
            input.setAttribute("aria-invalid", "true");
            show(text.error, "error");
            input.focus();
            return;
        }
        const city = cityFor(zips, zip);
        if (city) {
            const button = covered.querySelector("[data-quote-open]");
            if (button) button.dataset.quoteZip = zip;
            show(text.covered.replace("{zip}", zip).replace("{city}", city), "covered");
        } else {
            show(text.notCovered.replace("{zip}", zip), "not-covered");
        }
    });

    form.dataset.zipReady = "";
}

export function init() {
    document.querySelectorAll("[data-zip-check]:not([data-zip-ready])").forEach(setUp);
}
