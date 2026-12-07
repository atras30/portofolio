export const SITE_NAME = "Atras Shalhan";

// Set NEXT_PUBLIC_SITE_URL in production (for example https://atrasshalhan.com).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

// WhatsApp number in international format, without "+".
export const WA_NUMBER = "6281287318166";

export const CLOUDCRAFTERS_URL = "https://cloudcrafters.id";

// Update when the content changes in a meaningful way (used by the sitemap).
export const LAST_UPDATED = new Date("2026-12-07");

export type Lang = "id" | "en";

export const PATHS: Record<Lang, string> = { id: "/", en: "/en" };

export const SECTION_IDS = {
  services: "services",
  work: "work",
  process: "process",
  about: "about",
  contact: "contact",
} as const;
