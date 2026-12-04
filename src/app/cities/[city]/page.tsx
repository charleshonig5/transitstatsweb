import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import AppStoreButton from "@/components/AppStoreButton";
import BackToResources from "@/components/BackToResources";
import DownloadCTA from "@/components/DownloadCTA";
import FaqCard from "@/components/FaqCard";
import MoreLink from "@/components/MoreLink";
import ResourceCard from "@/components/ResourceCard";
import { cities, cityBySlug } from "@/data/cities";
import { faqs } from "@/data/faqs";
import { posts } from "@/data/posts";
import { shareMetadata } from "@/lib/seo";

export const dynamicParams = false;

/* A section's heading: the closing card's title size on pages other than
   home, in the brand colour like every page title. */
const SECTION_HEADING = "text-3xl font-bold leading-[1.2] text-brand md:text-4xl lg:text-5xl";

interface PageProps {
  params: Promise<{ city: string }>;
}

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const city = cityBySlug((await params).city);
  if (!city) return {};
  const path = `/cities/${city.slug}`;
  return {
    title: city.title,
    description: city.description,
    alternates: { canonical: `https://www.transitstats.co${path}` },
    ...shareMetadata({ title: `${city.title} | Transit Stats`, description: city.description, path }),
  };
}

export default async function CityPage({ params }: PageProps) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();

  /* The city's picked articles and questions, in the order picked. One that
     can't be found (renamed or removed) fails the build rather than
     leaving a gap. */
  const guides = city.guides.map((slug) => {
    const post = posts.find((p) => p.slug === slug && p.city === city.slug);
    if (!post) throw new Error(`No ${city.name} article ${slug}`);
    return post;
  });
  const questions = city.questions.map((question) => {
    const faq = faqs.find((f) => f.question === question && (f.city === city.slug || f.city === "both"));
    if (!faq) throw new Error(`No ${city.name} question "${question}"`);
    return faq;
  });

  return (
    <div className="overflow-x-clip rounded-b-[44px] bg-canvas pb-10 md:pb-[74px] xl:pb-[149px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.transitstats.co" },
              { "@type": "ListItem", position: 2, name: "Cities", item: "https://www.transitstats.co/cities" },
              { "@type": "ListItem", position: 3, name: city.name },
            ],
          }),
        }}
      />

      {/* ===== HERO ===== Stacked, not the home page's two columns: the
          city's name and the intro, set as the Cities page's title and
          intro, with "CTA tracker app" (or MBTA) over the name in the
          article date line's style, so the heading carries the words riders
          search, and the App Store button (Contact is in the footer), then
          the city's photo across the page, the article cover's gap above
          it. The photo is 16:10 on phones like the article cover, and a
          wide 12:5 band from md (1200 x 500 at desktop). */}
      <section className="container flex flex-col gap-10 pt-10 md:gap-14 md:pt-[74px] xl:pt-[87px]">
        <div className="flex flex-col gap-12 xl:gap-16">
          <div className="flex flex-col gap-3.5">
            <BackToResources href="/cities" className="mb-2 w-fit" />
            <h1 className="text-4xl font-bold leading-[1.2] text-brand md:text-5xl xl:text-6xl xl:leading-[76px]">
              <span className="mb-2 block text-xs font-medium uppercase tracking-widest text-dark/40">
                {city.agency} tracker app
              </span>{" "}
              {city.name}
            </h1>
            <p className="text-sm text-dark md:max-w-[80%] md:text-base lg:text-xl lg:leading-[27px] xl:max-w-[760px]">
              {city.hero.intro}
            </p>
          </div>
          <div className="flex">
            <AppStoreButton size="responsive" tone="brand" />
          </div>
        </div>
        <div className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-[44px] bg-[#f2f2f2] shadow-[0_0_30px_rgba(0,0,0,0.08)] md:aspect-[12/5]">
          <Image
            src={city.card.photo}
            alt={city.card.photoAlt}
            fill
            priority
            sizes="(max-width: 1279px) 100vw, 1200px"
            className={`object-cover ${city.card.position}`}
          />
        </div>
      </section>

      <div className="mt-[94px] flex flex-col gap-[94px] md:mt-[148px] md:gap-[148px] xl:mt-50 xl:gap-50">
        {/* ===== TRANSIT ===== What Transit Stats covers in the city, one
            row per way to ride, as a plain list (the FAQ cards' white card,
            title and text, without the press). */}
        <section aria-labelledby="transit-heading" className="container flex flex-col gap-10 xl:gap-[54px]">
          <h2 id="transit-heading" className={SECTION_HEADING}>
            Transit in {city.name}
          </h2>
          <ul className="flex flex-col gap-4">
            {city.modes.map((mode) => (
              <li
                key={mode.name}
                className="flex flex-col gap-2 rounded-[10px] bg-white p-6 shadow-[0_0_30px_rgba(0,0,0,0.08)] md:p-8"
              >
                <h3 className="text-base font-semibold leading-snug text-dark md:text-lg md:leading-snug">
                  {mode.name}
                </h3>
                <p className="text-sm leading-6 text-dark/70 md:text-base md:leading-7">{mode.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== GUIDES ===== The city's three picked articles, as Resources shows them. */}
        <section aria-labelledby="guides-heading" className="container flex flex-col gap-10 xl:gap-[54px]">
          {/* The title with "View all resources" at its right, on its
              baseline; where both don't fit (phones) the link wraps under
              the title, the title block's 14 below it. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3.5">
            <h2 id="guides-heading" className={SECTION_HEADING}>
              {city.name} transit guides
            </h2>
            <MoreLink href="/resources">View all resources</MoreLink>
          </div>
          <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3 xl:gap-x-[54px] xl:gap-y-[84px]">
            {guides.map((post) => (
              <ResourceCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                description={post.description}
                imageAlt={post.imageAlt}
                heading="h3"
              />
            ))}
          </div>
        </section>

        {/* ===== QUESTIONS ===== The city's four picked questions from the FAQ.
            No FAQPage data here: the FAQ page already marks these up, and
            Google asks for one marked copy. */}
        <section aria-labelledby="questions-heading" className="container flex flex-col gap-10 xl:gap-[54px]">
          <h2 id="questions-heading" className={SECTION_HEADING}>
            {city.name} questions
          </h2>
          <div className="flex flex-col gap-4">
            {questions.map((faq) => (
              <FaqCard key={faq.question} question={faq.question}>
                {faq.answerJsx ?? faq.answer}
              </FaqCard>
            ))}
          </div>
          <MoreLink href="/faq">See every question</MoreLink>
        </section>

        {/* ===== DOWNLOAD CTA ===== */}
        <div className="container">
          <DownloadCTA />
        </div>
      </div>
    </div>
  );
}
