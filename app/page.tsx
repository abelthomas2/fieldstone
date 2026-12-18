import type { Metadata } from "next";
import { HeroActions, StartTrial } from "@/components/Actions";
import { Bond } from "@/components/Bond";
import { Checklist } from "@/components/Checklist";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { DataTable } from "@/components/DataTable";
import { Example } from "@/components/Example";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Pricing } from "@/components/Pricing";
import { ProductShot } from "@/components/ProductShot";
import { Steps } from "@/components/Steps";
import { Summary } from "@/components/Summary";
import {
  afterHours,
  choosing,
  closing,
  compare,
  cost,
  definition,
  faqs,
  features,
  hero,
  heroCalls,
  inShort,
  jumpLinks,
  meta,
  onEveryCall,
  setup,
  trades,
  worthIt,
} from "@/content/home";
import { plan, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: meta.title, description: meta.description, path: "/" });

/**
 * The page runs in two halves. First the product: what it does on a call, how to start,
 * who it is for and what it costs. Then the guide, opened by the short answer and its
 * contents list: what the service is, how it compares and how to choose one.
 */
export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 id="hero-heading">{hero.heading}</h1>
            <p className="lead">{hero.lead}</p>
            <HeroActions fallbackHref="#how-it-works" fallbackLabel="See how it works" />
          </div>
          <ProductShot
            calls={heroCalls}
            label="The Fieldstone call log with an emergency call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples."
            caption="Sample calls. Each one is logged with its recording and transcript, and texted to you."
          />
        </div>
      </section>

      {/* ---------- the product ---------- */}

      <section className="section section--tint" id="every-call" aria-labelledby="every-call-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="every-call-heading">{onEveryCall.heading}</h2>
          </div>
          <Bond stones={onEveryCall.stones} />
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="steps-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="steps-heading">{setup.heading}</h2>
          </div>
          <Steps steps={setup.steps} />
          <div className="after-steps">
            <StartTrial />
          </div>
        </div>
      </section>

      <section className="section section--tint" id="trades" aria-labelledby="trades-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="trades-heading">{trades.heading}</h2>
            <p className="lead">{trades.body}</p>
          </div>
          <Bond stones={trades.list} />
          <p className="after-block">{trades.other}</p>
        </div>
      </section>

      <Pricing />

      {/* ---------- the guide ---------- */}

      <Summary text={inShort} links={jumpLinks} />

      {/* The photo comes after the words in the page itself, so the answer follows its question directly.
          On a wide screen it is drawn under the heading, in the room beside the words. */}
      <section className="section" id="what-it-is" aria-labelledby="definition-heading">
        <div className="container split split--photo">
          <h2 id="definition-heading">{definition.heading}</h2>
          <div className="split__body">
            {definition.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Photo
            photo={definition.photo}
            sizes="(min-width: 77rem) 31rem, (min-width: 56rem) 40vw, 100vw"
            className="split__photo"
          />
        </div>
      </section>

      <section className="section section--tint" id="features" aria-labelledby="features-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="features-heading">{features.heading}</h2>
            <p className="lead">{features.lead}</p>
          </div>
          <DataTable table={features.table} />
        </div>
      </section>

      <section className="section" id="after-hours" aria-labelledby="after-hours-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="after-hours-heading">{afterHours.heading}</h2>
            <p className="lead">{afterHours.lead}</p>
          </div>
          <Bond stones={afterHours.modes} />
        </div>
      </section>

      <section className="section section--tint" id="compare" aria-labelledby="compare-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="compare-heading">{compare.heading}</h2>
          </div>
          <Compare />
        </div>
      </section>

      <section className="section" id="cost" aria-labelledby="cost-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="cost-heading">{cost.heading}</h2>
            <p className="lead">{cost.lead}</p>
          </div>
          <DataTable table={cost.table} />
          <p className="after-block">{cost.after}</p>
        </div>
      </section>

      <section className="section section--tint" id="worth-it" aria-labelledby="worth-it-heading">
        <div className="container split">
          <h2 id="worth-it-heading">{worthIt.heading}</h2>
          <div className="split__body">
            {worthIt.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Example label={worthIt.example.label} body={worthIt.example.body} />
          </div>
        </div>
      </section>

      <section className="section" id="choosing" aria-labelledby="choosing-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="choosing-heading">{choosing.heading}</h2>
            <p className="lead">{choosing.lead}</p>
          </div>
          <Checklist points={choosing.points} />
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="faq-heading">Questions about AI answering services</h2>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <Closing heading={closing.heading} body={closing.body} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${site.url}/#webpage`,
              url: site.url,
              name: meta.title,
              description: meta.description,
              dateModified: site.lastUpdated.iso,
              isPartOf: { "@id": `${site.url}/#website` },
              about: { "@id": `${site.url}/#service` },
            },
            {
              "@type": "Service",
              "@id": `${site.url}/#service`,
              name: "AI answering service for small business",
              alternateName: ["AI receptionist for small business", "AI phone answering service"],
              serviceType: "Telephone answering service",
              description: meta.description,
              url: site.url,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: { "@type": "Country", name: "United States" },
              audience: { "@type": "BusinessAudience", audienceType: "Small trade and service businesses" },
              offers: {
                "@type": "Offer",
                price: plan.price.toFixed(2),
                priceCurrency: "USD",
                url: site.url,
                description: `${plan.includedMinutes} minutes of calls a month included`,
              },
            },
          ],
        }}
      />
    </>
  );
}
