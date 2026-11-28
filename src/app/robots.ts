
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://tools.nexaimer.com/sitemap.xml",
    host: "https://tools.nexaimer.com",
  };
}
