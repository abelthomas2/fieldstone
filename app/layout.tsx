import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { PageGround } from "@/components/PageGround";
import { TrialRequest } from "@/components/TrialRequest";
import { site } from "@/content/site";

/* Both typefaces are served from this project, so pages never wait on another site for fonts. */
const robotoSlab = localFont({
  src: "./fonts/roboto-slab-latin-wght-normal.woff2",
  variable: "--font-roboto-slab",
  weight: "100 900",
  display: "swap",
});

const publicSans = localFont({
  src: "./fonts/public-sans-latin-wght-normal.woff2",
  variable: "--font-public-sans",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  applicationName: site.fullName,
  formatDetection: { telephone: false },
};

/* The colour browsers that honour it give their own bars: the header's white, so the top of the
   screen and the header read as one. Newer iPhones ignore it and use the page's background instead,
   which components/PageGround.tsx looks after. */
export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /* Links inside a page scroll smoothly (globals.css). data-scroll-behavior tells Next.js to switch that
       off while it moves to another page, so a new page opens at its top instead of scrolling up to it. */
    <html lang="en" className={`${robotoSlab.variable} ${publicSans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to the main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PageGround />
        {site.signupUrl ? null : <TrialRequest />}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${site.url}/#organization`,
                name: site.fullName,
                url: site.url,
                logo: `${site.url}/apple-icon.png`,
                description: site.tagline,
                ...(site.supportEmail ? { email: site.supportEmail } : {}),
                ...(site.phone
                  ? {
                      telephone: site.phone,
                      contactPoint: {
                        "@type": "ContactPoint",
                        contactType: "customer service",
                        telephone: site.phone,
                        ...(site.supportEmail ? { email: site.supportEmail } : {}),
                      },
                    }
                  : {}),
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                name: site.fullName,
                url: site.url,
                publisher: { "@id": `${site.url}/#organization` },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}
