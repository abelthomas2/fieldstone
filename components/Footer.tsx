import Link from "next/link";
import { Logo } from "./Logo";
import { SectionLink } from "./SectionLink";
import { formatPhone, site } from "@/content/site";
import { tradePages } from "@/content/trades";

export function Footer() {
  const owner = site.legalEntity ?? site.fullName;
  return (
    <footer className="footer" data-dark-end>
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo variant="full" reversed className="footer__logo" />
          <p>
            {site.name} is an AI answering service for trade businesses. It tells every caller they’re speaking
            with an automated assistant, and it sends emergencies to a person.
          </p>
        </div>
        <nav className="footer__nav" aria-label="Trades">
          {tradePages.map((page) => (
            <Link key={page.path} href={page.path}>
              {page.name}
            </Link>
          ))}
        </nav>
        <nav className="footer__nav" aria-label="Service">
          <Link href="/">Home</Link>
          <SectionLink section="how-it-works">How it works</SectionLink>
          <SectionLink section="pricing">Pricing</SectionLink>
          <SectionLink section="faq">Questions</SectionLink>
        </nav>
        <nav className="footer__contact" aria-label="Company">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          {site.phone ? <a href={`tel:${site.phone}`}>{formatPhone(site.phone)}</a> : null}
          {site.supportEmail ? <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a> : null}
        </nav>
      </div>
      <div className="container footer__legal">
        <p>
          © {site.copyrightYear} {owner}
          {site.mailingAddress ? `, ${site.mailingAddress.join(", ")}` : ""}
        </p>
        {site.privacyUrl || site.termsUrl ? (
          <nav aria-label="Legal">
            {site.privacyUrl ? <Link href={site.privacyUrl}>Privacy</Link> : null}
            {site.termsUrl ? <Link href={site.termsUrl}>Terms</Link> : null}
          </nav>
        ) : null}
      </div>
    </footer>
  );
}
