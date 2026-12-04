import { z } from "zod";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { hasSupabaseEnv } from "@/lib/supabase/env";

const phoneSchema = z
  .string()
  .trim()
  .refine((v) => v === "" || /^[+\d][\d\s-]{8,15}$/.test(v), "Enter a valid phone number");

const emailSchema = z
  .string()
  .trim()
  .refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email")
  .max(255, "Email is too long");

export const enquirySchema = z
  .object({
    // Name is optional: minimal forms (e.g. the homepage "Contact Now" block)
    // only ask for an email. submitEnquiry() derives a display name for them.
    name: z.string().trim().max(100, "Name is too long"),
    phone: phoneSchema,
    email: emailSchema,
    message: z
      .string()
      .trim()
      .min(10, "Message should be at least 10 characters")
      .max(1000, "Message is too long"),
  })
  .superRefine((data, ctx) => {
    if (!data.phone && !data.email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["phone"],
        message: "Provide a phone number or email",
      });
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Provide a phone number or email",
      });
    }
  });
export type EnquiryInput = z.infer<typeof enquirySchema>;

/**
 * Build a display name for senders who were never asked for one.
 * Falls back through the email local part, then a neutral label, so the row
 * always satisfies the `name` length rule in the database policy.
 */
export function resolveEnquiryName(name: string, email: string, phone: string): string {
  const given = name.trim();
  if (given.length >= 2) return given.slice(0, 100);
  const local = (email.split("@")[0] ?? "").trim();
  if (local.length >= 2) return local.slice(0, 100);
  if (phone.trim().length >= 2) return "Website enquiry";
  return "Website enquiry";
}

export type SubmitResult =
  { ok: true; id?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function submitEnquiry(input: EnquiryInput): Promise<SubmitResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
  }

  const name = resolveEnquiryName(parsed.data.name, parsed.data.email, parsed.data.phone);

  if (hasSupabaseEnv()) {
    const supabase = getSupabaseBrowserClient();
    const id = Math.random().toString(36).slice(2, 10);
    const { error } = await supabase.from("enquiries").insert({
      id,
      name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      message: parsed.data.message,
      status: "new",
    });
    if (error) {
      console.error("Failed to submit enquiry:", error);
      return { ok: false, error: "Could not submit your enquiry. Please try again." };
    }
    return { ok: true, id };
  }

  await new Promise((r) => setTimeout(r, 900));
  return { ok: true };
}
