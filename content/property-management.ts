import { photos } from "./photos";
import { capabilities, cents, plan, price } from "./site";
import type { CallRecord, Faq, JumpLink, Scenario, Step, Stone, TableData, Versus } from "./types";

/**
 * Property management page. Built for the search "property management answering service"
 * and its close variants: "ai receptionist for property management", "after hours answering
 * service property management", "answering service for property managers" and
 * "answering service for landlords". Each phrase appears where a person would say it.
 */

export const path = "/property-management-answering-service";
export const name = "Property management answering service";
export const inSentence: [string, string] = ["a", "property management answering service"];
export const alternateNames = [
  "Answering service for property managers",
  "AI receptionist for property management",
  "After-hours answering service for property management",
];
export const audience = "Property managers, landlords and property management companies";
export const formTrade = "Property management";

/** The trade at work. photos.ts lists the photos and where each came from. */
export const photo = photos.propertyManagement;

export const meta = {
  title: "Property Management Answering Service: 24/7 AI",
  description: `A 24/7 property management answering service run by AI. It takes after-hours maintenance calls by unit and sends emergencies to your on-call tech. ${price} a month.`,
};

export const hero = {
  heading: "Property management answering service that sorts the 2 a.m. calls.",
  lead: "Fieldstone is a 24/7 answering service for property managers, run by an AI assistant set up for rental property. It answers every tenant and every prospect, takes maintenance requests by property and unit, sends floods and no-heat calls straight to your on-call tech, and holds everything else for the morning.",
  shotLabel:
    "The Fieldstone call log with an emergency maintenance call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples.",
};

export const inShort = `A property management answering service picks up the phone for a property manager, takes maintenance requests from tenants, answers people asking about vacancies, and gets real emergencies to whoever is on call. Fieldstone does it with an AI assistant: it answers 24 hours a day, sorts emergencies from requests that can wait by the rules you set, and texts you each one with the property and unit. It costs ${price} a month.`;

/** The contents list sits above the guide half of the page and lists the sections that follow it. */
export const jumpLinks: JumpLink[] = [
  { href: "#what-it-is", label: "What it is" },
  { href: "#after-hours", label: "After hours" },
  { href: "#call-types", label: "Calls it handles" },
  { href: "#cost", label: "What it costs" },
  { href: "#ai-or-live", label: "AI or live" },
  { href: "#worth-it", label: "Is it worth it" },
  { href: "#choosing", label: "How to choose" },
  { href: "#faq", label: "Questions" },
];

export const definition = {
  heading: "What is a property management answering service?",
  paragraphs: [
    "A property management answering service picks up the calls your office can’t: after hours, on weekends, and during the day when everyone is out at a property. It takes maintenance requests from tenants, answers people asking about a vacancy, and works out which calls are real emergencies. Property managers and landlords use one so a burst pipe reaches the on-call tech in minutes, and a dripping faucet at midnight doesn’t wake anyone.",
    `Traditional services do this with call-center operators and bill by the minute or by the unit. Fieldstone is an AI assistant that answers every call at once and applies the emergency rules you set. It costs ${price} a month.`,
  ],
};

export const calls = {
  heading: "How Fieldstone handles a property management call",
  lead: "Three calls every property manager gets, and what happens on each. The callers and the properties are made up.",
};

/** Names, numbers, properties and rents below are invented for the examples. */
export const scenarios: Scenario[] = [
  {
    id: "ceiling-leak",
    heading: "Water coming through a ceiling at 11 at night",
    summary: "An emergency by anyone’s rules. Fieldstone gets the property and the unit, gives the safety wording you approved, and puts the tenant through to the on-call tech.",
    lines: [
      { who: "Caller", says: "Water’s pouring through my bathroom ceiling from the apartment above." },
      { who: "Fieldstone", says: "Which property and unit are you in?" },
      { who: "Caller", says: "Maple Court, unit 2B." },
      { who: "Fieldstone", says: "Thank you. Keep clear of any water near lights or outlets. I’m connecting you to the on-call maintenance tech now." },
    ],
    ticket: {
      level: "emergency",
      levelLabel: "Emergency",
      title: "Water through a bathroom ceiling",
      time: "11:26 PM",
      caller: "Jasmine Porter",
      phone: "(615) 555-0193",
      address: "Maple Court, Unit 2B",
      notes: "Water coming through the bathroom ceiling from the unit above, 3B. Started ten minutes ago and still coming. Permission to enter given.",
      outcome: "Transferred to your on-call tech at 11:27 PM",
    },
  },
  {
    id: "leasing",
    heading: "A prospect asking about a two-bedroom",
    summary: "A leasing call after the office has closed. Fieldstone answers from the listing details you gave it, so the caller doesn’t move on to the next listing.",
    lines: [
      { who: "Caller", says: "Is the two-bedroom at Maple Court still available? What’s the rent?" },
      { who: "Fieldstone", says: "It is. It’s $1,650 a month, available on the first. Do you have any pets, and when do you need to move in?" },
      { who: "Caller", says: "One cat, and we’d like to move in on the first." },
      { who: "Fieldstone", says: "Cats are welcome with a pet deposit. Would you like to come and see it?" },
    ],
    ticket: {
      level: "routine",
      levelLabel: "Leasing",
      title: "Showing for a two-bedroom",
      time: "5:48 PM",
      caller: "Owen Bradley",
      phone: "(615) 555-0121",
      address: "Maple Court, Unit 4A",
      notes: "Asked about the two-bedroom at $1,650. Wants to move in on the first. Has one cat, and was told about the pet deposit.",
      outcome: capabilities.calendarBooking ? "Showing booked for Saturday, 11:00 AM" : "Asked for a call back tomorrow",
    },
  },
  {
    id: "no-heat",
    heading: "No heat in one apartment at six in the morning",
    summary: "Whether this call wakes someone is your decision. Under the rule set here, no heat is an emergency below freezing and urgent above it, so this is the first thing the office sees.",
    lines: [
      { who: "Caller", says: "My heat’s been off all night and it’s cold in here." },
      { who: "Fieldstone", says: "Which property and unit are you in?" },
      { who: "Caller", says: "Linden Terrace, unit 12." },
      { who: "Fieldstone", says: "Thank you. What does the thermostat read, and is the heat off in the whole building or only in your unit?" },
    ],
    ticket: {
      level: "urgent",
      levelLabel: "Urgent",
      title: "No heat in one unit",
      time: "6:12 AM",
      caller: "Marisol Vega",
      phone: "(615) 555-0166",
      address: "Linden Terrace, Unit 12",
      notes: "Heat off since last night. Thermostat reads 61°F. Neighbors have heat. It is 38°F outside. Permission to enter given.",
      outcome: "Texted to you at 6:14 AM, marked urgent",
    },
  },
];

/** The calls in the product picture at the top of the page, newest first. The first is shown open. */
export const heroCalls: CallRecord[] = [
  { ...scenarios[0].ticket, lines: scenarios[0].lines, duration: "1:19", short: "Transferred at 11:27 PM" },
  {
    ...scenarios[1].ticket,
    duration: "3:05",
    short: capabilities.calendarBooking ? "Showing Saturday, 11:00 AM" : "Call back tomorrow",
  },
  { ...scenarios[2].ticket, duration: "2:12", short: "Texted, marked urgent" },
];

export const emergencies = {
  heading: "Maintenance emergencies go to a person. Every time.",
  lead: "No AI should decide on its own what a flooded apartment can wait for. You set the rules, and Fieldstone’s job is to apply them the same way on every call and get your on-call tech on the line.",
  steps: [
    {
      title: "It follows your rules",
      body: "Fire or smoke, flooding, a sewage backup, a gas smell, no heat in freezing weather, no water, a door that won’t lock. You decide what’s on the list.",
    },
    {
      title: "It says the safe thing",
      body: "For fire, smoke or anyone hurt: hang up and call 911. For a gas smell: get everyone out and call 911 or the gas company from outside. For flooding: keep clear of water near outlets. You approve the wording.",
    },
    {
      title: "It reaches your tech",
      body: capabilities.backupNumber
        ? "The tenant is transferred to the tech on call, then to your backup number if that phone isn’t picked up."
        : "The tenant is transferred to the tech on call, for the hours you set.",
    },
    {
      title: "It never leaves the tenant hanging",
      body: "If nobody picks up, it tells the tenant that maintenance has been alerted, and texts you the property, the unit and the problem marked Emergency.",
    },
  ] satisfies Step[],
};

export const afterHours = {
  heading: "An after-hours answering service for property management",
  lead: "Tenants call when they’re home, which is usually when your office is closed. Fieldstone covers every hour you don’t, and you choose which ones.",
  modes: [
    {
      title: "After hours only",
      body: "The office answers while it’s open. From closing time until morning, and on weekends and holidays, the line forwards to Fieldstone.",
    },
    {
      title: "When the office is busy",
      body: "The office phones get the first try. Whatever nobody can get to goes to Fieldstone, not to voicemail.",
    },
    {
      title: "The maintenance line, all the time",
      body: "Give tenants one number for maintenance. Every request is taken the same way, day or night, and the office line stays free.",
    },
    {
      title: "When a whole building calls",
      body: "When the power or the water goes out at a property, it answers every tenant at the same moment, and each unit’s call is logged.",
    },
  ] satisfies Stone[],
  close: "Overnight, a request that can wait is on your phone as a ticket with the property and unit when you wake up. An emergency rings your on-call tech.",
};

export const questions = {
  heading: "It asks what your maintenance coordinator would ask",
  lead: "The right questions on the first call save your team a call back and a wasted trip. These are where the property management script starts, and you can change every one of them.",
  sets: [
    {
      title: "Every maintenance call",
      body: "Which property and unit? What’s the problem, and since when? Do we have permission to enter? Are there pets in the unit?",
    },
    {
      title: "Leaks and flooding",
      body: "Is water still coming? Where from? Is it reaching another unit, or anything electrical?",
    },
    {
      title: "Heat and air conditioning",
      body: "What does the thermostat read? One unit or the whole building? Is anyone elderly, very young or unwell at home?",
    },
    {
      title: "Lockouts and security",
      body: "What’s your name and unit? Is anyone locked inside, or in danger? Does the door or window still lock?",
    },
    {
      title: "Leasing calls",
      body: "Which property or listing? When do you need to move? Any pets? When can you come and see it?",
    },
    {
      title: "Owners and vendors",
      body: "Which property is this about? Is it an approval, an invoice or a schedule? Who should call you back, and by when?",
    },
  ] satisfies Stone[],
};

export const callTypes: { heading: string; lead: string; table: TableData } = {
  heading: "The calls a property manager gets, and what happens to each",
  lead: "A lockout, a leak and a late-rent question shouldn’t all arrive looking the same. Each call is sorted by what it needs.",
  table: {
    caption: "How Fieldstone handles each kind of call to a property management office",
    columns: ["The call", "What Fieldstone does", "What you get"],
    rows: [
      {
        label: "Fire, smoke, a gas smell or someone hurt",
        cells: ["Tells the caller to hang up and call 911, and with a gas smell to get everyone outside first", "A text marked Emergency that shows the caller’s number"],
      },
      {
        label: "Flooding, a burst pipe, a sewage backup",
        cells: ["Gets the property and unit, gives your safety wording and transfers the call live", "The tenant on your tech’s phone, and a text marked Emergency"],
      },
      {
        label: "No heat, no air conditioning, no water",
        cells: ["Asks the thermostat reading and whether it’s one unit or the building, then follows your rule", "A transfer or an urgent ticket, according to your rule"],
      },
      {
        label: "Lockouts",
        cells: ["Takes the caller’s name and unit and gives your lockout policy", "A transfer, a ticket or your locksmith’s number, whichever you set"],
      },
      {
        label: "Routine maintenance requests",
        cells: ["Takes the unit, the problem, permission to enter and any pets", "A work request for the morning"],
      },
      {
        label: "Noise and neighbor complaints",
        cells: ["Takes the units involved and what’s happening", "A message for the property manager"],
      },
      {
        label: "Leasing inquiries",
        cells: ["Answers from the listing details you provide, and asks about the move-in date and pets", capabilities.calendarBooking ? "A lead, or a showing on your calendar" : "A lead to call back"],
      },
      {
        label: "Rent and account questions",
        cells: ["Shares your payment options and office hours, and takes a message about anything to do with a balance", "A message with the tenant’s name and unit"],
      },
      {
        label: "Owners and vendors",
        cells: ["Takes the property, the question and who should call back", "A message, not marked urgent"],
      },
      {
        label: "Sales calls",
        cells: ["Takes a message", "A short note, left for office hours"],
      },
    ],
  },
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does a property management answering service cost?",
  lead: "It depends on who answers, and on whether you pay by the minute, by the call or by the unit. These are typical published prices, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of answering services for a small property management company",
    columns: ["Kind of service", "How it bills", "Typical monthly cost"],
    rows: [
      {
        label: "Live answering service",
        cells: ["By the minute or by the call, often with after-hours and holiday rates", "$135 to $450 for small plans; $330 to $925 at 250 to 500 minutes"],
      },
      {
        label: "Maintenance call center from a property software company",
        cells: ["By the unit, with a monthly minimum", "About $1.10 a unit at one large provider, or $330 for 300 units"],
      },
      { label: "General AI answering service", cells: ["A monthly fee with a minute allowance", "$30 to $300"] },
      { label: "Full-time receptionist", cells: ["Wages, before benefits", "About $3,000"] },
      {
        label: "Fieldstone",
        cells: [`One monthly price with ${plan.includedMinutes} minutes included, then ${cents(plan.overagePerMinute)} a minute`, price],
      },
    ],
    highlightRow: 4,
    note: "Ranges come from published price guides and providers’ own pricing pages. Ask any provider for a quote at your unit count and call volume.",
  },
  after: "Per-unit pricing is easy to budget, but it grows with every door you add, whether or not the phone rings. Per-minute pricing does the opposite. Work out both at your own unit count before you compare them with a flat monthly price.",
};

export const aiOrLive: { heading: string; sides: Versus[]; close: string } = {
  heading: "An AI receptionist for property management, or a live service?",
  sides: [
    {
      title: "A live service fits when",
      points: [
        "Every tenant has to reach a person, every time",
        "You want operators who create work orders inside your property management software",
        "You manage enough units to pay for a dedicated maintenance desk",
      ],
    },
    {
      title: "Fieldstone fits when",
      points: [
        "You manage a few dozen to a few hundred units with a small team",
        "You want your emergency rules applied the same way on every call, at 2 p.m. or 2 a.m.",
        "You want a price that doesn’t grow with every door, with emergencies still reaching a person",
      ],
    },
  ],
  close: "Most small property managers want both: an assistant that answers every tenant and every prospect and sorts what they need, and a person, your on-call tech, for the calls that can’t wait. Fieldstone is set up to do both.",
};

export const worthIt = {
  heading: "Is an answering service worth it for a property manager?",
  paragraphs: [
    "Use your own call log. Count last month’s after-hours calls, then count how many of them truly couldn’t wait until morning.",
    "If you carry the on-call phone yourself, the routine calls are what wear you down. If nobody carries it, the emergencies are the risk. An answering service is worth it when it fixes whichever of those you have.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say you manage 150 units and take eight after-hours calls a week, two of them real emergencies. A service that sorts them wakes your tech twice and has the other six written up by morning. And one leak that runs from midnight until the office opens can cost more than a year of the service, which is $${(plan.price * 12).toLocaleString("en-US")}.`,
  },
};

export const choosing = {
  heading: "How to choose the best property management answering service",
  lead: "Whoever you go with, these six questions separate a service that protects your properties from one that only takes messages.",
  points: [
    {
      title: "Who decides what’s an emergency?",
      body: "You should, in writing, before the first call. Ask to see exactly how your rules are applied at 2 a.m.",
    },
    {
      title: "How do emergencies reach your on-call tech?",
      body: "Ask whether the tenant is transferred live, and what happens if your tech doesn’t pick up.",
    },
    {
      title: "Does every message name the property and unit?",
      body: "A request without a unit number is a call back. It should be asked on every call, every time.",
    },
    {
      title: "What is the bill based on?",
      body: "By the minute, by the call or by the unit. Work out the bill at your unit count, for a normal month and for the month a building loses heat.",
    },
    {
      title: "Can it answer leasing calls, or only take messages?",
      body: "A prospect who can’t get the rent and the availability at 7 p.m. moves on to the next listing.",
    },
    {
      title: "What record do you get?",
      body: "A written request with a time, a recording and a transcript protects you when a tenant says they called and nobody answered.",
    },
  ] satisfies Step[],
  close: "Fieldstone was designed around those six questions. Put them to the other services you look at.",
};

export const setup = {
  heading: "How to set up a property management answering service",
  steps: [
    {
      title: "Request a free trial",
      body: "Request the trial and we’ll be in touch to set it up. The emergency rules, the questions and the ticket format are already written for rental property.",
    },
    {
      title: "Tell it about your properties",
      body: "The names and addresses tenants use. What counts as an emergency. Your lockout policy, your office hours and who is on call. Your vacancies, if you want leasing calls answered.",
    },
    {
      title: "Forward your phone",
      body: "Keep your number. Forward the maintenance line, after-hours calls, or only the calls your office can’t get to. Requests start arriving by text.",
    },
  ] satisfies Step[],
};

export const faqHeading = "Questions about answering services for property managers";

export const faqs: Faq[] = [
  {
    q: "How much does a property management answering service cost?",
    a: `Fieldstone costs ${price} a month at any unit count. That covers ${plan.includedMinutes} minutes of calls, and minutes beyond that are ${cents(plan.overagePerMinute)} each. You won’t pay a setup fee or sign a contract. Live answering services usually bill by the minute, and call centers tied to property management software usually bill by the unit.`,
  },
  {
    q: "What is the best property management answering service?",
    a: "For a small or mid-size portfolio, the best one applies your emergency rules the same way every time, gets real emergencies to a person, names the property and unit on every request, and keeps a record of each call. Large portfolios often want a call center that works inside their property management software. The six questions above will tell you which kind you need.",
  },
  {
    q: "Is there an AI receptionist for property management?",
    a: "Yes. Fieldstone is an AI receptionist set up for property managers. It starts from a script written for rental property, so it already asks for the property and unit, permission to enter and pets, and it already tells a flood from a dripping faucet.",
  },
  {
    q: "Do tenants talk to a person or to AI?",
    a: "To an AI assistant, which says so in its greeting. It takes the requests that can be written down and dealt with in the morning. The calls that can’t wait, such as a flooding apartment, go to your on-call tech.",
  },
  {
    q: "What counts as a maintenance emergency?",
    a: "You decide, and Fieldstone applies it the same way every time. A common list is fire or smoke, flooding or a burst pipe, a sewage backup, a gas smell, no heat in freezing weather, no water, and a door or window that won’t lock. A dripping faucet, a broken dishwasher or a hallway light can wait for the morning. Check your leases and local housing rules when you write the list.",
  },
  {
    q: "How do after-hours emergencies reach my on-call tech?",
    a: capabilities.backupNumber
      ? "The tenant is transferred straight to your on-call tech, or to the backup number when the first phone goes unanswered. A text marked Emergency goes out at the same time with the property, the unit and the problem."
      : "The tenant is transferred straight to your on-call tech. A text marked Emergency goes out at the same time with the property, the unit and the problem.",
  },
  {
    q: "Does it work as an answering service for landlords with a few units?",
    a: "Yes. A landlord with a handful of units gets the same thing: tenants reach an answer at any hour, real emergencies ring your phone, and everything else waits as a text. The price is the same at any unit count, which makes it better value at 30 units than at three.",
  },
  {
    q: "Can it answer leasing calls and book showings?",
    a: capabilities.calendarBooking
      ? "Yes. Give it your vacancies with the rent, the deposit and the pet policy, and it answers from those. With your calendar connected, it books the showing during the call."
      : "It answers from the vacancies, rents, deposits and pet policy you give it, and takes the caller’s details so you can arrange the showing.",
  },
  {
    q: "Does it screen or approve applicants?",
    a: "No. It doesn’t ask about, or decide, who qualifies. It gives every caller the same listing details and takes their contact information. Screening stays with you and your process.",
  },
  {
    q: "Does it work with AppFolio, Buildium or Yardi?",
    a: "Fieldstone sends every request to you by text and email with the property and unit, which works alongside any software. It doesn’t create work orders in those systems directly. If you want the service itself to enter requests into your software, a call center built around that software will suit you better.",
  },
  {
    q: "What does it tell a tenant who is locked out?",
    a: "Whatever your policy is: that maintenance will come and what it costs, that they should call the locksmith you name, or, when someone is locked inside or in danger, that it’s transferring the call. It takes the caller’s name and unit so you can check them against the lease.",
  },
  {
    q: "Can it take rent payments or talk about a balance?",
    a: "No. It tells tenants how to pay, using the options you give it, and takes a message about anything to do with a balance or a late fee. It doesn’t take card numbers and it doesn’t look up accounts.",
  },
  {
    q: "Is there a record if a tenant says they called?",
    a: "Yes. Every call is logged with its time, a recording and a transcript, along with the text that was sent to you.",
  },
  {
    q: "Do tenants have to call a new number?",
    a: "No. You forward your existing office or maintenance line to Fieldstone, and tenants keep calling the number they already have.",
  },
  ...(capabilities.spanish
    ? [{ q: "Can it take calls in Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Is there a contract, or a charge per unit?",
    a: "No to both. It’s one monthly price with no term, and adding units doesn’t change it.",
  },
  {
    q: "What if a tenant asks something it doesn’t know?",
    a: "It doesn’t guess, least of all about a lease. It takes the question, tells the tenant the office will follow up, and marks the ticket so you can see what was asked.",
  },
];

export const notYou = "Not a property manager?";

export const closing = {
  heading: "Let the on-call phone ring only when it should.",
  body: `Free for ${plan.trialDays} days. Forward your maintenance line and see what comes in.`,
};
