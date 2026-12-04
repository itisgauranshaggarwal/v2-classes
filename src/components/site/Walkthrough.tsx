import { useState } from "react";
import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/**
 * Institute walkthrough as a plain, responsive HTML5 video player.
 * (The old scroll-jacking, scroll icon and "play as normal video" controls
 * have been removed.)
 */
export function Walkthrough() {
  const { content } = useContent();
  const w = content.site.walkthrough;
  const [failed, setFailed] = useState(false);

  const video = w.videoUrl.trim();
  const poster = w.poster.trim();

  // Nothing to show yet — don't render an empty frame.
  if (!video && !poster) return null;
  if (video && failed && !poster) return null;

  return (
    <section className="bg-band-warm py-20 md:py-28">
      <div className="container-x max-w-5xl">
        <Reveal className="text-center">
          <h2 className="display-lg">
            <Editable text={w.title} />
          </h2>
          {w.caption ? (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              <Editable text={w.caption} />
            </p>
          ) : null}
        </Reveal>

        <Reveal variant="scale" delay={80} className="mt-10">
          <div className="overflow-hidden rounded-[3px] border border-border bg-ink shadow-[0_30px_60px_-40px_oklch(0.205_0_0/0.6)]">
            {video && !failed ? (
              <video
                className="block aspect-video w-full"
                controls
                preload="metadata"
                playsInline
                poster={poster || undefined}
                src={video}
                onError={() => setFailed(true)}
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={poster}
                alt={w.title || "Inside V2 Classes"}
                loading="lazy"
                className="block aspect-video w-full object-cover"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
