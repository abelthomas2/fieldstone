import type { Metadata } from "next";
import { Bond } from "@/components/Bond";
import { Closing } from "@/components/Closing";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { about } from "@/content/company";
import { formatPhone, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: about.meta.title, description: about.meta.description, path: about.path });

export default function AboutPage() {
  const url = `${site.url}${about.path}`;
  const { owner } = site;
  return (
    <>
      <PageHead crumb="About" heading={about.heading} lead={about.lead} />

      <section className="section section--flush" aria-labelledby="who-heading">
        <div className="container who">
          <figure className="who__photo">
            {/* The photo is saved at two sizes in public/owner, so it needs no image service and works on any host. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/owner/owner-480.jpg"
              srcSet="/owner/owner-480.jpg 480w, /owner/owner-960.jpg 960w"
              sizes="(min-width: 56rem) 24rem, min(24rem, 100vw)"
              width={480}
              height={600}
              alt={`${owner.name}, ${owner.role.toLowerCase()} of ${site.fullName}`}
            />
          </figure>
          <div className="who__body">
            <h2 id="who-heading">{about.who.heading}</h2>
            {about.who.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {owner.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="ticket who__card">
              <div className="ticket__head">
                <span className="tag tag--plain">{owner.role}</span>
              </div>
              <h3 className="ticket__title">{owner.name}</h3>
              <dl className="ticket__fields">
                {site.supportEmail ? (
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
                    </dd>
                  </div>
                ) : null}
                {site.phone ? (
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={`tel:${site.phone}`}>{formatPhone(site.phone)}</a>
                    </dd>
                  </div>
                ) : null}
                {owner.city ? (
                  <div>
                    <dt>Based in</dt>
                    <dd>{owner.city}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="how-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="how-heading">{about.how.heading}</h2>
          </div>
          <Bond stones={about.how.stones} />
        </div>
      </section>

      <section className="section" aria-labelledby="name-heading">
        <div className="container split">
          <h2 id="name-heading">{about.name.heading}</h2>
          <div className="split__body">
            {about.name.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <Closing heading={about.closing.heading} body={about.closing.body} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": `${url}#webpage`,
              url,
              name: `About ${site.fullName}`,
              description: about.meta.description,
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
                { "@type": "ListItem", position: 2, name: "About", item: url },
              ],
            },
            {
              "@type": "Person",
              "@id": `${url}#owner`,
              name: owner.name,
              jobTitle: owner.role,
              worksFor: { "@id": `${site.url}/#organization` },
              image: `${site.url}/owner/owner-960.jpg`,
            },
          ],
        }}
      />
    </>
  );
}
