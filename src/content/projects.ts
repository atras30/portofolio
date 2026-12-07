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

export const serviceLayout = [
  { key: "landing", span: 2 },
  { key: "web", span: 4 },
  { key: "pay", span: 3 },
  { key: "pos", span: 3 },
  { key: "api", span: 3 },
  { key: "care", span: 3 },
] as const;
