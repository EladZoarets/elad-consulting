import type { Locale } from "@/lib/i18n";
import type { ServiceId } from "@/lib/site-copy";

export const topicSlugs = [
  "ai-speaker",
  "ai-transformation",
  "ai-consultant",
  "agentic-sdlc",
  "ai-for-executives",
  "agentic-engineering",
  "software-factory",
  "future-of-work",
] as const;

export type TopicSlug = (typeof topicSlugs)[number];

export function isTopicSlug(value: string): value is TopicSlug {
  return (topicSlugs as readonly string[]).includes(value);
}

type TopicCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  sections: { title: string; body: string }[];
  challenges: string[];
  experience: string;
  method: string[];
  audience: string[];
  outcomes: string[];
  faqs: { question: string; answer: string }[];
};

export type TopicPage = {
  slug: TopicSlug;
  pillar: "transformation" | "engineering" | "future";
  service: ServiceId;
  relatedTalks: string[];
  relatedTopics: TopicSlug[];
  he: TopicCopy;
  en: TopicCopy;
};

export const topicPages: TopicPage[] = [
  {
    slug: "ai-speaker",
    pillar: "transformation",
    service: "talk",
    relatedTalks: ["the-real-challenge", "future-of-work", "human-orchestrator"],
    relatedTopics: ["ai-for-executives", "ai-transformation", "future-of-work"],
    he: {
      metaTitle: "מרצה לבינה מלאכותית ולהטמעת AI בארגונים: אלעד זוארץ",
      metaDescription:
        "אלעד זוארץ מרצה על הטמעת AI, Agentic Engineering ועתיד העבודה, מתוך ניסיון בבנייה ובהטמעה בארגון פיתוח.",
      h1: "מרצה על בינה מלאכותית, ארגונים ועתיד העבודה",
      answer:
        "אלעד זוארץ הוא מרצה ומומחה להטמעת בינה מלאכותית וטרנספורמציית AI בארגונים. ההרצאות שלו עוסקות במה שקורה אחרי שהטכנולוגיה כבר עובדת: תפקידים, תהליכים, החלטות ומדידה.",
      sections: [
        {
          title: "מה מייחד את ההרצאות",
          body: "ההרצאות נשענות על בנייה בפועל של תהליך פיתוח מבוסס AI, ועל העבודה הארגונית שנדרשת כדי שהשינוי יחזיק. הן מיועדות להנהלות, לכנסים, לימי עיון ולצוותי פיתוח, ומותאמות לקהל.",
        },
        {
          title: "איך בוחרים הרצאה",
          body: "להנהלה ולכנס עסקי מתאימה לרוב ההרצאה על האתגר האמיתי או על עתיד העבודה. לקהל פיתוח מתאימות ההרצאות על Workflow ועל תפקיד האדם כ-Orchestrator. אפשר לבדוק זמינות דרך טופס יצירת הקשר.",
        },
      ],
      challenges: [
        "הקהל כבר שמע הרצאות על כלים, ועדיין לא ברור מה משתנה בארגון.",
        "יש פער בין התלהבות של יחידים לבין דרך עבודה משותפת.",
        "מארגנים צריכים ביו, נושאים ופורמט ברורים.",
      ],
      experience:
        "אלעד התחיל כמפתח, הוביל צוות וניהל קבוצת פיתוח. בארגון פיתוח של כ-300 מפתחים בנה תהליך שבו Agents מבצעים עבודה ואנשים מגדירים, מאשרים ומחליטים. הוא כותב על הנושאים האלה ומעביר אותם כהרצאות.",
      method: [
        "מתאימים את ההרצאה לקהל ולמשך.",
        "מחברים ניסיון מהשטח לשאלות שהארגון צריך לשאול.",
        "משאירים זמן לשאלות, בלי הבטחות ובלי הפחדה.",
      ],
      audience: ["מארגני כנסים", "הנהלות", "מנהלי פיתוח", "ימי עיון בחברות"],
      outcomes: [
        "הבנה ברורה של ההבדל בין שימוש ב-AI לבין שינוי ארגוני.",
        "שאלות מעשיות שאפשר לקחת להנהלה או לצוות.",
        "שפה משותפת על תפקיד האדם לצד Agents.",
      ],
      faqs: [
        {
          question: "האם ההרצאות מתאימות לקהל בלי רקע טכנולוגי?",
          answer: "כן. ההרצאה על עתיד העבודה וההרצאה על האתגר האמיתי מיועדות גם להנהלות ולכנסים עסקיים.",
        },
        {
          question: "מה משך ההרצאה?",
          answer: "בדרך כלל בין חצי שעה לשעה, לפי הפורמט. הפרטים מופיעים בעמוד של כל הרצאה.",
        },
      ],
    },
    en: {
      metaTitle: "AI Speaker on Transformation and the Future of Work: Elad Zoarets",
      metaDescription:
        "Elad Zoarets speaks about AI adoption, Agentic Engineering and the future of work, from hands-on building and rollout experience.",
      h1: "A speaker on artificial intelligence, organizations and the future of work",
      answer:
        "Elad Zoarets is a speaker and AI Transformation expert. His talks focus on what happens after the technology already works: roles, processes, decisions and measurement.",
      sections: [
        {
          title: "What the talks are built on",
          body: "The talks draw on building an AI-based development process and on the organizational work required for a change to last. They are adapted for leadership teams, conferences, study days and engineering audiences.",
        },
        {
          title: "How to choose a talk",
          body: "Leadership teams and business conferences usually fit the talk on the real challenge or the future of work. Engineering audiences usually fit the talks on Workflow and on the human role as Orchestrator. Availability can be checked through the contact form.",
        },
      ],
      challenges: [
        "The audience has already heard tool talks, and still lacks a picture of organizational change.",
        "Individual enthusiasm has not become a shared way of working.",
        "Organizers need a clear bio, topics and format.",
      ],
      experience:
        "Elad started as a developer, led a team and managed an engineering group. In an R&D organization of about 300 developers, he built a process in which Agents do the work and people define, approve and decide. He writes about these topics and presents them as talks.",
      method: [
        "Adapt the talk to the audience and duration.",
        "Connect field experience to the questions the organization needs to ask.",
        "Leave time for questions, without promises and without fear tactics.",
      ],
      audience: ["Conference organizers", "Leadership teams", "Engineering managers", "Company study days"],
      outcomes: [
        "A clear distinction between using AI and changing the organization.",
        "Practical questions that can go back to leadership or the team.",
        "A shared language for the human role alongside Agents.",
      ],
      faqs: [
        {
          question: "Are the talks suitable for audiences without a technical background?",
          answer: "Yes. The future-of-work talk and the talk on the real challenge are also built for leadership teams and business conferences.",
        },
        {
          question: "How long is a talk?",
          answer: "Usually between half an hour and an hour, depending on the format. Details are on each talk page.",
        },
      ],
    },
  },
  {
    slug: "ai-transformation",
    pillar: "transformation",
    service: "advisory",
    relatedTalks: ["the-real-challenge"],
    relatedTopics: ["ai-consultant", "ai-for-executives", "agentic-sdlc"],
    he: {
      metaTitle: "טרנספורמציית AI בארגונים: הטמעה, מדידה ושינוי דרך העבודה",
      metaDescription:
        "איך מובילים טרנספורמציית AI בארגון: מה ההבדל בין אימוץ כלים לשינוי ארגוני, ואיך מתחילים למדוד הצלחה.",
      h1: "טרנספורמציית AI: כשהארגון משתנה, לא רק הכלים",
      answer:
        "טרנספורמציית AI היא שינוי בדרך שבה הארגון עובד, מחליט ומודד הצלחה. שימוש בכלים הוא רק ההתחלה. אלעד זוארץ עובד עם הנהלות וצוותים על הפער בין יכולת טכנולוגית לאימוץ ארגוני.",
      sections: [
        {
          title: "למה פיילוט אינו טרנספורמציה",
          body: "פיילוט יכול להצליח אצל צוות אחד, ואז הארגון חוזר להרגלים הישנים. טרנספורמציה דורשת בעלות ניהולית, תהליך משותף, מדדים והחלטות על מה נשאר אצל אדם.",
        },
        {
          title: "איך מתחילים",
          body: "מתחילים מנקודת פתיחה מדידה, בוחרים תהליך קיים, מתכננים מחדש את חלוקת העבודה בין אדם ל-AI, ומודדים השפעה. זה גם הבסיס לתוכניות ההטמעה באתר.",
        },
      ],
      challenges: [
        "השקעה בכלים בלי החזר ברור.",
        "כל צוות עובד בשיטה אחרת.",
        "ההנהלה יודעת שצריך להשתנות, ולא ברור מאיפה מתחילים.",
      ],
      experience:
        "בארגון פיתוח של כ-300 מפתחים אלעד בנה תהליך פיתוח מבוסס AI מקצה לקצה, והקים AI Guild כדי לקדם שימוש ב-AI. הבנייה וההטמעה לימדו אותו שהטכנולוגיה היא חצי מהעבודה.",
      method: [
        "להגדיר מה נחשב הצלחה לפני שמרחיבים כלים.",
        "לבחור תהליך אחד ולשנות אותו עם הצוות.",
        "למדוד תוצאות מסירה, לא רק מספר משתמשים.",
      ],
      audience: ["מנכ\"לים והנהלה", "CTO ו-VP R&D", "מובילי טרנספורמציה"],
      outcomes: [
        "הבחנה בין אימוץ לבין שינוי ארגוני.",
        "צעדים ראשונים מדידים.",
        "שאלות על תפקידים, מדדים ואחריות.",
      ],
      faqs: [
        {
          question: "איך מובילים טרנספורמציית AI בארגון?",
          answer:
            "מתחילים מתהליך קיים וממדידה, לא מרשימת כלים. אחר כך בונים דרך עבודה שהצוות יכול לחזור עליה, ומיישרים קו עם ההנהלה.",
        },
      ],
    },
    en: {
      metaTitle: "AI Transformation in Organizations: Adoption, Measurement and a New Way of Working",
      metaDescription:
        "How to lead AI transformation: the difference between tool adoption and organizational change, and how to start measuring success.",
      h1: "AI transformation: when the organization changes, not only the tools",
      answer:
        "AI transformation is a change in how an organization works, decides and measures success. Tool use is only the start. Elad Zoarets works with leadership teams and engineers on the gap between technical capability and organizational adoption.",
      sections: [
        {
          title: "Why a pilot is not a transformation",
          body: "A pilot can succeed in one team, and then the organization returns to old habits. Transformation needs management ownership, a shared process, metrics, and decisions about what stays with a person.",
        },
        {
          title: "How to start",
          body: "Start with a measurable baseline, choose an existing process, redesign the division of work between people and AI, and measure the effect. That is also the basis of the adoption programs on this site.",
        },
      ],
      challenges: [
        "Investment in tools without a clear return.",
        "Every team works in a different way.",
        "Leadership knows the organization must change, and the starting point is unclear.",
      ],
      experience:
        "In an R&D organization of about 300 developers, Elad built an end-to-end AI-based development process and founded an AI Guild to promote the use of AI. Building and rollout taught him that technology is half of the job.",
      method: [
        "Define what success means before expanding tools.",
        "Choose one process and change it with the team.",
        "Measure delivery outcomes, not only user counts.",
      ],
      audience: ["CEOs and leadership teams", "CTOs and VPs of R&D", "Transformation leads"],
      outcomes: [
        "A distinction between adoption and organizational change.",
        "Measurable first steps.",
        "Questions about roles, metrics and accountability.",
      ],
      faqs: [
        {
          question: "How do you lead AI transformation in an organization?",
          answer:
            "Start from an existing process and a baseline, not from a list of tools. Then build a way of working the team can repeat, and align with leadership.",
        },
      ],
    },
  },
  {
    slug: "ai-consultant",
    pillar: "transformation",
    service: "advisory",
    relatedTalks: ["the-real-challenge", "future-of-work"],
    relatedTopics: ["ai-transformation", "ai-for-executives", "agentic-engineering"],
    he: {
      metaTitle: "יועץ להטמעת AI ולאסטרטגיית AI לארגונים: אלעד זוארץ",
      metaDescription:
        "ייעוץ להנהלות על איפה להשקיע ב-AI, איך למדוד הצלחה, ואיך לשנות תפקידים ותהליכים בלי הבטחות ריקות.",
      h1: "יועץ אסטרטגי להטמעת AI בארגונים",
      answer:
        "אלעד זוארץ מייעץ להנהלות על אסטרטגיית AI, סדרי עדיפויות, מבנה ארגוני, תהליכי עבודה ומדדי הצלחה. הייעוץ נשען על בנייה והטמעה, לא על מצגת כלים.",
      sections: [
        {
          title: "על מה עובדים בפגישת ייעוץ",
          body: "איפה להתחיל ומה לדחות. אילו תפקידים משתנים לצד Agents. אילו מדדים מראים שהארגון השתפר. איפה ההחלטה נשארת אצל אדם.",
        },
        {
          title: "מתי מספיקה פגישה אחת",
          body: "לפעמים מספיקה שיחה ממוקדת עם מי שכבר עבר את הדרך. אם צריך ליווי ארוך יותר, אפשר לעבור לתוכנית הטמעה עם הצוות.",
        },
      ],
      challenges: [
        "יותר מדי יוזמות AI בלי סדר עדיפויות.",
        "קושי להסביר להנהלה מה השתנה בפועל.",
        "בלבול בין כלי לפרודוקטיביות לבין שינוי תהליך.",
      ],
      experience:
        "הייעוץ נשען על ניסיון כמפתח, כמי שהוביל צוות וניהל קבוצת פיתוח, ועל בניית תהליך Agentic בארגון פיתוח של כ-300 מפתחים.",
      method: [
        "להבין את ההקשר העסקי וההנדסי.",
        "לזהות צוואר בקבוק אחד ששווה לטפל בו.",
        "להמליץ על הצעד הבא, כולל מה לא לעשות.",
      ],
      audience: ["CTO", "VP R&D", "מנכ\"לים", "מנהלי טרנספורמציה"],
      outcomes: ["סדר עדיפויות", "מדדים ראשונים", "המלצה לצעד הבא"],
      faqs: [
        {
          question: "האם הייעוץ מתאים גם לארגון שאינו חברת פיתוח?",
          answer:
            "הניסיון העמוק הוא בארגוני פיתוח. חלק מהשאלות על תפקידים, מדידה והחלטות רלוונטיות גם להנהלות רחבות יותר, וזה נבדק בשיחה.",
        },
      ],
    },
    en: {
      metaTitle: "AI Consultant for Enterprise Adoption and Strategy: Elad Zoarets",
      metaDescription:
        "Advisory for leadership teams on where to invest in AI, how to measure success, and how roles and processes need to change.",
      h1: "A strategic advisor for AI adoption in organizations",
      answer:
        "Elad Zoarets advises leadership teams on AI strategy, priorities, organizational structure, work processes and success metrics. The advisory work draws on building and rollout, not on a tour of tools.",
      sections: [
        {
          title: "What an advisory session covers",
          body: "Where to start and what to postpone. Which roles change alongside Agents. Which metrics show that the organization improved. Where the decision stays with a person.",
        },
        {
          title: "When one session is enough",
          body: "Sometimes a focused conversation with someone who has already been through the path is enough. If longer support is needed, the work can move to an adoption program with the team.",
        },
      ],
      challenges: [
        "Too many AI initiatives without priorities.",
        "Difficulty explaining to leadership what actually changed.",
        "Confusion between a productivity tool and a process change.",
      ],
      experience:
        "The advisory work draws on experience as a developer, as a team leader and engineering group leader, and on building an Agentic process in an R&D organization of about 300 developers.",
      method: [
        "Understand the business and engineering context.",
        "Identify one bottleneck worth treating.",
        "Recommend the next step, including what not to do.",
      ],
      audience: ["CTOs", "VPs of R&D", "CEOs", "Transformation leads"],
      outcomes: ["Priorities", "First metrics", "A recommendation for the next step"],
      faqs: [
        {
          question: "Is the advisory work only for software organizations?",
          answer:
            "The deepest experience is in R&D organizations. Some questions about roles, measurement and decisions also apply to broader leadership teams, and that is checked in conversation.",
        },
      ],
    },
  },
  {
    slug: "agentic-sdlc",
    pillar: "engineering",
    service: "program",
    relatedTalks: ["human-orchestrator", "engineer-the-workflow"],
    relatedTopics: ["agentic-engineering", "software-factory", "ai-transformation"],
    he: {
      metaTitle: "Agentic SDLC: תהליך פיתוח שבו Agents מבצעים ואנשים מחליטים",
      metaDescription:
        "מהו Agentic SDLC, איך הוא בנוי, ולמה Agent לא מחליט לבד שהעבודה הסתיימה. מתוך ניסיון בבנייה בפועל.",
      h1: "Agentic SDLC: מתהליך פיתוח ידני לתהליך מבוקר",
      answer:
        "Agentic SDLC הוא תהליך פיתוח שבו Agents מתכננים ומבצעים חלקים מהעבודה, סקריפטים קובעים עובדות, שערי מעבר שולטים בהתקדמות, ואדם מאשר את התכנון ואת ה-Pull Request.",
      sections: [
        {
          title: "למה כתיבת קוד מהירה אינה מספיקה",
          body: "אם המימוש מאיץ והביקורת, הבדיקות והאינטגרציה נשארים ידניים, צוואר הבקבוק רק זז. לכן צריך לתכנן מחדש את ה-SDLC, לא רק לחבר כלי כתיבה.",
        },
        {
          title: "העיקרון שעליו התהליך עומד",
          body: "Agents חושבים ומבצעים. סקריפטים קובעים עובדות. שערי מעבר שולטים בהתקדמות. אדם מחזיק בכוונה ובהחלטה הסופית. המערכת מחזיקה בביצוע.",
        },
      ],
      challenges: [
        "המפתח נשאר צמוד ל-Agent ומאשר כל צעד.",
        "Agent מדווח שהעבודה הסתיימה בלי ראיות.",
        "אין הבחנה בין בניית התהליך לבין אימוץ ארגוני.",
      ],
      experience:
        "אלעד בנה Agentic SDLC בארגון פיתוח של כ-300 מפתחים. מקרה הבוחן באתר מתאר את האתגר, השערים, נקודות ההחלטה האנושיות והלקחים, בלי לטעון לאימוץ ארגוני מלא ובלי מדדים שלא פורסמו.",
      method: [
        "להתחיל מכוונה ומפרט, לא מפרומפט.",
        "לעצור לאישור אנושי של התכנון.",
        "לאמת באופן דטרמיניסטי לפני שמקדמים מצב.",
        "להשאיר את אישור ה-PR אצל אדם.",
      ],
      audience: ["VP R&D", "מנהלי פיתוח", "Tech Leads", "ארכיטקטים"],
      outcomes: [
        "הבנה של רכיבי התהליך.",
        "הבחנה בין אוטונומיה לבקרה.",
        "שאלות שאפשר לשאול לפני שבונים מערכת כזו.",
      ],
      faqs: [
        {
          question: "מהו Agentic SDLC?",
          answer:
            "זה תהליך פיתוח מבוקר שבו Agents מבצעים עבודה, ורק ראיות ואישור אנושי מקדמים את העבודה לשלב הבא.",
        },
      ],
    },
    en: {
      metaTitle: "Agentic SDLC: A Development Process Where Agents Execute and People Decide",
      metaDescription:
        "What an Agentic SDLC is, how it is structured, and why an Agent should not decide that the work is done. From hands-on building experience.",
      h1: "Agentic SDLC: from a manual development process to a controlled one",
      answer:
        "An Agentic SDLC is a development process in which Agents plan and carry out parts of the work, scripts establish facts, gates control progression, and a person approves the plan and the pull request.",
      sections: [
        {
          title: "Why faster coding is not enough",
          body: "If implementation speeds up while review, testing and integration stay manual, the bottleneck only moves. The SDLC has to be redesigned, not only connected to a writing tool.",
        },
        {
          title: "The principle the process stands on",
          body: "Agents reason and execute. Scripts establish facts. Gates control progression. A person owns intent and the final decision. The system owns execution.",
        },
      ],
      challenges: [
        "The developer stays attached to the Agent and approves every step.",
        "An Agent reports that the work is done without evidence.",
        "There is no distinction between building the process and organizational adoption.",
      ],
      experience:
        "Elad built an Agentic SDLC in an R&D organization of about 300 developers. The case study on this site describes the challenge, the gates, the human decision points and the lessons, without claiming organization-wide adoption and without unpublished metrics.",
      method: [
        "Start from intent and a specification, not from a prompt.",
        "Stop for human approval of the plan.",
        "Verify deterministically before advancing state.",
        "Leave pull-request approval with a person.",
      ],
      audience: ["VPs of R&D", "Engineering managers", "Tech Leads", "Architects"],
      outcomes: [
        "An understanding of the process components.",
        "A distinction between autonomy and control.",
        "Questions to ask before building such a system.",
      ],
      faqs: [
        {
          question: "What is an Agentic SDLC?",
          answer:
            "It is a controlled development process in which Agents carry out work, and only evidence plus human approval move the work to the next stage.",
        },
      ],
    },
  },
  {
    slug: "ai-for-executives",
    pillar: "transformation",
    service: "talk",
    relatedTalks: ["the-real-challenge", "future-of-work"],
    relatedTopics: ["ai-speaker", "ai-transformation", "future-of-work"],
    he: {
      metaTitle: "AI להנהלות: הרצאה וייעוץ על טרנספורמציה, תפקידים ומדידה",
      metaDescription:
        "מה הנהלה צריכה לדעת על הטמעת AI: לא רשימת כלים, אלא תפקידים, החלטות, מדדים והפער בין שימוש לבין שינוי ארגוני.",
      h1: "בינה מלאכותית להנהלות: מה משתנה כשהמכונה מתחילה לעבוד",
      answer:
        "הנהלה לא צריכה עוד סקירת כלים. היא צריכה להבין מה AI משנה בתפקידים, בהחלטות ובמדידה, ואיך מובילים שינוי אחרי שהפיילוט כבר עבד.",
      sections: [
        {
          title: "השאלות שהנהלה צריכה לשאול",
          body: "האם הארגון כולו הפך ליעיל יותר, או שרק אנשים מסוימים עובדים מהר יותר? מי אחראי לתוצאה כש-Agent מבצע חלק מהעבודה? איך יודעים שההשקעה מחזירה ערך?",
        },
        {
          title: "איך אלעד עובד עם הנהלות",
          body: "דרך הרצאה, פגישת ייעוץ, או שילוב של השתיים. אין צורך ברקע טכנולוגי כדי לדון בעתיד העבודה ובהשלכות הארגוניות.",
        },
      ],
      challenges: [
        "לחץ לאמץ AI בלי הגדרת הצלחה.",
        "פער בין דיווחי שימוש לבין תוצאות עסקיות.",
        "חשש מתפקידים, בלי מסגרת לחשוב עליהם.",
      ],
      experience:
        "אלעד עובד עם הנהלות וצוותים על השינוי, אחרי שבנה תהליך שבו Agents מבצעים עבודה בארגון פיתוח של כ-300 מפתחים.",
      method: [
        "להפריד בין יכולת טכנולוגית לבין אימוץ.",
        "להגדיר מדדים לפני הרחבה.",
        "לשמור החלטות מהותיות אצל אנשים.",
      ],
      audience: ["מנכ\"לים", "הנהלה בכירה", "דירקטוריונים ופורומים עסקיים"],
      outcomes: ["שפה משותפת להנהלה", "שאלות מדידה", "כיוון לצעד הבא"],
      faqs: [
        {
          question: "האם צריך רקע טכנולוגי?",
          answer: "לא. ההרצאות להנהלה בנויות סביב ארגון, תפקידים והחלטות.",
        },
      ],
    },
    en: {
      metaTitle: "AI for Executives: Talks and Advisory on Transformation, Roles and Measurement",
      metaDescription:
        "What leadership teams need to know about AI adoption: not a tool list, but roles, decisions, metrics and the gap between use and organizational change.",
      h1: "AI for executives: what changes when machines start doing the work",
      answer:
        "A leadership team does not need another tool survey. It needs to understand what AI changes in roles, decisions and measurement, and how to lead the change after a pilot has already worked.",
      sections: [
        {
          title: "Questions a leadership team should ask",
          body: "Has the organization as a whole become more effective, or are only some people working faster? Who owns the outcome when an Agent does part of the work? How do you know the investment is returning value?",
        },
        {
          title: "How Elad works with leadership teams",
          body: "Through a talk, an advisory session, or both. No technical background is needed to discuss the future of work and the organizational implications.",
        },
      ],
      challenges: [
        "Pressure to adopt AI without a definition of success.",
        "A gap between usage reports and business results.",
        "Concern about roles, without a frame for thinking about them.",
      ],
      experience:
        "Elad works with leadership teams and engineers on the change, after building a process in which Agents do the work in an R&D organization of about 300 developers.",
      method: [
        "Separate technical capability from adoption.",
        "Define metrics before expanding.",
        "Keep consequential decisions with people.",
      ],
      audience: ["CEOs", "Senior leadership", "Business forums"],
      outcomes: ["A shared language for leadership", "Measurement questions", "A direction for the next step"],
      faqs: [
        {
          question: "Is a technical background required?",
          answer: "No. The leadership talks are built around the organization, roles and decisions.",
        },
      ],
    },
  },
  {
    slug: "agentic-engineering",
    pillar: "engineering",
    service: "workshop",
    relatedTalks: ["engineer-the-workflow", "human-orchestrator"],
    relatedTopics: ["agentic-sdlc", "software-factory", "ai-transformation"],
    he: {
      metaTitle: "Agentic Engineering: פיתוח תוכנה עם Agents, בקרה ותפקיד האדם",
      metaDescription:
        "מהו Agentic Engineering, מתי Agent אחד מספיק, ואיך מגדירים עבודה כך שאפשר לבדוק אותה.",
      h1: "Agentic Engineering: כשהעבודה עוברת מפרומפט לתהליך",
      answer:
        "Agentic Engineering הוא תכנון ובנייה של תהליכים שבהם Agents מתכננים, מבצעים, בודקים ומתקנים, והאדם מגדיר את העבודה, מתכנן את הביצוע ומאמת את התוצאה.",
      sections: [
        {
          title: "מפרומפט ל-Workflow",
          body: "שימוש נקודתי ב-AI פותר בעיה פעם אחת. Workflow חוזר מגדיר מטרה, גבולות, ראיות ותנאי עצירה. בלי זה כל צוות ממציא את השיטה מחדש.",
        },
        {
          title: "תפקיד האדם",
          body: "האדם אינו חייב לאשר כל פעולה. הוא צריך להגדיר את העבודה, לתכנן את הביצוע, לדרוש ראיות, ולעצור כשיש סיכון, חריגה או החלטת מוצר.",
        },
      ],
      challenges: [
        "מפתחים כותבים מהר יותר, והמוצר לא מגיע מהר יותר.",
        "אין הגדרת עבודה שאפשר לבדוק.",
        "Agent מחליט לבד שהמשימה הושלמה.",
      ],
      experience:
        "אלעד בונה תהליכים שבהם Agents מבצעים משימות פיתוח, ומלמד צוותים איך לעבוד איתם בסדנה מעשית ובהרצאות.",
      method: [
        "להגדיר מה בונים ומה נחשב הצלחה.",
        "לתת ל-Agent לבצע בתוך גבולות.",
        "לאמת בסקריפטים ובבדיקות, לא בהצהרה.",
      ],
      audience: ["מפתחים", "Tech Leads", "מנהלי צוותים", "אנשי מוצר"],
      outcomes: ["הגדרת עבודה כתובה", "רשימת בדיקה לקבלת תוצאה", "הבנה מתי לעצור Agent"],
      faqs: [
        {
          question: "האם צריך מערכת מרובת Agents כדי להתחיל?",
          answer: "לא. לפעמים Agent אחד ותהליך ברור מספיקים. אורקסטרציה נדרשת כשהעבודה חוזרת, מורכבת וצריכה אמינות.",
        },
      ],
    },
    en: {
      metaTitle: "Agentic Engineering: Software Development with Agents, Control and the Human Role",
      metaDescription:
        "What Agentic Engineering is, when one Agent is enough, and how to define work so it can be checked.",
      h1: "Agentic Engineering: when the work moves from a prompt to a process",
      answer:
        "Agentic Engineering is the design and building of processes in which Agents plan, execute, test and fix, while a person defines the work, designs the execution and verifies the outcome.",
      sections: [
        {
          title: "From prompt to Workflow",
          body: "A one-off use of AI solves a problem once. A repeatable Workflow defines a goal, boundaries, evidence and a stopping condition. Without that, every team invents the method again.",
        },
        {
          title: "The human role",
          body: "A person does not have to approve every action. A person does need to define the work, design the execution, ask for evidence, and stop the Agent when there is risk, a boundary breach or a product decision.",
        },
      ],
      challenges: [
        "Developers write faster, and the product does not reach customers any faster.",
        "There is no work definition that can be checked.",
        "An Agent decides on its own that the task is complete.",
      ],
      experience:
        "Elad builds processes in which Agents carry out development tasks, and teaches teams how to work with them in a hands-on workshop and in talks.",
      method: [
        "Define what is being built and what success looks like.",
        "Let the Agent execute inside boundaries.",
        "Verify with scripts and tests, not with a claim.",
      ],
      audience: ["Developers", "Tech Leads", "Team managers", "Product people"],
      outcomes: ["A written work definition", "A checklist for accepting a result", "Clarity on when to stop an Agent"],
      faqs: [
        {
          question: "Do you need a multi-agent system to start?",
          answer: "No. Sometimes one Agent and a clear process are enough. Orchestration is needed when the work is recurring, complex and must be reliable.",
        },
      ],
    },
  },
  {
    slug: "software-factory",
    pillar: "engineering",
    service: "program",
    relatedTalks: ["human-orchestrator", "engineer-the-workflow"],
    relatedTopics: ["agentic-sdlc", "agentic-engineering"],
    he: {
      metaTitle: "מפעל תוכנה אוטונומי: איך בונים תהליך פיתוח מבוקר עם Agents",
      metaDescription:
        "איך בונים מפעל תוכנה אוטונומי: לא עוד Agents במקביל, אלא תהליך עם כוונה, שערים, ראיות ואישור אנושי.",
      h1: "מפעל תוכנה אוטונומי: מערכת, לא אוסף Agents",
      answer:
        "מפעל תוכנה אוטונומי הוא מערכת שמעבירה עבודה מכוונה עסקית לשינוי מאומת. הוא נשען על אורקסטרציה, גבולות, ראיות והחלטות אנושיות. הרבה Agents במקביל אינם מפעל.",
      sections: [
        {
          title: "מה הופך תהליך למפעל",
          body: "קלט מוגדר, שלבים עם אחריות, שערי מעבר, בידוד בין משימות, ואיסוף ראיות. בלי אלה, האצה של כתיבת קוד רק מייצרת יותר עבודה שממתינה לביקורת.",
        },
        {
          title: "מה עדיין לא הוכח כאן",
          body: "האתר מתאר בנייה של תהליך כזה ואת הלקחים ממנה. הוא אינו טוען שהארגון כולו עבר לעבוד כך, ואינו מפרסם מדדי ביצוע שלא אומתו לפרסום.",
        },
      ],
      challenges: [
        "רצון להריץ הרבה Agents בלי ניתוח תלויות.",
        "חוסר בידוד בין סביבות עבודה.",
        "בלבול בין סיום ריצה לבין השלמת העבודה.",
      ],
      experience:
        "הניסיון מגיע מבניית Agentic SDLC: כוונה, תכנון, אישור אנושי, ביצוע, אימות, ביקורת ואישור PR.",
      method: [
        "להגדיר כוונה ומפרט.",
        "לפרק עבודה רק כשיש תלויות ברורות.",
        "לאמת לפני קידום מצב.",
        "להחזיר לאדם החלטות מהותיות.",
      ],
      audience: ["VP R&D", "ראשי פלטפורמה", "מנהלי פיתוח"],
      outcomes: ["הגדרה של מפעל תוכנה", "רשימת רכיבים הכרחיים", "הבחנה בין בנייה לאימוץ"],
      faqs: [
        {
          question: "איך בונים מפעל תוכנה אוטונומי?",
          answer:
            "מתחילים מתהליך מבוקר למשימה אחת, עם שערי אישור וראיות. רק אחר כך מרחיבים. אוטונומיה בלי בקרה אינה מפעל.",
        },
      ],
    },
    en: {
      metaTitle: "Autonomous Software Factory: How to Build a Controlled Development Process with Agents",
      metaDescription:
        "How to build an autonomous software factory: not more Agents in parallel, but a process with intent, gates, evidence and human approval.",
      h1: "An autonomous software factory is a system, not a pile of Agents",
      answer:
        "An autonomous software factory is a system that moves work from business intent to a verified change. It depends on orchestration, boundaries, evidence and human decisions. Many Agents in parallel are not a factory.",
      sections: [
        {
          title: "What turns a process into a factory",
          body: "Defined input, stages with responsibility, gates, isolation between tasks, and collected evidence. Without those, faster coding only creates more work waiting for review.",
        },
        {
          title: "What is not claimed here",
          body: "This site describes building such a process and the lessons from it. It does not claim that an entire organization moved to this way of working, and it does not publish unverified performance metrics.",
        },
      ],
      challenges: [
        "A wish to run many Agents without dependency analysis.",
        "No isolation between workspaces.",
        "Confusion between the end of a run and completion of the work.",
      ],
      experience:
        "The experience comes from building an Agentic SDLC: intent, planning, human approval, execution, validation, review and PR approval.",
      method: [
        "Define intent and a specification.",
        "Split work only when dependencies are clear.",
        "Verify before advancing state.",
        "Return consequential decisions to a person.",
      ],
      audience: ["VPs of R&D", "Platform leads", "Engineering managers"],
      outcomes: ["A definition of a software factory", "A list of required components", "A distinction between building and adoption"],
      faqs: [
        {
          question: "How do you build an autonomous software factory?",
          answer:
            "Start with a controlled process for one kind of task, with approval gates and evidence. Expand only after that. Autonomy without control is not a factory.",
        },
      ],
    },
  },
  {
    slug: "future-of-work",
    pillar: "future",
    service: "talk",
    relatedTalks: ["future-of-work"],
    relatedTopics: ["ai-for-executives", "ai-speaker", "ai-transformation"],
    he: {
      metaTitle: "עתיד העבודה ובינה מלאכותית: תפקידים, ארגונים וכלכלה",
      metaDescription:
        "מה קורה לתפקידים, למקצועות ולארגונים כש-AI מבצע חלק מהעבודה. הרצאה וכתיבה של אלעד זוארץ.",
      h1: "עתיד העבודה: מה קורה כשהמכונה מתחילה לעבוד",
      answer:
        "עתיד העבודה אינו רק שאלה של מהירות. כשמכונה מבצעת עבודה שאנשים עשו, משתנים התפקידים, מבנה הארגון, הדרך שבה צוברים מומחיות, והקשר בין ייצור להכנסה.",
      sections: [
        {
          title: "מעבר לפרודוקטיביות",
          body: "רוב השיחה על AI עוסקת בכמה מהר אפשר לעבוד. השאלה הארגונית והחברתית היא מה נשאר אנושי, איך מגדלים אנשים, ומה עבודה נותנת מעבר לפרנסה.",
        },
        {
          title: "איך אלעד ניגש לנושא",
          body: "מתוך בנייה של תהליכים שבהם מכונה מבצעת עבודה, ומתוך כתיבה על כלכלה, סולם קריירה והפער בין קצב הטכנולוגיה לקצב ההסתגלות. בלי הפחדה ובלי הבטחות.",
        },
      ],
      challenges: [
        "ארגונים מודדים מהירות ולא שואלים מה קורה לתפקידים.",
        "עבודת כניסה נעלמת לפני שיש דרך חדשה לצבור שיקול דעת.",
        "הנהלות צריכות שפה לדון בנושא בלי סיסמאות.",
      ],
      experience:
        "אלעד מרצה על עתיד העבודה להנהלות ולכנסים, וכותב על ההשלכות הארגוניות, הכלכליות והחברתיות של AI.",
      method: [
        "להפריד בין עובדות, השערות ויעדים.",
        "לחבר את השינוי הטכני לשאלות ארגוניות.",
        "להשאיר להנהלה שאלות מעשיות.",
      ],
      audience: ["הנהלות", "כנסים עסקיים", "גופים ציבוריים", "ארגונים פיננסיים"],
      outcomes: ["מסגרת לחשיבה", "שאלות על תפקידים ומבנה", "חיבור לכתיבה ולכתיבה הציבורית"],
      faqs: [
        {
          question: "האם הנושא מתאים לכנס שאינו טכנולוגי?",
          answer: "כן. ההרצאה על עתיד העבודה מיועדת גם לקהל בלי רקע טכנולוגי.",
        },
      ],
    },
    en: {
      metaTitle: "The Future of Work and AI: Roles, Organizations and the Economy",
      metaDescription:
        "What happens to roles, professions and organizations when AI does part of the work. Talks and writing by Elad Zoarets.",
      h1: "The future of work: what happens when machines start working",
      answer:
        "The future of work is not only a question of speed. When a machine does work that people used to do, roles, organizational structure, the way expertise is built, and the link between production and income all change.",
      sections: [
        {
          title: "Beyond productivity",
          body: "Most conversations about AI are about how fast we can work. The organizational and social question is what stays human, how people grow, and what work gives beyond a living.",
        },
        {
          title: "How Elad approaches the topic",
          body: "From building processes in which machines do work, and from writing about the economy, the career ladder, and the gap between the pace of technology and the pace of adaptation. Without fear and without promises.",
        },
      ],
      challenges: [
        "Organizations measure speed and do not ask what happens to roles.",
        "Entry-level work disappears before a new path to judgment exists.",
        "Leadership teams need a language for the topic without slogans.",
      ],
      experience:
        "Elad speaks about the future of work to leadership teams and conferences, and writes about the organizational, economic and social implications of AI.",
      method: [
        "Separate facts, hypotheses and goals.",
        "Connect the technical change to organizational questions.",
        "Leave leadership teams with practical questions.",
      ],
      audience: ["Leadership teams", "Business conferences", "Public bodies", "Financial organizations"],
      outcomes: ["A frame for thinking", "Questions about roles and structure", "A link to the public writing"],
      faqs: [
        {
          question: "Is the topic suitable for a non-technical conference?",
          answer: "Yes. The future-of-work talk is also built for audiences without a technical background.",
        },
      ],
    },
  },
];

export function topicBySlug(slug: string) {
  return topicPages.find((topic) => topic.slug === slug);
}

export function topicCopy(topic: TopicPage, locale: Locale) {
  return locale === "he" ? topic.he : topic.en;
}
