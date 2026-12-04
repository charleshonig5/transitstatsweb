"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import FaqCard from "@/components/FaqCard";
import FilterSearchHeader from "@/components/FilterSearchHeader";
import useCityFilter from "@/components/useCityFilter";
import type { PostCity } from "@/data/posts";

/** The city tab a question shows under, or "both" for one that holds in
 * every city. */
export type FaqCity = PostCity | "both";

export interface FaqItem {
  city: FaqCity;
  question: string;
  /** The answer as plain text, for the search. */
  text: string;
  /** The answer as shown. */
  answer: ReactNode;
}

// The tabs are the cities, as on the Resources page (Charles 2026-12-01:
// "same as resource article filters"), after All, which is picked first and
// shows every question. Chicago before Boston: it is the app's first city.
const CITIES: { value: "all" | PostCity; label: string }[] = [
  { value: "all", label: "All" },
  { value: "chicago", label: "Chicago" },
  { value: "boston", label: "Boston" },
];

/**
 * The FAQ page under its title: city pills, the search, and the cards, one
 * across. The pills, the search and the gaps are the Resources page's.
 * Filtering only hides cards: every question and answer stays in the HTML
 * (and in the FAQPage JSON-LD) whatever is picked or typed.
 */
export default function FaqBrowser({ title, items }: { title: ReactNode; items: FaqItem[] }) {
  // The picked city, which ?city= in the address can set (useCityFilter).
  const [city, setCity] = useCityFilter(CITIES);
  const [query, setQuery] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Every word typed has to be somewhere in the question or the answer.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shows = (item: FaqItem) => {
    if (city !== "all" && item.city !== city && item.city !== "both") return false;
    const text = `${item.question} ${item.text}`.toLowerCase();
    return words.every((word) => text.includes(word));
  };
  const count = items.filter(shows).length;

  // On a city switch the cards now showing rise 12px and fade in.
  // Typing in the search never animates.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shown = [...(list.current?.children ?? [])].filter(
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
        onCategory={setCity}
        query={query}
        onQuery={setQuery}
        searchId="faq-search"
        searchLabel="Search questions"
        groupLabel="Filter questions by city"
      />

      {/* One card across, 16 apart like the article FAQ's */}
      <div ref={list} className="mt-6 flex flex-col gap-4 xl:mt-[54px]">
        {items.map((item) => (
          <div key={item.question} className={shows(item) ? "" : "hidden"}>
            <FaqCard question={item.question} heading>
              {item.answer}
            </FaqCard>
          </div>
        ))}
      </div>
      <p
        aria-live="polite"
        className={`mt-10 text-sm leading-6 text-dark/40 md:text-base md:leading-7 xl:text-xl xl:leading-[27px] ${
          count === 0 ? "" : "sr-only"
        }`}
      >
        {count === 0 ? "No questions match." : ""}
      </p>
    </>
  );
}
