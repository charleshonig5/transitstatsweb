"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import FilterSearchHeader from "@/components/FilterSearchHeader";
import ResourceCard from "@/components/ResourceCard";
import useCityFilter from "@/components/useCityFilter";
import type { PostCity } from "@/data/posts";

export interface ResourceItem {
  slug: string;
  title: string;
  description: string;
  imageAlt: string;
  city: PostCity;
}

// The tabs are the cities (Charles 2026-12-01: "the resources tabs will
// govern city"), after All, which is picked first and shows every city
// (Charles 2026-12-01: "need an all filter to be default"). Chicago before
// Boston: it is the app's first city.
const CITIES: { value: "all" | PostCity; label: string }[] = [
  { value: "all", label: "All" },
  { value: "chicago", label: "Chicago" },
  { value: "boston", label: "Boston" },
];

/**
 * The Resources page under its title: city pills, the search, and the
 * article grid. Filtering only hides cards: every article stays in the HTML
 * (and in the ItemList JSON-LD) whatever is picked or typed.
 *
 * Layout follows the design at desktop: the grid 54 under the pills, three
 * 364 columns 54 apart, rows 84 apart. The title row, pills and search are
 * FilterSearchHeader, shared with the FAQ page.
 */
export default function ResourcesBrowser({
  title,
  items,
}: {
  title: ReactNode;
  items: ResourceItem[];
}) {
  // The picked city, which ?city= in the address can set (useCityFilter).
  const [city, pickCity] = useCityFilter(CITIES);
  const [query, setQuery] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Every word typed has to be somewhere in the title or the description.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shows = (item: ResourceItem) => {
    if (city !== "all" && item.city !== city) return false;
    const text = `${item.title} ${item.description}`.toLowerCase();
    return words.every((word) => text.includes(word));
  };
  const count = items.filter(shows).length;

  // Chicago's articles lead, then Boston's, each newest first as posts.ts
  // has them, so under All the app's first city comes first (Charles
  // 2026-12-01: "lets chicago lead under all"). A city's own tab is the
  // same either way.
  const ordered = CITIES.flatMap((tab) => items.filter((item) => item.city === tab.value));

  // On a city switch the cards now showing rise 12px and fade in.
  // Typing in the search never animates.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shown = [...(grid.current?.children ?? [])].filter(
      (el) => getComputedStyle(el).display !== "none",
    );
    shown.forEach((el, i) => {
      el.animate(
        [
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 250,
          delay: Math.min(i, 5) * 40,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
    });
  }, [city]);

  return (
    <>
      <FilterSearchHeader
        title={title}
        categories={CITIES}
        category={city}
        onCategory={pickCity}
        query={query}
        onQuery={setQuery}
        searchId="resources-search"
        searchLabel="Search articles"
        groupLabel="Filter articles by city"
      />

      <div
        ref={grid}
        className="mt-6 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-10 xl:mt-[54px] xl:grid-cols-3 xl:gap-x-[54px] xl:gap-y-[84px]"
      >
        {ordered.map((item) => (
          <ResourceCard
            key={item.slug}
            slug={item.slug}
            title={item.title}
            description={item.description}
            imageAlt={item.imageAlt}
            hidden={!shows(item)}
          />
        ))}
      </div>
      <p
        aria-live="polite"
        className={`mt-10 text-sm leading-6 text-dark/40 md:text-base md:leading-7 xl:text-xl xl:leading-[27px] ${
          count === 0 ? "" : "sr-only"
        }`}
      >
        {count === 0 ? "No articles match." : ""}
      </p>
    </>
  );
}
