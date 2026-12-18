import { photos } from "./photos";
import { callsCovered, capabilities, cents, plan, price } from "./site";
import type { CallRecord, Faq, JumpLink, Scenario, Step, Stone, TableData, Versus } from "./types";

/**
 * HVAC page. Built for the search "hvac answering service" and its close variants:
 * "answering service for hvac company", "best answering service for hvac company",
 * "ai receptionist for hvac" and "ai answering service for hvac".
 * Each phrase appears where a person would say it.
 */

export const path = "/hvac-answering-service";
export const name = "HVAC answering service";
export const inSentence: [string, string] = ["an", "HVAC answering service"];
export const alternateNames = ["Answering service for HVAC companies", "AI receptionist for HVAC", "AI answering service for HVAC"];
export const audience = "HVAC contractors and heating and cooling companies";
export const formTrade = "HVAC";

/** The trade at work. photos.ts lists the photos and where each came from. */
export const photo = photos.hvac;

export const meta = {
  title: "HVAC Answering Service: 24/7 AI, Free Trial",
  description: `Fieldstone is a 24/7 HVAC answering service run by AI. It answers every call, sends no-heat calls to your on-call tech and texts you the job. ${price} a month.`,
};

export const hero = {
  heading: "The HVAC answering service for the day everyone calls at once.",
  lead: "Fieldstone is a 24/7 answering service for HVAC companies, run by an AI assistant set up for heating and cooling work. It answers every call at once, asks what a good dispatcher would ask, sends no-heat emergencies straight to your on-call tech, and texts you everything else as a job.",
  shotLabel:
    "The Fieldstone call log with an emergency no-heat call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples.",
};

export const inShort = `An HVAC answering service picks up the phone when a heating and cooling company can’t, takes the caller’s details and gets no-heat and no-cooling emergencies to whoever is on call. Fieldstone does it with an AI assistant: it answers 24 hours a day, follows a script written for HVAC work, hands emergencies to a person and texts you every job. It costs ${price} a month.`;

/** The contents list sits above the guide half of the page and lists the sections that follow it. */
export const jumpLinks: JumpLink[] = [
  { href: "#what-it-is", label: "What it is" },
  { href: "#after-hours", label: "Nights and peak season" },
  { href: "#call-types", label: "Calls it handles" },
  { href: "#cost", label: "What it costs" },
  { href: "#ai-or-live", label: "AI or live" },
  { href: "#worth-it", label: "Is it worth it" },
  { href: "#choosing", label: "How to choose" },
  { href: "#faq", label: "Questions" },
];

export const definition = {
  heading: "What is an HVAC answering service?",
  paragraphs: [
    "An HVAC answering service picks up when your office can’t: when every tech is in an attic or on a roof, when the lines are full on the first hot day, and at night when a furnace quits. It takes the caller’s name, address and problem, works out whether it can wait until morning, and passes the job to you. Heating and cooling companies use one so a new customer never reaches voicemail and a house with no heat never waits for the office to open.",
    `Traditional services do this with call-center operators and bill by the minute, which means the bill is highest in the weeks you’re busiest. Fieldstone answers with an AI assistant instead. Every call is picked up at once and taken through a script written for heating and cooling work, for ${price} a month.`,
  ],
};

export const calls = {
  heading: "How Fieldstone handles an HVAC call",
  lead: "Three calls every heating and cooling company gets, and what happens on each. The names and addresses are invented.",
};

/** Names, numbers and addresses below are invented for the examples. */
export const scenarios: Scenario[] = [
  {
    id: "no-heat",
    heading: "A furnace that quit on a freezing night",
    summary: "An emergency call. Fieldstone asks about gas and carbon monoxide first, finds out who is in the house, and puts the caller through to whoever is on call.",
    lines: [
      { who: "Caller", says: "Our furnace stopped and the house is down to 58. We’ve got a baby here." },
      { who: "Fieldstone", says: "Any gas smell, or a carbon monoxide alarm?" },
      { who: "Caller", says: "No, nothing like that. It just won’t come on." },
      { who: "Fieldstone", says: "Okay. With a baby in the house I’m treating this as an emergency. I’m connecting you to the on-call technician now." },
    ],
    ticket: {
      level: "emergency",
      levelLabel: "Emergency",
      title: "No heat, infant in the home",
      time: "11:48 PM",
      caller: "Renee Alvarez",
      phone: "(614) 555-0126",
      address: "41 Juniper Lane",
      notes: "Gas furnace won’t start. House at 58°F and falling. No gas smell, no CO alarm. Infant in the home.",
      outcome: "Transferred to your on-call phone at 11:50 PM",
    },
  },
  {
    id: "replacement-quote",
    heading: "A 17-year-old system and a replacement quote",
    summary: "A sales call. Fieldstone gets what your comfort advisor needs before the visit, so nobody drives out to learn the age of the system.",
    lines: [
      { who: "Caller", says: "Our furnace and AC are on their last legs. I’d like a price on replacing them." },
      { who: "Fieldstone", says: "I can set that up. Roughly how old is the system, and is the heat gas or electric?" },
      { who: "Caller", says: "About 17 years. It’s a gas furnace." },
      { who: "Fieldstone", says: "Thanks. About how big is the house, and are there rooms that never get comfortable?" },
    ],
    ticket: {
      level: "routine",
      levelLabel: "Estimate",
      title: "Furnace and AC replacement",
      time: "10:20 AM",
      caller: "Tom Okafor",
      phone: "(614) 555-0171",
      address: "560 Larkspur Drive",
      notes: "Gas furnace and central AC, both about 17 years old. Two stories, about 2,100 square feet. Upstairs bedrooms never warm up. Wants it done this month.",
      outcome: capabilities.calendarBooking ? "Estimate booked for Tuesday, 4:00 PM" : "Asked for a call back today",
    },
  },
  {
    id: "heat-pump",
    heading: "A heat pump blowing cool air",
    summary: "Not an emergency while the house is holding its temperature, but not one for next week. Fieldstone checks, then marks it urgent so it’s the first thing you see.",
    lines: [
      { who: "Caller", says: "My heat pump runs all the time and the air coming out feels cool." },
      { who: "Fieldstone", says: "Is the house holding its temperature, and does the thermostat show auxiliary or emergency heat?" },
      { who: "Caller", says: "It’s holding at 66. It says aux heat." },
      { who: "Fieldstone", says: "Okay. I’m marking this urgent so a technician sees it first. Is there ice on the outdoor unit?" },
    ],
    ticket: {
      level: "urgent",
      levelLabel: "Urgent",
      title: "Heat pump blowing cool, on aux heat",
      time: "6:40 AM",
      caller: "Linda Kowalski",
      phone: "(614) 555-0108",
      address: "9 Tamarack Court",
      notes: "Heat pump runs constantly and the air feels cool. House holding at 66°F on auxiliary heat. Heavy frost on the outdoor unit. Started yesterday.",
      outcome: "Texted to you at 6:43 AM, marked urgent",
    },
  },
];

/** The calls in the product picture at the top of the page, newest first. The first is shown open. */
export const heroCalls: CallRecord[] = [
  { ...scenarios[0].ticket, lines: scenarios[0].lines, duration: "2:04", short: "Transferred at 11:50 PM" },
  {
    ...scenarios[1].ticket,
    duration: "3:36",
    short: capabilities.calendarBooking ? "Booked for Tuesday, 4:00 PM" : "Call back today",
  },
  { ...scenarios[2].ticket, duration: "2:31", short: "Texted, marked urgent" },
];

export const emergencies = {
  heading: "HVAC emergencies go to a person. Every time.",
  lead: "No AI should troubleshoot a furnace over the phone. Fieldstone’s job is to spot an emergency quickly and get a person on the line.",
  steps: [
    {
      title: "It listens for emergencies",
      body: "No heat in freezing weather. No cooling in extreme heat when someone elderly, very young or unwell is at home. Water coming through a ceiling. A burning smell. You set the list.",
    },
    {
      title: "It says the safe thing",
      body: "For a gas smell or a carbon monoxide alarm: get everyone outside and call 911 or the gas company from there. For smoke or flames: get out and call 911. You approve the wording.",
    },
    {
      title: "It rings your on-call tech",
      body: capabilities.backupNumber
        ? "Your on-call tech’s phone rings with the caller on the line. If it isn’t answered, the call goes to the backup number you chose."
        : "Your on-call tech’s phone rings with the caller on the line, during the hours you set.",
    },
    {
      title: "It stays with the caller",
      body: "When no one answers, the caller hears that your on-call tech has been alerted, and you get a text marked Emergency with the address and the problem.",
    },
  ] satisfies Step[],
};

export const afterHours = {
  heading: "A 24-hour answering service for HVAC companies",
  lead: "Furnaces quit at night, and air conditioners quit on the hottest afternoon of the year. Fieldstone picks up at any hour, and you decide which calls it gets.",
  modes: [
    {
      title: "After hours only",
      body: "Your office keeps the phones in working hours. Fieldstone takes nights, weekends and holidays.",
    },
    {
      title: "When the office can’t get to it",
      body: "The office line rings as usual. A call nobody picks up goes to Fieldstone, not to voicemail.",
    },
    {
      title: "All the time",
      body: "Every call goes to Fieldstone, and your office works from the tickets.",
    },
    {
      title: "On the first hot day",
      body: "When the whole town calls in one afternoon, it answers every caller at the same moment. Nobody sits on hold and then tries the next company.",
    },
  ] satisfies Stone[],
  close: "Overnight, a tune-up request or a thermostat question is on your phone as a ticket when you wake up. A house with no heat rings your on-call number.",
};

export const questions = {
  heading: "It asks what a good dispatcher would ask",
  lead: "The right questions on the first call tell you which tech to send and what to put on the truck. These are where the HVAC script starts, and you can change every one of them.",
  sets: [
    {
      title: "No heat",
      body: "Is it a furnace, a boiler or a heat pump? Gas, oil, propane or electric? What’s the temperature in the house now? Who is at home?",
    },
    {
      title: "No cooling",
      body: "Is the outdoor unit running? Is there ice on it or on the lines? Is air moving at the vents?",
    },
    {
      title: "Replacements and new systems",
      body: "How old is the system? How big is the home? Which rooms are never comfortable? Has the old one stopped, or is it a repair-or-replace decision?",
    },
    {
      title: "Maintenance",
      body: "Are you on a maintenance plan? Heating, cooling or both? When was it last serviced?",
    },
    {
      title: "Leaks, noises and smells",
      body: "Where is the water, and how much? What does the noise sound like, and when? Is the smell burning or musty?",
    },
    {
      title: "Commercial",
      body: "A rooftop unit, a split system or refrigeration? Is the business affected right now? Who can give roof access, and when?",
    },
  ] satisfies Stone[],
};

export const callTypes: { heading: string; lead: string; table: TableData } = {
  heading: "The calls an HVAC company gets, and what happens to each",
  lead: "A tune-up and a house with no heat shouldn’t sit in the same pile. Fieldstone sorts each call by what it is.",
  table: {
    caption: "How Fieldstone handles each kind of call to an HVAC company",
    columns: ["The call", "What Fieldstone does", "What you get"],
    rows: [
      {
        label: "A gas smell or a carbon monoxide alarm",
        cells: ["Tells the caller to get everyone outside and call 911 or the gas company from there", "A text marked Emergency with the caller’s number"],
      },
      {
        label: "No heat in freezing weather",
        cells: ["Asks the system type, the indoor temperature and who is at home, then transfers the call live", "Your tech on the line, and a text marked Emergency"],
      },
      {
        label: "No cooling",
        cells: ["Asks about the outdoor unit, ice and airflow, then follows your rule for the heat and for who is at home", "A live transfer or an urgent ticket, by your rule"],
      },
      {
        label: "Water from a unit or through a ceiling",
        cells: ["Asks where it is, how much, and whether it’s near anything electrical", "An urgent ticket, or a transfer if you’ve set one"],
      },
      {
        label: "A system that runs but can’t keep up",
        cells: ["Takes the symptoms, the thermostat setting and the age of the system", capabilities.calendarBooking ? "A service ticket, or a visit on your calendar" : "A service ticket"],
      },
      {
        label: "Replacement and new-system quotes",
        cells: ["Asks the age of the system, the size of the home and what’s driving the change", "An estimate request with the system’s details"],
      },
      {
        label: "Maintenance plans and tune-ups",
        cells: ["Asks whether the caller is a plan member and which visit they need", capabilities.calendarBooking ? "A booked tune-up or a ticket" : "A tune-up request"],
      },
      {
        label: "Commercial and refrigeration",
        cells: ["Asks the equipment, whether the business is affected, and who can give access", "A ticket ranked by urgency"],
      },
      {
        label: "Existing customers",
        cells: ["Takes the reschedule, the billing question or the warranty claim", "A message naming the customer, with their number"],
      },
      {
        label: "Distributors, inspectors and sales calls",
        cells: ["Takes a message", "A note at the bottom of the list"],
      },
    ],
  },
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does an HVAC answering service cost?",
  lead: "The answer turns on who picks up and how they charge. These are typical published prices for a small heating and cooling company, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of answering services for a small HVAC company",
    columns: ["Kind of service", "How it bills", "Typical monthly cost"],
    rows: [
      {
        label: "Live answering service",
        cells: ["By the minute or by the call, often with after-hours and holiday rates", "$135 to $450 for small plans; $330 to $925 at 250 to 500 minutes"],
      },
      { label: "General AI answering service", cells: ["A monthly fee with a minute allowance", "$30 to $300"] },
      {
        label: "AI built around dispatch software, for larger companies",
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
  after: "For an HVAC company, how a service bills matters more than its headline price. A per-minute plan costs least in the mild months and most in a heat wave or a cold snap, which is when you have the least time to watch it. Ask every provider what your busiest month last year would have cost.",
};

export const aiOrLive: { heading: string; sides: Versus[]; close: string } = {
  heading: "AI or a live answering service: which suits an HVAC company?",
  sides: [
    {
      title: "A live service fits when",
      points: [
        "No caller should ever reach anything but a person",
        "You want operators who work inside your dispatch software",
        "You’d rather pay more in peak season than have any caller hear an automated voice",
      ],
    },
    {
      title: "Fieldstone fits when",
      points: [
        "Your phones are busiest exactly when your people are",
        "You want the same questions asked on every call, in a heat wave or at 2 a.m.",
        "You want to know the bill in advance, and still have emergencies reach a person",
      ],
    },
  ],
  close: "Most small HVAC companies want both: an assistant that answers and sorts every call the moment it rings, and a person, your office or your on-call tech, for the calls that need one. Fieldstone is built to work that way.",
};

export const worthIt = {
  heading: "Is an answering service worth it for an HVAC company?",
  paragraphs: [
    "Run your own numbers. Pull the phone log for your busiest week last season and count the calls that rang out or went to voicemail.",
    "A caller with no cooling rarely leaves a message and waits. They call the next company on the list. If that happened a handful of times that week, the question is only which kind of service you want.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say you missed three new customers a week through the season, and one in three would have booked a $350 repair. That’s about four jobs a month, or roughly $1,500 of work, before counting the repair that turns into a new system. Fieldstone costs ${price} for the month.`,
  },
};

export const choosing = {
  heading: "How to choose the best answering service for an HVAC company",
  lead: "Whoever you go with, these six questions separate a service that helps a heating and cooling company from one that only takes messages.",
  points: [
    {
      title: "What does it do with a no-heat call at night?",
      body: "A message isn’t good enough in January. The caller should be asked the right questions and put through to whoever is on call.",
    },
    {
      title: "What does it say about gas and carbon monoxide?",
      body: "It should tell the caller to get outside and call 911 or the gas company, not keep them on the line while it takes a message.",
    },
    {
      title: "What does your busiest month cost?",
      body: "Ask for a sample bill for a heat-wave week with the nights and weekends in it, not for an average month.",
    },
    {
      title: "How many calls can it take at once?",
      body: "On the first hot day, the answer decides whether a caller reaches you or the next company.",
    },
    {
      title: "Does it know HVAC?",
      body: "It should ask about the system type, the indoor temperature and the maintenance plan without being told to on every call.",
    },
    {
      title: "What reaches your office after a call?",
      body: "A written job with the address, the system and the symptoms beats a voicemail someone has to play back.",
    },
  ] satisfies Step[],
  close: "Fieldstone was built to answer all six well. Ask them of every provider on your list.",
};

export const setup = {
  heading: "How to set up an answering service for your HVAC business",
  steps: [
    {
      title: "Request a free trial",
      body: "Send in the request form and we’ll get in touch to start your trial. The emergency list, the questions and the ticket format are already written for heating and cooling work.",
    },
    {
      title: "Tell it about your company",
      body: "Whether you work on homes, businesses or both. The area you cover and the hours you keep. Your diagnostic fee and maintenance plan, if you want them shared. Which tech is on call each night.",
    },
    {
      title: "Forward your phone",
      body: "Keep the number on your trucks. Forward all calls, only the after-hours ones, or only those your office can’t get to, and jobs start coming in by text.",
    },
  ] satisfies Step[],
};

export const faqHeading = "Questions about answering services for HVAC companies";

export const faqs: Faq[] = [
  {
    q: "How much does an HVAC answering service cost?",
    a: `For an HVAC company, Fieldstone costs ${price} a month. That covers ${plan.includedMinutes} minutes of calls, with extra minutes at ${cents(plan.overagePerMinute)} each, and you pay no setup fee and sign no contract. Live answering services usually bill by the minute or by the call, so ask any provider what your busiest month would cost.`,
  },
  {
    q: "What is the best answering service for an HVAC company?",
    a: "For a small or mid-size company, the best one answers every call in peak season, tells a no-heat emergency from a tune-up, gets emergencies to a person, and puts each job in writing at a price you can predict. Larger companies with a dispatch team often want a service that books straight into their dispatch software. Put the six questions above to any provider, us included.",
  },
  {
    q: "Is there an AI receptionist for HVAC companies?",
    a: "Yes. Fieldstone is an AI receptionist set up for heating and cooling companies. It starts from an HVAC call script, so it already asks about the system type, the indoor temperature, maintenance plans and hazards.",
  },
  {
    q: "Will my customers be talking to a person or to AI?",
    a: "To AI, and the greeting tells them so. It takes the calls that only need writing down, and passes the ones that need a person, such as a house with no heat, to you or whoever is on call.",
  },
  {
    q: "What does it tell a caller who smells gas or has a carbon monoxide alarm going off?",
    a: "It tells them to get everyone outside and to call 911 or the gas company from there, in the wording you approved. It doesn’t keep them on the line to take details, and it doesn’t give repair advice. You get a text marked Emergency with the caller’s number.",
  },
  {
    q: "Who decides what counts as an HVAC emergency?",
    a: "You do. A common setup is no heat when it’s below freezing, no cooling in extreme heat when someone elderly, very young or unwell is at home, water coming through a ceiling, and any burning smell. Everything else becomes a ticket for the morning.",
  },
  {
    q: "How does a no-heat call reach my on-call tech at night?",
    a: capabilities.backupNumber
      ? "Fieldstone keeps the caller on the line and transfers them to your on-call tech. If that phone isn’t answered, it tries the backup number you gave it. Either way, a text marked Emergency arrives with the address and what’s wrong."
      : "Fieldstone keeps the caller on the line and transfers them to your on-call tech. A text marked Emergency arrives as well, with the address and what’s wrong.",
  },
  {
    q: "What happens on the first hot day, when everyone calls at once?",
    a: "Every caller is answered at once, so nobody hears a busy signal or waits on hold. A no-cooling call with someone at risk still rings your on-call tech, and the rest line up as tickets in the order they called.",
  },
  {
    q: "Does the price go up in peak season?",
    a: `No. The monthly price is the same all year, and there are no after-hours, weekend or holiday rates. ${plan.includedMinutes} minutes covers roughly ${callsCovered.low} to ${callsCovered.high} calls a month. If a heat wave takes you past that, extra minutes are ${cents(plan.overagePerMinute)} each.`,
  },
  {
    q: "Can it tell maintenance plan members from new customers?",
    a: "It asks, and notes the answer on the ticket. Tell it what members get, such as priority scheduling, and it will say so. It doesn’t look the caller up in your customer records, so your office confirms the plan.",
  },
  {
    q: "Can it tell callers my diagnostic fee?",
    a: "Yes, if you want it to. It passes on what you give it: the diagnostic fee, your hours, whether replacement estimates are free. It won’t put a price on a repair or a system nobody has looked at.",
  },
  {
    q: "Can it book tune-ups, service calls and estimates?",
    a: capabilities.calendarBooking
      ? "Yes, once your calendar is connected. It reads your open times and offers the caller one while they’re still on the phone. If you’d rather book visits yourself, it takes the details and tells the caller when your office will call."
      : "It takes the details and tells the caller when your office will call to book the visit.",
  },
  {
    q: "Does it work with ServiceTitan, Housecall Pro or Jobber?",
    a: "Not directly. Every job comes to you as a text and an email, and your office enters it in whichever of them you use. If you need calls booked straight onto a dispatch board, choose a service built around that software.",
  },
  {
    q: "Can it handle residential and commercial calls on one line?",
    a: "Yes. It asks what kind of property it is first, then follows the questions for that job, so a homeowner with no heat, a restaurant with a walk-in cooler down and a building manager with a rooftop unit each get the right ones.",
  },
  {
    q: "Do I keep my phone number?",
    a: "Yes. You forward the number you have to Fieldstone, so customers go on calling the one on your trucks.",
  },
  {
    q: "Can it answer only when my office doesn’t pick up?",
    a: "Yes. Most phone systems and carriers let you forward only unanswered or busy calls, so your office rings first and Fieldstone takes the rest.",
  },
  ...(capabilities.spanish
    ? [{ q: "Can it take calls in Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Is there a contract or a minimum term?",
    a: "Neither. You pay by the month and can stop whenever you choose.",
  },
  {
    q: "What happens when it can’t answer a question?",
    a: "It says so. It takes the question down, tells the caller your office will follow up, and flags the ticket so you can see what it was asked.",
  },
];

export const notYou = "Not in heating and cooling?";

export const closing = {
  heading: "Be the HVAC company that picked up.",
  body: `Try it free for ${plan.trialDays} days. Forward your phones and watch the tickets arrive.`,
};
