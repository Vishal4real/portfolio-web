import { ImageResponse } from "next/og";

export const alt =
  "Vishal Vishwakarma | Frontend Engineer, React, TypeScript, Architecture & Performance";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#05070b",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(59, 130, 246, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.14), transparent 40%)",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            color: "#60a5fa",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 600,
          }}
        >
          <span>Frontend Engineer • Pune, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Vishal Vishwakarma
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#d4d4d8",
              lineHeight: 1.35,
              maxWidth: "980px",
            }}
          >
            React, TypeScript, JavaScript | Production Applications,
            Architecture and Performance
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#a1a1aa",
          }}
        >
          <span>Xiganto • Kshetram • easy-rate-limiter</span>
          <span style={{ color: "#93c5fd" }}>vishal4real.netlify.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
