import Link from "next/link";
import { Logo } from "./Logo";
import { StartTrial } from "./Actions";
import { SectionLink } from "./SectionLink";
import { TradesMenu } from "./TradesMenu";
import { formatPhone, site } from "@/content/site";
import { tradePages } from "@/content/trades";

/**
 * The homepage and the trade pages carry sections with these ids. From any other page the links go to the homepage's.
 * "Trades" comes before them: a button that opens the list of trade pages (components/TradesMenu.tsx).
 */
const sectionLinks = [
  { section: "how-it-works", label: "How it works" },
  { section: "pricing", label: "Pricing" },
  { section: "faq", label: "Questions" },
];

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="header__logo" href="/" aria-label={`${site.fullName}, home`}>
          <Logo variant="full" className="header__logo-full" />
          <Logo variant="short" className="header__logo-short" />
        </Link>
        <nav className="header__nav" aria-label="Main">
          <TradesMenu items={tradePages.map((page) => ({ href: page.path, label: page.name }))} />
          {sectionLinks.map((link) => (
            <SectionLink key={link.section} section={link.section}>
              {link.label}
            </SectionLink>
          ))}
          {site.loginUrl ? <a href={site.loginUrl}>Log in</a> : null}
        </nav>
        {site.phone ? (
          <a className="header__phone" href={`tel:${site.phone}`} aria-label={`Call ${formatPhone(site.phone)}`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path
                d="M5 3h3.2l1.6 4.3-2.1 1.6a11.5 11.5 0 0 0 5.4 5.4l1.6-2.1 4.3 1.6V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span>{formatPhone(site.phone)}</span>
          </a>
        ) : null}
        <StartTrial className="header__cta" />
      </div>
    </header>
  );
}
