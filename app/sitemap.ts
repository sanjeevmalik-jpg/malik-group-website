import type { MetadataRoute } from "next";
import { publishedPosts } from "@/data/blog-posts";
import { communities } from "@/lib/communities";
import { areaGuides } from "@/lib/local-living";
import { site } from "@/lib/site";

// Rebuild every five minutes at most, so a scheduled post appears soon after 7:00 AM Eastern.
export const revalidate = 300;

const paths = [
  "/",
  "/about",
  "/buy",
  "/mortgage",
  "/sell",
  "/relocation",
  "/investing",
  "/communities",
  "/events",
  "/things-to-do",
  "/area-guides",
  ...areaGuides.map((guide) => `/area-guides/${guide.slug}`),
  "/blog",
  "/indian-realtor-orlando",
  "/reviews",
  "/contact",
  "/photo-credits",
  ...communities.map((community) => `/communities/${community.slug}`),
];

// Pages whose search tags changed after the shared date below, so crawlers re-read them.
const updated: Record<string, string> = {
  "/indian-realtor-orlando": "2026-12-20",
  "/communities/orlando": "2026-12-20",
  "/communities/sanford": "2026-12-20",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-20");
  const posts = publishedPosts();
  const dates: Record<string, string> = { ...updated, "/blog": posts[0].date };
  for (const post of posts) dates[`/blog/${post.slug}`] = post.date;
  return [...paths, ...posts.map((post) => `/blog/${post.slug}`)].map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    lastModified: dates[path] ? new Date(dates[path]) : lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
