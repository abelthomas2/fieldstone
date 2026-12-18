import { photos } from "./photos";
import { capabilities, callsCovered, cents, plan, price, site } from "./site";
import type { CallRecord, Faq, JumpLink, Step, Stone, TableData, Ticket } from "./types";

/**
 * Homepage. Built for the searches "ai answering service for small business"
 * and "ai receptionist for small business", and worded so the close variants
 * appear where a person would say them: "answering service for small business",
 * "ai phone answering service", "ai virtual receptionist", "ai receptionist software",
 * "after hours answering service" and "ai receptionist cost".
 */

export const meta = {
  title: "AI Answering Service for Small Business: 24/7 AI Receptionist",
  description: `Fieldstone is an AI answering service for small business: a 24/7 AI receptionist that answers every call, sends emergencies to you and texts you the job. ${price} a month.`,
};

export const hero = {
  heading: "AI answering service for small business, built for the trades.",
  lead: "Fieldstone is an AI receptionist for small businesses that run on the phone: electricians, HVAC shops, plumbers, contractors and other service businesses. It picks up every call, day and night, takes down the job, sends emergencies straight to your phone, and texts you the rest.",
};

export const inShort = `An AI answering service is an AI voice assistant that picks up a business’s calls, answers common questions, takes the caller’s details and passes urgent calls to a person. Fieldstone is one built for small trade and service businesses. It answers 24 hours a day, texts you every job, and costs ${price} a month.`;

/** The contents list sits above the guide half of the page and lists the sections that follow it. */
export const jumpLinks: JumpLink[] = [
  { href: "#what-it-is", label: "What it is" },
  { href: "#features", label: "The software" },
  { href: "#after-hours", label: "After hours" },
  { href: "#compare", label: "AI, live or voicemail" },
  { href: "#cost", label: "What it costs" },
  { href: "#worth-it", label: "Is it worth it" },
  { href: "#choosing", label: "How to choose" },
  { href: "#faq", label: "Questions" },
];

/** The two example tickets in the hero. Names, numbers and addresses are invented. */
export const heroTickets: Ticket[] = [
  {
    level: "emergency",
    levelLabel: "Emergency",
    title: "Burning smell at an outlet",
    time: "9:42 PM",
    caller: "Dana Whitfield",
    phone: "(407) 555-0142",
    address: "18 Alder Court",
    notes: "Kitchen outlet is hot and smells like burning. No smoke or flame.",
    outcome: "Transferred to your phone at 9:43 PM",
  },
  {
    level: "routine",
    levelLabel: "Estimate",
    title: "EV charger install",
    time: "2:15 PM",
    caller: "Marcus Reed",
    phone: "(407) 555-0117",
    address: "902 Birchwood Avenue",
    notes: "Level 2 charger in an attached garage. 100-amp service. Car arrives in three weeks.",
    outcome: capabilities.calendarBooking ? "Estimate booked for Thursday, 8:00 AM" : "Asked for a call back today",
  },
];

/**
 * The calls in the product picture at the top of the page, newest first. The first is shown open.
 * Names, numbers and addresses are invented.
 */
export const heroCalls: CallRecord[] = [
  {
    ...heroTickets[0],
    duration: "1:48",
    short: "Transferred at 9:43 PM",
    lines: [
      { who: "Caller", says: "The outlet behind my stove is hot and it smells like something’s burning." },
      { who: "Fieldstone", says: "Do you see any smoke or flames right now?" },
    ],
  },
  {
    level: "routine",
    levelLabel: "Estimate",
    title: "Water heater replacement",
    time: "11:30 AM",
    caller: "Renee Okafor",
    phone: "(407) 555-0126",
    address: "5 Sumner Street",
    notes: "40-gallon gas heater, about 12 years old. Wants a price for a like-for-like swap.",
    outcome: capabilities.calendarBooking ? "Estimate booked for Thursday, 8:00 AM" : "Asked for a call back today",
    duration: "3:12",
    short: capabilities.calendarBooking ? "Booked for Thursday, 8:00 AM" : "Call back today",
  },
  {
    level: "urgent",
    levelLabel: "Urgent",
    title: "AC stopped cooling",
    time: "6:10 AM",
    caller: "Tom Alvarez",
    phone: "(407) 555-0188",
    address: "41 Quarry Lane",
    notes: "System runs but blows warm. 84 degrees inside. The unit is about eight years old.",
    outcome: "Texted to you at 6:12 AM, marked urgent",
    duration: "2:05",
    short: "Texted, marked urgent",
  },
];

export const definition = {
  heading: "What is an AI answering service?",
  /** Hands that can’t pick up a phone: the reason the service exists. */
  photo: photos.roofing,
  paragraphs: [
    "An AI answering service answers your business phone with an AI voice assistant when you can’t. It greets the caller in your company’s name, answers the questions you’ve given it answers to, takes down who is calling and why, and gets urgent calls to a person.",
    "You’ll also see it called an AI receptionist, an AI virtual receptionist or an AI phone answering system. They’re the same thing. What separates one from another is how well it knows your kind of business, what it does with an emergency, and how it bills.",
    "A live answering service does the same job with call-center operators and usually charges by the minute. For a small business, the AI kind costs less, answers every call at once and never puts anyone on hold.",
  ],
};

export const onEveryCall: { heading: string; stones: Stone[] } = {
  heading: "What an AI receptionist does on every call",
  stones: [
    {
      title: "Answers in your business name",
      body: "Callers hear your company’s name and a greeting you approve. It tells them up front that they’re talking to an automated assistant.",
    },
    {
      title: "Asks what you would ask",
      body: "Name, address, callback number, what’s wrong and how urgent it is, plus the questions your trade needs.",
    },
    {
      title: "Sends emergencies to you",
      body: "Sparks, gas, flooding, no heat in a freeze: you decide what counts. Those calls ring through to your phone.",
      accent: true,
    },
    {
      title: "Texts you the job",
      body: "Every call arrives as a short text and an email: who called, where they are and what they need. The recording and transcript are there when you want them.",
    },
    ...(capabilities.calendarBooking
      ? [
          {
            title: "Books the visit",
            body: "Connect your calendar and it offers the caller a real opening on the spot, so nobody waits for a call back to get on the schedule.",
          },
        ]
      : []),
    {
      title: "Takes a message for the rest",
      body: "Suppliers, inspectors, existing customers: it takes a clear message and passes it on.",
    },
  ],
};

export const setup: { heading: string; steps: Step[] } = {
  heading: "How it works: set up in three steps",
  steps: [
    {
      title: "Request a free trial",
      body: "Tell us your trade and where to reach you, and we’ll contact you to get the trial started. You begin with a call script written for your trade, not a blank page.",
    },
    {
      title: "Tell it about your shop",
      body: "Your services, your service area, your hours, and what counts as an emergency. Change any of it whenever you like.",
    },
    {
      title: "Forward your phone",
      body: "Keep your number. Forward calls all the time, after hours, or only when you don’t pick up. Jobs start arriving by text.",
    },
  ],
};

export const trades = {
  heading: "An AI receptionist for small business, written for your trade",
  body: "A general AI receptionist doesn’t know a tripped breaker from a burning smell. Fieldstone starts from a call script written for the work you do.",
  list: [
    {
      title: "Electricians",
      body: "Sorts sparks, smoke and outages from quotes for panels, chargers and generators.",
      href: "/electrician-answering-service",
      linkLabel: "Electrician answering service",
      photo: photos.electricians,
    },
    {
      title: "HVAC",
      body: "Knows no heat and no cooling from a tune-up, and asks about the age and type of the system.",
      href: "/hvac-answering-service",
      linkLabel: "HVAC answering service",
      photo: photos.hvac,
    },
    {
      title: "Plumbers",
      body: "Tells a burst pipe from a slow drain, and asks whether the water is shut off.",
      href: "/plumbing-answering-service",
      linkLabel: "Plumbing answering service",
      photo: photos.plumbers,
    },
    {
      title: "Contractors and remodelers",
      body: "Gets the project, the budget range and the timeline before the call reaches you.",
      href: "/contractor-answering-service",
      linkLabel: "Contractor answering service",
      photo: photos.contractors,
    },
    {
      title: "Property managers",
      body: "Takes maintenance requests by unit and sends real emergencies to the on-call tech.",
      href: "/property-management-answering-service",
      linkLabel: "Property management answering service",
      photo: photos.propertyManagement,
    },
  ] satisfies Stone[],
  other: "Not in the trades? Fieldstone answers for any small business that takes calls for service or appointments, such as cleaners, landscapers, pest control and auto shops. You start from a general script and make it yours.",
};

export const features: { heading: string; lead: string; table: TableData } = {
  heading: "AI receptionist software with nothing to install",
  lead: "There’s no app to install and no equipment to buy. It works with the phone you have: forward your line and it starts answering.",
  table: {
    caption: "What Fieldstone does and what each feature means for the business",
    columns: ["What it does", "What that means for you"],
    rows: [
      { label: "Answers 24 hours a day", cells: ["Nights, weekends and holidays are covered without overtime"] },
      { label: "Answers every call at once", cells: ["No busy signal and no hold music when several people call together"] },
      { label: "Uses your greeting and your answers", cells: ["Callers hear your company’s name, hours, service area and prices as you’ve given them"] },
      { label: "Starts from a script for your trade", cells: ["It asks the questions you would, from the first call"] },
      { label: "Transfers emergencies live", cells: ["The calls that can’t wait ring your phone, or your on-call person’s"] },
      { label: "Texts and emails every call", cells: ["The job is on your phone in writing before you’re down the ladder"] },
      { label: "Keeps recordings and transcripts", cells: ["You can check exactly what was said"] },
      ...(capabilities.calendarBooking
        ? [{ label: "Books into your calendar", cells: ["Callers get a real opening, not a promise of a call back"] }]
        : []),
      ...(capabilities.spanish ? [{ label: "Answers in Spanish", cells: ["It switches language when the caller does"] }] : []),
      { label: "Works with the number you have", cells: ["You forward your line. Your customers dial the same number."] },
    ],
  },
};

export const afterHours = {
  heading: "An after-hours answering service for small business",
  lead: "Plenty of owners only want cover when the shop is shut. You choose when Fieldstone steps in.",
  modes: [
    {
      title: "After hours only",
      body: "You answer during the day. Nights, weekends and holidays forward to Fieldstone.",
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
      body: "It answers every caller at the same moment, so a busy morning never means a full voicemail box.",
    },
  ] satisfies Stone[],
};

export const compare: { heading: string; table: TableData; note: string } = {
  heading: "AI phone answering service, live answering service or voicemail",
  table: {
    caption: "Voicemail, a live answering service and Fieldstone compared",
    columns: ["", "Voicemail", "Live answering service", "Fieldstone"],
    rows: [
      { label: "Answers at 2 a.m.", cells: ["Takes a message, if they leave one", "Yes", "Yes"] },
      { label: "Emergencies reach you", cells: ["When you check your messages", "Yes, by script", "Yes, by rules you set"] },
      { label: "Job details in writing", cells: ["No", "A message slip", "A full ticket, with the recording"] },
      { label: "Knows your trade", cells: ["No", "Depends on the operator", "Starts from your trade’s script"] },
      { label: "What you pay", cells: ["Nothing, plus the jobs you miss", "Usually by the minute or the call", `${price} a month, ${plan.includedMinutes} minutes included`] },
      { label: "Getting started", cells: ["Already there", "Usually a sales call and onboarding", "A free trial on your own phone line"] },
      { label: "A human voice", cells: ["Your recording", "Yes", "No. It’s an AI assistant, and it says so."] },
    ],
    highlightColumn: 2,
  },
  note: "If every caller has to reach a person, a live service is the right choice. Fieldstone is for businesses that want every call answered and written down without paying by the minute.",
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does an AI answering service cost for a small business?",
  lead: "Less than most owners expect, and far less than a person. These are typical published prices, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of ways to answer a small business phone",
    columns: ["Kind of service", "How it bills", "Typical monthly cost"],
    rows: [
      { label: "Voicemail", cells: ["Nothing", "$0, plus the callers who don’t leave a message"] },
      { label: "General AI answering service", cells: ["A monthly fee with a minute or call allowance", "$30 to $300"] },
      { label: "Live answering service", cells: ["By the minute or by the call", "$135 to $450 for small plans, more as calls grow"] },
      { label: "Full-time receptionist", cells: ["Wages, before benefits", "About $3,000"] },
      {
        label: "Fieldstone",
        cells: [`One monthly price with ${plan.includedMinutes} minutes included, then ${cents(plan.overagePerMinute)} a minute`, price],
      },
    ],
    highlightRow: 4,
    note: "Ranges come from published price guides and providers’ own pricing pages. Ask any provider for a quote at your call volume.",
  },
  after: "AI receptionist pricing usually comes down to minutes. Check how many are included, what an extra minute costs, and whether features such as call transfer are held back for a dearer plan.",
};

export const pricing = {
  heading: `One plan. ${price} a month.`,
  allowance: `${plan.includedMinutes} minutes of calls a month are included. Extra minutes are ${cents(plan.overagePerMinute)} each.`,
  covered: `At two to three minutes a call, that’s roughly ${callsCovered.low} to ${callsCovered.high} calls a month.`,
  includes: [
    "Every call answered, 24 hours a day",
    "Emergency calls transferred to your phone",
    "A text and an email for every call",
    "Recordings and transcripts",
    ...(capabilities.calendarBooking ? ["Booking into your calendar"] : []),
    "A call script written for your trade",
    "No setup fee and no contract",
  ],
  smallPrint: `Free for ${plan.trialDays} days. Cancel anytime.`,
};

export const worthIt = {
  heading: "Is an AI receptionist worth it for a small business?",
  paragraphs: [
    "A missed call is a job that went to someone else. You can’t pick up with your hands in a panel, your head in an attic or a customer standing in front of you, and plenty of callers won’t leave a voicemail. They call the next company on the list.",
    "So run your own numbers. Look at last week’s missed calls on your phone and count the ones from numbers you didn’t know. If there are hardly any, you don’t need an AI receptionist.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say five of those calls a week were new customers, and you’d have won one of them at $250. That’s about $1,000 a month of work that went elsewhere. The service costs ${price}.`,
  },
};

export const choosing = {
  heading: "How to choose the best AI answering service for a small business",
  lead: "Six things separate an AI receptionist that earns its keep from one that only takes messages.",
  points: [
    {
      title: "Does it know your kind of business?",
      body: "A general assistant takes a message. One set up for your trade asks the right questions and knows what’s urgent.",
    },
    {
      title: "What happens to an emergency?",
      body: "Look for a live transfer to a person, and a fallback when nobody answers.",
    },
    {
      title: "What’s missing from the cheapest plan?",
      body: "Some services keep call transfer or text alerts for dearer plans. Read what each plan leaves out.",
    },
    {
      title: "How does it bill?",
      body: "By the minute, by the call or by the month. Ask what your busiest month would cost.",
    },
    {
      title: "Can you try it on real calls?",
      body: "A free trial on your own phone line tells you more than any demo.",
    },
    {
      title: "Does it say it’s an AI?",
      body: "Callers forgive an automated assistant that’s upfront about it. They don’t forgive being fooled.",
    },
  ] satisfies Step[],
};

export const faqs: Faq[] = [
  {
    q: "How much does an AI receptionist cost for a small business?",
    a: `Fieldstone is ${price} a month with ${plan.includedMinutes} minutes of calls included, and ${cents(plan.overagePerMinute)} a minute after that. There is no setup fee and no contract. Most AI receptionists charge a monthly fee tied to minutes, typically between $30 and $300. Live services usually bill by the minute or by the call, so the bill moves with how busy you are.`,
  },
  {
    q: "What is the best AI receptionist for a small business?",
    a: "The best one knows your kind of business, gets emergencies to a person, puts every call in writing and has a price you can predict. For a trade or service business, that’s what Fieldstone is built to be. If you run a different kind of business, use the six questions above to compare the general tools.",
  },
  {
    q: "Is there a free AI answering service?",
    a: `Fieldstone is free for ${plan.trialDays} days, with everything included, so you can run real calls through it before you pay anything.`,
  },
  {
    q: "Is it a person or a machine?",
    a: "It’s an AI assistant, and its greeting says so. Most callers just want their problem written down and passed to someone who can fix it. Emergencies go to a person: you, or whoever is on call.",
  },
  {
    q: "Can I keep my phone number?",
    a: "Yes. You forward your existing number to Fieldstone. You can forward every call, only after hours, or only the calls you don’t pick up.",
  },
  {
    q: "Does it work with a cell phone or an office phone system?",
    a: "Yes. Anything that can forward calls can use it: a cell phone, a landline or an internet phone system.",
  },
  {
    q: "What happens on an emergency call?",
    a: "You decide what counts as an emergency for your business. When a caller describes one, Fieldstone gives the safety wording you approved and transfers the call to your on-call phone. You also get a text marked Emergency with the address and the problem.",
  },
  ...(capabilities.calendarBooking
    ? [
        {
          q: "Can an AI receptionist book appointments?",
          a: "Yes. Connect your calendar and Fieldstone offers the caller an open time during the call. Without a calendar, it takes the details and tells the caller when to expect a call back.",
        },
      ]
    : []),
  {
    q: "What if a caller asks something it doesn’t know?",
    a: "It doesn’t guess. It takes a message, tells the caller someone will get back to them, and marks the ticket so you can see what it couldn’t answer.",
  },
  {
    q: "How long does it take to set up?",
    a: "Request a trial and we’ll contact you to get it started. Plan on about an hour for the setup itself. Most of it is answering questions about your business: what you do, where you work, your hours and what counts as an emergency.",
  },
  {
    q: "Is there a contract?",
    a: "No. It’s month to month, and you can cancel whenever you like.",
  },
  ...(capabilities.spanish
    ? [{ q: "Does it speak Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Does Fieldstone work for businesses outside the trades?",
    a: "Yes. It answers the phone for any small business that takes calls for service or appointments. The scripts, the examples and the emergency handling are written for the trades, so that’s where it fits best.",
  },
];

export const closing = {
  heading: "Start the trial, forward your phone, and watch the first jobs come in.",
  body: `${site.name} is free for ${plan.trialDays} days. If it isn’t earning its keep, cancel anytime.`,
};
