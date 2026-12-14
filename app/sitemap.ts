import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: `${siteUrl}/`,
      lastModified: new Date("2026-12-16T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
