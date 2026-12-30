import { ImageResponse } from "next/og"

export const dynamic = "force-static"
export const alt = "@scmlewis — AI-Assisted Product Builder in Hong Kong"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b0e14 0%, #111824 60%, #0d1d24 100%)",
          color: "#f1f5f9",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#94a3b8",
            letterSpacing: "0.08em",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#2dd4bf",
              }}
            />
            <span style={{ color: "#f8fafc", fontWeight: 700 }}>@scmlewis</span>
          </div>
          <span>22.3°N 114.2°E · HONG KONG</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>AI-assisted</span>
            <span style={{ color: "#2dd4bf" }}>product builder.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#cbd5e1",
              maxWidth: 920,
            }}
          >
            Turning messy real-world data into fast, mobile-first Hong Kong decision tools &amp; local-first PWAs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.22)",
            paddingTop: 28,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>Sushiro HK Live · ShadeWalk HK · HK.ETA · ThermaPace · ParkingHK</span>
          <span style={{ color: "#2dd4bf", fontWeight: 600 }}>scmlewis.github.io</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  )
}
