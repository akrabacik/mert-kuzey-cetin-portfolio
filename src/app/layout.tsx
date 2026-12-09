import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site, focusAreas } from "@/content/site";
import { LangProvider } from "@/lib/i18n";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CursorGlow } from "@/components/layout/CursorGlow";

const description =
  "Mert Kuzey Çetin — production operations, AI automation and digital product development. Transforming complex workflows into scalable, efficient systems.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Operations, AI & Digital Products`, template: `%s — ${site.name}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  keywords: [site.name, "portfolio", ...focusAreas.map((f) => f.en), "Production Technology", "Dominican Republic"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: `${site.name} — Operations, AI & Digital Products`,
    description,
    locale: "en_US",
    alternateLocale: ["tr_TR"],
  },
  twitter: { card: "summary_large_image", title: site.name, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressCountry: "DO" },
  knowsAbout: focusAreas.map((f) => f.en),
  jobTitle: "Production Operations Responsible & Process Handler",
  worksFor: { "@type": "Organization", name: "Acun Medya" },
  email: `mailto:${site.email}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <LangProvider>
          <SmoothScroll />
          <CursorGlow />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
