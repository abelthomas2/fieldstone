import { formatPhone, plan, price, site } from "./site";
import type { Stone } from "./types";

/**
 * About and Contact. Everything here is either a fact from the settings in site.ts
 * or a promise the product pages already make. Nothing about the owner is written
 * here beyond the name: add the city and a few lines in site.ts (owner.city, owner.bio).
 */

export const about = {
  path: "/about",
  meta: {
    title: "About us",
    description: `${site.fullName} is an owner-run AI answering service for trade businesses. Who runs it, how it answers the phone, and how to reach us.`,
  },
  heading: `About ${site.name}`,
  lead: `${site.fullName} is an answering service for electricians, HVAC shops, plumbers and other trade businesses. An AI assistant picks up when you can’t, and the calls that can’t wait go to a person: you, or whoever is on call.`,
  who: {
    heading: `Who runs ${site.name}`,
    paragraphs: [
      `${site.fullName} is owned and run by ${site.owner.name}.`,
      "It’s a small, owner-run company. When you call or write, you hear back from us directly, not from a call center.",
    ],
  },
  how: {
    heading: "How we think a phone should be answered",
    stones: [
      {
        title: "It says what it is",
        body: "Every caller is told up front that they’re talking to an automated assistant. Nobody is led to think it’s a person.",
      },
      {
        title: "Emergencies go to a person",
        body: "A burning smell or a burst pipe isn’t a job for software. Those calls ring through to you or whoever is on call.",
        accent: true,
      },
      {
        title: "Every call is in writing",
        body: "Each call reaches you as a text and an email, with the recording and the transcript behind it, so you can check exactly what was said.",
      },
      {
        title: "One published price",
        body: `${price} a month with ${plan.includedMinutes} minutes of calls included. No setup fee and no contract.`,
      },
    ] satisfies Stone[],
  },
  name: {
    heading: "Why the name",
    paragraphs: [
      "Fieldstone is stone gathered from the field and fitted into a wall. It’s plain, it’s local, and a wall built from it stands for a century. That’s the company we want to be for a shop’s phone line.",
      "The six stones in our mark are laid the way a mason lays a wall, so that every joint is covered by the stone above it. For us, that means every gap in your day is covered.",
    ],
  },
  closing: {
    heading: "Try it on your own phone line.",
    body: `${site.name} is free for ${plan.trialDays} days. Request a trial and we’ll contact you to get it started.`,
  },
};

export const contact = {
  path: "/contact",
  meta: {
    title: "Contact",
    description: `Reach ${site.fullName} by phone${site.phone ? ` at ${formatPhone(site.phone)}` : ""} or by email${site.supportEmail ? ` at ${site.supportEmail}` : ""}, or request a free trial.`,
  },
  heading: `Contact ${site.name}`,
  lead: `Call or write. ${site.name} is owner-run, so you hear back from us directly.`,
  call: { title: "Call", body: "Talk to us about your shop and your phone line." },
  email: { title: "Email", body: "For anything you’d rather put in writing." },
  trial: {
    title: "Start a free trial",
    body: `Tell us your trade and where to reach you, and we’ll contact you to get your ${plan.trialDays}-day trial started.`,
  },
  mail: { title: "By mail" },
};
