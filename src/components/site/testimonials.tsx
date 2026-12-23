"use client";

// A row of quote cards gliding slowly across a soft strip. It pauses while
// hovered or focused; with prefers-reduced-motion it doesn't move and the
// row scrolls sideways instead. Each person gets an initials tile (Payload
// has no photo field for testimonials).

export type Testimonial = { quote: string; name: string; role?: string | null };

const TILES = [
  "from-violet-400 to-fuchsia-300",
  "from-emerald-400 to-teal-300",
  "from-amber-300 to-orange-400",
  "from-sky-400 to-indigo-400",
  "from-rose-400 to-pink-300",
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function Card({ t, i, hidden }: { t: Testimonial; i: number; hidden?: boolean }) {
  // "Founder @ Break Into Tech" reads as "FOUNDER — BREAK INTO TECH".
  const role = t.role?.replace(/\s*@\s*/, " — ");
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl bg-surface p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:w-[320px]"
    >
      <div>
        <span aria-hidden className="block font-serif text-[44px] font-bold leading-[0.6] text-faint">
          &ldquo;
        </span>
        <blockquote className="mt-4 text-[17px] font-medium leading-[1.4] tracking-[-0.01em]">{t.quote}</blockquote>
      </div>
      <figcaption className="mt-8 flex items-center gap-3">
        <span
          className={`grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-gradient-to-br ${TILES[i % TILES.length]} text-[13px] font-semibold text-[#18181b]`}
          aria-hidden
        >
          {initials(t.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-medium leading-tight">{t.name}</span>
          {role ? <span className="label mt-1 block truncate text-faint">{role}</span> : null}
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;

  // Repeat the set until it's wide enough to loop without a gap, then run it twice.
  const set: { t: Testimonial; i: number }[] = [];
  while (set.length < Math.max(4, items.length)) items.forEach((t, i) => set.push({ t, i }));
  const seconds = set.length * 9;

  return (
    <div className="tm-strip relative overflow-hidden rounded-2xl bg-ground py-3">
      <div className="tm-scroll overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="tm-track flex w-max gap-3 px-3" style={{ animationDuration: `${seconds}s` }}>
          {set.map(({ t, i }, k) => (
            <Card key={`a${k}`} t={t} i={i} hidden={k >= items.length} />
          ))}
          {set.map(({ t, i }, k) => (
            <Card key={`b${k}`} t={t} i={i} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}
