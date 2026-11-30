import { ImageResponse } from "next/og";

export const alt = "Rezi Karanadze — Senior Full-Stack Software Engineer";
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
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 20% 20%, #1d1545 0%, #090b18 48%, #05050A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 16,
                border: "3px solid #8B5CF6",
                background: "#0B0D18",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 36,
                fontWeight: 800,
                color: "#E9D5FF",
              }}
            >
              R
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.18em" }}>
                REZI.DEV
              </span>
              <span style={{ fontSize: 14, color: "#94A3B8", letterSpacing: "0.14em" }}>
                TBILISI, GEORGIA · GLOBAL
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(16, 185, 129, 0.45)",
              background: "rgba(16, 185, 129, 0.12)",
              fontSize: 16,
              color: "#6EE7B7",
              fontWeight: 600,
            }}
          >
            7+ YEARS · FULL-STACK &amp; FORWARD DEPLOYED
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Rezi Karanadze</span>
            <span
              style={{
                background: "linear-gradient(90deg, #C4B5FD 0%, #67E8F9 50%, #6EE7B7 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              TypeScript · Rust · High-Scale Web
            </span>
          </div>
          <div style={{ fontSize: 24, color: "#CBD5E1", maxWidth: 880 }}>
            Architecting resilient backend &amp; frontend platforms across every modern
            web framework.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 16,
            letterSpacing: "0.18em",
            color: "#94A3B8",
            fontWeight: 700,
          }}
        >
          <span>HEADSPACE</span>
          <span style={{ color: "#475569" }}>•</span>
          <span>PHILIPS</span>
          <span style={{ color: "#475569" }}>•</span>
          <span>TORY BURCH</span>
          <span style={{ color: "#475569" }}>•</span>
          <span>MYFREECARVALUE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
