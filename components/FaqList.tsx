import { JsonLd } from "./JsonLd";
import type { Faq } from "@/content/types";

/** Questions and answers, open to read without any script, with matching structured data. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <div className="faq">
        {faqs.map((item) => (
          <details key={item.q} className="faq__item">
            <summary>
              <h3>{item.q}</h3>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </>
  );
}
