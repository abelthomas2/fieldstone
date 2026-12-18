import Link from "next/link";
import { Fragment } from "react";
import { HeroActions, StartTrial } from "./Actions";
import { Bond } from "./Bond";
import { Checklist } from "./Checklist";
import { Closing } from "./Closing";
import { DataTable } from "./DataTable";
import { Example } from "./Example";
import { FaqList } from "./FaqList";
import { JsonLd } from "./JsonLd";
import { Photo } from "./Photo";
import { Pricing } from "./Pricing";
import { ProductShot } from "./ProductShot";
import { Steps } from "./Steps";
import { Summary } from "./Summary";
import { Ticket } from "./Ticket";
import { Transcript } from "./Transcript";
import { Versus } from "./Versus";
import { plan, site } from "@/content/site";
import { tradePages } from "@/content/trades";
import type { TradeContent } from "@/content/types";

/**
 * The layout every trade page shares. The words come from that trade's file in the content folder.
 *
 * The page runs in two halves. First the product: real-sounding calls, what happens to an
 * emergency, the questions it asks, how to start and what it costs. Then the guide, opened by
 * the short answer and its contents list: what the service is, how it compares and how to choose one.
 */
export function TradePage({ content }: { content: TradeContent }) {
  const {
    afterHours,
    aiOrLive,
    callTypes,
    calls,
    choosing,
    closing,
    cost,
    definition,
    emergencies,
    faqs,
    hero,
    meta,
    questions,
    setup,
    worthIt,
  } = content;
  const url = `${site.url}${content.path}`;
  const otherTrades = tradePages.filter((page) => page.path !== content.path);

  return (
    <>
      <section className="hero" aria-labelledby="hero-heading" data-trial-trade={content.formTrade}>
        <nav className="container hero__crumbs breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{content.name}</li>
          </ol>
        </nav>
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 id="hero-heading">{hero.heading}</h1>
            <p className="lead">{hero.lead}</p>
            <HeroActions fallbackHref="#calls" fallbackLabel="See how a call goes" />
          </div>
          <ProductShot
            calls={content.heroCalls}
            label={hero.shotLabel}
            caption="Sample calls. Each one is logged with its recording and transcript, and texted to you."
          />
        </div>
      </section>

      {/* ---------- the product ---------- */}

      <section className="section section--tint" id="calls" aria-labelledby="calls-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="calls-heading">{calls.heading}</h2>
            <p className="lead">{calls.lead}</p>
          </div>
          {content.scenarios.map((scenario) => (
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

      <Summary text={content.inShort} links={content.jumpLinks} />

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
            photo={content.photo}
            sizes="(min-width: 77rem) 31rem, (min-width: 56rem) 40vw, 100vw"
            className="split__photo"
          />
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
            <h2 id="faq-heading">{content.faqHeading}</h2>
          </div>
          <FaqList faqs={faqs} />
          <p className="after-block">
            {content.notYou} Fieldstone is also{" "}
            {otherTrades.map((page, index) => (
              <Fragment key={page.path}>
                {index === 0 ? null : index === otherTrades.length - 1 ? " and " : ", "}
                {page.inSentence[0]} <Link href={page.path}>{page.inSentence[1]}</Link>
              </Fragment>
            ))}
            . For any other business, see the <Link href="/">AI answering service for small business</Link>.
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
                { "@type": "ListItem", position: 2, name: content.name, item: url },
              ],
            },
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: content.name,
              alternateName: content.alternateNames,
              serviceType: "Telephone answering service",
              description: meta.description,
              url,
              provider: { "@id": `${site.url}/#organization` },
              areaServed: { "@type": "Country", name: "United States" },
              audience: { "@type": "BusinessAudience", audienceType: content.audience },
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
