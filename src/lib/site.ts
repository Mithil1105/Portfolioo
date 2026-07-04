export const SITE_URL =
  import.meta.env.VITE_SITE_URL ?? "https://mithilmistry.com";

export const SITE_NAME = "Mithil Mistry";

export const SITE_TAGLINE = "Engineer, Founder, Researcher";

export const SITE_DESCRIPTION =
  "Full-stack engineer, founder and ML researcher based in Ahmedabad, India. SaaS, games, computer vision and applied AI — selected work, research and contact.";

export const SITE_EMAIL = "Mithil20056mistry@gmail.com";

export const SITE_PHONE = "+918238326605";

export const SITE_LOCATION = "Ahmedabad, Gujarat, India";

export const SITE_ORG = "Byteosaurus";

export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const LOGO_IMAGE = `${SITE_URL}/portfolio-logo.png`;

export const SAME_AS = [
  "https://github.com/Mithil1105",
  "https://www.linkedin.com/in/mithil-mistry-394a38250",
  "https://orcid.org/0009-0000-7055-6088",
  "https://scholar.google.com/citations?user=ksO9HzMAAAAJ&hl=en",
] as const;

export const KEYWORDS = [
  "Mithil Mistry",
  "full-stack engineer",
  "ML researcher",
  "Ahmedabad",
  "React developer",
  "TypeScript",
  "SaaS",
  "machine learning",
  "computer vision",
  "Byteosaurus",
  "CHARUSAT University",
] as const;

export const SITEMAP_ROUTES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/projects", priority: "0.9", changefreq: "monthly" },
  { path: "/research", priority: "0.9", changefreq: "monthly" },
  { path: "/cv", priority: "0.8", changefreq: "monthly" },
] as const;
