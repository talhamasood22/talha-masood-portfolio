import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const LAST_UPDATED = "2026-12-02";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL.toString(),
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
