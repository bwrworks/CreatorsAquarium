import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";
import { BENGALURU_AREAS } from "@/lib/data/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: {
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/setup", priority: 0.95, changeFrequency: "weekly" },
    { path: "/maintenance", priority: 0.95, changeFrequency: "weekly" },
    { path: "/gallery", priority: 0.85, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    ...BENGALURU_AREAS.map((area) => ({
      path: `/areas/${area.slug}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    })),
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "monthly" },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: new Date("2026-12-10"),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
