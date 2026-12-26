import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

// edge runtime: @vercel/og's node runtime crashes on Windows paths at build time
export const runtime = "edge";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Dot = { x: number; y: number; r: number; fill: string; opacity: number };

const SPIRAL_COLORS = ["#ffd2a1", "#ffe9cf", "#d9e5ff", "#4a96ff", "#ffb06e"];
const STAR_COLORS = ["#ffffff", "#b8d6ff", "#d9e5ff", "#ffb06e", "#4a96ff"];

function buildSpiralScene() {
  let seed = 751;
  const rand = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Ridge horizon matching SpaceDither's spiral silhouette, shifted to frame the right half
  const ridgeY = (x: number) => {
    const t = (x - 835) * 1.15;
    return 442 - 0.21 * t - 0.00018 * t * t + 5 * Math.sin(t * 0.014) + 1.4 * Math.sin(t * 0.052);
  };

  const stars: Dot[] = [];
  for (let i = 0; i < 85; i++) {
    const x = rand() * 1200;
    const y = rand() * 540;
    if (y > ridgeY(x) - 6) continue;
    stars.push({
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      r: 0.9 + Math.pow(rand(), 4) * 1.9,
      fill: STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)],
      opacity: 0.22 + Math.pow(rand(), 2) * 0.65
    });
  }

  const spiralDots: Dot[] = [];
  const arms = 4;
  for (let b = 0; b < arms; b++) {
    for (let s = 0; s < 68; s++) {
      const t = (s + rand() * 0.8) / 68;
      const blur = Math.pow(rand(), 2);
      const r = 24 + 540 * t;
      const angle = b * 0.43 - 1.21 + (rand() - 0.5) * (0.28 + 0.58 * blur);
      const a = angle + 2.67 * Math.pow(t, 0.69) + 0.095 * Math.sin(t * 6 + angle * 2);
      const x = 865 - r * 0.92 * Math.cos(a) + (rand() - 0.5) * blur * 18;
      const y = 470 - r * 0.36 * Math.sin(a) - r * 0.062 + (rand() - 0.5) * blur * 22;
      if (x < 240 || x > 1200 || y < 24 || y > ridgeY(x) - 2) continue;
      const pick = rand();
      const fill =
        pick < 0.16
          ? SPIRAL_COLORS[4]
          : pick < 0.24
            ? SPIRAL_COLORS[3]
            : pick < 0.58
              ? SPIRAL_COLORS[1]
              : SPIRAL_COLORS[2];
      const coreFade = (1 - t * 0.55) * (0.35 + 0.65 * (1 - blur));
      spiralDots.push({
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        r: 1.1 + (1 - t) * 1.4 + (rand() < 0.14 ? 1.2 : 0),
        fill,
        opacity: Math.min(0.92, Math.max(0.18, coreFade))
      });
    }
  }

  const ridgePoints: string[] = [];
  for (let x = 0; x <= 1200; x += 20) {
    ridgePoints.push(`${x},${Math.round(ridgeY(x))}`);
  }
  const ridgePath = `M0,630 L${ridgePoints.join(" L")} L1200,630 Z`;

  return { stars, spiralDots, ridgePath, walkerX: 835, walkerY: Math.round(ridgeY(835)) };
}

const SCENE = buildSpiralScene();

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(155deg, #0d1018 0%, #07080a 58%, #050608 100%)",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          overflow: "hidden"
        }}
      >
        {/* Warm spiral core glow behind the ridge */}
        <div
          style={{
            position: "absolute",
            left: 520,
            top: 120,
            width: 680,
            height: 460,
            borderRadius: 9999,
            background:
              "radial-gradient(ellipse at 54% 62%, rgba(255, 224, 190, 0.34) 0%, rgba(226, 176, 122, 0.14) 34%, rgba(74, 150, 255, 0.08) 58%, transparent 74%)",
            display: "flex"
          }}
        />

        {/* Procedural pointillist spiral, stars, ridge, and standing figure */}
        <svg
          width={1200}
          height={630}
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            left: 0,
            top: 0
          }}
        >
          {SCENE.stars.map((dot, idx) => (
            <circle
              key={`s-${idx}`}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={dot.fill}
              fillOpacity={dot.opacity}
            />
          ))}
          {SCENE.spiralDots.map((dot, idx) => (
            <circle
              key={`g-${idx}`}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={dot.fill}
              fillOpacity={dot.opacity}
            />
          ))}
          <path d={SCENE.ridgePath} fill="#08090c" fillOpacity={0.96} />
          <path
            d={SCENE.ridgePath.replace("M0,630 L", "M").replace(" L1200,630 Z", "")}
            fill="none"
            stroke="#ffe8cc"
            strokeOpacity={0.28}
            strokeWidth={1.5}
          />
          {/* Minimal silhouette on the ridge */}
          <rect
            x={SCENE.walkerX - 2}
            y={SCENE.walkerY - 22}
            width={5}
            height={22}
            rx={2}
            fill="#07080b"
          />
          <circle cx={SCENE.walkerX + 0.5} cy={SCENE.walkerY - 25} r={3} fill="#07080b" />
          <path
            d={`M${SCENE.walkerX - 1},${SCENE.walkerY - 20} L${SCENE.walkerX - 15},${SCENE.walkerY - 12} L${SCENE.walkerX - 3},${SCENE.walkerY - 10} Z`}
            fill="#14111d"
          />
        </svg>

        {/* Left legibility scrim */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 720,
            height: 630,
            background: "linear-gradient(90deg, rgba(7, 8, 10, 0.88) 0%, rgba(7, 8, 10, 0.55) 68%, transparent 100%)",
            display: "flex"
          }}
        />

        {/* Top badge */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 18px",
              borderRadius: 999,
              background: "rgba(18, 20, 26, 0.82)",
              border: "1px solid rgba(255, 255, 255, 0.12)"
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#4ade80", display: "flex" }} />
            <div style={{ color: "#d4d4d8", fontSize: 22, display: "flex" }}>
              {profile.city}
            </div>
          </div>
        </div>

        {/* Display name */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            color: "#f4f4f2",
            fontSize: 122,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: -5
          }}
        >
          <span>Subham</span>
          <span style={{ color: "#e2b07a" }}>Sarangi</span>
        </div>

        {/* Footer role & stack */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%"
          }}
        >
          <div style={{ color: "#c4c4cc", fontSize: 34, fontWeight: 500, display: "flex" }}>
            {profile.role}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#9a9ba3",
              fontSize: 22
            }}
          >
            <span>AI/ML</span>
            <span style={{ color: "#e2b07a" }}>·</span>
            <span>Computer Vision</span>
            <span style={{ color: "#e2b07a" }}>·</span>
            <span>Next.js</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
