import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { MathDoodles } from "./MathDoodles";

/**
 * Centred hero: full-bleed photograph, subtle red overlay, white type and the
 * three primary calls to action. The site header floats over it.
 */
export function Hero() {
  const { content } = useContent();
  const { home } = content.site;
  const media = content.media;

  // Prefer an explicitly chosen hero photo, else the founder portrait, else
  // the newest gallery upload — never an empty box.
  const background = home.heroBackground.trim() || home.heroPhoto || media[0]?.url || "";

  return (
    <section className="relative isolate flex min-h-[84svh] items-center overflow-hidden bg-ink pt-36 pb-32 md:min-h-[88svh] md:pt-40 md:pb-36">
      {background ? (
        <img
          src={background}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : null}

      {/* Subtle red overlay + vertical scrim so white type always reads. */}
      <div aria-hidden className="absolute inset-0 bg-brand/70" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/25 to-ink/80"
      />

      <MathDoodles />

      <div className="container-x relative z-10 text-center text-white">
        <p className="eyebrow text-white/75">{home.eyebrow}</p>

        <h1 className="display-xl mx-auto mt-5 max-w-4xl text-white">
          <Editable text={home.heading} />
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
          <Editable text={home.intro} />
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          <Link to="/about" className="btn-white">
            View Our Story
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/alumni" className="btn-outline-white">
            Our Alumni
          </Link>
          <Link to="/contact" className="btn-outline-white">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Soft fade into the next section. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink/45"
      />
    </section>
  );
}
