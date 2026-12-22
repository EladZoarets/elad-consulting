import { knowledgeArticles, articleCopy } from "@/lib/knowledge";
import { getSite } from "@/lib/site-copy";
import { PERSON, SITE_URL } from "@/lib/site";
import { topicPages, topicCopy } from "@/lib/topics";

export function buildLlmsTxt(): string {
  const he = getSite("he");
  const lines = [
    "# Elad Zoarets / אלעד זוארץ",
    "",
    "> AI Transformation Expert, Speaker and Consultant. מרצה, יועץ ומומחה לטרנספורמציית AI בארגונים.",
    "",
    "This file is an experimental discovery aid. It is generated from the same content sources as the website.",
    "",
    "## Identity",
    "",
    `- Name: ${PERSON.name} / ${PERSON.alternateName}`,
    `- Site: ${SITE_URL}`,
    `- LinkedIn: ${PERSON.linkedin}`,
    `- Medium: ${PERSON.medium}`,
    `- Contact: ${SITE_URL}/he/contact`,
    "",
    "## Areas of expertise",
    "",
    ...PERSON.knowsAbout.map((item) => `- ${item}`),
    "",
    "## Important pages",
    "",
    `- ${SITE_URL}/he`,
    `- ${SITE_URL}/en`,
    `- ${SITE_URL}/he/about`,
    `- ${SITE_URL}/en/about`,
    `- ${SITE_URL}/he/talks`,
    `- ${SITE_URL}/en/talks`,
    `- ${SITE_URL}/he/advisory`,
    `- ${SITE_URL}/en/advisory`,
    `- ${SITE_URL}/he/faq`,
    `- ${SITE_URL}/en/faq`,
    `- ${SITE_URL}/he/case-studies/agentic-sdlc`,
    `- ${SITE_URL}/en/case-studies/agentic-sdlc`,
    "",
    "## Lectures",
    "",
    ...he.talks.map((talk) => `- ${talk.title}: ${SITE_URL}/he/talks/${talk.slug}`),
    "",
    "## Services",
    "",
    `- Talks: ${SITE_URL}/he/talks`,
    `- Workshops: ${SITE_URL}/he/workshops`,
    `- Advisory: ${SITE_URL}/he/advisory`,
    `- Adoption programs: ${SITE_URL}/he/programs`,
    "",
    "## Topic pages",
    "",
    ...topicPages.map((topic) => `- ${topicCopy(topic, "en").h1}: ${SITE_URL}/en/${topic.slug}`),
    "",
    "## Publications",
    "",
    ...knowledgeArticles.map((article) => {
      const copy = articleCopy(article, "en");
      return `- ${copy.title}: ${SITE_URL}/en/perspectives/${article.slug}`;
    }),
    "",
  ];
  return lines.join("\n");
}
