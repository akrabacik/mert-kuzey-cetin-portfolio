export type Lang = "en" | "tr";

/** A string available in both site languages. */
export type L = { en: string; tr: string };

export type ProjectStatus = "concept" | "prototype" | "in-development" | "internal" | "live";

export interface Project {
  slug: string;
  index: string; // "01"
  name: string;
  category: L;
  summary: L;
  status: ProjectStatus;
  tech: string[];
  /** Cover art variant used until real screenshots are provided. */
  cover: "catalog" | "field" | "automation" | "schedule" | "pharmacy" | "voice";
  /** Public live demo URL, if any. */
  liveUrl?: string;
  /** Optional real cover image under /public (e.g. "/images/projects/reward.webp"). */
  image?: string;
  caseStudy: {
    overview: L;
    problem: L;
    solution: L;
    role: L;
    process: L[];
    /** Paths under /public. Empty = placeholder slots are shown. */
    screenshots: { src: string; alt: L }[];
    /** Only add results that are verified. Empty = section shows a neutral note. */
    results: L[];
    future: L[];
  };
}

export interface ExperienceEntry {
  company: string;
  /** Leave null until confirmed. Never invent. */
  title: L | null;
  /** e.g. "2023 — Present". Leave null until confirmed. */
  period: string | null;
  location: L;
  summary: L;
  areas: L[];
  responsibilities?: L[];
}

export interface Certification {
  name: string;
  issuer: "Microsoft" | "Google" | "PMI" | "AWS" | "Scrum.org" | string;
  date?: string;
  credentialUrl?: string;
}
