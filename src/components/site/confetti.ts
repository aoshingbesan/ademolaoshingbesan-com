// A small canvas confetti burst in a lane's own vocabulary: shapes and
// squiggles for Design, code glyphs for Engineering. No library. Skipped
// entirely for prefers-reduced-motion.

import type { Lane } from "@/lib/lanes";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  kind: "rect" | "dot" | "squiggle" | "glyph";
  glyph?: string;
  life: number;
};

const PALETTE: Record<Lane, string[]> = {
  design: ["#6d3fe6", "#a98bff", "#ff9ec7", "#ffc24a", "#18181b"],
  engineering: ["#0a7f57", "#3ccf91", "#b6f09c", "#18181b", "#7aa7ff"],
};
const GLYPHS = ["{", "}", "<", ">", "/", ";", "( )", "=>", "0", "1", "$", "</>"];

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let particles: Particle[] = [];
let raf = 0;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "60",
  });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
}

function resize() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function tick() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
  for (const p of particles) {
    p.vx *= 0.985;
    p.vy = p.vy * 0.985 + 0.24;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 1;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 30);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = p.color;
    if (p.kind === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else if (p.kind === "dot") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === "squiggle") {
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.bezierCurveTo(-p.size / 2, -p.size / 1.5, p.size / 2, p.size / 1.5, p.size, 0);
      ctx.stroke();
    } else {
      ctx.font = `600 ${p.size + 4}px ui-monospace, "Geist Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.glyph ?? "{", 0, 0);
    }
    ctx.restore();
  }
  if (particles.length) {
    raf = requestAnimationFrame(tick);
  } else {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    raf = 0;
  }
}

export function burst(lane: Lane, x: number, y: number, count = 64) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  ensureCanvas();
  resize();
  const colors = PALETTE[lane];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 5 + Math.random() * 8;
    const kinds: Particle["kind"][] =
      lane === "design" ? ["rect", "dot", "squiggle", "rect"] : ["glyph", "glyph", "rect", "dot"];
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      size: 6 + Math.random() * 7,
      color: colors[Math.floor(Math.random() * colors.length)],
      kind: kinds[Math.floor(Math.random() * kinds.length)],
      glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      life: 90 + Math.random() * 50,
    });
  }
  if (!raf) raf = requestAnimationFrame(tick);
}
