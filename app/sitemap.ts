import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { communities } from "@/lib/communities";
import { areaGuides } from "@/lib/local-living";
import { site } from "@/lib/site";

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
  ...blogPosts.map((post) => `/blog/${post.slug}`),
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
  "/blog": "2026-12-25",
  "/blog/florida-homestead-exemption-2027-seminole-county": "2026-12-25",
  "/blog/vastu-101": "2026-12-20",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-20");
  return paths.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    lastModified: updated[path] ? new Date(updated[path]) : lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
