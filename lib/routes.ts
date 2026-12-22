import { knowledgeArticles } from "@/lib/knowledge";
import { topicSlugs } from "@/lib/topics";
import { getSite } from "@/lib/site-copy";
import { CONTENT_UPDATED } from "@/lib/site";

export type PublicRoute = {
  path: string;
  lastModified: string;
  priority: number;
};

const existing: PublicRoute[] = [
  { path: "", lastModified: CONTENT_UPDATED, priority: 1 },
  { path: "/talks", lastModified: CONTENT_UPDATED, priority: 0.8 },
  ...getSite("he").talks.map((talk) => ({
    path: `/talks/${talk.slug}`,
    lastModified: CONTENT_UPDATED,
    priority: 0.8,
  })),
  { path: "/workshops", lastModified: CONTENT_UPDATED, priority: 0.7 },
  { path: "/advisory", lastModified: CONTENT_UPDATED, priority: 0.7 },
  { path: "/programs", lastModified: CONTENT_UPDATED, priority: 0.7 },
  { path: "/perspectives", lastModified: CONTENT_UPDATED, priority: 0.8 },
  { path: "/about", lastModified: CONTENT_UPDATED, priority: 0.8 },
  { path: "/organizers", lastModified: CONTENT_UPDATED, priority: 0.6 },
  { path: "/contact", lastModified: CONTENT_UPDATED, priority: 0.7 },
];

const added: PublicRoute[] = [
  ...topicSlugs.map((slug) => ({ path: `/${slug}`, lastModified: CONTENT_UPDATED, priority: 0.8 })),
  { path: "/faq", lastModified: CONTENT_UPDATED, priority: 0.7 },
  { path: "/case-studies", lastModified: CONTENT_UPDATED, priority: 0.7 },
  { path: "/case-studies/agentic-sdlc", lastModified: CONTENT_UPDATED, priority: 0.8 },
  ...knowledgeArticles.map((article) => ({
    path: `/perspectives/${article.slug}`,
    lastModified: article.modified,
    priority: 0.6,
  })),
];

export const publicRoutes: PublicRoute[] = [...existing, ...added];

export const localeLessPaths = publicRoutes
  .map((route) => route.path)
  .filter((path) => path !== "");
