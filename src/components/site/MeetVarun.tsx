import { GraduationCap, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/** Split the admin's "one per line" textarea into clean rows. */
const lines = (value: string) =>
  value
    .split("\n")
    .map((row) => row.trim())
    .filter(Boolean);

/**
 * "Meet Varun Sir" — sits directly under the hero.
 * Left: an arch/half-circle frame with the founder photo layered over a
 * coloured backdrop (supports a background-removed PNG that pops over the top).
 * Right: credentials, badges and the Why V2 accordions.
 */
export function MeetVarun() {
  const { content } = useContent();
  const { home, about } = content.site;
  const v = about.varun;

  const photo = v.photo.trim() || home.heroPhoto;
  const qualifications = lines(v.qualifications);
  const badges = lines(v.badges);
  const accordions = v.accordions.filter((a) => a.title.trim());

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* ── Layered arch frame ─────────────────────────────── */}
        <Reveal variant="scale" className="order-1">
          <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-[22rem]">
            {/* Coloured geometric backdrop, offset behind the photo. */}
            <div
              aria-hidden
              className="absolute inset-x-5 top-12 bottom-1 rounded-t-[999px] bg-gradient-to-b from-brand-soft via-brand/12 to-brand/30 ring-1 ring-brand/25"
            />
            {/* Thin accent arc for depth. */}
            <div
              aria-hidden
              className="absolute -left-4 top-1/2 h-20 w-20 -translate-y-1/2 rounded-full border border-brand/35"
            />

            <div
              className={
                v.cutout
                  ? "relative aspect-[3/4] overflow-visible"
                  : "relative aspect-[3/4] overflow-hidden rounded-t-[999px] ring-4 ring-white/80 shadow-[0_36px_60px_-32px_oklch(0.205_0_0/0.55)]"
              }
            >
              {photo ? (
                <img
                  src={photo}
                  alt={v.heading || "Varun Sir"}
                  loading="lazy"
                  className={
                    v.cutout
                      ? // Transparent cutout: bottom-anchored and slightly taller than
                        // the arch so the head breaks out over the top edge.
                        "absolute bottom-0 left-1/2 h-[114%] w-[114%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_36px_rgba(0,0,0,0.35)]"
                      : "h-full w-full object-cover object-top drop-shadow-[0_24px_32px_rgba(0,0,0,0.28)]"
                  }
                />
              ) : (
                <div className="grid h-full w-full place-items-center bg-brand-soft font-display text-6xl font-extrabold text-brand">
                  V2
                </div>
              )}
            </div>

            {/* Experience flag pinned to the frame. */}
            {badges[0] ? (
              <div className="absolute -right-2 bottom-6 max-w-[60%] rounded-[2px] bg-ink px-4 py-2.5 text-center text-xs font-semibold text-white shadow-lg">
                {badges[0]}
              </div>
            ) : null}
          </div>
        </Reveal>

        {/* ── Copy, credentials, accordions ──────────────────── */}
        <Reveal delay={80} className="order-2">
          <p className="eyebrow">
            <Editable text={v.eyebrow} />
          </p>
          <h2 className="display-lg mt-4">
            <Editable text={v.heading} />
          </h2>
          {home.heroLabel ? (
            <p className="mt-3 text-sm font-semibold text-brand">
              <Editable text={home.heroLabel} />
            </p>
          ) : null}

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            <Editable text={v.intro} />
          </p>

          {/* Founder quote */}
          <figure className="mt-7 border-l-2 border-brand pl-5">
            <blockquote className="font-display text-lg font-semibold leading-snug text-foreground md:text-xl">
              <Editable text={home.quote} />
            </blockquote>
            <figcaption className="mt-2 text-sm text-muted-foreground">
              <Editable text={home.quoteAuthor} />
            </figcaption>
          </figure>

          {/* Remaining badges (the first one is pinned to the photo frame). */}
          {badges.length > 1 ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {badges.slice(1).map((badge) => (
                <span
                  key={badge}
                  className="rounded-[2px] border border-brand/25 bg-brand-soft/70 px-3 py-1.5 text-xs font-semibold text-brand-deep"
                >
                  {badge}
                </span>
              ))}
            </div>
          ) : null}

          {/* Qualifications */}
          {qualifications.length > 0 ? (
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {qualifications.map((qualification) => (
                <li key={qualification} className="flex items-start gap-2.5 text-sm">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  <span className="text-foreground/85">
                    <Editable text={qualification} />
                  </span>
                </li>
              ))}
            </ul>
          ) : null}

          {/* Why V2 accordions */}
          {accordions.length > 0 ? (
            <div className="mt-9 border-t border-border">
              <Accordion type="single" collapsible className="w-full">
                {accordions.map((item) => (
                  <AccordionItem key={item.id} value={item.id} className="border-b border-border">
                    <AccordionTrigger className="cursor-pointer py-4 font-display text-base font-bold text-foreground hover:no-underline">
                      <span className="flex items-center gap-2.5">
                        <Sparkles className="h-4 w-4 shrink-0 text-brand" aria-hidden />
                        {item.title}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      <Editable text={item.body} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
