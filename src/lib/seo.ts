export const siteUrl = "https://v2classeshsr.com";
export const siteName = "V2 Classes";
export const defaultOgImage = `${siteUrl}/og-image.png`;
export const siteDescription =
  "V2 Classes is a mathematics coaching institute in Sector 13, Hisar, Haryana, guiding students since 2000.";

type SeoInput = {
  title: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function absoluteUrl(path: string) {
  if (!path || path === "/") return `${siteUrl}/`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function seoMeta({
  title,
  description = siteDescription,
  path,
  image = defaultOgImage,
  type = "website",
  noindex = false,
}: SeoInput) {
  const url = absoluteUrl(path);
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: siteName },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ] as Array<Record<string, string>>;
  if (noindex) meta.push({ name: "robots", content: "noindex,nofollow" });
  return meta;
}

export function canonicalLink(path: string) {
  return { rel: "canonical", href: absoluteUrl(path) } as const;
}

export function jsonLd(schema: unknown) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(schema),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${siteUrl}/#organization`,
  name: "V2 Classes",
  alternateName: "V2 Classes Hisar",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicon.svg`,
  image: defaultOgImage,
  description: siteDescription,
  foundingDate: "2000",
  telephone: "+919896268600",
  email: "contact@v2classeshsr.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "50, Shopping Complex, MDR108, Sector 13",
    addressLocality: "Hisar",
    addressRegion: "Haryana",
    postalCode: "125005",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 29.1492, longitude: 75.7217 },
  areaServed: { "@type": "City", name: "Hisar" },
  knowsAbout: ["Mathematics", "Coaching", "Board exam preparation"],
  sameAs: [],
};

export const contactInfo = {
  phone: "+919896268600",
  whatsapp: "919896268600",
  region: "Haryana",
  postalCode: "125005",
  country: "IN",
};
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: `${siteUrl}/`,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en-IN",
};

export function webPageSchema({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description?: string;
  path: string;
  type?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description: description ?? siteDescription,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
