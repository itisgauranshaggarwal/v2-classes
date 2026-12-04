import { useMemo } from "react";
import { useContent } from "@/lib/content/store";
import { Reveal } from "./Reveal";

/**
 * A row of 3–4 random gallery photos injected between homepage sections.
 * Hidden entirely until the gallery holds at least 3 photos, so the page
 * never shows an empty placeholder strip.
 */
export function GalleryStrip({ className = "py-14 md:py-16" }: { className?: string }) {
  const { content } = useContent();
  const media = content.media;

  const picks = useMemo(() => {
    const pool = [...media];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const current = pool[i]!;
      pool[i] = pool[j]!;
      pool[j] = current;
    }
    return pool.slice(0, 4);
  }, [media]);

  if (media.length < 3) return null;

  return (
    <div className={className} aria-label="Photos from the institute gallery">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {picks.map((item, i) => (
            <Reveal
              key={item.id}
              variant="scale"
              delay={i * 70}
              className={i % 2 === 1 ? "md:mt-10" : ""}
            >
              <figure className="group overflow-hidden rounded-[3px] bg-surface">
                <img
                  src={item.url}
                  alt={item.name || "V2 Classes"}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
