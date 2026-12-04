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

/** "Real Numbers" impact bar — every value is edited from the admin panel. */
export function StatsBar() {
  const { content } = useContent();
  const { statsTitle, stats } = content.site.home;

  if (stats.length === 0) return null;

  return (
    <section className="bg-band-cool py-16 md:py-24">
      <div className="container-x">
        <Reveal className="text-center">
          <h2 className="display-lg">
            <Editable text={statsTitle} />
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-border bg-border md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.id}
              delay={i * 90}
              className="bg-band-white px-5 py-8 text-center md:px-6 md:py-11"
            >
              <div className="font-display text-4xl font-extrabold tracking-tight text-brand md:text-5xl">
                <Counter value={Number(stat.value) || 0} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-sm font-medium text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
