import Link from "next/link";
import type { Stone } from "@/content/types";

/**
 * Stones laid in a running bond: long and short blocks alternating course by course,
 * the same rhythm as the logo. One stone per wall may be copper.
 */
export function Bond({ stones, headingAs: Heading = "h3" }: { stones: Stone[]; headingAs?: "h2" | "h3" }) {
  return (
    <ul className="bond">
      {stones.map((stone) => (
        <li key={stone.title} className={stone.accent ? "stone stone--accent" : "stone"}>
          <Heading className="stone__title">{stone.title}</Heading>
          <p className="stone__body">{stone.body}</p>
          {stone.href && stone.linkLabel ? (
            <Link className="stone__link" href={stone.href}>
              {stone.linkLabel}
            </Link>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
