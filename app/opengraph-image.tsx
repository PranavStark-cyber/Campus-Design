import { ImageResponse } from "next/og";

export const alt = "Nova 782 Campus";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, width: 820 }}>
        <div style={{ display: "flex", fontSize: 72, color: "#013b80", fontWeight: 900 }}>NOVA 782</div>
        <div style={{ display: "flex", fontSize: 38, color: "#013b80", marginTop: 12 }}>CAMPUS</div>
        <div style={{ display: "flex", fontSize: 30, color: "#4a5870", marginTop: 48 }}>Business, IT and English teaching</div>
      </div>
      <div style={{ display: "flex", flex: 1, background: "#013b80", alignItems: "stretch", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", width: 130, background: "#b91f24" }} />
      </div>
    </div>, size);
}
