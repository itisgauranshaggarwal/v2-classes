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
 * Top utility bar: bright red, visible at top, fades/slides away on scroll.
 * Nav: transparent over the home hero, then transitions only after the hero.
 * Past hero on home: full nav tucks away and floating controls emerge.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { content } = useContent();
  const { address, phone } = content.site.contact;
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isHome = pathname === "/";
  const overHero = isHome && !pastHero && !open;
  const floating = isHome && pastHero && !open;

  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const threshold = Math.max(320, window.innerHeight * 0.82);
      setPastHero(y > threshold);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const telHref = phone ? `tel:${phone.replace(/\s/g, "")}` : "";

  return (
    <>
      {/* Utility bar — bright red. Fades/slides away on scroll, returns on scroll up. */}
      <div
        className={`fixed inset-x-0 top-0 z-[60] bg-brand text-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="container-x flex min-h-10 items-center justify-between gap-4 py-2 text-[11px] md:text-xs">
          <Link
            to="/"
            aria-label="V2 Classes home"
            className="flex items-center gap-2 font-semibold text-white/95"
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[2px] bg-white">
              <Logo className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline tracking-wide">V2 Classes</span>
          </Link>

          <div className="flex min-w-0 items-center gap-4 text-white/90">
            {address ? (
              <span className="hidden min-w-0 items-center gap-1.5 md:flex">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-white/80" aria-hidden />
                <span className="truncate">{address}</span>
              </span>
            ) : null}
            {phone ? (
              <a
                href={telHref}
                className="flex shrink-0 items-center gap-1.5 font-semibold text-white underline-offset-2 transition hover:text-white/80 hover:underline"
              >
                <Phone className="h-3.5 w-3.5 text-white/80" aria-hidden />
                {phone}
              </a>
            ) : null}
          </div>
        </div>
        <div className="h-px bg-white/20" aria-hidden />
      </div>

      {/* Spacer for non-home pages so fixed utility bar doesn't cover content */}
      {!isHome ? (
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "h-0" : "h-10"}`}
          aria-hidden
        />
      ) : null}

      <header
        className={`${isHome ? "fixed inset-x-0" : "sticky"} z-50 transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "top-0" : "top-10"
        }`}
      >
        {isHome ? (
          <>
            {/* Full nav — transparent over hero, tucks away when hero passes */}
            <div
              className={`origin-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                floating
                  ? "pointer-events-none max-h-0 -translate-y-8 overflow-hidden opacity-0"
                  : "max-h-28 translate-y-0 opacity-100"
              } ${overHero ? "bg-transparent" : "border-b border-border/80 bg-background/92 shadow-[0_1px_0_rgba(0,0,0,0.03)] backdrop-blur-xl"}`}
            >
              <div className="container-x flex h-18 items-center justify-between py-3">
                <Link
                  to="/"
                  className="flex min-w-0 items-center gap-3"
                  onClick={() => setOpen(false)}
                >
                  <Logo
                    className={`h-9 w-9 shrink-0 transition-all duration-500 ${overHero ? "brightness-0 invert" : ""}`}
                  />
                  <Wordmark
                    className={`h-5 w-auto transition-all duration-500 sm:h-6 ${overHero ? "brightness-0 invert" : ""}`}
                  />
                </Link>

                <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
                  {NAV.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      activeOptions={{ exact: true }}
                      className={`group relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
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
                  className={`grid h-11 w-11 place-items-center rounded-md border transition-all duration-300 md:hidden ${
                    overHero
                      ? "border-white/45 text-white hover:bg-white/10"
                      : "border-border bg-background/50 text-foreground hover:border-brand/40 hover:text-brand"
                  }`}
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  onClick={() => setOpen(!open)}
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Floating controls emerge after hero */}
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                floating ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
              }`}
            >
              <div className="container-x flex items-start justify-end pt-4 md:pt-5">
                <div className={`flex items-center gap-2 ${floating ? "pointer-events-auto" : ""}`}>
                  <nav
                    aria-label="Main compact"
                    className="hidden items-center gap-1 rounded-full border border-border/70 bg-background/92 px-2 py-1.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex"
                  >
                    {NAV.map((n) => (
                      <Link
                        key={n.to}
                        to={n.to}
                        activeOptions={{ exact: true }}
                        className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-brand-soft data-[status=active]:text-brand"
                      >
                        {n.label}
                      </Link>
                    ))}
                  </nav>
                  <button
                    className="grid h-11 w-11 place-items-center rounded-full border border-border/70 bg-background/95 text-foreground shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:border-brand/40 hover:text-brand md:hidden"
                    aria-label="Open menu"
                    aria-expanded={open}
                    onClick={() => setOpen(true)}
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="border-b border-border/80 bg-background/92 shadow-[0_1px_0_rgba(0,0,0,0.03)] backdrop-blur-xl">
            <div className="container-x flex h-18 items-center justify-between py-3">
              <Link
                to="/"
                className="flex min-w-0 items-center gap-3"
                onClick={() => setOpen(false)}
              >
                <Logo className="h-9 w-9 shrink-0" />
                <Wordmark className="h-5 w-auto sm:h-6" />
              </Link>

              <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
                {NAV.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    activeOptions={{ exact: true }}
                    className="group relative px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground data-[status=active]:text-foreground"
                  >
                    {n.label}
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-50 group-data-[status=active]:scale-x-100" />
                  </Link>
                ))}
              </nav>

              <button
                className="grid h-11 w-11 place-items-center rounded-md border border-border bg-background/50 text-foreground transition-all duration-300 hover:border-brand/40 hover:text-brand md:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        )}

        {open && (
          <nav
            aria-label="Mobile"
            className="animate-rise border-t border-border bg-background/96 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)] backdrop-blur-xl md:hidden"
          >
            <div className="container-x flex flex-col py-4">
              <div className="mb-2 flex justify-end">
                <button
                  className="grid h-10 w-10 place-items-center rounded-md border border-border text-foreground"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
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
      </header>
    </>
  );
}
