import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "BLC Campus: higher education in Jaffna, Sri Lanka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = `data:image/png;base64,${(await readFile(path.join(process.cwd(), "public/brand/logo.png"))).toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, width: 820 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={404} height={240} alt="" />
        <div style={{ display: "flex", fontSize: 48, color: "#013b80", marginTop: 48 }}>Higher education in Jaffna</div>
        <div style={{ display: "flex", fontSize: 30, color: "#4a5870", marginTop: 12 }}>Business, IT and English teaching</div>
      </div>
      <div style={{ display: "flex", flex: 1, background: "#013b80", alignItems: "stretch", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", width: 130, background: "#b91f24" }} />
      </div>
    </div>, size);
}
