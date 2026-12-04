// Content models. Shaped to map 1:1 onto future database tables (one type = one table).
export type PublishState = "draft" | "published";

export interface Achievement {
  id: string;
  featured: boolean;
  name: string;
  photo: string; // URL or empty string
  exam: string;
  achievement: string;
  extraField: string;
  status: PublishState;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  shortBio: string;
  longBio: string;
  photo: string;
  order: number;
  status: PublishState;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  isPlaceholder: boolean;
  status: PublishState;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
  status: "new" | "contacted" | "closed";
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  addedAt: string;
}

/** "Real Numbers" impact bar item. */
export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix: string;
};

/** Review shown in the homepage testimonials section. */
export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
};

/** Candid photo for the "Moments with Sir" slideshow. */
export type Moment = {
  id: string;
  url: string;
  caption: string;
};

/** College/institute thumbnail for "Our Students Are Studying In". */
export type Institute = {
  id: string;
  name: string;
  logo: string;
};

/** FAQ entry (About page). */
export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** Expandable "Why V2" accordion row. */
export type AccordionItem = {
  id: string;
  title: string;
  body: string;
};

export interface SiteContent {
  home: {
    eyebrow: string;
    heading: string;
    quote: string;
    quoteAuthor: string;
    intro: string;
    heroPhoto: string;
    heroLabel: string;
    heroBackground: string;
    statsTitle: string;
    stats: Stat[];
    testimonialsTitle: string;
    testimonials: Testimonial[];
    momentsTitle: string;
    moments: Moment[];
    institutesTitle: string;
    institutes: Institute[];
    contactTitle: string;
    contactBlurb: string;
  };
  about: {
    heading: string;
    intro: string;
    founded: string;
    philosophy: string;
    location: string;
    founderJourney: string;
    beginnings: string;
    growth: string;
    values: { title: string; body: string }[];
    varun: {
      eyebrow: string;
      heading: string;
      intro: string;
      photo: string;
      cutout: boolean;
      qualifications: string;
      badges: string;
      accordions: AccordionItem[];
    };
    faqTitle: string;
    faq: FaqItem[];
  };
  walkthrough: {
    title: string;
    videoUrl: string;
    poster: string;
    caption: string;
  };
  contact: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    mapQuery: string;
    hours: string;
  };
  social: { instagram: string; facebook: string; youtube: string };
  settings: { siteName: string; tagline: string; footerBlurb: string; marqueeSpeed: number };
}

export interface ContentState {
  site: SiteContent;
  faculty: FacultyMember[];
  achievements: Achievement[];
  timeline: TimelineItem[];
  enquiries: Enquiry[];
  media: MediaItem[];
}
