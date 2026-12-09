export const SITE_NAME = "Atras Shalhan";

// Public URL of the site. Override with NEXT_PUBLIC_SITE_URL (for example a preview domain).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://atras.my.id").replace(/\/+$/, "");

// WhatsApp number in international format, without "+".
export const WA_NUMBER = "6281287318166";

// Public contact email, shown in the contact section and in the structured data.
export const CONTACT_EMAIL = "atrasshalhan@gmail.com";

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
