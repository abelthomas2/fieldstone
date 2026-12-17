import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Written once when the site is built. The static build (npm run build:static) requires this line. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
