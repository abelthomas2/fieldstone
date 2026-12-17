/**
 * Site settings: one place for everything that might change.
 *
 * Anything marked CONFIRM is a business decision or a platform detail that
 * must be checked before the site goes live. The same list, with notes, is in
 * the README at the top of the project folder.
 */

/** The address customers write to. It shows in the footer, and trial requests are delivered to it. */
const contactEmail = "hello@tryfieldstone.com";

export const site = {
  name: "Fieldstone",
  fullName: "Fieldstone Answering",
  tagline: "The answering service built for the trades.",

  /**
   * Where the site lives: the address visitors end up at. On Netlify that is the one without "www",
   * and "www" redirects to it. Every page gives this address to search engines as its own and the
   * sitemap lists it, so it has to match the address the site really answers at. If the primary
   * domain in Netlify ever changes, change it here too (or set NEXT_PUBLIC_SITE_URL).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tryfieldstone.com").replace(/\/$/, ""),

  /**
   * The sign-up page your answering platform gives you, once the service is live.
   * While this is empty, every "Start free trial" button opens the trial request form instead
   * (see trialFormEndpoint). Set NEXT_PUBLIC_SIGNUP_URL and the buttons go straight to sign-up.
   */
  signupUrl: (process.env.NEXT_PUBLIC_SIGNUP_URL || null) as string | null,

  /**
   * Where trial requests are sent: the address of your form at Formspree (formspree.io).
   * Formspree keeps every request in its dashboard and emails it to the address on the account.
   * To send requests to a different form, replace the address below or set NEXT_PUBLIC_TRIAL_FORM_ENDPOINT.
   * The form posts JSON: name, business, trade, phone, email, a subject line and the page it was sent from,
   * so another service that accepts a JSON post can take Formspree's place here.
   * If this is left empty the form opens and checks its fields but delivers nothing: the visitor is told
   * the request did not send and is shown the phone number and email address.
   */
  trialFormEndpoint: (process.env.NEXT_PUBLIC_TRIAL_FORM_ENDPOINT || "https://formspree.io/f/mzegabnj") as string,

  /** Optional customer login link. Hidden while null. */
  loginUrl: null as string | null,

  /**
   * Optional demo line that visitors can call to hear the service answer.
   * Use the full number with country code, for example "+14075550142".
   * While null, the pages point visitors to the example calls instead.
   */
  demoPhone: null as string | null,

  /** Shown in the footer, and offered in the trial form if a request fails to send. */
  supportEmail: contactEmail as string | null,

  /**
   * The number customers call to reach you: the full number with its country code.
   * Shown in the header, in the footer and under the trial button.
   * It is a contact number. For a line that answers with the service itself, see demoPhone.
   */
  phone: "+16465049590" as string | null,

  /** The person who owns and runs the business. Named on the About page, with the photo in public/owner. */
  owner: {
    name: "Patrick Hudson",
    role: "Owner",
    /** CONFIRM (optional): where the owner is based, for example "Orlando, Florida". Shown on About and Contact once set. */
    city: null as string | null,
    /**
     * CONFIRM (optional): one to three short, true paragraphs about the owner, each in quotes and separated by commas.
     * Shown on the About page once there is at least one. Nothing is shown in their place while this is empty.
     */
    bio: [] as string[],
  },

  /** CONFIRM: the registered business name, for example "Fieldstone Answering LLC". Used in the footer, Contact, Privacy and Terms once set. */
  legalEntity: null as string | null,
  /** CONFIRM: the mailing address, one line per entry, for example ["123 Main Street, Suite 4", "Orlando, FL 32801"]. Shown on Contact, Privacy and Terms once set. */
  mailingAddress: null as string[] | null,
  /** CONFIRM: the state whose law governs the terms, for example "Florida". The governing-law clause is left out of the Terms while this is null. */
  governingState: null as string | null,
  /** The privacy policy and terms pages. Both are drafts until a lawyer has read them (see the README). Set either to null to hide its link. */
  privacyUrl: "/privacy" as string | null,
  termsUrl: "/terms" as string | null,

  copyrightYear: 2026,

  /** The date the pages were last reviewed. Shown on each page and sent to search engines. Update it whenever the content changes. */
  lastUpdated: { iso: "2026-12-17", label: "December 17, 2026" },
};

/** CONFIRM every number here against what the platform charges you. */
export const plan = {
  price: 149,
  includedMinutes: 500,
  overagePerMinute: 0.25,
  trialDays: 7,
};

/**
 * What the service does. The copy on both pages is written around these.
 * CONFIRM each one against the platform you resell before launch, and set to
 * false anything it cannot do: the pages drop the matching claims.
 */
export const capabilities = {
  /** Books visits into a connected calendar during the call. */
  calendarBooking: true,
  /** Tries a second number when the on-call phone does not answer. */
  backupNumber: true,
  /** Answers in Spanish. Leave false unless the platform supports it well. */
  spanish: false,
};

/**
 * The pages that carry the "how it works", "pricing" and "questions" sections: the homepage and each trade page.
 * Menu links to those sections scroll within these pages, and lead to the homepage's sections from any other page.
 * Add each new trade page here as well as to content/trades.ts. The build stops with a message if one is missing.
 */
export const pagesWithSections = [
  "/",
  "/electrician-answering-service",
  "/hvac-answering-service",
  "/plumbing-answering-service",
  "/contractor-answering-service",
  "/property-management-answering-service",
];

/** The trades offered in the trial request form. They match the trades named on the homepage. */
export const tradeOptions = ["Electrical", "HVAC", "Plumbing", "Contracting or remodeling", "Property management", "Other"];

export const dollars = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);
export const cents = (n: number) => `${Math.round(n * 100)}¢`;

export const price = dollars(plan.price);

/** "$149 a month after a 7-day free trial. Keep your number. Cancel anytime." */
export const termsSentence = `${price} a month after a ${plan.trialDays}-day free trial. Keep your number. Cancel anytime.`;

/** "+14075550142" to "(407) 555-0142" */
export function formatPhone(e164: string) {
  const d = e164.replace(/\D/g, "").replace(/^1/, "");
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : e164;
}

/** Roughly how many calls the included minutes cover, at two to three minutes a call. */
export const callsCovered = {
  low: Math.round(plan.includedMinutes / 3 / 10) * 10,
  high: Math.round(plan.includedMinutes / 2 / 10) * 10,
};
