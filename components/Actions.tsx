import { SectionLink } from "./SectionLink";
import { formatPhone, site, termsSentence } from "@/content/site";

type StartTrialProps = { label?: string; className?: string };

/**
 * The one primary action on the site. It always says the same thing.
 * With a sign-up address set, it goes there. Without one, it opens the trial request form;
 * the link to the pricing section is only what a browser without scripts falls back to.
 * It is a plain link, not a Next.js Link, so that opening the form never also changes the page.
 */
export function StartTrial({ label = "Start free trial", className = "" }: StartTrialProps) {
  const classes = `button button--primary ${className}`.trim();
  if (site.signupUrl) {
    return (
      <a className={classes} href={site.signupUrl}>
        {label}
      </a>
    );
  }
  return (
    <SectionLink section="pricing" className={classes} role="button" aria-haspopup="dialog" data-trial-open>
      {label}
    </SectionLink>
  );
}

type HeroActionsProps = {
  /** Where the second button goes when there is no demo line to call. */
  fallbackHref: string;
  fallbackLabel: string;
};

/** Primary button, a quieter second choice, and the terms in one plain sentence. */
export function HeroActions({ fallbackHref, fallbackLabel }: HeroActionsProps) {
  return (
    <div className="actions">
      <div className="actions__buttons">
        <StartTrial />
        {site.demoPhone ? (
          <a className="button button--quiet" href={`tel:${site.demoPhone}`}>
            Hear it answer: {formatPhone(site.demoPhone)}
          </a>
        ) : (
          <a className="button button--quiet" href={fallbackHref}>
            {fallbackLabel}
          </a>
        )}
      </div>
      <p className="actions__terms">{termsSentence}</p>
      {site.phone ? (
        <p className="actions__call">
          Questions? Call <a href={`tel:${site.phone}`}>{formatPhone(site.phone)}</a>.
        </p>
      ) : null}
    </div>
  );
}
