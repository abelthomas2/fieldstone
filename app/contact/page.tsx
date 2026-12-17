import type { Metadata } from "next";
import { StartTrial } from "@/components/Actions";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { contact } from "@/content/company";
import { formatPhone, site, termsSentence } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: contact.meta.title, description: contact.meta.description, path: contact.path });

export default function ContactPage() {
  const url = `${site.url}${contact.path}`;
  const company = site.legalEntity ?? site.fullName;
  return (
    <>
      <PageHead crumb="Contact" heading={contact.heading} lead={contact.lead} />

      <section className="section section--flush" aria-label="Ways to reach us">
        <div className="container">
          <ul className="bond reach">
            {site.phone ? (
              <li className="stone">
                <h2 className="stone__title">{contact.call.title}</h2>
                <a className="reach__big" href={`tel:${site.phone}`}>
                  {formatPhone(site.phone)}
                </a>
                <p className="stone__body">{contact.call.body}</p>
              </li>
            ) : null}
            {site.supportEmail ? (
              <li className="stone">
                <h2 className="stone__title">{contact.email.title}</h2>
                <a className="reach__big reach__big--email" href={`mailto:${site.supportEmail}`}>
                  {site.supportEmail}
                </a>
                <p className="stone__body">{contact.email.body}</p>
              </li>
            ) : null}
            {site.mailingAddress ? (
              <li className="stone">
                <h2 className="stone__title">{contact.mail.title}</h2>
                <address className="reach__address">
                  {company}
                  {site.mailingAddress.map((line) => (
                    <span key={line}>
                      <br />
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            ) : null}
            <li className="stone reach__trial">
              <div>
                <h2 className="stone__title">{contact.trial.title}</h2>
                <p className="stone__body">{contact.trial.body}</p>
                <p className="reach__terms">{termsSentence}</p>
              </div>
              <StartTrial />
            </li>
          </ul>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": `${url}#webpage`,
              url,
              name: `Contact ${site.fullName}`,
              description: contact.meta.description,
              dateModified: site.lastUpdated.iso,
              isPartOf: { "@id": `${site.url}/#website` },
              about: { "@id": `${site.url}/#organization` },
              breadcrumb: { "@id": `${url}#breadcrumb` },
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Contact", item: url },
              ],
            },
          ],
        }}
      />
    </>
  );
}
