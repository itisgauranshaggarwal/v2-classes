import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { useContent, uid } from "@/lib/content/store";
import { resolveEnquiryName, submitEnquiry } from "@/lib/enquiries";
import { Editable } from "./Editable";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<"email" | "message", string>>;

/**
 * Homepage "Contact Now" — deliberately frictionless: email + message only.
 * The sender's display name is derived from the email address.
 */
export function ContactNow() {
  const { content, update } = useContent();
  const { contactTitle, contactBlurb } = content.site.home;
  const { contact } = content.site;

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid email";
    if (message.trim().length < 10) next.message = "Message should be at least 10 characters";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setState("sending");
    try {
      const res = await submitEnquiry({
        name: "",
        phone: "",
        email: email.trim(),
        message: message.trim(),
      });
      if (!res.ok) throw new Error(res.error);

      const name = resolveEnquiryName("", email.trim(), "");
      update((s) => ({
        ...s,
        enquiries: [
          {
            id: res.id ?? uid(),
            name,
            phone: "",
            email: email.trim(),
            message: message.trim(),
            createdAt: new Date().toISOString(),
            status: "new",
          },
          ...s.enquiries,
        ],
      }));
      setState("done");
      setEmail("");
      setMessage("");
    } catch {
      setState("idle");
      toast.error("Couldn't send your message. Please try again or call us.");
    }
  };

  const inputCls =
    "w-full rounded-[3px] border border-input bg-band-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-ring/20";

  return (
    <section className="bg-band-cool py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <h2 className="display-lg">
            <Editable text={contactTitle} />
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            <Editable text={contactBlurb} />
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            {contact.phone ? (
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="font-medium text-foreground underline-offset-4 hover:text-brand hover:underline"
                >
                  {contact.phone}
                </a>
              </li>
            ) : null}
            {contact.address ? (
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                <span className="text-foreground/85">{contact.address}</span>
              </li>
            ) : null}
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
              <span className="text-foreground/85">WhatsApp replies within one working day.</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-[3px] border border-border bg-band-white p-6 md:p-8">
            {state === "done" ? (
              <div className="flex min-h-64 flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-10 w-10 text-brand" aria-hidden />
                <p className="mt-4 font-display text-lg font-bold">Message sent</p>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Thanks — we have your note and will reply to {email || "your email"} shortly.
                </p>
                <button type="button" className="btn-ghost mt-5" onClick={() => setState("idle")}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="cn-email" className="block text-sm font-semibold">
                    Email
                  </label>
                  <input
                    id="cn-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 ${inputCls}`}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-destructive" role="alert">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="cn-message" className="block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    id="cn-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Which class, and what would you like to know?"
                    className={`mt-2 ${inputCls}`}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-destructive" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button type="submit" disabled={state === "sending"} className="btn-brand w-full">
                  {state === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4" /> Submit
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
