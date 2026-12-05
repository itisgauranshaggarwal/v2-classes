import { portrait, hall, board } from "@/assets/placeholders";
import type { ContentState } from "./types";

export const defaultContent: ContentState = {
  site: {
    home: {
      eyebrow: "V2 Classes, Hisar",
      heading: "Building Concepts.\nShaping Futures.",
      intro:
        "Since 2000, V2 Classes in Sector 13, Hisar has helped students build strong concepts in mathematics. Focused guidance, regular testing and a disciplined classroom.",
      quote: "[Varun Sir's quote â€” add it from the admin dashboard]",
      quoteAuthor: "Varun Sir, Founder & Educator",
      heroLabel: "Founder & Educator",
      heroPhoto:
        "https://media.istockphoto.com/id/2215394315/photo/ai-generated-an-indian-male-teacher-smiling-in-the-classroom.jpg?b=1&s=170667a&w=0&k=20&c=NljbRBnrpdtgmd3-CHUSuBrAMUf2wRj1aqnvFKYpFU4=",
      heroBackground: "",
      statsTitle: "Real Numbers",
      stats: [
        { id: "st1", label: "Years of experience", value: 25, suffix: "+" },
        { id: "st2", label: "Students mentored", value: 5000, suffix: "+" },
        { id: "st3", label: "Board distinctions", value: 200, suffix: "+" },
        { id: "st4", label: "Weekly tests", value: 1, suffix: "" },
      ],
      testimonialsTitle: "What Our Students & Parents Say",
      testimonials: [
        {
          id: "tm1",
          name: "[Student name]",
          role: "Class X Â· Mathematics",
          quote: "[Add a short review from a student or parent. Real words build real trust.]",
        },
        {
          id: "tm2",
          name: "[Parent name]",
          role: "Parent",
          quote: "[Add a short review from a student or parent. Real words build real trust.]",
        },
        {
          id: "tm3",
          name: "[Student name]",
          role: "Class XII Â· Mathematics",
          quote: "[Add a short review from a student or parent. Real words build real trust.]",
        },
      ],
      momentsTitle: "Moments with Sir",
      moments: [],
      institutesTitle: "Our Students Are Studying In",
      institutes: [],
      contactTitle: "Contact Now",
      contactBlurb: "Tell us what you are preparing for â€” we reply within one working day.",
    },
    about: {
      heading: "A classroom built on\nclarity and consistency.",
      intro:
        "V2 Classes is an institute where mathematics is taught with patience, structure and genuine care for every student's progress. We believe strong concepts, regular practice and the right guidance can change a student's relationship with the subject.",
      founded: "2000",
      location: "Sector 13, Hisar, Haryana",
      founderJourney:
        "[Add Varun Sir's teaching journey â€” his background, what drew him to teaching, and how he approaches the classroom.]",
      beginnings:
        "[Add how V2 Classes began â€” the first batch, the early days, and the intent behind starting the institute.]",
      growth:
        "[Add how the institute has grown â€” the students, the results, and what V2 Classes stands for today.]",
      values: "",
      varun: {
        eyebrow: "Meet the founder",
        heading: "Varun Sir",
        intro:
          "The teacher behind V2 Classes â€” focused on making mathematics feel clear, logical and worth showing up for.",
        photo: "",
        cutout: false,
        qualifications: "[Qualification â€” one per line]",
        badges: "[Teaching experience badge â€” one per line]",
        accordions: [
          {
            id: "why",
            title: "Why V2 Classes",
            body: "[Explain what makes V2 Classes different â€” the environment, the attention, the discipline.]",
          },
          {
            id: "method",
            title: "Our Teaching Methodology",
            body: "[Describe how a concept is taught here â€” from explanation to practice to testing.]",
          },
          {
            id: "results",
            title: "Student Results & Transformation",
            body: "[Share how students grow here â€” confidence, marks, and consistency over time.]",
          },
        ],
      },
      faqTitle: "Frequently Asked Questions",
      faq: [
        {
          id: "faq1",
          question: "What are the batch timings?",
          answer: "[Add your batch timings here â€” morning/evening batches and days.]",
        },
        {
          id: "faq2",
          question: "Do you offer online or offline classes?",
          answer: "[Clarify whether classes are held at the Sector 13 centre, online, or both.]",
        },
        {
          id: "faq3",
          question: "How do admissions work?",
          answer:
            "[Explain how a student can join â€” visit, call, demo class, or registration steps.]",
        },
        {
          id: "faq4",
          question: "Do you conduct regular tests and doubt sessions?",
          answer: "[Describe your test schedule and how doubts are handled.]",
        },
      ],
    },
    walkthrough: {
      title: "Step Inside V2 Classes.",
      videoUrl:
        "https://media.istockphoto.com/id/1447469489/video/two-university-students-solving-a-math-problem-on-a-whiteboard.mp4?s=mp4-640x640-is&k=20&c=vmfBY3aw8ymXzDv0mRCdNDqhgltLTupFRoLs85W0MYw=",
      caption: "A glimpse of the classroom, the focus and the discipline that defines V2.",
      poster: "",
    },
    contact: {
      address: "50, Shopping Complex, MDR108, Sector 13, Hisar, Haryana 125005",
      phone: "+91 98962 68600",
      whatsapp: "919896268600",
      email: "[Email â€” to be added]",
      hours: "[Office hours â€” to be added]",
      mapQuery: "V2 Classes Sector 13 Hisar Haryana 125005",
    },
    social: { instagram: "", facebook: "", youtube: "" },
    settings: {
      siteName: "V2 Classes",
      tagline: "Building Concepts. Shaping Futures.",
      footerBlurb:
        "Mathematics rewards the patient mind. At V2 Classes we practise clarity, consistency and the confidence to solve what once felt impossible.",
      marqueeSpeed: 40,
    },
  },

  faculty: [
    {
      id: "f1",
      name: "Varun Sir",
      role: "Founder & Mathematics Educator",
      focus: "Mathematics",
      shortBio: "Founder of V2 Classes. Teaches mathematics and guides students academically.",
      longBio:
        "[Add Varun Sir's detailed bio from the admin dashboard â€” experience, teaching style and qualifications.]",
      photo:
        "https://media.istockphoto.com/id/2215394315/photo/ai-generated-an-indian-male-teacher-smiling-in-the-classroom.jpg?b=1&s=170667a&w=0&k=20&c=NljbRBnrpdtgmd3-CHUSuBrAMUf2wRj1aqnvFKYpFU4=",
      order: 1,
      status: "published",
    },
    {
      id: "f2",
      name: "Sunny Sir",
      role: "Faculty Member",
      focus: "[Subject / role â€” to be added]",
      shortBio: "[Short bio â€” to be added from the admin dashboard.]",
      longBio: "[Detailed bio â€” to be added from the admin dashboard.]",
      photo: "",
      order: 2,
      status: "published",
    },
    {
      id: "f3",
      name: "Vikas Sir",
      role: "Faculty Member",
      focus: "[Subject / role â€” to be added]",
      shortBio: "[Short bio â€” to be added from the admin dashboard.]",
      longBio: "[Detailed bio â€” to be added from the admin dashboard.]",
      photo: "",
      order: 3,
      status: "published",
    },
  ],

  achievements: [
    {
      id: "a1",
      name: "Ridhima Bansal",
      exam: "NDA",
      achievement: "AIR 1",
      extraField: "",
      year: 2024,
      category: "competitive",
      photo: "",
      status: "published",
      isSample: true,
    },
    {
      id: "a2",
      name: "Devanshi Jaglan",
      exam: "UPSC NDA (II)",
      achievement: "AIR 36",
      extraField: "Roll No. 6643953",
      year: 2025,
      category: "competitive",
      photo: "",
      status: "published",
      isSample: true,
    },
    {
      id: "a3",
      name: "Chahak Gupta",
      exam: "IBPS PO Prelims",
      achievement: "Cleared",
      extraField: "Roll No. 3041005874",
      year: 2025,
      category: "competitive",
      photo: "",
      status: "published",
      isSample: true,
    },
  ],

  timeline: [
    {
      id: "t1",
      year: 2000,
      title: "V2 Classes founded",
      description: "[Add the story of how V2 Classes began in Sector 13, Hisar.]",
      photo: "",
      status: "published",
    },
    {
      id: "t2",
      year: 2010,
      title: "A decade of guidance",
      description: "[Add a milestone from this period.]",
      photo: "",
      status: "published",
    },
    {
      id: "t3",
      year: 2025,
      title: "Still building futures",
      description: "[Add a recent milestone or achievement.]",
      photo: "",
      status: "published",
    },
  ],

  media: [
    {
      id: "m1",
      name: "Classroom session",
      type: "image",
      url: portrait.url,
      createdAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "m2",
      name: "Institute hall",
      type: "image",
      url: hall.url,
      createdAt: "2025-01-01T00:00:00.000Z",
    },
    {
      id: "m3",
      name: "Teaching moment",
      type: "image",
      url: board.url,
      createdAt: "2025-01-01T00:00:00.000Z",
    },
  ],

  enquiries: [],
};

export function isPlaceholderText(value: string) {
  const t = value.trim();
  return t.startsWith("[") && t.endsWith("]");
}
export const PLACEHOLDER = (label: string) => `[]`;
