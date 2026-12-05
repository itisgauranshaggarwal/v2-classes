export type Status = "published" | "draft";

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  shortBio: string;
  longBio: string;
  photo: string;
  order: number;
  status: Status;
}

export interface Achievement {
  id: string;
  name: string;
  exam: string;
  achievement: string;
  extraField: string;
  year?: number;
  /** "board" or "competitive" (kept lowercase for stored data) */
  category?: string;
  photo: string;
  status: Status;
  isSample?: boolean;
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  year: number;
  title: string;
  description: string;
  photo: string;
  status: Status;
  isPlaceholder?: boolean;
}

export interface MediaItem {
  id: string;
  name: string;
  type: "image" | "video";
  url: string;
  createdAt: string;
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
    intro: string;
    quote: string;
    quoteAuthor: string;
    heroLabel: string;
    /** Hero portrait of Varun Sir (also fallback for the hero background). */
    heroPhoto: string;
    /** Wide photo behind the homepage hero. Empty = use the newest gallery photo. */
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
    location: string;
    founderJourney: string;
    beginnings: string;
    growth: string;
    values: string;
    /** "Meet Varun Sir" block shown on the homepage. */
    varun: {
      eyebrow: string;
      heading: string;
      intro: string;
      /** Defaults to home.heroPhoto when empty. */
      photo: string;
      /** When true the photo is a cutout PNG that pops over the arch top. */
      cutout: boolean;
      /** Newline-separated list. */
      qualifications: string;
      /** Newline-separated list. */
      badges: string;
      accordions: AccordionItem[];
    };
    faqTitle: string;
    faq: FaqItem[];
  };
  walkthrough: { title: string; videoUrl: string; caption: string; poster: string };
  contact: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    hours: string;
    mapQuery: string;
  };
  social: { instagram: string; facebook: string; youtube: string };
  settings: {
    siteName: string;
    tagline: string;
    footerBlurb: string;
    footerText?: string;
    marqueeSpeed: number;
  };
}

export interface ContentState {
  site: SiteContent;
  faculty: FacultyMember[];
  achievements: Achievement[];
  timeline: TimelineItem[];
  media: MediaItem[];
  enquiries: Enquiry[];
}

export const CONTENT_STORAGE_KEY = "v2-content-v3";
