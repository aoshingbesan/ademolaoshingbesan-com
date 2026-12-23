import { ImageResponse } from "next/og";

import { DESIGN, ENGINEERING, GROUND, INK, MUTED, OG_SIZE, ogFonts } from "@/lib/og";
import { getProjectBySlug, projectLane } from "@/lib/payload-queries";

// A case study's share image: its title on a card framed in the project's brand colour.
export const alt = "Case study by Ademola Oshingbesan";
export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 3600;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug).catch(() => null);
  const title = (project?.title ?? "Case study").replace(" — [TODO]", "");
  const lane = project ? projectLane(project) : "design";
  const laneColour = lane === "engineering" ? ENGINEERING : DESIGN;
  const frame = /^#[0-9a-f]{6}$/i.test(project?.brandColor ?? "") ? project!.brandColor! : laneColour;
  const meta = [project?.client, project?.year].filter(Boolean).join(" · ");
  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 64 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: frame, padding: 40, fontFamily: "Geist" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#fff",
            borderRadius: 36,
            padding: "60px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Geist Mono", fontSize: 22, letterSpacing: 3 }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, background: laneColour }} />
            <span style={{ color: laneColour }}>{lane === "engineering" ? "ENGINEERING" : "DESIGN"}</span>
            <span style={{ color: "#a1a1aa" }}>· CASE STUDY</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: titleSize, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.05, color: INK }}>{title}</div>
            {meta ? <div style={{ display: "flex", fontSize: 30, color: MUTED }}>{meta}</div> : null}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `2px solid ${GROUND}`, paddingTop: 26 }}>
            <span style={{ fontSize: 28, fontWeight: 600, color: INK }}>Ademola Oshingbesan</span>
            <span style={{ fontFamily: "Geist Mono", fontSize: 22, color: MUTED }}>ademolaoshingbesan.com</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
