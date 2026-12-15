import type { MetadataRoute } from "next";

// QA L2: /robots.txt returned 404.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://julienlerosty.ai/sitemap.xml",
  };
}
