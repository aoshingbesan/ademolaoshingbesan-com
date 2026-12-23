import { ImageResponse } from "next/og";

import { DESIGN, ENGINEERING, GROUND, INK, MUTED, OG_SIZE, OgCharacters, ogFonts } from "@/lib/og";

// The site's share image (Home, About, Playground, Résumé). Case studies have their own.
export const alt = "Ademola Oshingbesan, Product Designer & Design Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: GROUND, padding: 40, fontFamily: "Geist" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            background: "#fff",
            borderRadius: 36,
            padding: "64px 72px",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, letterSpacing: 3, color: MUTED }}>
                <span style={{ color: DESIGN }}>DESIGN</span>
                <span style={{ margin: "0 14px", color: "#d4d4d8" }}>|</span>
                <span style={{ color: ENGINEERING }}>ENGINEERING</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1, color: INK }}>
                <span>Ademola</span>
                <span>Oshingbesan</span>
              </div>
              <div style={{ display: "flex", marginTop: 28, fontSize: 32, fontWeight: 600 }}>
                <span style={{ color: DESIGN }}>Product Designer</span>
                <span style={{ color: "#a1a1aa", margin: "0 12px" }}>&amp;</span>
                <span style={{ color: ENGINEERING }}>Design Engineer</span>
              </div>
            </div>
            <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: MUTED }}>ademolaoshingbesan.com</div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <OgCharacters scale={0.72} />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
