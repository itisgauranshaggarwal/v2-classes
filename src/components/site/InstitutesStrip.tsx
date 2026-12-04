import { useContent } from "@/lib/content/store";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

/**
 * "Our Students Are Studying In" — a uniform logo/thumbnail strip.
 * Renders nothing until at least one institute is added in the admin panel.
 */
export function InstitutesStrip() {
  const { content } = useContent();
  const { institutesTitle, institutes } = content.site.home;

  if (institutes.length === 0) return null;

  return (
    <section className="bg-background pt-14 pb-20 md:pt-16 md:pb-28">
      <div className="container-x">
        <Reveal className="text-center">
          <h2 className="display-lg">
            <Editable text={institutesTitle} />
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {institutes.map((institute, i) => (
            <Reveal key={institute.id} delay={i * 60} className="text-center">
              <div className="flex aspect-[4/3] items-center justify-center rounded-[3px] border border-border bg-band-white p-4">
                {institute.logo ? (
                  <img
                    src={institute.logo}
                    alt={institute.name}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-full object-contain"
                  />
                ) : (
                  <span className="font-display text-3xl font-extrabold text-brand/75">
                    {(institute.name.trim()[0] ?? "?").toUpperCase()}
                  </span>
                )}
              </div>
              <p className="mt-3 line-clamp-2 min-h-8 text-xs font-medium text-muted-foreground">
                <Editable text={institute.name} />
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
