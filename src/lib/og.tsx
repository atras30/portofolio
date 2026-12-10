import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Dict } from "@/content/id";
import { SITE_NAME } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

// Logo for the share image. The images are generated at build time; Satori takes the file as a data URI.
const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "src/lib/og-logo.png")).toString("base64")}`;

// Social share image (1200x630). Satori only supports flexbox layout, so every container uses display:flex.
export function renderOg(dict: Dict) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#F7F6FB",
          color: "#0D111D",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -150,
            width: 700,
            height: 630,
            display: "flex",
            backgroundImage: "radial-gradient(circle closest-side, rgba(91,10,245,0.26), rgba(91,10,245,0))",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={64} height={64} alt="" style={{ borderRadius: 18, border: "1px solid #E3E1EF" }} />
          <div style={{ display: "flex", fontSize: 32, fontWeight: 600 }}>{SITE_NAME}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, maxWidth: 980 }}>
            {dict.hero.tag}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#5A5F73", maxWidth: 900 }}>{dict.meta.ogDescription}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex", color: "#5A5F73" }}>Fullstack Engineer · {dict.hero.location}</div>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              borderRadius: 999,
              background: "#5B0AF5",
              color: "#FFFFFF",
              fontWeight: 600,
            }}
          >
            Co-Founder CloudCrafters
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
