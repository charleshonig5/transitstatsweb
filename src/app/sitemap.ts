import type { MetadataRoute } from "next";
import { cities } from "@/data/cities";
import { posts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.transitstats.co";

  // Most recent article update — keeps /resources and / lastmod fresh
  // whenever an article ships or is refreshed.
  const latestPostDate = posts
    .map((p) => new Date(p.updated))
    .reduce((a, b) => (a > b ? a : b), new Date(0));

  // The home page's own last change (headline, copy). Its lastmod is this or
  // the newest article, whichever is later.
  const homeUpdated = new Date("2026-11-23");
  const homeDate = homeUpdated > latestPostDate ? homeUpdated : latestPostDate;

  // The Cities page and the city pages, last changed by hand. Set it to the
  // day a change to them goes live.
  const citiesUpdated = new Date("2026-12-04");

  const articleEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/${post.slug}`,
    lastModified: new Date(post.updated),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${baseUrl}/images/articles/${post.slug}.png`],
  }));

  return [
    { url: baseUrl, lastModified: homeDate, changeFrequency: "weekly", priority: 1, images: [`${baseUrl}/images/og-image.png`] },
    { url: `${baseUrl}/cities`, lastModified: citiesUpdated, changeFrequency: "monthly", priority: 0.8 },
    ...cities.map((city) => ({
      url: `${baseUrl}/cities/${city.slug}`,
      lastModified: citiesUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/resources`, lastModified: latestPostDate, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: new Date("2026-11-22"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacypolicy`, lastModified: new Date("2026-12-03"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: new Date("2026-12-03"), changeFrequency: "yearly", priority: 0.5 },
    ...articleEntries,
  ];
}
