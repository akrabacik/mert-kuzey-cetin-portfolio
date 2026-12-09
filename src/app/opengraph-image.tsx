import { ImageResponse } from "next/og";

export const alt = "Mert Kuzey Çetin — Operations, AI & Digital Products";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#08090B", color: "#F2F2F2", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#858A96", letterSpacing: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 12, height: 12, background: "#537AFF", borderRadius: 12 }} />
            OPERATIONS × AI × DIGITAL PRODUCTS
          </div>
          <div style={{ display: "flex" }}>MKÇ</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, fontWeight: 700, letterSpacing: -7, lineHeight: 0.9 }}>
          <div style={{ display: "flex" }}>MERT KUZEY</div>
          <div style={{ display: "flex", color: "#858A96" }}>ÇETİN</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#858A96" }}>Building Systems. Optimizing Operations. Creating Digital Experiences.</div>
      </div>
    ),
    size,
  );
}
