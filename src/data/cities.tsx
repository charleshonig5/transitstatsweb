import type { ReactNode } from "react";
import type { PostCity } from "@/data/posts";

/**
 * The cities Transit Stats covers: the Cities page lists them and each gets
 * a page of its own at /cities/<slug>.
 *
 * Every number here comes from the site's own articles, which carry the
 * sources (CTA and MBTA pages and data):
 *  - Chicago: 8 L lines and 146 stations (chicago-l-train-lines), 127 bus
 *    routes and 10,667 stops (chicago-cta-bus-guide).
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
  /** The hero's intro, under the city's name. */
  hero: { intro: ReactNode };
  /** "Transit in <city>": each way to ride that Transit Stats covers. */
  modes: { name: string; body: ReactNode }[];
  /** The three articles the page shows, by slug: the city's most searched
      topics (its lines, its airport, and the app or fare card riders look
      for). */
  guides: [string, string, string];
  /** The four questions the page shows, word for word as in the FAQ: what
      riders search before trying the app. */
  questions: [string, string, string, string];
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
        "We support Chicago’s entire CTA network, including all buses and trains!",
      photo: "/images/home/info-chicago.jpg",
      photoAlt: "The Chicago skyline along Lake Michigan",
      position: "object-[center_20%]",
    },
    hero: {
      intro: (
        <>
          <strong>Transit Stats turns your Chicago CTA rides into personal data. </strong>
          Track every L train and bus ride, see live arrivals, unlock achievements
          and climb the Chicago leaderboards, free on&nbsp;iPhone.
        </>
      ),
    },
    modes: [
      {
        name: "L trains",
        body: (
          <>
            All eight L lines and their 146 stations. Start a live ride and
            Transit Stats suggests your line and stop, then measures your
            distance as you&nbsp;ride.
          </>
        ),
      },
      {
        name: "Buses",
        body: (
          <>
            Every one of the CTA&rsquo;s 127 bus routes and 10,667 stops.
            Forgot to track a ride? Add it afterward and autofill estimates the
            time and&nbsp;distance.
          </>
        ),
      },
    ],
    guides: ["chicago-l-train-lines", "cta-ohare-midway-airport", "best-cta-apps"],
    questions: [
      "What CTA lines and bus routes does Transit Stats support?",
      "How does ride tracking work on the CTA?",
      "Does Transit Stats show real-time CTA arrivals?",
      "Do I need a Ventra account to use this app?",
    ],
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
        "Ride anywhere on Boston’s MBTA, from the subway and buses to the ferries!",
      photo: "/images/home/info-boston.jpg",
      photoAlt: "The Boston skyline across the harbor",
      position: "object-center",
    },
    hero: {
      intro: (
        <>
          <strong>Transit Stats turns your Boston MBTA rides into personal data. </strong>
          Track the subway, buses, Commuter Rail and ferries, see live arrivals,
          unlock achievements and climb the Boston leaderboards, free
          on&nbsp;iPhone.
        </>
      ),
    },
    modes: [
      {
        name: "Subway",
        body: (
          <>
            The Red, Orange, Blue and Green Lines, every Green Line branch and
            the Mattapan Trolley, with 124 stations and stops between&nbsp;them.
          </>
        ),
      },
      {
        name: "Buses",
        body: (
          <>
            All 150 MBTA bus routes, the Silver Line included, and 6,876 stops.
            Forgot to track a ride? Add it afterward and autofill estimates the
            time and&nbsp;distance.
          </>
        ),
      },
      {
        name: "Commuter Rail",
        body: (
          <>
            Commuter Rail and its 143 stations across all 11 fare zones,
            including Worcester, Fitchburg, Providence and&nbsp;Newburyport.
          </>
        ),
      },
      {
        name: "Ferries",
        body: (
          <>
            All eight MBTA ferry routes, four that run all year and four from
            spring to fall. Ferry rides count toward your rides
            and&nbsp;distance.
          </>
        ),
      },
    ],
    guides: ["boston-t-subway-lines", "mbta-logan-airport", "mbta-charliecard-guide"],
    questions: [
      "What MBTA lines and routes does Transit Stats support?",
      "How does ride tracking work on the MBTA?",
      "Does Transit Stats show real-time MBTA arrivals?",
      "Do I need a CharlieCard to use this app?",
    ],
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
