import { ImageResponse } from "next/og";
import { personal } from "@/data/content";

export const runtime = "edge";
export const alt = `${personal.name} — ${personal.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0B0D",
          color: "#F7F7F8",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#FF4F9A",
            marginBottom: 28,
          }}
        >
          {personal.initials}
        </div>
        <div style={{ fontSize: 72, fontWeight: 500, marginBottom: 20, display: "flex" }}>
          {personal.name}
        </div>
        <div
          style={{
            fontSize: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#FF4F9A",
            display: "flex",
          }}
        >
          {personal.role}
        </div>
      </div>
    ),
    { ...size }
  );
}
