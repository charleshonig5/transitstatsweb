import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { posts } from "@/data/posts";
import ArticleFaq from "@/components/ArticleFaq";
import ArticleRail from "@/components/ArticleRail";
import BackToResources from "@/components/BackToResources";
import DownloadCTA from "@/components/DownloadCTA";
import MoreLink from "@/components/MoreLink";
import { cityBySlug } from "@/data/cities";

import MostPopularCtaStopsLines from "@/data/articles/most-popular-cta-stops-lines";
import Co2SavingsCtaRiders from "@/data/articles/co2-savings-cta-riders";
import CtaRidershipData from "@/data/articles/cta-ridership-data";
import CtaRushHourData from "@/data/articles/cta-rush-hour-data";
import CtaCommutePairs from "@/data/articles/cta-commute-pairs";
import CtaRidershipGrowth2026 from "@/data/articles/cta-ridership-growth-2026";
import BusiestCtaStationsBusRoutes from "@/data/articles/busiest-cta-stations-bus-routes";
import CtaOhareMidwayAirport from "@/data/articles/cta-ohare-midway-airport";
import CtaRidershipByYear from "@/data/articles/cta-ridership-by-year";
import CtaVentraRideHistory from "@/data/articles/cta-ventra-ride-history";
import BestCtaApps from "@/data/articles/best-cta-apps";
import LongestCtaBusRoutesTrainLines from "@/data/articles/longest-cta-bus-routes-train-lines";
import WhichCtaLinesRun24Hours from "@/data/articles/which-cta-lines-run-24-hours";
import RideEveryCtaLStation from "@/data/articles/ride-every-cta-l-station";
import ChicagoCtaBusGuide from "@/data/articles/chicago-cta-bus-guide";
import BostonTSubwayLines from "@/data/articles/boston-t-subway-lines";
import MbtaBusGuide from "@/data/articles/mbta-bus-guide";
import MbtaLoganAirport from "@/data/articles/mbta-logan-airport";
import DoesMbtaRun24Hours from "@/data/articles/does-mbta-run-24-hours";
import LongestMbtaRoutesLines from "@/data/articles/longest-mbta-routes-lines";
import MbtaCommuterRailZonesFares from "@/data/articles/mbta-commuter-rail-zones-fares";
import MbtaFerryGuide from "@/data/articles/mbta-ferry-guide";
import BusiestMbtaStationsBusRoutes from "@/data/articles/busiest-mbta-stations-bus-routes";
import MbtaRidershipByYear from "@/data/articles/mbta-ridership-by-year";
import MbtaCharliecardGuide from "@/data/articles/mbta-charliecard-guide";
import MbtaFenwayTdGardenGillette from "@/data/articles/mbta-fenway-td-garden-gillette";
import ChicagoLTrainLines from "@/data/articles/chicago-l-train-lines";

// Each article's search engine section and the agency it is about, by city.
const CITY_SEO = {
  chicago: {
    section: "CTA Data & Insights",
    agency: "Chicago Transit Authority",
    agencyWiki: "https://en.wikipedia.org/wiki/Chicago_Transit_Authority",
  },
  boston: {
    section: "MBTA Data & Insights",
    agency: "Massachusetts Bay Transportation Authority",
    agencyWiki:
      "https://en.wikipedia.org/wiki/Massachusetts_Bay_Transportation_Authority",
  },
} as const;

const articleContent: Record<string, ReactNode> = {
  "boston-t-subway-lines": <BostonTSubwayLines />,
  "mbta-bus-guide": <MbtaBusGuide />,
  "mbta-logan-airport": <MbtaLoganAirport />,
  "does-mbta-run-24-hours": <DoesMbtaRun24Hours />,
  "longest-mbta-routes-lines": <LongestMbtaRoutesLines />,
  "mbta-commuter-rail-zones-fares": <MbtaCommuterRailZonesFares />,
  "mbta-ferry-guide": <MbtaFerryGuide />,
  "busiest-mbta-stations-bus-routes": <BusiestMbtaStationsBusRoutes />,
  "mbta-ridership-by-year": <MbtaRidershipByYear />,
  "mbta-charliecard-guide": <MbtaCharliecardGuide />,
  "mbta-fenway-td-garden-gillette": <MbtaFenwayTdGardenGillette />,
  "chicago-l-train-lines": <ChicagoLTrainLines />,
  "chicago-cta-bus-guide": <ChicagoCtaBusGuide />,
  "ride-every-cta-l-station": <RideEveryCtaLStation />,
  "which-cta-lines-run-24-hours": <WhichCtaLinesRun24Hours />,
  "longest-cta-bus-routes-train-lines": <LongestCtaBusRoutesTrainLines />,
  "best-cta-apps": <BestCtaApps />,
  "cta-ventra-ride-history": <CtaVentraRideHistory />,
  "cta-ridership-by-year": <CtaRidershipByYear />,
  "busiest-cta-stations-bus-routes": <BusiestCtaStationsBusRoutes />,
  "cta-ohare-midway-airport": <CtaOhareMidwayAirport />,
  "cta-ridership-growth-2026": <CtaRidershipGrowth2026 />,
  "most-popular-cta-stops-lines": <MostPopularCtaStopsLines />,
  "co2-savings-cta-riders": <Co2SavingsCtaRiders />,
  "cta-ridership-data": <CtaRidershipData />,
  "cta-rush-hour-data": <CtaRushHourData />,
  "cta-commute-pairs": <CtaCommutePairs />,
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Share/schema image: a 1200x750 JPEG made from the 2880x1800 cover PNG.
// The PNGs are 5-10 MB - over X's 5 MB card limit - so social cards and
// structured data point here; the page itself keeps the PNG through
// next/image, which resizes it.
const SOCIAL_IMAGE_WIDTH = 1200;
const SOCIAL_IMAGE_HEIGHT = 750;
const socialImage = (slug: string) =>
  `https://www.transitstats.co/images/articles/social/${slug}.jpg`;

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};

  const url = `https://www.transitstats.co/${post.slug}`;
  const image = {
    url: socialImage(post.slug),
    width: SOCIAL_IMAGE_WIDTH,
    height: SOCIAL_IMAGE_HEIGHT,
    alt: post.imageAlt,
  };

  // A page's openGraph/twitter objects REPLACE the root layout's (no deep
  // merge), so every field an article needs is set here, including the
  // site-wide ones (siteName, locale) and the whole twitter card.
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "Transit Stats",
      locale: "en_US",
      title: `${post.title} | Transit Stats`,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author],
      section: CITY_SEO[post.city].section,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Transit Stats`,
      description: post.description,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const city = cityBySlug(post.city);
  if (!city) throw new Error(`No city page for ${post.slug} (${post.city})`);

  const content = articleContent[slug];

  // Rail entries: the intro (title, cover and opening paragraphs, the top of
  // the page), the article's own sections, then the FAQ block if it has one.
  const railSections = [
    { id: "intro", label: "Intro" },
    ...post.sections,
    ...(post.faqs.length > 0 ? [{ id: "article-faq", label: "FAQ" }] : []),
  ];

  return (
    <div className="rounded-b-[44px] bg-white">
      {/* Breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.transitstats.co" },
              { "@type": "ListItem", position: 2, name: "Resources", item: "https://www.transitstats.co/resources" },
              { "@type": "ListItem", position: 3, name: post.title },
            ],
          }),
        }}
      />
      {/* Article structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            image: {
              "@type": "ImageObject",
              url: socialImage(post.slug),
              width: SOCIAL_IMAGE_WIDTH,
              height: SOCIAL_IMAGE_HEIGHT,
            },
            datePublished: post.date,
            dateModified: post.updated,
            inLanguage: "en-US",
            articleSection: CITY_SEO[post.city].section,
            about: {
              "@type": "Organization",
              name: CITY_SEO[post.city].agency,
              sameAs: CITY_SEO[post.city].agencyWiki,
            },
            isPartOf: {
              "@type": "WebSite",
              name: "Transit Stats",
              url: "https://www.transitstats.co",
            },
            author: {
              "@type": "Person",
              name: post.author,
              url: "https://www.transitstats.co",
            },
            publisher: {
              "@type": "Organization",
              name: "Transit Stats",
              url: "https://www.transitstats.co",
              logo: {
                "@type": "ImageObject",
                url: "https://www.transitstats.co/images/og-image.png",
              },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.transitstats.co/${post.slug}`,
            },
          }),
        }}
      />
      {/* FAQ structured data - built from the same post.faqs the page renders */}
      {post.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }),
          }}
        />
      )}

      <div id="intro" className="container flex flex-col gap-10 py-10 md:gap-14 md:py-[74px]">
        {/* Everything the rail travels beside: header, cover, body and FAQ */}
        <div className="relative flex flex-col gap-10 md:gap-14">
        <ArticleRail sections={railSections} url={`https://www.transitstats.co/${post.slug}`} />

        {/* ── Article header ── */}
        <div className="mx-auto flex w-full max-w-[720px] flex-col">
          {/* Back to resources - on desktop it lives in the rail instead */}
          <BackToResources className="mb-6 xl:hidden" />
          <h1 className="text-4xl font-bold leading-[1.2] text-brand md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-dark/40 md:mt-6">
            Updated <time dateTime={post.updated}>{post.displayUpdated}</time>
            {" / "}
            {post.author}
          </p>
        </div>

        {/* ── Cover image ── */}
        <div className="relative mx-auto aspect-[16/10] w-full max-w-[720px] overflow-hidden rounded-xl">
          <Image
            src={`/images/articles/${post.slug}.png`}
            alt={post.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 720px"
            priority
          />
        </div>

        {/* ── Article body (standard blog width) ── */}
        <article className="prose mx-auto w-full max-w-[720px]">
          {content ?? (
            <p className="text-dark/50 italic">
              Article content coming soon.
            </p>
          )}
        </article>

        {/* ── The article's city page ── */}
        <div className="mx-auto w-full max-w-[720px]">
          <MoreLink href={`/cities/${city.slug}`}>{`More ${city.name} guides`}</MoreLink>
        </div>

        <ArticleFaq faqs={post.faqs} />
        </div>

        {/* ── Download CTA ── */}
        <DownloadCTA />
      </div>
    </div>
  );
}
