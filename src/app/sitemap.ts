import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXTAUTH_URL || "https://vastuu.in";
  const now = new Date();

  const coreRoutes = [
    { path: "", changeFrequency: "always" as const, priority: 1.0 },
    { path: "/explore", changeFrequency: "hourly" as const, priority: 0.95 },
    { path: "/matches", changeFrequency: "hourly" as const, priority: 0.9 },
    { path: "/corridors", changeFrequency: "daily" as const, priority: 0.85 },
    { path: "/findnet", changeFrequency: "daily" as const, priority: 0.85 },
    { path: "/findnet/org", changeFrequency: "daily" as const, priority: 0.8 },
    { path: "/findnet/desk", changeFrequency: "daily" as const, priority: 0.75 },
    { path: "/safety", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/authority", changeFrequency: "daily" as const, priority: 0.75 },
    { path: "/reports/lost", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/reports/found", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/status", changeFrequency: "hourly" as const, priority: 0.65 },
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/terms", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  return coreRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
