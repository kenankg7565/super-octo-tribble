import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.erkanlarturizm.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/arac-filomuz`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/kurumsal`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/sss`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/iletisim`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${base}/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
