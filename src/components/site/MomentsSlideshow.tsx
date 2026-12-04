import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

const INTERVAL_MS = 4500;

type Slide = { id: string; url: string; caption: string };

/**
 * Auto-advancing "Moments with Sir" slideshow with dots and prev/next.
 * Falls back to the newest gallery photos until real moments are uploaded,
 * so the section is never an empty black frame.
 */
export function MomentsSlideshow() {
  const { content } = useContent();
  const { momentsTitle, moments } = content.site.home;

  const slides: Slide[] =
    moments.length > 0
      ? moments
      : content.media.slice(0, 4).map((m) => ({ id: m.id, url: m.url, caption: "" }));

  const count = slides.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [index, count]);

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [count, paused]);

  if (count === 0) return null;

  const active = slides[index];

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="display-lg max-w-2xl">
            <Editable text={momentsTitle} />
          </h2>

          {count > 1 ? (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous moment"
                onClick={() => go(index - 1)}
                className="grid h-11 w-11 place-items-center rounded-[3px] border border-border bg-band-white text-foreground transition hover:border-brand hover:text-brand"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next moment"
                onClick={() => go(index + 1)}
                className="grid h-11 w-11 place-items-center rounded-[3px] border border-border bg-band-white text-foreground transition hover:border-brand hover:text-brand"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </Reveal>

        <Reveal variant="scale" delay={80} className="mt-9">
          <div
            className="overflow-hidden rounded-[3px] bg-ink"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="relative aspect-[16/10] md:aspect-[21/9]">
              {slides.map((moment, i) => (
                <img
                  key={moment.id}
                  src={moment.url}
                  alt={moment.caption || "Moment with Varun Sir"}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                    i === index ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              ))}

              {active?.caption ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-5 pt-16 pb-5 md:px-7 md:pb-6">
                  <p className="text-sm text-white/90 md:text-base">
                    <Editable text={active.caption} />
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {count > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2">
              {slides.map((moment, i) => (
                <button
                  key={moment.id}
                  type="button"
                  aria-label={`Show moment ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-brand" : "w-1.5 bg-border hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
