import type { NextConfig } from "next";

/**
 * Every page on this site is static, so it can be built two ways:
 *
 *   npm run build          the usual Next.js build, for a host that runs Next.js
 *   npm run build:static   writes the whole site to the `out` folder as plain files,
 *                          which any web host can serve (see "Putting the site live" in the README)
 */
const nextConfig: NextConfig = {
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,
};

export default nextConfig;
