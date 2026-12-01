import type { Metadata, Viewport } from "next";
import "./globals.css";
import { body, display } from "./fonts";
import { ActionBar } from "@/components/ActionBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { institution } from "@/lib/content";
import { reviewMode, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Nova 782 Campus | Higher education in Meridian City", template: "%s | Nova 782 Campus" },
  description: "Business, IT and English teaching courses in Meridian City, Exampleland: OTHM diplomas, Higher Diplomas and degrees at Nova 782 Campus.",
  robots: reviewMode ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#013b80" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const i = institution;
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 bg-accent px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        {reviewMode && (
          <div role="region" aria-label="Review draft notice" className="bg-[#7c3a04] py-1.5 text-center text-[0.95rem] text-white">
            <p className="wrap">Review draft for Nova 782 Campus. Items marked “To confirm” need approval before launch.</p>
          </div>
        )}
        <Header logo={<Logo priority />} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <ActionBar phone={i.phones[0]} />
        <Reveal />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "EducationalOrganization", "@id": `${siteUrl}/#organisation`,
          name: i.name, url: siteUrl, logo: `${siteUrl}/brand/logo.png`, description: i.shortDescription,
          address: { "@type": "PostalAddress", streetAddress: i.address.street, addressLocality: i.address.city, addressCountry: i.address.countryCode },
          telephone: i.phones[0].tel, email: i.email, founder: { "@type": "Person", name: i.founder },
          sameAs: i.social.map((s) => s.url),
        }} />
      </body>
    </html>
  );
}
