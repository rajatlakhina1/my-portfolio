import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants";
import { getMediumArticles } from "@/lib/medium";

const STATIC_ROUTES = [
  "",
  "/blog",
  "/resources",
  "/contact",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getMediumArticles();
  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/blog" ? 0.9 : 0.7,
  }));
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "yearly",
    priority: 0.75,
  }));

  return [...staticPages, ...articlePages];
}
