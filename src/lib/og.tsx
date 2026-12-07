import { ImageResponse } from "next/og";
import type { Dict } from "@/content/id";
import { SITE_NAME } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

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
          background: "#F4F5F7",
          color: "#0D1015",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -180,
            width: 760,
            height: 760,
            display: "flex",
            backgroundImage: "radial-gradient(circle, rgba(255,90,31,0.28), rgba(255,90,31,0))",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 18,
              background: "#0D1015",
              color: "#FF5A1F",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AS
          </div>
          <div style={{ display: "flex", fontSize: 32, fontWeight: 600 }}>{SITE_NAME}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3, maxWidth: 980 }}>
            {dict.hero.tag}
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#596270", maxWidth: 900 }}>{dict.meta.ogDescription}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
          <div style={{ display: "flex", color: "#596270" }}>Fullstack Engineer · {dict.hero.location}</div>
          <div
            style={{
              display: "flex",
              padding: "14px 28px",
              borderRadius: 999,
              background: "#FF5A1F",
              color: "#0D1015",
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
