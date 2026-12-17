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

export type Stone = { title: string; body: string; accent?: boolean; href?: string; linkLabel?: string };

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
