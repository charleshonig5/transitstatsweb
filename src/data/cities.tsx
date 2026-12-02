import type { ReactNode } from "react";
import type { InfoItem } from "@/components/home/InfoSwitcher";
import { posts, type PostCity } from "@/data/posts";

/**
 * The cities Transit Stats covers: the Cities page lists them and each gets
 * a page of its own at /cities/<slug>.
 *
 * Every number here comes from the site's own articles, which carry the
 * sources (CTA and MBTA pages and data):
 *  - Chicago: 8 L lines and 146 stations (chicago-l-train-lines), 127 bus
 *    routes and 10,667 stops (chicago-cta-bus-guide), 40 achievements (FAQ).
 *  - Boston: 4 subway lines plus the Mattapan Trolley and 124 stations and
 *    stops (boston-t-subway-lines), 150 bus routes with the Silver Line and
 *    6,876 stops (mbta-bus-guide), 143 Commuter Rail stations and 11 fare
 *    zones (mbta-commuter-rail-zones-fares), 8 ferry routes, four all year
 *    (mbta-ferry-guide).
 * When one of those articles is refreshed, check the figure here too.
 */
export interface City {
  slug: PostCity;
  name: string;
  /** The agency, as riders search for it. */
  agency: "CTA" | "MBTA";
  title: string;
  description: string;
  /** The Cities page card. */
  card: { description: string; photo: string; photoAlt: string; position: string };
  /** The hero: the title's two lines, the intro and three stat cards (the
      third is the home hero's "Free on iOS", so all three fit one row on
      a phone). */
  hero: { lead: string; rest: string; intro: ReactNode; stats: { value: string; label: string }[] };
  /** What Transit Stats covers in the city, as the home page's switcher. */
  network: InfoItem[];
  leaderboardBody: ReactNode;
}

/* An article's cover as a switcher picture, with the article's own alt text. */
function cover(slug: string): Pick<InfoItem, "image" | "alt" | "imageClass" | "imageSizes"> {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`No article ${slug} for a city picture`);
  return {
    image: `/images/articles/${slug}.png`,
    alt: post.imageAlt,
    imageClass: "object-cover",
    imageSizes: "(max-width: 620px) 86vw, 580px",
  };
}

export const cities: City[] = [
  {
    slug: "chicago",
    name: "Chicago",
    agency: "CTA",
    title: "CTA tracker app for Chicago riders",
    description:
      "Track your CTA rides in Chicago with Transit Stats. All eight L lines and 127 bus routes, live arrivals, ride stats and Chicago leaderboards, free on iPhone.",
    card: {
      description:
        "Every CTA train and bus. All eight L lines, 127 bus routes, live arrivals and the Chicago leaderboards.",
      photo: "/images/home/info-chicago.jpg",
      photoAlt: "The Chicago skyline along Lake Michigan",
      position: "object-[center_20%]",
    },
    hero: {
      lead: "Your CTA stats",
      rest: "for Chicago riders",
      intro: (
        <>
          <strong>Transit Stats turns your Chicago CTA rides into personal data. </strong>
          Track every L train and bus ride, see live arrivals, unlock achievements
          and climb the Chicago leaderboards, free on&nbsp;iPhone.
        </>
      ),
      stats: [
        { value: "8", label: "L lines" },
        { value: "127", label: "Bus routes" },
        { value: "Free", label: "on iOS" },
      ],
    },
    network: [
      {
        title: "L trains",
        body: (
          <>
            <strong>All eight L lines and their 146 stations.</strong> Tap Start
            live ride and Transit Stats suggests your line and stop, then
            measures your distance as you&nbsp;ride.
          </>
        ),
        ...cover("chicago-l-train-lines"),
      },
      {
        title: "Buses",
        body: (
          <>
            <strong>Every one of the CTA&rsquo;s 127 bus routes</strong> and
            10,667 stops. Forgot to track a ride? Add it afterward and autofill
            estimates the time and&nbsp;distance.
          </>
        ),
        ...cover("chicago-cta-bus-guide"),
      },
      {
        title: "Live arrivals",
        body: (
          <>
            <strong>Live arrival times for any CTA station or bus stop,</strong>{" "}
            from the CTA&rsquo;s own Train Tracker and Bus Tracker data, plus
            alerts for the lines you&nbsp;ride.
          </>
        ),
        ...cover("which-cta-lines-run-24-hours"),
      },
      {
        title: "Achievements",
        body: (
          <>
            <strong>40 Chicago achievements to unlock,</strong> like riding every
            L line, logging 100 miles or riding 25 different bus&nbsp;routes.
          </>
        ),
        ...cover("ride-every-cta-l-station"),
      },
    ],
    leaderboardBody: (
      <>
        The live Chicago leaderboard, straight from the app. Filter by metric
        and time to see who&rsquo;s in&nbsp;front.
      </>
    ),
  },
  {
    slug: "boston",
    name: "Boston",
    agency: "MBTA",
    title: "MBTA tracker app for Boston riders",
    description:
      "Track your MBTA rides in Boston with Transit Stats. Subway, buses, Commuter Rail and ferries, live arrivals, ride stats and Boston leaderboards, free on iPhone.",
    card: {
      description:
        "The whole MBTA. Subway, buses and the Silver Line, Commuter Rail and ferries, with live arrivals and the Boston leaderboards.",
      photo: "/images/home/info-boston.jpg",
      photoAlt: "The Boston skyline across the harbor",
      position: "object-center",
    },
    hero: {
      lead: "Your MBTA stats",
      rest: "for Boston riders",
      intro: (
        <>
          <strong>Transit Stats turns your Boston MBTA rides into personal data. </strong>
          Track the subway, buses, Commuter Rail and ferries, see live arrivals,
          unlock achievements and climb the Boston leaderboards, free
          on&nbsp;iPhone.
        </>
      ),
      stats: [
        { value: "4", label: "Subway lines" },
        { value: "150", label: "Bus routes" },
        { value: "Free", label: "on iOS" },
      ],
    },
    network: [
      {
        title: "Subway",
        body: (
          <>
            <strong>The Red, Orange, Blue and Green Lines,</strong> every Green
            Line branch and the Mattapan Trolley, with 124 stations and stops
            between&nbsp;them.
          </>
        ),
        ...cover("boston-t-subway-lines"),
      },
      {
        title: "Buses",
        body: (
          <>
            <strong>All 150 MBTA bus routes, the Silver Line included,</strong>{" "}
            and 6,876 stops. Forgot to track a ride? Add it afterward and
            autofill estimates the time and&nbsp;distance.
          </>
        ),
        ...cover("mbta-bus-guide"),
      },
      {
        title: "Commuter Rail",
        body: (
          <>
            <strong>Commuter Rail and its 143 stations</strong> across all 11
            fare zones, including Worcester, Fitchburg, Providence
            and&nbsp;Newburyport.
          </>
        ),
        ...cover("mbta-commuter-rail-zones-fares"),
      },
      {
        title: "Ferries",
        body: (
          <>
            <strong>All eight MBTA ferry routes,</strong> four that run all year
            and four from spring to fall. Ferry rides count toward your rides
            and&nbsp;distance.
          </>
        ),
        ...cover("mbta-ferry-guide"),
      },
    ],
    leaderboardBody: (
      <>
        The live Boston leaderboard, straight from the app. Filter by metric
        and time to see who&rsquo;s in&nbsp;front.
      </>
    ),
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
