import type { ReactNode } from "react";

// Building blocks for the left identity column. Each route's @aside slot
// composes these: a name block, (optionally) the characters, then one card.

export function NameBlock({
  eyebrow,
  title,
  subtitle,
  size = "lg",
  compact = false,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  // "md" for long titles (case studies often use a full sentence).
  size?: "lg" | "md";
  // Home: sits right under the nav (no floating in the middle), with a fixed
  // eyebrow line so switching tabs doesn't shift anything.
  compact?: boolean;
}) {
  if (compact) {
    return (
      <header className="anim-rise relative z-10 px-1 pt-1 text-center [--d:340ms]">
        <div className="h-5 text-[15px] font-medium leading-5 tracking-[-0.01em]">{eyebrow}</div>
        <h1 className={`mt-0.5 text-[34px] leading-[1.1] tracking-[-0.03em] text-balance font-semibold`}>
          {title}
        </h1>
        {subtitle ? <div className="mt-1.5 text-muted empty:hidden">{subtitle}</div> : null}
      </header>
    );
  }
  return (
    <header className="anim-rise relative z-10 flex min-h-[76px] flex-1 flex-col justify-center px-1 text-center [@media(max-height:760px)_and_(min-width:961px)]:min-h-[56px] [--d:340ms]">
      {eyebrow ? <div className="mb-1 text-[18px] font-semibold tracking-[-0.01em]">{eyebrow}</div> : null}
      <h1
        className={`${size === "lg" ? "text-[34px] leading-[1.1]" : "text-[24px] leading-[1.18]"} tracking-[-0.03em] text-balance font-semibold`}
      >
        {title}
      </h1>
      {subtitle ? <div className="mt-2 text-muted empty:hidden">{subtitle}</div> : null}
    </header>
  );
}

// The one card whose contents change per view. Fills the rest of the
// column and scrolls inside itself if it has to.
export function SideCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`anim-rise relative z-10 min-h-0 flex-[0_1_auto] overflow-y-auto overscroll-contain rounded-[20px] bg-surface p-5 [--d:400ms] max-[960px]:flex-none max-[960px]:overflow-visible ${className}`}
    >
      {children}
    </section>
  );
}

export function SideBody({ children }: { children: ReactNode }) {
  return <div className="flex min-h-0 flex-1 flex-col gap-4">{children}</div>;
}

// A 6px lane-coloured dot in front of roles, skills and tags.
export function LaneDot({ lane, className = "" }: { lane?: string | null; className?: string }) {
  if (lane === "both") {
    return (
      <span className={`inline-flex shrink-0 ${className}`} aria-hidden>
        <span className="h-1.5 w-1.5 rounded-full bg-design" />
        <span className="-ml-0.5 h-1.5 w-1.5 rounded-full bg-engineering" />
      </span>
    );
  }
  return (
    <span
      data-lane={lane === "design" || lane === "engineering" ? lane : undefined}
      className={`h-1.5 w-1.5 shrink-0 rounded-full bg-mode ${className}`}
      aria-hidden
    />
  );
}

export function CardHeading({ children }: { children: ReactNode }) {
  return <h2 className="label mb-3 text-faint">{children}</h2>;
}
