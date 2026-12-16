import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { listFeatures } from "@/lib/db";
import { toolSlugs } from "@/app/tools/[slug]/page";

const STATIC_PUBLIC_ROUTES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/features", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/videos", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/how-it-works", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.85 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date("2026-12-10");

  const staticEntries = STATIC_PUBLIC_ROUTES.map((route) => ({
    url: route.path === "/" ? siteConfig.url : `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const features = await listFeatures({ publishedOnly: true });
  const featureEntries = features.map((f) => ({
    url: `${siteConfig.url}/features/${f.slug}`,
    lastModified: new Date(f.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const toolEntries = toolSlugs.map((slug) => ({
    url: `${siteConfig.url}/tools/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticEntries, ...featureEntries, ...toolEntries];
}
