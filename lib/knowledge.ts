import type { Locale } from "@/lib/i18n";

export type TopicCluster =
  | "ai-transformation"
  | "agentic-engineering"
  | "agentic-sdlc"
  | "software-factory"
  | "ai-governance"
  | "organizational-design"
  | "human-agent"
  | "future-of-work"
  | "ai-economics";

export type KnowledgeArticle = {
  slug: string;
  sourceUrl?: string;
  published: string;
  modified: string;
  clusters: TopicCluster[];
  relatedTalks: string[];
  relatedTopics: string[];
  he: {
    title: string;
    question: string;
    summary: string;
    insights: string[];
  };
  en: {
    title: string;
    question: string;
    summary: string;
    insights: string[];
  };
};

export const clusterLabels: Record<Locale, Record<TopicCluster, string>> = {
  he: {
    "ai-transformation": "AI Transformation",
    "agentic-engineering": "Agentic Engineering",
    "agentic-sdlc": "Agentic SDLC",
    "software-factory": "מפעלי תוכנה",
    "ai-governance": "AI Governance",
    "organizational-design": "מבנה ארגוני",
    "human-agent": "שיתוף אדם ו-Agent",
    "future-of-work": "עתיד העבודה",
    "ai-economics": "השלכות כלכליות וחברתיות",
  },
  en: {
    "ai-transformation": "AI Transformation",
    "agentic-engineering": "Agentic Engineering",
    "agentic-sdlc": "Agentic SDLC",
    "software-factory": "Software factories",
    "ai-governance": "AI Governance",
    "organizational-design": "Organizational design",
    "human-agent": "Human-Agent collaboration",
    "future-of-work": "Future of work",
    "ai-economics": "Economic and social implications",
  },
};

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    slug: "day-after-work",
    sourceUrl:
      "https://medium.com/@eladzoarets/the-day-after-work-what-happens-when-an-economy-no-longer-needs-its-workers-be77e3ec35a2",
    published: "2026-12-02",
    modified: "2026-12-02",
    clusters: ["future-of-work", "ai-economics"],
    relatedTalks: ["future-of-work"],
    relatedTopics: ["future-of-work"],
    he: {
      title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
      question: "מה קורה לכלכלה שכבר אינה זקוקה לכל העובדים שלה?",
      summary:
        "המאמר בוחן מה קורה כשעבודה מפסיקה להיות המנגנון שמחבר ייצור, הכנסה ומשמעות. הוא נשען על מקרים היסטוריים של קריסה תעשייתית, אבטלה המונית ומודלים כלכליים חלופיים, ומדגיש שהראיות ההיסטוריות אינן תחזית לעולם שבו העבודה האנושית מאבדת את מרכזיותה.",
      insights: [
        "היעלמות עבודה אינה יוצרת באופן אוטומטי חברה של יזמים ופנאי.",
        "התאוששות אזורית והתאוששות של אדם יחיד הן תוצאות שונות.",
        "ייצור ושאלת חלוקת ההכנסה הן שאלות נפרדות.",
      ],
    },
    en: {
      title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
      question: "What happens to an economy that no longer needs all of its workers?",
      summary:
        "The article asks what happens if human labor is no longer economically necessary at scale. It uses historical cases of industrial collapse, mass unemployment and alternative economic models, and keeps a clear line between historical evidence and speculation about a post-employment economy.",
      insights: [
        "The disappearance of work does not automatically create a flourishing society of leisure.",
        "Regional recovery and individual recovery are different outcomes.",
        "Production and the distribution of income are separate economic questions.",
      ],
    },
  },
  {
    slug: "superhuman-ai-researcher",
    sourceUrl:
      "https://medium.com/@eladzoarets/the-superhuman-ai-researcher-when-progressoutruns-humanity-613e21692d39",
    published: "2026-11-30",
    modified: "2026-11-30",
    clusters: ["future-of-work", "ai-economics"],
    relatedTalks: ["future-of-work"],
    relatedTopics: ["future-of-work"],
    he: {
      title: "The Superhuman AI Researcher: When Progress Outruns Humanity",
      question: "מה קורה כשהתקדמות טכנולוגית מהירה ממה שהאנושות מצליחה לעכל?",
      summary:
        "המאמר מגדיר Superhuman AI Researcher כמערכת שמסוגלת לבצע מחקר AI ברמה של חוקרים מובילים, ושואל מה קורה כשקצב השיפור הטכנולוגי רץ מהר יותר מקצב ההסתגלות של אנשים ומוסדות. הוא מבחין בין תחזיות, מדידות ומגבלות אימות.",
      insights: [
        "כתיבת קוד מהירה אינה זהה ליכולת לבחור איזה ניסוי שווה להריץ.",
        "המשתנה המכריע עשוי להיות הפער בין קצב הטכנולוגיה לקצב ההסתגלות.",
        "אין להסיק ודאות מתחזיות או ממבחני יכולת צרים.",
      ],
    },
    en: {
      title: "The Superhuman AI Researcher: When Progress Outruns Humanity",
      question: "What happens when technological progress moves faster than humanity can absorb?",
      summary:
        "The article defines a Superhuman AI Researcher as a system that can perform AI research at or beyond leading human researchers, and argues that the decisive variable may be the gap between technical acceleration and human or institutional adaptation. Forecasts, measurements and verification limits are kept distinct.",
      insights: [
        "Writing software quickly is not the same as knowing which experiment is worth running.",
        "The decisive variable may be the relative speed of technical improvement and human adaptation.",
        "Capability benchmarks and executive forecasts are not a scientific consensus about a date.",
      ],
    },
  },
  {
    slug: "supervisor-to-orchestrator",
    sourceUrl:
      "https://medium.com/@eladzoarets/from-supervisor-to-orchestrator-the-next-evolution-of-the-software-developer-24425faa3990",
    published: "2026-11-23",
    modified: "2026-11-23",
    clusters: ["agentic-engineering", "human-agent", "organizational-design"],
    relatedTalks: ["human-orchestrator"],
    relatedTopics: ["agentic-engineering", "agentic-sdlc"],
    he: {
      title: "From Supervisor to Orchestrator: The Next Evolution of the Software Developer",
      question: "מה נשאר מתפקיד המפתח כשה-AI מתכנן ומבצע את העבודה?",
      summary:
        "המאמר מתאר מעבר משלושה שלבים: המפתח מבצע את העבודה, המפתח מפקח על Agent, והמפתח כ-Orchestrator מתכנן מערכת שמנהלת את זרימת העבודה. הצוואר בקבוק עובר מכתיבת קוד למספר ההחלטות שדורשות תשומת לב אנושית.",
      insights: [
        "פיקוח ידני על Agents הופך את המפתח לצוואר בקבוק.",
        "אורקסטרציה היא תכנון המערכת שמנהלת תכנון, ביצוע, אימות והתאוששות.",
        "לא כל משימה מצדיקה בניית מערכת כזו.",
      ],
    },
    en: {
      title: "From Supervisor to Orchestrator: The Next Evolution of the Software Developer",
      question: "What remains of the developer's role when AI plans and executes the work?",
      summary:
        "The article describes three stages: the developer does the work, the developer supervises an Agent, and the developer as Orchestrator designs the system that manages the workflow. The bottleneck moves from writing code to the number of decisions that need human attention.",
      insights: [
        "Manual supervision of Agents turns the developer into the bottleneck.",
        "Orchestration means designing the system that manages planning, execution, validation and recovery.",
        "Not every task justifies building such a system.",
      ],
    },
  },
  {
    slug: "productivity-is-not-autonomy",
    sourceUrl:
      "https://medium.com/@eladzoarets/why-ai-productivity-gains-dont-necessarily-mean-ai-autonomy-cccf505e92ec",
    published: "2026-11-03",
    modified: "2026-11-03",
    clusters: ["ai-transformation", "agentic-engineering"],
    relatedTalks: ["the-real-challenge", "engineer-the-workflow"],
    relatedTopics: ["ai-transformation", "agentic-engineering"],
    he: {
      title: "Why AI Productivity Gains Don't Necessarily Mean AI Autonomy",
      question: "למה שיפור בפרודוקטיביות אינו הוכחה לאוטונומיה או לטרנספורמציה?",
      summary:
        "המאמר מפריד בין פרודוקטיביות, אוטונומיה וטרנספורמציה. ארגון יכול לכתוב יותר עם AI בלי לשנות את אופן ניהול העבודה, ובלי להראות שיפור במסירה עצמה.",
      insights: [
        "סיוע למפתח אינו זהה לביצוע עצמאי של עבודה מורכבת.",
        "יותר קוד אינו בהכרח תוכנה טובה יותר.",
        "המדד הרלוונטי הוא תוצר שנמסר, לא נפח פעילות.",
      ],
    },
    en: {
      title: "Why AI Productivity Gains Don't Necessarily Mean AI Autonomy",
      question: "Why is a productivity gain not evidence of autonomy or transformation?",
      summary:
        "The article separates productivity, autonomy and transformation. An organization can complete more work with AI without changing how work is managed, and without showing better delivery outcomes.",
      insights: [
        "Helping a developer finish more tasks is not the same as executing complex work independently.",
        "More generated code is not necessarily better software.",
        "The relevant measure is delivered outcomes, not activity volume.",
      ],
    },
  },
  {
    slug: "money-energy-economics",
    sourceUrl:
      "https://medium.com/@eladzoarets/when-money-and-energy-get-expensive-ai-changes-the-economics-of-work-7e9e93094e3f",
    published: "2026-10-02",
    modified: "2026-10-02",
    clusters: ["ai-economics", "future-of-work", "ai-transformation"],
    relatedTalks: ["future-of-work", "the-real-challenge"],
    relatedTopics: ["future-of-work", "ai-for-executives"],
    he: {
      title: "When Money and Energy Get Expensive, AI Changes the Economics of Work",
      question: "איך הון יקר ואנרגיה יקרה משנים את השיחה על AI בארגון?",
      summary:
        "המאמר מחבר בין עלות הון, עלות אנרגיה והלחץ להוכיח ערך כלכלי של AI. כשהמשאבים מתייקרים, השאלה הארגונית זזה ממדידת אימוץ לשאלה כמה תפוקה נוספת מתקבלת מאותם משאבים.",
      insights: [
        "אימוץ לבדו אינו מדד מספיק כשההון מתייקר.",
        "הערך האנושי זז מביצוע משימה לתכנון, הכוונה ואימות של מערכת.",
        "היקף האחריות של אדם יכול לגדול גם כשעלות המשימה יורדת.",
      ],
    },
    en: {
      title: "When Money and Energy Get Expensive, AI Changes the Economics of Work",
      question: "How do expensive capital and energy change the organizational conversation about AI?",
      summary:
        "The article connects the cost of capital, the cost of energy and the pressure to prove the economic value of AI. When resources get more expensive, the organizational question moves from adoption counts to how much additional output comes from the same resources.",
      insights: [
        "Adoption counts are not enough when capital becomes expensive.",
        "Human value moves from performing a task to designing, directing and verifying a system.",
        "A person's scope of responsibility can grow even as the cost of individual tasks falls.",
      ],
    },
  },
  {
    slug: "agents-should-never-decide-they-are-done",
    sourceUrl: "https://medium.com/@eladzoarets/agents-should-never-decide-they-are-done-ffe2389c0873",
    published: "2026-09-19",
    modified: "2026-09-19",
    clusters: ["agentic-sdlc", "ai-governance", "human-agent"],
    relatedTalks: ["human-orchestrator"],
    relatedTopics: ["agentic-sdlc", "agentic-engineering"],
    he: {
      title: "Agents Should Never Decide They Are Done",
      question: "למה אסור ל-Agent להחליט לבד שהעבודה הסתיימה?",
      summary:
        "המאמר טוען שהשכבה הבאה במערכות agentic היא בקרה, לא רק אורקסטרציה. Agent מייצר עבודה וראיות. רק אימות דטרמיניסטי משנה מצב סמכותי.",
      insights: [
        "הצהרת Agent על סיום היא טענה, לא עובדה.",
        "יכולת אינה סמכות.",
        "מניעה, אימות וזיהוי הם מנגנונים נפרדים.",
      ],
    },
    en: {
      title: "Agents Should Never Decide They Are Done",
      question: "Why should an Agent never decide on its own that the work is done?",
      summary:
        "The article argues that the next layer of agentic systems is control, not only orchestration. An Agent produces work and evidence. Only deterministic verification advances authoritative state.",
      insights: [
        "An Agent's claim of completion is a claim, not a fact.",
        "Capability is not authority.",
        "Prevention, verification and detection are separate mechanisms.",
      ],
    },
  },
  {
    slug: "career-ladder",
    sourceUrl:
      "https://medium.com/@eladzoarets/ai-may-be-breaking-the-career-ladder-but-what-if-we-no-longer-need-the-ladder-5cd9b8be4deb",
    published: "2026-09-17",
    modified: "2026-09-17",
    clusters: ["future-of-work", "organizational-design", "ai-economics"],
    relatedTalks: ["future-of-work"],
    relatedTopics: ["future-of-work"],
    he: {
      title: "AI May Be Breaking the Career Ladder. But What If We No Longer Need the Ladder?",
      question: "מה קורה לסולם הקריירה כשעבודת הכניסה כבר אינה הדרך לצבור שיקול דעת?",
      summary:
        "המאמר בוחן את החשש ש-AI מסיר את עבודת הכניסה שבה אנשים צוברים ניסיון, ושואל גם שאלה אחרת: מה אם ארגונים יזדקקו לפחות מומחים אנושיים. שתי העקומות יכולות לנוע יחד.",
      insights: [
        "עבודת כניסה שימשה גם ללמידה, לא רק לתפוקה.",
        "ירידה בגיוס צעירים אינה זהה לפיטורים המוניים.",
        "פיקוח אנושי אינו מועיל באופן אוטומטי בכל הקשר.",
      ],
    },
    en: {
      title: "AI May Be Breaking the Career Ladder. But What If We No Longer Need the Ladder?",
      question: "What happens to the career ladder when entry-level work is no longer how people gain judgment?",
      summary:
        "The article examines the concern that AI is removing the entry-level work through which people gain experience, and asks a second question: what if organizations need fewer human experts. Both curves can move at once.",
      insights: [
        "Entry-level work was also a learning system, not only an output system.",
        "A drop in junior hiring is not the same as mass layoffs.",
        "Human oversight is not automatically valuable in every setting.",
      ],
    },
  },
  {
    slug: "building-an-agentic-sdlc",
    sourceUrl:
      "https://medium.com/@eladzoarets/building-an-agentic-sdlc-what-i-learned-when-ai-started-writing-the-code-141f433056be",
    published: "2026-09-04",
    modified: "2026-09-04",
    clusters: ["agentic-sdlc", "software-factory", "agentic-engineering"],
    relatedTalks: ["human-orchestrator", "engineer-the-workflow"],
    relatedTopics: ["agentic-sdlc", "software-factory"],
    he: {
      title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
      question: "מה למדתי כשנתתי ל-AI אחריות על תהליך הפיתוח?",
      summary:
        "המאמר מתאר בניית Agentic SDLC שלוקח משימת פיתוח מכוונה ועד Pull Request מאושר, עם Agents, אוטומציה דטרמיניסטית, שערי מעבר ואישור אנושי בנקודות שבהן הוא באמת חשוב. הלקח המרכזי: AI אינו מבטל את ה-SDLC. הוא מחייב לתכנן אותו מחדש.",
      insights: [
        "Agents חושבים ומבצעים. סקריפטים קובעים עובדות. שערי מעבר שולטים בהתקדמות.",
        "האדם מחזיק בכוונה ובהחלטה הסופית. המערכת מחזיקה בביצוע.",
        "בניית התהליך בתוך ארגון אינה זהה לאימוץ ארגוני מלא.",
      ],
    },
    en: {
      title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
      question: "What did I learn when I gave AI responsibility for the development process?",
      summary:
        "The article describes building an Agentic SDLC that takes a development task from intent to an approved pull request, using Agents, deterministic automation, gates and human approval where it matters. The central lesson: AI does not eliminate the SDLC. It makes redesigning the SDLC necessary.",
      insights: [
        "Agents reason and execute. Scripts establish facts. Gates control progression.",
        "The human owns intent and the final decision. The system owns execution.",
        "Building the process inside an organization is not the same as organization-wide adoption.",
      ],
    },
  },
  {
    slug: "reinventing-yourself",
    sourceUrl: "https://medium.com/@eladzoarets/reinventing-yourself-before-you-have-to-fdb85dc2bd88",
    published: "2026-08-25",
    modified: "2026-08-25",
    clusters: ["future-of-work"],
    relatedTalks: ["future-of-work"],
    relatedTopics: ["future-of-work"],
    he: {
      title: "Reinventing Yourself Before You Have To",
      question: "איך לומדים תחום חדש לפני שהנסיבות כופות שינוי?",
      summary:
        "המאמר עוסק בלמידה מתוך עשייה. הידע נגיש יותר, אבל השינוי עדיין דורש ללמוד, לנסות, להיכשל ולחזור. זה מאמר אישי על הסתגלות מקצועית, לא מדריך ארגוני.",
      insights: [
        "למידה בלי עשייה נשארת ידע.",
        "שינוי מקצועי קורה לרוב בהדרגה, בלי אות אזעקה.",
        "הסתגלות היא מחזור חוזר של למידה ועשייה.",
      ],
    },
    en: {
      title: "Reinventing Yourself Before You Have To",
      question: "How do you learn a new domain before circumstances force the change?",
      summary:
        "The article is about learning by doing. Knowledge is easier to reach, but change still requires study, practice, failure and another attempt. It is a personal essay about professional adaptation, not an organizational playbook.",
      insights: [
        "Learning without doing remains knowledge.",
        "Professional change usually arrives gradually, without an alarm.",
        "Adaptation is a repeated cycle of learning and doing.",
      ],
    },
  },
  {
    slug: "architectural-limit-in-ai",
    sourceUrl: "https://medium.com/@eladzoarets/are-we-hitting-an-architectural-limit-in-ai-ba56eb127508",
    published: "2026-08-19",
    modified: "2026-08-19",
    clusters: ["agentic-engineering"],
    relatedTalks: ["engineer-the-workflow"],
    relatedTopics: ["agentic-engineering"],
    he: {
      title: "Are We Hitting an Architectural Limit in AI?",
      question: "האם ארכיטקטורת Transformer מתחילה להגדיר את גבול השלב הבא?",
      summary:
        "המאמר מסביר בעברית ובמונחים פשוטים את עלות ה-attention וה-KV cache ככל שההקשר גדל, ואת הפער בין מודל קפוא לבין מערכת שלומדת לאורך זמן. הוא סוקר כיווני מחקר בלי להכריז על מחליף מיידי.",
      insights: [
        "ככל שההקשר גדל, החישוב והזיכרון מתייקרים יחד.",
        "מודל קפוא מפצה על הלמידה במערכות חיצוניות כמו הקשר, RAG וכלים.",
        "המרוץ הבא עשוי להיות על זיכרון ולמידה לאורך זמן, לא רק על גודל המודל.",
      ],
    },
    en: {
      title: "Are We Hitting an Architectural Limit in AI?",
      question: "Is the Transformer architecture starting to define the boundary of the next stage?",
      summary:
        "The article explains, in plain terms, how attention cost and KV cache grow with context, and the gap between a frozen model and a system that learns over time. It surveys research directions without declaring an immediate replacement.",
      insights: [
        "As context grows, compute and memory costs rise together.",
        "A frozen model compensates with external systems such as context, RAG and tools.",
        "The next race may be about memory and learning over time, not only model size.",
      ],
    },
  },
  {
    slug: "software-engineer-new-role",
    published: "2026-12-11",
    modified: "2026-12-11",
    clusters: ["agentic-engineering", "human-agent"],
    relatedTalks: ["human-orchestrator"],
    relatedTopics: ["agentic-engineering"],
    he: {
      title: "התפקיד החדש של מהנדס התוכנה: מכתיבת קוד להנדסת עבודה",
      question: "במה עוסק מהנדס כשכתיבת הקוד כבר אינה עיקר העבודה?",
      summary:
        "הכותרת מופיעה באתר כשאלה פתוחה. לא נמצא קישור ציבורי מאומת למאמר המלא, ולכן העמוד הזה מתעד את השאלה ואת הקשר שלה להרצאה The Human Orchestrator, בלי לשחזר תוכן שלא פורסם כאן.",
      insights: [
        "כשהקוד נכתב מהר יותר, עיקר העבודה זז להגדרה, תכנון ואימות.",
        "הנדסת עבודה היא תכנון התהליך, לא רק כתיבת הקוד.",
      ],
    },
    en: {
      title: "The new role of the software engineer: from writing code to engineering the work",
      question: "What does an engineer do when writing code is no longer the main part of the job?",
      summary:
        "This title appears on the site as an open question. No confirmed public URL for the full article was found, so this page records the question and its link to The Human Orchestrator talk, without reconstructing unpublished text.",
      insights: [
        "When code is written faster, the main work moves to definition, planning and verification.",
        "Engineering the work means designing the process, not only writing the code.",
      ],
    },
  },
];

export const unpublishedNotes = [
  {
    titleHe: 'סדרת "חוקי המשחק השתנו"',
    titleEn: 'The Hebrew series "חוקי המשחק השתנו"',
    href: "https://www.linkedin.com/in/eladz/recent-activity/articles/",
  },
];

export function articleBySlug(slug: string) {
  return knowledgeArticles.find((article) => article.slug === slug);
}

export function articleCopy(article: KnowledgeArticle, locale: Locale) {
  return locale === "he" ? article.he : article.en;
}

export function articlesForTopic(topic: string) {
  return knowledgeArticles.filter((article) => article.relatedTopics.includes(topic));
}

export function articlesForTalk(slug: string) {
  return knowledgeArticles.filter((article) => article.relatedTalks.includes(slug));
}
