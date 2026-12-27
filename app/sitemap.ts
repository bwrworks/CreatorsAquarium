import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";
import { BENGALURU_AREAS } from "@/lib/data/areas";

// Real content-change dates (update when a page's copy actually changes).
const LAST_UPDATED = {
  core: new Date("2026-12-27"),
  areas: new Date("2026-12-27"),
  static: new Date("2026-12-10"),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    lastModified: Date;
  }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly", lastModified: LAST_UPDATED.core },
    { path: "/setup", priority: 0.95, changeFrequency: "weekly", lastModified: LAST_UPDATED.static },
    { path: "/maintenance", priority: 0.95, changeFrequency: "weekly", lastModified: LAST_UPDATED.core },
    { path: "/gallery", priority: 0.85, changeFrequency: "weekly", lastModified: LAST_UPDATED.static },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly", lastModified: LAST_UPDATED.core },
    ...BENGALURU_AREAS.map((area) => ({
      path: `/areas/${area.slug}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
      lastModified: LAST_UPDATED.areas,
    })),
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly", lastModified: LAST_UPDATED.static },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly", lastModified: LAST_UPDATED.static },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
