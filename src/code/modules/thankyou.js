/**
 * thankyou.js
 * The Thank-you page (src/pages/thank-you.astro): swaps the general text for the visitor's own, from what
 * quoteform.js kept for this visit (sessionStorage, never the address). Copy and placeholders are in
 * src/trade/data/thank-you.js. Loaded immediately; safe on other pages and when nothing was kept.
 */

export const THANKS_KEY = "quote-thanks";
// A request older than this is not "today" any more: show the general page.
const MAX_AGE = 12 * 60 * 60 * 1000;

const read = () => {
    try {
        const saved = JSON.parse(sessionStorage.getItem(THANKS_KEY) ?? "null");
        return saved && Date.now() - saved.sentAt < MAX_AGE ? saved : null;
    } catch {
        return null;
    }
};

export function initThankYou() {
    const page = document.querySelector("[data-thanks]");
    if (!page) return;
    const saved = read();
    if (!saved) return;

    const byEmail = saved.via === "email";
    const time = new Date(saved.sentAt)
        .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        .toLowerCase();
    const fill = (text) =>
        text
            .replaceAll("{name}", saved.name ?? "")
            .replaceAll("{last4}", saved.last4 ?? "")
            .replaceAll("{email}", saved.email ?? "")
            .replaceAll("{time}", time);

    const title = page.querySelector("[data-thanks-title]");
    if (title && saved.name) title.textContent = fill(title.dataset.thanksTitle);

    const body = page.querySelector("[data-thanks-body]");
    const bodyText = body && (byEmail ? body.dataset.email : body.dataset.text);
    if (bodyText) body.textContent = fill(bodyText);

    page.querySelectorAll("[data-thanks-sent]").forEach((el) => (el.hidden = false));
    page.querySelectorAll("[data-thanks-sent-text]").forEach((el) => {
        el.textContent = fill(el.dataset.thanksSentText);
    });
    if (byEmail) {
        page.querySelectorAll("[data-thanks-email]").forEach((el) => {
            el.textContent = fill(el.dataset.thanksEmail);
        });
    }
}
