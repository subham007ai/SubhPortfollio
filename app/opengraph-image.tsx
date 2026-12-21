import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// edge runtime: @vercel/og's node runtime crashes on Windows paths at build time
export const runtime = "edge";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fffefa",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#116a64" }} />
          <div style={{ color: "#5c6662", fontSize: 30 }}>
            {profile.city}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#17211f",
            fontSize: 148,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: -6
          }}
        >
          <span>Subham</span>
          <span style={{ color: "#116a64" }}>Sarangi</span>
        </div>
        <div style={{ display: "flex", color: "#17211f", fontSize: 40 }}>
          {profile.role}
        </div>
      </div>
    ),
    { ...size }
  );
}
