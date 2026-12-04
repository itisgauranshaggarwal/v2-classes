import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { Logo } from "./Logo";
import { Editable } from "./Editable";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/alumni", label: "Alumni" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
] as const;

/** Fully admin-editable footer: blurb, quick links, contact info, copyright, credit. */
export function SiteFooter() {
  const { content } = useContent();
  const { contact, social, settings } = content.site;
  const year = new Date().getFullYear();

  const socials = [
    { href: social.instagram, label: "Instagram", Icon: Instagram },
    { href: social.facebook, label: "Facebook", Icon: Facebook },
    { href: social.youtube, label: "YouTube", Icon: Youtube },
  ].filter((s) => s.href);

  return (
    <footer className="mt-32 bg-ink text-primary-foreground">
      <div className="container-x grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1.2fr]">
        {/* Brand + motivational paragraph */}
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[3px] bg-primary-foreground">
              <Logo className="h-8 w-8" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg font-extrabold leading-none">
                {settings.siteName}
              </p>
              <p className="mt-1.5 truncate text-[11px] opacity-55">{settings.tagline}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed opacity-75">
            <Editable text={settings.footerBlurb} />
          </p>

          {socials.length > 0 ? (
            <div className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/20 transition hover:border-brand hover:bg-brand"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        {/* Quick links */}
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <span className="eyebrow !text-primary-foreground/50">Explore</span>
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="w-fit opacity-80 transition hover:opacity-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact info */}
        <div className="flex flex-col gap-4 text-sm">
          <span className="eyebrow !text-primary-foreground/50">Visit &amp; Call</span>
          {contact.address ? (
            <p className="flex gap-3 opacity-80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {contact.address}
            </p>
          ) : null}
          {contact.phone ? (
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="flex gap-3 opacity-80 transition hover:opacity-100"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              {contact.phone}
            </a>
          ) : null}
          {contact.email ? (
            <p className="flex gap-3 opacity-80">
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <Editable text={contact.email} />
            </p>
          ) : null}
          {contact.whatsapp ? (
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 self-start font-semibold underline decoration-primary-foreground/30 decoration-2 underline-offset-4 transition hover:decoration-brand"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Chat on WhatsApp
            </a>
          ) : null}
        </div>
      </div>

      {/* Copyright + developer credit */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <span>
            © {year} {settings.siteName}. All rights reserved.
          </span>
          <span className="text-white/45">
            <a
              href="mailto:itisgauranshaggarwal@gmail.com"
              className="underline-offset-4 transition hover:text-white hover:underline"
            >
              Made by Gauransh Aggarwal
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
