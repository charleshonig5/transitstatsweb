import type { Metadata } from "next";
import { notoSansVariables } from "@/fonts/noto-sans";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactDialog from "@/components/ContactDialog";
import CityHeroWarm from "@/components/CityHeroWarm";
import { cities } from "@/data/cities";
import { cityHeroSource } from "@/lib/city-hero";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.transitstats.co"),
  title: {
    default: "Transit Stats | CTA and MBTA transit app for personal stats",
    template: "%s | Transit Stats",
  },
  description:
    "Transit Stats turns your CTA and MBTA rides in Chicago and Boston into personal data. Get statistics, leaderboards, achievements, ride history and more.",
  keywords: [
    "transit stats",
    "transit data",
    "CTA stats",
    "CTA data",
    "CTA statistics",
    "CTA tracker",
    "Chicago transit",
    "Chicago transit data",
    "CTA",
    "transit tracker",
    "public transit analytics",
    "ride history",
    "transit leaderboard",
    "CO2 savings",
    "transit app",
    "Chicago L tracker",
    "CTA bus tracker",
    "MBTA stats",
    "MBTA data",
    "MBTA tracker",
    "Boston transit",
    "Boston transit data",
    "MBTA",
    "Boston T tracker",
  ],
  authors: [{ name: "Transit Stats" }],
  creator: "Transit Stats",
  publisher: "Transit Stats",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.transitstats.co",
    siteName: "Transit Stats",
    title: "Transit Stats | CTA and MBTA transit app for personal stats",
    description:
      "The CTA and MBTA tracker app. See your Chicago and Boston transit data, in-depth stats and city leaderboards, and measure your CO₂ impact. Free on iPhone.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Transit Stats | CTA and MBTA transit app for personal stats",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transit Stats | CTA and MBTA transit app for personal stats",
    description:
      "The CTA and MBTA tracker app. See your Chicago and Boston transit data, in-depth stats and city leaderboards, and measure your CO₂ impact.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.transitstats.co",
  },
  other: {
    "apple-itunes-app": "app-id=6747690858",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* MobileApplication structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              name: "Transit Stats",
              operatingSystem: "iOS",
              applicationCategory: "TravelApplication",
              description:
                "Transit Stats is a CTA and MBTA tracker app for Chicago and Boston transit. View your personal transit stats, auto-track rides, climb city leaderboards, unlock achievements, and measure your CO₂ savings.",
              url: "https://www.transitstats.co",
              downloadUrl: "https://apps.apple.com/us/app/transit-stats-cta-analytics/id6747690858",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.7",
                ratingCount: "23",
              },
              featureList: [
                "Auto live tracking",
                "Live CTA and MBTA arrival times",
                "In-depth transit stats",
                "City leaderboards",
                "Ride history",
                "Achievements system",
                "CO₂ savings tracking",
              ],
            }),
          }}
        />
        {/* WebSite structured data for sitelinks searchbox */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Transit Stats",
              alternateName: ["CTA Tracker", "MBTA Tracker", "Chicago Transit Data", "Boston Transit Data"],
              url: "https://www.transitstats.co",
            }),
          }}
        />
        {/* Organization structured data for AI search + brand knowledge */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Transit Stats",
              url: "https://www.transitstats.co",
              logo: "https://www.transitstats.co/images/og-image.png",
              description:
                "Transit Stats is a transit data app for Chicago and Boston that turns your CTA and MBTA rides into personal statistics, with your stats, environmental impact and transit patterns. Built in Chicago.",
              sameAs: [
                "https://www.instagram.com/transitstats/",
                "https://www.tiktok.com/@transitstats",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://www.transitstats.co/?contact",
              },
              areaServed: [
                {
                  "@type": "City",
                  name: "Chicago",
                  sameAs: "https://en.wikipedia.org/wiki/Chicago",
                },
                {
                  "@type": "City",
                  name: "Boston",
                  sameAs: "https://en.wikipedia.org/wiki/Boston",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${notoSansVariables} font-sans antialiased`}>
        <CityHeroWarm heroes={Object.fromEntries(cities.map((city) => [`/cities/${city.slug}`, cityHeroSource(city)]))} />
        <Header />
        <main>{children}</main>
        <Footer />
        <ContactDialog />
        <Analytics />
      </body>
    </html>
  );
}
