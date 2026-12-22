import type { Locale } from "@/lib/i18n";

export type FaqItem = { question: string; answer: string };

const he: FaqItem[] = [
  {
    question: "מי הוא אלעד זוארץ?",
    answer:
      "אלעד זוארץ הוא מרצה, יועץ ומומחה לטרנספורמציית AI בארגונים. הוא מגיע מרקע של פיתוח תוכנה, הובלת צוותים וניהול קבוצת פיתוח, ומשלב בנייה מעשית של תהליכים מבוססי Agents עם עבודה על השינוי הארגוני.",
  },
  {
    question: "באילו נושאים אלעד זוארץ מרצה?",
    answer:
      "הוא מרצה על AI Transformation, הטמעת AI בארגונים, Agentic Engineering, Agentic SDLC, פיתוח תוכנה אוטונומי, תפקיד האדם לצד Agents, ועתיד העבודה.",
  },
  {
    question: "מה הניסיון של אלעד זוארץ בהטמעת AI?",
    answer:
      "בארגון פיתוח של כ-300 מפתחים הוא בנה תהליך פיתוח מבוסס AI מקצה לקצה. הבנייה לימדה אותו על Agents. ההטמעה לימדה אותו על ארגונים: תפקידים, מדדים, החלטות והפער בין יכולת טכנולוגית לאימוץ.",
  },
  {
    question: "האם אלעד זוארץ מעביר הרצאות להנהלות?",
    answer:
      "כן. חלק מההרצאות מיועדות להנהלות, לכנסים עסקיים ולקהל בלי רקע טכנולוגי, כולל ההרצאה על עתיד העבודה וההרצאה על מה שנדרש כדי ש-AI ישנה את דרך העבודה של הארגון.",
  },
  {
    question: "מה ההבדל בין AI Adoption ל-AI Transformation?",
    answer:
      "AI Adoption הוא השימוש בכלים. AI Transformation הוא שינוי בדרך שבה הארגון עובד, מחליט ומודד הצלחה. שימוש אישי בכלים יכול לגדול בלי שהארגון כולו יהפוך ליעיל יותר.",
  },
  {
    question: "איך מתחילים להטמיע AI בארגון?",
    answer:
      "מתחילים מנקודת פתיחה מדידה, מקשיבים לצוותים, בונים שינוי קטן ביחד, ומיישרים קו עם ההנהלה. פיילוט שמצליח אצל אדם אחד עדיין אינו דרך עבודה של הארגון.",
  },
  {
    question: "מהו Agentic SDLC?",
    answer:
      "Agentic SDLC הוא תהליך פיתוח שבו Agents מבצעים חלקים מהעבודה, סקריפטים קובעים עובדות, שערי מעבר שולטים בהתקדמות, ואדם מאשר את התכנון ואת ה-Pull Request.",
  },
  {
    question: "איך בונים מפעל תוכנה אוטונומי?",
    answer:
      "מתחילים מתהליך מבוקר: כוונה, הקשר, תכנון, אישור אנושי, ביצוע, אימות ותיקון. אוטונומיה בלי גבולות, ראיות ושערי מעבר אינה מפעל. היא רק האצה של כתיבת קוד.",
  },
  {
    question: "איך מודדים הצלחה של טרנספורמציית AI?",
    answer:
      "מודדים תוצאות מסירה, לא רק שימוש בכלים: זמן מחזור, מאמץ אנושי, איכות, עלות ואמינות לאורך זמן. יותר פעילות אינה בהכרח יותר ערך.",
  },
  {
    question: "איך מזמינים הרצאה של אלעד זוארץ?",
    answer:
      "אפשר למלא את טופס יצירת הקשר באתר, לבחור הרצאה, ולציין את סוג האירוע, גודל הקהל והמועד. אפשר גם לכתוב אל eladzoarets@gmail.com.",
  },
];

const en: FaqItem[] = [
  {
    question: "Who is Elad Zoarets?",
    answer:
      "Elad Zoarets is an AI Transformation expert, speaker and consultant. He comes from software engineering, team leadership and engineering group leadership, and combines hands-on Agent-based processes with organizational change.",
  },
  {
    question: "What topics does Elad Zoarets speak about?",
    answer:
      "He speaks about AI Transformation, enterprise AI adoption, Agentic Engineering, Agentic SDLC, autonomous software development, the human role alongside Agents, and the future of work.",
  },
  {
    question: "What experience does Elad Zoarets have with AI adoption?",
    answer:
      "In an R&D organization of about 300 developers, he built an end-to-end AI-based development process. Building taught him about Agents. Rolling it out taught him about organizations: roles, metrics, decisions, and the gap between technical capability and adoption.",
  },
  {
    question: "Does Elad Zoarets speak to executive teams?",
    answer:
      "Yes. Some talks are built for leadership teams, business conferences and audiences without a technical background, including the future-of-work talk and the talk on what it takes for AI to change how an organization works.",
  },
  {
    question: "What is the difference between AI adoption and AI transformation?",
    answer:
      "AI adoption is the use of tools. AI transformation is a change in how the organization works, decides and measures success. Personal tool use can grow without the organization as a whole becoming more effective.",
  },
  {
    question: "How should an organization start implementing AI?",
    answer:
      "Start with a measurable baseline, listen to teams, build a small change together, and align with leadership. A pilot that works for one enthusiastic person is not yet the organization's way of working.",
  },
  {
    question: "What is an Agentic SDLC?",
    answer:
      "An Agentic SDLC is a development process in which Agents carry out parts of the work, scripts establish facts, gates control progression, and a person approves the plan and the pull request.",
  },
  {
    question: "How do you build an autonomous software factory?",
    answer:
      "Start with a controlled process: intent, context, plan, human approval, execution, validation and repair. Autonomy without boundaries, evidence and gates is not a factory. It is only faster code generation.",
  },
  {
    question: "How do you measure the success of AI transformation?",
    answer:
      "Measure delivery outcomes, not only tool use: cycle time, human effort, quality, cost and reliability over time. More activity is not necessarily more value.",
  },
  {
    question: "How do you book a talk by Elad Zoarets?",
    answer:
      "Use the contact form on this site, choose a talk, and include the event type, audience size and timing. You can also write to eladzoarets@gmail.com.",
  },
];

export function getFaqs(locale: Locale): FaqItem[] {
  return locale === "he" ? he : en;
}
