import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { locationPages } from "@/lib/locations";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    { path: "/", priority: 1.0 },
    { path: "/pricing", priority: 1.0 },
    { path: "/quote", priority: 0.9 },
    { path: "/services", priority: 0.8 },
    { path: "/guides/managed-it-pricing-australia", priority: 0.9 },
    { path: "/guides/managed-it-vs-in-house", priority: 0.8 },
    { path: "/guides/break-fix-vs-managed", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/blog", priority: 0.7 },
    { path: "/locations", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  const now = new Date();

  return [
    ...staticPaths.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: now,
      priority: p.priority,
    })),
    ...services.map((s) => ({
      url: absoluteUrl(`/services/${s.slug}`),
      lastModified: now,
      priority: 0.8,
    })),
    ...locationPages.map((p) => ({
      url: absoluteUrl(`/locations/${p.slug}`),
      lastModified: now,
      priority: 0.6,
    })),
    ...getAllPosts().map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.date ? new Date(p.date) : now,
      priority: 0.6,
    })),
  ];
}
