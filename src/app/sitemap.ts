/*
  sitemap.xml: the home page, plus /blog and each post once at least one post
  is published (an empty blog index is noindex, so it stays out). Posts with
  a cover list it as an image-sitemap entry.
*/
import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { getAllPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const home: MetadataRoute.Sitemap = [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
  if (!posts.length) return home;
  return [
    ...home,
    { url: `${site.url}/blog`, lastModified: posts[0].date, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(p.cover ? { images: [`${site.url}${p.cover.src}`] } : {}),
    })),
  ];
}
