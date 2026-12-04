"use client";

import { useState, useSyncExternalStore } from "react";
import type { PostCity } from "@/data/posts";

type Tab = { value: "all" | PostCity };

function subscribeToAddress(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/**
 * The city pill picked on Resources and the FAQ, shared by both. A city can
 * be picked from the address, /resources?city=boston or /faq?city=boston
 * (the city pages' "View all" links). The pages are built with All, so the
 * address's city is applied once the page runs, with the pages' usual
 * switch. Picking a pill takes over and keeps the address in step without
 * adding to the back history. The pages' canonicals stay as they are.
 */
export default function useCityFilter(
  tabs: readonly Tab[],
): ["all" | PostCity, (next: "all" | PostCity) => void] {
  const fromAddress = useSyncExternalStore(
    subscribeToAddress,
    () => {
      const wanted = new URLSearchParams(window.location.search).get("city");
      const tab = tabs.find((t) => t.value !== "all" && t.value === wanted);
      return tab ? tab.value : null;
    },
    () => null,
  );
  const [picked, setPicked] = useState<"all" | PostCity | null>(null);

  const pick = (next: "all" | PostCity) => {
    setPicked(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("city");
    else url.searchParams.set("city", next);
    window.history.replaceState(window.history.state, "", url);
  };

  return [picked ?? fromAddress ?? "all", pick];
}
