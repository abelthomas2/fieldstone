import { StartTrial } from "./Actions";
import { pricing } from "@/content/home";
import { price } from "@/content/site";

/** The same plan on every page: one price, what it includes, one button. */
export function Pricing({ tint = false }: { tint?: boolean }) {
  return (
    <section className={tint ? "section section--tint" : "section"} id="pricing" aria-labelledby="pricing-heading">
      <div className="container pricing">
        <div className="pricing__copy">
          <h2 id="pricing-heading">{pricing.heading}</h2>
          <p className="lead">{pricing.allowance}</p>
          <p>{pricing.covered}</p>
        </div>
        <div className="plan">
          <p className="plan__price">
            <span className="plan__amount">{price}</span>
            <span className="plan__period">a month</span>
          </p>
          <ul className="plan__includes">
            {pricing.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <StartTrial className="button--wide" />
          <p className="plan__small">{pricing.smallPrint}</p>
        </div>
      </div>
    </section>
  );
}
