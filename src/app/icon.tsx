import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#c8f03c", color: "#0b0b0c", fontSize: 44, fontWeight: 700, borderRadius: 14 }}>
        S
      </div>
    ),
    size,
  );
}
