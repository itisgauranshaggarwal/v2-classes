import { createFileRoute } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useContent } from "@/lib/content/store";
import { Editable } from "@/components/site/Editable";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
/* classroom placeholder photos removed — Gallery section now showcases photos */
import {
  absoluteUrl,
  breadcrumbSchema,
  canonicalLink,
  jsonLd,
  organizationSchema,
  seoMeta,
  siteUrl,
  webPageSchema,
} from "@/lib/seo";

const title = "About V2 Classes Hisar | Faculty & Institute Story";
const description =
  "Learn about V2 Classes, a mathematics coaching institute in Sector 13, Hisar founded in 2000. Meet Varun Sir and the faculty guiding students to stronger concepts.";

const facultySchema = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Varun Sir",
    jobTitle: "Founder & Mathematics Educator",
    description: "Founder of V2 Classes. Teaches mathematics and guides students academically.",
    worksFor: { "@id": `${siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sunny Sir",
    jobTitle: "Faculty Member",
    worksFor: { "@id": `${siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vikas Sir",
    jobTitle: "Faculty Member",
    worksFor: { "@id": `${siteUrl}/#organization` },
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seoMeta({ title, description, path: "/about" }),
    links: [canonicalLink("/about")],
    scripts: [
      jsonLd(organizationSchema),
      jsonLd(webPageSchema({ name: title, description, path: "/about", type: "AboutPage" })),
      jsonLd(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]),
      ),
      ...facultySchema.map(jsonLd),
    ],
  }),
  component: About,
});

function Story({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-4 border-t border-border py-10 md:grid-cols-[10rem_1fr] md:gap-10">
      <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
        <span className="text-brand">{num}</span> / {title}
      </p>
      <p className="max-w-2xl text-lg leading-relaxed text-foreground/85">{children}</p>
    </div>
  );
}

function About() {
  const { content } = useContent();
  const { about } = content.site;
  const faculty = content.faculty
    .filter((f) => f.status === "published")
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero
        eyebrow="About V2 Classes"
        title={
          <>
            More than a class.
            <br />
            <span className="text-brand">A place to grow.</span>
          </>
        }
      >
        {about.intro}
      </PageHero>

      <article className="container-x mt-20">
        <Story num="01" title="The Journey">
          <Editable text={about.founderJourney} />
        </Story>
        <Story num="02" title="The Beginning">
          <Editable text={about.beginnings} />
        </Story>
        <Story num="03" title="Growth">
          <Editable text={about.growth} />
        </Story>
      </article>

      <section aria-labelledby="fac" className="bg-band-cool py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Faculty</p>
            <h2 id="fac" className="display-lg mt-4">
              The people behind V2.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {faculty.map((f) => (
              <Reveal key={f.id} variant="scale">
                <article className="card-elegant h-full overflow-hidden">
                  <div className="aspect-[4/5] bg-surface">
                    {f.photo ? (
                      <img
                        src={f.photo}
                        alt={f.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full place-items-center">
                        <div className="text-center">
                          <UserRound className="mx-auto h-10 w-10 text-muted-foreground" />
                          <span className="placeholder-tag mt-3">Photo to be added</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="eyebrow">{f.role}</p>
                    <h3 className="mt-2 text-2xl font-extrabold">{f.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">{f.focus}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {f.shortBio}
                    </p>
                    <p className="mt-3 text-sm">
                      <Editable text={f.longBio} />
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqList />
    </>
  );
}
