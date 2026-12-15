import type { MetadataRoute } from "next";

// QA L2: /sitemap.xml returned 404.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://julienlerosty.ai",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://julienlerosty.ai/work",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
