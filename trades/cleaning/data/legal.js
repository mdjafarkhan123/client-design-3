/**
 * legal.js
 * The privacy policy (/privacy/) and terms of service (/terms/), one entry each; each entry makes its page
 * through src/pages/[legal].astro (getting-in-touch.md § Privacy and terms). Copy both pages share is in
 * legal-page.js.
 *
 * NOT LEGAL ADVICE. This is placeholder text written for a US cleaning company. Before launch, each client must
 * have both pages checked for their state and the way they really work (RESKIN.md). Keep the text-message terms:
 * carriers ask for them before they deliver a business's texts.
 *
 * Each section is a numbered heading and its blocks, shown in order:
 *   "text"                          a paragraph (may hold a link: <a href="/privacy/">privacy policy</a>)
 *   ["one", "two"]                  a bulleted list
 *   { box: { icon, label, items } } a tinted box; each item is { text, icon?, strong? } (icon defaults to a tick)
 *   { contact: true }               the email, phone and address card, from client.js
 * The read time is counted from the words, so it stays right when the text changes.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";

const brand = publicSite.name.split(" ")[0];
const { areaName } = publicSite;
const { phone } = publicSite.contact;
// The state whose law the terms follow (client.js).
const { state } = publicSite;

export const legalPages = [
    {
        slug: "privacy",
        // The breadcrumb and the page title in search results.
        name: "Privacy policy",
        hero: {
            title: "Privacy policy,",
            line2: "in",
            accent: "plain English.",
            description:
                "What we collect when you ask for a quote, why we text you, and how to make us stop. We never sell your details.",
        },
        seo: {
            description: `How ${publicSite.name} collects, uses and protects your details, and how to stop our texts: reply STOP. We never sell or share your number for marketing.`,
        },
        // ISO dates: when the text last changed, and when this version applies from.
        updated: "2026-11-01",
        effective: "2026-11-01",
        // The link under the description, to the other legal page.
        other: { label: "Read our terms of service", href: "/terms/" },
        lead: `${publicSite.name} (“${brand}”, “we”) cleans homes and offices across ${areaName}. This policy covers our website, our quote form, and the calls, texts and emails we exchange with you.`,
        sections: [
            {
                title: "What we collect",
                blocks: [
                    "We collect only what we need to quote, book and clean:",
                    [
                        "Contact details: your name, phone number and email",
                        "Home details: address, ZIP code, bedrooms, bathrooms, pets and access notes",
                        "Booking and payment records: visit dates, prices and receipts. Our payment processor holds your card; we never see the full number",
                        "Website data: pages visited, device type and how you found us, through cookies",
                    ],
                ],
            },
            {
                title: "How we use it",
                blocks: [
                    [
                        "To text or email your price and confirm your visits",
                        "To plan each visit and send the right cleaner",
                        "To take payment and keep the records the law requires",
                        "To improve our website and see which ads work",
                    ],
                ],
            },
            {
                title: "Text messages",
                blocks: [
                    "When you ask for a quote with a mobile number, you agree that we may text you about your quote, bookings and visits. We don’t send marketing texts without asking first.",
                    {
                        box: {
                            icon: "message-square-text",
                            label: "Text message terms",
                            items: [
                                { text: "Reply STOP to any text to stop them.", strong: true },
                                { text: `Reply HELP for help, or call ${phone}.` },
                                { text: "Message frequency varies, usually 2–6 texts per booking." },
                                { text: "Message and data rates may apply." },
                                {
                                    text: "We never share your mobile number or text consent with third parties or affiliates for marketing.",
                                    strong: true,
                                },
                            ],
                        },
                    },
                ],
            },
            {
                title: "Who we share it with",
                blocks: [
                    "We never sell your personal information. We share it only with the services that help us run the business, and only what each one needs:",
                    [
                        "Our booking and customer system, to keep your quote and visits",
                        "Our payment processor, to take card payments",
                        "Our text and email providers, to send your messages",
                        "Google Analytics, to count website visits",
                    ],
                    "We may also share information when the law requires it.",
                ],
            },
            {
                title: "Cookies",
                blocks: [
                    "Our website uses cookies to remember your choices and count visits. You can block or delete them in your browser settings; the site still works without them.",
                ],
            },
            {
                title: "Keeping it safe",
                blocks: [
                    "We keep quote requests for 2 years and booking and payment records for 7 years, as tax rules require. Your details sit in password-protected systems that only our office team can open.",
                ],
            },
            {
                title: "Your choices",
                blocks: [
                    [
                        "Ask to see the information we hold about you",
                        "Ask us to correct or delete it",
                        "Stop texts (reply STOP) or emails (use the unsubscribe link) at any time",
                    ],
                    "Email or text us and we’ll answer within 30 days. Your state may give you further rights; we honor them.",
                ],
            },
            {
                title: "Children",
                blocks: ["Our services are for adults. We don’t knowingly collect information from anyone under 13."],
            },
            {
                title: "Changes to this policy",
                blocks: [
                    "When we change this policy, we update the date at the top of this page. For big changes, we tell current clients by email or text first.",
                ],
            },
            {
                title: "Contact us",
                blocks: [
                    "Questions about your information, or want it changed or deleted? Reach the owner’s office directly:",
                    { contact: true },
                ],
            },
        ],
    },
    {
        slug: "terms",
        name: "Terms of service",
        hero: {
            title: "Terms of service,",
            line2: "in",
            accent: "plain English.",
            description:
                "How quotes, booking, paying and cancelling work, what our guarantee covers, and what happens if something goes wrong.",
        },
        seo: {
            description: `${publicSite.name}'s terms in plain English: the price we text is the price you pay, no deposit, free changes up to 24 hours before, and our 24-hour guarantee.`,
        },
        updated: "2026-11-01",
        effective: "2026-11-01",
        other: { label: "Read our privacy policy", href: "/privacy/" },
        lead: `These terms cover every quote, booking and clean with ${publicSite.name} (“${brand}”, “we”) across ${areaName}. Booking a clean means you agree to them, so we’ve kept them short and plain.`,
        sections: [
            {
                title: "Your quote and price",
                blocks: [
                    "The price we text you is the price you pay. It’s one price for the job, however long it takes and however many cleaners come, and it includes supplies and travel within our service area.",
                    "It’s based on what you tell us about your home. If your home clearly needs more work than the quote expected, your cleaner texts you a new price before starting — never after. If you say no, we clean what was quoted.",
                ],
            },
            {
                title: "Booking and getting in",
                blocks: [
                    "Your booking is confirmed when we text you the date and arrival window. Before we arrive, please:",
                    [
                        "Be home, or leave us a key, lockbox or door code",
                        "Secure pets that might slip out or feel stressed",
                        "Put away cash, jewelry and other valuables",
                        "Tell us about anything fragile or not to be touched",
                    ],
                    'We send booking texts and reminders. Our <a href="/privacy/">privacy policy</a> explains how to stop them.',
                ],
            },
            {
                title: "Rescheduling and cancelling",
                blocks: [
                    "Plans change. Move or cancel any visit with a text or a call. Your cleaner keeps that time for you, so late changes cost a small fee:",
                    {
                        box: {
                            icon: "calendar-clock",
                            label: "Cancellation fees",
                            items: [
                                { text: "24 hours or more before your visit: free.", strong: true },
                                { text: "Less than 24 hours before: a $40 fee covers your cleaner’s time.", icon: "clock-3" },
                                { text: "We can’t get in at the booked time: the same $40 fee.", icon: "lock" },
                            ],
                        },
                    },
                    "If we ever need to move your visit, we tell you as early as we can, and it never costs you anything.",
                ],
            },
            {
                title: "Paying",
                blocks: [
                    "There’s no deposit, and we never take a card number before the clean. You pay once it’s done and you’ve seen it, by card, Apple Pay or Google Pay.",
                    "If a payment doesn’t go through, we text you a secure link to pay. Tips are never expected; you can add one when you pay.",
                ],
            },
            {
                title: "Plans and discounts",
                blocks: [
                    "Weekly plans save 25%, bi-weekly plans 20% and monthly plans 15% on every visit after the first. There’s no contract: pause, skip or stop a plan anytime with a text, with no notice period. Skipping a visit less than 24 hours before follows the fees above.",
                ],
            },
            {
                title: "Our happiness guarantee",
                blocks: [
                    "If something isn’t right, tell us within 24 hours — a photo helps. We’ll come back and make it right at no cost. Still not happy after the re-clean? We refund that visit.",
                    "The guarantee covers what we cleaned on that visit, not areas we couldn’t reach or were asked to skip.",
                ],
            },
            {
                title: "What we don’t clean",
                blocks: [
                    "For your safety and ours, we don’t:",
                    [
                        "Clean up mold, blood, bodily fluids or pest droppings",
                        "Move furniture or appliances over 40 lb — we clean around them",
                        "Climb higher than a two-step ladder, or clean outside windows above the ground floor",
                        "Touch anything you’ve asked us to leave alone",
                    ],
                    "If we find something unsafe, we skip that spot and tell you.",
                ],
            },
            {
                title: "If something gets damaged",
                blocks: [
                    `We’re licensed, bonded and insured in ${state}. Accidents are rare, but if we break or damage something, tell us within 48 hours with a photo. We’ll repair it, replace it or pay its fair value.`,
                    "We’re not responsible for normal wear, items that were already damaged or not properly fixed in place, or valuables left out.",
                ],
            },
            {
                title: "Safety and respect",
                blocks: [
                    "Every cleaner is background-checked and trained, and we ask that you treat them with respect. Your cleaner may stop a visit if the home is unsafe — for example, an aggressive pet, or no running water or power — and we’ll rebook it with you.",
                ],
            },
            {
                title: "Changes and contact",
                blocks: [
                    `We may update these terms. The date at the top shows the latest version, and changes never apply to visits already booked. These terms follow ${state} law.`,
                    "Questions about these terms? Reach us directly:",
                    { contact: true },
                ],
            },
        ],
    },
];
