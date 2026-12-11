import type { Locale } from "@/lib/i18n";
import type { StepKey } from "@/lib/pipeline";

export type OfferCard = {
  href: "talks" | "workshops" | "programs";
  title: string;
  meta: string;
  body: string;
  emphasize: StepKey[];
};

export type HomeContent = {
  creditLabel: string;
  credit: { term: string; detail: string }[];
  visionEyebrow: string;
  visionTitle: string;
  visionLede: string;
  stages: { title: string; body: string }[];
  rolesTitle: string;
  offersEyebrow: string;
  offersTitle: string;
  offersLede: string;
  path: string;
  quoteNote: string;
  cards: OfferCard[];
  caseEyebrow: string;
  caseTitle: string;
  caseBody: string;
  speakingMore: string;
  workshopMore: string;
};

const he: HomeContent = {
  creditLabel: "המסלול",
  credit: [
    { term: "Developer", detail: "מפתח" },
    { term: "Team Lead", detail: "ראש צוות" },
    { term: "Group Lead", detail: "ראש קבוצה, כ-12 עובדים, הקמת AI Guild" },
    { term: "Agentic Engineering", detail: "היום" },
  ],
  visionEyebrow: "החזון",
  visionTitle: "מכלי עזר למפעל תוכנה",
  visionLede:
    "הכלי לבד לא משנה את קצב הצוות. מה שמשנה הוא תהליך עם שערים, ראיות, ואורקסטרייטור אנושי.",
  stages: [
    { title: "עוזר AI", body: "כלי עזר. יושב ליד העבודה." },
    { title: "Agentic SDLC", body: "תהליך. הסוכנים עובדים בתוך הפיתוח, עם שער אישור." },
    { title: "Software Factory", body: "קו ייצור. ובהמשך, Dark Factory." },
  ],
  rolesTitle: "שלושת התפקידים של ה-Human Orchestrator",
  offersEyebrow: "ההצעות",
  offersTitle: "הרצאה, סדנה, או תוכנית ליווי",
  offersLede: "אין מחירים באתר. ההצעה נבנית אחרי שיחה.",
  path: "הרצאה פותחת את הדלת · סדנה מכשירה את הצוות · תוכנית בונה pipeline עובד ב-repo שלכם",
  quoteNote: "הצעת מחיר בהתאמה",
  cards: [
    {
      href: "talks",
      title: "הרצאה / קיינוט",
      meta: "60–90 דקות",
      body: "שלוש הרצאות. כל אחת עובדת כהרצאה או כסדנה, להנהלה, למפתחים, לכנס או אצלכם.",
      emphasize: ["ticket", "spec", "plan", "gate"],
    },
    {
      href: "workshops",
      title: "סדנת Agentic SDLC",
      meta: "חצי יום או יום מלא · עד 20 משתתפים",
      body: "בונים סוכן שעובד, מהבסיס, ועוצרים בשער אישור אנושי לפני שממשיכים.",
      emphasize: ["gate", "agents", "tests"],
    },
    {
      href: "programs",
      title: "תוכנית ליווי לצוות",
      meta: "4 או 8 שבועות",
      body: "pipeline בסיסי ב-repo שלכם: טיקט, spec, plan, אישור, בדיקות, ביקורת, ו-PR.",
      emphasize: ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"],
    },
  ],
  caseEyebrow: "איך זה נראה בפועל",
  caseTitle: "קו אחד, בתוך ה-repo",
  caseBody:
    "בארגון R&D של כ-300 מפתחים בניתי Agentic SDLC: טיקט נכנס מ-Jira, ה-repo הוא מקור האמת, יש שער אישור אנושי, ביקורת פנימית וחיצונית, ו-PR.",
  speakingMore: "לעמוד ההרצאות",
  workshopMore: "לעמוד הסדנה",
};

const en: HomeContent = {
  creditLabel: "The path",
  credit: [
    { term: "Developer", detail: "Hands-on" },
    { term: "Team Lead", detail: "One team" },
    { term: "Group Lead", detail: "A group of about 12, and an AI Guild" },
    { term: "Agentic Engineering", detail: "Today" },
  ],
  visionEyebrow: "The vision",
  visionTitle: "From a helper tool to a software factory",
  visionLede: "The tool alone does not change a team's pace. A process with gates, evidence, and a human orchestrator does.",
  stages: [
    { title: "AI Assistant", body: "A helper tool. It sits beside the work." },
    { title: "Agentic SDLC", body: "A process. Agents work inside development, with an approval gate." },
    { title: "Software Factory", body: "A production line. Later, a dark factory." },
  ],
  rolesTitle: "The three roles of the Human Orchestrator",
  offersEyebrow: "Offers",
  offersTitle: "A talk, a workshop, or a team program",
  offersLede: "Prices are not listed. The proposal follows a conversation.",
  path: "A talk opens the door · a workshop trains the team · a program builds a working pipeline in your repo",
  quoteNote: "A proposal, scoped to you",
  cards: [
    {
      href: "talks",
      title: "Talk / keynote",
      meta: "60–90 minutes",
      body: "Three talks. Each works as a lecture or a workshop, for leadership, developers, a conference, or in-house.",
      emphasize: ["ticket", "spec", "plan", "gate"],
    },
    {
      href: "workshops",
      title: "Agentic SDLC workshop",
      meta: "Half day or full day · up to 20 people",
      body: "You build a working agent from the ground up, and stop at a human approval gate before going on.",
      emphasize: ["gate", "agents", "tests"],
    },
    {
      href: "programs",
      title: "Team program",
      meta: "4 or 8 weeks",
      body: "A basic pipeline in your repo: ticket, spec, plan, approval, tests, review, and a PR.",
      emphasize: ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"],
    },
  ],
  caseEyebrow: "What it looks like in practice",
  caseTitle: "One line, inside the repo",
  caseBody:
    "In an R&D org of about 300 developers I built an Agentic SDLC: a ticket comes in from Jira, the repo is the source of truth, there is a human approval gate, an internal review and an external review, and a PR.",
  speakingMore: "Talks page",
  workshopMore: "Workshop page",
};

export function getHome(locale: Locale): HomeContent {
  return locale === "he" ? he : en;
}
