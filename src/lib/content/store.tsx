import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { defaultContent } from "./defaults";
import { CONTENT_STORAGE_KEY, type ContentState } from "./types";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { hasSupabaseEnv } from "@/lib/supabase/env";
function toAppError(e: unknown) {
  if (e instanceof Error) return e;
  return new Error(typeof e === "string" ? e : "Something went wrong");
}

type Ctx = {
  content: ContentState;
  update: (fn: (prev: ContentState) => ContentState) => Promise<void> | void;
  reset: () => void;
  ready: boolean;
  source: "local" | "supabase";
};

const ContentContext = createContext<Ctx | null>(null);
const LEGACY_STORAGE_KEY = "v2-content-v1";
const BUCKET = "v2-media";

type Row = Record<string, unknown>;

/** Maps DB snake_case rows to the camelCase shapes the site already uses. */
function mapFaculty(r: Row): ContentState["faculty"][number] {
  return {
    id: r["id"] as string,
    name: (r["name"] as string) ?? "",
    role: (r["role"] as string) ?? "",
    focus: (r["focus"] as string) ?? "",
    shortBio: (r["short_bio"] as string) ?? "",
    longBio: (r["long_bio"] as string) ?? "",
    photo: (r["photo"] as string) ?? "",
    order: Number(r["display_order"] ?? 0),
    status: (r["status"] as "published" | "draft") ?? "published",
  };
}
function mapAchievement(r: Row): ContentState["achievements"][number] {
  return {
    id: r["id"] as string,
    name: (r["name"] as string) ?? "",
    exam: (r["exam"] as string) ?? "",
    achievement: (r["achievement"] as string) ?? "",
    extraField: (r["extra_field"] as string) ?? "",
    year: Number(r["year"] ?? new Date().getFullYear()),
    category: (r["category"] as string) ?? "competitive",
    photo: (r["photo"] as string) ?? "",
    status: (r["status"] as "published" | "draft") ?? "published",
    isSample: Boolean(r["is_sample"]),
  };
}
function mapTimeline(r: Row): ContentState["timeline"][number] {
  return {
    id: r["id"] as string,
    year: Number(r["year"] ?? new Date().getFullYear()),
    title: (r["title"] as string) ?? "",
    description: (r["description"] as string) ?? "",
    photo: (r["photo"] as string) ?? "",
    status: (r["status"] as "published" | "draft") ?? "published",
  };
}
function mapMedia(r: Row): ContentState["media"][number] {
  return {
    id: r["id"] as string,
    name: (r["name"] as string) ?? "",
    type: (r["type"] as "image" | "video") ?? "image",
    url: (r["url"] as string) ?? "",
    createdAt: (r["created_at"] as string) ?? new Date().toISOString(),
  };
}
function mapEnquiry(r: Row): ContentState["enquiries"][number] {
  return {
    id: r["id"] as string,
    name: (r["name"] as string) ?? "",
    phone: (r["phone"] as string) ?? "",
    email: (r["email"] as string) ?? "",
    message: (r["message"] as string) ?? "",
    createdAt: (r["created_at"] as string) ?? new Date().toISOString(),
    status: (r["status"] as "new" | "contacted" | "closed") ?? "new",
  };
}

function emptySite(): ContentState["site"] {
  return JSON.parse(JSON.stringify(defaultContent.site)) as ContentState["site"];
}

function mapSite(
  rows: Row[] | null,
): Pick<
  ContentState["site"],
  "home" | "about" | "contact" | "social" | "settings" | "walkthrough"
> {
  const base = emptySite();
  const map = new Map((rows ?? []).map((r) => [r["key"] as string, (r["data"] as object) ?? {}]));
  return {
    home: { ...base.home, ...(map.get("home") as object) },
    about: { ...base.about, ...(map.get("about") as object) },
    contact: { ...base.contact, ...(map.get("contact") as object) },
    social: { ...base.social, ...(map.get("social") as object) },
    settings: { ...base.settings, ...(map.get("settings") as object) },
    walkthrough: { ...base.walkthrough, ...(map.get("walkthrough") as object) },
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Deep-merges stored content over defaults so new keys survive old caches. */
function mergeSite(stored: unknown): ContentState["site"] {
  const base = emptySite();
  if (!isObject(stored)) return base;
  const out = base as unknown as Record<string, unknown>;
  for (const key of Object.keys(base) as Array<keyof ContentState["site"]>) {
    const defVal = base[key];
    const storedVal = stored[key];
    if (isObject(defVal) && isObject(storedVal)) {
      out[key] = { ...defVal, ...storedVal };
    } else if (storedVal !== undefined) {
      out[key] = storedVal;
    }
  }
  return out as unknown as ContentState["site"];
}

function mergeState(stored: unknown): ContentState {
  if (!isObject(stored)) return defaultContent;
  return {
    ...defaultContent,
    ...(stored as Partial<ContentState>),
    site: mergeSite(stored["site"]),
  };
}

function loadLocal(): ContentState {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) {
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        const merged = mergeState(JSON.parse(legacy));
        localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(merged));
        return merged;
      }
      return defaultContent;
    }
    return mergeState(JSON.parse(raw));
  } catch {
    return defaultContent;
  }
}
function saveLocal(s: ContentState) {
  try {
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(s));
  } catch (err) {
    console.error("Failed to save content to localStorage:", err);
    toast.error("Changes could not be saved in this browser.");
  }
}

async function loadSupabase(): Promise<ContentState> {
  const supabase = getSupabaseBrowserClient();
  const [siteRes, facRes, achRes, tlRes, mediaRes, enqRes] = await Promise.all([
    supabase.from("site_content").select("key,data"),
    supabase.from("faculty").select("*").order("display_order", { ascending: true }),
    supabase.from("achievements").select("*").order("year", { ascending: false }),
    supabase.from("timeline").select("*").order("year", { ascending: true }),
    supabase.from("media").select("*").order("created_at", { ascending: false }),
    supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
  ]);

  // If site_content is missing (migrations not applied), fall back gracefully.
  const site = siteRes.error ? defaultContent.site : mapSite(siteRes.data as Row[]);

  return {
    site,
    faculty: facRes.error ? defaultContent.faculty : ((facRes.data ?? []) as Row[]).map(mapFaculty),
    achievements: achRes.error
      ? defaultContent.achievements
      : ((achRes.data ?? []) as Row[]).map(mapAchievement),
    timeline: tlRes.error
      ? defaultContent.timeline
      : ((tlRes.data ?? []) as Row[]).map(mapTimeline),
    media: mediaRes.error ? defaultContent.media : ((mediaRes.data ?? []) as Row[]).map(mapMedia),
    enquiries: enqRes.error
      ? defaultContent.enquiries
      : ((enqRes.data ?? []) as Row[]).map(mapEnquiry),
  };
}

function changed<T>(prev: T[], next: T[], id: (x: T) => string) {
  const p = new Map(prev.map((x) => [id(x), x]));
  const n = new Map(next.map((x) => [id(x), x]));
  const upserts = next.filter((x) => JSON.stringify(p.get(id(x))) !== JSON.stringify(x));
  const deletes = prev.filter((x) => !n.has(id(x))).map((x) => id(x));
  return { upserts, deletes };
}

async function uploadDataUrl(name: string, dataUrl: string): Promise<string> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const ext = (name.split(".").pop() || "bin").toLowerCase();
  const path = `${crypto.randomUUID()}.${ext}`;
  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
    contentType: blob.type || "application/octet-stream",
    upsert: false,
  });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

async function ensureMediaUrl(item: ContentState["media"][number]) {
  if (!item.url.startsWith("data:")) return item.url;
  try {
    return await uploadDataUrl(item.name, item.url);
  } catch {
    // Keep local data URL as a fallback rather than failing the whole save.
    return item.url;
  }
}

async function persistDiff(prev: ContentState, next: ContentState) {
  const supabase = getSupabaseBrowserClient();

  // Site content rows
  const siteKeys = ["home", "about", "contact", "settings", "walkthrough"] as const;
  for (const key of siteKeys) {
    if (JSON.stringify(prev.site[key]) !== JSON.stringify(next.site[key])) {
      const { error } = await supabase
        .from("site_content")
        .upsert({ key, data: next.site[key] }, { onConflict: "key" });
      if (error) throw error;
    }
  }

  // Faculty
  {
    const { upserts, deletes } = changed(prev.faculty, next.faculty, (x) => x.id);
    if (deletes.length) {
      const { error } = await supabase.from("faculty").delete().in("id", deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const rows = upserts.map((f) => ({
        id: f.id,
        name: f.name,
        role: f.role,
        focus: f.focus,
        short_bio: f.shortBio,
        long_bio: f.longBio,
        photo: f.photo,
        display_order: f.order,
        status: f.status,
      }));
      const { error } = await supabase.from("faculty").upsert(rows, { onConflict: "id" });
      if (error) throw error;
    }
  }

  // Achievements
  {
    const { upserts, deletes } = changed(prev.achievements, next.achievements, (x) => x.id);
    if (deletes.length) {
      const { error } = await supabase.from("achievements").delete().in("id", deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const rows = upserts.map((a) => ({
        id: a.id,
        name: a.name,
        exam: a.exam,
        achievement: a.achievement,
        extra_field: a.extraField,
        year: a.year,
        category: a.category,
        photo: a.photo,
        status: a.status,
        is_sample: a.isSample ?? false,
      }));
      const { error } = await supabase.from("achievements").upsert(rows, { onConflict: "id" });
      if (error) throw error;
    }
  }

  // Timeline
  {
    const { upserts, deletes } = changed(prev.timeline, next.timeline, (x) => x.id);
    if (deletes.length) {
      const { error } = await supabase.from("timeline").delete().in("id", deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const rows = upserts.map((t) => ({
        id: t.id,
        year: t.year,
        title: t.title,
        description: t.description,
        photo: t.photo,
        status: t.status,
      }));
      const { error } = await supabase.from("timeline").upsert(rows, { onConflict: "id" });
      if (error) throw error;
    }
  }

  // Media (upload data: URLs to Storage first)
  {
    const { upserts, deletes } = changed(prev.media, next.media, (x) => x.id);
    // Best-effort storage cleanup for deleted Supabase-hosted files.
    const deletedItems = prev.media.filter((m) => deletes.includes(m.id));
    for (const m of deletedItems) {
      const marker = `/object/public/${BUCKET}/`;
      const idx = m.url.indexOf(marker);
      if (idx >= 0) {
        const objectPath = m.url.slice(idx + marker.length);
        const { error } = await supabase.storage.from(BUCKET).remove([objectPath]);
        if (error) console.error("Failed to delete media:", error);
      }
    }
    if (deletes.length) {
      const { error } = await supabase.from("media").delete().in("id", deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const rows = [] as Row[];
      for (const m of upserts) {
        rows.push({
          id: m.id,
          name: m.name,
          type: m.type,
          url: await ensureMediaUrl(m),
          created_at: m.createdAt,
        });
      }
      const { error } = await supabase.from("media").upsert(rows, { onConflict: "id" });
      if (error) throw error;
    }
  }

  // Enquiries (status changes / deletes from admin)
  {
    const { upserts, deletes } = changed(prev.enquiries, next.enquiries, (x) => x.id);
    if (deletes.length) {
      const { error } = await supabase.from("enquiries").delete().in("id", deletes);
      if (error) throw error;
    }
    if (upserts.length) {
      const rows = upserts.map((e) => ({
        id: e.id,
        name: e.name,
        phone: e.phone,
        email: e.email,
        message: e.message,
        created_at: e.createdAt,
        status: e.status,
      }));
      const { error } = await supabase.from("enquiries").upsert(rows, { onConflict: "id" });
      if (error) throw error;
    }
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ContentState>(defaultContent);
  const [ready, setReady] = useState(false);
  const source: "local" | "supabase" = hasSupabaseEnv() ? "supabase" : "local";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const loaded = source === "supabase" ? await loadSupabase() : loadLocal();
        if (!cancelled) {
          setContent(loaded);
          setReady(true);
        }
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          if (source === "local") setContent(loadLocal());
          toast.error("Could not load the latest content.");
          setReady(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [source]);

  const update = useCallback(
    async (fn: (prev: ContentState) => ContentState) => {
      let previous!: ContentState;
      let next!: ContentState;
      // Compute next from the latest committed state to avoid lost updates.
      setContent((prev) => {
        previous = prev;
        next = fn(prev);
        return next;
      });
      try {
        if (source === "supabase") await persistDiff(previous, next);
        else saveLocal(next);
      } catch (e) {
        console.error(e);
        setContent(previous);
        const err = toAppError(e);
        toast.error(err.message);
        throw err;
      }
    },
    [source],
  );

  const reset = useCallback(() => {
    setContent(defaultContent);
    if (source === "local") {
      try {
        localStorage.removeItem(CONTENT_STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch {
        /* ignore */
      }
    }
  }, [source]);

  const value = useMemo(
    () => ({ content, update, reset, ready, source }),
    [content, update, reset, ready, source],
  );
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside ContentProvider");
  return ctx;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
