import type { Locale } from "@/lib/i18n";
import {
  OG_IMAGE,
  PERSON,
  PERSON_ID,
  PERSON_IMAGE,
  SITE_URL,
  WEBSITE_ID,
  absoluteUrl,
  localePath,
} from "@/lib/site";

type Json = Record<string, unknown>;

export function personNode(locale: Locale): Json {
  const description =
    locale === "he"
      ? "אלעד זוארץ הוא מרצה, יועץ ומומחה לטרנספורמציית AI בארגונים, המתמחה בהטמעת בינה מלאכותית בארגוני פיתוח, בבניית מערכות Agentic AI ובפיתוח תהליכי Agentic SDLC."
      : "Elad Zoarets is an AI Transformation expert, speaker and consultant who helps organizations adopt AI, build Agentic AI systems and develop Agentic SDLC processes.";

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: PERSON.alternateName,
    url: SITE_URL,
    image: PERSON_IMAGE,
    description,
    jobTitle: PERSON.jobTitle,
    email: PERSON.email,
    knowsAbout: [...PERSON.knowsAbout],
    knowsLanguage: [...PERSON.knowsLanguage],
    sameAs: [PERSON.linkedin, PERSON.medium],
  };
}

export function websiteNode(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "Elad Zoarets",
    alternateName: "אלעד זוארץ",
    inLanguage: ["he", "en"],
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  };
}

export function breadcrumbNode(locale: Locale, items: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  };
}

export function webPageNode({
  locale,
  path,
  title,
  description,
  type = "WebPage",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "ProfilePage" | "CollectionPage";
}): Json {
  const url = absoluteUrl(localePath(locale, path));
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    primaryImageOfPage: OG_IMAGE,
  };
}

export function faqNode(faqs: { question: string; answer: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function graph(nodes: Json[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function pageGraph({
  locale,
  path,
  title,
  description,
  type,
  crumbs,
  extra = [],
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "ProfilePage" | "CollectionPage";
  crumbs?: { name: string; path: string }[];
  extra?: Json[];
}) {
  const nodes: Json[] = [personNode(locale), websiteNode(), webPageNode({ locale, path, title, description, type })];
  if (crumbs && crumbs.length > 0) nodes.push(breadcrumbNode(locale, crumbs));
  nodes.push(...extra);
  return graph(nodes);
}
