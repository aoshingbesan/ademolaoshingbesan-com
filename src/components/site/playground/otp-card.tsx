"use client";

import { useRef, useState } from "react";

import { Card, Check, useTimers } from "./kit";

// Type the six-digit code (or let "Use code" type it): a wrong code shakes
// and clears, the right one turns each box green in a wave and the lock opens.

const CODE = "260514";

type State = "typing" | "checking" | "wrong" | "ok";

export function OtpCard() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<State>("typing");
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const timers = useTimers();

  function update(next: string) {
    if (state === "checking" || state === "ok") return;
    const digits = next.replace(/\D/g, "").slice(0, 6);
    setValue(digits);
    setState("typing");
    if (digits.length === 6) {
      setState("checking");
      timers.after(700, () => {
        if (digits === CODE) {
          setState("ok");
        } else {
          setState("wrong");
          timers.after(650, () => {
            setValue("");
            setState("typing");
          });
        }
      });
    }
  }

  function autofill() {
    timers.clear();
    setValue("");
    setState("typing");
    CODE.split("").forEach((_, i) => timers.after(90 * (i + 1), () => update(CODE.slice(0, i + 1))));
  }

  function reset() {
    timers.clear();
    setValue("");
    setState("typing");
    input.current?.focus();
  }

  const ok = state === "ok";

  return (
    <Card accent="#2563eb">
      <div className="flex items-start justify-between">
        <span
          className={`grid size-10 place-items-center rounded-2xl transition-colors duration-500 ${
            ok ? "bg-emerald-500 text-white" : "bg-(--accent)/10 text-(--accent)"
          }`}
          aria-hidden
        >
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <rect x="4" y="9" width="12" height="8.5" rx="2" />
            <path
              d="M7 9V6.5a3 3 0 0 1 6 0V9"
              className="transition-transform duration-500 ease-spring"
              style={{ transform: ok ? "translate(3px,-3px)" : "none" }}
            />
          </svg>
        </span>
        <button
          type="button"
          onClick={ok ? reset : autofill}
          className="rounded-full bg-ground px-2.5 py-1 text-[11px] font-medium text-muted transition-colors hover:text-ink"
        >
          {ok ? "Start over" : `Use code ${CODE.slice(0, 3)} ${CODE.slice(3)}`}
        </button>
      </div>

      <p className="mt-4 text-[17px] font-semibold leading-tight">{ok ? "You’re in" : "Check your phone"}</p>
      <p className="mt-1 text-[12px] text-muted">
        {ok ? "Signed in on this device." : "Enter the code we sent to +234 ••• ••• 4821"}
      </p>

      <div
        className={`relative mt-5 grid grid-cols-6 gap-1.5 ${state === "wrong" ? "pg-shake" : ""}`}
        onClick={() => input.current?.focus()}
      >
        <input
          ref={input}
          value={value}
          onChange={(e) => update(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label="Six-digit code"
          maxLength={6}
          className="absolute inset-0 z-10 cursor-text opacity-0"
        />
        {Array.from({ length: 6 }, (_, i) => {
          const ch = value[i];
          const caret = focused && state === "typing" && i === value.length;
          return (
            <span
              key={i}
              className={`relative grid h-12 place-items-center rounded-xl text-[20px] font-semibold tabular transition-[background-color,color,transform,box-shadow] duration-300 ${
                ok
                  ? "bg-emerald-500 text-white"
                  : state === "wrong"
                    ? "bg-red-500/10 text-red-600 ring-1 ring-red-500/50"
                    : caret
                      ? "bg-(--accent)/8 ring-2 ring-(--accent)"
                      : "bg-ground"
              } ${ok ? "scale-100" : ch ? "scale-100" : "scale-95"}`}
              style={{ transitionDelay: ok ? `${i * 60}ms` : "0ms" }}
            >
              {ok ? <Check className="size-4" /> : ch}
              {caret ? <span className="absolute h-5 w-px animate-[caret_1s_steps(1)_infinite] bg-(--accent)" /> : null}
            </span>
          );
        })}
      </div>

      <p className="mt-3 flex h-4 items-center gap-1.5 text-[11px] text-muted" aria-live="polite">
        {state === "checking" ? (
          <>
            <span className="size-3 animate-spin rounded-full border-[1.5px] border-line border-t-ink" /> Checking…
          </>
        ) : state === "wrong" ? (
          <span className="text-red-600">That code didn’t match. Try again.</span>
        ) : ok ? (
          "Verified just now"
        ) : (
          "Didn’t get it? Resend in 0:24"
        )}
      </p>
    </Card>
  );
}
