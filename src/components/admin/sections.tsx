import {
  Copy,
  ExternalLink,
  Inbox,
  Mail,
  Phone,
  RotateCcw,
  Trash2,
  Trophy,
  Upload,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useContent, uid } from "@/lib/content/store";
import type {
  Achievement,
  FacultyMember,
  TimelineItem,
  ContentState,
  SiteContent,
  Enquiry,
  Stat,
  Testimonial,
  Moment,
  Institute,
  FaqItem,
  AccordionItem,
} from "@/lib/content/types";

import { CollectionManager } from "./CollectionManager";
import { ListEditor } from "./ListEditor";
import { ObjectEditor } from "./ObjectEditor";
import { StatusBadge, STATUS_OPTIONS, Toggle, FieldRow, type FieldSpec } from "./fields";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { uploadMediaFile } from "@/lib/supabase/storage";

function useSite<K extends keyof SiteContent>(k: K) {
  const { content, update } = useContent();
  return [
    content.site[k],
    (v: SiteContent[K]) => update((s) => ({ ...s, site: { ...s.site, [k]: v } })),
  ] as const;
}
function useCollection<K extends "faculty" | "achievements" | "timeline">(k: K) {
  const { content, update } = useContent();
  type Item = ContentState[K][number];
  const save = (item: Item) =>
    update((s) => {
      const list = s[k] as Item[];
      const next = list.some((i) => i.id === item.id)
        ? list.map((i) => (i.id === item.id ? item : i))
        : [...list, item];
      return { ...s, [k]: next };
    });
  const remove = (id: string) =>
    update((s) => ({ ...s, [k]: (s[k] as Item[]).filter((i) => i.id !== id) }));
  return { items: content[k] as Item[], save, remove };
}

export function Overview({ go }: { go: (s: string) => void }) {
  const { content } = useContent();
  const cards = [
    {
      label: "Alumni achievements",
      value: content.achievements.length,
      sub: "published & draft records",
      Icon: Trophy,
      to: "alumni",
    },
    { label: "Faculty", value: content.faculty.length, sub: "members", Icon: Users, to: "faculty" },
    {
      label: "Enquiries",
      value: content.enquiries.length,
      sub: `${content.enquiries.filter((e) => e.status === "new").length} new`,
      Icon: Inbox,
      to: "enquiries",
    },
  ];
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ label, value, sub, Icon, to }) => (
          <button
            key={label}
            onClick={() => go(to)}
            className="rounded-lg border border-border bg-card p-5 text-left transition hover:border-foreground/30"
          >
            <Icon className="h-5 w-5 text-brand" />
            <p className="mt-4 font-display text-3xl font-extrabold">{value}</p>
            <p className="text-sm font-semibold">{label}</p>
            <p className="text-xs text-muted-foreground">{sub}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-bold">Content checklist</h3>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>• Replace sample alumni entries with real achievements.</li>
          <li>• Replace the sample "Real Numbers" stats with real figures.</li>
          <li>• Add testimonials from students and parents.</li>
          <li>• Answer the FAQ and the "Why V2" accordions for Varun Sir.</li>
          <li>• Add institutes to "Our Students Are Studying In".</li>
          <li>• Add Varun Sir's quote and the About Us story paragraphs.</li>
          <li>• Add photos for Sunny Sir and Vikas Sir.</li>
          <li>• Upload the real walkthrough video.</li>
          <li>• Add the institute email, office hours and social links.</li>
        </ul>
      </div>
    </div>
  );
}

export function HomeEditor() {
  const [v, set] = useSite("home");
  const fields: FieldSpec<typeof v>[] = [
    { key: "eyebrow", label: "Eyebrow" },
    { key: "heading", label: "Heading" },
    {
      key: "quote",
      label: "Varun Sir's quote",
      type: "textarea",
      hint: "Text in [brackets] is shown as a labelled placeholder.",
    },
    { key: "quoteAuthor", label: "Quote attribution" },
    { key: "heroLabel", label: "Designation label" },
    { key: "intro", label: "Hero subheadline", type: "textarea" },
    {
      key: "heroBackground",
      label: "Hero background photo",
      type: "image",
      hint: "Leave empty to use the newest gallery photo.",
    },
    {
      key: "heroPhoto",
      label: "Varun Sir portrait",
      type: "image",
      hint: "Used by the 'Meet Varun Sir' arch frame.",
    },
    { key: "statsTitle", label: "'Real Numbers' heading" },
    { key: "testimonialsTitle", label: "Testimonials heading" },
    { key: "momentsTitle", label: "'Moments with Sir' heading" },
    { key: "institutesTitle", label: "'Studying In' heading" },
    { key: "contactTitle", label: "'Contact Now' heading" },
    { key: "contactBlurb", label: "'Contact Now' intro", type: "textarea" },
  ];

  return (
    <div className="space-y-6">
      <ObjectEditor value={v} fields={fields} onSave={set} />

      <ListEditor<Stat>
        title="Real Numbers stat"
        description="Count-up figures in the homepage impact bar."
        items={v.stats}
        onChange={(stats) => set({ ...v, stats })}
        create={() => ({ id: uid(), label: "", value: 0, suffix: "" })}
        addLabel="Add stat"
        emptyText="No stats yet — the impact bar stays hidden."
        fields={[
          { key: "label", label: "Label", hint: "e.g. Years of experience" },
          { key: "value", label: "Value", type: "number" },
          { key: "suffix", label: "Suffix", hint: "e.g. + or %" },
        ]}
      />

      <ListEditor<Testimonial>
        title="Testimonial"
        description="Cards in the 'What Our Students & Parents Say' rail."
        items={v.testimonials}
        onChange={(testimonials) => set({ ...v, testimonials })}
        create={() => ({
          id: uid(),
          name: "[Student or parent name]",
          role: "[Class · relation]",
          quote: "[Add a review from a student or parent]",
        })}
        addLabel="Add review"
        emptyText="No reviews yet — the section stays hidden."
        fields={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role / relation", hint: "e.g. Class XII · Parent" },
          { key: "quote", label: "Review", type: "textarea", wide: true },
        ]}
      />

      <ListEditor<Moment>
        title="Moment photo"
        description="Auto-advancing 'Moments with Sir' slideshow."
        items={v.moments}
        onChange={(moments) => set({ ...v, moments })}
        create={() => ({ id: uid(), url: "", caption: "" })}
        addLabel="Add photo"
        emptyText="No dedicated photos yet — the newest gallery photos are shown instead."
        fields={[
          { key: "url", label: "Photo", type: "image" },
          { key: "caption", label: "Caption (optional)", hint: "Leave empty for no caption." },
        ]}
      />

      <ListEditor<Institute>
        title="Institute"
        description="Tiles in the 'Our Students Are Studying In' strip."
        items={v.institutes}
        onChange={(institutes) => set({ ...v, institutes })}
        create={() => ({ id: uid(), name: "", logo: "" })}
        addLabel="Add institute"
        emptyText="No institutes yet — the strip stays hidden."
        fields={[
          { key: "name", label: "Institute name" },
          {
            key: "logo",
            label: "Logo (optional)",
            type: "image",
            hint: "Empty shows the first letter.",
          },
        ]}
      />
    </div>
  );
}

export function AboutEditor() {
  const [v, set] = useSite("about");
  const { values, varun, faq, ...rest } = v;
  const fields: FieldSpec<typeof rest>[] = [
    { key: "heading", label: "Heading", wide: true },
    { key: "founded", label: "Founding year" },
    { key: "location", label: "Location" },
    { key: "intro", label: "Introduction", type: "textarea" },
    { key: "founderJourney", label: "Varun Sir's journey", type: "textarea" },
    { key: "beginnings", label: "How V2 Classes began", type: "textarea" },
    { key: "growth", label: "Growth & development", type: "textarea" },
    { key: "faqTitle", label: "FAQ heading" },
  ];
  const varunFields: FieldSpec<typeof varun>[] = [
    { key: "eyebrow", label: "Eyebrow" },
    { key: "heading", label: "Name" },
    { key: "intro", label: "Introduction", type: "textarea", wide: true },
    {
      key: "photo",
      label: "Photo (optional)",
      type: "image",
      hint: "Empty uses the homepage portrait. For the head popping out of the arch, upload a background-removed PNG and enable the cutout option.",
    },
    { key: "cutout", label: "Photo is a background-removed cutout", type: "toggle" },
    {
      key: "qualifications",
      label: "Qualifications (one per line)",
      type: "textarea",
      wide: true,
    },
    {
      key: "badges",
      label: "Experience badges (one per line)",
      type: "textarea",
      hint: "The first badge is pinned to the photo frame.",
      wide: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Page copy</h3>
          <p className="text-sm text-muted-foreground">
            Story sections, page header and the FAQ heading.
          </p>
        </div>
        <ObjectEditor
          value={rest}
          fields={fields}
          onSave={(r) => set({ ...r, values, varun, faq })}
        />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-bold">Meet Varun Sir (homepage)</h3>
          <p className="text-sm text-muted-foreground">
            Photo, credentials and the "Why V2" accordions shown under the hero.
          </p>
        </div>
        <ObjectEditor
          value={varun}
          fields={varunFields}
          onSave={(next) => set({ ...v, varun: next })}
        />
        <ListEditor<AccordionItem>
          title="Accordion"
          description="Why V2 Classes · Our Teaching Methodology · Student Results."
          items={varun.accordions}
          onChange={(accordions) => set({ ...v, varun: { ...varun, accordions } })}
          create={() => ({ id: uid(), title: "", body: "" })}
          addLabel="Add accordion"
          emptyText="No accordions yet — the block stays hidden."
          fields={[
            { key: "title", label: "Title", wide: true },
            { key: "body", label: "Body", type: "textarea", wide: true },
          ]}
        />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-bold">FAQ (About page)</h3>
          <p className="text-sm text-muted-foreground">
            Batch timings, class modes, admissions, test series — anything you want answered.
          </p>
        </div>
        <ListEditor<FaqItem>
          title="FAQ"
          items={v.faq}
          onChange={(nextFaq) => set({ ...v, faq: nextFaq })}
          create={() => ({ id: uid(), question: "", answer: "" })}
          addLabel="Add question"
          emptyText="No questions yet — the FAQ section stays hidden."
          fields={[
            { key: "question", label: "Question", wide: true },
            { key: "answer", label: "Answer", type: "textarea", wide: true },
          ]}
        />
      </div>
    </div>
  );
}

export function FacultyManager() {
  const { items, save, remove } = useCollection("faculty");
  return (
    <CollectionManager<FacultyMember>
      title="faculty member"
      items={[...items].sort((a, b) => a.order - b.order)}
      onSave={save}
      onDelete={remove}
      create={() => ({
        id: uid(),
        name: "",
        role: "",
        focus: "",
        shortBio: "",
        longBio: "",
        photo: "",
        order: items.length + 1,
        status: "draft",
      })}
      columns={[
        {
          label: "Member",
          render: (f) => (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-lg bg-surface">
                {f.photo && <img src={f.photo} alt="" className="h-full w-full object-cover" />}
              </div>
              <div>
                <p className="font-semibold">{f.name || "Untitled"}</p>
                <p className="text-xs text-muted-foreground">{f.role}</p>
              </div>
            </div>
          ),
        },
        { label: "Focus", render: (f) => f.focus },
        { label: "Order", render: (f) => f.order },
        { label: "Status", render: (f) => <StatusBadge status={f.status} /> },
      ]}
      fields={[
        { key: "name", label: "Name" },
        { key: "role", label: "Role" },
        { key: "focus", label: "Focus" },
        { key: "order", label: "Display order", type: "number" },
        { key: "shortBio", label: "Short description", type: "textarea" },
        { key: "longBio", label: "Detailed profile", type: "textarea" },
        { key: "photo", label: "Photo", type: "image" },
        { key: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
      ]}
    />
  );
}

export function AlumniManager() {
  const { items, save, remove } = useCollection("achievements");
  return (
    <CollectionManager<Achievement>
      title="achievement"
      items={items}
      onSave={save}
      onDelete={remove}
      addLabel="Add achievement"
      create={() => ({
        id: uid(),
        featured: false,
        name: "",
        photo: "",
        exam: "",
        achievement: "",
        extraField: "",
        status: "published",
      })}
      columns={[
        {
          label: "Student",
          render: (a) => (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-lg bg-surface">
                {a.photo ? (
                  <img src={a.photo} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <div>
                <p className="font-semibold">{a.name || "Untitled"}</p>
                <p className="text-xs text-muted-foreground">{a.exam}</p>
              </div>
            </div>
          ),
        },
        {
          label: "Achievement",
          render: (a) => <span className="font-semibold text-brand">{a.achievement}</span>,
        },
        {
          label: "Featured",
          render: (a) => (
            <Toggle
              label="Featured"
              checked={a.featured}
              onChange={(f) => save({ ...a, featured: f })}
            />
          ),
        },
        { label: "Status", render: (a) => <StatusBadge status={a.status} /> },
      ]}
      fields={[
        { key: "featured", label: "Featured", type: "toggle" },
        { key: "name", label: "Name" },
        { key: "photo", label: "Photo", type: "image" },
        { key: "exam", label: "Exam" },
        { key: "achievement", label: "Achievement" },
        { key: "extraField", label: "Extra field (optional)" },
        { key: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
      ]}
    />
  );
}

export function TimelineManager() {
  const { items, save, remove } = useCollection("timeline");
  return (
    <CollectionManager<TimelineItem>
      title="milestone"
      items={items}
      onSave={save}
      onDelete={remove}
      addLabel="Add milestone"
      create={() => ({
        id: uid(),
        year: "",
        title: "",
        description: "",
        isPlaceholder: false,
        status: "draft",
      })}
      columns={[
        { label: "Year", render: (t) => <span className="font-display font-bold">{t.year}</span> },
        {
          label: "Milestone",
          render: (t) => (
            <span>
              {t.title}
              {t.isPlaceholder && <span className="placeholder-tag ml-2">Placeholder</span>}
            </span>
          ),
        },
        { label: "Status", render: (t) => <StatusBadge status={t.status} /> },
      ]}
      fields={[
        { key: "year", label: "Year" },
        { key: "title", label: "Title" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "isPlaceholder", label: "Mark as placeholder", type: "toggle" },
        { key: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
      ]}
    />
  );
}

export function WalkthroughEditor() {
  const [v, set] = useSite("walkthrough");
  return (
    <div className="space-y-6">
      <ObjectEditor
        value={v}
        onSave={set}
        fields={[
          { key: "title", label: "Section title" },
          {
            key: "videoUrl",
            label: "Video URL (MP4)",
            type: "url",
            hint: "Plays in a standard responsive HTML5 player with normal controls.",
          },
          { key: "caption", label: "Caption", type: "textarea" },
          { key: "poster", label: "Poster / fallback image", type: "image" },
        ]}
      />
      <div className="rounded-xl border border-border bg-card p-4">
        <video
          src={v.videoUrl}
          poster={v.poster}
          controls
          className="aspect-video w-full rounded-lg bg-ink"
        />
      </div>
    </div>
  );
}

export function ContactEditor() {
  const [v, set] = useSite("contact");
  return (
    <ObjectEditor
      value={v}
      onSave={set}
      fields={[
        { key: "address", label: "Address", type: "textarea" },
        { key: "phone", label: "Phone" },
        {
          key: "whatsapp",
          label: "WhatsApp number",
          hint: "Country code + number, digits only (e.g. 919876543210)",
        },
        { key: "email", label: "Email" },
        { key: "hours", label: "Office hours" },
        {
          key: "mapQuery",
          label: "Map location",
          hint: "Place name or 'lat,lng' used for the Google Maps embed.",
        },
      ]}
    />
  );
}

export function SocialEditor() {
  const [v, set] = useSite("social");
  return (
    <ObjectEditor
      value={v}
      onSave={set}
      fields={[
        { key: "instagram", label: "Instagram URL", type: "url" },
        { key: "facebook", label: "Facebook URL", type: "url" },
        { key: "youtube", label: "YouTube URL", type: "url" },
      ]}
    />
  );
}

export function SettingsEditor() {
  const [v, set] = useSite("settings");
  const { reset } = useContent();
  return (
    <div className="space-y-6">
      <ObjectEditor
        value={v}
        onSave={set}
        fields={[
          { key: "siteName", label: "Site name" },
          { key: "tagline", label: "Tagline" },
          {
            key: "footerBlurb",
            label: "Footer paragraph",
            type: "textarea",
            hint: "Motivational paragraph about maths and learning, shown in the footer.",
          },
          {
            key: "marqueeSpeed",
            label: "Alumni marquee duration (seconds)",
            type: "number",
            hint: "Base duration at desktop width; narrow screens automatically run slower.",
          },
        ]}
      />
      <div className="rounded-xl border border-destructive/30 bg-card p-6">
        <h3 className="font-bold">{hasSupabaseEnv() ? "Reset local view" : "Reset demo data"}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {hasSupabaseEnv()
            ? "Reloads default content in this browser view only. It does not delete Supabase data."
            : "Restores all content to the original defaults in this browser."}
        </p>
        <button
          onClick={() => {
            reset();
            toast.success(hasSupabaseEnv() ? "Local view reset" : "Demo data reset");
          }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-destructive px-4 py-2 text-sm font-semibold text-destructive"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
      </div>
    </div>
  );
}

export function GalleryManager() {
  const { content, update } = useContent();
  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    try {
      const items = await Promise.all(
        [...files].map(async (f) => ({
          id: uid(),
          name: f.name,
          url: await uploadMediaFile(f),
          addedAt: new Date().toISOString().slice(0, 10),
        })),
      );
      update((s) => ({ ...s, media: [...items, ...s.media] }));
      toast.success(`${items.length} photo(s) added to gallery`);
    } catch (err) {
      console.error("Gallery upload failed:", err);
      toast.error("Upload failed. Check Supabase Storage bucket/policies.");
    }
  };
  return (
    <div>
      <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-input bg-card py-10 text-sm hover:border-brand">
        <Upload className="h-6 w-6 text-brand" />
        <span className="font-semibold">Upload gallery photos</span>
        <span className="text-xs text-muted-foreground">
          {hasSupabaseEnv()
            ? "Uploaded to Supabase Storage and shown in the public Gallery"
            : "Stored in this browser only (demo)"}
        </span>
        <input
          type="file"
          multiple
          accept="image/*"
          className="sr-only"
          onChange={(e) => add(e.target.files)}
        />
      </label>
      <div className="mt-6 grid gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {content.media.map((m) => (
          <figure key={m.id} className="overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={m.url}
              alt={m.name}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between gap-2 p-3">
              <span className="min-w-0 truncate text-xs font-medium">{m.name}</span>
              <span className="flex shrink-0">
                <button
                  aria-label="Copy URL"
                  onClick={() => {
                    navigator.clipboard.writeText(m.url);
                    toast.success("URL copied");
                  }}
                  className="rounded p-1.5 hover:bg-surface"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  aria-label="Delete"
                  onClick={() =>
                    update((s) => ({ ...s, media: s.media.filter((x) => x.id !== m.id) }))
                  }
                  className="rounded p-1.5 text-destructive hover:bg-surface"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

function previewMessage(message: string, max = 72) {
  const clean = message.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).trimEnd()}...`;
}

function contactValue(e: Enquiry) {
  return e.email || e.phone || "No contact provided";
}

export function EnquiryManager() {
  const { content, update } = useContent();
  const [selected, setSelected] = useState<Enquiry | null>(null);

  const remove = (id: string) => {
    update((s) => ({ ...s, enquiries: s.enquiries.filter((x) => x.id !== id) }));
    setSelected((current) => (current?.id === id ? null : current));
  };

  if (content.enquiries.length === 0)
    return (
      <div className="rounded-xl border border-dashed border-border bg-card py-16 text-center text-muted-foreground">
        <Inbox className="mx-auto h-8 w-8" />
        <p className="mt-3 text-sm">
          No enquiries yet. Submissions from the Contact page appear here.
        </p>
        <a
          href="/contact"
          target="_blank"
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand"
        >
          Open contact page <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Message</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {content.enquiries.map((e) => (
                <tr
                  key={e.id}
                  className="cursor-pointer border-t border-border align-top transition hover:bg-surface/60"
                  onClick={() => setSelected(e)}
                >
                  <td className="px-4 py-4">
                    <p className="font-semibold text-foreground">{contactValue(e)}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {e.name || "Unknown sender"}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="max-w-md rounded-lg bg-surface px-3 py-2 text-sm text-foreground">
                      {previewMessage(e.message)}
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-muted-foreground">
                    {new Date(e.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-4">
                    <button
                      aria-label="Delete enquiry"
                      onClick={(event) => {
                        event.stopPropagation();
                        remove(e.id);
                      }}
                      className="rounded-md p-2 text-destructive transition hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Enquiry details"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Enquiry</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold">
                  {selected.name || "Unknown sender"}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Received {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                aria-label="Close enquiry details"
                onClick={() => setSelected(null)}
                className="rounded-md p-2 text-muted-foreground transition hover:bg-surface hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Message
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {selected.message}
                </p>
              </div>

              <div className="rounded-xl border border-border p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Contact details
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {selected.email ? (
                    <a
                      href={`mailto:${selected.email}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
                    >
                      <Mail className="h-4 w-4" />
                      {selected.email}
                    </a>
                  ) : null}
                  {selected.phone ? (
                    <a
                      href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-brand hover:text-brand"
                    >
                      <Phone className="h-4 w-4" />
                      {selected.phone}
                    </a>
                  ) : null}
                  {!selected.email && !selected.phone ? (
                    <p className="text-sm text-muted-foreground">No contact details provided.</p>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => remove(selected.id)}
                className="inline-flex items-center gap-2 rounded-full border border-destructive/30 px-4 py-2 text-sm font-semibold text-destructive transition hover:bg-destructive/10"
              >
                <Trash2 className="h-4 w-4" />
                Delete enquiry
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
