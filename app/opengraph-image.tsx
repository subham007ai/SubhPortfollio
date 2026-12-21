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
          background: "linear-gradient(160deg, #101216 0%, #07080a 100%)",
          padding: "64px",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#4ade80" }} />
          <div style={{ color: "#9a9ba3", fontSize: 28 }}>
            {profile.city}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#f4f4f2",
            fontSize: 136,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: -5
          }}
        >
          <span>Subham</span>
          <span style={{ color: "#e2b07a" }}>Sarangi</span>
        </div>
        <div style={{ display: "flex", color: "#9a9ba3", fontSize: 38 }}>
          {profile.role}
        </div>
      </div>
    ),
    { ...size }
  );
}
