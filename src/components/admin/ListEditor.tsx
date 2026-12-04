import { Plus, Trash2 } from "lucide-react";
import { FieldGrid, type FieldSpec } from "./fields";

/**
 * Edits an array of simple objects (stats, testimonials, FAQs, …).
 * Each row is a card with its own fields and a delete button; "Add" appends a
 * blank row created by `create()`. Changes apply immediately.
 */
export function ListEditor<T extends { id: string } & Record<string, unknown>>({
  title,
  description,
  items,
  onChange,
  create,
  fields,
  addLabel = "Add item",
  emptyText = "Nothing here yet.",
}: {
  title: string;
  description?: string;
  items: T[];
  onChange: (items: T[]) => void;
  create: () => T;
  fields: FieldSpec<T>[];
  addLabel?: string;
  emptyText?: string;
}) {
  const update = (id: string, next: T) =>
    onChange(items.map((item) => (item.id === id ? next : item)));

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-bold">{title}</h3>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <button
          type="button"
          onClick={() => onChange([...items, create()])}
          className="btn-brand shrink-0 !py-2 !text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden />
          {addLabel}
        </button>
      </div>

      {items.length === 0 ? (
        <p className="mt-5 rounded-lg border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
          {emptyText}
        </p>
      ) : (
        <ul className="mt-5 space-y-4">
          {items.map((item, index) => (
            <li key={item.id} className="rounded-lg border border-border bg-background p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                  {title} #{index + 1}
                </span>
                <button
                  type="button"
                  aria-label={`Delete item ${index + 1}`}
                  onClick={() => onChange(items.filter((i) => i.id !== item.id))}
                  className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted-foreground transition hover:border-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <FieldGrid fields={fields} value={item} onChange={(next) => update(item.id, next)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
