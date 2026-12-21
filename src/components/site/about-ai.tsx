// About page, "Working with AI": a statement and four ways I use it, in a
// 2×2 grid with hairline dividers. Each has a small line drawing whose
// highlighted part moves when you hover the cell (globals.css, .ai-*).

const WAYS = [
  {
    title: "Research",
    text: "I use it to get up to speed on an unfamiliar field fast, like shipping rules or medication schedules, then check what it says against real sources and real people.",
    Icon: ResearchIcon,
  },
  {
    title: "Exploration",
    text: "I ask for several directions on the same problem, put them side by side and keep the one that holds up, not the first one that looks finished.",
    Icon: ExploreIcon,
  },
  {
    title: "Building",
    text: "I write the brief, the limits and the edge cases first, then pair with it to turn the idea into working code that I understand and can maintain.",
    Icon: BuildIcon,
  },
  {
    title: "Review",
    text: "I treat what it produces like a teammate’s pull request: read it, test it, and hold it up against the problem we set out to solve.",
    Icon: ReviewIcon,
  },
];

export function WorkingWithAi() {
  return (
    <div className="@container">
      <p className="label mb-2 text-faint">Process</p>
      <h2 id="ai-heading" className="mb-3 text-[20px] font-medium tracking-[-0.01em]">
        Working with AI
      </h2>
      <p className="max-w-[38rem] leading-6">
        AI makes trying things almost free. Deciding what’s worth trying, and knowing when it’s actually right, is
        still the job.
      </p>

      <div className="mt-6 grid gap-3 @min-[34rem]:grid-cols-2">
        {WAYS.map(({ title, text, Icon }) => (
          <div key={title} data-reveal="pop" className="ai-cell group flex gap-4 rounded-2xl bg-ground p-5">
            <div className="grid h-[64px] w-[84px] shrink-0 place-items-center rounded-xl bg-surface">
              <Icon />
            </div>
            <div className="min-w-0">
              <p className="text-[16px] font-medium leading-snug">{title}</p>
              <p className="mt-1.5 leading-5 text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Drawings: ink lines, the moving part in the Design purple ---------- */

const ink = { fill: "var(--surface)", stroke: "var(--ink)", strokeWidth: 1.3, strokeLinejoin: "round" as const };
const hi = { fill: "var(--design-soft)", stroke: "var(--design)", strokeWidth: 1.4, strokeLinejoin: "round" as const };

/** An isometric slab: top face centred on (x, y), w wide, t thick. */
function Slab({ x, y, w, t, style }: { x: number; y: number; w: number; t: number; style: typeof ink }) {
  const h = w / 2;
  return (
    <g {...style}>
      <path d={`M${x - w} ${y} L${x} ${y + h} L${x} ${y + h + t} L${x - w} ${y + t} Z`} />
      <path d={`M${x} ${y + h} L${x + w} ${y} L${x + w} ${y + t} L${x} ${y + h + t} Z`} />
      <path d={`M${x} ${y - h} L${x + w} ${y} L${x} ${y + h} L${x - w} ${y} Z`} />
    </g>
  );
}

function ResearchIcon() {
  return (
    <svg viewBox="0 0 80 56" className="h-[46px] w-[66px] overflow-visible" aria-hidden>
      <Slab x={34} y={38} w={22} t={3} style={ink} />
      <Slab x={34} y={30} w={22} t={3} style={ink} />
      <Slab x={34} y={22} w={22} t={3} style={ink} />
      <g className="ai-lens" {...hi}>
        <circle cx="52" cy="14" r="9" />
        <path d="M58.4 20.4 64 26" strokeWidth={2.4} strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

function ExploreIcon() {
  const ends = [12, 28, 44];
  return (
    <svg viewBox="0 0 80 56" className="h-[46px] w-[66px] overflow-visible" aria-hidden>
      {ends.map((y, i) => (
        <path
          key={y}
          d={`M14 28 C 32 28, 36 ${y}, 54 ${y}`}
          fill="none"
          stroke={i === 2 ? "var(--design)" : "var(--ink)"}
          strokeWidth={i === 2 ? 1.6 : 1.2}
          className={i === 2 ? "ai-path" : ""}
          pathLength={1}
        />
      ))}
      <circle cx="14" cy="28" r="3.2" fill="var(--ink)" />
      {ends.map((y, i) => (
        <g key={`n${y}`} className={i === 2 ? "ai-pick" : ""} style={{ transformOrigin: `62px ${y}px` }}>
          <rect x="55" y={y - 6} width="14" height="12" rx="3.5" {...(i === 2 ? hi : ink)} />
        </g>
      ))}
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg viewBox="0 0 80 56" className="h-[46px] w-[66px] overflow-visible" aria-hidden>
      <Slab x={40} y={38} w={16} t={7} style={ink} />
      <Slab x={40} y={27} w={16} t={7} style={ink} />
      <g className="ai-drop">
        <Slab x={40} y={16} w={16} t={7} style={hi} />
      </g>
    </svg>
  );
}

function ReviewIcon() {
  return (
    <svg viewBox="0 0 80 56" className="h-[46px] w-[66px] overflow-visible" aria-hidden>
      <rect x="18" y="8" width="34" height="40" rx="5" {...ink} />
      <path d="M25 18h20M25 25h20M25 32h12" stroke="var(--ink)" strokeWidth={1.3} strokeLinecap="round" opacity={0.55} />
      <g className="ai-badge" style={{ transformOrigin: "54px 38px" }}>
        <circle cx="54" cy="38" r="10" {...hi} />
        <path d="m49.5 38.2 3 3 6-6.4" fill="none" stroke="var(--design)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="ai-tick" pathLength={1} />
      </g>
    </svg>
  );
}
