import { useEffect, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Quote, Star } from "lucide-react";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";
import type { Testimonial } from "@/lib/content/types";

const RATING = 5;

/**
 * Small interactive review booklet. The closed cover says "Reviews" and shows
 * a five-star rating; opening reveals one review page at a time. Left/right
 * page halves navigate without extra buttons.
 */
export function ReviewBook({ title, reviews }: { title: string; reviews: Testimonial[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const count = reviews.length;
  const review = count > 0 ? reviews[Math.min(index, count - 1)] : undefined;

  useEffect(() => {
    if (open) setIndex(0);
  }, [open, count]);

  if (count === 0) return null;

  const openBook = () => setOpen(true);
  const go = (direction: -1 | 1) => {
    setIndex((current) => Math.min(Math.max(current + direction, 0), count - 1));
  };
  const handlePageClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const offset = event.clientX - rect.left;
    if (offset < rect.width / 2) go(-1);
    else go(1);
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };
  const stars = Array.from({ length: RATING }, (_, star) => star);

  if (!open || !review) {
    return (
      <section className="bg-background py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-md">
            <div
              role="button"
              tabIndex={0}
              aria-expanded={open}
              aria-label="Open reviews"
              onClick={openBook}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openBook();
                }
              }}
              onMouseEnter={() => setOpen(true)}
              className="group relative aspect-[3/2] cursor-pointer rounded-[3px] bg-ink p-0 text-left shadow-[0_40px_90px_-35px_rgba(74,17,19,0.55)] outline-none transition-transform duration-500 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="absolute inset-0 rounded-[3px] bg-gradient-to-br from-brand via-brand-deep to-ink" />
              <div className="absolute inset-0 rounded-[3px] bg-[radial-gradient(80%_60%_at_20%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                <p className="eyebrow text-brand-soft">Trusted by parents</p>
                <h3 className="display-lg mt-2 text-white">{title}</h3>
                <div
                  className="mt-3 flex items-center justify-center gap-1"
                  aria-label={`${RATING} out of 5 stars`}
                >
                  {stars.map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber-300 text-amber-300"
                      aria-hidden
                    />
                  ))}
                </div>
                <p className="mt-5 text-xs font-medium text-white/70">Click to open the reviews</p>
              </div>
              <div className="absolute inset-y-0 left-0 w-5 rounded-l-[3px] bg-gradient-to-r from-ink/40 to-transparent" />
              <div className="absolute inset-y-0 right-0 w-5 rounded-r-[3px] bg-gradient-to-l from-ink/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-md">
          <div
            role="group"
            tabIndex={0}
            aria-label="Review booklet"
            onClick={handlePageClick}
            onKeyDown={handleKeyDown}
            className="relative aspect-[3/2] cursor-pointer rounded-[3px] bg-ink p-0 text-left shadow-[0_40px_90px_-35px_rgba(74,17,19,0.55)] outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <div className="absolute inset-0 rounded-[3px] bg-gradient-to-br from-brand via-brand-deep to-ink" />
            <div className="absolute inset-0 rounded-[3px] bg-[radial-gradient(80%_60%_at_20%_0%,rgba(255,255,255,0.18),transparent_60%)]" />
            <div className="absolute inset-y-0 left-0 w-5 rounded-l-[3px] bg-gradient-to-r from-ink/40 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-5 rounded-r-[3px] bg-gradient-to-l from-ink/40 to-transparent" />
            <div className="relative flex h-full flex-col rounded-[2px] bg-band-white p-5 shadow-inner md:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">Reviews</p>
                <div className="flex items-center gap-1" aria-label={`${RATING} out of 5 stars`}>
                  {stars.map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-amber-300 text-amber-300"
                      aria-hidden
                    />
                  ))}
                </div>
              </div>
              <Quote className="mt-4 h-6 w-6 text-brand/70" aria-hidden />
              <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-foreground/85 md:text-base">
                <Editable text={review.quote} />
              </p>
              <div className="mt-auto pt-4">
                <p className="font-display text-sm font-bold">
                  <Editable text={review.name} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <Editable text={review.role} />
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
