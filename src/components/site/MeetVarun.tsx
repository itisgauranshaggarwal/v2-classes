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

const lines = (value: string) =>
  value
    .split("\n")
    .map((row) => row.trim())
    .filter(Boolean);

export function MeetVarun() {
  const { content } = useContent();
  const { home, about } = content.site;
  const v = about.varun;

  const photo = v.photo.trim();
  const qualifications = lines(v.qualifications);
  const badges = lines(v.badges);
  const accordions = v.accordions.filter((a) => a.title.trim());

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <Reveal variant="scale" className="order-1">
          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-[21rem] xl:max-w-[25rem]">
            {/* Warm halo behind the circular backdrop. */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 z-0 h-[82%] w-[94%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-soft/70 blur-3xl"
            />

            {/* Thin offset ring that peeks around the circular backdrop. */}
            <div
              aria-hidden
              className="absolute left-1/2 top-[6%] z-0 h-[82%] w-[96%] -translate-x-1/2 rounded-full border border-brand/15"
            />

            {/*
              Circular teal backdrop. The portrait is a sibling, not a child,
              so the cutout can break out of the circle on every side.
            */}
            <div
              aria-hidden
              className="absolute left-1/2 top-[8%] z-[1] h-[78%] w-[92%] -translate-x-1/2 overflow-hidden rounded-full shadow-[0_38px_70px_-34px_rgba(74,17,19,0.7)] ring-1 ring-white/15"
              style={{
                background:
                  "radial-gradient(120% 120% at 32% 18%, #c4484a 0%, #a52b2d 36%, #7a1f21 66%, #4a1113 100%)",
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 55% at 28% 16%, rgba(255,255,255,0.22), transparent 62%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <div className="absolute -left-14 -top-14 h-48 w-48 rounded-full border border-white/10" />
            </div>

            {/* Offset accent ring on the left. */}
            <div
              aria-hidden
              className="absolute -left-3 top-[44%] z-0 h-16 w-16 rounded-full border border-brand/25 sm:h-20 sm:w-20"
            />

            {/* Portrait stage. The image is intentionally outside the circular frame. */}
            <div className="relative z-10 aspect-[4/5] w-full">
              {/* Soft floor shadow under the cutout. */}
              <div
                aria-hidden
                className="absolute bottom-[2%] left-1/2 z-[2] h-8 w-[62%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(74,17,19,0.35),transparent_72%)] blur-md"
              />

              {/*
                Temporary silhouette until a transparent portrait is added
                from the admin. It uses the same oversized placement as the
                real image so the pop-out composition is visible immediately.
              */}
              {!photo ? (
                <svg
                  aria-hidden
                  viewBox="0 0 100 125"
                  preserveAspectRatio="xMidYMax meet"
                  className="absolute bottom-0 left-1/2 z-10 h-[112%] w-[112%] -translate-x-1/2 drop-shadow-[0_24px_24px_rgba(74,17,19,0.22)]"
                >
                  <defs>
                    <linearGradient id="portrait-placeholder" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a52b2d" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#7a1f21" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="36" r="23" fill="url(#portrait-placeholder)" />
                  <path
                    d="M40 55h20v24c0 7-4 11-10 11s-10-4-10-11Z"
                    fill="url(#portrait-placeholder)"
                  />
                  <path
                    d="M4 125c0-29 19-48 46-48s46 19 46 48Z"
                    fill="url(#portrait-placeholder)"
                  />
                </svg>
              ) : null}

              <img
                src={photo || undefined}
                alt={v.heading || "Varun Sir"}
                aria-hidden={photo ? undefined : true}
                loading="lazy"
                className={`absolute bottom-0 left-1/2 z-10 h-[112%] w-[112%] max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_30px_28px_rgba(74,17,19,0.28)] ${
                  photo ? "" : "opacity-0"
                }`}
              />

              {/* Blend the bottom of the cutout into the section. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14%] bg-gradient-to-t from-background via-background/70 to-transparent"
              />
            </div>

            {/* Small brand accent sitting on the circle. */}
            <div
              aria-hidden
              className="absolute right-[6%] top-[9%] z-30 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-background/80"
            />

            {badges[0] ? (
              <div className="absolute -right-2 bottom-6 z-30 max-w-[60%] rounded-[2px] bg-ink px-4 py-2.5 text-center text-xs font-semibold text-white shadow-lg">
                {badges[0]}
              </div>
            ) : null}
          </div>
        </Reveal>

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

          <figure className="mt-7 border-l-2 border-brand pl-5">
            <blockquote className="font-display text-lg font-semibold leading-snug text-foreground md:text-xl">
              <Editable text={home.quote} />
            </blockquote>
            <figcaption className="mt-2 text-sm text-muted-foreground">
              <Editable text={home.quoteAuthor} />
            </figcaption>
          </figure>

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
