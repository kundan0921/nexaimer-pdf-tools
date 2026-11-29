
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tools.nexaimer.com";
  const lastModified = new Date();

  const routes = [
    // Main pages
    "",
    "/about",
    "/contact",

    // PDF tools
    "/merge-pdf",
    "/split-pdf",
    "/compress-pdf",
    "/rotate-pdf",
    "/pdf-to-jpg",
    "/jpg-to-pdf",
    "/delete-pdf-pages",
    "/protect-pdf",

    // Guides
    "/guides",
    "/guides/merge-pdf",
    "/guides/compress-pdf",
    "/guides/split-pdf",
    "/guides/rotate-pdf",
    "/guides/protect-pdf",
    "/guides/pdf-to-jpg",
    "/guides/jpg-to-pdf",
    "/guides/delete-pdf-pages",

    // Legal pages
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1
        : route === "/guides"
          ? 0.8
          : route.startsWith("/guides/")
            ? 0.7
            : 0.7,
  }));
}
