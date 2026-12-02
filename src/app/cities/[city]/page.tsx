import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppStoreButton from "@/components/AppStoreButton";
import BackToResources from "@/components/BackToResources";
import ContactButton from "@/components/ContactButton";
import DownloadCTA from "@/components/DownloadCTA";
import FaqCard from "@/components/FaqCard";
import ResourceCard from "@/components/ResourceCard";
import ScrollReveal from "@/components/ScrollReveal";
import InfoSwitcher from "@/components/home/InfoSwitcher";
import LeaderboardPreview from "@/components/home/LeaderboardPreview";
import { cities, cityBySlug } from "@/data/cities";
import { faqs } from "@/data/faqs";
import { posts } from "@/data/posts";
import { getBoards } from "@/lib/leaderboard-data";
import { shareMetadata } from "@/lib/seo";

/* Rebuilt at most twice a day, like the home page: the live leaderboard. */
export const revalidate = 43200;
export const dynamicParams = false;

/* How many of the city's newest articles and own questions the page shows;
   the links under each go on to Resources and the FAQ for the rest. */
const GUIDES = 6;
const QUESTIONS = 5;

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

/* "View all ..." under a section: the cards' own link line, on its own. */
function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-3.5 text-sm text-brand transition-transform duration-200 active:scale-[0.98] md:text-base xl:text-xl xl:leading-[27px]"
    >
      {children}
      <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#FEF0EB] transition-transform duration-200 group-hover:translate-x-1">
        <Image
          src="/images/resources/chevron.svg"
          alt=""
          width={16}
          height={16}
          aria-hidden="true"
          className="translate-x-px"
          unoptimized
        />
      </span>
    </Link>
  );
}

export default async function CityPage({ params }: PageProps) {
  const city = cityBySlug((await params).city);
  if (!city) notFound();

  /* A newer city's board is left out until every board has five riders. */
  const boards = await getBoards(city.slug, { onlyFull: city.slug !== "chicago" });
  const guides = posts.filter((post) => post.city === city.slug).slice(0, GUIDES);
  const questions = faqs.filter((faq) => faq.city === city.slug).slice(0, QUESTIONS);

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

      {/* ===== HERO ===== The home hero's copy column (title, intro, three
          cards, buttons) beside the city's photo in the switcher's square
          card. Stacked below xl, the photo under the buttons. */}
      <section className="pt-10 md:pt-[74px] xl:pt-[87px]">
        <div className="container flex flex-col gap-12 xl:flex-row xl:items-center xl:justify-between xl:gap-14">
          <div className="flex w-full flex-col gap-12 xl:w-[568px] xl:shrink-0 xl:gap-16">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3.5">
                <BackToResources href="/cities" className="mb-2 w-fit" />
                <h1 className="text-4xl font-bold leading-[1.2] text-brand md:text-5xl xl:text-6xl xl:leading-[76px]">
                  {city.hero.lead}{" "}
                  <span className="block text-balance font-medium">{city.hero.rest}</span>
                </h1>
                <p className="text-sm text-dark md:max-w-[80%] md:text-base lg:text-xl lg:leading-[27px] xl:max-w-none">
                  {city.hero.intro}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 sm:gap-6">
                {city.hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex shrink-0 flex-col whitespace-nowrap rounded-[14px] bg-white p-[14px] shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:transition-all sm:duration-200 sm:hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)]"
                  >
                    <span className="text-xl font-bold leading-[27px] text-brand md:-mb-px md:text-[26px] md:leading-[36px]">
                      {stat.value}
                    </span>
                    <span className="mt-0.5 text-sm leading-[19px] text-[#A4A4A4] md:text-base md:leading-[22px]">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-6">
              <AppStoreButton size="responsive" tone="brand" />
              <ContactButton className="flex h-12 cursor-pointer items-center whitespace-nowrap rounded-[100px] border border-brand bg-white px-6 text-base font-semibold text-brand transition-all duration-200 hover:scale-105 active:scale-[0.97] sm:h-[68px] sm:border-2 sm:px-[34px] sm:text-xl">
                Contact us
              </ContactButton>
            </div>
          </div>
          <div className="relative isolate mx-auto aspect-square w-full max-w-[580px] overflow-hidden rounded-[44px] bg-[#f2f2f2] shadow-[0_0_30px_rgba(0,0,0,0.08)] xl:mx-0">
            <Image
              src={city.card.photo}
              alt={city.card.photoAlt}
              fill
              priority
              sizes="(max-width: 620px) 100vw, 580px"
              className={`object-cover ${city.card.position}`}
            />
          </div>
        </div>
      </section>

      <div className="mt-[94px] flex flex-col gap-[94px] md:mt-[148px] md:gap-[148px] xl:mt-50 xl:gap-50">
        {/* ===== WHAT WE COVER ===== The home page's switcher. */}
        <section aria-labelledby="network-heading">
          <ScrollReveal direction="up" className="container flex flex-col gap-10 md:gap-14">
            <h2 id="network-heading" className={SECTION_HEADING}>
              What you can track in&nbsp;{city.name}
            </h2>
            <InfoSwitcher items={city.network} />
          </ScrollReveal>
        </section>

        {/* ===== LIVE LEADERBOARD ===== Left out when the boards could not
            be read, or a newer city's are not full yet. */}
        {boards && (
          <section>
            <ScrollReveal direction="up" className="container">
              <LeaderboardPreview
                title={`${city.name} leaderboard`}
                body={city.leaderboardBody}
                boards={boards}
              />
            </ScrollReveal>
          </section>
        )}

        {/* ===== GUIDES ===== The city's newest articles, as Resources shows them. */}
        <section aria-labelledby="guides-heading" className="container flex flex-col gap-10 xl:gap-[54px]">
          <h2 id="guides-heading" className={SECTION_HEADING}>
            {city.name} transit guides
          </h2>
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
          <MoreLink href="/resources">View all resources</MoreLink>
        </section>

        {/* ===== QUESTIONS ===== The city's own questions from the FAQ. */}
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
