import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/** Counts from 0 to `value` the first time it scrolls into view. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const duration = 1500;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(Math.round(value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/**
 * "Real Numbers" impact boxes. The homepage places this strip on the
 * hero/next-section boundary, so the four equal boxes sit on the dividing
 * line (2×2 on phones, 4 across from small tablets up).
 */
export function StatsBar() {
  const { content } = useContent();
  const { statsTitle, stats } = content.site.home;

  if (stats.length === 0) return null;

  return (
    <div aria-label="V2 Classes in numbers">
      <h2 className="sr-only">
        <Editable text={statsTitle} />
      </h2>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 md:gap-4">
        {stats.map((stat, i) => (
          <Reveal
            key={stat.id}
            delay={i * 80}
            className="rounded-[3px] border border-border/80 bg-background px-2.5 py-4 text-center shadow-[0_20px_45px_-28px_rgba(0,0,0,0.55)] sm:px-3 sm:py-5 md:px-5 md:py-6"
          >
            <div className="font-display text-2xl font-extrabold tracking-tight text-brand sm:text-3xl md:text-4xl lg:text-5xl">
              <Counter value={Number(stat.value) || 0} suffix={stat.suffix} />
            </div>
            <p className="mt-1.5 text-[11px] font-medium leading-tight text-muted-foreground sm:mt-2 sm:text-xs md:text-sm">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
