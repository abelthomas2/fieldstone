import type { Step } from "@/content/types";

/** Questions to ask before buying, in two columns. They are not a sequence, so no numbers. */
export function Checklist({ points, close }: { points: Step[]; close?: string }) {
  return (
    <>
      <ul className="checklist">
        {points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </li>
        ))}
      </ul>
      {close ? <p className="checklist__close">{close}</p> : null}
    </>
  );
}
