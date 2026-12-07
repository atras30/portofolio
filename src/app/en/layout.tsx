import "@/app/globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { en } from "@/content/en";
import { buildMetadata, viewport } from "@/lib/seo";

export const metadata = buildMetadata("en", en);
export { viewport };

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
