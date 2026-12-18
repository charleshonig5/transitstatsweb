import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { preload } from "react-dom";
import DownloadCTA from "@/components/DownloadCTA";
import { CardPhoto } from "@/components/ResourceCard";
import ScrollReveal from "@/components/ScrollReveal";
import { cities } from "@/data/cities";
import { cityHeroSource } from "@/lib/city-hero";
import { shareMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Transit Stats tracks your rides on Chicago’s CTA and Boston’s MBTA. See what we cover in each city, from L trains and buses to Commuter Rail and ferries.";

export const metadata: Metadata = {
  title: "Supported cities",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.transitstats.co/cities" },
  ...shareMetadata({
    title: "Supported cities | Transit Stats",
    description: DESCRIPTION,
    path: "/cities",
  }),
};

/**
 * Cities: one card per city Transit Stats covers, each opening that city's
 * page. Laid out as Resources is (title 87 under the header at desktop, the
 * grid 54 under the intro, the closing card a home-page section gap under
 * it), with the cards two across from md, as wide as the page allows.
 */
export default function CitiesPage() {
  /* Each city page opens on its hero photo, a different, larger file than
     the card's. Fetched here as this page loads, behind everything this
     page itself shows, so it is already in hand when a card is tapped. */
  for (const city of cities) {
    const hero = cityHeroSource(city);
    preload(hero.src, { as: "image", imageSrcSet: hero.srcSet, imageSizes: hero.sizes, fetchPriority: "low" });
  }
  return (
    <div className="rounded-b-[44px] bg-canvas pb-10 md:pb-[74px] xl:pb-[149px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.transitstats.co" },
              { "@type": "ListItem", position: 2, name: "Cities" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: cities.map((city, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://www.transitstats.co/cities/${city.slug}`,
              name: city.name,
            })),
          }),
        }}
      />
      <div className="container pt-10 md:pt-[74px] xl:pt-[87px]">
        <div className="flex flex-col gap-3.5">
          {/* As the page opens the title and intro rise in, one after the
              other, with the home hero's hero-rise and its 133 ms step. */}
          <h1 className="hero-rise text-4xl font-bold leading-[1.2] text-brand md:text-5xl xl:text-6xl xl:leading-[76px]">
            Cities
          </h1>
          <p
            className="hero-rise text-sm text-dark md:max-w-[80%] md:text-base lg:text-xl lg:leading-[27px]"
            style={{ "--rise-delay": "133ms" } as CSSProperties}
          >
            <strong>Transit Stats is currently available in Chicago and Boston,</strong>{" "}
            but more cities will be added&nbsp;soon.
          </p>
        </div>

        {/* A card per city (Figma 574:1915), 573 x 614 at desktop. Every
            value is the site's own:
             - the card: the home page's orange feature card (44 corners,
               the sRGB brand gradient, the card shadow and the inner one),
               pressed like the Resources cards;
             - the photo: the Resources card photo (34 corners, card shadow)
               in a 16:10 frame, 573 x 358 at desktop (Charles, 2026-12-03:
               a little shorter than the design's 389);
             - the insets: the leaderboard card's 24 / 32 / 40 steps, with
               the design's 30 under the photo from md;
             - the name: the feature card title's sizes, bold as designed;
             - the line: the site's line heights (14 on 19, 16 on 22, 20 on
               27, globals.css), 8 under the name as designed;
             - the pill: Contact us's white pill (100 corners, brand outline
               1px on phones and 2px from sm, 105% on hover) at the design's
               size (20 x 6 insets, medium 20, so 155 x 43 at desktop).
            The whole card opens the city's page. The cities' lines are kept
            the same length so the cards wrap alike. */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 xl:mt-[54px] xl:gap-[54px]">
          {/* Each card rises in as it comes into view, like the home page's
              feature cards (ScrollReveal). */}
          {cities.map((city) => (
            <ScrollReveal key={city.slug} direction="up" className="flex flex-col">
            <Link
              href={`/cities/${city.slug}`}
              className="group relative flex flex-1 flex-col overflow-hidden rounded-[44px] bg-linear-to-b/srgb from-brand to-brand-dark shadow-[0_0_30px_rgba(0,0,0,0.08)] transition-transform duration-200 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_-5px_30px_rgba(0,0,0,0.06)] active:scale-[0.98]"
            >
              <CardPhoto
                src={city.card.photo}
                alt={city.card.photoAlt}
                position={city.card.position}
                aspect="aspect-[16/10]"
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 573px"
              />
              <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8 md:p-10 md:pt-[30px]">
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl xl:text-[42px] xl:leading-[57px]">
                    {city.name}
                  </h2>
                  <p className="text-sm leading-[19px] text-white md:text-base md:leading-[22px] xl:text-xl xl:leading-[27px]">
                    {city.card.description}
                  </p>
                </div>
                <span className="mt-auto self-start whitespace-nowrap rounded-[100px] border border-brand bg-white px-5 py-1.5 text-base font-medium leading-[22px] text-brand transition-transform duration-200 group-hover:scale-105 sm:border-2 xl:text-xl xl:leading-[27px]">
                  Learn more
                </span>
              </div>
            </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-20 md:mt-[148px] xl:mt-50">
          <DownloadCTA size="lg" />
        </div>
      </div>
    </div>
  );
}
