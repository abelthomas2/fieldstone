import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { path as electricians } from "@/content/electricians";

/** Add each new trade page here when it goes live, and update the date when a page changes. */
const pages = [
  { path: "/", lastModified: site.lastUpdated.iso, priority: 1 },
  { path: electricians, lastModified: site.lastUpdated.iso, priority: 0.9 },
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
