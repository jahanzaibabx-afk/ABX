import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!publicEnv.NEXT_PUBLIC_SITE_URL) return [];
  return ["/", "/about", "/services", "/projects", "/insights", "/contact"].map((route) => ({
    url: new URL(route, publicEnv.NEXT_PUBLIC_SITE_URL).toString(),
    lastModified: new Date(), changeFrequency: "monthly", priority: route === "/" ? 1 : 0.7,
  }));
}
