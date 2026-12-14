/**
 * quoteform.js
 * The one quote form: 2 steps, then the Thank-you page (form[data-thanks]), which ad platforms count as a lead.
 * On the homepage (and contact page) it sits in the page; every [data-quote-open] button moves it
 * into #quote-dialog (modal on desktop, full-screen sheet on phones) and back on close. On other
 * pages it lives in the dialog, and the buttons just open it.
 * Leads post to form[data-endpoint] (publicSite.leadWebhookUrl in trades/<trade>/data/client.js).
 * Loaded immediately; safe when the form is absent.
 */

import { THANKS_KEY } from "./thankyou.js";

const PHONE_DIGITS = /^1?(\d{10})$/;

export function initQuoteForm() {
    const form = document.getElementById("quote-form");
    if (!form) return;

    const home = form.parentElement; // #quote in the page, or the dialog body
    const dialog = document.getElementById("quote-dialog");
    const dialogBody = dialog?.querySelector("[data-quote-dialog-body]");
    const livesInDialog = home === dialogBody;
    const steps = [...form.querySelectorAll("[data-quote-step]")];
    const summary = form.querySelector("[data-quote-summary]");
    const sendError = form.querySelector("[data-quote-send-error]");
    const submitButton = form.querySelector('[type="submit"]');
    const submitLabel = form.querySelector("[data-quote-submit-label]");
    const submitText = submitLabel?.textContent;
    let opener = null;

    // Scripts take over: step 2 waits, and errors show in our own messages.
    form.noValidate = true;
    form.classList.add("quote--enhanced");
    steps[1].hidden = true;

    /* ---------- Steps ---------- */
    const showStep = (n, focus = true) => {
        steps.forEach((step, i) => (step.hidden = i !== n - 1));
        if (n === 2) summary.textContent = buildSummary();
        if (focus) steps[n - 1].querySelector(".quote__title")?.focus();
    };

    const shortLabel = (name) => {
        const select = form.elements[name];
        return select.selectedOptions[0]?.dataset.short ?? select.value;
    };

    const buildSummary = () => {
        const frequency = form.querySelector('[name="frequency"]:checked');
        const frequencyLabel = frequency?.nextElementSibling?.textContent.trim();
        return [
            shortLabel("service"),
            `${shortLabel("bedrooms")}, ${shortLabel("bathrooms")}`,
            frequencyLabel,
            form.elements.zip.value.trim(),
        ]
            .filter(Boolean)
            .join(" · ");
    };

    /* ---------- Validation ---------- */
    // Phone and email are each optional, but must be valid when filled in.
    const checks = {
        zip: (v) => /^\d{5}$/.test(v),
        name: (v) => v.length >= 2,
        phone: (v) => v === "" || PHONE_DIGITS.test(v.replace(/\D/g, "")),
        email: (v, input) => v === "" || input.checkValidity(),
    };
    const { phone, email } = form.elements;
    const contactError = document.getElementById("quote-contact-error");
    const hasContact = () => phone.value.trim() !== "" || email.value.trim() !== "";

    const setError = (input, hasError) => {
        const message = document.getElementById(`${input.id}-error`);
        input.setAttribute("aria-invalid", String(hasError));
        if (message) message.hidden = !hasError;
    };

    // Returns true when every checked field in the step is valid; focuses the first bad one.
    const validate = (step) => {
        let firstBad = null;
        step.querySelectorAll("input[name]").forEach((input) => {
            const check = checks[input.name];
            if (!check) return;
            const ok = check(input.value.trim(), input);
            setError(input, !ok);
            if (!ok && !firstBad) firstBad = input;
        });
        // Step 2 needs a phone or an email: at least one of the two.
        if (step === steps[1] && !hasContact()) {
            [phone, email].forEach((input) => input.setAttribute("aria-invalid", "true"));
            contactError.hidden = false;
            if (!firstBad) firstBad = phone;
        } else if (step === steps[1]) {
            contactError.hidden = true;
        }
        firstBad?.focus();
        return !firstBad;
    };

    // Clear an error as soon as the visitor fixes it.
    form.addEventListener("input", (event) => {
        const input = event.target;
        if (input.getAttribute("aria-invalid") !== "true") return;
        if (!checks[input.name]?.(input.value.trim(), input)) return;
        setError(input, false);
        // Filling either contact field clears the "phone or email" message on both.
        if ((input === phone || input === email) && hasContact()) {
            contactError.hidden = true;
            const other = input === phone ? email : phone;
            if (checks[other.name](other.value.trim(), other)) setError(other, false);
        }
    });

    // ZIP: digits only.
    form.elements.zip.addEventListener("input", (event) => {
        event.target.value = event.target.value.replace(/\D/g, "").slice(0, 5);
    });

    // Phone: format as (555) 000-0000 while typing.
    phone.addEventListener("input", (event) => {
        const digits = event.target.value.replace(/\D/g, "").replace(/^1/, "").slice(0, 10);
        const [a, b, c] = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)];
        event.target.value = !b ? a : !c ? `(${a}) ${b}` : `(${a}) ${b}-${c}`;
    });

    form.querySelector("[data-quote-next]").addEventListener("click", () => {
        if (validate(steps[0])) showStep(2);
    });
    form.querySelectorAll("[data-quote-back]").forEach((button) =>
        button.addEventListener("click", () => showStep(1)),
    );
    // Enter in a step-1 field goes to step 2 instead of submitting.
    steps[0].addEventListener("keydown", (event) => {
        if (event.key !== "Enter" || event.target.tagName !== "INPUT") return;
        event.preventDefault();
        if (validate(steps[0])) showStep(2);
    });

    /* ---------- Submit ---------- */
    const setBusy = (busy) => {
        submitButton.disabled = busy;
        submitButton.setAttribute("aria-busy", String(busy));
        if (submitLabel) submitLabel.textContent = busy ? form.dataset.sending || "…" : submitText;
    };

    // Keep the first name and contact way for this visit only, for the Thank-you page to show. Never in
    // the address: ad and analytics tools record it.
    const goToThanks = () => {
        const phoneDigits = phone.value.replace(/\D/g, "");
        const saved = {
            name: form.elements.name.value.trim().split(/\s+/)[0],
            via: phoneDigits ? "text" : "email",
            last4: phoneDigits.slice(-4),
            email: phoneDigits ? "" : email.value.trim(),
            sentAt: Date.now(),
        };
        try {
            sessionStorage.setItem(THANKS_KEY, JSON.stringify(saved));
        } catch {
            // Storage blocked: the Thank-you page shows its general text.
        }
        window.location.assign(form.dataset.thanks || `${import.meta.env.BASE_URL.replace(/\/$/, "")}/thank-you/`);
    };

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!validate(steps[0])) return showStep(1, false);
        if (!validate(steps[1])) return;

        const data = new URLSearchParams(new FormData(form));
        data.set("serviceLabel", form.elements.service.selectedOptions[0]?.textContent.trim() ?? "");
        data.set("summary", buildSummary());
        data.set("page", window.location.href);
        data.set("submittedAt", new Date().toISOString());

        const endpoint = form.dataset.endpoint;
        sendError.hidden = true;
        setBusy(true);
        try {
            if (endpoint) {
                // Form-encoded and no-cors: a "simple" request most CRM webhooks accept
                // without a CORS preflight. Only network failures can be detected.
                await fetch(endpoint, { method: "POST", body: data, mode: "no-cors" });
            } else {
                console.warn("[quote] publicSite.leadWebhookUrl is empty: lead not sent.", Object.fromEntries(data));
            }
            goToThanks();
        } catch (err) {
            console.error("[quote] Failed to send:", err);
            sendError.hidden = false;
        } finally {
            setBusy(false);
        }
    });

    /* ---------- Open from any quote button ---------- */
    if (!dialog || !dialogBody || typeof dialog.showModal !== "function") return;

    // When most of the hero form is already on screen, just take the visitor to it.
    const heroFormInView = () => {
        if (dialog.open || livesInDialog) return false;
        const rect = form.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
        return visible >= Math.min(rect.height, window.innerHeight) * 0.6;
    };

    const focusCurrentStep = () => {
        const step = steps.find((s) => !s.hidden);
        step?.querySelector("select, input")?.focus({ preventScroll: true });
    };

    const open = (service, frequency, zip) => {
        if (service && form.elements.service.querySelector(`option[value="${CSS.escape(service)}"]`)) {
            form.elements.service.value = service;
        }
        const often = frequency && form.querySelector(`[name="frequency"][value="${CSS.escape(frequency)}"]`);
        if (often) often.checked = true;
        if (zip && /^\d{5}$/.test(zip)) form.elements.zip.value = zip;
        if (heroFormInView()) return focusCurrentStep();

        if (!livesInDialog) {
            // Keep the hero's height while the form is away, so the page does not jump.
            home.style.minHeight = `${home.offsetHeight}px`;
            dialogBody.append(form);
        }
        dialog.showModal();
        dialog.scrollTop = 0;
        focusCurrentStep();
    };

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-quote-open]");
        if (!trigger) return;
        event.preventDefault();
        opener = trigger;
        // Close the mobile menu first if the button was inside it.
        trigger.closest("dialog[open]")?.close();
        // A button's own service wins; otherwise the page's (service pages set it on <body>).
        const service = trigger.dataset.quoteService ?? document.body.dataset.quoteService;
        open(service, trigger.dataset.quoteFrequency, trigger.dataset.quoteZip);
    });

    dialog.querySelector("[data-quote-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close(); // backdrop
    });
    dialog.addEventListener("close", () => {
        if (!livesInDialog) {
            home.append(form);
            home.style.minHeight = "";
        }
        opener?.focus({ preventScroll: true });
        opener = null;
    });
}
