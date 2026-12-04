import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { AlumniMarquee } from "@/components/site/AlumniMarquee";
import { ContactNow } from "@/components/site/ContactNow";
import { FacultyCard } from "@/components/site/FacultyCard";
import { GalleryStrip } from "@/components/site/GalleryStrip";
import { Hero } from "@/components/site/Hero";
import { InstitutesStrip } from "@/components/site/InstitutesStrip";
import { MeetVarun } from "@/components/site/MeetVarun";
import { MomentsSlideshow } from "@/components/site/MomentsSlideshow";
import { Reveal } from "@/components/site/Reveal";
import { StatsBar } from "@/components/site/StatsBar";
import { Testimonials } from "@/components/site/Testimonials";
import { Walkthrough } from "@/components/site/Walkthrough";
import {
  absoluteUrl,
  breadcrumbSchema,
  canonicalLink,
  defaultOgImage,
  jsonLd,
  organizationSchema,
  seoMeta,
  webPageSchema,
  websiteSchema,
} from "@/lib/seo";

const title = "V2 Classes Hisar | Mathematics Coaching Institute";
const description =
  "V2 Classes is a mathematics coaching institute in Sector 13, Hisar, Haryana, guiding students since 2000. Learn with Varun Sir and the V2 faculty.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: seoMeta({ title, description, path: "/", image: defaultOgImage }),
    links: [canonicalLink("/")],
    scripts: [
      jsonLd(organizationSchema),
      jsonLd(websiteSchema),
      jsonLd(webPageSchema({ name: title, description, path: "/" })),
      jsonLd(breadcrumbSchema([{ name: "Home", path: "/" }])),
    ],
  }),
  component: Home,
});

function Home() {
  const { content } = useContent();
  const { about } = content.site;
  const faculty = content.faculty
    .filter((f) => f.status === "published")
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {/* ── Hero (header floats over it) ─────────────────────── */}
      <Hero />

      {/* ── Meet Varun Sir + Why V2 ─────────────────────────── */}
      <MeetVarun />

      {/* ── Real Numbers + a random gallery strip ───────────── */}
      <div className="bg-band-cool">
        <StatsBar />
        <GalleryStrip className="pb-16 md:pb-20" />
      </div>

      {/* ── Walkthrough video ───────────────────────────────── */}
      <Walkthrough />

      {/* ── Moments with Sir ────────────────────────────────── */}
      <MomentsSlideshow />

      {/* ── About + faculty ─────────────────────────────────── */}
      <section aria-labelledby="about-title" className="bg-band-cool py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="eyebrow">About V2 Classes</p>
            <h2 id="about-title" className="display-lg mt-4">
              {about.heading}
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {about.intro}
            </p>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-border bg-border">
              <div className="bg-band-white p-6">
                <dt className="text-xs tracking-widest text-muted-foreground uppercase">Founded</dt>
                <dd className="mt-2 font-display text-5xl font-extrabold text-brand">
                  {about.founded}
                </dd>
              </div>
              <div className="bg-band-white p-6">
                <dt className="text-xs tracking-widest text-muted-foreground uppercase">
                  Location
                </dt>
                <dd className="mt-2 flex gap-2 font-display text-lg font-bold">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  {about.location}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={80} className="lg:pt-24">
            <p className="mb-5 text-sm font-semibold text-muted-foreground">The faculty</p>
            <div className="space-y-4">
              {faculty.map((f, i) => (
                <FacultyCard key={f.id} f={f} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Alumni ticker + institutes ──────────────────────── */}
      <section aria-labelledby="alumni-title" className="bg-background pt-20 pb-4 md:pt-28">
        <div className="container-x mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Alumni achievements</p>
            <h2 id="alumni-title" className="mt-3 text-3xl font-extrabold md:text-5xl">
              Results that speak.
            </h2>
          </div>
          <Link to="/alumni" className="btn-ghost self-start sm:self-auto">
            Full archive <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <AlumniMarquee />
      </section>

      <InstitutesStrip />

      {/* ── Second random gallery strip ─────────────────────── */}
      <GalleryStrip className="bg-band-warm py-16 md:py-20" />

      {/* ── Testimonials ────────────────────────────────────── */}
      <Testimonials />

      {/* ── Contact Now ─────────────────────────────────────── */}
      <ContactNow />
    </>
  );
}
