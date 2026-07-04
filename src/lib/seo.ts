import {
  KEYWORDS,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

type PageHeadInput = {
  title: string;
  description?: string;
  path: string;
  jsonLd?: JsonLd;
  robots?: string;
};

export function buildPageHead({
  title,
  description = SITE_DESCRIPTION,
  path,
  jsonLd,
  robots,
}: PageHeadInput) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const keywords = KEYWORDS.join(", ");

  const meta: Array<Record<string, string | JsonLd>> = [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: keywords },
    { name: "author", content: SITE_NAME },
    { name: "robots", content: robots ?? "index, follow" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:alt", content: `${SITE_NAME} — ${SITE_TAGLINE}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
    { name: "twitter:image:alt", content: `${SITE_NAME} — ${SITE_TAGLINE}` },
  ];

  if (jsonLd) {
    const graphs = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    for (const graph of graphs) {
      meta.push({ "script:ld+json": graph });
    }
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}
