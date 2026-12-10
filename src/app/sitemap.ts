import type { MetadataRoute } from "next";
import info from "@/app/constants/info";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-10");
  return [
    {
      url: info.siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${info.siteUrl}${info.resumeUrl}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
