import type { ReactNode } from "react";
import type { PostCity } from "@/data/posts";

/**
 * The cities Transit Stats covers: the Cities page lists them and each gets
 * a page of its own at /cities/<slug>.
 *
 * The descriptions (each page's search and share text) say what the app
 * does with a rider's rides, as the heroes do.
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
  /** The hero's photo: where it sits from xl (`frame`, as designed), how
      it covers the frame below that (`position`), and how wide the fade
      over it runs from md (`fade`). */
  heroPhoto: {
    src: string;
    alt: string;
    frame: string;
    position: string;
    /** The fade under the text from md: its width and how dark it starts. */
    fade: string;
    /** The same fade on phones, rising from the bottom: how dark it starts. */
    phoneFade: string;
    /** A fade down from the top behind the see-through header, where the
        photo is light there. */
    topFade?: string;
    sizes: string;
  };
  /** The three articles the page shows, by slug, the same three topics in
      each city: its busiest stations and routes, its longest routes and
      lines, and its train lines. */
  guides: [string, string, string];
  /** The four questions the page shows, word for word as in the FAQ: what
      the app does with a rider's rides (tracking, history, achievements)
      and whether it's free. */
  questions: [string, string, string, string];
}

export const cities: City[] = [
  {
    slug: "chicago",
    name: "Chicago",
    agency: "CTA",
    title: "CTA tracker app for Chicago riders",
    description:
      "Track your CTA rides in Chicago: your ride history, miles, time and emissions saved, streaks, achievements and the Chicago leaderboards. Free on iPhone.",
    card: {
      description:
        "We support Chicago’s entire CTA network, including all buses and trains!",
      photo: "/images/home/info-chicago.jpg",
      photoAlt: "The Chicago skyline along Lake Michigan",
      position: "object-[center_20%]",
    },
    /* The design's own copy of the card photo (Figma 579:2913, 4096
       wide, saved at 3024: twice the 1512 it shows at on a 1440 screen). */
    heroPhoto: {
      src: "/images/cities/chicago-hero.jpg",
      alt: "The Chicago skyline along Lake Michigan",
      /* From xl as designed: 1512 wide in the 1440 frame (105% of it),
         left edges together, 133 of its 1151 above the top (11.555%). */
      frame: "xl:w-[105%] xl:aspect-[4096/3117] xl:-translate-y-[11.555%]",
      /* Below xl the photo covers the frame. On a phone it fills the
         frame's height and shows a slice of its width: 85% across puts the
         slice on the skyline, from the lakefront towers to the Hancock. */
      position: "object-[85%_center]",
      /* The fade covers 1102 of the 1440, black at 72.1% at its edge as
         designed. */
      fade: "md:w-[76.53%] from-[rgba(0,0,0,0.721)]",
      phoneFade: "before:from-[rgba(0,0,0,0.721)]",
      /* The sky's clouds are pale behind the white header links (Charles,
         2026-12-04): black at 40% at the top, clear at twice the header's
         height (72 on phones, 96 from md). */
      topFade: "h-36 from-[rgba(0,0,0,0.4)] md:h-48",
      /* How wide the photo shows, so the browser fetches enough pixels
         (and no more): on phones it fills the 520 height, 520 x 1.314 =
         683 wide; below xl the 600 height, 788 wide; at least the screen's
         width either way; from xl 105% of the screen. */
      sizes: "(max-width: 767px) max(100vw, 683px), (max-width: 1279px) max(100vw, 788px), 105vw",
    },
    hero: {
      intro: (
        <>
          <strong>Track your CTA rides and see your own transit stats.</strong>{" "}
          Your ride history, miles, time and emissions saved, streaks,
          achievements and your place on the Chicago leaderboards, all in one
          app, free on&nbsp;iPhone.
        </>
      ),
    },
    guides: ["busiest-cta-stations-bus-routes", "longest-cta-bus-routes-train-lines", "chicago-l-train-lines"],
    questions: [
      "How does ride tracking work on the CTA?",
      "Can I see my complete ride history?",
      "What achievements can I unlock in Chicago?",
      "Is Transit Stats free?",
    ],
  },
  {
    slug: "boston",
    name: "Boston",
    agency: "MBTA",
    title: "MBTA tracker app for Boston riders",
    description:
      "Track your MBTA rides in Boston: your ride history, miles, time and emissions saved, streaks, achievements and the Boston leaderboards. Free on iPhone.",
    card: {
      description:
        "Ride anywhere on Boston’s MBTA, from the subway and buses to the ferries!",
      /* The hero's photo (Charles, 2026-12-04: the new one on the cards
         too). */
      photo: "/images/cities/boston-hero.jpg",
      photoAlt: "The Boston skyline across the harbor from the waterfront",
      position: "object-center",
    },
    /* The design's photo (Figma 579:3214, 4096 wide, kept whole: it shows
       2012 wide on a 1440 screen, so 2x is 4024). */
    heroPhoto: {
      src: "/images/cities/boston-hero.jpg",
      alt: "The Boston skyline across the harbor from the waterfront",
      /* From xl as designed: 2012 wide in the 1440 frame (139.72% of it),
         left edges together, 190 of its 1132 above the top (16.784%). */
      frame: "xl:w-[139.72%] xl:aspect-[4096/2304] xl:-translate-y-[16.784%]",
      /* On a phone, the middle of the photo is the skyline's tallest
         towers. */
      position: "object-center",
      /* The fade covers 1114 of the 1440. Darker at its edge than designed,
         85% (Charles, 2026-12-04: the text got lost on the light buildings
         and sky). */
      fade: "md:w-[77.36%] from-[rgba(0,0,0,0.85)]",
      phoneFade: "before:from-[rgba(0,0,0,0.85)]",
      /* As Chicago's, for a 1.778-wide photo: 924 wide on phones (520
         tall), 1067 below xl (600 tall), from xl 139.72% of the screen. */
      sizes: "(max-width: 767px) max(100vw, 924px), (max-width: 1279px) max(100vw, 1067px), 140vw",
    },
    hero: {
      intro: (
        <>
          <strong>Turn every MBTA ride into meaningful, personal stats.</strong>{" "}
          Transit Stats keeps your ride history and adds up your miles, time
          and emissions saved. Earn streaks and achievements, and see where you
          rank on the Boston leaderboards. Free on&nbsp;iPhone.
        </>
      ),
    },
    guides: ["busiest-mbta-stations-bus-routes", "longest-mbta-routes-lines", "boston-t-subway-lines"],
    questions: [
      "How does ride tracking work on the MBTA?",
      "Can I see my complete ride history?",
      "What achievements can I unlock in Boston?",
      "Is Transit Stats free?",
    ],
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
