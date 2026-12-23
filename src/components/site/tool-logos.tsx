import fs from "node:fs";
import path from "node:path";
import {
  siClaude,
  siFigma,
  siFlutter,
  siFramer,
  siGithub,
  siHubspot,
  siJavascript,
  siN8n,
  siNextdotjs,
  siNotion,
  siPayloadcms,
  siPosthog,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZapier,
  type SimpleIcon,
} from "simple-icons";

// Tools I work with: logos only, 10 per row, name shown on hover (and read
// out by screen readers). Most logos come from simple-icons (CC0). Tools that
// aren't in that set (Clay, Granola) use a file from public/icons/<slug>.svg|png
// if one exists, else a lettered tile.

type Tool = { title: string; icon?: SimpleIcon; slug?: string; letters?: string };

const TOOLS: Tool[] = [
  // Row 1: design + front end
  { title: "Figma", icon: siFigma },
  { title: "Framer", icon: siFramer },
  { title: "React", icon: siReact },
  { title: "Next.js", icon: siNextdotjs },
  { title: "TypeScript", icon: siTypescript },
  { title: "JavaScript", icon: siJavascript },
  { title: "Tailwind CSS", icon: siTailwindcss },
  { title: "Flutter", icon: siFlutter },
  { title: "GitHub", icon: siGithub },
  { title: "Vercel", icon: siVercel },
  // Row 2: backend, data, automation, AI, workspace
  { title: "Supabase", icon: siSupabase },
  { title: "Payload", icon: siPayloadcms },
  { title: "PostHog", icon: siPosthog },
  { title: "HubSpot", icon: siHubspot },
  { title: "Zapier", icon: siZapier },
  { title: "n8n", icon: siN8n },
  { title: "Clay", slug: "clay", letters: "Cl" },
  { title: "Notion", icon: siNotion },
  { title: "Granola", slug: "granola", letters: "Gr" },
  { title: "Claude", icon: siClaude },
];

function localIcon(slug: string) {
  for (const ext of ["svg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", "icons", `${slug}.${ext}`))) return `/icons/${slug}.${ext}`;
  }
  return null;
}

function Mark({ tool }: { tool: Tool }) {
  if (tool.icon) {
    // Black brand marks follow the text colour so they show in dark mode.
    const fill = /^(000000|181717|191919)$/i.test(tool.icon.hex) ? "var(--ink)" : `#${tool.icon.hex}`;
    return (
      <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]" aria-hidden>
        <path d={tool.icon.path} fill={fill} />
      </svg>
    );
  }
  const src = tool.slug ? localIcon(tool.slug) : null;
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" className="h-[16px] w-[16px] object-contain" />;
  }
  return <span className="text-[11px] font-semibold tracking-tight text-ink">{tool.letters}</span>;
}

// Plain names, for the résumé.
export const TOOL_NAMES = TOOLS.map((t) => t.title);

export function ToolLogos() {
  return (
    <ul className="grid grid-cols-10 gap-1">
      {TOOLS.map((tool, i) => {
        const col = i % 10;
        // Keep the label inside the card at the row ends.
        const align = col === 0 ? "left-0" : col === 9 ? "right-0" : "left-1/2 -translate-x-1/2";
        return (
          <li key={tool.title} className="group relative">
            <span
              tabIndex={0}
              role="img"
              aria-label={tool.title}
              className="grid aspect-square w-full place-items-center rounded-lg bg-ground [@media(max-height:760px)_and_(min-width:961px)]:aspect-auto [@media(max-height:760px)_and_(min-width:961px)]:h-[28px] outline-offset-2 transition-transform duration-300 ease-spring group-hover-fine:-translate-y-0.5"
            >
              <Mark tool={tool} />
            </span>
            <span
              role="tooltip"
              className={`pointer-events-none absolute bottom-[calc(100%+6px)] z-20 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[11px] font-medium text-on-ink opacity-0 shadow-md transition-[opacity,transform] duration-150 group-hover:opacity-100 group-focus-within:opacity-100 ${align}`}
            >
              {tool.title}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
