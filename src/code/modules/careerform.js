/**
 * careerform.js
 * The Careers page's job application form (#apply-form). Separate from the quote form: it posts to the same
 * CRM webhook (form[data-endpoint], publicSite.leadWebhookUrl) with `type=job application`, then shows its own
 * confirmation in place. It never goes to the Thank-you page, so ad platforms never count it as a lead.
 * Each role's "Apply" link ticks that role in the form on its way down.
 * Loaded when the open roles or the form come near the viewport (whichever is first; it sets up once); safe
 * when the form is absent.
 */

const PHONE_DIGITS = /^1?(\d{10})$/;

export function init() {
    const form = document.getElementById("apply-form");
    if (!form || form.dataset.ready) return;
    form.dataset.ready = "true";

    const body = form.querySelector("[data-job-form-body]");
    const done = form.querySelector("[data-job-form-done]");
    const doneTitle = form.querySelector("[data-job-form-done-title]");
    const sendError = form.querySelector("[data-job-form-error]");
    const submitButton = form.querySelector('[type="submit"]');
    const submitLabel = form.querySelector("[data-job-form-label]");
    const submitText = submitLabel?.textContent;
    const { name, phone, email, consent } = form.elements;

    // Scripts take over: errors show in our own messages.
    form.noValidate = true;

    /* ---------- Pick a role from its "Apply" link ---------- */
    document.querySelectorAll("[data-apply-role]").forEach((link) =>
        link.addEventListener("click", () => {
            const box = form.querySelector(`[name="roles"][value="${CSS.escape(link.dataset.applyRole)}"]`);
            if (box) box.checked = true;
        }),
    );

    /* ---------- Validation ---------- */
    const checks = {
        name: (input) => input.value.trim().length >= 2,
        phone: (input) => PHONE_DIGITS.test(input.value.replace(/\D/g, "")),
        email: (input) => input.value.trim() === "" || input.checkValidity(),
        consent: (input) => input.checked,
    };

    const setError = (input, hasError) => {
        input.setAttribute("aria-invalid", String(hasError));
        const message = document.getElementById(`${input.id}-error`);
        if (message) message.hidden = !hasError;
    };

    const validate = () => {
        let firstBad = null;
        [name, phone, email, consent].forEach((input) => {
            const ok = checks[input.name](input);
            setError(input, !ok);
            if (!ok && !firstBad) firstBad = input;
        });
        firstBad?.focus();
        return !firstBad;
    };

    // Clear an error as soon as it is fixed.
    form.addEventListener("input", (event) => {
        const input = event.target;
        if (input.getAttribute("aria-invalid") === "true" && checks[input.name]?.(input)) setError(input, false);
    });
    consent.addEventListener("change", () => {
        if (consent.checked) setError(consent, false);
    });

    // Phone: format as (555) 000-0000 while typing.
    phone.addEventListener("input", () => {
        const digits = phone.value.replace(/\D/g, "").replace(/^1/, "").slice(0, 10);
        const [a, b, c] = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)];
        phone.value = !b ? a : !c ? `(${a}) ${b}` : `(${a}) ${b}-${c}`;
    });

    /* ---------- Submit ---------- */
    const setBusy = (busy) => {
        submitButton.disabled = busy;
        submitButton.setAttribute("aria-busy", String(busy));
        if (submitLabel) submitLabel.textContent = busy ? form.dataset.sending || "…" : submitText;
    };

    // Several chips may be ticked: send each group as one comma-separated value.
    const buildData = () => {
        const data = new URLSearchParams();
        const formData = new FormData(form);
        for (const key of new Set(formData.keys())) data.set(key, formData.getAll(key).join(", "));
        data.set("page", window.location.href);
        data.set("submittedAt", new Date().toISOString());
        return data;
    };

    const showDone = () => {
        const firstName = name.value.trim().split(/\s+/)[0];
        if (firstName) doneTitle.textContent = done.dataset.title.replace("{name}", firstName);
        body.hidden = true;
        done.hidden = false;
        doneTitle.focus();
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!validate()) return;

        const data = buildData();
        const endpoint = form.dataset.endpoint;
        sendError.hidden = true;
        setBusy(true);
        try {
            if (endpoint) {
                // Form-encoded and no-cors, like the quote form: a "simple" request most CRM webhooks accept.
                await fetch(endpoint, { method: "POST", body: data, mode: "no-cors" });
            } else {
                console.warn("[apply] publicSite.leadWebhookUrl is empty: application not sent.", Object.fromEntries(data));
            }
            showDone();
        } catch (err) {
            console.error("[apply] Failed to send:", err);
            sendError.hidden = false;
        } finally {
            setBusy(false);
        }
    });
}
