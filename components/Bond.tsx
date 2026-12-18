import Link from "next/link";
import { Photo } from "./Photo";
import type { Stone } from "@/content/types";

/* How wide a stone’s photo is drawn. A long stone is 7 of the wall’s 11 columns and a short one is 4.
   Below 48rem every stone is the full width of the page. */
const LONG = "(min-width: 77rem) 45.5rem, (min-width: 48rem) 60vw, 100vw";
const SHORT = "(min-width: 77rem) 25.75rem, (min-width: 48rem) 34vw, 100vw";

/** Courses run long-short, then short-long. A last stone left on its own course puts its photo beside the words, a short stone wide. */
function photoSizes(index: number, count: number) {
  const alone = index === count - 1 && count % 2 === 1;
  const place = index % 4;
  return !alone && (place === 0 || place === 3) ? LONG : SHORT;
}

/**
 * Stones laid in a running bond: long and short blocks alternating course by course,
 * the same rhythm as the logo. One stone per wall may be copper. A stone may carry a photo.
 */
export function Bond({ stones, headingAs: Heading = "h3" }: { stones: Stone[]; headingAs?: "h2" | "h3" }) {
  return (
    <ul className="bond">
      {stones.map((stone, index) => {
        const words = (
          <>
            <Heading className="stone__title">{stone.title}</Heading>
            <p className="stone__body">{stone.body}</p>
            {stone.href && stone.linkLabel ? (
              <Link className="stone__link" href={stone.href}>
                {stone.linkLabel}
              </Link>
            ) : null}
          </>
        );

        if (stone.photo) {
          return (
            <li key={stone.title} className="stone stone--photo">
              <Photo photo={stone.photo} sizes={photoSizes(index, stones.length)} className="stone__photo" />
              <div className="stone__words">{words}</div>
            </li>
          );
        }

        return (
          <li key={stone.title} className={stone.accent ? "stone stone--accent" : "stone"}>
            {words}
          </li>
        );
      })}
    </ul>
  );
}
