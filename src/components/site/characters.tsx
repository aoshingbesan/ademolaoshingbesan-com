"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { burst } from "@/components/site/confetti";
import { LANE_LABEL, laneHref, parseLane, type Lane, type LaneFilter } from "@/lib/lanes";

// The site's signature toy: two original characters, one per lane. On Home
// they are the lane filter: click one to open it and show only that side's
// work. Everywhere else they just watch the cursor and blink.
// See REFERENCE_ANALYSIS.md §5.2 (mechanic) and §11 (why it's ours).

type CharState = "closed" | "open" | "away";

// Played once per page load. Later mounts (route changes) skip the entrance.
let introPlayed = false;

// Two tools per character, one each side at body height: enough to read as
// "opened" without crowding the name above.
const DESIGN_TOOLS = [
  { key: "pen", tx: -124, ty: -14, r: -12, el: <PenNib /> },
  { key: "swatch", tx: 126, ty: -14, r: 8, el: <Swatches /> },
];

const ENGINEERING_TOOLS = [
  { key: "braces", tx: -124, ty: -14, r: -8, el: <span className="char-chip">{"{ }"}</span> },
  { key: "tag", tx: 124, ty: -14, r: 8, el: <span className="char-chip">{"</>"}</span> },
];

// Home: the characters are the lane filter, driven by ?lane=.
export function HomeCharacters() {
  const active = parseLane(useSearchParams().get("lane"));
  return <Characters mode="home" active={active} />;
}

export function Characters({
  mode,
  only,
  active = "all",
}: {
  // home: the characters are the lane filter. watch: eyes follow, click to open.
  mode: "home" | "watch";
  only?: Lane;
  active?: LaneFilter;
}) {
  const router = useRouter();
  const [localOpen, setLocalOpen] = useState<Lane | null>(null);
  const [intro] = useState(() => !introPlayed);
  const rootRef = useRef<HTMLDivElement>(null);
  const prevActive = useRef(active);

  // Mark the entrance as played once it has had time to run, so a quick
  // remount during hydration still gets it but later route changes don't.
  useEffect(() => {
    const t = window.setTimeout(() => (introPlayed = true), 1600);
    return () => clearTimeout(t);
  }, []);

  // Confetti when a lane is opened from anywhere (character, nav tab, bio link).
  useEffect(() => {
    if (mode !== "home") return;
    if (active !== "all" && prevActive.current !== active) {
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-char="${active}"] .char-body`);
      if (el) {
        const r = el.getBoundingClientRect();
        burst(active, r.left + r.width / 2, r.top + r.height / 3);
      }
    }
    prevActive.current = active;
  }, [active, mode]);

  usePupilsFollowCursor(rootRef);

  const lanes: Lane[] = only ? [only] : ["design", "engineering"];

  function stateFor(lane: Lane): CharState {
    if (mode === "home") {
      if (active === "all") return "closed";
      return active === lane ? "open" : "away";
    }
    if (!localOpen) return "closed";
    return localOpen === lane ? "open" : "away";
  }

  function handleClick(lane: Lane, el: HTMLElement) {
    if (mode === "home") {
      router.push(laneHref(active === lane ? "all" : lane), { scroll: false });
      return;
    }
    const opening = localOpen !== lane;
    setLocalOpen(opening ? lane : null);
    if (opening) {
      const r = el.getBoundingClientRect();
      burst(lane, r.left + r.width / 2, r.top + r.height / 3, 40);
    }
  }

  return (
    <div
      ref={rootRef}
      className="chars"
      data-intro={intro ? "true" : "false"}
      data-active={mode === "home" ? (active === "all" ? undefined : active) : (localOpen ?? undefined)}
      data-count={lanes.length}
    >
      {lanes.map((lane, i) => {
        const state = stateFor(lane);
        const label =
          mode === "home"
            ? state === "open"
              ? `Showing ${LANE_LABEL[lane]} work. Show all work`
              : `Show ${LANE_LABEL[lane]} work`
            : `The ${LANE_LABEL[lane]} character`;
        return (
          <button
            key={lane}
            type="button"
            data-char={lane}
            data-lane={lane}
            data-state={state}
            aria-pressed={mode === "home" ? state === "open" : undefined}
            aria-label={label}
            className="char"
            style={{ "--intro-d": `${950 + i * 200}ms` } as React.CSSProperties}
            onClick={(e) => handleClick(lane, e.currentTarget)}
          >
            <span className="char-tools" aria-hidden>
              {(lane === "design" ? DESIGN_TOOLS : ENGINEERING_TOOLS).map((t, ti) => (
                <span
                  key={t.key}
                  className="char-tool"
                  style={
                    {
                      "--tx": `${t.tx}px`,
                      "--ty": `${t.ty}px`,
                      "--r": `${t.r}deg`,
                      "--td": `${ti * 70}ms`,
                    } as React.CSSProperties
                  }
                >
                  {t.el}
                </span>
              ))}
            </span>
            {lane === "design" ? <DesignBody /> : <EngineeringBody />}
          </button>
        );
      })}
    </div>
  );
}

// One rAF loop for every pupil on the page: each eye eases toward the
// cursor (lerp 0.14 per frame) and is capped at a small reach.
function usePupilsFollowCursor(rootRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    const current = new Map<Element, { x: number; y: number }>();
    let raf = 0;

    function onMove(e: PointerEvent) {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function loop() {
      raf = 0;
      let moving = false;
      root!.querySelectorAll<SVGGElement>(".char-pupils").forEach((g) => {
        const svg = g.ownerSVGElement;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.52;
        const dx = mx - cx;
        const dy = my - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / 260) * 4.2;
        const tx = (dx / dist) * reach;
        const ty = (dy / dist) * reach * 0.8;
        const c = current.get(g) ?? { x: 0, y: 0 };
        c.x += (tx - c.x) * 0.14;
        c.y += (ty - c.y) * 0.14;
        current.set(g, c);
        g.setAttribute("transform", `translate(${c.x.toFixed(2)} ${c.y.toFixed(2)})`);
        if (Math.abs(tx - c.x) > 0.05 || Math.abs(ty - c.y) > 0.05) moving = true;
      });
      if (moving) raf = requestAnimationFrame(loop);
    }

    // Random blinks, every 2.4–6 s per character.
    const timers: number[] = [];
    root.querySelectorAll<HTMLElement>(".char").forEach((el) => {
      const schedule = () => {
        const id = window.setTimeout(() => {
          el.dataset.blink = "true";
          window.setTimeout(() => delete el.dataset.blink, 240);
          schedule();
        }, 2400 + Math.random() * 3600);
        timers.push(id);
      };
      schedule();
    });

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      timers.forEach((t) => clearTimeout(t));
    };
  }, [rootRef]);
}

/* ------------------------------------------------------------------ */
/* Character art — original, drawn in SVG so it stays crisp, themable  */
/* through CSS variables and animatable part by part. Swap these two    */
/* components for commissioned artwork later; the rig (eyes, blink,     */
/* tools, states) stays the same as long as the .char-pupils and        */
/* .char-lid groups are kept.                                           */
/* ------------------------------------------------------------------ */

function Eyes({ y, lx, rx, shape }: { y: number; lx: number; rx: number; shape: "round" | "square" }) {
  return (
    <g>
      {[lx, rx].map((x) =>
        shape === "round" ? (
          <ellipse key={x} cx={x} cy={y} rx="10.5" ry="12" fill="#fff" />
        ) : (
          <rect key={x} x={x - 10} y={y - 11} width="20" height="22" rx="6" fill="#fff" />
        ),
      )}
      <g className="char-pupils">
        {[lx, rx].map((x) => (
          <circle key={x} cx={x} cy={y + 1} r="5.2" fill="#18181b" />
        ))}
        {[lx, rx].map((x) => (
          <circle key={`s${x}`} cx={x + 1.8} cy={y - 1.2} r="1.5" fill="#fff" />
        ))}
      </g>
      <g className="char-lid">
        {[lx, rx].map((x) => (
          <rect key={x} x={x - 12} y={y - 13} width="24" height="26" rx="8" fill="var(--lid)" />
        ))}
      </g>
    </g>
  );
}

// Small head-only versions of the characters, used as the nav tab icons.
// Cropped to the top of each body (antenna + eyes), with static eyes.
export function MiniHead({ lane, className = "" }: { lane: Lane; className?: string }) {
  // Crop from the antenna to just under the eyes, like a head peeking up.
  const props = { className: `char-mini ${className}`, viewBox: lane === "design" ? "10 22 100 60" : "8 28 104 60" };
  return lane === "design" ? <DesignBody {...props} /> : <EngineeringBody {...props} />;
}

type BodyProps = { className?: string; viewBox?: string };

function DesignBody({ className = "char-body", viewBox = "0 0 120 124" }: BodyProps) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden style={{ "--lid": "#5a2fd1" } as React.CSSProperties}>
      {/* Bézier-handle antenna */}
      <g className="char-antenna">
        <path d="M60 22 C 60 12, 72 6, 82 6" fill="none" stroke="var(--art-line)" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="70" y1="12" x2="94" y2="0" stroke="var(--art-line)" strokeWidth="1.4" opacity=".5" />
        <circle cx="94" cy="0.5" r="2.6" fill="var(--art-line)" opacity=".6" />
        <rect x="78" y="2" width="8" height="8" rx="1.5" fill="var(--surface)" stroke="var(--art-line)" strokeWidth="2" />
      </g>
      <rect x="10" y="22" width="100" height="100" rx="30" fill="var(--design)" />
      <path d="M22 44 C 26 32, 38 28, 50 28" stroke="#fff" strokeOpacity=".28" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Selection box: appears when open */}
      <g className="char-select">
        <rect x="4" y="16" width="112" height="112" rx="4" fill="none" stroke="var(--design)" strokeWidth="1.5" strokeDasharray="4 4" />
        {[
          [4, 16],
          [116, 16],
          [4, 128],
          [116, 128],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#fff" stroke="var(--design)" strokeWidth="1.5" />
        ))}
      </g>
      <Eyes y={68} lx={44} rx={76} shape="round" />
      <circle cx="30" cy="86" r="6" fill="#ff9ec7" opacity=".45" />
      <circle cx="90" cy="86" r="6" fill="#ff9ec7" opacity=".45" />
      <path className="char-mouth-closed" d="M53 90 Q60 96 67 90" stroke="#18181b" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path className="char-mouth-open" d="M51 88 Q60 88 69 88 Q67 100 60 100 Q53 100 51 88Z" fill="#18181b" />
    </svg>
  );
}

function EngineeringBody({ className = "char-body", viewBox = "0 0 120 124" }: BodyProps) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden style={{ "--lid": "#076545" } as React.CSSProperties}>
      {/* Status LED antenna */}
      <g className="char-antenna">
        <path d="M88 30 L 96 10" stroke="var(--art-line)" strokeWidth="2.4" strokeLinecap="round" />
        <circle className="char-led" cx="97" cy="8" r="4.5" fill="var(--art-line)" />
      </g>
      <rect x="8" y="28" width="104" height="94" rx="22" fill="var(--engineering)" />
      {/* Window chrome */}
      <path d="M8 50 V 50 C 8 38 18 28 30 28 H 90 C 102 28 112 38 112 50 Z" fill="#076545" />
      <circle cx="24" cy="40" r="3.4" fill="#ff8f7a" />
      <circle cx="35" cy="40" r="3.4" fill="#ffd166" />
      <circle cx="46" cy="40" r="3.4" fill="#7ce0b0" />
      <Eyes y={74} lx={42} rx={78} shape="square" />
      <text x="26" y="104" fontSize="11" fontFamily="ui-monospace, monospace" fontWeight="700" fill="#18181b" opacity=".55">
        {">"}
      </text>
      <rect className="char-caret" x="54" y="98" width="12" height="3.4" rx="1.2" fill="#18181b" />
      <path className="char-mouth-open" d="M50 94 H70 Q70 104 60 104 Q50 104 50 94Z" fill="#18181b" />
    </svg>
  );
}

function PenNib() {
  return (
    <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden>
      <path d="M16 3 L26 15 L20 28 H12 L6 15 Z" fill="#fff" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 12 V20" stroke="#18181b" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="11" r="2.4" fill="var(--design)" />
    </svg>
  );
}

function Swatches() {
  return (
    <svg viewBox="0 0 40 28" className="h-8 w-11" aria-hidden>
      <circle cx="12" cy="14" r="9" fill="#ffc24a" stroke="#18181b" strokeWidth="2" />
      <circle cx="20" cy="14" r="9" fill="#ff9ec7" stroke="#18181b" strokeWidth="2" />
      <circle cx="28" cy="14" r="9" fill="var(--design)" stroke="#18181b" strokeWidth="2" />
    </svg>
  );
}
