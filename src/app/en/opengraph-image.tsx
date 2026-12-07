import { en } from "@/content/en";
import { renderOg } from "@/lib/og";

export const alt = "Atras Shalhan, Fullstack Engineer. From idea to live.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOg(en);
}
