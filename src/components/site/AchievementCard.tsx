import { UserRound } from "lucide-react";
import type { Achievement } from "@/lib/content/types";

/**
 * Alumni achievement card.
 * `compact` renders the horizontal record used by the homepage ticker;
 * the default renders the taller card used on the alumni archive page.
 * Both use near-square corners and an explicit hierarchy:
 * name → exam → achievement (brand accent) → extra detail.
 */
export function AchievementCard({ a, compact = false }: { a: Achievement; compact?: boolean }) {
  const hasPhoto = Boolean(a.photo);
  const hasName = Boolean(a.name);
  const hasExam = Boolean(a.exam);
  const hasAchievement = Boolean(a.achievement);
  const hasExtra = Boolean(a.extraField);

  if (!hasPhoto && !hasName && !hasExam && !hasAchievement && !hasExtra) return null;

  const photo = hasPhoto ? (
    <img
      src={a.photo}
      alt={a.name || "Alumni achievement"}
      loading="lazy"
      className={
        compact
          ? "h-16 w-16 shrink-0 rounded-[2px] object-cover"
          : "block aspect-[4/3] w-full object-cover"
      }
    />
  ) : null;

  const monogram =
    !hasPhoto && compact ? (
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[2px] bg-brand-soft text-brand">
        <UserRound className="h-6 w-6" aria-hidden />
      </span>
    ) : null;

  const body = (
    <div className="min-w-0 flex-1">
      {hasName ? (
        <h3 className="font-display text-base font-extrabold leading-tight text-foreground">
          {a.name}
        </h3>
      ) : null}
      {hasExam ? (
        <p className="mt-0.5 text-xs font-medium text-muted-foreground">{a.exam}</p>
      ) : null}
      {hasAchievement ? (
        <p
          className={
            compact
              ? "mt-1.5 font-display text-sm font-bold leading-snug text-brand"
              : "mt-3 border-t border-border pt-3 font-display text-lg font-extrabold leading-snug text-brand"
          }
        >
          {a.achievement}
        </p>
      ) : null}
      {hasExtra ? (
        <p
          className={
            compact
              ? "mt-1 text-[11px] text-muted-foreground"
              : "mt-1.5 text-xs text-muted-foreground"
          }
        >
          {a.extraField}
        </p>
      ) : null}
    </div>
  );

  if (compact) {
    return (
      <article className="flex h-full items-start gap-4 rounded-[3px] border border-border bg-band-white p-4">
        {photo}
        {monogram}
        {body}
      </article>
    );
  }

  return (
    <article className="h-full overflow-hidden rounded-[3px] border border-border bg-band-white">
      {photo}
      <div className="p-5">{body}</div>
    </article>
  );
}
