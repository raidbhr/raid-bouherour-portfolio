import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://raidbouherour.com";

  const staticRoutes = [
    "",
    "/research",
    "/resources",
    "/projects",
    "/blog",
    "/gallery",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.date,
  }));

  return [...staticRoutes, ...blogRoutes];
}
