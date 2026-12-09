import type { Metadata, Viewport } from "next";
import type { Dict } from "@/content/id";
import { CLOUDCRAFTERS_URL, CONTACT_EMAIL, PATHS, SITE_NAME, SITE_URL, type Lang } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0D11" },
  ],
};

export function buildMetadata(lang: Lang, dict: Dict): Metadata {
  const { meta } = dict;
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    alternates: {
      canonical: PATHS[lang],
      languages: { id: PATHS.id, en: PATHS.en, "x-default": PATHS.id },
    },
    openGraph: {
      type: "website",
      url: PATHS[lang],
      siteName: SITE_NAME,
      title: meta.title,
      description: meta.ogDescription,
      locale: dict.lang.ogLocale,
      alternateLocale: [dict.lang.altOgLocale],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.ogDescription,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export function buildJsonLd(lang: Lang, dict: Dict) {
  const url = SITE_URL + PATHS[lang];
  const personId = `${SITE_URL}/#person`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL + "/",
        name: SITE_NAME,
        inLanguage: ["id", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        url,
        image: `${SITE_URL}/images/atras-shalhan-profile.webp`,
        jobTitle: "Fullstack Engineer",
        email: CONTACT_EMAIL,
        description: dict.meta.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tangerang Selatan",
          addressRegion: "Banten",
          addressCountry: "ID",
        },
        worksFor: { "@type": "Organization", name: "CloudCrafters", url: CLOUDCRAFTERS_URL },
        sameAs: [CLOUDCRAFTERS_URL],
        knowsAbout: [
          "Web development",
          "Custom software",
          "Payment gateway integration",
          "Point of sale systems",
          "API integration",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: `${SITE_NAME}, Fullstack Engineer`,
        url,
        image: `${SITE_URL}/images/atras-shalhan-profile.webp`,
        description: dict.meta.description,
        provider: { "@id": personId },
        areaServed: { "@type": "Country", name: "Indonesia" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tangerang Selatan",
          addressRegion: "Banten",
          addressCountry: "ID",
        },
        makesOffer: Object.values(dict.services.items).map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.tag, description: s.desc },
        })),
      },
    ],
  };
}
