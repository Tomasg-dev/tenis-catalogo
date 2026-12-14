import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/config";

export const alt = `${SITE_NAME} — Catálogo de tenis`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 96px",
          background: "#fdfaf5",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 150, fontWeight: 800, color: "#241b3d" }}>
            {SITE_NAME.toLowerCase()}
            <div style={{ width: 30, height: 30, borderRadius: 30, background: "#ff8f73", marginBottom: 34, marginLeft: 6 }} />
          </div>
          <div style={{ fontSize: 40, color: "#5e5574" }}>Catálogo de tenis</div>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <div style={{ width: 120, height: 300, borderRadius: 40, background: "#ffe3d6" }} />
          <div style={{ width: 120, height: 300, borderRadius: 40, background: "#ebe2fa", marginTop: 60 }} />
          <div style={{ width: 120, height: 300, borderRadius: 40, background: "#d9f0e4" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
