import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useContent } from "@/lib/content/store";
import { Logo } from "./Logo";
import { Wordmark } from "./Wordmark";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/alumni", label: "Alumni" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

/**
 * Thin utility bar (icon + address + phone) above a navigation bar that sits
 * transparently over the homepage hero and turns solid on scroll.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { content } = useContent();
  const { address, phone } = content.site.contact;
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isHome = pathname === "/";
  const solid = scrolled || open || !isHome;
  const overHero = !solid;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const telHref = phone ? `tel:${phone.replace(/\s/g, "")}` : "";

  return (
    <header
      className={`${isHome ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 transition-colors duration-300`}
    >
      {/* ── Utility bar ─────────────────────────────────────── */}
      <div className="border-b border-brand/45 bg-ink text-white/70">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[11px] md:text-xs">
          <Link
            to="/"
            aria-label="V2 Classes home"
            className="grid h-5 w-5 shrink-0 place-items-center rounded-[2px] bg-white transition hover:bg-brand-soft"
          >
            <Logo className="h-3.5 w-3.5" />
          </Link>

          <div className="flex min-w-0 items-center gap-4">
            {address ? (
              <span className="hidden min-w-0 items-center gap-1.5 sm:flex">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden />
                <span className="truncate">{address}</span>
              </span>
            ) : null}
            {phone ? (
              <a
                href={telHref}
                className="flex shrink-0 items-center gap-1.5 font-semibold text-white underline-offset-2 transition hover:text-brand-soft hover:underline"
              >
                <Phone className="h-3.5 w-3.5 text-brand" aria-hidden />
                {phone}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* ── Main navigation ─────────────────────────────────── */}
      <div
        className={`transition-all duration-300 ${
          overHero ? "bg-transparent" : "border-b border-border bg-background/90 backdrop-blur-xl"
        }`}
      >
        <div className="container-x flex h-18 items-center justify-between py-3">
          <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <Logo className={`h-9 w-9 shrink-0 ${overHero ? "brightness-0 invert" : ""}`} />
            <Wordmark className={`h-5 w-auto sm:h-6 ${overHero ? "brightness-0 invert" : ""}`} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                className={`group relative px-4 py-2 text-sm font-medium transition-colors ${
                  overHero
                    ? "text-white/85 hover:text-white data-[status=active]:text-white"
                    : "text-muted-foreground hover:text-foreground data-[status=active]:text-foreground"
                }`}
              >
                {n.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-50 group-data-[status=active]:scale-x-100 ${
                    overHero ? "bg-white" : "bg-brand"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <button
            className={`grid h-11 w-11 place-items-center rounded-md border transition-colors md:hidden ${
              overHero ? "border-white/45 text-white" : "border-border"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <nav
            aria-label="Mobile"
            className="animate-rise border-t border-border bg-background md:hidden"
          >
            <div className="container-x flex flex-col py-4">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-4 font-display text-2xl font-bold text-muted-foreground data-[status=active]:text-brand"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
