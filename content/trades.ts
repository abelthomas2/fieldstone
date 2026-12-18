import * as contractors from "./contractors";
import * as electricians from "./electricians";
import * as hvac from "./hvac";
import * as plumbers from "./plumbers";
import * as propertyManagement from "./property-management";
import { pagesWithSections } from "./site";
import type { TradeContent } from "./types";

/**
 * Every trade page, in the order the menus list them. The Trades menu in the header, the footer,
 * the sitemap and the links between trade pages are all built from this list.
 *
 * To add a trade: write its file in this folder (copy one of these), add it to this list,
 * add its address to pagesWithSections in site.ts, and give it a folder in app/
 * (copy app/hvac-answering-service and change the file it reads).
 */
export const tradePages: TradeContent[] = [electricians, hvac, plumbers, contractors, propertyManagement];

/* The menu links to "How it works", "Pricing" and "Questions" only scroll within pages on that list. */
for (const page of tradePages) {
  if (!pagesWithSections.includes(page.path)) {
    throw new Error(`Add "${page.path}" to pagesWithSections in content/site.ts.`);
  }
}
