import type { Locale } from "@/lib/i18n";

export type ServiceId = "talk" | "workshop" | "advisory" | "program" | "unsure";

export const serviceIds: ServiceId[] = ["talk", "workshop", "advisory", "program", "unsure"];

export function parseService(value: string | undefined): ServiceId | "" {
  if (value && (serviceIds as string[]).includes(value)) return value as ServiceId;
  return "";
}

export function contactHref(locale: Locale, service?: ServiceId) {
  const base = `/${locale}/contact`;
  if (!service || service === "unsure") return base;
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
    title: string;
    p1: string;
    p2: string;
    primary: string;
    secondary: string;
  };
  change: {
    title: string;
    intro: string;
    points: { lead: string; body: string }[];
    close: string;
  };
  topics: {
    title: string;
    items: { title: string; body: string }[];
  };
  ways: {
    title: string;
    intro: string;
    items: { href: string; title: string; body: string; cta: string }[];
  };
  caseStudy: {
    title: string;
    text: string;
    cta: string;
  };
  why: {
    title: string;
    items: { lead: string; body: string }[];
  };
  audience: {
    title: string;
    items: AudienceItem[];
  };
  perspectivesHome: {
    title: string;
    intro: string;
    cta: string;
  };
  aboutHome: {
    title: string;
    text: string;
    cta: string;
  };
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
    intro: string;
    cta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    paragraphs: string[];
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
    options: { id: ServiceId; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    success: string;
    error: string;
    emailLine: string;
  };
  video: {
    heroLabel: string;
    caseLabel: string;
    hero: string[];
    heroEnd: string;
    caseLines: string[];
  };
};

const he: SiteCopy = {
  meta: {
    title: "אלעד זוארץ: הרצאות, סדנאות וייעוץ על AI ועתיד העבודה",
    description:
      "אני עובד עם הנהלות וצוותים על הדרך שבה AI משנה את העבודה: הרצאות, סדנאות, ייעוץ אסטרטגי ותוכניות הטמעה, מתוך ניסיון של בנייה בפועל.",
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
    eyebrow: "AI Transformation, Agentic Engineering ועתיד העבודה",
    title: "AI לא רק מאיץ את העבודה. הוא משנה אותה.",
    p1: "אני אלעד זוארץ. בארגון פיתוח של כ-300 מפתחים בניתי תהליך פיתוח מבוסס AI מקצה לקצה. גיליתי שהאתגר הגדול אינו הטכנולוגיה, אלא השינוי הארגוני הנדרש כדי להפוך אותה לחלק משגרת העבודה.",
    p2: "מתוך הניסיון הזה אני מציע הרצאות, סדנאות מעשיות, ייעוץ להנהלות ותוכניות הטמעה שמטרתם להפוך את הפוטנציאל של AI לערך ארגוני אמיתי.",
    primary: "הרצאות, סדנאות וייעוץ",
    secondary: "לשיחה קצרה",
  },
  change: {
    title: "השאלה כבר לא אם להשתמש ב-AI",
    intro: "כמעט כל ארגון כבר משתמש בו. השאלה היא אם השימוש הזה משנה את הדרך שבה הארגון עובד.",
    points: [
      {
        lead: "יותר פעילות אינה בהכרח יותר ערך.",
        body: "אפשר לייצר הרבה יותר עבודה בלי שהתוצאה תשתנה. השינוי מתחיל כשבונים את התהליך מחדש.",
      },
      {
        lead: "התפקיד של האדם משתנה.",
        body: "פחות ביצוע, יותר הגדרה, שיקול דעת ואחריות. ההחלטות החשובות נשארות אצל אנשים.",
      },
      {
        lead: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת.",
        body: "אימוץ, מבנה צוותים והחלטות הנהלה קובעים אם AI יהפוך לשגרה.",
      },
    ],
    close: "היכולות של AI משתנות במהירות. האם הארגונים משתנים באותו הקצב?",
  },
  topics: {
    title: "שלושה נושאים, שאלה אחת: איך עובדים כשהמכונה עובדת איתנו",
    items: [
      {
        title: "AI Transformation.",
        body: "איך ארגון עובר משימוש נקודתי ב-AI לשינוי בדרך שבה הוא עובד, מחליט ומודד.",
      },
      {
        title: "Agentic Engineering.",
        body: "איך מתכננים ובונים תהליכים שבהם Agents מבצעים עבודה, ואנשים מגדירים, מכוונים ומחליטים.",
      },
      {
        title: "עתיד העבודה.",
        body: "מה קורה לתפקידים, למקצועות ולמבנה הארגון כשחלק מהעבודה עובר למכונה.",
      },
    ],
  },
  ways: {
    title: "ארבע דרכים לעבוד איתי",
    intro: "כל אחת עומדת בפני עצמה. בחרו את מה שמתאים לכם עכשיו.",
    items: [
      {
        href: "/talks",
        title: "הרצאות.",
        body: "ארבע הרצאות שמשנות את נקודת המבט על AI, על ארגונים ועל עתיד העבודה. לכנסים, לימי עיון ולהנהלות.",
        cta: "להרצאות",
      },
      {
        href: "/workshops",
        title: "סדנאות.",
        body: "עקרונות וכלים מעשיים לעבודה עם Agents, עם הידיים על המקלדת.",
        cta: "לסדנאות",
      },
      {
        href: "/advisory",
        title: "ייעוץ אסטרטגי.",
        body: "עבודה עם הנהלות על אסטרטגיית AI, מבנה ארגוני, תהליכים ומדדים. גם שיחה ממוקדת אחת, בלי להתחייב לתוכנית.",
        cta: "לייעוץ",
      },
      {
        href: "/programs",
        title: "תוכניות הטמעה.",
        body: "בנייה והטמעה של תהליכי עבודה מבוססי AI בתוך הארגון, עם צוות אמיתי ועל עבודה אמיתית.",
        cta: "לתוכניות ההטמעה",
      },
    ],
  },
  caseStudy: {
    title: "מקרה בוחן: תהליך פיתוח שבו Agents מבצעים את העבודה",
    text: "בארגון פיתוח של כ-300 מפתחים בניתי תהליך שבו דרישה עסקית עוברת תכנון, אישור אנושי, מימוש על ידי Agents, בדיקות וביקורת, עד שהיא מגיעה להחלטה אנושית סופית. הבנייה לימדה אותי הרבה על Agents. ההטמעה לימדה אותי יותר על ארגונים. זה הבסיס לכל מה שאני מלמד.",
    cta: "לצפייה בסרטון המקצועי (70 שניות)",
  },
  why: {
    title: "ניסיון מהשטח, לא מהמצגת",
    items: [
      { lead: "בניתי את זה.", body: "אני מדבר מתוך מה שעשיתי בארגון אמיתי, עם צוותים אמיתיים." },
      {
        lead: "אני מכיר את הצד האנושי.",
        body: "הובלתי צוותים וקבוצת פיתוח, הקמתי AI Guild והובלתי הטמעה של דרך עבודה חדשה.",
      },
      {
        lead: "אני מחבר בין טכנולוגיה לאסטרטגיה.",
        body: "אני מבין את נקודת המבט של המהנדס ושל ההנהלה, ויודע לתרגם ביניהן.",
      },
      {
        lead: "אני חושב קדימה.",
        body: "אני כותב באופן קבוע על עתיד העבודה ועל היחסים בין האדם למכונה.",
      },
    ],
  },
  audience: {
    title: "למי זה מתאים",
    items: [
      {
        label: "CTO ו-VP R&D:",
        text: "להפוך שימוש אישי ב-AI לדרך עבודה של הארגון. מתאים: ייעוץ אסטרטגי, תוכניות הטמעה, סדנאות.",
        links: [
          { phrase: "ייעוץ אסטרטגי", href: "/advisory" },
          { phrase: "תוכניות הטמעה", href: "/programs" },
          { phrase: "סדנאות", href: "/workshops" },
        ],
      },
      {
        label: "מנכ\"לים והנהלה בכירה:",
        text: "להבין איך AI משנה תפקידים, החלטות ויצירת ערך. מתאים: הרצאה על עתיד העבודה, ייעוץ אסטרטגי.",
        links: [
          { phrase: "הרצאה על עתיד העבודה", href: "/talks/future-of-work" },
          { phrase: "ייעוץ אסטרטגי", href: "/advisory" },
        ],
      },
      {
        label: "מנהלי חדשנות וטרנספורמציה:",
        text: "לעבור מפיילוטים לשינוי שיטתי. מתאים: הרצאה \"האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת\", תוכניות הטמעה.",
        links: [
          { phrase: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת", href: "/talks/the-real-challenge" },
          { phrase: "תוכניות הטמעה", href: "/programs" },
        ],
      },
      {
        label: "מנהלי L&D:",
        text: "הכשרה בדרך עבודה ולא בכלי. מתאים: סדנאות.",
        links: [{ phrase: "סדנאות", href: "/workshops" }],
      },
      {
        label: "מארגני כנסים ואירועים:",
        text: "הרצאה עם נקודת מבט שונה. מתאים: כל אחת מארבע ההרצאות. קישור: למארגני אירועים",
        links: [{ phrase: "למארגני אירועים", href: "/organizers" }],
      },
      {
        label: "גופים ציבוריים וארגונים פיננסיים:",
        text: "להבין מה AI ישנה במקצועות, בארגונים ובכלכלה. מתאים: הרצאה על עתיד העבודה.",
        links: [{ phrase: "הרצאה על עתיד העבודה", href: "/talks/future-of-work" }],
      },
    ],
  },
  perspectivesHome: {
    title: "על מה אני חושב בימים אלה",
    intro: "אני כותב באופן קבוע על עתיד העבודה, על תפקיד האדם לצד Agents ועל מה שלמדתי מבנייה בפועל.",
    cta: "לכל המאמרים",
  },
  aboutHome: {
    title: "קצת עליי",
    text: "התחלתי כמפתח, הובלתי צוות וניהלתי קבוצת פיתוח. היום אני עוסק בשאלה איך AI משנה את הדרך שבה ארגונים עובדים: אני בונה תהליכים שבהם Agents מבצעים עבודה, עובד עם הנהלות וצוותים על השינוי, וכותב על עתיד העבודה. אני מאמין שהשאלה החשובה היא לא כמה עבודה אפשר להעביר למכונה, אלא איזו מערכת יחסים אנחנו רוצים ליצור איתה.",
    cta: "עוד עליי",
  },
  photoAlt: "אלעד זוארץ",
  labels: {
    why: "למה זה מעניין",
    for: "למי",
    take: "מה הקהל לוקח",
    format: "פורמט",
    outline: "מבנה",
    whyWorth: "למה זה שווה את הזמן",
    participants: "מה המשתתפים מקבלים",
    topics: "נושאים",
    youGet: "מה אתם מקבלים",
    orgGets: "מה הארגון מקבל",
    need: "מה צריך מכם",
    possible: "נושאים אפשריים",
  },
  talksPage: {
    metaTitle: "הרצאות על AI, ארגונים ועתיד העבודה: אלעד זוארץ",
    metaDescription: "ארבע הרצאות שלי על מה שקורה לארגון, לתהליך ולאדם כש-AI מתחיל לבצע חלק מהעבודה.",
    title: "הרצאות",
    intro:
      "ארבע הרצאות, כל אחת עם נקודת מבט אחרת על אותו שינוי: מה קורה לארגון, לתהליך ולאדם כש-AI מתחיל לבצע חלק מהעבודה. אני לא מדבר על כלים ולא מוכר תחזיות. אני מדבר על מה שבניתי, מה שלמדתי, ועל השאלות שעוד אין להן תשובה. כל הרצאה מותאמת לקהל.",
    details: "לפרטי ההרצאה",
    bottom: "מארגנים כנס או יום עיון? בעמוד למארגני אירועים ריכזתי ביו, נושאים ופרטים טכניים.",
    bottomLink: { phrase: "למארגני אירועים", href: "/organizers" },
  },
  talks: [
    {
      slug: "the-real-challenge",
      metaTitle: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת",
      metaDescription: "מה נדרש כדי ש-AI ישנה את הדרך שבה ארגון עובד. הסיפור שלי מהשטח וארבעה צעדים להתחלה.",
      title: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת",
      subtitle: "מה נדרש כדי ש-AI ישנה את הדרך שבה ארגון עובד",
      why: "רוב ההרצאות על AI נגמרות ברגע שהטכנולוגיה עובדת. ההרצאה הזאת מתחילה שם. בניתי תהליך פיתוח שבו Agents מבצעים את העבודה, ולמדתי שהשאלות הקשות באמת הן ארגוניות: מי מחויב, מה נחשב הצלחה, ואיך שינוי עובר מאדם אחד מתלהב לדרך העבודה של צוותים שלמים.",
      audience: "הנהלות, מנהלי פיתוח, מנהלי חדשנות וטרנספורמציה, אנשי R&D ומוצר. כנסים וימי עיון.",
      take: [
        "למה מוצר AI טוב לא מספיק כדי לשנות את הדרך שבה צוותים עובדים.",
        "את ההבדל בין שינוי שיושב ליד העבודה לבין שינוי שנמצא בתוכה.",
        "למה מחויבות של מנהלים חשובה כמו התלהבות של אלופים.",
        "ארבעה צעדים להתחלה: נקודת פתיחה מדידה, הקשבה לצוותים, בנייה קטנה ביחד, ויישור קו עם ההנהלה מהיום הראשון.",
      ],
      format: "כ-50 דקות ועוד שאלות. לכנסים גם גרסה של כחצי שעה.",
    },
    {
      slug: "engineer-the-workflow",
      metaTitle: "תהנדסו את ה-Workflow, לא רק את הפרומפט",
      metaDescription: "איך הופכים שימוש נקודתי ב-AI לדרך עבודה שאפשר לסמוך עליה.",
      title: "תהנדסו את ה-Workflow, לא רק את הפרומפט",
      subtitle: "איך הופכים שימוש נקודתי ב-AI לדרך עבודה שאפשר לסמוך עליה",
      why: "כולם כבר משתמשים ב-AI, ורוב הצוותים עדיין פותרים את אותן בעיות מחדש בכל פעם. בעיניי, היתרון כבר לא נמצא בשימוש ב-AI, אלא ביכולת להפוך אותו לתהליך שחוזר על עצמו ומגיע לתוצאה שאפשר לבדוק.",
      audience: "אנשי R&D ומוצר, Tech Leads ומנהלי צוותים.",
      take: [
        "למה עבודה מהירה יותר אינה בהכרח אספקה אמינה יותר.",
        "מתי Agent אחד מספיק, ולמה יותר Agents לא אומר יותר איכות.",
        "איך מגדירים עבודה כך שאפשר לבדוק אותה.",
        "איך מתחילים קטן, כבר מחר בבוקר.",
      ],
      format: "כ-45 דקות ועוד שאלות, כולל תרגיל קהל קצר.",
    },
    {
      slug: "human-orchestrator",
      metaTitle: "The Human Orchestrator: התפקיד של האדם לצד Agents",
      metaDescription: "מעבר מפיקוח על פעולות לאורקסטרציה של העבודה.",
      title: "The Human Orchestrator",
      subtitle: "מה התפקיד של האדם כש-Agents מבצעים את העבודה",
      why: "כש-Agents כותבים חלק גדל מהקוד, השאלה היא לא אם צריך בני אדם, אלא מה בדיוק התפקיד שלהם. לאשר כל פעולה זה לא מחזיק לאורך זמן: או שהאדם הופך לצוואר בקבוק, או שהוא מתחיל לאשר בלי לקרוא. בהרצאה אני מציע מודל אחר: מעבר מפיקוח על פעולות לאורקסטרציה של העבודה.",
      audience: "מנהלי צוותים, Tech Leads, מנהלי פיתוח ואנשי מוצר. גרסה להנהלה מתמקדת בשינוי בתפקידים ובמבנה הצוות.",
      take: [
        "את ההבדל בין Supervisor לאורקסטרייטור: מגדיר מראש, מתכנן את הביצוע, דורש ראיות ואחראי על התוצאה.",
        "שלושה תפקידים: Define the work, Design the execution, Verify the outcome.",
        "איפה אדם חייב לעצור את ה-Agent: שינויים מסוכנים, חריגה מהגבולות, כשל חוזר, החלטות מוצר ועסק.",
        "למה Agent לא צריך להחליט בעצמו שהעבודה הסתיימה.",
        "חמישה צעדים קטנים שאפשר להתחיל בהם השבוע.",
      ],
      format: "כ-45 דקות ועוד שאלות, כולל דיון קהל.",
    },
    {
      slug: "future-of-work",
      metaTitle: "עתיד העבודה: מה קורה כשהמכונה מתחילה לעבוד במקומנו?",
      metaDescription: "תפקידים, ארגונים, מקצועות וכלכלה בעולם שבו AI מבצע עבודה. להנהלות ולכנסים עסקיים.",
      title: "עתיד העבודה: מה קורה כשהמכונה מתחילה לעבוד במקומנו?",
      subtitle: "תפקידים, ארגונים, מקצועות וכלכלה בעולם שבו AI מבצע עבודה",
      why: "רוב השיחה על AI עוסקת בשאלה כמה מהר אפשר לעבוד. ההרצאה הזאת שואלת שאלה אחרת: מה קורה לעבודה עצמה. אני מגיע אליה מתוך בנייה של תהליכים שבהם מכונה כבר מבצעת עבודה שבני אדם עשו, ומתוך הכתיבה שלי על ההשלכות הארגוניות, הכלכליות והאנושיות של השינוי. אני לא מציע תחזית אחת. אני מציע דרך לחשוב על מה שמגיע, ושאלות שכל הנהלה צריכה להתחיל לשאול.",
      audience: "הנהלות, כנסים עסקיים, גופים ציבוריים וארגונים פיננסיים. לא נדרש רקע טכנולוגי.",
      outline: [
        "מה משתנה כשמכונה לא רק מסייעת, אלא מבצעת.",
        "חלוקת התפקידים בין האדם למכונה: מה עובר, ומה נשאר אנושי.",
        "מבנה הארגון: צוותים, תפקידים, והפער בין קצב הביצוע לקצב קבלת ההחלטות.",
        "מקצועות: איך מגדלים את המומחה של העתיד, כשהמכונה מבצעת את העבודה שבאמצעותה צברו ניסיון.",
        "כלכלה: מה ניתן ללמוד מתקופות היסטוריות שבהן עבודה נעלמה, ומה עשוי להשתנות הפעם.",
        "משמעות העבודה: מה עבודה נותנת לאנשים מעבר לפרנסה.",
        "מה הנהלות יכולות לעשות כבר עכשיו.",
      ],
      take: [
        "מסגרת לחשוב על השינוי בעבודה, מעבר לשאלת הפרודוקטיביות.",
        "שאלות מעשיות על תפקידים, מבנה ארגוני ופיתוח אנשים.",
        "הבנה של ההשלכות הרחבות, הכלכליות והחברתיות, בלי הפחדה ובלי הבטחות.",
      ],
    },
  ],
  talkCta: "לבדיקת זמינות להרצאה",
  workshops: {
    metaTitle: "סדנאות מעשיות לעבודה עם Agents",
    metaDescription: "עקרונות וכלים מעשיים לעבודה עם Agents, עם הידיים על המקלדת.",
    title: "סדנאות",
    intro:
      "בסדנאות אני מלמד עקרונות וכלים מעשיים לעבודה עם Agents. לא הדרכה בכלי מסוים, אלא דרך עבודה שנשארת רלוונטית גם כשהכלים מתחלפים. רוב הזמן הידיים על המקלדת.",
    name: "בונים Agent אמיתי",
    why: "ברמה הבסיסית, Agent הוא שירות עם חיבור למודל שפה ולולאה עם תנאי עצירה. כשמבינים את זה מבפנים, מפסיקים להתייחס אליו כקופסה שחורה, ומתחילים להגדיר לו עבודה, לגבול אותו ולבדוק את מה שהוא מחזיר.",
    audience: "מפתחים, Tech Leads ואנשי DevOps.",
    gets: [
      "Agent עובד שהם בנו בעצמם.",
      "הגדרת עבודה כתובה למשימה אמיתית מהצוות שלהם.",
      "רשימת בדיקה שאפשר להשתמש בה שוב לפני שמקבלים תוצאה של Agent.",
      "הבנה מה מוסיפים אחר כך, ולמה לא מתחילים מזה.",
    ],
    format:
      "ארבע שעות, עד 20 משתתפים. גודל הקבוצה המומלץ הוא 12 עד 16 משתתפים, כדי שאוכל ללוות כל אחד. לקבוצות גדולות יותר אפשר להתאים את פורמט הסדנה בתיאום מראש. כל משתתף מגיע עם מחשב נייד.",
    cta: "לתיאום סדנה",
  },
  advisory: {
    metaTitle: "ייעוץ אסטרטגי להנהלות: AI, מבנה ארגוני ותהליכים",
    metaDescription: "עבודה עם הנהלות על אסטרטגיית AI, תפקידים, תהליכים ומדדים. גם פגישה ממוקדת אחת.",
    title: "ייעוץ אסטרטגי",
    subtitle: "עבודה עם הנהלות על הדרך שבה AI משנה את הארגון",
    intro:
      "לפעמים לא צריך תוכנית של כמה שבועות. צריך שיחה עם מי שכבר עבר את הדרך. אני עובד עם CTO, VP R&D, מנכ\"לים ומנהלי טרנספורמציה על השאלות שעומדות לפניהם: איפה AI באמת ייצר ערך אצלם, איך עוברים מפיילוטים לשגרה, מה זה אומר על מבנה הצוותים ועל התפקידים, ומה כדאי למדוד.",
    topics: [
      "אסטרטגיית AI: איפה להתחיל, ומה לא לעשות עדיין.",
      "מבנה ארגוני ותפקידים בעבודה לצד Agents.",
      "תהליכי עבודה: מה משנים, ובאיזה סדר.",
      "מדדים: איך יודעים שמשהו באמת השתנה.",
      "בקרה ואחריות: איפה ההחלטה חייבת להישאר אנושית.",
    ],
    youGet: "מבט חיצוני של מי שבנה והטמיע, שאלות שכדאי לשאול לפני שמשקיעים, והמלצה ברורה לצעד הבא.",
    format: "פגישה ממוקדת של כשעתיים, או סדרת פגישות לפי הצורך.",
    cta: "לתיאום פגישת ייעוץ",
  },
  programs: {
    metaTitle: "תוכניות הטמעה: מ-AI נקודתי לדרך עבודה",
    metaDescription: "ארבעה או שמונה שבועות עם הצוות שלכם, על עבודה אמיתית ובתוך הסביבה שלכם.",
    title: "תוכניות הטמעה",
    subtitle: "משימוש נקודתי ב-AI לדרך עבודה של הארגון",
    intro:
      "ברוב הארגונים כבר יש אנשים שעובדים עם AI. מה שחסר הוא תהליך שהצוות כולו עובד לפיו, עם נקודות החלטה אנושיות ברורות ועם דרך לדעת אם משהו השתנה. בתוכנית אני בונה את זה יחד עם הצוות שלכם, על עבודה אמיתית ובתוך הסביבה שלכם.",
    audience:
      "CTO, VP R&D ומנהלי פיתוח שרוצים להעביר צוות אחד או כמה צוותים לעבודה מובנית עם Agents. מנהלי טרנספורמציה שמחפשים פיילוט עם תוצאה שאפשר להציג להנהלה.",
    gets: [
      "תהליך עבודה עם Agents שהצוות עובד לפיו, בתוך הסביבה שלו.",
      "תוצרים ראשונים שעברו את כל התהליך, על משימות אמיתיות.",
      "תמונה של מה השתנה: נקודת פתיחה מול המצב בסיום.",
      "בגרסה הארוכה: הרחבה לצוותים נוספים, אנשי מפתח בצוותים ומפת דרכים להמשך.",
    ],
    format:
      "ארבעה שבועות (פיילוט לצוות אחד) או שמונה שבועות (כולל הרחבה). מפגש עבודה שבועי, מענה שוטף בין המפגשים, ועבודה שלי לאורך כל הדרך. מדדי ההצלחה נקבעים יחד בפתיחה.",
    need: "צוות פיילוט, גישה לסביבת העבודה, איש קשר מההנהלה, והסכם סודיות.",
    cta: "לשיחה על תוכנית הטמעה",
  },
  perspectives: {
    metaTitle: "נקודות מבט: מאמרים על AI ועתיד העבודה",
    metaDescription: "מאמרים שכתבתי על AI Transformation, Agentic Engineering ועתיד העבודה.",
    title: "נקודות מבט",
    intro: "מאמרים ופוסטים שכתבתי על AI Transformation, על Agentic Engineering ועל עתיד העבודה. חלקם בעברית, חלקם באנגלית.",
    cta: "לעקוב אחרי הכתיבה שלי",
  },
  about: {
    metaTitle: "אודות אלעד זוארץ",
    metaDescription: "התחלתי כמפתח והובלתי צוותים. היום אני עוסק בדרך שבה AI משנה ארגונים, תפקידים ועבודה.",
    title: "אני חושב על עתיד העבודה, ובונה אותו בפועל",
    paragraphs: [
      "התחלתי כמפתח תוכנה. עם הזמן הובלתי צוות, ניהלתי קבוצת פיתוח והקמתי AI Guild כדי לקדם שימוש ב-AI בארגון.",
      "היום אני עוסק בשלושה תחומים שקשורים זה בזה: AI Transformation, כלומר הדרך שבה ארגונים משנים את אופן העבודה שלהם; Agentic Engineering, תכנון ובנייה של תהליכים שבהם Agents מבצעים עבודה; ועתיד העבודה, השאלה מה קורה לתפקידים, למקצועות ולארגונים כשחלק מהעבודה עובר למכונה.",
      "מקרה הבוחן שלי הוא תהליך פיתוח מבוסס AI מקצה לקצה שבניתי בארגון של כ-300 מפתחים. הוא לימד אותי שהחלק הטכנולוגי הוא רק חצי מהעבודה. כדי ש-AI ישנה את הדרך שבה ארגון עובד, צריך לשנות גם את התפקידים, את המדדים ואת הדרך שבה מקבלים החלטות.",
      "אני כותב באופן קבוע על הנושאים האלה, וממשיך להתנסות בעצמי, כי אני רוצה להבין איך הדברים עובדים ולא רק איך משתמשים בהם. היום אני מביא את הניסיון הזה לארגונים דרך הרצאות, סדנאות, ייעוץ ותוכניות הטמעה.",
    ],
    cta: "לשיחה קצרה",
  },
  organizers: {
    metaTitle: "למארגני אירועים: אלעד זוארץ",
    metaDescription: "ביו להעתקה, נושאי ההרצאות שלי ופרטים טכניים.",
    title: "למארגני כנסים ואירועים",
    intro: "כאן ריכזתי את כל מה שצריך כדי להכניס הרצאה שלי לתוכנית האירוע: ביו מוכן להעתקה, נושאים ופורמטים.",
    shortLabel: "ביו להעתקה לתוכנית האירוע, קצר",
    shortBio:
      "אלעד זוארץ עוסק ב-AI Transformation, ב-Agentic Engineering ובעתיד העבודה. בארגון פיתוח של כ-300 מפתחים בנה תהליך פיתוח מבוסס AI מקצה לקצה, ועבד על השינוי הארגוני שנדרש כדי להטמיע אותו. כותב באופן קבוע על תפקיד האדם לצד המכונה.",
    longLabel: "ביו להעתקה לתוכנית האירוע, מורחב",
    longBio:
      "אלעד זוארץ עוסק בשאלה מה קורה לארגונים, לתפקידים ולעבודה עצמה כש-AI מתחיל לבצע חלק מהעבודה. הוא התחיל כמפתח, הוביל צוות וניהל קבוצת פיתוח, והקים AI Guild. בארגון פיתוח של כ-300 מפתחים בנה תהליך פיתוח מבוסס AI מקצה לקצה. הוא מרצה, מייעץ להנהלות ומלווה צוותים בהטמעה, וכותב באופן קבוע על עתיד העבודה ועל המעבר מ-Supervisor לאורקסטרייטור.",
    copy: "העתקה",
    topicsLabel: "נושאים",
    formatsLabel: "פורמטים",
    formats: "אני מרצה כחצי שעה עד שעה, לקהל טכני, עסקי או מעורב.",
    cta: "לבדיקת זמינות לאירוע",
  },
  contact: {
    metaTitle: "יצירת קשר: אלעד זוארץ",
    metaDescription: "ספרו לי על הארגון, הקהל והמטרה, ואחזור אליכם עם הצעה מתאימה.",
    title: "בואו נדבר",
    intro: "ספרו לי בכמה מילים על הארגון, הקהל והמטרה, ואחזור אליכם עם הצעה שמתאימה לכם.",
    interest: "מה מעניין אתכם?",
    options: [
      { id: "talk", label: "הרצאה" },
      { id: "workshop", label: "סדנה" },
      { id: "advisory", label: "ייעוץ אסטרטגי" },
      { id: "program", label: "תוכנית הטמעה" },
      { id: "unsure", label: "עוד לא בטוחים" },
    ],
    messageLabel: "ספרו בקצרה",
    messagePlaceholder: "למשל: יום עיון להנהלה, כ-40 משתתפים, מרץ",
    submit: "שליחה",
    success: "תודה, ההודעה התקבלה. אקרא אותה ואחזור אליכם בהקדם.",
    error: "משהו השתבש בשליחה. אפשר לנסות שוב, או לכתוב לי ישירות במייל.",
    emailLine: "מעדיפים מייל? eladzoarets@gmail.com",
  },
  video: {
    heroLabel: "הסרטון הראשי",
    caseLabel: "הסרטון המקצועי",
    hero: [
      "(0:00 עד 0:05) AI לא רק מאיץ את העבודה. הוא משנה אותה.",
      "(0:05 עד 0:15) אני אלעד זוארץ. בארגון פיתוח של כ-300 מפתחים בניתי תהליך שבו Agents מבצעים את העבודה, ואנשים מגדירים, מאשרים ומחליטים.",
      "(0:15 עד 0:26) גיליתי שהאתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת. כשמכונה מתחילה לבצע עבודה, משתנים התפקידים, מבנה הצוותים והדרך שבה נוצר ערך.",
      "(0:26 עד 0:36) רוב הארגונים כבר משתמשים ב-AI. אבל יותר פעילות אינה בהכרח יותר ערך. השאלה היא איך הופכים יכולת טכנולוגית לשינוי בדרך שבה הארגון עובד.",
      "(0:36 עד 0:48) את זה אני מביא לארגונים: הרצאות שמשנות את נקודת המבט, סדנאות שמחברות עקרונות לעבודה היומיומית, ייעוץ להנהלות ותוכניות הטמעה.",
      "(0:48 עד 0:56) היכולות של AI משתנות במהירות. השאלה היא אם הארגון שלכם משתנה באותו הקצב. בואו נדבר.",
    ],
    heroEnd: "אלעד זוארץ | הרצאות, סדנאות, ייעוץ, תוכניות הטמעה",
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
    title: "Elad Zoarets: Talks, Workshops and Advisory on AI and the Future of Work",
    description:
      "I work with leadership teams and engineering teams on how AI changes work: talks, workshops, strategic advisory and adoption programs, grounded in what I have actually built.",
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
      { href: "/organizers", label: "For event organizers" },
      { href: "/contact", label: "Contact" },
    ],
    email: "eladzoarets@gmail.com",
    profileLabel: "My professional profile",
    articlesLabel: "My articles",
    rights: "© 2026 Elad Zoarets",
  },
  panelEmail: "Or email me: eladzoarets@gmail.com",
  hero: {
    eyebrow: "AI Transformation, Agentic Engineering and the Future of Work",
    title: "AI doesn't just speed up work. It changes it.",
    p1: "I'm Elad Zoarets. In an R&D organization of about 300 developers, I built an end-to-end, AI-based development process. What I learned is that the hardest part isn't the technology. It's the organizational change it takes to make that technology part of how people work every day.",
    p2: "Drawing on that experience, I offer talks, hands-on workshops, leadership advisory and adoption programs, all aimed at turning AI's potential into real value for organizations.",
    primary: "Talks, workshops and advisory",
    secondary: "Let's talk",
  },
  change: {
    title: "The question is no longer whether to use AI",
    intro: "Almost every organization already does. The question is whether that changes how the organization actually works.",
    points: [
      {
        lead: "More activity isn't necessarily more value.",
        body: "You can produce far more work without changing the outcome. Change starts when you redesign the process.",
      },
      {
        lead: "The human role is changing.",
        body: "Less execution, more definition, judgment and accountability. The important decisions stay with people.",
      },
      {
        lead: "The real challenge starts once the technology works.",
        body: "Adoption, team structure and leadership decisions determine whether AI becomes routine.",
      },
    ],
    close: "AI capabilities are changing fast. Are organizations changing at the same pace?",
  },
  topics: {
    title: "Three topics, one question: how do we work when machines work alongside us?",
    items: [
      {
        title: "AI Transformation.",
        body: "How organizations move from isolated AI use to changing how they work, decide and measure.",
      },
      {
        title: "Agentic Engineering.",
        body: "Designing and building processes where Agents do the work and people define, direct and decide.",
      },
      {
        title: "The Future of Work.",
        body: "What happens to roles, professions and organizations when part of the work moves to machines.",
      },
    ],
  },
  ways: {
    title: "Four ways to work with me",
    intro: "Each one stands on its own. Choose what fits you right now.",
    items: [
      {
        href: "/talks",
        title: "Talks.",
        body: "Four talks that shift the perspective on AI, organizations and the future of work. For conferences, internal events and leadership teams.",
        cta: "Explore the talks",
      },
      {
        href: "/workshops",
        title: "Workshops.",
        body: "Practical principles and skills for working with Agents, hands on keyboards.",
        cta: "See the workshops",
      },
      {
        href: "/advisory",
        title: "Strategic advisory.",
        body: "I work with leadership teams on AI strategy, organizational structure, processes and metrics. A single focused session is fine; no program required.",
        cta: "Advisory",
      },
      {
        href: "/programs",
        title: "Adoption programs.",
        body: "Building and embedding AI-based ways of working inside your organization, with a real team on real work.",
        cta: "Adoption programs",
      },
    ],
  },
  caseStudy: {
    title: "Case study: a development process where Agents do the work",
    text: "In an R&D organization of about 300 developers, I built a process where a business requirement goes through planning, human approval, implementation by Agents, testing and review, until it reaches a final human decision. Building it taught me a lot about Agents. Rolling it out taught me even more about organizations. It's the foundation of everything I teach.",
    cta: "Watch the technical video (70 seconds)",
  },
  why: {
    title: "Experience from the field, not from slides",
    items: [
      { lead: "I built it.", body: "I speak from what I've done in a real organization, with real teams." },
      {
        lead: "I know the human side.",
        body: "I've led teams and an engineering group, founded an AI Guild and led the rollout of a new way of working.",
      },
      {
        lead: "I connect technology and strategy.",
        body: "I understand both the engineer's view and leadership's, and I can translate between them.",
      },
      {
        lead: "I think ahead.",
        body: "I write regularly about the future of work and the relationship between people and machines.",
      },
    ],
  },
  audience: {
    title: "Who it's for",
    items: [
      {
        label: "CTOs and VPs of R&D:",
        text: "turn individual AI use into the way the organization works. Fits: strategic advisory, adoption programs, workshops.",
        links: [
          { phrase: "strategic advisory", href: "/advisory" },
          { phrase: "adoption programs", href: "/programs" },
          { phrase: "workshops", href: "/workshops" },
        ],
      },
      {
        label: "CEOs and senior leadership:",
        text: "understand how AI changes roles, decisions and value creation. Fits: the future of work talk, strategic advisory.",
        links: [
          { phrase: "the future of work talk", href: "/talks/future-of-work" },
          { phrase: "strategic advisory", href: "/advisory" },
        ],
      },
      {
        label: "Innovation and transformation leads:",
        text: 'move from pilots to systematic change. Fits: the talk "The Real Challenge Starts Once the Technology Works", adoption programs.',
        links: [
          { phrase: "The Real Challenge Starts Once the Technology Works", href: "/talks/the-real-challenge" },
          { phrase: "adoption programs", href: "/programs" },
        ],
      },
      {
        label: "L&D managers:",
        text: "training in a way of working, not a tool. Fits: workshops.",
        links: [{ phrase: "workshops", href: "/workshops" }],
      },
      {
        label: "Conference and event organizers:",
        text: "a talk with a different perspective. Fits: any of the four talks. Link: For event organizers",
        links: [{ phrase: "For event organizers", href: "/organizers" }],
      },
      {
        label: "Public sector and financial organizations:",
        text: "understand what AI will change in professions, organizations and the economy. Fits: the future of work talk.",
        links: [{ phrase: "the future of work talk", href: "/talks/future-of-work" }],
      },
    ],
  },
  perspectivesHome: {
    title: "What I'm thinking about these days",
    intro: "I write regularly about the future of work, the human role alongside Agents, and what I've learned from building.",
    cta: "All articles",
  },
  aboutHome: {
    title: "A bit about me",
    text: "I started as a developer, then led a team and managed an engineering group. Today I focus on how AI changes the way organizations work: I build processes where Agents do the work, work with leadership and teams on the change, and write about the future of work. I believe the important question isn't how much work we can hand to machines, but what kind of relationship we want to have with them.",
    cta: "More about me",
  },
  photoAlt: "Elad Zoarets",
  labels: {
    why: "Why it's interesting",
    for: "For",
    take: "What the audience takes away",
    format: "Format",
    outline: "Outline",
    whyWorth: "Why it's worth the time",
    participants: "What participants get",
    topics: "Topics",
    youGet: "What you get",
    orgGets: "What the organization gets",
    need: "What I need from you",
    possible: "Possible topics",
  },
  talksPage: {
    metaTitle: "Talks on AI, Organizations and the Future of Work: Elad Zoarets",
    metaDescription: "Four talks on what happens to organizations, processes and people when AI starts doing part of the work.",
    title: "Talks",
    intro:
      "Four talks, each with a different perspective on the same change: what happens to the organization, the process and the people when AI starts doing part of the work. I don't talk about tools and I don't sell predictions. I talk about what I've built, what I've learned, and the questions that don't have answers yet. Every talk is adapted to its audience.",
    details: "Talk details",
    bottom: "Organizing a conference or an internal event? The page for event organizers has a bio, topics and formats.",
    bottomLink: { phrase: "for event organizers", href: "/organizers" },
  },
  talks: [
    {
      slug: "the-real-challenge",
      metaTitle: "The Real Challenge Starts Once the Technology Works",
      metaDescription: "What it takes for AI to change how an organization works. My story from the field, and four steps to get started.",
      title: "The Real Challenge Starts Once the Technology Works",
      subtitle: "What it takes for AI to change how an organization works",
      why: "Most talks about AI end the moment the technology works. This one starts there. I built a development process where Agents do the work, and learned that the truly hard questions are organizational: who is committed, what counts as success, and how a change moves from one enthusiastic person to the way whole teams work.",
      audience: "Leadership teams, engineering managers, innovation and transformation leads, R&D and product people. Conferences and internal events.",
      take: [
        "Why a good AI product isn't enough to change how teams work.",
        "The difference between a change that sits next to the work and one that lives inside it.",
        "Why managers' commitment matters as much as champions' enthusiasm.",
        "Four steps to get started: a measurable starting point, listening to teams, building small together, and aligning with leadership from day one.",
      ],
      format: "About 50 minutes plus Q&A. A 30-minute version is available for conferences.",
    },
    {
      slug: "engineer-the-workflow",
      metaTitle: "Engineer the Workflow, Not Just the Prompt",
      metaDescription: "How to turn one-off AI use into a way of working you can trust.",
      title: "Engineer the Workflow, Not Just the Prompt",
      subtitle: "How to turn one-off AI use into a way of working you can trust",
      why: "Everyone already uses AI, and most teams still solve the same problems from scratch every time. In my view, the advantage is no longer in using AI, but in turning it into a repeatable process that produces results you can check.",
      audience: "R&D and product people, Tech Leads and team managers.",
      take: [
        "Why faster work doesn't necessarily mean more reliable delivery.",
        "When one Agent is enough, and why more Agents don't mean more quality.",
        "How to define work so it can be verified.",
        "How to start small, tomorrow morning.",
      ],
      format: "About 45 minutes plus Q&A, including a short audience exercise.",
    },
    {
      slug: "human-orchestrator",
      metaTitle: "The Human Orchestrator: The Human Role Alongside Agents",
      metaDescription: "Moving from supervising actions to orchestrating the work.",
      title: "The Human Orchestrator",
      subtitle: "What people do when Agents do the work",
      why: "As Agents write a growing share of the code, the question isn't whether we need people, but what exactly their role is. Approving every action doesn't hold up: either the person becomes the bottleneck, or they start approving without reading. In this talk I propose a different model: moving from supervising actions to orchestrating the work.",
      audience: "Team managers, Tech Leads, engineering managers and product people. A leadership version focuses on changes in roles and team structure.",
      take: [
        "The difference between a supervisor and an orchestrator: defines up front, designs the execution, asks for evidence and owns the outcome.",
        "Three roles: Define the work, Design the execution, Verify the outcome.",
        "Where a person must stop the Agent: risky changes, going out of scope, repeated failure, product and business decisions.",
        "Why an Agent shouldn't decide on its own that the work is done.",
        "Five small steps you can start this week.",
      ],
      format: "About 45 minutes plus Q&A, including an audience discussion.",
    },
    {
      slug: "future-of-work",
      metaTitle: "The Future of Work: What Happens When Machines Start Working Instead of Us?",
      metaDescription: "Roles, organizations, professions and the economy in a world where AI does work. For leadership teams and business conferences.",
      title: "The Future of Work: What Happens When Machines Start Working Instead of Us?",
      subtitle: "Roles, organizations, professions and the economy in a world where AI does work",
      why: "Most conversations about AI are about how fast we can work. This talk asks a different question: what happens to work itself. I come to it from building processes where machines already do work that people used to do, and from my writing on the organizational, economic and human implications of that shift. I don't offer a single prediction. I offer a way to think about what's coming, and questions every leadership team should start asking.",
      audience: "Leadership teams, business conferences, public sector bodies and financial organizations. No technical background needed.",
      outline: [
        "What changes when a machine doesn't just assist, but does the work.",
        "The division of roles between people and machines: what moves, and what stays human.",
        "Organizational structure: teams, roles, and the gap between the pace of execution and the pace of decisions.",
        "Professions: how we grow tomorrow's experts when machines do the work through which experience used to be gained.",
        "The economy: what history can teach us about periods when work disappeared, and what may be different this time.",
        "The meaning of work: what work gives people beyond a living.",
        "What leadership teams can do now.",
      ],
      take: [
        "A framework for thinking about the change in work, beyond productivity.",
        "Practical questions about roles, organizational structure and developing people.",
        "An understanding of the broader economic and social implications, without fear and without promises.",
      ],
    },
  ],
  talkCta: "Check availability",
  workshops: {
    metaTitle: "Hands-on Workshops for Working with Agents",
    metaDescription: "Practical principles and skills for working with Agents, hands on keyboards.",
    title: "Workshops",
    intro:
      "In my workshops I teach practical principles and skills for working with Agents. Not training on a specific tool, but a way of working that stays relevant as the tools change. Most of the time is hands on keyboards.",
    name: "Build a Real Agent",
    why: "At its core, an Agent is a service connected to a language model, running a loop with a stopping condition. Once you understand that from the inside, you stop treating it as a black box and start defining its work, setting its limits and checking what it returns.",
    audience: "Developers, Tech Leads and DevOps engineers.",
    gets: [
      "A working Agent they built themselves.",
      "A written work definition for a real task from their own team.",
      "A reusable checklist for accepting an Agent's results.",
      "An understanding of what to add later, and why not to start there.",
    ],
    format:
      "Four hours, up to 20 participants. The recommended group size is 12 to 16, so I can work with everyone. Larger groups are possible with an adapted format arranged in advance. Every participant brings a laptop.",
    cta: "Book a workshop",
  },
  advisory: {
    metaTitle: "Strategic Advisory for Leadership: AI, Organizational Structure and Processes",
    metaDescription: "Working with leadership teams on AI strategy, roles, processes and metrics. A single focused session is fine.",
    title: "Strategic advisory",
    subtitle: "Working with leadership on how AI changes the organization",
    intro:
      "Sometimes you don't need a multi-week program. You need a conversation with someone who has already been through it. I work with CTOs, VPs of R&D, CEOs and transformation leads on the questions in front of them: where AI will really create value for them, how to move from pilots to routine, what it means for team structure and roles, and what's worth measuring.",
    topics: [
      "AI strategy: where to start, and what not to do yet.",
      "Organizational structure and roles when working alongside Agents.",
      "Work processes: what to change, and in what order.",
      "Metrics: how you know something has really changed.",
      "Control and accountability: where decisions must stay human.",
    ],
    youGet: "An outside view from someone who has built and rolled this out, the questions worth asking before you invest, and a clear recommendation for the next step.",
    format: "A focused session of about two hours, or a series of sessions as needed.",
    cta: "Book an advisory session",
  },
  programs: {
    metaTitle: "Adoption Programs: From Isolated AI Use to a Way of Working",
    metaDescription: "Four or eight weeks with your team, on real work and in your own environment.",
    title: "Adoption programs",
    subtitle: "From isolated AI use to the way your organization works",
    intro:
      "Most organizations already have people working with AI. What's missing is a process the whole team works by, with clear points for human decisions and a way to know whether anything has changed. In the program I build this together with your team, on real work and in your own environment.",
    audience:
      "CTOs, VPs of R&D and engineering managers who want to move one or more teams to a structured way of working with Agents. Transformation leads looking for a pilot with results they can present to leadership.",
    gets: [
      "A way of working with Agents that the team actually uses, in its own environment.",
      "First deliverables that went through the whole process, on real tasks.",
      "A picture of what changed: the starting point compared with the end of the program.",
      "In the longer version: expansion to more teams, key people in each team, and a roadmap for what comes next.",
    ],
    format:
      "Four weeks (a pilot with one team) or eight weeks (including expansion). A weekly working session, ongoing support between sessions, and my own work throughout. Success metrics are agreed together at the start.",
    need: "A pilot team, access to your working environment, a contact person from leadership, and a confidentiality agreement.",
    cta: "Talk about a program",
  },
  perspectives: {
    metaTitle: "Perspectives: Articles on AI and the Future of Work",
    metaDescription: "Articles I've written on AI Transformation, Agentic Engineering and the future of work.",
    title: "Perspectives",
    intro:
      "Articles and posts I've written on AI Transformation, Agentic Engineering and the future of work. Some are in Hebrew, some in English.",
    cta: "Follow my writing",
  },
  about: {
    metaTitle: "About Elad Zoarets",
    metaDescription: "I started as a developer and went on to lead teams. Today I focus on how AI changes organizations, roles and work.",
    title: "I think about the future of work, and I build it",
    paragraphs: [
      "I started as a software developer, went on to lead a team and manage an engineering group, and founded an AI Guild.",
      "Today I work across three connected areas: AI Transformation, how organizations change the way they work; Agentic Engineering, designing and building processes where Agents do the work; and the Future of Work, what happens to roles, professions and organizations when part of the work moves to machines.",
      "My case study is an end-to-end, AI-based development process I built in an R&D organization of about 300 developers. It taught me that technology is only half the job. For AI to change how an organization works, roles, metrics and decision making have to change too.",
      "I write regularly about these questions and keep experimenting hands-on, because I want to understand how things work, not just how to use them. I bring that experience to organizations through talks, workshops, advisory work and adoption programs.",
    ],
    cta: "Let's talk",
  },
  organizers: {
    metaTitle: "For Event Organizers: Elad Zoarets",
    metaDescription: "A ready-to-use bio, my talk topics and formats.",
    title: "For conference and event organizers",
    intro: "Everything you need to add one of my talks to your program: a ready-to-use bio, topics and formats.",
    shortLabel: "Bio for your event program, short",
    shortBio:
      "Elad Zoarets works on AI Transformation, Agentic Engineering and the future of work. In an R&D organization of about 300 developers, he built an end-to-end, AI-based development process and worked on the organizational change needed to embed it. He writes regularly about the human role alongside machines.",
    longLabel: "Bio for your event program, extended",
    longBio:
      "Elad Zoarets explores what happens to organizations, roles and work itself when AI starts doing part of the work. He started as a developer, went on to lead a team and manage an engineering group, and founded an AI Guild. In an R&D organization of about 300 developers, he built an end-to-end, AI-based development process. He speaks, advises leadership teams and guides teams through adoption, and writes regularly about the future of work and the shift from supervisor to orchestrator.",
    copy: "Copy",
    topicsLabel: "Topics",
    formatsLabel: "Formats",
    formats: "I speak for 30 to 60 minutes, to technical, business or mixed audiences.",
    cta: "Check availability for your event",
  },
  contact: {
    metaTitle: "Contact: Elad Zoarets",
    metaDescription: "Tell me about your organization, audience and goals, and I'll get back to you with a proposal that fits.",
    title: "Let's talk",
    intro: "Tell me a little about your organization, your audience and your goals, and I'll get back to you with a proposal that fits.",
    interest: "What are you interested in?",
    options: [
      { id: "talk", label: "Talk" },
      { id: "workshop", label: "Workshop" },
      { id: "advisory", label: "Strategic advisory" },
      { id: "program", label: "Adoption program" },
      { id: "unsure", label: "Not sure yet" },
    ],
    messageLabel: "Anything else",
    messagePlaceholder: "For example: a leadership offsite, about 40 people, March",
    submit: "Send",
    success: "Thanks, your message is in. I'll read it and get back to you soon.",
    error: "Something went wrong. Please try again, or email me directly.",
    emailLine: "Prefer email? eladzoarets@gmail.com",
  },
  video: {
    heroLabel: "Main video",
    caseLabel: "Technical video",
    hero: [
      "AI doesn't just speed up work. It changes it.",
      "I'm Elad Zoarets. In an R&D organization of about 300 developers, I built a process where Agents do the work, and people define, approve and decide.",
      "I found that the real challenge starts once the technology works. When machines start doing work, roles, team structures and the way value is created all change.",
      "Most organizations already use AI. But more activity isn't necessarily more value. The question is how to turn technological capability into a change in how the organization works.",
      "That's what I bring to organizations: talks that shift perspective, workshops that connect principles to daily work, leadership advisory and adoption programs.",
      "AI capabilities are changing fast. The question is whether your organization is changing at the same pace. Let's talk.",
    ],
    heroEnd: "Elad Zoarets | Talks, workshops, advisory, adoption programs",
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
