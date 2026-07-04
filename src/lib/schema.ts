import { FAQ_ITEMS } from "@/lib/faq-data";
import {
  LOGO_IMAGE,
  OG_IMAGE,
  SAME_AS,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCATION,
  SITE_NAME,
  SITE_ORG,
  SITE_URL,
} from "@/lib/site";

const SCHEMA_CONTEXT = "https://schema.org";

export function personSchema() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    image: LOGO_IMAGE,
    email: SITE_EMAIL,
    jobTitle: ["Full-Stack Engineer", "Founder", "ML Researcher"],
    worksFor: {
      "@type": "Organization",
      name: SITE_ORG,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "CHARUSAT University",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    knowsAbout: [
      "React",
      "TypeScript",
      "Node.js",
      "Machine Learning",
      "Computer Vision",
      "SaaS",
      "Three.js",
      "Supabase",
    ],
    sameAs: [...SAME_AS],
  };
}

export function websiteSchema() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
    },
  };
}

export function profilePageSchema() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ProfilePage",
    name: `${SITE_NAME} — Portfolio`,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    mainEntity: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function faqPageSchema() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function itemListSchema(
  items: { name: string; description: string; url?: string }[],
) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "ItemList",
    name: `Projects by ${SITE_NAME}`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: item.name,
        description: item.description,
        ...(item.url ? { url: item.url } : {}),
        author: { "@type": "Person", name: SITE_NAME },
      },
    })),
  };
}

export type ScholarlyPaper = {
  title: string;
  venue: string;
  authors: string;
  year: string;
  kind: "Journal" | "Conference";
};

export function scholarlyArticlesSchema(papers: ScholarlyPaper[]) {
  return papers.map((paper) => ({
    "@context": SCHEMA_CONTEXT,
    "@type": "ScholarlyArticle",
    name: paper.title,
    headline: paper.title,
    author: paper.authors.split(",").map((name) => ({
      "@type": "Person",
      name: name.trim(),
    })),
    publisher: {
      "@type": "Organization",
      name: paper.venue.includes("Elsevier") ? "Elsevier" : "Springer",
    },
    datePublished: paper.year.replace(/[^0-9]/g, "").slice(0, 4) || "2025",
    description: `${paper.kind} paper published in ${paper.venue}.`,
    url: `${SITE_URL}/research`,
  }));
}

export function homePageSchemas() {
  return [personSchema(), websiteSchema(), profilePageSchema(), faqPageSchema()];
}

export const SITE_LOCATION_LABEL = SITE_LOCATION;
