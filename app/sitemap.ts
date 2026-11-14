import type { MetadataRoute } from "next";

const BASE = "https://joachimdemuth.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      lastModified,
      url: BASE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      lastModified,
      url: `${BASE}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      lastModified,
      url: `${BASE}/music`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      lastModified,
      url: `${BASE}/photos`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
