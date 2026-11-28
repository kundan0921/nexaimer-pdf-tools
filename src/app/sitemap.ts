
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tools.nexaimer.com";
  const lastModified = new Date();

  const routes = [
    "",
    "/merge-pdf",
    "/split-pdf",
    "/compress-pdf",
    "/rotate-pdf",
    "/pdf-to-jpg",
    "/jpg-to-pdf",
    "/delete-pdf-pages",
    "/protect-pdf",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
