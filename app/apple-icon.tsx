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
          background: "linear-gradient(135deg, #161933 0%, #080914 60%, #05060D 100%)",
          borderRadius: 42,
          border: "5px solid #8B5CF6",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #FFFFFF 0%, #C4B5FD 45%, #06B6D4 100%)",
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
            background: "#10B981",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
