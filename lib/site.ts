export const SITE_URL = "https://elad-consulting.com";
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_IMAGE = `${SITE_URL}/elad-portrait-wall.jpg`;
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const PERSON = {
  name: "Elad Zoarets",
  alternateName: "אלעד זוארץ",
  jobTitle: "AI Transformation Expert, Speaker and Consultant",
  email: "eladzoarets@gmail.com",
  linkedin: "https://www.linkedin.com/in/eladz",
  medium: "https://medium.com/@eladzoarets",
  knowsLanguage: ["Hebrew", "English"],
  knowsAbout: [
    "AI Transformation",
    "Enterprise AI Adoption",
    "Agentic Engineering",
    "Agentic SDLC",
    "Autonomous Software Development",
    "Software Factories",
    "AI Strategy",
    "Engineering Productivity",
    "Organizational Transformation",
    "AI Governance",
    "Human-Agent Collaboration",
    "Future of Work",
    "AI-Native Organizations",
    "AI Agents and Multi-Agent Systems",
  ],
} as const;

export const CONTENT_UPDATED = "2026-12-22";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localePath(locale: string, path = ""): string {
  const suffix = !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${suffix}`;
}
