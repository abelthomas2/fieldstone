import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { PageHead } from "./PageHead";
import type { LegalDoc } from "@/content/legal";
import { formatPhone, site } from "@/content/site";

type LegalPageProps = {
  doc: LegalDoc;
  /** The other legal page, linked at the end. */
  related: { href: string; label: string };
};

/** A privacy policy or terms page: plain headings, paragraphs and lists in one readable column. */
export function LegalPage({ doc, related }: LegalPageProps) {
  const url = `${site.url}${doc.path}`;
  const company = site.legalEntity ?? site.fullName;
  return (
    <>
      <PageHead crumb={doc.heading} heading={doc.heading} lead={doc.lead}>
        <p className="pagehead__date">
          Last updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>
        </p>
      </PageHead>

      <section className="section section--flush">
        <div className="container">
          <div className="prose">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.blocks.map((block) =>
                  typeof block === "string" ? (
                    <p key={block}>{block}</p>
                  ) : (
                    <ul key={block[0]}>
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ),
                )}
              </div>
            ))}

            <div>
              <h2>Contact</h2>
              <address>
                {company}
                {site.mailingAddress?.map((line) => (
                  <span key={line}>
                    <br />
                    {line}
                  </span>
                ))}
                {site.supportEmail ? (
                  <>
                    <br />
                    <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
                  </>
                ) : null}
                {site.phone ? (
                  <>
                    <br />
                    <a href={`tel:${site.phone}`}>{formatPhone(site.phone)}</a>
                  </>
                ) : null}
              </address>
              <p>
                See also our <Link href={related.href}>{related.label}</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: doc.title,
          description: doc.description,
          dateModified: site.lastUpdated.iso,
          isPartOf: { "@id": `${site.url}/#website` },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
    </>
  );
}
