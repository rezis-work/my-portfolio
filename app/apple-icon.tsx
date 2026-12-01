import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #102920 0%, #07130F 60%, #040807 100%)",
          borderRadius: 42,
          border: "5px solid #10B981",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #FFFFFF 0%, #A7F3D0 45%, #2DD4BF 100%)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          R
        </div>
        <div
          style={{
            position: "absolute",
            top: 26,
            right: 28,
            width: 16,
            height: 16,
            borderRadius: "9999px",
            background: "#A3E635",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
