// Language-neutral project facts. Descriptions live in the dictionaries (content/id.ts, content/en.ts).

export const featured = {
  name: "Warteg Online Indonesia",
  sector: "Food & Retail",
  scope: ["Ordering", "Order tracking", "Ops dashboard"],
  video: "/media/warteg-online-demo.mp4",
  poster: "/media/warteg-poster.jpg",
};

export const others = [
  {
    key: "banteng",
    name: "Banteng Farm",
    sector: "Agribusiness",
    tags: ["Reporting", "Data entry", "Internal tool"],
  },
  {
    key: "suplant",
    name: "Suplant Plantonic Mess",
    sector: "Hospitality & Services",
    tags: ["Workflow", "Approvals", "Role access"],
  },
  {
    key: "audio",
    name: "Audio XYZ",
    sector: "Media & Creative",
    tags: ["Platform", "API", "Feature releases"],
  },
] as const;

// Profile websites, listed after the apps. Screenshots live in public/images/sites/.
export const websites = [
  {
    key: "lintas",
    name: "PT Lintas Global Indonusa",
    host: "lintasglobalind.co.id",
    url: "https://lintasglobalind.co.id",
    image: "/images/sites/lintasglobalind.webp",
    tags: ["Company profile", "Product pages", "Quote request"],
  },
  {
    key: "miracle",
    name: "Miracle Heisa",
    host: "miracle.atras.my.id",
    url: "https://miracle.atras.my.id",
    image: "/images/sites/miracle.webp",
    tags: ["Personal branding", "Portfolio", "CV download"],
  },
] as const;

export const serviceLayout = [
  { key: "landing", span: 2 },
  { key: "web", span: 4 },
  { key: "pay", span: 3 },
  { key: "pos", span: 3 },
  { key: "api", span: 3 },
  { key: "care", span: 3 },
] as const;
