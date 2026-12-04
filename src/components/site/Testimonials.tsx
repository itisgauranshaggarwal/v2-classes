import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/** "What Our Students & Parents Say" — a swipeable card rail. */
export function Testimonials() {
  const { content } = useContent();
  const { testimonialsTitle, testimonials } = content.site.home;
  const track = useRef<HTMLDivElement | null>(null);

  if (testimonials.length === 0) return null;

  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="display-lg max-w-3xl">
            <Editable text={testimonialsTitle} />
          </h2>

          {testimonials.length > 1 ? (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => scroll(-1)}
                className="grid h-11 w-11 place-items-center rounded-[3px] border border-border bg-band-white text-foreground transition hover:border-brand hover:text-brand"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => scroll(1)}
                className="grid h-11 w-11 place-items-center rounded-[3px] border border-border bg-band-white text-foreground transition hover:border-brand hover:text-brand"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </Reveal>

        <div
          ref={track}
          className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 70}
              className="min-w-[86%] snap-start sm:min-w-[46%] lg:min-w-[31.5%]"
            >
              <article className="flex h-full flex-col rounded-[3px] border border-border bg-band-white p-6">
                <Quote className="h-7 w-7 text-brand/70" aria-hidden />
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/85">
                  <Editable text={item.quote} />
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-display text-sm font-bold">
                    <Editable text={item.name} />
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <Editable text={item.role} />
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
