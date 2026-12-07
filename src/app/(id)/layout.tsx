import "@/app/globals.css";
import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { id } from "@/content/id";
import { buildMetadata, viewport } from "@/lib/seo";

export const metadata = buildMetadata("id", id);
export { viewport };

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell lang="id">{children}</RootShell>;
}
