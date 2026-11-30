import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: { size: string } }
) {
  const numeric = params.size === "512" ? 512 : 192;
  const radius = Math.round(numeric * 0.24);
  const border = Math.max(4, Math.round(numeric * 0.032));
  const fontSize = Math.round(numeric * 0.58);
  const dot = Math.round(numeric * 0.09);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #161933 0%, #080914 60%, #05060D 100%)",
          borderRadius: radius,
          border: `${border}px solid #8B5CF6`,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 45%, #06B6D4 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          R
        </div>
        <div
          style={{
            position: "absolute",
            top: Math.round(numeric * 0.14),
            right: Math.round(numeric * 0.15),
            width: dot,
            height: dot,
            borderRadius: "9999px",
            background: "#10B981",
          }}
        />
      </div>
    ),
    { width: numeric, height: numeric }
  );
}
