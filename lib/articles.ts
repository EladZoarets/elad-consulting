export type Article = {
  title: string;
  href?: string;
  home?: boolean;
};

/**
 * Titles are the Hebrew page's titles in both locales.
 * href is omitted when no published URL could be confirmed.
 */
export const articles: Article[] = [
  {
    title: "מ-Supervisor ל-Orchestrator: השינוי בתפקיד מפתח התוכנה",
    href: "https://medium.com/@eladzoarets/from-supervisor-to-orchestrator-the-next-evolution-of-the-software-developer-24425faa3990",
    home: true,
  },
  {
    title: "התפקיד החדש של מהנדס התוכנה: מכתיבת קוד להנדסת עבודה",
  },
  {
    title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
    href: "https://medium.com/@eladzoarets/the-day-after-work-what-happens-when-an-economy-no-longer-needs-its-workers-be77e3ec35a2",
    home: true,
  },
  {
    title: "The Superhuman AI Researcher",
    href: "https://medium.com/@eladzoarets/the-superhuman-ai-researcher-when-progressoutruns-humanity-613e21692d39",
  },
  {
    title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
    href: "https://medium.com/@eladzoarets/building-an-agentic-sdlc-what-i-learned-when-ai-started-writing-the-code-141f433056be",
    home: true,
  },
  {
    title: "Agents Should Never Decide They Are Done",
    href: "https://medium.com/@eladzoarets/agents-should-never-decide-they-are-done-ffe2389c0873",
  },
  {
    title: 'סדרת "חוקי המשחק השתנו"',
    href: "https://www.linkedin.com/in/eladz/recent-activity/articles/",
  },
];

export const homeArticles = articles.filter((article) => article.home);

export const writingHref = "https://medium.com/@eladzoarets";
export const profileHref = "https://www.linkedin.com/in/eladz";
