"use client";

import { useState } from "react";

import { Card, useTween } from "./kit";

// Drag the hue and lightness sliders: the swatch recolours, its text flips to
// whichever of white or black reads better, and the WCAG contrast ratio and
// grade update live.

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]) {
  const c = [r, g, b].map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

const hex = (rgb: number[]) => "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

function grade(ratio: number) {
  if (ratio >= 7) return { label: "AAA", tone: "bg-emerald-500 text-white" };
  if (ratio >= 4.5) return { label: "AA", tone: "bg-emerald-500/15 text-emerald-700" };
  if (ratio >= 3) return { label: "AA Large", tone: "bg-amber-400/20 text-amber-700" };
  return { label: "Fail", tone: "bg-red-500/15 text-red-600" };
}

export function ContrastCard() {
  const [hue, setHue] = useState(258);
  const [light, setLight] = useState(56);
  const rgb = hslToRgb(hue, 78, light);
  const L = luminance(rgb);
  const onWhite = 1.05 / (L + 0.05);
  const onBlack = (L + 0.05) / 0.05;
  const useWhite = onWhite >= onBlack;
  const ratio = Math.max(onWhite, onBlack);
  const shown = useTween(Math.round(ratio * 100) / 100, 250);
  const g = grade(ratio);
  const color = hex(rgb);

  return (
    <Card accent="#6c37e6">
      <div
        className="relative flex h-[132px] flex-col justify-between rounded-2xl p-4 transition-colors duration-150"
        style={{ background: color, color: useWhite ? "#fff" : "#111" }}
      >
        <div className="flex items-center justify-between text-[11px] opacity-80">
          <span className="font-mono">{color}</span>
          <span>{useWhite ? "White text" : "Black text"}</span>
        </div>
        <p className="text-[40px] font-semibold leading-none tracking-tight">Aa</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-muted">Contrast</p>
          <p className="tabular text-[24px] font-semibold leading-tight">
            {shown.toFixed(2)}
            <span className="text-[14px] font-normal text-muted">:1</span>
          </p>
        </div>
        <span key={g.label} className={`anim-pop rounded-full px-2.5 py-1 text-[12px] font-semibold ${g.tone}`}>
          {g.label}
        </span>
      </div>

      <label className="mt-4 block text-[11px] text-muted">
        Hue
        <input
          type="range"
          min={0}
          max={360}
          value={hue}
          onChange={(e) => setHue(+e.target.value)}
          className="pg-range mt-1.5"
          style={{
            background:
              "linear-gradient(90deg,#f33,#f93,#ee3,#3d5,#3dd,#38f,#83f,#e3e,#f33)",
          }}
        />
      </label>
      <label className="mt-3 block text-[11px] text-muted">
        Lightness
        <input
          type="range"
          min={10}
          max={92}
          value={light}
          onChange={(e) => setLight(+e.target.value)}
          className="pg-range mt-1.5"
          style={{
            background: `linear-gradient(90deg, ${hex(hslToRgb(hue, 78, 10))}, ${hex(hslToRgb(hue, 78, 50))}, ${hex(
              hslToRgb(hue, 78, 92),
            )})`,
          }}
        />
      </label>
    </Card>
  );
}
