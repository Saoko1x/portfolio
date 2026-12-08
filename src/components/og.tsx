import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** Shared 1200x630 social card: big title, subtitle, accent bar. */
export function og(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0c", color: "#ededea", padding: 80 }}>
        <div style={{ fontSize: 32, display: "flex" }}>
          saoko<span style={{ color: "#c8f03c" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 36, color: "#96968f", marginTop: 28, maxWidth: 900 }}>{subtitle}</div>
        </div>
        <div style={{ height: 12, width: 160, background: "#c8f03c", borderRadius: 6 }} />
      </div>
    ),
    OG_SIZE,
  );
}
