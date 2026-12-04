import { useEffect, useRef, useState } from "react";
import { useContent } from "@/lib/content/store";
import { AchievementCard } from "./AchievementCard";

/** Reference viewport the admin's `marqueeSpeed` (seconds per loop) is tuned for. */
const REFERENCE_WIDTH = 1440;
const MIN_FACTOR = 1;
const MAX_FACTOR = 2.2;

/**
 * Auto-scrolling alumni strip driven by JS so it moves on every device;
 * pauses on hover/touch and can be scrolled by hand.
 * The loop duration scales with the viewport: brisk on wide desktops,
 * slower and readable on narrow phones.
 */
export function AlumniMarquee() {
  const { content } = useContent();
  const list = content.achievements.filter((a) => a.status === "published");
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const seconds = content.site.settings.marqueeSpeed;
  const [viewport, setViewport] = useState(REFERENCE_WIDTH);

  useEffect(() => {
    const onResize = () => setViewport(window.innerWidth || REFERENCE_WIDTH);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const factor = Math.min(
    MAX_FACTOR,
    Math.max(MIN_FACTOR, Math.pow(REFERENCE_WIDTH / Math.max(320, viewport), 0.6)),
  );
  const effectiveSeconds = Math.max(8, seconds * factor);

  useEffect(() => {
    const el = ref.current;
    if (!el || list.length === 0) return;
    let raf = 0;
    let last = performance.now();
    let pos = el.scrollLeft;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const half = el.scrollWidth / 2;
      if (!paused.current && half > el.clientWidth) {
        pos += (half / (effectiveSeconds * 1000)) * dt;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else pos = el.scrollLeft;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [list.length, effectiveSeconds]);

  if (list.length === 0) {
    return (
      <p className="container-x py-12 text-center text-muted-foreground">
        Alumni achievements will appear here once added from the admin dashboard.
      </p>
    );
  }
  const loop = [...list, ...list];
  const pause = (v: boolean) => () => {
    paused.current = v;
  };
  return (
    <div
      ref={ref}
      onMouseEnter={pause(true)}
      onMouseLeave={pause(false)}
      onTouchStart={pause(true)}
      onTouchEnd={() => setTimeout(pause(false), 2500)}
      onFocus={pause(true)}
      onBlur={pause(false)}
      className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max items-stretch gap-4 px-5 pb-2">
        {loop.map((a, i) => (
          <li key={`${a.id}-${i}`} aria-hidden={i >= list.length} className="w-72 shrink-0">
            <AchievementCard a={a} compact />
          </li>
        ))}
      </ul>
    </div>
  );
}
