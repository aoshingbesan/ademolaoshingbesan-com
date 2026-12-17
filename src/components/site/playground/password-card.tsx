"use client";

import { useState } from "react";

import { Card, Check, useTimers } from "./kit";

// Type a password: each rule ticks as it's met and the four-part meter fills
// and changes colour. "Suggest one" types a strong password in for you.

const RULES = [
  { label: "8 or more characters", test: (p: string) => p.length >= 8 },
  { label: "An uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "A number", test: (p: string) => /\d/.test(p) },
  { label: "A symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];
const LEVELS = [
  { label: "Too weak", bar: "bg-red-500", text: "text-red-600" },
  { label: "Weak", bar: "bg-orange-500", text: "text-orange-600" },
  { label: "Fair", bar: "bg-amber-400", text: "text-amber-600" },
  { label: "Good", bar: "bg-lime-500", text: "text-lime-700" },
  { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-700" },
];
const SUGGESTION = "Kola-Nut-42-Rain!";

export function PasswordCard() {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const timers = useTimers();

  const met = RULES.map((r) => r.test(pw));
  const score = met.filter(Boolean).length;
  const level = pw ? LEVELS[score] : null;

  function suggest() {
    timers.clear();
    setPw("");
    setShow(true);
    SUGGESTION.split("").forEach((_, i) => timers.after(45 * (i + 1), () => setPw(SUGGESTION.slice(0, i + 1))));
  }

  return (
    <Card accent="#4f46e5">
      <p className="text-[15px] font-semibold">Create a password</p>
      <p className="mt-0.5 text-[12px] text-muted">For your new workspace account</p>

      <div className="mt-4 flex h-11 items-center gap-2 rounded-xl bg-ground px-3 ring-(--accent)/40 focus-within:ring-2">
        <input
          type={show ? "text" : "password"}
          value={pw}
          onChange={(e) => {
            timers.clear();
            setPw(e.target.value);
          }}
          placeholder="Password"
          aria-label="Password"
          autoComplete="new-password"
          className="min-w-0 flex-1 bg-transparent font-mono text-[14px] outline-none placeholder:font-sans placeholder:text-faint"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className="grid size-7 place-items-center rounded-lg text-muted hover:text-ink"
        >
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
            <path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5z" />
            <circle cx="10" cy="10" r="2.2" />
            <path
              d="M4 16 16 4"
              className="transition-[stroke-dashoffset] duration-300"
              strokeDasharray="17"
              strokeDashoffset={show ? 17 : 0}
            />
          </svg>
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 overflow-hidden rounded-full bg-line">
            <span
              className={`block h-full rounded-full transition-[width,background-color] duration-500 ease-glide ${level?.bar ?? ""}`}
              style={{ width: pw && i < Math.max(score, 1) ? "100%" : "0%", transitionDelay: `${i * 60}ms` }}
            />
          </span>
        ))}
      </div>
      <p className={`mt-1.5 h-4 text-[11px] font-semibold ${level?.text ?? "text-faint"}`} aria-live="polite">
        {level ? level.label : "Strength"}
      </p>

      <ul className="mt-3 space-y-2">
        {RULES.map((r, i) => (
          <li key={r.label} className={`flex items-center gap-2 text-[12px] transition-colors ${met[i] ? "text-ink" : "text-muted"}`}>
            <span
              className={`grid size-4 place-items-center rounded-full transition-[background-color,transform] duration-300 ease-spring ${
                met[i] ? "scale-100 bg-emerald-500 text-white" : "scale-90 bg-line"
              }`}
            >
              {met[i] ? <Check className="size-2.5" /> : null}
            </span>
            {r.label}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={suggest}
        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-(--accent) text-[13px] font-semibold text-white transition-[filter] hover-fine:brightness-110"
      >
        <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M10 3v3M10 14v3M3 10h3M14 10h3M5 5l2 2M13 13l2 2M15 5l-2 2M7 13l-2 2" />
        </svg>
        Suggest a strong one
      </button>
    </Card>
  );
}
