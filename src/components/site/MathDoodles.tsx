import { cn } from "@/lib/utils";

/**
 * Slow-floating maths doodles for the hero background layer.
 * They sit in the empty space around the centred copy and drift gently —
 * decorative only, so every one is `aria-hidden` and `pointer-events-none`.
 */

type Doodle = {
  /** Shared key for React. */
  id: string;
  /** Inline SVG markup — thin crayon-style strokes. */
  svg: React.ReactNode;
  /** Positioning + size classes (hidden on small screens when `mobile: false`). */
  className: string;
  /** Seconds for one full drift cycle. */
  duration: number;
  /** Seconds of negative delay so the doodles never move in lockstep. */
  delay: number;
  mobile?: boolean;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const DOODLES: Doodle[] = [
  {
    id: "graph",
    svg: (
      <svg viewBox="0 0 96 72" className="h-full w-full" aria-hidden>
        <path {...stroke} d="M10 62h76M18 66V8" />
        <path {...stroke} d="M18 60c14 0 20-38 32-38s14 24 30 24" />
        <path {...stroke} d="M86 58l-6 4m6-4l-6-4" />
        <circle {...stroke} cx="50" cy="22" r="2.6" />
      </svg>
    ),
    className: "left-[4%] top-[20%] h-16 w-24 opacity-25 md:h-20 md:w-28",
    duration: 26,
    delay: -4,
    mobile: true,
  },
  {
    id: "geometry",
    svg: (
      <svg viewBox="0 0 88 80" className="h-full w-full" aria-hidden>
        <path {...stroke} d="M14 66L44 12l30 54z" />
        <circle {...stroke} cx="44" cy="46" r="17" />
        <path {...stroke} d="M14 66h60" />
      </svg>
    ),
    className: "right-[5%] top-[16%] h-16 w-16 opacity-25 md:h-20 md:w-20",
    duration: 31,
    delay: -12,
    mobile: false,
  },
  {
    id: "pi",
    svg: (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden>
        <text
          x="32"
          y="48"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          π
        </text>
      </svg>
    ),
    className: "left-[7%] top-[54%] h-14 w-14 opacity-30 md:h-16 md:w-16",
    duration: 24,
    delay: -8,
    mobile: true,
  },
  {
    id: "integral",
    svg: (
      <svg viewBox="0 0 48 80" className="h-full w-full" aria-hidden>
        <path {...stroke} d="M34 8c-8 4-14 12-14 24v16c0 12-6 20-14 24" />
        <path {...stroke} d="M6 72h10M30 8h10" />
      </svg>
    ),
    className: "right-[8%] top-[52%] h-16 w-12 opacity-30 md:h-20 md:w-14",
    duration: 29,
    delay: -16,
    mobile: true,
  },
  {
    id: "arrow",
    svg: (
      <svg viewBox="0 0 96 56" className="h-full w-full" aria-hidden>
        <path {...stroke} d="M6 44c22-30 52-38 82-32" />
        <path {...stroke} d="M88 12l-14 1M88 12l-2 13" />
      </svg>
    ),
    className: "left-[24%] top-[9%] hidden h-12 w-20 opacity-20 md:block",
    duration: 34,
    delay: -22,
    mobile: false,
  },
  {
    id: "x2",
    svg: (
      <svg viewBox="0 0 72 56" className="h-full w-full" aria-hidden>
        <text
          x="36"
          y="42"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="38"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          x²
        </text>
      </svg>
    ),
    className: "bottom-[16%] right-[6%] hidden h-14 w-16 opacity-25 md:block",
    duration: 27,
    delay: -6,
    mobile: false,
  },
  {
    id: "sum",
    svg: (
      <svg viewBox="0 0 64 56" className="h-full w-full" aria-hidden>
        <text
          x="32"
          y="44"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontSize="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
        >
          ∑
        </text>
      </svg>
    ),
    className: "bottom-[22%] left-[16%] hidden h-12 w-14 opacity-20 md:block",
    duration: 33,
    delay: -18,
    mobile: false,
  },
  {
    id: "root",
    svg: (
      <svg viewBox="0 0 96 56" className="h-full w-full" aria-hidden>
        <path {...stroke} d="M6 30h12l8 18L44 8h44" />
        <path {...stroke} d="M56 40h30M71 26v28" />
      </svg>
    ),
    className: "bottom-[8%] left-[46%] hidden h-12 w-20 opacity-20 lg:block",
    duration: 30,
    delay: -10,
    mobile: false,
  },
];

export function MathDoodles({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-white",
        className,
      )}
    >
      {DOODLES.map((d) => (
        <span
          key={d.id}
          className={cn("math-doodle", d.className)}
          style={
            {
              "--doodle-duration": `${d.duration}s`,
              "--doodle-delay": `${d.delay}s`,
            } as React.CSSProperties
          }
        >
          {d.svg}
        </span>
      ))}
    </div>
  );
}
