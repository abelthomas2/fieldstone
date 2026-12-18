import { StartTrial } from "./Actions";

export function Closing({ heading, body }: { heading: string; body: string }) {
  return (
    <section className="section section--ink closing" aria-labelledby="closing-heading" data-dark-end>
      <div className="container closing__inner">
        <h2 id="closing-heading">{heading}</h2>
        <p className="lead">{body}</p>
        <StartTrial />
      </div>
    </section>
  );
}
