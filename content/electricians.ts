import { photos } from "./photos";
import { capabilities, cents, plan, price } from "./site";
import type { CallRecord, Faq, JumpLink, Scenario, Step, Stone, TableData, Versus } from "./types";

/**
 * Electrician page. Built for the search "electrician answering service"
 * and its close variants: "answering service for electricians", "24 hour answering
 * service for electricians", "best answering service for electricians" and
 * "ai receptionist for electricians". Each phrase appears where a person would say it.
 */

export const path = "/electrician-answering-service";
export const name = "Electrician answering service";
export const inSentence: [string, string] = ["an", "electrician answering service"];
export const alternateNames = ["Answering service for electricians", "AI receptionist for electricians"];
export const audience = "Electricians and electrical contractors";
export const formTrade = "Electrical";

/** The trade at work. photos.ts lists the photos and where each came from. */
export const photo = photos.electricians;

export const meta = {
  title: "Electrician Answering Service: 24/7 AI, Free Trial",
  description: `Fieldstone is a 24/7 electrician answering service run by AI. It answers every call, sends hazards to your on-call phone and texts you the job. ${price} a month.`,
};

export const hero = {
  heading: "The electrician answering service for calls you can’t take.",
  lead: "Fieldstone is a 24/7 answering service for electricians, run by an AI assistant set up for electrical work. It answers every call your shop can’t, asks what an electrician would ask, sends sparks-and-smoke calls straight to your on-call phone, and texts you everything else as a job.",
  shotLabel:
    "The Fieldstone call log with an emergency electrical call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples.",
};

export const inShort = `An electrician answering service picks up the phone when an electrical shop can’t, takes the caller’s details and gets urgent calls to whoever is on call. Fieldstone does it with an AI assistant: it answers 24 hours a day, follows a script written for electrical work, hands hazards to a person and texts you every job. It costs ${price} a month.`;

/** The contents list sits above the guide half of the page and lists the sections that follow it. */
export const jumpLinks: JumpLink[] = [
  { href: "#what-it-is", label: "What it is" },
  { href: "#after-hours", label: "Nights and weekends" },
  { href: "#call-types", label: "Calls it handles" },
  { href: "#cost", label: "What it costs" },
  { href: "#ai-or-live", label: "AI or live" },
  { href: "#worth-it", label: "Is it worth it" },
  { href: "#choosing", label: "How to choose" },
  { href: "#faq", label: "Questions" },
];

export const definition = {
  heading: "What is an electrician answering service?",
  paragraphs: [
    "An electrician answering service picks up when you can’t: in a panel, on a ladder, at dinner or asleep. It takes the caller’s name, address and problem, works out whether it can wait, and passes the job to you. Electrical contractors use one so a new customer never reaches voicemail and an emergency never waits until morning.",
    `Traditional services do this with call-center operators and bill by the minute. Fieldstone does it with an AI assistant. It answers every call at once, follows a script written for electrical work, and costs ${price} a month.`,
  ],
};

export const calls = {
  heading: "How Fieldstone handles an electrical call",
  lead: "Three calls every electrical shop gets, and what happens on each. The callers are made up.",
};

/** Names, numbers and addresses below are invented for the examples. */
export const scenarios: Scenario[] = [
  {
    id: "hot-outlet",
    heading: "A hot outlet at 9:40 at night",
    summary: "A hazard call. Fieldstone checks for smoke or flame, gives the safety wording you approved, and puts the caller through to whoever is on call.",
    lines: [
      { who: "Caller", says: "The outlet behind my stove is hot and it smells like something’s burning." },
      { who: "Fieldstone", says: "Do you see any smoke or flames right now?" },
      { who: "Caller", says: "No, just the smell." },
      { who: "Fieldstone", says: "Okay. Don’t use that outlet. If you see smoke or flames, hang up and call 911. I’m connecting you to the on-call electrician now." },
    ],
    ticket: {
      level: "emergency",
      levelLabel: "Emergency",
      title: "Burning smell at an outlet",
      time: "9:42 PM",
      caller: "Dana Whitfield",
      phone: "(407) 555-0142",
      address: "18 Alder Court",
      notes: "Kitchen outlet is hot and smells like burning. No smoke or flame.",
      outcome: "Transferred to your on-call phone at 9:43 PM",
    },
  },
  {
    id: "panel-and-charger",
    heading: "A panel upgrade and an EV charger",
    summary: "A quote call. Fieldstone gets the details an estimator needs, so the first visit isn’t spent finding out what the job is.",
    lines: [
      { who: "Caller", says: "I’m getting an electric car and I think I need a bigger panel." },
      { who: "Fieldstone", says: "I can get that to the estimator. Do you know if your service is 100 or 200 amps?" },
      { who: "Caller", says: "It says 100 on the main breaker." },
      { who: "Fieldstone", says: "Thanks. Where will the charger go, and how far is that from the panel?" },
    ],
    ticket: {
      level: "routine",
      levelLabel: "Estimate",
      title: "Panel upgrade and EV charger",
      time: "2:15 PM",
      caller: "Marcus Reed",
      phone: "(407) 555-0117",
      address: "902 Birchwood Avenue",
      notes: "Level 2 charger in an attached garage, panel on the same wall. 100-amp service. Car arrives in three weeks.",
      outcome: capabilities.calendarBooking ? "Estimate booked for Thursday, 8:00 AM" : "Asked for a call back today",
    },
  },
  {
    id: "buzzing-panel",
    heading: "Flickering lights and a buzzing panel",
    summary: "Not an emergency yet, but not one for next week. Fieldstone rules out heat and burning, then marks it urgent so it’s the first thing you see.",
    lines: [
      { who: "Caller", says: "My lights keep flickering and the breaker box is making a buzzing sound." },
      { who: "Fieldstone", says: "Is the panel hot to the touch, or do you smell anything burning?" },
      { who: "Caller", says: "No. It just buzzes." },
      { who: "Fieldstone", says: "Okay. I’m marking this urgent so the electrician sees it first. What’s the address?" },
    ],
    ticket: {
      level: "urgent",
      levelLabel: "Urgent",
      title: "Flickering lights, panel buzzing",
      time: "7:48 AM",
      caller: "Priya Nair",
      phone: "(407) 555-0163",
      address: "77 Harlan Road",
      notes: "Lights flicker through the house, panel buzzes. Not hot, no smell. Started last night.",
      outcome: "Texted to you at 7:51 AM, marked urgent",
    },
  },
];

/** The calls in the product picture at the top of the page, newest first. The first is shown open. */
export const heroCalls: CallRecord[] = [
  { ...scenarios[0].ticket, lines: scenarios[0].lines, duration: "1:48", short: "Transferred at 9:43 PM" },
  {
    ...scenarios[1].ticket,
    duration: "3:12",
    short: capabilities.calendarBooking ? "Booked for Thursday, 8:00 AM" : "Call back today",
  },
  { ...scenarios[2].ticket, duration: "2:26", short: "Texted, marked urgent" },
];

export const emergencies = {
  heading: "Electrical emergencies go to a person. Every time.",
  lead: "No AI should talk a homeowner through an electrical emergency. Fieldstone’s job is to spot one quickly and get a person on the line.",
  steps: [
    {
      title: "It listens for hazards",
      body: "Sparks, smoke, a burning smell, a shock, a hot panel, water near wiring, a line down. You can add your own.",
    },
    {
      title: "It says the safe thing",
      body: "Stay clear of it. If there are flames or smoke, or someone is hurt, hang up and call 911. For a line down, call the utility too. You approve the wording.",
    },
    {
      title: "It rings your on-call phone",
      body: capabilities.backupNumber
        ? "The call transfers to the number you set, and to a backup number if the first doesn’t answer."
        : "The call transfers to the number you set for the hours you choose.",
    },
    {
      title: "It never leaves the caller hanging",
      body: "If nobody picks up, it tells the caller you’ve been alerted, and texts you the address and the problem marked Emergency.",
    },
  ] satisfies Step[],
};

export const afterHours = {
  heading: "A 24-hour answering service for electricians",
  lead: "Electrical trouble doesn’t keep office hours. Fieldstone answers the same way at any hour, and you choose when it steps in.",
  modes: [
    {
      title: "After hours only",
      body: "Your shop answers during the day. Nights, weekends and holidays forward to Fieldstone.",
    },
    {
      title: "When you don’t pick up",
      body: "Your phone rings first. If you can’t get to it, Fieldstone takes the call.",
    },
    {
      title: "All the time",
      body: "Every call goes to Fieldstone, and you call back from the ticket.",
    },
    {
      title: "When everyone calls at once",
      body: "After a storm it answers every caller at the same moment. Nobody gets a busy signal or a full voicemail box.",
    },
  ] satisfies Stone[],
  close: "Overnight, anything that can wait is on your phone as a ticket when you wake up. Anything that can’t rings your on-call number.",
};

export const questions = {
  heading: "It asks what an electrician would ask",
  lead: "The right questions on the first call save you a call back. These are where the electrical script starts, and you can change every one of them.",
  sets: [
    {
      title: "Service calls",
      body: "What’s happening, and since when? Is anything hot, sparking or smelling? The whole house or one circuit? Have the breakers been checked?",
    },
    {
      title: "Panel and service upgrades",
      body: "100 or 200 amps today? What brand is the panel, and roughly how old? What’s driving it: more load, insurance, a sale?",
    },
    {
      title: "EV chargers",
      body: "Which car or charger? Garage, driveway or carport? How far from the panel?",
    },
    {
      title: "Generators",
      body: "A hookup for a portable, or a standby unit? Natural gas or propane on site? What has to stay on in an outage?",
    },
    {
      title: "Remodels and new work",
      body: "Are there plans or a permit yet? What’s the timeline? Is there a general contractor, and who?",
    },
    {
      title: "Commercial",
      body: "What kind of building? Is the business down right now? Who can give access, and when?",
    },
  ] satisfies Stone[],
};

export const callTypes: { heading: string; lead: string; table: TableData } = {
  heading: "The calls an electrical shop gets, and what happens to each",
  lead: "Every call is sorted by what it is, not just written down in the order it came in.",
  table: {
    caption: "How Fieldstone handles each kind of call to an electrical shop",
    columns: ["The call", "What Fieldstone does", "What you get"],
    rows: [
      {
        label: "Sparks, smoke, a burning smell, a shock",
        cells: ["Gives your safety wording and transfers the call live", "A person on the line, and a text marked Emergency"],
      },
      {
        label: "No power, or power to part of the house",
        cells: ["Asks about breakers, the neighbors and the utility, then follows your rule for outages", "A transfer or an urgent ticket, whichever you set"],
      },
      {
        label: "Tripping breakers, dead outlets, flickering lights",
        cells: ["Takes the symptoms and rules out heat and burning", capabilities.calendarBooking ? "A service-call ticket or a booked visit" : "A service-call ticket"],
      },
      {
        label: "Panel and service upgrades",
        cells: ["Asks the amperage, the panel’s brand and age, and what’s driving the job", "An estimate request with the details"],
      },
      {
        label: "EV chargers and generators",
        cells: ["Asks about the equipment, where it goes and how far that is from the panel", "An estimate request with the details"],
      },
      {
        label: "Remodels and new construction",
        cells: ["Asks about plans, permits, timeline and the general contractor", "A lead to call back"],
      },
      {
        label: "Commercial service",
        cells: ["Asks the kind of building, whether the business is down, and who can give access", "A ticket marked by urgency"],
      },
      {
        label: "Existing customers",
        cells: ["Takes the reschedule, the invoice question or the warranty issue", "A message with the customer’s name and number"],
      },
      {
        label: "Suppliers, inspectors and sales calls",
        cells: ["Takes a message", "A short note, not marked urgent"],
      },
    ],
  },
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does an electrician answering service cost?",
  lead: "It depends on who answers and how they bill. These are typical published prices for a small shop, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of answering services for a small electrical shop",
    columns: ["Kind of service", "How it bills", "Typical monthly cost"],
    rows: [
      {
        label: "Live answering service",
        cells: ["By the minute or by the call, often with after-hours and holiday rates", "$135 to $450 for small plans; $330 to $925 at 250 to 500 minutes"],
      },
      { label: "General AI answering service", cells: ["A monthly fee with a minute allowance", "$30 to $300"] },
      {
        label: "AI built around dispatch software, for larger shops",
        cells: ["A monthly contract, usually after a demo", "$450 to $1,000 and up"],
      },
      { label: "Full-time receptionist", cells: ["Wages, before benefits", "About $3,000"] },
      {
        label: "Fieldstone",
        cells: [`One monthly price with ${plan.includedMinutes} minutes included, then ${cents(plan.overagePerMinute)} a minute`, price],
      },
    ],
    highlightRow: 4,
    note: "Ranges come from published price guides and providers’ own pricing pages. Ask any provider for a quote at your call volume.",
  },
  after: "Three things move the bill more than the headline price: whether you pay by the minute or by the call, what nights and holidays cost, and what happens when a storm doubles your calls for a week.",
};

export const aiOrLive: { heading: string; sides: Versus[]; close: string } = {
  heading: "AI or a live answering service: which suits an electrical shop?",
  sides: [
    {
      title: "A live service fits when",
      points: [
        "Every caller has to reach a person, every time",
        "Your calls are long conversations, not intake",
        "You’d rather pay more than have any caller hear an automated voice",
      ],
    },
    {
      title: "Fieldstone fits when",
      points: [
        "You or a small crew answer the phone between jobs",
        "You want the same questions asked on every call, at 2 p.m. or 2 a.m.",
        "You want a price you can predict, with emergencies still reaching a person",
      ],
    },
  ],
  close: "Most small shops want both: an assistant that answers and sorts every call, and a person, you or your on-call electrician, for the calls that need one. That’s how Fieldstone is set up.",
};

export const worthIt = {
  heading: "Is an answering service worth it for an electrician?",
  paragraphs: [
    "Run your own numbers. Open your phone, look at last week’s missed calls, and count the ones from numbers you didn’t know.",
    "If you rarely miss a call, you don’t need an answering service. If you miss a few every week, the question is only which kind.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say two of those calls a week were new customers, and one in four would have booked a $300 service call. That’s about two jobs a month, or roughly $650 of work that went to another electrician. The service costs ${price}.`,
  },
};

export const choosing = {
  heading: "How to choose the best answering service for electricians",
  lead: "Whoever you go with, these six questions separate a service that helps an electrical shop from one that only takes messages.",
  points: [
    {
      title: "What does it do with a burning-smell call?",
      body: "A message isn’t good enough. The caller should hear the safe thing to do and be put through to a person.",
    },
    {
      title: "How do emergencies reach you at night?",
      body: "Ask whether the call is transferred live, and what happens when the on-call phone doesn’t answer.",
    },
    {
      title: "How is it billed?",
      body: "By the minute, by the call, or by the month. Ask for a sample bill at your call volume, including a storm week.",
    },
    {
      title: "Does it know electrical work?",
      body: "It should ask about amperage, panel brand and breaker trips without being told to on every call.",
    },
    {
      title: "Is the price published?",
      body: "If you have to sit through a demo to hear the price, expect a contract at the end of it.",
    },
    {
      title: "What do you get after each call?",
      body: "A written job with the address and the problem beats a voicemail you have to play back in the truck.",
    },
  ] satisfies Step[],
  close: "Those six questions are what Fieldstone was built around. Put them to anyone else you’re considering, too.",
};

export const setup = {
  heading: "How to set up an answering service for your electrical business",
  steps: [
    {
      title: "Request a free trial",
      body: "Tell us where to reach you and we’ll contact you to get your trial started. The hazard list, the questions and the ticket format are already written for electrical work.",
    },
    {
      title: "Tell it about your shop",
      body: "Residential, commercial or both. Your service area and hours. Your service call fee, if you want it shared. Who is on call, and when.",
    },
    {
      title: "Forward your phone",
      body: "Keep your number. Forward every call, after-hours calls, or only the ones you don’t pick up. Jobs start arriving by text.",
    },
  ] satisfies Step[],
};

export const faqHeading = "Questions about answering services for electricians";

export const faqs: Faq[] = [
  {
    q: "How much does an electrician answering service cost?",
    a: `Fieldstone is ${price} a month with ${plan.includedMinutes} minutes of calls included, and ${cents(plan.overagePerMinute)} a minute after that. There’s no setup fee and no contract. Live answering services usually bill by the minute or by the call, so ask any provider for a sample bill at your call volume.`,
  },
  {
    q: "What is the best answering service for electricians?",
    a: "For a small shop, the best one answers every call, tells a real hazard from a routine job, gets emergencies to a person, and puts each job in writing at a price you can predict. Larger shops with dispatchers often want a service that books straight into their dispatch software. The six questions above will sort any provider, including us.",
  },
  {
    q: "Is there an AI receptionist for electricians?",
    a: "Yes. Fieldstone is an AI receptionist set up for electrical shops. It starts from an electrical call script, so it already asks about amperage, panel brand, breaker trips and hazards.",
  },
  {
    q: "Is Fieldstone a real person or AI?",
    a: "It’s an AI assistant, and its greeting says so. It handles the calls that need writing down. The calls that need a person, such as emergencies, are transferred to you or whoever is on call.",
  },
  {
    q: "What does it tell a caller who smells burning or sees sparks?",
    a: "It gives the safety wording you approved: stay clear, and if there are flames or smoke or anyone is hurt, hang up and call 911. Then it transfers the call to your on-call phone. It doesn’t give repair advice.",
  },
  {
    q: "How do after-hours emergencies reach me?",
    a: capabilities.backupNumber
      ? "The call is transferred live to your on-call number, and to a backup number if the first doesn’t answer. You also get a text marked Emergency with the address and the problem."
      : "The call is transferred live to your on-call number. You also get a text marked Emergency with the address and the problem.",
  },
  {
    q: "What happens when a storm brings a flood of calls?",
    a: "It answers them all at once, so nobody gets a busy signal. Hazards still go to your on-call phone, and the rest are waiting for you as tickets, in the order they came in.",
  },
  {
    q: "Do I have to change my phone number?",
    a: "No. You forward your existing number to Fieldstone, and your customers keep calling the number they already have.",
  },
  {
    q: "Can it answer only when I don’t pick up?",
    a: "Yes. Most phone carriers let you forward only unanswered calls, so your phone rings first and Fieldstone takes the call if you can’t.",
  },
  {
    q: "Can it give callers my rates?",
    a: "It shares what you tell it to: your service call fee, your hours, whether estimates are free. It won’t make up a price for a job nobody has looked at.",
  },
  {
    q: "Can it book service calls and estimates?",
    a: capabilities.calendarBooking
      ? "Yes. Connect your calendar and it offers the caller an open slot during the call. Without a calendar, it takes the details and tells the caller when to expect a call back."
      : "It takes the details and tells the caller when to expect a call back. You book the visit.",
  },
  {
    q: "Can it answer permit and inspection questions?",
    a: "It shares what you tell it, such as whether you pull the permit and how inspections get scheduled. It doesn’t give code advice of its own.",
  },
  {
    q: "Does it work with ServiceTitan, Housecall Pro or Jobber?",
    a: "Fieldstone sends every job to you by text and email, which works alongside any software. It doesn’t write jobs into those systems directly. If you run a dispatch board with a team of office staff, a service built around that software will suit you better.",
  },
  {
    q: "Can it handle residential, commercial and contractor calls on one line?",
    a: "Yes. It asks what kind of job it is first, then follows the questions for that job, so a tripped breaker, a tenant fit-out and a general contractor looking for a bid each get the right ones.",
  },
  ...(capabilities.spanish
    ? [{ q: "Can it take calls in Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Is there a contract?",
    a: "No. It’s month to month, and you can cancel whenever you like.",
  },
  {
    q: "What if a caller asks something it doesn’t know?",
    a: "It doesn’t guess. It takes a message, tells the caller someone will get back to them, and marks the ticket so you can see what it couldn’t answer.",
  },
];

export const notYou = "Not an electrician?";

export const closing = {
  heading: "Stop sending new customers to voicemail.",
  body: `Free for ${plan.trialDays} days. Forward your phone and see what comes in.`,
};
