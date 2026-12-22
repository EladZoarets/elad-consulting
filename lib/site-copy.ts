import type { Locale } from "@/lib/i18n";

export type ServiceId = "talk" | "workshop" | "advisory" | "program" | "other";

export const serviceIds: ServiceId[] = ["talk", "workshop", "advisory", "program", "other"];

export function parseService(value: string | undefined): ServiceId | "" {
  if (value && (serviceIds as string[]).includes(value)) return value as ServiceId;
  return "";
}

export function contactHref(locale: Locale, service?: ServiceId) {
  const base = `/${locale}/contact`;
  if (!service) return base;
  return `${base}?service=${service}`;
}

type LinkPhrase = { phrase: string; href: string };

type AudienceItem = { label: string; text: string; links: LinkPhrase[] };

type TalkCopy = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  why: string;
  audience: string;
  take: string[];
  format?: string;
  outline?: string[];
};

type ArticleCard = { question: string; title: string; href?: string };

export type SiteCopy = {
  meta: { title: string; description: string };
  name: string;
  nav: { href: string; label: string }[];
  navCta: string;
  langSwitch: string;
  openMenu: string;
  closeMenu: string;
  footer: {
    tagline: string;
    links: { href: string; label: string }[];
    email: string;
    profileLabel: string;
    articlesLabel: string;
    rights: string;
  };
  panelEmail: string;
  hero: {
    eyebrow: string;
    identity: string;
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    primary: string;
    secondary: string;
  };
  challenges: { title: string; items: string[]; close: string };
  ways: {
    title: string;
    talks: { title: string; question: string; body: string; fit: string; cta: string; href: string };
    rest: { title: string; question: string; body: string; extra?: string; cta: string; href: string }[];
  };
  caseStudy: {
    title: string;
    p1: string;
    p2: string;
    lead: string;
    questions: string[];
    quote: string;
    videoCta: string;
    videoDesc: string;
  };
  topics: { title: string; items: { title: string; body: string }[] };
  views: { title: string; items: { title: string; body: string; links: LinkPhrase[] }[] };
  audience: { title: string; items: AudienceItem[] };
  articlesHome: { title: string; intro: string; cards: ArticleCard[]; cta: string };
  aboutHome: { title: string; text: string; cta: string };
  photoAlt: string;
  labels: {
    why: string;
    for: string;
    take: string;
    format: string;
    outline: string;
    whyWorth: string;
    participants: string;
    topics: string;
    youGet: string;
    orgGets: string;
    need: string;
    possible: string;
    how: string;
  };
  talksPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    details: string;
    bottom: string;
    bottomLink: LinkPhrase;
  };
  talks: TalkCopy[];
  talkCta: string;
  workshops: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    intro: string;
    name: string;
    why: string;
    audience: string;
    gets: string[];
    format: string;
    cta: string;
  };
  advisory: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    intro: string;
    topics: string[];
    youGet: string;
    format: string;
    cta: string;
  };
  programs: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    subtitle: string;
    intro: string;
    how: string[];
    audience: string;
    gets: string[];
    format: string;
    need: string;
    cta: string;
  };
  perspectives: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    articles: ArticleCard[];
    cta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    bio: string[];
    paragraphs: string[];
    sections: { title: string; body: string }[];
    cta: string;
  };
  organizers: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    shortLabel: string;
    shortBio: string;
    longLabel: string;
    longBio: string;
    copy: string;
    topicsLabel: string;
    topics: string;
    formatsLabel: string;
    formats: string;
    cta: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    interest: string;
    choose: string;
    options: { id: ServiceId; label: string }[];
    name: string;
    email: string;
    org: string;
    messageLabel: string;
    messagePlaceholder: string;
    fieldErrors: { name: string; email: string };
    submit: string;
    success: string;
    error: string;
    emailLine: string;
    talk: { event: string; eventOptions: string[]; size: string; date: string };
    workshop: { size: string; sizeHint: string; timing: string };
    advisory: { role: string; question: string };
    program: { size: string; process: string };
  };
  video: { heroLabel: string; caseLabel: string; caseLines: string[] };
};

const sdlc = "https://medium.com/@eladzoarets/building-an-agentic-sdlc-what-i-learned-when-ai-started-writing-the-code-141f433056be";
const dayAfter = "https://medium.com/@eladzoarets/the-day-after-work-what-happens-when-an-economy-no-longer-needs-its-workers-be77e3ec35a2";
const neverDone = "https://medium.com/@eladzoarets/agents-should-never-decide-they-are-done-ffe2389c0873";
const superhuman = "https://medium.com/@eladzoarets/the-superhuman-ai-researcher-when-progressoutruns-humanity-613e21692d39";
const orchestrator = "https://medium.com/@eladzoarets/from-supervisor-to-orchestrator-the-next-evolution-of-the-software-developer-24425faa3990";
const series = "https://www.linkedin.com/in/eladz/recent-activity/articles/";

const he: SiteCopy = {
  meta: {
    title: "אלעד זוארץ: מרצה ומומחה להטמעת AI וטרנספורמציית AI בארגונים",
    description:
      "אלעד זוארץ הוא מרצה, יועץ ומומחה לטרנספורמציית AI. הרצאות, סדנאות, ייעוץ ותוכניות הטמעה על AI Transformation, Agentic Engineering ועתיד העבודה.",
  },
  name: "אלעד זוארץ",
  nav: [
    { href: "/talks", label: "הרצאות" },
    { href: "/workshops", label: "סדנאות" },
    { href: "/advisory", label: "ייעוץ" },
    { href: "/programs", label: "תוכניות הטמעה" },
    { href: "/perspectives", label: "נקודות מבט" },
    { href: "/about", label: "אודות" },
  ],
  navCta: "לשיחה קצרה",
  langSwitch: "EN",
  openMenu: "פתיחת תפריט",
  closeMenu: "סגירת תפריט",
  footer: {
    tagline: "אלעד זוארץ | AI Transformation, Agentic Engineering ועתיד העבודה",
    links: [
      { href: "/talks", label: "הרצאות" },
      { href: "/workshops", label: "סדנאות" },
      { href: "/advisory", label: "ייעוץ" },
      { href: "/programs", label: "תוכניות הטמעה" },
      { href: "/perspectives", label: "נקודות מבט" },
      { href: "/about", label: "אודות" },
      { href: "/case-studies", label: "מקרי בוחן" },
      { href: "/faq", label: "שאלות נפוצות" },
      { href: "/ai-speaker", label: "מרצה ל-AI" },
      { href: "/ai-transformation", label: "טרנספורמציית AI" },
      { href: "/organizers", label: "למארגני אירועים" },
      { href: "/contact", label: "יצירת קשר" },
    ],
    email: "eladzoarets@gmail.com",
    profileLabel: "הפרופיל המקצועי שלי",
    articlesLabel: "המאמרים שלי",
    rights: "© 2026 אלעד זוארץ",
  },
  panelEmail: "או כתבו לי: eladzoarets@gmail.com",
  hero: {
    eyebrow: "AI Transformation · Agentic Engineering · עתיד העבודה",
    identity: "אלעד זוארץ | מרצה ומומחה להטמעת בינה מלאכותית וטרנספורמציית AI בארגונים",
    title: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת.",
    subtitle: "ארגונים משקיעים ב-AI, העובדים משתמשים בו, אבל האם הארגון כולו הפך ליעיל יותר?",
    p1: "בארגון פיתוח של כ-300 מפתחים בניתי תהליך פיתוח מבוסס AI מקצה לקצה. שם גיליתי עד כמה גדול הפער בין מה שהטכנולוגיה מסוגלת לעשות לבין היכולת של ארגונים להשתנות.",
    p2: "מתוך הניסיון הזה אני מציע הרצאות, סדנאות מעשיות, ייעוץ להנהלות ותוכניות הטמעה שעוזרות לארגונים לבחון מחדש את הדרך שבה הם עובדים, מקבלים החלטות ומודדים הצלחה.",
    primary: "להרצאות",
    secondary: "לתיאום שיחת היכרות",
  },
  challenges: {
    title: "כולם משתמשים ב-AI. אז למה הארגון לא מתקדם מהר יותר?",
    items: [
      "השקעתם בכלי AI, ועדיין קשה להראות החזר על ההשקעה.",
      "המפתחים כותבים קוד מהר יותר, אבל המוצר לא מגיע מהר יותר ללקוחות.",
      "כל צוות מפתח לעצמו שיטות עבודה שונות.",
      "הפיילוט הצליח, אבל העובדים חזרו להרגלים הישנים.",
      "אתם יודעים שהארגון צריך להשתנות, אבל לא ברור מאיפה מתחילים.",
    ],
    close: "היכולות של AI משתנות במהירות. האם הארגונים משתנים באותו הקצב?",
  },
  ways: {
    title: "ארבע דרכים לעבוד איתי",
    talks: {
      title: "הרצאות",
      question: "איך AI משנה את הדרך שבה אנחנו עובדים?",
      body: "ארבע הרצאות המשלבות ניסיון מעשי, מחקרים ושאלות על עתיד העבודה, תפקיד האדם והיכולת של ארגונים להשתנות בעידן ה-AI.",
      fit: "מתאים לכנסים, אירועי חברה, ימי עיון והנהלות.",
      cta: "לכל ההרצאות",
      href: "/talks",
    },
    rest: [
      {
        title: "סדנאות מעשיות",
        question: "בונים Agent ולומדים איך לעבוד איתו.",
        body: "המשתתפים מתנסים בתכנון ובנייה של תהליכי עבודה מבוססי Agents, בהגדרת מטרות, בחלוקת אחריות ובבקרת התוצאות.",
        cta: "מה נבנה בסדנה?",
        href: "/workshops",
      },
      {
        title: "ייעוץ אסטרטגי",
        question: "איפה נכון להשקיע ב-AI ואיך מודדים הצלחה?",
        body: "עבודה עם הנהלות על זיהוי הזדמנויות, קביעת סדרי עדיפויות, מבנה ארגוני, תהליכי עבודה ומדדי הצלחה.",
        extra: "ניתן להתחיל גם בפגישת ייעוץ ממוקדת.",
        cta: "לפרטים על הייעוץ",
        href: "/advisory",
      },
      {
        title: "תוכניות הטמעה",
        question: "מהפיילוט לשגרת העבודה.",
        body: "בחירת תהליך קיים בארגון, תכנון מחדש של חלוקת העבודה בין האדם ל-AI, בניית פתרון, הטמעה בצוות ומדידת ההשפעה.",
        cta: "לתוכניות ההטמעה",
        href: "/programs",
      },
    ],
  },
  caseStudy: {
    title: "מה קורה כשה-AI כבר מסוגל לבצע את העבודה?",
    p1: "בארגון פיתוח של כ-300 מפתחים בניתי תהליך שבו Agents מקבלים דרישה עסקית, מתכננים את העבודה, כותבים קוד, מבצעים בדיקות, עורכים ביקורת ומתקנים את התוצר.",
    p2: "האדם מגדיר את המטרה, מאשר את התכנון ומקבל את ההחלטות המרכזיות.",
    lead: "אבל כשהטכנולוגיה התחילה לעבוד, עלו שאלות מורכבות יותר.",
    questions: [
      "איך גורמים לצוותים לשנות הרגלי עבודה?",
      "על אילו החלטות אפשר לסמוך על AI?",
      "איך משתנה תפקידו של המפתח?",
      "איך יודעים שהארגון באמת השתפר?",
    ],
    quote: "הבנייה לימדה אותי הרבה על Agents. ההטמעה לימדה אותי יותר על ארגונים.",
    videoCta: "צפו בתהליך בפעולה (46 שניות)",
    videoDesc: "התהליך מדרישה עסקית ועד החלטה סופית של אדם.",
  },
  topics: {
    title: "תחומי המומחיות",
    items: [
      {
        title: "AI Transformation",
        body: "איך הופכים שימוש אישי ב-AI לשינוי ארגוני, מתכננים מחדש תהליכי עבודה ומודדים את ההשפעה על התוצאות העסקיות.",
      },
      {
        title: "Agentic Engineering",
        body: "איך בונים מערכות שבהן Agents מתכננים, מבצעים, בודקים ומתקנים, ומה תפקידו של האדם בתהליך.",
      },
      {
        title: "עתיד העבודה",
        body: "מה קורה לתפקידים, למקצועות, למבנה הארגוני ולכלכלה כשהמכונה מסוגלת לקחת אחריות על חלקים הולכים וגדלים מהעבודה.",
      },
    ],
  },
  views: {
    title: "ארבע נקודות מבט על השינוי",
    items: [
      {
        title: "כמפתח תוכנה",
        body: "בניתי מערכות ותהליכי עבודה שבהם Agents מבצעים משימות פיתוח מורכבות מקצה לקצה.",
        links: [
          { phrase: "המאמר Building an Agentic SDLC", href: sdlc },
          { phrase: "מקרה הבוחן", href: "/case-studies/agentic-sdlc" },
        ],
      },
      {
        title: "כמנהל פיתוח",
        body: "הובלתי צוותים וקבוצת פיתוח. אני מכיר את המתח שבין מהירות, איכות, אחריות ותוצאות עסקיות.",
        links: [{ phrase: "המאמר Agents Should Never Decide They Are Done", href: neverDone }],
      },
      {
        title: "כמוביל שינוי ארגוני",
        body: "הקמתי AI Guild, הובלתי תהליכי הטמעה והתמודדתי עם הפער בין יכולת טכנולוגית לאימוץ ארגוני.",
        links: [
          {
            phrase: 'ההרצאה "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת"',
            href: "/talks/the-real-challenge",
          },
        ],
      },
      {
        title: "ככותב וכמרצה",
        body: "אני עוסק באופן קבוע בשאלות על עתיד העבודה, תפקיד האדם וההשלכות הארגוניות והכלכליות של AI.",
        links: [
          { phrase: "המאמר The Day After Work", href: dayAfter },
          { phrase: "כל נקודות המבט", href: "/perspectives" },
        ],
      },
    ],
  },
  audience: {
    title: "למי זה מתאים",
    items: [
      { label: "CTO ו-VP R&D:", text: "מהשימוש האישי ב-AI לדרך עבודה של הארגון.", links: [] },
      { label: 'מנכ"לים והנהלה בכירה:', text: "איך AI משנה תפקידים והחלטות.", links: [] },
      { label: "מובילי חדשנות וטרנספורמציה:", text: "מפיילוטים לשינוי שיטתי.", links: [] },
      { label: "מנהלי L&D:", text: "הכשרה בדרך עבודה שנשארת רלוונטית גם כשהכלים מתחלפים.", links: [] },
      {
        label: "מארגני כנסים ואירועים:",
        text: "זווית חדשה על AI ועתיד העבודה. קישור: למארגני אירועים",
        links: [{ phrase: "למארגני אירועים", href: "/organizers" }],
      },
      { label: "גופים ציבוריים וארגונים פיננסיים:", text: "מה AI משנה במקצועות ובכלכלה.", links: [] },
    ],
  },
  articlesHome: {
    title: "שאלות שמעסיקות אותי",
    intro: "כל מאמר מתחיל משאלה.",
    cards: [
      {
        question: "מה נשאר מתפקיד המפתח כשה-AI מתכנן ומבצע את העבודה?",
        title: "מ-Supervisor ל-Orchestrator: השינוי בתפקיד מפתח התוכנה",
        href: "/perspectives/supervisor-to-orchestrator",
      },
      {
        question: "מה קורה לכלכלה שכבר אינה זקוקה לכל העובדים שלה?",
        title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
        href: "/perspectives/day-after-work",
      },
      {
        question: "מה למדתי כשנתתי ל-AI אחריות על תהליך הפיתוח?",
        title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
        href: "/perspectives/building-an-agentic-sdlc",
      },
    ],
    cta: "לכל המאמרים ונקודות המבט",
  },
  aboutHome: {
    title: "קצת עליי",
    text: "התחלתי כמפתח, הובלתי צוות וניהלתי קבוצת פיתוח. היום אני בונה תהליכים שבהם Agents מבצעים עבודה, עובד עם הנהלות וצוותים על השינוי, וכותב על עתיד העבודה. אני מאמין שהשאלה החשובה היא איזו מערכת יחסים אנחנו רוצים ליצור עם המכונה.",
    cta: "עוד עליי",
  },
  photoAlt: "אלעד זוארץ",
  labels: {
    why: "על מה ההרצאה",
    for: "למי",
    take: "מה הקהל לוקח",
    format: "פורמט",
    outline: "מבנה",
    whyWorth: "מה נבנה בסדנה?",
    participants: "מה המשתתפים מקבלים",
    topics: "נושאים",
    youGet: "מה מקבלים",
    orgGets: "מה הארגון מקבל",
    need: "מה צריך מכם",
    possible: "נושאים אפשריים",
    how: "איך זה עובד",
  },
  talksPage: {
    metaTitle: "הרצאות על AI, ארגונים ועתיד העבודה: אלעד זוארץ",
    metaDescription: "ארבע הרצאות על מה שקורה לארגון, לתהליך ולאדם כש-AI מתחיל לבצע חלק מהעבודה.",
    title: "הרצאות",
    intro: "ארבע הרצאות על מה שקורה לארגון, לתהליך ולאדם כש-AI מתחיל לבצע חלק מהעבודה. כל הרצאה מותאמת לקהל.",
    details: "לפרטי ההרצאה",
    bottom: "מארגנים אירוע? ביו ופרטים טכניים בעמוד למארגני אירועים.",
    bottomLink: { phrase: "למארגני אירועים", href: "/organizers" },
  },
  talks: [
    {
      slug: "the-real-challenge",
      metaTitle: "הרצאה על הטמעת AI וטרנספורמציית AI בארגונים: האתגר האמיתי",
      metaDescription: "הרצאה של אלעד זוארץ על הטמעת בינה מלאכותית וטרנספורמציית AI בארגונים. מה נדרש אחרי שהטכנולוגיה כבר עובדת.",
      title: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת",
      subtitle: "הרצאה על הטמעת בינה מלאכותית וטרנספורמציית AI בארגונים",
      why: "בניתי תהליך פיתוח שבו Agents מבצעים את העבודה. כשהוא עבד, השאלות הקשות היו ארגוניות: מי מחויב לשינוי, מה נחשב הצלחה, ואיך שינוי עובר ממפתח נלהב לצוותים שלמים.",
      audience: "הנהלות, מנהלי פיתוח, מובילי חדשנות וטרנספורמציה, אנשי R&D ומוצר.",
      take: [
        "למה כלי AI טוב לא מספיק כדי לשנות דרך עבודה.",
        "למה מחויבות של מנהלים חשובה כמו התלהבות של מי שמוביל מלמטה.",
        "ארבעה צעדים להתחלה: נקודת פתיחה מדידה, הקשבה לצוותים, בנייה קטנה ביחד ויישור קו עם ההנהלה.",
      ],
      format: "כ-50 דקות ועוד שאלות. לכנסים גם גרסה של חצי שעה.",
    },
    {
      slug: "engineer-the-workflow",
      metaTitle: "הרצאה על Agentic Engineering: מפרומפט ל-Workflow",
      metaDescription: "הרצאה של אלעד זוארץ על פיתוח תוכנה באמצעות AI: איך הופכים שימוש נקודתי לדרך עבודה שאפשר לסמוך עליה.",
      title: "מפרומפט ל-Workflow",
      subtitle: "הרצאה על Agentic Engineering: איך הופכים שימוש נקודתי ב-AI לדרך עבודה",
      why: "כולם משתמשים ב-AI, ורוב הצוותים עדיין פותרים את אותה בעיה מחדש בכל פעם. ההרצאה עוסקת בהפיכת שימוש בודד לתהליך חוזר שמגיע לתוצאה שאפשר לבדוק.",
      audience: "אנשי R&D ומוצר, Tech Leads ומנהלי צוותים.",
      take: [
        "למה עבודה מהירה יותר אינה בהכרח אספקה אמינה יותר.",
        "מתי Agent אחד מספיק.",
        "איך מגדירים עבודה כך שאפשר לבדוק אותה.",
        "איך מתחילים בקטן, כבר מחר.",
      ],
      format: "כ-45 דקות ועוד שאלות, כולל תרגיל קצר.",
    },
    {
      slug: "human-orchestrator",
      metaTitle: "הרצאה על סוכני AI: The Human Orchestrator",
      metaDescription: "הרצאה של אלעד זוארץ על תפקיד האדם כש-Agents מבצעים את העבודה. מעבר מפיקוח לאורקסטרציה.",
      title: "The Human Orchestrator",
      subtitle: "הרצאה על סוכני AI ועל תפקיד האדם כ-Orchestrator",
      why: "כש-Agents כותבים חלק גדל מהקוד, נשאלת השאלה מה תפקיד האדם. אישור של כל פעולה לא מחזיק: האדם הופך לצוואר בקבוק, או מתחיל לאשר בלי לקרוא. אני מציג מודל אחר, מפיקוח על פעולות לאורקסטרציה של העבודה.",
      audience: "מנהלי צוותים, Tech Leads, מנהלי פיתוח ואנשי מוצר.",
      take: [
        "Supervisor מול אורקסטרייטור: מגדיר מראש, מתכנן את הביצוע, דורש ראיות ואחראי לתוצאה. שלושה תפקידים: Define the work, Design the execution, Verify the outcome.",
        "איפה אדם חייב לעצור את ה-Agent: שינויים מסוכנים, חריגה מהגבולות, כשל חוזר, החלטות מוצר ועסק.",
        "למה Agent לא מחליט בעצמו שהעבודה הסתיימה.",
      ],
      format: "כ-45 דקות ועוד שאלות, כולל דיון.",
    },
    {
      slug: "future-of-work",
      metaTitle: "הרצאה על עתיד העבודה ובינה מלאכותית: אלעד זוארץ",
      metaDescription: "הרצאה להנהלות ולכנסים על תפקידים, ארגונים, מקצועות וכלכלה בעולם שבו AI מבצע עבודה.",
      title: "עתיד העבודה: מה קורה כשהמכונה מתחילה לעבוד במקומנו?",
      subtitle: "הרצאה על עתיד העבודה ובינה מלאכותית: תפקידים, ארגונים וכלכלה",
      why: "רוב השיחה על AI עוסקת בכמה מהר אפשר לעבוד. ההרצאה הזאת שואלת מה קורה לעבודה עצמה. אני מגיע לשאלה מתוך בנייה של תהליכים שבהם מכונה מבצעת עבודה שאנשים עשו. אני מציע דרך לחשוב על מה שמגיע, ושאלות שכל הנהלה צריכה לשאול.",
      audience: "הנהלות, כנסים עסקיים, גופים ציבוריים וארגונים פיננסיים. אין צורך ברקע טכנולוגי.",
      outline: [
        "מה משתנה כשמכונה מבצעת עבודה בעצמה.",
        "חלוקת התפקידים בין אדם למכונה: מה עובר ומה נשאר אנושי.",
        "מבנה הארגון והפער בין קצב הביצוע לקצב ההחלטות.",
        "מקצועות: איך מגדלים מומחה כשהמכונה עושה את העבודה שבה צוברים ניסיון.",
        "כלכלה ומשמעות העבודה: מה אפשר ללמוד מתקופות שבהן עבודה נעלמה, ומה עבודה נותנת לאנשים מעבר לפרנסה.",
        "מה הנהלות יכולות לעשות כבר עכשיו.",
      ],
      take: [
        "מסגרת לחשיבה על עתיד העבודה, מעבר לפרודוקטיביות.",
        "שאלות מעשיות על תפקידים, מבנה ארגוני ופיתוח אנשים, ללא הפחדה וללא הבטחות.",
      ],
    },
  ],
  talkCta: "לבדיקת זמינות להרצאה",
  workshops: {
    metaTitle: "סדנאות מעשיות לעבודה עם Agents",
    metaDescription: "בונים Agent ולומדים איך לעבוד איתו. עקרונות וכלים מעשיים, עם הידיים על המקלדת.",
    title: "סדנאות מעשיות",
    subtitle: "בונים Agent ולומדים איך לעבוד איתו",
    intro: "המשתתפים מתנסים בתכנון ובנייה של תהליכי עבודה מבוססי Agents, בהגדרת מטרות, בחלוקת אחריות ובבקרת התוצאות. רוב הזמן הידיים על המקלדת.",
    name: "מה נבנה בסדנה?",
    why: "Agent הוא שירות שמחובר למודל שפה ורץ בלולאה עם תנאי עצירה. אחרי שבונים אחד בעצמכם הוא כבר לא קופסה שחורה, ואפשר להגדיר לו עבודה, לתחום אותו ולבדוק מה הוא מחזיר.",
    audience: "מפתחים, Tech Leads ואנשי DevOps.",
    gets: ["Agent עובד שבנו בעצמם.", "הגדרת עבודה כתובה למשימה מהצוות.", "רשימת בדיקה לקבלת תוצאות של Agent."],
    format: "ארבע שעות, עד 20 משתתפים, מומלץ 12 עד 16. קבוצות גדולות יותר בפורמט מותאם, בתיאום מראש. כל משתתף מגיע עם מחשב נייד.",
    cta: "לתיאום סדנה",
  },
  advisory: {
    metaTitle: "ייעוץ אסטרטגי להנהלות: AI, מבנה ארגוני ותהליכים",
    metaDescription: "עבודה עם הנהלות על אסטרטגיית AI, תפקידים, תהליכים ומדדים. אפשר להתחיל בפגישה ממוקדת אחת.",
    title: "ייעוץ אסטרטגי",
    subtitle: "איפה נכון להשקיע ב-AI ואיך מודדים הצלחה?",
    intro: "לפעמים מספיקה שיחה עם מי שכבר עבר את הדרך. אני עובד עם CTO, VP R&D, מנכ\"לים ומנהלי טרנספורמציה על זיהוי הזדמנויות, סדרי עדיפויות, מבנה ארגוני, תהליכי עבודה ומדדי הצלחה. אפשר להתחיל בפגישה ממוקדת אחת.",
    topics: [
      "אסטרטגיית AI: איפה להתחיל ומה לדחות.",
      "מבנה ארגוני ותפקידים לצד Agents.",
      "תהליכי עבודה ומדדים: מה משנים, ואיך יודעים שהארגון השתפר.",
      "בקרה ואחריות: איפה ההחלטה נשארת אצל אדם.",
    ],
    youGet: "מבט חיצוני של מי שבנה והטמיע, והמלצה לצעד הבא.",
    format: "פגישה של כשעתיים, או סדרת פגישות לפי הצורך.",
    cta: "לתיאום פגישת ייעוץ",
  },
  programs: {
    metaTitle: "תוכניות הטמעה: מהפיילוט לשגרת העבודה",
    metaDescription: "ארבעה או שמונה שבועות עם הצוות שלכם, בתוך הסביבה שלכם.",
    title: "תוכניות הטמעה",
    subtitle: "מהפיילוט לשגרת העבודה",
    intro: "ברוב הארגונים יש כבר אנשים שעובדים עם AI. חסר תהליך שהצוות כולו עובד לפיו, ודרך למדוד שינוי. אני בונה אותו יחד עם הצוות, בתוך הסביבה שלכם.",
    how: [
      "בוחרים תהליך קיים בארגון.",
      "מתכננים מחדש את חלוקת העבודה בין האדם ל-AI.",
      "בונים פתרון.",
      "מטמיעים אותו בצוות.",
      "מודדים את ההשפעה.",
    ],
    audience: "CTO, VP R&D, מנהלי פיתוח ומנהלי טרנספורמציה שרוצים פיילוט שאפשר להציג להנהלה.",
    gets: [
      "תהליך עבודה עם Agents שהצוות עובד לפיו.",
      "תוצרים ראשונים שעברו את כל התהליך, ותמונה של מה השתנה.",
      "בגרסה הארוכה: הרחבה לצוותים נוספים ומפת דרכים להמשך.",
    ],
    format: "ארבעה שבועות (צוות אחד) או שמונה (כולל הרחבה). מפגש שבועי ומענה בין המפגשים. מדדי ההצלחה נקבעים יחד בפתיחה.",
    need: "צוות פיילוט, גישה לסביבת העבודה, איש קשר מההנהלה והסכם סודיות.",
    cta: "לשיחה על תוכנית הטמעה",
  },
  perspectives: {
    metaTitle: "נקודות מבט: מאמרים על AI ועתיד העבודה",
    metaDescription: "מאמרים שכתבתי על AI Transformation, Agentic Engineering ועתיד העבודה.",
    title: "שאלות שמעסיקות אותי",
    articles: [
      {
        question: "מה נשאר מתפקיד המפתח כשה-AI מתכנן ומבצע את העבודה?",
        title: "מ-Supervisor ל-Orchestrator: השינוי בתפקיד מפתח התוכנה",
        href: orchestrator,
      },
      {
        question: "במה עוסק מהנדס כשכתיבת הקוד כבר אינה עיקר העבודה?",
        title: "התפקיד החדש של מהנדס התוכנה: מכתיבת קוד להנדסת עבודה",
      },
      {
        question: "מה קורה לכלכלה שכבר אינה זקוקה לכל העובדים שלה?",
        title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
        href: dayAfter,
      },
      {
        question: "מה קורה כשהתקדמות טכנולוגית מהירה ממה שהאנושות מצליחה לעכל?",
        title: "The Superhuman AI Researcher",
        href: superhuman,
      },
      {
        question: "מה למדתי כשנתתי ל-AI אחריות על תהליך הפיתוח?",
        title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
        href: sdlc,
      },
      {
        question: "למה אסור ל-Agent להחליט לבד שהעבודה הסתיימה?",
        title: "Agents Should Never Decide They Are Done",
        href: neverDone,
      },
      {
        question: "אילו מחוקי המשחק בעבודה כבר השתנו?",
        title: 'סדרת "חוקי המשחק השתנו"',
        href: series,
      },
    ],
    cta: "לעקוב אחרי הכתיבה שלי",
  },
  about: {
    metaTitle: "אודות אלעד זוארץ: מרצה ומומחה לטרנספורמציית AI",
    metaDescription:
      "אלעד זוארץ הוא מרצה, יועץ ומומחה לטרנספורמציית AI בארגונים, עם רקע בפיתוח תוכנה, הובלת צוותים ובניית תהליכי Agentic SDLC.",
    title: "אני חושב על עתיד העבודה, ובונה אותו בפועל",
    bio: [
      "אלעד זוארץ (Elad Zoarets) הוא מרצה, יועץ ומומחה לטרנספורמציית AI בארגונים, המתמחה בהטמעת בינה מלאכותית בארגוני פיתוח, בבניית מערכות Agentic AI ובפיתוח תהליכי Agentic SDLC.",
      "אלעד מגיע מרקע של פיתוח תוכנה, הובלת צוותים וניהול קבוצות פיתוח, ומשלב ניסיון מעשי בבניית מערכות מבוססות AI עם ניסיון בהובלת תהליכי שינוי טכנולוגיים וארגוניים.",
    ],
    paragraphs: [
      "התחלתי כמפתח תוכנה. הובלתי צוות, ניהלתי קבוצת פיתוח והקמתי AI Guild כדי לקדם שימוש ב-AI בארגון.",
      "היום אני עוסק בשלושה תחומים: AI Transformation, איך ארגונים משנים את אופן העבודה שלהם; Agentic Engineering, תכנון ובנייה של תהליכים שבהם Agents מבצעים עבודה; ועתיד העבודה, מה קורה לתפקידים, למקצועות ולארגונים כשחלק מהעבודה עובר למכונה.",
      "בניתי תהליך פיתוח מבוסס AI מקצה לקצה. הוא לימד אותי שהטכנולוגיה היא חצי מהעבודה. החצי השני הוא תפקידים, מדדים והחלטות.",
      "אני כותב באופן קבוע על הנושאים האלה וממשיך להתנסות בעצמי.",
    ],
    sections: [
      {
        title: "רקע מקצועי",
        body: "התחלתי כמפתח תוכנה. אחר כך הובלתי צוות וניהלתי קבוצת פיתוח. הרקע הזה מאפשר לי לדבר גם עם מהנדסים וגם עם הנהלות.",
      },
      {
        title: "ניסיון הנדסי מעשי",
        body: "בארגון פיתוח של כ-300 מפתחים בניתי תהליך פיתוח מבוסס AI מקצה לקצה, שבו Agents מבצעים עבודה ואנשים מגדירים, מאשרים ומחליטים. בניית המערכת בתוך הארגון אינה זהה לאימוץ של הארגון כולו.",
      },
      {
        title: "ניסיון בשינוי ארגוני",
        body: "הקמתי AI Guild ועבדתי על הפער בין יכולת טכנולוגית לאימוץ. כשהתהליך עבד, השאלות הקשות היו ארגוניות: מחויבות, מדדים והרגלים.",
      },
      {
        title: "תחומי מומחיות",
        body: "AI Transformation, הטמעת AI בארגונים, Agentic Engineering, Agentic SDLC, פיתוח תוכנה אוטונומי, AI Governance, שיתוף אדם ו-Agent, ועתיד העבודה.",
      },
      {
        title: "נושאי הרצאות",
        body: "הטמעת AI וטרנספורמציה ארגונית, מעבר מפרומפט ל-Workflow, תפקיד האדם כ-Orchestrator, ועתיד העבודה.",
      },
      {
        title: "פרסומים ופרופילים",
        body: "אני כותב ב-Medium וב-LinkedIn. הפרופילים הציבוריים מופיעים בתחתית האתר.",
      },
    ],
    cta: "לשיחה קצרה",
  },
  organizers: {
    metaTitle: "למארגני אירועים: אלעד זוארץ",
    metaDescription: "ביו להעתקה, נושאי ההרצאות שלי ופרטים טכניים.",
    title: "למארגני כנסים ואירועים",
    intro: "ביו מוכן להעתקה, נושאים ופורמטים.",
    shortLabel: "ביו קצר להעתקה",
    shortBio:
      "אלעד זוארץ עוסק ב-AI Transformation, ב-Agentic Engineering ובעתיד העבודה. בארגון פיתוח של כ-300 מפתחים בנה תהליך פיתוח מבוסס AI מקצה לקצה, ועבד על השינוי הארגוני שנדרש כדי להטמיע אותו. כותב באופן קבוע על תפקיד האדם לצד המכונה.",
    longLabel: "ביו מורחב להעתקה",
    longBio:
      "אלעד זוארץ עוסק בשאלה מה קורה לארגונים, לתפקידים ולעבודה עצמה כש-AI מבצע חלק מהעבודה. הוא התחיל כמפתח, הוביל צוות, ניהל קבוצת פיתוח והקים AI Guild. בארגון פיתוח של כ-300 מפתחים בנה תהליך פיתוח מבוסס AI מקצה לקצה. הוא מרצה ומייעץ להנהלות, ומלווה צוותים בהטמעה.",
    copy: "העתקה",
    topicsLabel: "נושאים",
    topics: "ארבע ההרצאות, עם קישור לכל אחת.",
    formatsLabel: "פורמטים",
    formats: "חצי שעה עד שעה, לקהל טכני, עסקי או מעורב.",
    cta: "לבדיקת זמינות לאירוע",
  },
  contact: {
    metaTitle: "יצירת קשר: אלעד זוארץ",
    metaDescription: "ספרו לי על הקהל, הארגון והמטרה, ואחזור אליכם עם הצעה מתאימה.",
    title: "מחפשים הרצאה, סדנה או דרך לקדם את השימוש ב-AI בארגון שלכם?",
    intro: "ספרו לי בקצרה על הקהל, הארגון והמטרה שלכם, ואחזור אליכם עם הצעה מתאימה.",
    interest: "מה מעניין אתכם?",
    choose: "בחרו",
    options: [
      { id: "talk", label: "הרצאה" },
      { id: "workshop", label: "סדנה" },
      { id: "advisory", label: "ייעוץ" },
      { id: "program", label: "תוכנית הטמעה" },
      { id: "other", label: "אחר" },
    ],
    name: "שם מלא",
    email: "אימייל",
    org: "ארגון",
    messageLabel: "ספרו בקצרה",
    messagePlaceholder: "למשל: יום עיון להנהלה, כ-40 משתתפים, מרץ",
    fieldErrors: { name: "חסר שם", email: "כתובת המייל לא נראית תקינה" },
    submit: "קבלת הצעה",
    success: "תודה, ההודעה התקבלה. אקרא ואחזור אליכם בהקדם.",
    error: "משהו השתבש בשליחה. אפשר לנסות שוב, או לכתוב לי ישירות ל-eladzoarets@gmail.com.",
    emailLine: "מעדיפים מייל? eladzoarets@gmail.com",
    talk: {
      event: "סוג האירוע",
      eventOptions: ["כנס", "אירוע חברה", "יום עיון", "הנהלה", "אחר"],
      size: "גודל קהל משוער",
      date: "מועד משוער",
    },
    workshop: { size: "גודל הקבוצה", sizeHint: "עד 20 משתתפים, מומלץ 12 עד 16", timing: "מועד מועדף" },
    advisory: { role: "התפקיד שלכם בארגון", question: "השאלה המרכזית" },
    program: { size: "גודל הצוות", process: "התהליך שרוצים להתחיל ממנו" },
  },
  video: {
    heroLabel: "הסרטון הראשי",
    caseLabel: "התהליך מדרישה עסקית ועד החלטה סופית של אדם.",
    caseLines: [
      "בניתי תהליך שבו Agents כותבים קוד. השאלה שלי: על מה אפשר לסמוך?",
      "הכול מתחיל בצורך עסקי, לא בפרומפט.",
      "קודם מגדירים מה בונים ומה נחשב הצלחה.",
      "Agents מציעים תוכנית עבודה.",
      "כאן התהליך עוצר. אדם קורא, שואל ומאשר.",
      "מכאן Agents מבצעים, בודקים ומתקנים.",
      "Agent לא מחליט לבד שהעבודה הסתיימה.",
      "ההחלטה הסופית נשארת אנושית.",
      "התפקידים משתנים: פחות ביצוע, יותר הגדרה ושיקול דעת.",
      "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת.",
    ],
  },
};

const en: SiteCopy = {
  meta: {
    title: "Elad Zoarets: AI Transformation Expert, Speaker and Consultant",
    description:
      "Elad Zoarets is an AI Transformation expert, speaker and consultant. Talks, workshops, advisory and adoption programs on AI Transformation, Agentic Engineering and the future of work.",
  },
  name: "Elad Zoarets",
  nav: [
    { href: "/talks", label: "Talks" },
    { href: "/workshops", label: "Workshops" },
    { href: "/advisory", label: "Advisory" },
    { href: "/programs", label: "Adoption programs" },
    { href: "/perspectives", label: "Perspectives" },
    { href: "/about", label: "About" },
  ],
  navCta: "Let's talk",
  langSwitch: "HE",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  footer: {
    tagline: "Elad Zoarets | AI Transformation, Agentic Engineering and the Future of Work",
    links: [
      { href: "/talks", label: "Talks" },
      { href: "/workshops", label: "Workshops" },
      { href: "/advisory", label: "Advisory" },
      { href: "/programs", label: "Adoption programs" },
      { href: "/perspectives", label: "Perspectives" },
      { href: "/about", label: "About" },
      { href: "/case-studies", label: "Case studies" },
      { href: "/faq", label: "FAQ" },
      { href: "/ai-speaker", label: "AI speaker" },
      { href: "/ai-transformation", label: "AI transformation" },
      { href: "/organizers", label: "For event organizers" },
      { href: "/contact", label: "Contact" },
    ],
    email: "eladzoarets@gmail.com",
    profileLabel: "My professional profile",
    articlesLabel: "My articles",
    rights: "© 2026 Elad Zoarets",
  },
  panelEmail: "Or write to me: eladzoarets@gmail.com",
  hero: {
    eyebrow: "AI Transformation · Agentic Engineering · The Future of Work",
    identity: "Elad Zoarets | AI Transformation Expert, Speaker and Consultant",
    title: "The real challenge starts once the technology works.",
    subtitle: "Organizations invest in AI and people use it. But has the organization as a whole become more effective?",
    p1: "In an R&D organization of about 300 developers, I built an end-to-end AI-based development process. That's where I saw how wide the gap is between what the technology can do and an organization's ability to change.",
    p2: "From that experience I offer talks, hands-on workshops, executive advisory and adoption programs that help organizations rethink how they work, make decisions and measure success.",
    primary: "Talks",
    secondary: "Book an intro call",
  },
  challenges: {
    title: "Everyone uses AI. So why isn't your organization moving faster?",
    items: [
      "You've invested in AI tools, and it's still hard to show a return.",
      "Developers write code faster, but the product doesn't reach customers any faster.",
      "Every team develops its own way of working.",
      "The pilot succeeded, but people went back to their old habits.",
      "You know the organization has to change, but it's unclear where to start.",
    ],
    close: "AI capabilities are changing fast. Are organizations changing at the same pace?",
  },
  ways: {
    title: "Four ways to work with me",
    talks: {
      title: "Talks",
      question: "How is AI changing the way we work?",
      body: "Four talks that combine hands-on experience, research and questions about the future of work, the role of people and organizations' ability to change in the age of AI.",
      fit: "Suited to conferences, company events, study days and leadership teams.",
      cta: "All talks",
      href: "/talks",
    },
    rest: [
      {
        title: "Hands-on workshops",
        question: "Build an Agent and learn how to work with it.",
        body: "Participants practice designing and building Agent-based workflows: setting goals, dividing responsibility and checking the results.",
        cta: "What do we build?",
        href: "/workshops",
      },
      {
        title: "Strategic advisory",
        question: "Where does it make sense to invest in AI, and how do you measure success?",
        body: "Working with leadership teams on identifying opportunities, setting priorities, organizational structure, work processes and success metrics.",
        extra: "You can also start with a single focused session.",
        cta: "About the advisory work",
        href: "/advisory",
      },
      {
        title: "Adoption programs",
        question: "From pilot to daily routine.",
        body: "Choose an existing process in your organization, redesign the division of work between people and AI, build a solution, roll it out to the team and measure the impact.",
        cta: "Adoption programs",
        href: "/programs",
      },
    ],
  },
  caseStudy: {
    title: "What happens when AI can already do the work?",
    p1: "In an R&D organization of about 300 developers, I built a process in which Agents receive a business requirement, plan the work, write code, run tests, review the result and fix it.",
    p2: "A person sets the goal, approves the plan and makes the key decisions.",
    lead: "But once the technology started working, harder questions came up.",
    questions: [
      "How do you get teams to change their work habits?",
      "Which decisions can you trust AI with?",
      "How does the developer's role change?",
      "How do you know the organization has actually improved?",
    ],
    quote: "Building taught me a lot about Agents. Rolling it out taught me more about organizations.",
    videoCta: "Watch the process in action (46 seconds)",
    videoDesc: "The process from a business requirement to a final human decision.",
  },
  topics: {
    title: "Areas of expertise",
    items: [
      {
        title: "AI Transformation",
        body: "How personal use of AI becomes organizational change: redesigning work processes and measuring the impact on business results.",
      },
      {
        title: "Agentic Engineering",
        body: "How to build systems in which Agents plan, execute, test and fix, and what the person's role is in the process.",
      },
      {
        title: "The Future of Work",
        body: "What happens to roles, professions, organizational structure and the economy as machines take responsibility for a growing share of the work.",
      },
    ],
  },
  views: {
    title: "Four perspectives on the change",
    items: [
      {
        title: "As a software developer",
        body: "I've built systems and workflows in which Agents carry out complex development tasks end to end.",
        links: [
          { phrase: "the article Building an Agentic SDLC", href: sdlc },
          { phrase: "the case study", href: "/case-studies/agentic-sdlc" },
        ],
      },
      {
        title: "As an engineering manager",
        body: "I've led teams and an engineering group. I know the tension between speed, quality, accountability and business results.",
        links: [{ phrase: "the article Agents Should Never Decide They Are Done", href: neverDone }],
      },
      {
        title: "As a leader of organizational change",
        body: "I founded an AI Guild, led adoption efforts and worked on the gap between technological capability and organizational uptake.",
        links: [
          {
            phrase: 'the talk "The real challenge starts once the technology works"',
            href: "/talks/the-real-challenge",
          },
        ],
      },
      {
        title: "As a writer and speaker",
        body: "I regularly work on questions about the future of work, the role of people and the organizational and economic implications of AI.",
        links: [
          { phrase: "the article The Day After Work", href: dayAfter },
          { phrase: "All perspectives", href: "/perspectives" },
        ],
      },
    ],
  },
  audience: {
    title: "Who this is for",
    items: [
      { label: "CTOs and VPs of R&D:", text: "from individual AI use to the organization's way of working.", links: [] },
      { label: "CEOs and senior leadership:", text: "how AI changes roles and decisions.", links: [] },
      { label: "Innovation and transformation leads:", text: "from pilots to systematic change.", links: [] },
      { label: "L&D managers:", text: "training in a way of working that stays relevant as tools change.", links: [] },
      {
        label: "Conference and event organizers:",
        text: "a fresh angle on AI and the future of work. Link: For event organizers",
        links: [{ phrase: "For event organizers", href: "/organizers" }],
      },
      {
        label: "Public bodies and financial organizations:",
        text: "what AI changes in professions and in the economy.",
        links: [],
      },
    ],
  },
  articlesHome: {
    title: "Questions on my mind",
    intro: "Every article starts with a question.",
    cards: [
      {
        question: "What's left of the developer's role when AI plans and executes the work?",
        title: "מ-Supervisor ל-Orchestrator: השינוי בתפקיד מפתח התוכנה",
        href: "/perspectives/supervisor-to-orchestrator",
      },
      {
        question: "What happens to an economy that no longer needs all of its workers?",
        title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
        href: "/perspectives/day-after-work",
      },
      {
        question: "What did I learn when I gave AI responsibility for the development process?",
        title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
        href: "/perspectives/building-an-agentic-sdlc",
      },
    ],
    cta: "All articles and perspectives",
  },
  aboutHome: {
    title: "About me",
    text: "I started as a developer, led a team and managed an engineering group. Today I build processes in which Agents do the work, work with leadership teams and engineers on the change, and write about the future of work. I believe the important question is what kind of relationship we want to have with the machine.",
    cta: "More about me",
  },
  photoAlt: "Elad Zoarets",
  labels: {
    why: "What the talk is about",
    for: "For",
    take: "What the audience takes away",
    format: "Format",
    outline: "Outline",
    whyWorth: "What do we build?",
    participants: "What participants get",
    topics: "Topics",
    youGet: "What you get",
    orgGets: "What the organization gets",
    need: "What I need from you",
    possible: "Possible topics",
    how: "How it works",
  },
  talksPage: {
    metaTitle: "Talks on AI, Organizations and the Future of Work: Elad Zoarets",
    metaDescription: "Four talks on what happens to the organization, the process and the person when AI starts doing part of the work.",
    title: "Talks",
    intro: "Four talks on what happens to the organization, the process and the person when AI starts doing part of the work. Every talk is adapted to its audience.",
    details: "Talk details",
    bottom: "Organizing an event? The organizers page has a bio and technical details.",
    bottomLink: { phrase: "organizers page", href: "/organizers" },
  },
  talks: [
    {
      slug: "the-real-challenge",
      metaTitle: "Talk on AI Adoption and AI Transformation: The Real Challenge",
      metaDescription:
        "A talk by Elad Zoarets on AI adoption and AI transformation in organizations. What it takes after the technology already works.",
      title: "The real challenge starts once the technology works",
      subtitle: "A talk on AI adoption and AI transformation in organizations",
      why: "I built a development process in which Agents do the work. Once it worked, the hard questions were organizational: who is committed to the change, what counts as success, and how a change travels from one enthusiastic developer to whole teams.",
      audience: "Leadership teams, engineering managers, innovation and transformation leads, R&D and product people.",
      take: [
        "Why a good AI tool isn't enough to change how people work.",
        "Why managers' commitment matters as much as the enthusiasm of those who lead from below.",
        "Four steps to start: a measurable baseline, listening to teams, building something small together, and aligning with leadership.",
      ],
      format: "About 50 minutes plus Q&A. A half-hour version is available for conferences.",
    },
    {
      slug: "engineer-the-workflow",
      metaTitle: "Talk on Agentic Engineering: From Prompt to Workflow",
      metaDescription:
        "A talk by Elad Zoarets on software development with AI: how to turn isolated use into a way of working you can rely on.",
      title: "From Prompt to Workflow",
      subtitle: "A talk on Agentic Engineering: turning isolated AI use into a way of working",
      why: "Everyone uses AI, and most teams still solve the same problem from scratch every time. The talk is about turning a one-off use into a repeatable process that reaches a result you can check.",
      audience: "R&D and product people, Tech Leads and team managers.",
      take: [
        "Why faster work doesn't necessarily mean more reliable delivery.",
        "When one Agent is enough.",
        "How to define work so it can be checked.",
        "How to start small, as early as tomorrow.",
      ],
      format: "About 45 minutes plus Q&A, including a short exercise.",
    },
    {
      slug: "human-orchestrator",
      metaTitle: "Talk on AI Agents: The Human Orchestrator",
      metaDescription:
        "A talk by Elad Zoarets on the person's role when Agents do the work. From supervising actions to orchestrating the work.",
      title: "The Human Orchestrator",
      subtitle: "A talk on AI agents and the person's role as Orchestrator",
      why: "As Agents write a growing share of the code, the question is what the person's role is. Approving every action doesn't hold up: the person becomes a bottleneck, or starts approving without reading. I present a different model, from supervising actions to orchestrating the work.",
      audience: "Team managers, Tech Leads, engineering managers and product people.",
      take: [
        "Supervisor versus orchestrator: defines up front, designs the execution, asks for evidence and owns the outcome. Three roles: Define the work, Design the execution, Verify the outcome.",
        "Where a person must stop the Agent: risky changes, going out of scope, repeated failure, product and business decisions.",
        "Why an Agent shouldn't decide on its own that the work is done.",
      ],
      format: "About 45 minutes plus Q&A, including a discussion.",
    },
    {
      slug: "future-of-work",
      metaTitle: "Talk on the Future of Work and AI: Elad Zoarets",
      metaDescription:
        "A talk for leadership teams and conferences on roles, organizations, professions and the economy in a world where AI does work.",
      title: "The Future of Work: What Happens When Machines Start Working Instead of Us?",
      subtitle: "A talk on the future of work and AI: roles, organizations and the economy",
      why: "Most conversations about AI are about how fast we can work. This talk asks what happens to work itself. I come to the question from building processes where machines do work that people used to do. I offer a way to think about what's coming, and questions every leadership team should be asking.",
      audience: "Leadership teams, business conferences, public bodies and financial organizations. No technical background needed.",
      outline: [
        "What changes when a machine does the work itself.",
        "Dividing roles between people and machines: what moves, and what stays human.",
        "Organizational structure and the gap between the pace of execution and the pace of decisions.",
        "Professions: how to grow an expert when machines do the work through which experience used to be gained.",
        "The economy and the meaning of work: what we can learn from periods when work disappeared, and what work gives people beyond a living.",
        "What leadership teams can do now.",
      ],
      take: [
        "A framework for thinking about the future of work, beyond productivity.",
        "Practical questions about roles, organizational structure and developing people, without fear and without promises.",
      ],
    },
  ],
  talkCta: "Check availability",
  workshops: {
    metaTitle: "Hands-on Workshops for Working with Agents",
    metaDescription: "Build an Agent and learn how to work with it. Practical principles and skills, hands on keyboards.",
    title: "Hands-on workshops",
    subtitle: "Build an Agent and learn how to work with it",
    intro: "Participants practice designing and building Agent-based workflows: setting goals, dividing responsibility and checking the results. Most of the time is hands on keyboards.",
    name: "What do we build?",
    why: "An Agent is a service connected to a language model and running a loop with a stopping condition. Once you've built one yourself, it's no longer a black box, and you can define its work, set its limits and check what it returns.",
    audience: "Developers, Tech Leads and DevOps engineers.",
    gets: [
      "A working Agent they built themselves.",
      "A written work definition for a task from their own team.",
      "A checklist for accepting an Agent's results.",
    ],
    format: "Four hours, up to 20 participants, 12 to 16 recommended. Larger groups are possible with an adapted format arranged in advance. Every participant brings a laptop.",
    cta: "Book a workshop",
  },
  advisory: {
    metaTitle: "Strategic Advisory for Leadership: AI, Organizational Structure and Processes",
    metaDescription: "Working with leadership teams on AI strategy, roles, processes and metrics. You can start with one focused session.",
    title: "Strategic advisory",
    subtitle: "Where does it make sense to invest in AI, and how do you measure success?",
    intro: "Sometimes a conversation with someone who has already been through it is enough. I work with CTOs, VPs of R&D, CEOs and transformation leads on identifying opportunities, setting priorities, organizational structure, work processes and success metrics. You can start with a single focused session.",
    topics: [
      "AI strategy: where to start, and what to postpone.",
      "Organizational structure and roles alongside Agents.",
      "Work processes and metrics: what to change, and how you know the organization has improved.",
      "Control and accountability: where the decision stays with a person.",
    ],
    youGet: "An outside view from someone who has built and rolled this out, and a recommendation for the next step.",
    format: "A session of about two hours, or a series of sessions as needed.",
    cta: "Book an advisory session",
  },
  programs: {
    metaTitle: "Adoption Programs: From Pilot to Daily Routine",
    metaDescription: "Four or eight weeks with your team, in your own environment.",
    title: "Adoption programs",
    subtitle: "From pilot to daily routine",
    intro: "Most organizations already have people working with AI. What's missing is a process the whole team works by, and a way to measure change. I build it together with your team, in your own environment.",
    how: [
      "Choose an existing process in your organization.",
      "Redesign the division of work between people and AI.",
      "Build a solution.",
      "Roll it out to the team.",
      "Measure the impact.",
    ],
    audience: "CTOs, VPs of R&D, engineering managers and transformation leads who want a pilot they can present to leadership.",
    gets: [
      "A way of working with Agents that the team uses.",
      "First deliverables that went through the whole process, and a picture of what changed.",
      "In the longer version: expansion to more teams and a roadmap for what comes next.",
    ],
    format: "Four weeks (one team) or eight (including expansion). A weekly session and support between sessions. Success metrics are agreed together at the start.",
    need: "A pilot team, access to your working environment, a contact person from leadership and a confidentiality agreement.",
    cta: "Talk about a program",
  },
  perspectives: {
    metaTitle: "Perspectives: Articles on AI and the Future of Work",
    metaDescription: "Articles I've written on AI Transformation, Agentic Engineering and the future of work.",
    title: "Questions on my mind",
    articles: [
      {
        question: "What's left of the developer's role when AI plans and executes the work?",
        title: "מ-Supervisor ל-Orchestrator: השינוי בתפקיד מפתח התוכנה",
        href: orchestrator,
      },
      {
        question: "What does an engineer do when writing code is no longer the main part of the job?",
        title: "התפקיד החדש של מהנדס התוכנה: מכתיבת קוד להנדסת עבודה",
      },
      {
        question: "What happens to an economy that no longer needs all of its workers?",
        title: "The Day After Work: What Happens When an Economy No Longer Needs Its Workers?",
        href: dayAfter,
      },
      {
        question: "What happens when technological progress moves faster than humanity can absorb?",
        title: "The Superhuman AI Researcher",
        href: superhuman,
      },
      {
        question: "What did I learn when I gave AI responsibility for the development process?",
        title: "Building an Agentic SDLC: What I Learned When AI Started Writing the Code",
        href: sdlc,
      },
      {
        question: "Why should an Agent never decide on its own that the work is done?",
        title: "Agents Should Never Decide They Are Done",
        href: neverDone,
      },
      {
        question: "Which of the rules of work have already changed?",
        title: 'The Hebrew series "חוקי המשחק השתנו"',
        href: series,
      },
    ],
    cta: "Follow my writing",
  },
  about: {
    metaTitle: "About Elad Zoarets: AI Transformation Expert, Speaker and Consultant",
    metaDescription:
      "Elad Zoarets is an AI Transformation expert, speaker and consultant with a background in software engineering, team leadership and Agentic SDLC.",
    title: "I think about the future of work, and I build it",
    bio: [
      "Elad Zoarets is a speaker, consultant and AI Transformation expert who specializes in AI adoption in R&D organizations, building Agentic AI systems and developing Agentic SDLC processes.",
      "He comes from software engineering, team leadership and engineering group leadership, and combines hands-on experience building AI-based systems with experience leading technological and organizational change.",
    ],
    paragraphs: [
      "I started as a software developer. I led a team, managed an engineering group and founded an AI Guild to promote the use of AI in the organization.",
      "Today I work in three connected areas: AI Transformation, how organizations change the way they work; Agentic Engineering, designing and building processes where Agents do the work; and the Future of Work, what happens to roles, professions and organizations when part of the work moves to machines.",
      "I built an end-to-end AI-based development process. It taught me that technology is half of the job. The other half is roles, metrics and decisions.",
      "I write regularly about these topics and keep experimenting hands-on.",
    ],
    sections: [
      {
        title: "Professional background",
        body: "I started as a software developer. Later I led a team and managed an engineering group. That background lets me speak with both engineers and leadership teams.",
      },
      {
        title: "Practical engineering experience",
        body: "In an R&D organization of about 300 developers, I built an end-to-end AI-based development process in which Agents do the work and people define, approve and decide. Building the system inside the organization is not the same as adoption by the whole organization.",
      },
      {
        title: "Organizational transformation experience",
        body: "I founded an AI Guild and worked on the gap between technical capability and adoption. Once the process worked, the hard questions were organizational: commitment, metrics and habits.",
      },
      {
        title: "Areas of expertise",
        body: "AI Transformation, enterprise AI adoption, Agentic Engineering, Agentic SDLC, autonomous software development, AI Governance, human-Agent collaboration, and the future of work.",
      },
      {
        title: "Speaking topics",
        body: "AI adoption and organizational transformation, moving from prompt to Workflow, the human role as Orchestrator, and the future of work.",
      },
      {
        title: "Publications and profiles",
        body: "I write on Medium and LinkedIn. The public profiles are linked in the site footer.",
      },
    ],
    cta: "Let's talk",
  },
  organizers: {
    metaTitle: "For Event Organizers: Elad Zoarets",
    metaDescription: "A ready-to-use bio, my talk topics and formats.",
    title: "For conference and event organizers",
    intro: "A ready-to-use bio, topics and formats.",
    shortLabel: "Short bio to copy",
    shortBio:
      "Elad Zoarets works on AI Transformation, Agentic Engineering and the future of work. In an R&D organization of about 300 developers, he built an end-to-end, AI-based development process and worked on the organizational change needed to embed it. He writes regularly about the human role alongside machines.",
    longLabel: "Extended bio to copy",
    longBio:
      "Elad Zoarets explores what happens to organizations, roles and work itself when AI starts doing part of the work. He started as a developer, led a team, managed an engineering group and founded an AI Guild. In an R&D organization of about 300 developers, he built an end-to-end, AI-based development process. He speaks, advises leadership teams and guides teams through adoption.",
    copy: "Copy",
    topicsLabel: "Topics",
    topics: "The four talks, with a link to each.",
    formatsLabel: "Formats",
    formats: "30 to 60 minutes, for technical, business or mixed audiences.",
    cta: "Check availability for your event",
  },
  contact: {
    metaTitle: "Contact: Elad Zoarets",
    metaDescription: "Tell me about your audience, organization and goal, and I'll get back to you with a suitable proposal.",
    title: "Looking for a talk, a workshop, or a way to move AI use forward in your organization?",
    intro: "Tell me briefly about your audience, organization and goal, and I'll get back to you with a suitable proposal.",
    interest: "What are you interested in?",
    choose: "Select",
    options: [
      { id: "talk", label: "Talk" },
      { id: "workshop", label: "Workshop" },
      { id: "advisory", label: "Advisory" },
      { id: "program", label: "Adoption program" },
      { id: "other", label: "Other" },
    ],
    name: "Full name",
    email: "Email",
    org: "Organization",
    messageLabel: "Tell me briefly",
    messagePlaceholder: "For example: a leadership offsite, about 40 people, March",
    fieldErrors: { name: "Please enter your name", email: "That email address doesn't look right" },
    submit: "Get a proposal",
    success: "Thanks, your message is in. I'll read it and get back to you soon.",
    error: "Something went wrong. Please try again, or email me directly at eladzoarets@gmail.com.",
    emailLine: "Prefer email? eladzoarets@gmail.com",
    talk: {
      event: "Event type",
      eventOptions: ["Conference", "Company event", "Study day", "Leadership team", "Other"],
      size: "Expected audience size",
      date: "Expected date",
    },
    workshop: { size: "Group size", sizeHint: "Up to 20 participants, 12 to 16 recommended", timing: "Preferred timing" },
    advisory: { role: "Your role in the organization", question: "Main question" },
    program: { size: "Team size", process: "Process you'd like to start with" },
  },
  video: {
    heroLabel: "Main video",
    caseLabel: "The process from a business requirement to a final human decision.",
    caseLines: [
      "I built a process where Agents write code. My question: what can we trust?",
      "It all starts with a business need, not a prompt.",
      "First, define what you're building and what success looks like.",
      "Agents propose a work plan.",
      "Here the process stops. A person reads, asks and approves.",
      "From here, Agents execute, test and fix.",
      "An Agent doesn't decide on its own that the work is done.",
      "The final decision stays human.",
      "Roles change: less execution, more definition and judgment.",
      "The real challenge starts once the technology works.",
    ],
  },
};

const copy: Record<Locale, SiteCopy> = { he, en };

export function getSite(locale: Locale): SiteCopy {
  return copy[locale];
}

export function talkBySlug(locale: Locale, slug: string) {
  return getSite(locale).talks.find((talk) => talk.slug === slug);
}
