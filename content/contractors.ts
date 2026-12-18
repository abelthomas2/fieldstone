import { photos } from "./photos";
import { capabilities, cents, plan, price } from "./site";
import type { CallRecord, Faq, JumpLink, Scenario, Step, Stone, TableData, Versus } from "./types";

/**
 * Contractor page. Built for the search "contractor answering service" and its close variants:
 * "answering service for contractors", "answering service for construction companies",
 * "ai receptionist for contractors" and "ai answering service for contractors".
 * Each phrase appears where a person would say it.
 */

export const path = "/contractor-answering-service";
export const name = "Contractor answering service";
export const inSentence: [string, string] = ["a", "contractor answering service"];
export const alternateNames = ["Answering service for contractors", "Answering service for construction companies", "AI receptionist for contractors"];
export const audience = "General contractors, remodelers, roofers and construction companies";
export const formTrade = "Contracting or remodeling";

/** The trade at work. photos.ts lists the photos and where each came from. */
export const photo = photos.contractors;

export const meta = {
  title: "Contractor Answering Service: 24/7 AI, Free Trial",
  description: `Fieldstone is a 24/7 contractor answering service run by AI. It answers every call, gets the details of each new project and texts them to you. ${price} a month.`,
};

export const hero = {
  heading: "The contractor answering service for when you’re on the job.",
  lead: "Fieldstone is a 24/7 answering service for contractors, run by an AI assistant set up for construction and remodeling. It answers every call you can’t take on site, finds out what the project is, sorts clients from sales calls, and puts a problem at a job straight through to you.",
  shotLabel:
    "The Fieldstone call log with an emergency call from a job site open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples.",
};

export const inShort = `A contractor answering service picks up the phone when a contractor is on a job, finds out who is calling and what they need, and gets urgent calls to a person. Fieldstone does it with an AI assistant: it answers 24 hours a day, asks about the project, the address and the timeline, tells customers from suppliers and sales calls, and texts you every lead. It costs ${price} a month.`;

/** The contents list sits above the guide half of the page and lists the sections that follow it. */
export const jumpLinks: JumpLink[] = [
  { href: "#what-it-is", label: "What it is" },
  { href: "#after-hours", label: "Evenings and weekends" },
  { href: "#call-types", label: "Calls it handles" },
  { href: "#cost", label: "What it costs" },
  { href: "#ai-or-live", label: "AI or live" },
  { href: "#worth-it", label: "Is it worth it" },
  { href: "#choosing", label: "How to choose" },
  { href: "#faq", label: "Questions" },
];

export const definition = {
  heading: "What is a contractor answering service?",
  paragraphs: [
    "A contractor answering service picks up when you can’t: on a roof, running a saw, meeting an inspector or walking a job with a client. It finds out who is calling and why, takes the details of a new project, and passes it to you in writing. General contractors, remodelers, roofers and builders use one because a homeowner planning a kitchen is often calling two or three contractors, and the first to answer is often the one who gets the site visit.",
    `Most answering services staff a call center and bill for each minute. Fieldstone is an AI assistant. It can take every call at the same time, it follows a script written for construction and remodeling, and it costs ${price} a month.`,
  ],
};

export const calls = {
  heading: "How Fieldstone handles a contractor’s calls",
  lead: "Three calls every contractor gets, and what happens on each. None of the people or addresses are real.",
};

/** Names, numbers and addresses below are invented for the examples. */
export const scenarios: Scenario[] = [
  {
    id: "job-leak",
    heading: "A leak at a job in progress",
    summary: "A client calling at night about your job is not a message for the morning. Fieldstone finds out what’s happening and puts them through to you.",
    lines: [
      { who: "Caller", says: "Water’s dripping through the ceiling under the bathroom you’re redoing." },
      { who: "Fieldstone", says: "Is it still dripping, and is it near lights or outlets?" },
      { who: "Caller", says: "It’s still dripping, right next to a light." },
      { who: "Fieldstone", says: "Stay clear of that light. I’m connecting you to the contractor now." },
    ],
    ticket: {
      level: "emergency",
      levelLabel: "Emergency",
      title: "Water through a ceiling at a current job",
      time: "8:14 PM",
      caller: "Erin Castellano",
      phone: "(919) 555-0148",
      address: "27 Hawthorn Lane",
      notes: "Client of the upstairs bathroom remodel. Water dripping through the kitchen ceiling below, next to a light fixture. Still coming.",
      outcome: "Transferred to your phone at 8:15 PM",
    },
  },
  {
    id: "kitchen-remodel",
    heading: "A kitchen remodel, called in while you’re on a roof",
    summary: "A new project. Fieldstone asks what you’d ask on a first call, so you know whether it’s your kind of job before you call back.",
    lines: [
      { who: "Caller", says: "We’re looking to redo our kitchen and wanted someone to come out for an estimate." },
      { who: "Fieldstone", says: "Happy to arrange that. Are you keeping the layout, or moving walls, plumbing or appliances?" },
      { who: "Caller", says: "Same layout. New cabinets, counters and flooring." },
      { who: "Fieldstone", says: "Thanks. When are you hoping to start, and do you have a budget range in mind?" },
    ],
    ticket: {
      level: "routine",
      levelLabel: "Estimate",
      title: "Kitchen remodel, same layout",
      time: "1:05 PM",
      caller: "Andre Whitaker",
      phone: "(919) 555-0112",
      address: "410 Pemberton Road",
      notes: "Owns the house, built in 1998. New cabinets, counters and flooring, same layout. Wants to start in spring. Budget around $45,000. No plans or designer yet.",
      outcome: capabilities.calendarBooking ? "Site visit booked for Saturday, 10:00 AM" : "Asked for a call back today",
    },
  },
  {
    id: "inspection-moved",
    heading: "An inspector moving tomorrow’s inspection",
    summary: "Not a customer, but not a call to lose among the sales pitches. Fieldstone knows an inspector from a vendor, and marks the message urgent.",
    lines: [
      { who: "Caller", says: "This is the building inspector. I need to move the framing inspection on Dorsey Street." },
      { who: "Fieldstone", says: "I’ll get that to the contractor right away. What’s the new day and time?" },
      { who: "Caller", says: "Tomorrow at 7:30 in the morning, not noon." },
      { who: "Fieldstone", says: "Tomorrow at 7:30 AM, the framing inspection on Dorsey Street. What’s the best number to confirm?" },
    ],
    ticket: {
      level: "urgent",
      levelLabel: "Urgent",
      title: "Framing inspection moved to 7:30 AM",
      time: "7:10 AM",
      caller: "R. Salas, building inspector",
      phone: "(919) 555-0177",
      address: "88 Dorsey Street",
      notes: "Framing inspection moved from tomorrow at noon to tomorrow at 7:30 AM. Wants a call back to confirm someone will be on site.",
      outcome: "Texted to you at 7:12 AM, marked urgent",
    },
  },
];

/** The calls in the product picture at the top of the page, newest first. The first is shown open. */
export const heroCalls: CallRecord[] = [
  { ...scenarios[0].ticket, lines: scenarios[0].lines, duration: "1:22", short: "Transferred at 8:15 PM" },
  {
    ...scenarios[1].ticket,
    duration: "3:48",
    short: capabilities.calendarBooking ? "Booked for Saturday, 10:00 AM" : "Call back today",
  },
  { ...scenarios[2].ticket, duration: "1:15", short: "Texted, marked urgent" },
];

export const emergencies = {
  heading: "Job-site emergencies go to a person. Every time.",
  lead: "No AI should manage a leak, a break-in or an injury at one of your jobs. Fieldstone’s job is to spot one quickly and get you on the line.",
  steps: [
    {
      title: "It listens for trouble",
      body: "Water coming in, a tree or a limb on a house, a tarp that’s come loose, a gas smell, someone hurt, a break-in. The list is yours to extend.",
    },
    {
      title: "It says the safe thing",
      body: "If anyone is hurt or there’s a fire, hang up and call 911. For a gas smell, get everyone out and call 911 or the gas company from outside. For a line down, stay clear and call 911 or the utility. You approve the wording.",
    },
    {
      title: "It rings your phone",
      body: capabilities.backupNumber
        ? "The call transfers to you or whoever runs the job, and to a backup number if the first doesn’t answer."
        : "The call transfers to you or whoever runs the job.",
    },
    {
      title: "It never leaves a client hanging",
      body: "If you can’t pick up, the client is told you’ve been alerted, and a text marked Emergency reaches you with the address and what’s happening.",
    },
  ] satisfies Step[],
};

export const afterHours = {
  heading: "A 24-hour answering service for contractors",
  lead: "Homeowners plan projects in the evening and on weekends, which is when they call. Fieldstone answers then exactly as it does at noon, and you set when it takes over.",
  modes: [
    {
      title: "Evenings and weekends only",
      body: "You take your own calls in working hours. Fieldstone covers evenings, weekends and holidays.",
    },
    {
      title: "When you’re on a job",
      body: "The call comes to you first. If you’re on a ladder or with a client, Fieldstone picks it up.",
    },
    {
      title: "All the time",
      body: "Every call goes to Fieldstone. Leads, clients and subs reach you as tickets, and sales calls wait at the bottom of the list.",
    },
    {
      title: "After a storm",
      body: "When hail or wind has the whole neighborhood calling, it answers every caller at the same moment and takes each address.",
    },
  ] satisfies Stone[],
  close: "Overnight, a new project is on your phone as a ticket when you wake up. A problem at one of your jobs rings your phone.",
};

export const questions = {
  heading: "It asks what a contractor would ask",
  lead: "The right questions on the first call tell you whether a job is worth a site visit. These are where the contractor script starts, and you can change every one of them.",
  sets: [
    {
      title: "Remodels and additions",
      body: "Which rooms, and what’s changing? Are walls, plumbing or wiring moving? Are there plans or a designer yet?",
    },
    {
      title: "Budget and timeline",
      body: "When do you want to start? Is there a date it has to be finished by? Do you have a budget range in mind?",
    },
    {
      title: "The property",
      body: "Do you own it? How old is the house? Will anyone be living there during the work?",
    },
    {
      title: "Roofing and exteriors",
      body: "What is the roof made of, and how old is it? Is it leaking now? Is this an insurance claim, and has an adjuster been out?",
    },
    {
      title: "Storm and water damage",
      body: "Is everyone safe? Is water still coming in? Has anything been tarped or shut off?",
    },
    {
      title: "Commercial and tenant work",
      body: "What kind of space? Who owns it, and who is the tenant? Are there drawings? If it’s out to bid, when is the bid due?",
    },
  ] satisfies Stone[],
};

export const callTypes: { heading: string; lead: string; table: TableData } = {
  heading: "The calls a contractor gets, and what happens to each",
  lead: "A lot of the calls to a contractor aren’t from customers at all. Every call is sorted by who it’s from and what they need.",
  table: {
    caption: "How Fieldstone handles each kind of call to a contractor",
    columns: ["The call", "What Fieldstone does", "What you get"],
    rows: [
      {
        label: "A new project",
        cells: ["Asks the scope, the address, the timeline and the budget range", capabilities.calendarBooking ? "An estimate request, or a site visit on your calendar" : "An estimate request with the details"],
      },
      {
        label: "A problem at a job in progress",
        cells: ["Asks what’s happening and whether anyone is in danger, then transfers the call live", "The client on your phone, and a text marked Emergency"],
      },
      {
        label: "Storm, fire or water damage",
        cells: ["Asks whether everyone is safe and whether water is still coming in, then follows your rule", "A transfer or an urgent ticket, depending on your rule"],
      },
      {
        label: "A current client",
        cells: ["Takes the question about the schedule, a selection, a change or an invoice", "A message with the client’s name and the job address"],
      },
      {
        label: "Subcontractors",
        cells: ["Asks which job, what they need and by when", "A message marked by urgency"],
      },
      {
        label: "Inspectors and the building department",
        cells: ["Takes the date, the time, the job address and a number to confirm", "A message marked urgent"],
      },
      {
        label: "Suppliers and deliveries",
        cells: ["Takes the delivery window, the job and what’s arriving", "A short note"],
      },
      {
        label: "Invitations to bid",
        cells: ["Takes the project, the due date and where the drawings are", "A bid lead to call back"],
      },
      {
        label: "People looking for work",
        cells: ["Takes the trade, the experience and a number", "A short note, kept out of your way"],
      },
      {
        label: "Sales calls and robocalls",
        cells: ["Takes a short message, or ends the call", "A one-line note at the bottom of the list"],
      },
    ],
  },
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does a contractor answering service cost?",
  lead: "It comes down to who answers and how the bill is worked out. These are typical published prices for a small contracting business, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of answering services for a small contracting business",
    columns: ["Kind of service", "How it bills", "Typical monthly cost"],
    rows: [
      {
        label: "Live answering service",
        cells: ["By the minute or by the call, often with after-hours and holiday rates", "$135 to $450 for small plans; $330 to $925 at 250 to 500 minutes"],
      },
      { label: "General AI answering service", cells: ["A monthly fee with a minute allowance", "$30 to $300"] },
      { label: "Full-time receptionist", cells: ["Wages, before benefits", "About $3,000"] },
      {
        label: "Fieldstone",
        cells: [`One monthly price with ${plan.includedMinutes} minutes included, then ${cents(plan.overagePerMinute)} a minute`, price],
      },
    ],
    highlightRow: 3,
    note: "Ranges come from published price guides and providers’ own pricing pages. Ask any provider for a quote at your call volume.",
  },
  after: "For a contractor, the monthly bill is the small number. One remodel is worth more than years of answering fees, so compare services on what they get out of a new caller and how fast it reaches you. Ask each provider what it does with the calls that aren’t customers, too, because you pay for those minutes as well.",
};

export const aiOrLive: { heading: string; sides: Versus[]; close: string } = {
  heading: "AI or a live answering service: which suits a contractor?",
  sides: [
    {
      title: "A live service fits when",
      points: [
        "Each caller must get a person, no matter what",
        "Your callers are architects and commercial clients who expect a staffed front office",
        "You’d rather pay by the minute than have any caller hear an automated voice",
      ],
    },
    {
      title: "Fieldstone fits when",
      points: [
        "You answer your own phone, and you’re on a job most of the day",
        "You want every new project to arrive with its scope, address, timeline and budget range",
        "You want a price you can predict, with a problem at a job still reaching you",
      ],
    },
  ],
  close: "Most small contractors want both: an assistant that answers and sorts every call, and a person, you or your project manager, for the calls that need one. That is the arrangement Fieldstone gives you.",
};

export const worthIt = {
  heading: "Is an answering service worth it for a contractor?",
  paragraphs: [
    "Start with your own phone. Look through last month’s missed calls and count the ones from numbers you didn’t know that never called back.",
    "Contracting isn’t like service work. You don’t need many of those calls to matter, because each job is large. And if you already return every call within the hour, you don’t need an answering service.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say one missed call a week was a homeowner planning a project, and one in ten would have become a $20,000 job. That’s about five jobs a year that began with a call nobody answered. The service costs ${price} a month.`,
  },
};

export const choosing = {
  heading: "How to choose the best answering service for contractors",
  lead: "Whoever you go with, these six questions separate a service that helps a contractor from one that only takes messages.",
  points: [
    {
      title: "Does it qualify a lead, or only take a name?",
      body: "A name and a number is a voicemail with extra steps. You want the scope, the address, the timeline and the budget range.",
    },
    {
      title: "Can it tell a client from a salesperson?",
      body: "Your client with a leak and a vendor selling leads shouldn’t arrive looking the same.",
    },
    {
      title: "What happens when a client calls at night?",
      body: "Ask whether the call is transferred live, and what happens when you don’t answer.",
    },
    {
      title: "How does the bill work?",
      body: "Per minute, per call or per month. Get a sample bill at your call volume, with a storm week in it if you do roofing or restoration.",
    },
    {
      title: "Is the price on the website?",
      body: "If the number only appears after a demo, a contract usually appears with it.",
    },
    {
      title: "What arrives after a call?",
      body: "A written lead you can read between tasks beats a voicemail you have to play back in the truck.",
    },
  ] satisfies Step[],
  close: "Those six are the questions Fieldstone was designed to pass. Use them on everyone you’re considering.",
};

export const setup = {
  heading: "How to set up an answering service for your contracting business",
  steps: [
    {
      title: "Request a free trial",
      body: "Fill in the short form and we’ll contact you to start the trial. The questions, the call sorting and the ticket format are already written for construction and remodeling.",
    },
    {
      title: "Tell it about your business",
      body: "The work you take and the work you don’t. Your service area, and your smallest job if you have one. Whether estimates are free. Who gets the urgent calls.",
    },
    {
      title: "Forward your phone",
      body: "You keep your number. Forward everything, only evenings and weekends, or only the calls you miss. Leads begin arriving by text.",
    },
  ] satisfies Step[],
};

export const faqHeading = "Questions about answering services for contractors";

export const faqs: Faq[] = [
  {
    q: "How much does a contractor answering service cost?",
    a: `Fieldstone is one price for a contractor: ${price} a month, covering ${plan.includedMinutes} minutes of calls, with minutes beyond that at ${cents(plan.overagePerMinute)} each. You pay nothing to set up and sign no contract. A live service will usually bill by the minute or by the call, so get a sample bill at your call volume before you choose.`,
  },
  {
    q: "What is the best answering service for contractors?",
    a: "For a small contracting business, the best one answers every call, gets the scope and address of a new project, tells clients from vendors, puts a problem at a job through to a person, and sends it all in writing at a price you can predict. The six questions higher up this page will separate one provider from another, us included.",
  },
  {
    q: "Is there an AI receptionist for contractors?",
    a: "Yes. Fieldstone is an AI receptionist set up for contractors. It starts from a script written for construction and remodeling, so it already asks about scope, timeline, budget range and who owns the property.",
  },
  {
    q: "Does it work for general contractors and construction companies?",
    a: "Yes. General contractors, remodelers, builders, roofers and specialty contractors all start from the same script and change the questions to fit their work. A company with a staffed front office can use it for the calls that come in after hours or while the office is busy.",
  },
  {
    q: "Do callers reach a person or AI?",
    a: "AI, and it says so when it answers. It takes down the calls that can wait and transfers the ones that can’t, such as a client with a leak, to you.",
  },
  {
    q: "Can it screen out jobs I don’t take?",
    a: "Yes. Tell it your service area, the work you don’t do and your smallest job. It lets those callers know politely that you’re not the right fit, and still logs the call so you can see what came in.",
  },
  {
    q: "What does it do with sales calls and robocalls?",
    a: "It takes a short message or ends the call, and logs it at the bottom of your list, not marked urgent. Those calls are short, so they use little of your included minutes.",
  },
  {
    q: "What happens when a client calls about a problem at their job?",
    a: capabilities.backupNumber
      ? "It asks what’s happening and whether anyone is in danger, gives the safety wording you approved, and transfers the call to you, or to a backup number if you don’t answer. You also get a text marked Emergency with the address."
      : "It asks what’s happening and whether anyone is in danger, gives the safety wording you approved, and transfers the call to you. You also get a text marked Emergency with the address.",
  },
  {
    q: "Can it give callers a price?",
    a: "No, and it shouldn’t. It shares what you tell it to, such as whether estimates are free and how far out you’re booking. It won’t price a project nobody has seen.",
  },
  {
    q: "Can it book estimates and site visits?",
    a: capabilities.calendarBooking
      ? "Yes. Link your calendar and it offers the homeowner one of your open times for the site visit. Leave the calendar out, and it tells them when to expect your call."
      : "It takes the project details and tells the homeowner when to expect your call. You set the visit.",
  },
  {
    q: "What happens after a storm, when everyone calls at once?",
    a: "It answers them all at the same moment and takes each address, what was damaged and whether water is coming in. Emergencies go to your phone, and the rest wait as tickets in the order they came in.",
  },
  {
    q: "Does it work with Buildertrend, Jobber or my CRM?",
    a: "Each lead arrives as a text and an email, so it fits around whatever you use. It doesn’t add the lead to those systems itself.",
  },
  {
    q: "Do I need a new phone number?",
    a: "No. Forward the number you already have, and callers keep using the one on your trucks and yard signs.",
  },
  {
    q: "Can it take only the calls I miss?",
    a: "Yes. Most carriers can forward a call only after it has rung unanswered, so you still get first try at every one.",
  },
  ...(capabilities.spanish
    ? [{ q: "Can it take calls in Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Do I have to sign a contract?",
    a: "No. It’s billed monthly, and you can cancel at any point.",
  },
  {
    q: "What does it do with a question it can’t answer?",
    a: "It doesn’t bluff. It writes the question down, tells the caller you’ll get back to them, and flags the ticket for you.",
  },
];

export const notYou = "Not a contractor?";

export const closing = {
  heading: "Be the contractor who answered.",
  body: `It’s free for ${plan.trialDays} days. Forward your phone, go back to work, and read the leads at lunch.`,
};
