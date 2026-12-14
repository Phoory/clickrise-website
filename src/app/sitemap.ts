import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { serviceDetailsBySlug } from "@/data/services";

const BASE_URL = "https://www.clickriseproductions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/social-media-marketing-agency-noida",
    "/services",
    "/work",
    "/about",
    "/blog",
    "/contact",
    "/free-consultation",
    "/careers",
    "/privacy",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: (path === "" ||
    path === "/blog" ||
    path === "/social-media-marketing-agency-noida"
      ? "weekly"
      : "monthly") as "weekly" | "monthly",
    priority:
      path === ""
        ? 1.0
        : path === "/social-media-marketing-agency-noida"
        ? 0.95
        : path === "/services" || path === "/free-consultation"
        ? 0.9
        : 0.8,
  }));

  const serviceSlugs = Object.keys(serviceDetailsBySlug);
  const delhiServiceRoutes = serviceSlugs.map((slug) => ({
    url: `${BASE_URL}/delhi/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const serviceRoutes = serviceSlugs.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...delhiServiceRoutes, ...serviceRoutes, ...blogRoutes];
}
