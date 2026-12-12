// Shared pieces for the generated social share images (opengraph-image.tsx).
// Fonts are Geist (SIL OFL, see src/assets/fonts/LICENSE-Geist.txt).
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const DESIGN = "#6d3fe6";
export const ENGINEERING = "#0a7f57";
export const INK = "#18181b";
export const MUTED = "#52525b";
export const GROUND = "#f2f2f4";

export async function ogFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [regular, semibold, mono] = await Promise.all([
    readFile(join(dir, "Geist-Regular.ttf")),
    readFile(join(dir, "Geist-SemiBold.ttf")),
    readFile(join(dir, "GeistMono-Regular.ttf")),
  ]);
  return [
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** A simple version of the site's two characters: Design (violet) and Engineering (green). */
export function OgCharacters({ scale = 1 }: { scale?: number }) {
  const s = (n: number) => n * scale;
  const eye = (size: number, square = false) => (
    <div
      style={{
        width: s(size),
        height: s(size),
        borderRadius: square ? s(10) : s(size),
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ width: s(size * 0.45), height: s(size * 0.45), borderRadius: s(size), background: INK }} />
    </div>
  );
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: s(36) }}>
      {/* Design */}
      <div
        style={{
          width: s(200),
          height: s(190),
          borderRadius: s(56),
          background: DESIGN,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: s(14),
        }}
      >
        <div style={{ display: "flex", gap: s(26) }}>
          {eye(54)}
          {eye(54)}
        </div>
        <svg width={s(44)} height={s(20)} viewBox="0 0 44 20">
          <path d="M4 4 Q22 22 40 4" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      {/* Engineering */}
      <div
        style={{
          width: s(210),
          height: s(180),
          borderRadius: s(34),
          background: ENGINEERING,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div style={{ height: s(40), background: "#075e41", display: "flex", alignItems: "center", gap: s(9), paddingLeft: s(20) }}>
          <div style={{ width: s(12), height: s(12), borderRadius: s(12), background: "#f87171" }} />
          <div style={{ width: s(12), height: s(12), borderRadius: s(12), background: "#fbbf24" }} />
          <div style={{ width: s(12), height: s(12), borderRadius: s(12), background: "#6ee7b7" }} />
        </div>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: s(24) }}>
          {eye(54, true)}
          {eye(54, true)}
        </div>
      </div>
    </div>
  );
}
