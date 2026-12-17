import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { tradePages } from "@/content/trades";

/** Trade pages come from the list in content/trades.ts. The date on every page is lastUpdated in content/site.ts. */
const pages = [
  { path: "/", lastModified: site.lastUpdated.iso, priority: 1 },
  ...tradePages.map((page) => ({ path: page.path, lastModified: site.lastUpdated.iso, priority: 0.9 })),
  { path: "/about", lastModified: site.lastUpdated.iso, priority: 0.5 },
  { path: "/contact", lastModified: site.lastUpdated.iso, priority: 0.5 },
  ...(site.privacyUrl ? [{ path: site.privacyUrl, lastModified: site.lastUpdated.iso, priority: 0.2 }] : []),
  ...(site.termsUrl ? [{ path: site.termsUrl, lastModified: site.lastUpdated.iso, priority: 0.2 }] : []),
];

/** Written once when the site is built. The static build (npm run build:static) requires this line. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${site.url}${page.path === "/" ? "" : page.path}`,
    lastModified: page.lastModified,
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
