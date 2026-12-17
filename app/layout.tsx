import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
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

export const viewport: Viewport = {
  themeColor: "#14202B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${robotoSlab.variable} ${publicSans.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to the main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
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
