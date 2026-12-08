import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SITE } from "@/data/site";
import { ContactButton, SiteFooter } from "@/components/contact";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | Saoko" },
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: SITE.fullName, url: SITE.url }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: "Saoko",
    title: SITE.title,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", creator: "@saoko1x", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  alternateName: "Saoko",
  url: SITE.url,
  image: `${SITE.url}/avatar.jpg`,
  jobTitle: "Solutions Architect and Full-Stack Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Chihuahua", addressCountry: "MX" },
  sameAs: Object.values(SITE.social),
  knowsAbout: ["Solutions Engineering", "Solution Architecture", "Technical Pre-Sales", "Full-Stack Development", "Next.js", "React", "TypeScript", "Swift", "HealthKit", "AI integrations"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">
          Skip to content
        </a>
        <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            saoko<span className="text-accent-ink">.</span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-5 text-sm text-muted sm:gap-7">
            <Link href="/#work" className="hover:text-fg">Work</Link>
            <Link href="/#experience" className="hidden hover:text-fg sm:inline">Experience</Link>
            <ContactButton small />
          </nav>
        </header>
        <main id="main">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
