export type TicketLevel = "emergency" | "urgent" | "routine";

export type Ticket = {
  level: TicketLevel;
  /** The word on the coloured tag. */
  levelLabel: string;
  title: string;
  time: string;
  caller: string;
  phone: string;
  address: string;
  notes: string;
  /** What Fieldstone did with the call. */
  outcome: string;
};

export type Line = { who: "Caller" | "Fieldstone"; says: string };

/** A call as the call log lists it: the ticket, plus what the log adds. */
export type CallRecord = Ticket & {
  /** Length of the recording, as "1:48". */
  duration: string;
  /** The outcome in a few words, for a row in the list. */
  short: string;
  /** The start of the transcript. Shown for the call that is open. */
  lines?: Line[];
};

export type Scenario = {
  id: string;
  heading: string;
  summary: string;
  lines: Line[];
  ticket: Ticket;
};

export type Faq = { q: string; a: string };

export type Step = { title: string; body: string };

/** A photo saved in public/photos. content/photos.ts lists them. */
export type Photo = {
  /** The file name without its width and extension: "plumber-under-sink" is saved as plumber-under-sink-800.webp, and so on. */
  file: string;
  /** What the photo shows, for people who can’t see it. */
  alt: string;
  /** The point to keep in view where a layout crops the photo, written as CSS object-position: "40% 55%". */
  focus: string;
  /** Who took it and the page it came from. Kept with the photo. Not shown on the site. */
  credit: { name: string; source: string };
};

export type Stone = {
  title: string;
  body: string;
  accent?: boolean;
  href?: string;
  linkLabel?: string;
  /** Shown across the top of the stone. With a photo, the whole stone follows the link. */
  photo?: Photo;
};

export type TableData = {
  /** Read out by screen readers and shown above the table on small screens. */
  caption: string;
  /** The first entry heads the row labels. */
  columns: string[];
  rows: { label: string; cells: string[] }[];
  /** Which row is ours, counted from 0. It is picked out so the eye lands on it. */
  highlightRow?: number;
  /** Which column is ours, counted from 0 across the cells (not the labels). */
  highlightColumn?: number;
  note?: string;
};

export type JumpLink = { href: string; label: string };

export type Versus = { title: string; points: string[] };

/**
 * Everything one trade page says. Each trade has a file in this folder that exports these by name,
 * components/TradePage.tsx lays them out, and content/trades.ts lists the pages.
 */
export type TradeContent = {
  /** The page's address, which is the search it is built for: "/plumbing-answering-service". */
  path: string;
  /** That search as a label: "Plumbing answering service". Used in the breadcrumb, the menus and what search engines are told. */
  name: string;
  /** The same phrase as it reads inside a sentence, with its article: ["a", "plumbing answering service"]. */
  inSentence: [article: string, phrase: string];
  /** Other names people search for the same service. Sent to search engines with the page. */
  alternateNames: string[];
  /** Who the service is for: "Plumbers and plumbing companies". Sent to search engines with the page. */
  audience: string;
  /** The trade the trial request form starts on when it is opened from this page. One of tradeOptions in site.ts. */
  formTrade: string;
  meta: { title: string; description: string };
  /** The trade at work. Shown beside the section that says what the service is, and on the homepage’s list of trades. */
  photo: Photo;
  hero: {
    heading: string;
    lead: string;
    /** What the product picture shows, for people who can’t see it. */
    shotLabel: string;
  };
  /** The short answer above the guide half of the page. */
  inShort: string;
  jumpLinks: JumpLink[];
  definition: { heading: string; paragraphs: string[] };
  /** The heading and lead above the three example calls. */
  calls: { heading: string; lead: string };
  scenarios: Scenario[];
  /** The calls in the product picture at the top of the page, newest first. The first is shown open. */
  heroCalls: CallRecord[];
  emergencies: { heading: string; lead: string; steps: Step[] };
  afterHours: { heading: string; lead: string; modes: Stone[]; close: string };
  questions: { heading: string; lead: string; sets: Stone[] };
  callTypes: { heading: string; lead: string; table: TableData };
  cost: { heading: string; lead: string; table: TableData; after: string };
  aiOrLive: { heading: string; sides: Versus[]; close: string };
  worthIt: { heading: string; paragraphs: string[]; example: { label: string; body: string } };
  choosing: { heading: string; lead: string; points: Step[]; close: string };
  setup: { heading: string; steps: Step[] };
  faqHeading: string;
  faqs: Faq[];
  /** Opens the line under the questions that points to the other trades: "Not a plumber?" */
  notYou: string;
  closing: { heading: string; body: string };
};
