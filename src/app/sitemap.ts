import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { recipes, tips } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticRoutes = ["", "/about", "/coaching", "/organizations", "/recipes", "/recipes/booklet", "/tips", "/tools", "/community", "/contact", "/privacy", "/accessibility"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : route === "/coaching" ? 0.9 : 0.6,
    })),
    ...[...recipes, ...tips].map((article) => ({
      url: `${base}/${article.type === "recipe" ? "recipes" : "tips"}/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
