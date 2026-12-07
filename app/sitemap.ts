import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BASE_URL;

  const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/setup", priority: 1.0, changeFrequency: "weekly" },
    { path: "/maintenance", priority: 0.9, changeFrequency: "weekly" },
    { path: "/maintenance-plans", priority: 0.9, changeFrequency: "weekly" },
    { path: "/services", priority: 0.85, changeFrequency: "weekly" },
    { path: "/services/setup", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/maintenance", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/planted-aquarium", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/marine-aquarium", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services/relocation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.85, changeFrequency: "weekly" },
    { path: "/how-it-works", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.4, changeFrequency: "monthly" },
  ];

  return routes.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
