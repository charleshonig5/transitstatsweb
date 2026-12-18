"use client";

import { useEffect } from "react";

type HeroSource = { src: string; srcSet: string; sizes: string };

/**
 * Starts fetching a city page's hero photo as soon as a link to that page
 * is hovered, focused or touched, anywhere on the site. The photo is only
 * asked for when its page opens, so a tap on a city link used to open the
 * hero dark, the photo arriving after its drop-in had played (Charles,
 * 2026-12-18). The Cities page fetches both photos as it loads
 * (app/cities/page.tsx); this covers every other link to a city.
 *
 * Renders nothing. `heroes`: each city's photo by its page's path
 * (lib/city-hero `cityHeroSource`, so the file fetched here is the one the
 * page shows).
 */
export default function CityHeroWarm({ heroes }: { heroes: Record<string, HeroSource> }) {
  useEffect(() => {
    // Kept so a fetch under way is not dropped, and each photo is fetched once.
    const fetched = new Map<string, HTMLImageElement>();
    const warm = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement) || link.origin !== window.location.origin) return;
      const hero = heroes[link.pathname.replace(/\/$/, "")];
      if (!hero || fetched.has(hero.src) || !hero.srcSet) return;
      const img = new Image();
      img.sizes = hero.sizes;
      img.srcset = hero.srcSet;
      fetched.set(hero.src, img);
    };
    const events = ["pointerover", "touchstart", "focusin"] as const;
    for (const name of events) document.addEventListener(name, warm, { passive: true });
    return () => {
      for (const name of events) document.removeEventListener(name, warm);
    };
  }, [heroes]);
  return null;
}
