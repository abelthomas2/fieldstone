import type { Step } from "@/content/types";

/** A numbered sequence. Only use it where the order is real. */
export function Steps({ steps, className = "" }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`steps ${className}`.trim()}>
      {steps.map((step, i) => (
        <li key={step.title} className="step">
          <span className="step__number" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="step__title">{step.title}</h3>
          <p className="step__body">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
