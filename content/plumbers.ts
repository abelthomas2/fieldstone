import { photos } from "./photos";
import { capabilities, cents, plan, price } from "./site";
import type { CallRecord, Faq, JumpLink, Scenario, Step, Stone, TableData, Versus } from "./types";

/**
 * Plumbing page. Built for the search "plumbing answering service" and its close variants:
 * "answering service for plumbers", "answering service for plumbing companies",
 * "ai receptionist for plumbers" and "ai answering service for plumbers".
 * Each phrase appears where a person would say it.
 */

export const path = "/plumbing-answering-service";
export const name = "Plumbing answering service";
export const inSentence: [string, string] = ["a", "plumbing answering service"];
export const alternateNames = ["Answering service for plumbers", "Answering service for plumbing companies", "AI receptionist for plumbers"];
export const audience = "Plumbers and plumbing companies";
export const formTrade = "Plumbing";

/** The trade at work. photos.ts lists the photos and where each came from. */
export const photo = photos.plumbers;

export const meta = {
  title: "Plumbing Answering Service: 24/7 AI, Free Trial",
  description: `Fieldstone is a 24/7 plumbing answering service run by AI. It answers every call, sends burst pipes to your on-call plumber and texts you the job. ${price} a month.`,
};

export const hero = {
  heading: "The plumbing answering service for calls that can’t wait.",
  lead: "Fieldstone is a 24/7 answering service for plumbers, run by an AI assistant set up for plumbing work. It answers every call you can’t, asks whether the water is shut off, sends burst pipes and sewage backups straight to your on-call plumber, and texts you everything else as a job.",
  shotLabel:
    "The Fieldstone call log with an emergency burst-pipe call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples.",
};

export const inShort = `A plumbing answering service picks up the phone when a plumbing company can’t, takes the caller’s details and gets burst pipes, floods and backups to whoever is on call. Fieldstone does it with an AI assistant: it answers 24 hours a day, follows a script written for plumbing work, hands emergencies to a person and texts you every job. It costs ${price} a month.`;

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
  heading: "What is a plumbing answering service?",
  paragraphs: [
    "A plumbing answering service picks up when you can’t: under a sink, in a crawl space, at the supply house or asleep. It takes the caller’s name, address and problem, works out whether water is doing damage right now, and passes the job to you. Plumbers use one because a caller with water on the floor doesn’t leave a voicemail. They hang up and call the next plumber.",
    `The traditional kind puts call-center operators on your line and charges by the minute. Fieldstone uses an AI assistant, which picks up every call at once, works from a script written for plumbing, and costs ${price} a month.`,
  ],
};

export const calls = {
  heading: "How Fieldstone handles a plumbing call",
  lead: "Three calls every plumbing company gets, and what happens on each. Every name and address here is made up.",
};

/** Names, numbers and addresses below are invented for the examples. */
export const scenarios: Scenario[] = [
  {
    id: "burst-pipe",
    heading: "A burst pipe at 11 at night",
    summary: "An emergency call. Fieldstone finds out whether the water is off, gives the wording you approved, and puts the caller through to whoever is on call.",
    lines: [
      { who: "Caller", says: "A pipe burst under my kitchen sink and water’s going everywhere." },
      { who: "Fieldstone", says: "Is the water shut off?" },
      { who: "Caller", says: "No. The valve under the sink won’t turn." },
      { who: "Fieldstone", says: "The main shutoff is usually where the water line enters the house. Keep clear of water near outlets. I’m connecting you to the on-call plumber now." },
    ],
    ticket: {
      level: "emergency",
      levelLabel: "Emergency",
      title: "Burst pipe, water still running",
      time: "10:52 PM",
      caller: "Hannah Brandt",
      phone: "(317) 555-0134",
      address: "212 Wexford Street",
      notes: "Supply line burst under the kitchen sink. The valve under the sink won’t turn and the caller is looking for the main. Water across the kitchen floor.",
      outcome: "Transferred to your on-call phone at 10:53 PM",
    },
  },
  {
    id: "water-heater",
    heading: "A 14-year-old water heater",
    summary: "A replacement call. Fieldstone gets what you need to price it, so you know what to bring before you pull up.",
    lines: [
      { who: "Caller", says: "My water heater is dripping at the bottom. I think it’s time to replace it." },
      { who: "Fieldstone", says: "Is it gas or electric, and do you know how many gallons it holds?" },
      { who: "Caller", says: "Gas. The label says 50 gallons." },
      { who: "Fieldstone", says: "Thanks. Where is it in the house, and is the leak a slow drip or a steady stream?" },
    ],
    ticket: {
      level: "routine",
      levelLabel: "Estimate",
      title: "Water heater replacement",
      time: "1:30 PM",
      caller: "Curtis Maddox",
      phone: "(317) 555-0159",
      address: "38 Oriole Way",
      notes: "50-gallon gas water heater in the garage, about 14 years old. Slow drip at the base, and the pan is catching it. Wants a price for the same size.",
      outcome: capabilities.calendarBooking ? "Estimate booked for Wednesday, 9:00 AM" : "Asked for a call back today",
    },
  },
  {
    id: "floor-drain",
    heading: "A floor drain backing up in the basement",
    summary: "Not a flood yet, but it will be if someone runs the washer. Fieldstone finds out whether it’s one drain or the whole house, and marks it urgent.",
    lines: [
      { who: "Caller", says: "There’s water coming up out of the floor drain in my basement." },
      { who: "Fieldstone", says: "Does it come up when you run water or flush somewhere else in the house?" },
      { who: "Caller", says: "Yes, when the washing machine drains." },
      { who: "Fieldstone", says: "Okay. Try not to run any water until a plumber has looked at it. I’m marking this urgent. What’s the address?" },
    ],
    ticket: {
      level: "urgent",
      levelLabel: "Urgent",
      title: "Basement floor drain backing up",
      time: "7:20 AM",
      caller: "Denise Calloway",
      phone: "(317) 555-0185",
      address: "1407 Sumner Avenue",
      notes: "Water comes up at the basement floor drain when the washer drains or a toilet flushes. No cleanout that the caller knows of. Told not to run water.",
      outcome: "Texted to you at 7:23 AM, marked urgent",
    },
  },
];

/** The calls in the product picture at the top of the page, newest first. The first is shown open. */
export const heroCalls: CallRecord[] = [
  { ...scenarios[0].ticket, lines: scenarios[0].lines, duration: "1:36", short: "Transferred at 10:53 PM" },
  {
    ...scenarios[1].ticket,
    duration: "2:58",
    short: capabilities.calendarBooking ? "Booked for Wednesday, 9:00 AM" : "Call back today",
  },
  { ...scenarios[2].ticket, duration: "2:40", short: "Texted, marked urgent" },
];

export const emergencies = {
  heading: "Plumbing emergencies go to a person. Every time.",
  lead: "No AI should talk a homeowner through a flooding house. Fieldstone’s job is to spot an emergency quickly, help the caller stop the water, and get a plumber on the line.",
  steps: [
    {
      title: "It listens for flooding",
      body: "A burst pipe, water through a ceiling, sewage coming up, a leaking water heater, a frozen line, no water at all. Add anything else you count as one.",
    },
    {
      title: "It says the safe thing",
      body: "Shut the water off at the fixture or at the main if you can. Keep clear of water near outlets. For a gas smell, get everyone outside and call 911 or the gas company from there. You approve the wording.",
    },
    {
      title: "It rings your plumber",
      body: capabilities.backupNumber
        ? "The caller is put through to whoever is on call tonight. If that phone isn’t answered, your second number rings."
        : "The caller is put through to whoever is on call, for the hours you set.",
    },
    {
      title: "It doesn’t drop the call",
      body: "If the phones ring out, it tells the caller a plumber has been alerted, and texts you the address and what’s leaking, marked Emergency.",
    },
  ] satisfies Step[],
};

export const afterHours = {
  heading: "A 24-hour answering service for plumbing companies",
  lead: "Pipes don’t wait for business hours, and neither do the people standing in the water. Fieldstone is on the line around the clock, for whichever calls you hand it.",
  modes: [
    {
      title: "After hours only",
      body: "You answer through the working day. Once you knock off, and on weekends and holidays, calls forward to Fieldstone.",
    },
    {
      title: "When your hands are full",
      body: "You get first try at every call. If you’re under a house or elbow-deep in a drain, Fieldstone takes it.",
    },
    {
      title: "All the time",
      body: "Every call goes to Fieldstone, and you call back from the ticket between jobs.",
    },
    {
      title: "During a hard freeze",
      body: "When pipes burst across town on the same night, it answers every caller at the same moment. No caller hits a busy signal or a full mailbox.",
    },
  ] satisfies Stone[],
  close: "Overnight, a dripping faucet or a quote request is on your phone as a ticket when you wake up. Water on the floor rings your on-call number.",
};

export const questions = {
  heading: "It asks what a plumber would ask",
  lead: "The right questions on the first call tell you what to bring and how fast to get there. These are where the plumbing script starts, and you can change every one of them.",
  sets: [
    {
      title: "Leaks and burst pipes",
      body: "Is the water shut off? Where is it coming from, and how much? Is it reaching a ceiling, a wall or anything electrical?",
    },
    {
      title: "Drains and sewers",
      body: "One fixture or the whole house? Is anything backing up into a tub or a floor drain? Is there a cleanout?",
    },
    {
      title: "Water heaters",
      body: "Gas or electric? A tank or tankless, and what size? How old is it? No hot water, not enough, or a leak?",
    },
    {
      title: "Toilets, faucets and fixtures",
      body: "Which fixture, and what is it doing? Is it the only toilet in the house? Do you have the new fixture, or should we supply it?",
    },
    {
      title: "Repipes and remodels",
      body: "A kitchen, a bath or the whole house? Are the walls open? Is there a general contractor, and what’s the timeline?",
    },
    {
      title: "Commercial",
      body: "What kind of business? Are the restrooms or the kitchen out of use? Who can let a plumber in, and at what hours?",
    },
  ] satisfies Stone[],
};

export const callTypes: { heading: string; lead: string; table: TableData } = {
  heading: "The calls a plumbing company gets, and what happens to each",
  lead: "A dripping faucet and a flooding basement shouldn’t wait in the same line. Each call is sorted by how much damage is being done.",
  table: {
    caption: "How Fieldstone handles each kind of call to a plumbing company",
    columns: ["The call", "What Fieldstone does", "What you get"],
    rows: [
      {
        label: "A burst pipe, or water through a ceiling",
        cells: ["Asks whether the water is off, gives your shutoff wording and transfers the call live", "The caller on your phone, and a text marked Emergency"],
      },
      {
        label: "Sewage backing up",
        cells: ["Asks whether it’s one drain or all of them, tells the caller to stop running water, then follows your rule", "A transfer or an urgent ticket: your choice"],
      },
      {
        label: "A gas smell",
        cells: ["Has the caller get everyone out, then call 911 or the gas company from outside", "A text marked Emergency, showing the number that called"],
      },
      {
        label: "No hot water, or a leaking water heater",
        cells: ["Asks gas or electric, the size, the age and whether it’s leaking", "An urgent ticket or an estimate request"],
      },
      {
        label: "Frozen pipes, or no water at all",
        cells: ["Asks where the line runs and whether anything has split, then follows your rule for freezes", "A transfer or an urgent ticket, as you’ve set it"],
      },
      {
        label: "Clogged drains and running toilets",
        cells: ["Asks which fixture, for how long, and whether it’s the only one in the house", capabilities.calendarBooking ? "A job ticket, or a visit booked on your calendar" : "A job ticket"],
      },
      {
        label: "Water heater, repipe and remodel quotes",
        cells: ["Asks what’s there now, what the caller wants and the timeline", "A quote request with what you need to price it"],
      },
      {
        label: "Commercial service",
        cells: ["Asks the kind of business, what’s out of use, and who can give access", "A ticket with its urgency marked"],
      },
      {
        label: "Existing customers",
        cells: ["Notes the reschedule, the question about a bill, or the callback on earlier work", "A message with their name and number"],
      },
      {
        label: "Supply houses, inspectors and sales calls",
        cells: ["Takes a message", "A short note with no urgency on it"],
      },
    ],
  },
};

export const cost: { heading: string; lead: string; table: TableData; after: string } = {
  heading: "How much does a plumbing answering service cost?",
  lead: "That depends on who answers the phone and what they bill for. These are typical published prices for a small plumbing company, checked in December 2026.",
  table: {
    caption: "Typical monthly cost of answering services for a small plumbing company",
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
  after: "Three things move the bill more than the headline price: whether you pay by the minute or by the call, what nights and holidays cost, and what happens in the week a hard freeze doubles your calls. A lot of plumbing work comes in at night and on weekends, so read the after-hours rates first.",
};

export const aiOrLive: { heading: string; sides: Versus[]; close: string } = {
  heading: "AI or a live answering service: which suits a plumbing company?",
  sides: [
    {
      title: "A live service fits when",
      points: [
        "You want a human voice on every call, without exception",
        "You want an operator to stay on the line with an upset caller until a plumber calls back",
        "You’d sooner pay per minute than let a caller hear an automated voice",
      ],
    },
    {
      title: "Fieldstone fits when",
      points: [
        "You answer your own phone, and you can’t when you’re under a house",
        "You want “Is the water shut off?” asked on every call, at 2 p.m. or 2 a.m.",
        "You want a bill you can predict, and a plumber on the line when it’s an emergency",
      ],
    },
  ],
  close: "Most small plumbing companies want both: an assistant that answers and sorts every call, and a person, you or your on-call plumber, for the calls that need one. Fieldstone works exactly like that.",
};

export const worthIt = {
  heading: "Is an answering service worth it for a plumber?",
  paragraphs: [
    "Check your own phone. Count last week’s missed calls from numbers you didn’t recognize, then count how many of them left a voicemail.",
    "The gap between those two numbers is the point. People with a plumbing problem rarely leave a message. They call the next name on the list, and the job goes to whoever picked up.",
  ],
  example: {
    label: "An example, not a statistic",
    body: `Say two of those calls a week were new customers, and one in three would have booked a $400 job. That’s about three jobs a month, or roughly $1,200 of work that went to another plumber. Fieldstone is ${price} for the month.`,
  },
};

export const choosing = {
  heading: "How to choose the best answering service for plumbers",
  lead: "Whoever you go with, these six questions separate a service that helps a plumbing company from one that only takes messages.",
  points: [
    {
      title: "Does it ask whether the water is shut off?",
      body: "It’s the first thing a plumber asks. A service that doesn’t ask it is only taking a name and a number.",
    },
    {
      title: "How does a midnight emergency get to you?",
      body: "Find out whether the caller is transferred live, and what the service does when your phone rings out.",
    },
    {
      title: "Can it tell a burst pipe from a slow drain?",
      body: "Both callers will say it’s urgent. The service should ask enough to know which one gets you out of bed.",
    },
    {
      title: "What exactly are you billed for?",
      body: "Minutes, calls or a flat month. Have them price your call volume, nights and weekends included.",
    },
    {
      title: "Can you see the price before you call?",
      body: "A price that only comes out in a demo usually comes with a contract.",
    },
    {
      title: "What lands on your phone afterward?",
      body: "A written job with the address, the fixture and whether the water is off beats a voicemail you play back in the truck.",
    },
  ] satisfies Step[],
  close: "We built Fieldstone around those six questions. Ask the others the same ones.",
};

export const setup = {
  heading: "How to set up an answering service for your plumbing business",
  steps: [
    {
      title: "Request a free trial",
      body: "Leave your name and number, and we’ll call to set your trial up. The emergency list, the questions and the ticket format are already written for plumbing work.",
    },
    {
      title: "Tell it how you work",
      body: "Houses, businesses or both. The towns you cover and the hours you keep. Your service call fee, if you’d like callers to hear it. Who takes the emergency calls, and on which nights.",
    },
    {
      title: "Forward your phone",
      body: "Your number doesn’t change. Send Fieldstone every call, only the after-hours ones, or only the ones you miss. The first jobs show up as texts.",
    },
  ] satisfies Step[],
};

export const faqHeading = "Questions about answering services for plumbers";

export const faqs: Faq[] = [
  {
    q: "How much does a plumbing answering service cost?",
    a: `Fieldstone charges a plumbing company ${price} a month for ${plan.includedMinutes} minutes of calls, then ${cents(plan.overagePerMinute)} for each extra minute. There is nothing to pay to set up and no contract to sign. Most live services charge by the minute or by the call, and more at night, so ask for a sample bill at your call volume.`,
  },
  {
    q: "What is the best answering service for plumbers?",
    a: "For a small company, the best one answers every call, asks whether the water is off, gets real emergencies to a person, and puts each job in writing at a price you can predict. A bigger shop with a dispatcher will usually want one that books into its dispatch software. Ask any provider the six questions above, and ask us too.",
  },
  {
    q: "Is there an AI receptionist for plumbers?",
    a: "Yes. Fieldstone is an AI receptionist set up for plumbing companies. It starts from a plumbing call script, so it already asks about shutoffs, which fixtures are affected, the size and fuel of a water heater, and whether anything is backing up.",
  },
  {
    q: "Is it a person answering, or AI?",
    a: "AI, and the greeting says so up front. It deals with the calls that only need taking down, and puts the ones that need a plumber now, such as a burst pipe, through to you or whoever is on call.",
  },
  {
    q: "What does it tell a caller with a burst pipe?",
    a: "It asks whether the water is off. If it isn’t, it gives the wording you approved: shut it off at the fixture or at the main if you can, and keep clear of water near outlets. After that it puts the caller through to your on-call phone. It won’t tell anyone how to fix a pipe.",
  },
  {
    q: "What does it do with a gas smell?",
    a: "It tells the caller to get everyone outside and call 911 or the gas company from there. It doesn’t keep them on the line to take details. You’re sent a text marked Emergency with the number that called.",
  },
  {
    q: "How does an emergency reach me after hours?",
    a: capabilities.backupNumber
      ? "As a live transfer. Your on-call phone rings with the caller on the line, and a second number rings if the first isn’t picked up. A text marked Emergency follows with the address and the problem."
      : "As a live transfer. Your on-call phone rings with the caller on the line, and a text marked Emergency follows with the address and the problem.",
  },
  {
    q: "Can I decide which calls wake me up?",
    a: "Yes. The list is yours to set. Most plumbers send burst pipes, sewage backups and no water straight through, and let dripping faucets and quote requests wait as tickets for the morning.",
  },
  {
    q: "What happens in a freeze, when everyone calls at once?",
    a: "Each caller gets an answer straight away, however many ring at once. Burst pipes still go through to your on-call phone, and everything else is listed for you as tickets in the order it came in.",
  },
  {
    q: "Will my customers have to call a different number?",
    a: "No. Your number stays yours. You forward it to Fieldstone, and nothing changes for the people calling.",
  },
  {
    q: "Can my phone ring first?",
    a: "Yes. Set your carrier to forward only the calls you don’t answer. Your phone rings as usual, and Fieldstone picks up when you can’t.",
  },
  {
    q: "Can it quote my service call fee?",
    a: "Yes. It passes on what you’ve told it, such as your service call fee, your hours and whether estimates are free, and nothing more. It won’t price a job nobody has seen.",
  },
  {
    q: "Can it put jobs on my calendar?",
    a: capabilities.calendarBooking
      ? "Yes. With your calendar linked, the caller picks from the times you have open before they hang up. With no calendar linked, it writes up the job and tells them when you’ll call to set a time."
      : "Not directly. It writes up the job and tells the caller when you’ll call to set a time.",
  },
  {
    q: "Does it connect to ServiceTitan, Housecall Pro or Jobber?",
    a: "It works beside them, not inside them. Each job reaches you by text and email with the details to key in. A larger company that wants jobs dropped straight into its dispatch software should look at a service made for that.",
  },
  ...(capabilities.spanish
    ? [{ q: "Can it take calls in Spanish?", a: "Yes. It answers in English and switches to Spanish when the caller does." }]
    : []),
  {
    q: "Am I locked in?",
    a: "No. There’s no contract. It runs month to month until you cancel.",
  },
  {
    q: "What if someone asks it something it wasn’t told?",
    a: "It won’t make something up. It notes the question, promises a call back, and marks the ticket so the gap is easy to spot.",
  },
];

export const notYou = "Not a plumber?";

export const closing = {
  heading: "Stop losing jobs to the plumber who picked up.",
  body: `The first ${plan.trialDays} days are free. Forward your phone and see which jobs you’d have missed.`,
};
