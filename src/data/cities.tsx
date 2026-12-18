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
      it covers the frame below that (`position`, a CSS object-position),
      and how wide the fade over it runs from md (`fade`). */
  heroPhoto: {
    src: string;
    alt: string;
    /** The photo 16 pixels wide, as a data URL: shown blurred in the
        photo's place until the photo itself has arrived, so the hero is
        never an empty dark box (made with `sips -Z 16`; to be made again
        if the photo changes). */
    blur: string;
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
      blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBARXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAEKADAAQAAAABAAAADAAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgADAAQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMACQkJCQkJEAkJEBYQEBAWHhYWFhYeJh4eHh4eJi4mJiYmJiYuLi4uLi4uLjc3Nzc3N0BAQEBASEhISEhISEhISP/bAEMBCwwMEhESHxERH0szKjNLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS//dAAQAAf/aAAwDAQACEQMRAD8A6e9vNJdjLO5Xb7YqvY+ItHjuZG2EqmArD+7gc4z/AHq8tnvrkSht3Q559jSTTEauSgC72AIAwMEelOcpfDcinGOsrH//2Q==",
      /* From xl as designed: 1512 wide in the 1440 frame (105% of it),
         left edges together, 133 of its 1151 above the top (11.555%). */
      frame: "xl:w-[105%] xl:aspect-[4096/3117] xl:-translate-y-[11.555%]",
      /* Below xl the photo covers the frame. On a phone it fills the
         frame's height and shows a slice of its width: 85% across puts the
         slice on the skyline, from the lakefront towers to the Hancock. */
      position: "85% center",
      /* The fade covers 1102 of the 1440, black at 72.1% at its edge as
         designed. */
      fade: "md:w-[76.53%] from-[rgba(0,0,0,0.721)]",
      phoneFade: "before:from-[rgba(0,0,0,0.721)]",
      /* The sky's clouds are pale behind the white header links (Charles,
         2026-12-04): black at 40% at the top, clear at twice the header's
         height (72 on phones, 96 from md). */
      topFade: "h-36 from-[rgba(0,0,0,0.4)] md:h-48",
      /* How many pixels the browser fetches. On phones the photo fills the
         520 height (683 wide) and below xl the 600 height (788 wide), but
         asking for that width sent a 3x phone the 3840 file, half a
         megabyte, and the hero opened dark while it came (Charles,
         2026-12-18). So phones are told 640 and get the 1920 file (about
         210 KB), tablets and small laptops 1024 and get the 2048 file at
         most: still two pixels or more to the point under the fade. From xl
         as designed, 105% of the screen. */
      sizes: "(max-width: 767px) 640px, (max-width: 1279px) 1024px, 105vw",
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
      blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBARXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAEKADAAQAAAABAAAACQAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgACQAQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMACQkJCQkJEAkJEBYQEBAWHhYWFhYeJh4eHh4eJi4mJiYmJiYuLi4uLi4uLjc3Nzc3N0BAQEBASEhISEhISEhISP/bAEMBCwwMEhESHxERH0szKjNLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS//dAAQAAf/aAAwDAQACEQMRAD8Ahk169nsBHLbeXtXBO7I5/Hj8Kr20EQO5wqFl3YBz/Wi9/wCQdJ+H8xWWv/HwP+uf9RXVSmzmrK2x/9k=",
      /* From xl as designed: 2012 wide in the 1440 frame (139.72% of it),
         left edges together, 190 of its 1132 above the top (16.784%). */
      frame: "xl:w-[139.72%] xl:aspect-[4096/2304] xl:-translate-y-[16.784%]",
      /* On a phone, the middle of the photo is the skyline's tallest
         towers. */
      position: "center",
      /* The fade covers 1114 of the 1440. Darker at its edge than designed,
         85% (Charles, 2026-12-04: the text got lost on the light buildings
         and sky). */
      fade: "md:w-[77.36%] from-[rgba(0,0,0,0.85)]",
      phoneFade: "before:from-[rgba(0,0,0,0.85)]",
      /* As Chicago's. This photo shows 924 wide on phones and 1067 below
         xl, and asked for at that width it came to a phone as the 3840
         file, a megabyte: now the 1920 file (about 270 KB) on phones and
         the 2048 at most below xl. From xl 139.72% of the screen. */
      sizes: "(max-width: 767px) 640px, (max-width: 1279px) 1024px, 140vw",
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
