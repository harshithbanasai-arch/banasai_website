import type { MetadataRoute } from "next";
import { getPosts } from "components/blog/api";
import { GUIDES } from "components/guides";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.banas-ai.com";
  const posts = await getPosts();
  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/areca-sorter`,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/kn`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/kn/areca-sorter`,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/kn/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/products`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/kn/products`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/resources`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/kn/resources`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/guides`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/kn/guides`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...(["en", "kn"] as const).flatMap((lang) =>
      GUIDES[lang].map((guide) => ({
        url: `${base}${lang === "kn" ? "/kn" : ""}/guides/${guide.slug}`,
        lastModified: new Date(guide.updated),
        changeFrequency: "monthly" as const,
        priority: lang === "en" ? 0.7 : 0.6,
      })),
    ),
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
