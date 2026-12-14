/**
 * questions.js
 * Questions and answers.
 * Keep all editable text in the trade's data files so .astro files stay presentation-only.
 */

import { publicSite } from "../../../src/data/client.js";
import { serviceAreas } from "./areas.js";

/* ============================ Questions (one list for every page) ============================ */
// Each answer is written once. `on` lists where it appears: "home", "services" (the services overview),
// "areas" (the areas overview), "pricing", "contact", "service:<service value>" or "area:<city>". There is no FAQ page (Jafar, 2026-11-20).
export const questions = [
    {
        question: "How fast will you get back to me?",
        on: ["contact"],
        answer: "Calls and texts in opening hours: usually within 5 minutes. Emails and anything sent after hours: by 9am the next working day.",
    },
    {
        question: "Can I book entirely by text?",
        on: ["contact"],
        answer: "Yes, most customers do. We text your price, you pick a day, and we confirm by text. No app and no account.",
    },
    {
        question: "Can I visit your office?",
        on: ["contact"],
        answer: "By appointment. Our crews leave early and are out cleaning all day, so call or text first and we'll make sure someone is in.",
    },
    {
        question: "Do I need to be home during the clean?",
        on: ["home", "contact", "service:standard", "service:recurring", "service:deep", "service:office"],
        answer: "No. Most clients share a door code or leave a key. Your cleaner is background-checked and insured, and texts you when they arrive and leave.",
    },
    {
        question: "What's included in a standard clean?",
        on: ["home", "service:standard", "service:deep"],
        answer: "Every room gets dusted, vacuumed and mopped. We sanitise the kitchen and bathrooms, wipe counters and appliance fronts, and take out the trash. Deep cleans add baseboards, inside the oven and fridge, and windows.",
    },
    {
        question: "Why don't you show one exact price online?",
        on: ["pricing"],
        answer: "Every home is different. Tell us your size and a few details, and we text your exact price in about five minutes. That price is what you pay.",
    },
    {
        question: "Do you charge by the hour or per cleaner?",
        on: ["pricing"],
        answer: "Neither. You pay one price for the job, however long it takes and however many cleaners come.",
    },
    {
        question: "What if my home needs more work than I said?",
        on: ["pricing"],
        answer: "If it's clearly more than the quote expected, your cleaner texts you a new price before starting. Never after.",
    },
    {
        question: "Do you bring your own supplies and equipment?",
        on: ["home", "service:standard", "service:office", "services", "service:recurring", "service:airbnb", "pricing"],
        answer: "Yes. Our crews arrive with eco-friendly products, vacuums and microfibre cloths, so there is nothing for you to buy. Prefer a specific product? Tell us and we'll use it.",
    },
    {
        question: "Are your cleaners background-checked and insured?",
        on: ["home", "services", "service:move"],
        answer: `Every cleaner is background-checked, trained by us and covered by our insurance and bonding. We're licensed in ${publicSite.state}, and we can send you proof of insurance on request.`,
    },
    {
        question: "What if I'm not happy with the clean?",
        on: ["home", "services", "service:deep", "service:move", "service:airbnb"],
        answer: "Tell us within 24 hours and we'll come back and re-clean it for free. Still not happy? You get your money back. No forms, no fuss.",
    },
    {
        question: "Can I reschedule or cancel?",
        on: ["home", "service:recurring", "service:standard"],
        answer: "Yes. Move or skip a visit anytime with 24 hours' notice, free of charge. Recurring plans can be paused or cancelled whenever you like.",
    },
    {
        question: "Are your products safe for kids and pets?",
        on: ["home", "service:standard", "service:deep", "services"],
        answer: "Yes. We use plant-based, low-odour products that are safe around children and pets. Let us know about any allergies and we'll adjust.",
    },
    {
        question: "Which service should I book first?",
        on: ["services"],
        answer: "If your home hasn't had a thorough clean in a few months, start with a deep clean, then keep it that way with standard or recurring visits. Moving? Book a move-out clean. Not sure? Text us a photo and we'll tell you.",
    },
    {
        question: "How do I get my exact price?",
        on: ["services"],
        answer: "Answer a few quick questions about your home in the quote form. We text your exact price in about 5 minutes during business hours, and that's the price you pay on the day.",
    },
    {
        question: "Can I add extras to any service?",
        on: ["services"],
        answer: "Yes. Inside the fridge or oven, interior windows, laundry and inside cabinets can be added to any clean. Tick them in the quote form and they're included in your price.",
    },
    {
        question: "How long does a deep clean take?",
        on: ["service:deep"],
        answer: "Most homes take 3 to 6 hours with two cleaners. Your quote tells you how long to expect, based on your home's size and condition.",
    },
    {
        question: "How often should I book a deep clean?",
        on: ["service:deep"],
        answer: "Once or twice a year for most homes, or before a big occasion. Regular standard or recurring visits keep the home there in between.",
    },
    {
        question: "Do you move furniture to clean behind it?",
        on: ["service:deep"],
        answer: "Yes, anything two people can safely move: sofas, beds and light furniture. We don't move pianos, full bookcases or anything fixed to the wall.",
    },
    {
        question: "Will a move-out clean get my deposit back?",
        on: ["service:move"],
        answer: "We clean to the checklist landlords and property managers use. If your landlord flags anything we cleaned, tell us within 24 hours and we'll come back and fix it free.",
    },
    {
        question: "Does the home need to be empty?",
        on: ["service:move"],
        answer: "It's best when furniture and boxes are out, so we can reach inside every closet and cabinet. If a few things are still there, we clean around them.",
    },
    {
        question: "Do the utilities need to be on?",
        on: ["service:move"],
        answer: "Yes, please keep water and electricity on for the day of the clean. We bring every product and tool ourselves.",
    },
    {
        question: "Will I get the same cleaner every time?",
        on: ["service:recurring"],
        answer: "Yes. Recurring clients keep the same cleaner, who learns your home and your preferences. If they're ever off sick, we send a teammate with their notes.",
    },
    {
        question: "How much do I save with a recurring plan?",
        on: ["service:recurring", "pricing"],
        answer: "Monthly visits save 15%, bi-weekly 20% and weekly 25% on every visit, compared with a one-time clean. Weekly plans also get one free add-on each month.",
    },
    {
        question: "Do you charge for travel or parking?",
        on: ["pricing"],
        answer: "Not within our service area. If you're just outside it, any travel fee is in your quote.",
    },
    {
        question: "Should I tip my cleaner?",
        on: ["pricing"],
        answer: "Never expected. If you'd like to, you can add a tip when you pay after the clean.",
    },
    {
        question: "How fast can you turn a rental around?",
        on: ["service:airbnb"],
        answer: "Most turnovers take 1.5 to 3 hours. We schedule them between check-out and check-in, including same-day turnarounds.",
    },
    {
        question: "Do you change linens and restock supplies?",
        on: ["service:airbnb"],
        answer: "Yes. We strip and make the beds, set out fresh towels and restock toiletries, coffee and paper from your supply closet, and tell you when stock runs low.",
    },
    {
        question: "Do you send photos after each turnover?",
        on: ["service:airbnb"],
        answer: "Yes. You get a photo report after every clean, with any damage or left-behind items noted, so you never need to check in person.",
    },
    {
        question: "When do you clean the office?",
        on: ["service:office"],
        answer: "Usually after hours or early in the morning, on the days you choose, so your team arrives to a clean office. Daytime visits are possible too.",
    },
    {
        question: "How is office cleaning priced?",
        on: ["service:office"],
        answer: "We visit for a free walkthrough, agree a checklist with you and send a fixed price per visit or per month within 24 hours. No hourly bills, no long contracts.",
    },
    {
        question: "Are you insured for commercial cleaning?",
        on: ["service:office"],
        answer: "Yes. Our crews are background-checked and covered by our liability insurance and bonding. We can send a certificate of insurance for your landlord or building.",
    },
    {
        question: "Is the price the same in every city?",
        on: ["areas"],
        answer: `Yes. One price list covers all ${serviceAreas.cities.length} cities, and there is never a travel fee.`,
    },
    {
        question: "How soon can you come?",
        on: ["areas"],
        answer: "Usually the same week. Every city is within about 15 minutes of one of our three crew bases.",
    },
    {
        question: "What if my ZIP code isn't listed?",
        on: ["areas"],
        answer: "Call or text us. We often clean just outside our listed ZIPs and add new streets as crews grow.",
    },
    {
        question: "What if you don't clean in my city?",
        on: ["contact"],
        answer: "Text us your ZIP code. If you're just outside our area we can often still come, and any travel fee is in your quote.",
    },

    // Area pages: two or three about each city (travel fee, how soon, access). Placeholders: write per client.
    {
        question: "Do you charge a travel fee to Aurora?",
        on: ["area:Aurora"],
        answer: `No. Aurora is part of our regular area, so you pay the same price as in ${publicSite.city}.`,
    },
    {
        question: "How soon can you clean in Aurora?",
        on: ["area:Aurora"],
        answer: "Usually the same week. Our central crew is 10 minutes away, so a Monday booking is often cleaned by Wednesday.",
    },
    {
        question: "Can you clean in HOA communities and gated buildings?",
        on: ["area:Aurora"],
        answer: "Yes. Many of our Aurora clients live in HOA communities like Saddle Rock and Heather Gardens. Send the gate code or building access with your booking and we keep it on file securely.",
    },
    {
        question: "Do you charge a travel fee to Lakewood?",
        on: ["area:Lakewood"],
        answer: `No. Our west crew is based in Lakewood, and you pay the same price as in ${publicSite.city}.`,
    },
    {
        question: "Do you clean homes up on Green Mountain?",
        on: ["area:Lakewood"],
        answer: "Yes. Hillside driveways, split levels and lots of stairs are a normal week for our west crew, and the price doesn't change.",
    },
    {
        question: "How soon can you clean in Lakewood?",
        on: ["area:Lakewood"],
        answer: "Usually within two or three days. Our west crew starts each morning in Lakewood.",
    },
    {
        question: "Do you charge a travel fee to Littleton?",
        on: ["area:Littleton"],
        answer: `No. Littleton is part of our regular area, so you pay the same price as in ${publicSite.city}.`,
    },
    {
        question: "Do you clean older and historic homes?",
        on: ["area:Littleton"],
        answer: "Yes, often near Main Street. We use gentle products on original woodwork and floors, and we'll ask about anything delicate before we start.",
    },
    {
        question: "How soon can you clean in Littleton?",
        on: ["area:Littleton"],
        answer: "Usually the same week. Our south crew is 15 minutes away in Centennial.",
    },
    {
        question: "Do you charge a travel fee to Centennial?",
        on: ["area:Centennial"],
        answer: `No. Our south crew is based in Centennial, and you pay the same price as in ${publicSite.city}.`,
    },
    {
        question: "Can you clean while I work from home?",
        on: ["area:Centennial"],
        answer: "Yes. Tell us when your calls are and we'll work quietly around them, cleaning your office last or skipping it that day.",
    },
    {
        question: "How soon can you clean in Centennial?",
        on: ["area:Centennial"],
        answer: "Usually within two or three days, since our south crew starts the day here.",
    },
    {
        question: "Do you charge a travel fee to Highlands Ranch?",
        on: ["area:Highlands Ranch"],
        answer: `No. Highlands Ranch is part of our regular area, so you pay the same price as in ${publicSite.city}.`,
    },
    {
        question: "Can you get into gated HOA communities?",
        on: ["area:Highlands Ranch"],
        answer: "Yes. Send the gate code with your booking and we keep it on file securely. We follow HOA parking and quiet-hour rules too.",
    },
    {
        question: "How soon can you clean in Highlands Ranch?",
        on: ["area:Highlands Ranch"],
        answer: "Usually the same week. Our south crew is 15 minutes away in Centennial.",
    },
];

// The questions for one place, in list order, e.g. questionsFor("service:deep").
export const questionsFor = (place) => questions.filter((item) => item.on.includes(place));

/* ============================ Questions section copy ============================ */
export const faq = {
    eyebrow: "FAQ",
    title: "Questions?",
    accent: "We've got answers.",
    listLabel: "Frequently asked questions",
    contact: {
        title: "Still have a question?",
        description: `Call or text — real people, ${publicSite.hours.text}. We usually reply within 5 minutes.`,
        descriptionShort: `Real people, ${publicSite.hours.days}, ${publicSite.hours.range}. We usually reply within 5 minutes.`,
        text: "Text us",
        call: publicSite.contact.phone,
    },
};
