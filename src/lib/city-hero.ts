import { getImageProps } from "next/image";
import type { City } from "@/data/cities";

/** The quality every city hero photo is asked for at: it sits under a dark
    fade (one of next.config.ts's `images.qualities`). */
export const CITY_HERO_QUALITY = 60;

/**
 * A city hero photo as the browser fetches it: its list of files by width
 * and the widths it is shown at. The city page's own photo and every early
 * fetch of it (the Cities page, a city link hovered or touched) are made
 * from this one place, so they ask for the very same file and the early
 * fetch is the one the page then shows.
 */
export function cityHeroSource(city: Pick<City, "heroPhoto">): { src: string; srcSet: string; sizes: string } {
  const { props } = getImageProps({
    src: city.heroPhoto.src,
    alt: "",
    fill: true,
    sizes: city.heroPhoto.sizes,
    quality: CITY_HERO_QUALITY,
  });
  return { src: props.src, srcSet: props.srcSet ?? "", sizes: props.sizes ?? "" };
}
