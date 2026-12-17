import type { Metadata } from "next";
import Link from "next/link";
import { HeroActions, StartTrial } from "@/components/Actions";
import { Bond } from "@/components/Bond";
import { Checklist } from "@/components/Checklist";
import { Closing } from "@/components/Closing";
import { DataTable } from "@/components/DataTable";
import { Example } from "@/components/Example";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Pricing } from "@/components/Pricing";
import { ProductShot } from "@/components/ProductShot";
import { Steps } from "@/components/Steps";
import { Summary } from "@/components/Summary";
import { Ticket } from "@/components/Ticket";
import { Transcript } from "@/components/Transcript";
import { Versus } from "@/components/Versus";
import {
  afterHours,
  aiOrLive,
  callTypes,
  choosing,
  closing,
  cost,
  definition,
  emergencies,
  faqs,
  hero,
  heroCalls,
  inShort,
  jumpLinks,
  meta,
  path,
  questions,
  scenarios,
  setup,
  worthIt,
} from "@/content/electricians";
import { plan, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({ title: meta.title, description: meta.description, path });

/**
 * The page runs in two halves. First the product: real-sounding calls, what happens to an
 * emergency, the questions it asks, how to start and what it costs. Then the guide, opened by
 * the short answer and its contents list: what the service is, how it compares and how to choose one.
 */
export default function ElectricianPage() {
  const url = `${site.url}${path}`;
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading" data-trial-trade="Electrical">
        <nav className="container hero__crumbs breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">Electrician answering service</li>
          </ol>
        </nav>
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 id="hero-heading">{hero.heading}</h1>
            <p className="lead">{hero.lead}</p>
            <HeroActions fallbackHref="#calls" fallbackLabel="See how a call goes" />
          </div>
          <ProductShot
            calls={heroCalls}
            label="The Fieldstone call log with an emergency electrical call open, showing its recording, transcript and outcome, and the text message it sent. The calls are samples."
            caption="Sample calls. Each one is logged with its recording and transcript, and texted to you."
          />
        </div>
      </section>

      {/* ---------- the product ---------- */}

      <section className="section section--tint" id="calls" aria-labelledby="calls-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="calls-heading">How Fieldstone handles an electrical call</h2>
            <p className="lead">Three calls every electrical shop gets, and what happens on each. The callers are made up.</p>
          </div>
          {scenarios.map((scenario) => (
            <article key={scenario.id} className="scenario">
              <div>
                <h3>{scenario.heading}</h3>
                <p className="scenario__summary">{scenario.summary}</p>
                <Transcript lines={scenario.lines} />
              </div>
              <Ticket ticket={scenario.ticket} />
            </article>
          ))}
        </div>
      </section>

      <section className="section section--ink" id="emergencies" aria-labelledby="emergencies-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="emergencies-heading">{emergencies.heading}</h2>
            <p className="lead">{emergencies.lead}</p>
          </div>
          <Steps steps={emergencies.steps} className="steps--four" />
        </div>
      </section>

      <section className="section" id="questions" aria-labelledby="questions-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="questions-heading">{questions.heading}</h2>
            <p className="lead">{questions.lead}</p>
          </div>
          <Bond stones={questions.sets} />
        </div>
      </section>

      <section className="section section--tint" id="how-it-works" aria-labelledby="steps-heading">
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

      <Pricing />

      {/* ---------- the guide ---------- */}

      <Summary text={inShort} links={jumpLinks} />

      <section className="section" id="what-it-is" aria-labelledby="definition-heading">
        <div className="container split">
          <h2 id="definition-heading">{definition.heading}</h2>
          <div className="split__body">
            {definition.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint" id="after-hours" aria-labelledby="after-hours-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="after-hours-heading">{afterHours.heading}</h2>
            <p className="lead">{afterHours.lead}</p>
          </div>
          <Bond stones={afterHours.modes} />
          <p className="after-block">{afterHours.close}</p>
        </div>
      </section>

      <section className="section" id="call-types" aria-labelledby="call-types-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="call-types-heading">{callTypes.heading}</h2>
            <p className="lead">{callTypes.lead}</p>
          </div>
          <DataTable table={callTypes.table} />
        </div>
      </section>

      <section className="section section--tint" id="cost" aria-labelledby="cost-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="cost-heading">{cost.heading}</h2>
            <p className="lead">{cost.lead}</p>
          </div>
          <DataTable table={cost.table} />
          <p className="after-block">{cost.after}</p>
        </div>
      </section>

      <section className="section" id="ai-or-live" aria-labelledby="ai-or-live-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="ai-or-live-heading">{aiOrLive.heading}</h2>
          </div>
          <Versus sides={aiOrLive.sides} />
          <p className="after-block">{aiOrLive.close}</p>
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
          <Checklist points={choosing.points} close={choosing.close} />
        </div>
      </section>

      <section className="section section--tint" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="faq-heading">Questions about answering services for electricians</h2>
          </div>
          <FaqList faqs={faqs} />
          <p className="after-block">
            Not an electrician? See the <Link href="/">AI answering service for small business</Link> for every trade
            Fieldstone covers.
          </p>
        </div>
      </section>

      <Closing heading={closing.heading} body={closing.body} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${url}#webpage`,
              url,
              name: meta.title,
              description: meta.description,
              dateModified: site.lastUpdated.iso,
              isPartOf: { "@id": `${site.url}/#website` },
              breadcrumb: { "@id": `${url}#breadcrumb` },
              about: { "@id": `${url}#service` },
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Electrician answering service", item: url },
              ],
            },
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: "Electrician answering service",
              alternateName: ["Answering service for electricians", "AI receptionist for electricians"],
              serviceType: "Telephone answering service",
              description: meta.description,
              url,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: { "@type": "Country", name: "United States" },
              audience: { "@type": "BusinessAudience", audienceType: "Electricians and electrical contractors" },
              offers: {
                "@type": "Offer",
                price: plan.price.toFixed(2),
                priceCurrency: "USD",
                url,
                description: `${plan.includedMinutes} minutes of calls a month included`,
              },
            },
          ],
        }}
      />
    </>
  );
}
