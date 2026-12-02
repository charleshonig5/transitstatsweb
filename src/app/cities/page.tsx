import type { Metadata } from "next";
import Link from "next/link";
import DownloadCTA from "@/components/DownloadCTA";
import { CardPhoto, CardText } from "@/components/ResourceCard";
import { cities } from "@/data/cities";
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
          <h1 className="text-4xl font-bold leading-[1.2] text-brand md:text-5xl xl:text-6xl xl:leading-[76px]">
            Cities
          </h1>
          <p className="text-sm text-dark md:max-w-[80%] md:text-base lg:text-xl lg:leading-[27px] xl:max-w-[760px]">
            <strong>Transit Stats tracks your rides in Chicago and Boston.</strong>{" "}
            Pick your city to see everything we cover there, with more cities
            coming&nbsp;soon.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-10 xl:mt-[54px] xl:gap-x-[54px]">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/cities/${city.slug}`}
              className="group flex flex-col gap-6 transition-transform duration-200 active:scale-[0.98] xl:gap-[34px]"
            >
              <CardPhoto
                src={city.card.photo}
                alt={city.card.photoAlt}
                position={city.card.position}
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 560px"
              />
              <CardText
                title={`${city.name} ${city.agency}`}
                description={city.card.description}
                linkLabel={`Explore ${city.name}`}
              />
            </Link>
          ))}
        </div>

        <div className="mt-20 md:mt-[148px] xl:mt-50">
          <DownloadCTA size="lg" />
        </div>
      </div>
    </div>
  );
}
