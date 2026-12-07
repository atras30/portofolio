import type { MetadataRoute } from "next";
import { LAST_UPDATED, PATHS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { id: SITE_URL + PATHS.id, en: SITE_URL + PATHS.en };
  return [
    { url: SITE_URL + PATHS.id, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: SITE_URL + PATHS.en, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
