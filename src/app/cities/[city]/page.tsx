import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import { CITY_HERO_QUALITY } from "@/lib/city-hero";
import { notFound } from "next/navigation";
import AppStoreButton from "@/components/AppStoreButton";
import ContactButton from "@/components/ContactButton";
import DownloadCTA from "@/components/DownloadCTA";
import FaqCard from "@/components/FaqCard";
import Marquee from "@/components/Marquee";
import MoreLink from "@/components/MoreLink";
import LeaderboardPreview from "@/components/home/LeaderboardPreview";
import RideCard from "@/components/RideCard";
import ResourceCard from "@/components/ResourceCard";
import ScrollReveal from "@/components/ScrollReveal";
import { cities, cityBySlug } from "@/data/cities";
import { faqs } from "@/data/faqs";
import { posts } from "@/data/posts";
import { rides } from "@/data/rides";
import { getBoards } from "@/lib/leaderboard-data";
import { shareMetadata } from "@/lib/seo";

/* Rebuilt at most twice a day, like the home page: the live leaderboard. */
export const revalidate = 43200;
export const dynamicParams = false;

/* A section's heading: the site's in-page section title, the article
   FAQ's heading (components/ArticleFaq): semibold brand, 24 / 30 / 36 on
   1.3. */
const SECTION_HEADING = "text-2xl font-semibold leading-[1.3] text-brand md:text-3xl xl:text-4xl";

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
  /* The city's live leaderboard, shown once every board has a rider, so no
     filter ever lands on an empty board (Charles, 2026-12-04: Boston too,
     with the riders it has). As on the home page, boards that can't be read
     while the site is built leave the section out, and a failed refresh
     once it's live keeps the last good page (lib/leaderboard-data). */
  const loaded = await getBoards(city.slug);
  const boards = loaded && Object.values(loaded).every((rows) => rows.length > 0) ? loaded : null;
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

      {/* ===== HERO ===== The city's photo across the page (Figma 579:2784),
          running up under the header, which stays see-through and white over
          it until the page is scrolled (components/Header). Its bottom has
          the site's 44 corners and card shadow (the design lists the card
          shadow twice; the site's is once). A black fade carries the white
          text, as designed (Figma 579:3020 and 579:3024, read from the
          layers): black at 72.1% at the left edge, even to clear at the
          right edge of the 1102 (Chicago) or 1114 (Boston) of 1440 it
          covers, in sRGB like the site's other gradients. From md it runs
          from the left; on phones, where the text sits low, it runs up
          from the bottom (see the text block below). (The
          design's frame also has a 20% black fill, but the photo covers
          all of it, so it shows nothing.) 820 tall at desktop (Charles,
          2026-12-04: a little taller than the design's 753; the photo keeps
          the design's placement from the top), at least 600 below that,
          and 520 on phones (a shorter frame shows a wider slice of the
          photo, since it fills the frame's height there). Each
          city's photo, placement and fade width are in data/cities. The header is 72 tall on phones and 96 from md,
          the distance the photo runs up. The title, intro and buttons are
          the home hero's (white here), the intro 460 wide as designed, and
          54 above the buttons as designed (40 below xl). */}
      <section className="city-hero relative isolate -mt-[72px] overflow-hidden rounded-b-[44px] bg-dark shadow-[0_0_30px_rgba(0,0,0,0.08)] md:-mt-24">
        {/* As the page opens the whole hero slides down into place
            (city-hero in globals.css); once it has landed, at 600 ms, the
            title, intro and buttons rise in one after another with the home
            hero's hero-rise and its 133 ms step: 600, 733 and 867 ms. */}
        <div className={`absolute inset-0 xl:inset-auto xl:left-0 xl:top-0 ${city.heroPhoto.frame}`}>
          {/* Its blurred copy stands in until the photo arrives, so the
              hero never drops in dark. The quality and sizes are
              lib/city-hero's: the early fetches ask for the same file. */}
          <Image
            src={city.heroPhoto.src}
            alt={city.heroPhoto.alt}
            fill
            preload
            quality={CITY_HERO_QUALITY}
            sizes={city.heroPhoto.sizes}
            placeholder="blur"
            blurDataURL={city.heroPhoto.blur}
            className="object-cover"
            style={{ objectPosition: city.heroPhoto.position }}
          />
        </div>
        {/* From md: the design's fade, from the left edge. */}
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 hidden bg-linear-to-r/srgb to-transparent md:block ${city.heroPhoto.fade}`}
        />
        {/* Behind the see-through header, where the photo is light there. */}
        {city.heroPhoto.topFade && (
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 bg-linear-to-b/srgb to-transparent ${city.heroPhoto.topFade}`}
          />
        )}
        <div className="container relative flex min-h-[520px] flex-col justify-end pt-[72px] md:min-h-[600px] md:justify-center md:pt-24 xl:h-[820px] xl:min-h-0 xl:pt-0">
          {/* On phones the same fade runs up from the bottom, held to the
              design's logic: there the text ends 580 into the 1102 fade, so
              it sits in the darkest 52.6%. Here the fade (behind this block,
              the screen's full width) starts at the bottom edge and runs
              1.901 times the block's height (the text, the buttons and the
              40 under them), so the text again sits in its darkest 52.6%,
              whatever the city's intro length. */}
          <div className={`relative isolate flex flex-col gap-10 pb-10 before:absolute before:-inset-x-5 before:bottom-0 before:top-[-90.1%] before:-z-10 before:bg-linear-to-t/srgb before:to-transparent md:pb-0 ${city.heroPhoto.phoneFade} md:before:hidden xl:gap-[54px]`}>
          <div className="flex flex-col gap-3.5">
            <h1
              className="hero-rise text-4xl font-bold leading-[1.2] text-white md:text-5xl xl:text-6xl xl:leading-[76px]"
              style={{ "--rise-delay": "600ms" } as CSSProperties}
            >
              {city.name}
            </h1>
            <p
              className="hero-rise text-sm text-white md:max-w-[460px] md:text-base lg:text-xl lg:leading-[27px]"
              style={{ "--rise-delay": "733ms" } as CSSProperties}
            >
              {city.hero.intro}
            </p>
          </div>
          <div
            className="hero-rise flex flex-wrap gap-3 sm:gap-6"
            style={{ "--rise-delay": "867ms" } as CSSProperties}
          >
            <AppStoreButton size="responsive" tone="brand" />
            {/* The home hero's Contact us without its brand outline: on the
                photo the design has it plain white (Figma 579:3009), like
                the closing card's white App Store button. */}
            <ContactButton className="flex h-12 cursor-pointer items-center whitespace-nowrap rounded-[100px] bg-white px-6 text-base font-semibold text-brand transition-all duration-200 hover:scale-105 active:scale-[0.97] sm:h-[68px] sm:px-[34px] sm:text-xl">
              Contact us
            </ContactButton>
          </div>
          </div>
        </div>
      </section>

      <div className="mt-[94px] flex flex-col gap-[94px] md:mt-[148px] md:gap-[148px] xl:mt-50 xl:gap-50">
        {/* ===== GUIDES ===== The city's three picked articles, as Resources
            shows them. Each section rises in as it comes into view, like the
            home page's (ScrollReveal). */}
        <section aria-labelledby="guides-heading">
          <ScrollReveal direction="up" className="container flex flex-col gap-10 xl:gap-[54px]">
          {/* The title with "View all articles" (Resources, this city's
              filter on) at its right, on its
              baseline; where both don't fit (phones) the link wraps under
              the title, the title block's 14 below it. */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3.5">
            <h2 id="guides-heading" className={SECTION_HEADING}>
              {city.name} transit guides
            </h2>
            <MoreLink href={`/resources?city=${city.slug}`}>View all articles</MoreLink>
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
          </ScrollReveal>
        </section>

        {/* ===== RIDES ===== Example rides in the city as the app's ride
            popup shows them, looping across the page like the home page's
            reviews (components/Marquee, components/RideCard), edge to
            edge, and like that row it has no scroll reveal. */}
        <section aria-labelledby="rides-heading">
          {/* No visible title (Charles, 2026-12-04), as the home page's
              reviews row has none: a heading for screen readers only. */}
          <h2 id="rides-heading" className="sr-only">
            {city.name} rides
          </h2>
          <Marquee
            items={rides[city.slug]}
            itemKey={(ride) => ride.key}
            renderItem={(ride, hidden) => <RideCard ride={ride} hidden={hidden} />}
          />
        </section>

        {/* ===== LIVE LEADERBOARD ===== The home page's, for this city
            alone, with its Metric and Time pills. */}
        {boards && (
          <section>
            <ScrollReveal direction="up" className="container">
              <LeaderboardPreview
                title={`${city.name} leaderboard`}
                body={
                  <>
                    The live {city.name} leaderboard, straight from the app.
                    Filter by metric and time to see who&rsquo;s in&nbsp;front.
                  </>
                }
                boards={boards}
              />
            </ScrollReveal>
          </section>
        )}

        {/* ===== QUESTIONS ===== The city's four picked questions from the FAQ.
            No FAQPage data here: the FAQ page already marks these up, and
            Google asks for one marked copy. */}
        <section aria-labelledby="questions-heading">
          <ScrollReveal direction="up" className="container flex flex-col gap-10 xl:gap-[54px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3.5">
            <h2 id="questions-heading" className={SECTION_HEADING}>
              {city.name} questions
            </h2>
            <MoreLink href={`/faq?city=${city.slug}`}>View all questions</MoreLink>
          </div>
          <div className="flex flex-col gap-4">
            {questions.map((faq) => (
              <FaqCard key={faq.question} question={faq.question}>
                {faq.answerJsx ?? faq.answer}
              </FaqCard>
            ))}
          </div>
          </ScrollReveal>
        </section>

        {/* ===== DOWNLOAD CTA ===== */}
        <div className="container">
          <DownloadCTA size="lg" />
        </div>
      </div>
    </div>
  );
}
