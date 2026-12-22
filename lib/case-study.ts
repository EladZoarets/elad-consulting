import type { Locale } from "@/lib/i18n";

export const caseStudySlug = "agentic-sdlc";

type CaseCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  sections: { title: string; body: string }[];
  observed: string[];
  hypotheses: string[];
  notClaimed: string[];
};

export const caseStudy = {
  slug: caseStudySlug,
  he: {
    metaTitle: "מקרה בוחן: בניית Agentic SDLC בארגון פיתוח",
    metaDescription:
      "איך נבנה תהליך פיתוח שבו Agents מבצעים עבודה, ואנשים מאשרים תכנון ו-Pull Request. בלי מדדים שלא פורסמו ובלי טענה לאימוץ ארגוני מלא.",
    h1: "בניית Agentic SDLC: מאתגר הנדסי לאתגר ארגוני",
    answer:
      "בארגון פיתוח של כ-300 מפתחים בניתי תהליך שבו Agents מקבלים דרישה, מתכננים, כותבים קוד, בודקים ומתקנים. האדם מגדיר את המטרה, מאשר את התכנון ומאשר את ה-Pull Request. בניית המערכת בתוך הארגון אינה זהה לאימוץ של הארגון כולו.",
    sections: [
      {
        title: "האתגר הארגוני",
        body: "השאלה לא הייתה רק אם AI יכול לכתוב קוד. השאלה הייתה איך ארגון פיתוח ממשיך למסור תוכנה בבטחה כשהביצוע מואץ, ואיך שינוי עובר מאדם נלהב לצוותים.",
      },
      {
        title: "האתגר ההנדסי",
        body: "אם המימוש מאיץ והתכנון, הבדיקות, הביקורת והאינטגרציה נשארים ידניים, צוואר הבקבוק זז. צריך מערכת שמנהלת מצב, ראיות ומעברים, לא רק Agent שכותב קוד.",
      },
      {
        title: "ההנחות הראשונות",
        body: "בהתחלה חשבתי בעיקר על Agents: מי מגלה, מי מתכנן, מי כותב, מי מבקר. בהמשך השאלות החשובות היו אחרות: מה מצב התהליך, מה הוכח, מה חייב להיות נכון לפני שממשיכים, ואיפה תשומת לב אנושית באמת נדרשת.",
      },
      {
        title: "הפתרון",
        body: "תהליך מכוונה להקשר, לתכנון, לאישור אנושי, ואז לאזור ביצוע: בנייה, אימות, תיקון, אינטגרציה וביקורת, עד אישור אנושי של ה-PR. העיקרון: Agents חושבים ומבצעים. סקריפטים קובעים עובדות. שערי מעבר שולטים בהתקדמות.",
      },
      {
        title: "אורקסטרציה של Agents",
        body: "ה-Workflow שולט ב-Agent, לא להפך. שלבים מייצרים ראיות. שערי מעבר קובעים אם מותר להתקדם. כישלון יכול להוביל לתיקון, לתכנון מחדש, לשאלה לאדם או לעצירה.",
      },
      {
        title: "נקודות החלטה אנושיות",
        body: "שתי נקודות נשארו מהותיות: אישור התכנון לפני ביצוע יקר או מסוכן, ואישור ה-PR לפני שהשינוי נכנס לקוד. בין לבין המטרה היא לנתק את האדם מביצוע רציף, לא להעלים אותו.",
      },
      {
        title: "מפרט ותכנון",
        body: "הכול מתחיל בצורך עסקי, לא בפרומפט. קודם מגדירים מה בונים ומה נחשב הצלחה. אם הסיפור חסר, התשובה הנכונה יכולה להיות לעצור ולשאול אדם, לא לתת ל-Agent להשלים דרישות.",
      },
      {
        title: "מימוש אוטומטי",
        body: "אחרי אישור התכנון, Agents מבצעים משימות מוגדרות. עבודה מקבילית אפשרית רק כשהמשימות באמת בלתי תלויות, עם בידוד סביבות. פרומפט שמבקש לא לחרוג מתיקייה אינו תחליף לגבול שנאכף.",
      },
      {
        title: "אימות ובדיקות",
        body: "שאלה שיש לה תשובה אובייקטיבית נבדקת בסקריפט, בבנייה או בבדיקה. שיקול דעת נשאר למקומות שבהם צריך פרשנות. Agent שמדווח שהבדיקות עברו אינו תחליף לאימות עצמאי.",
      },
      {
        title: "ביקורת קוד",
        body: "הפלט הרצוי אינו רק קוד, אלא ראיות שמאפשרות לאדם לבקר: מה אושר, מה רץ, מה נכשל, מה תוקן, ומה רמת הסיכון. הביקורת האנושית נשארת על ה-PR.",
      },
      {
        title: "לולאות משוב",
        body: "הארכיטקטורה השתנתה אחרי שימוש אמיתי: מודעות לתחומים, ידע של צוותים, זרימות לבאגים, ועומק אימות שתלוי בסיכון ובמצב העבודה. משוב הוא חלק מהארכיטקטורה.",
      },
      {
        title: "מדידה",
        body: "המדדים הרלוונטיים הם תוצאות מסירה: זמן מחזור, מאמץ אנושי, איכות, עלות ואמינות. האתר אינו מפרסם מספרי ביצוע פנימיים. יותר קוד אינו מדד הצלחה.",
      },
      {
        title: "אתגרי אימוץ ארגוני",
        body: "כשהטכנולוגיה עבדה, עלו שאלות אחרות: איך צוותים משנים הרגלים, על אילו החלטות אפשר לסמוך, איך משתנה תפקיד המפתח, ואיך יודעים שהארגון השתפר. בניית המערכת בתוך הארגון אינה הוכחה שהארגון כולו אימץ אותה.",
      },
      {
        title: "לקחים",
        body: "AI אינו מבטל את ה-SDLC. הוא מחייב לתכנן אותו מחדש. יותר אוטונומיה דורשת גבולות חזקים יותר. Agent לא מחליט לבד שהעבודה הסתיימה. הבנייה לימדה על Agents. ההטמעה לימדה יותר על ארגונים.",
      },
    ],
    observed: [
      "נבנה תהליך מקצה לקצה מדרישה ועד PR, עם שערי אישור אנושיים.",
      "התברר שה-Agent לא צריך לשלוט ב-Workflow.",
      "התברר שאימות דטרמיניסטי עדיף על הצהרת Agent.",
    ],
    hypotheses: [
      "תהליך מבוקר יכול להפחית את הצורך בפיקוח רציף, אם הראיות מספיקות.",
      "עומק אימות צריך להשתנות לפי סיכון ומצב עבודה.",
    ],
    notClaimed: [
      "אין כאן טענה לאימוץ ארגוני מלא.",
      "אין כאן מדדי שיפור באחוזים.",
      "אין כאן פרטי ארכיטקטורה פנימיים או מידע חסוי.",
    ],
  } satisfies CaseCopy,
  en: {
    metaTitle: "Case Study: Building an Agentic SDLC in an R&D Organization",
    metaDescription:
      "How a development process was built in which Agents do the work and people approve the plan and the pull request. No unpublished metrics and no claim of organization-wide adoption.",
    h1: "Building an Agentic SDLC: from an engineering challenge to an organizational one",
    answer:
      "In an R&D organization of about 300 developers, I built a process in which Agents receive a requirement, plan, write code, test and fix. A person sets the goal, approves the plan and approves the pull request. Building the system inside the organization is not the same as adoption by the whole organization.",
    sections: [
      {
        title: "The organizational challenge",
        body: "The question was not only whether AI can write code. The question was how an R&D organization keeps delivering software safely when execution speeds up, and how a change travels from one enthusiastic person to teams.",
      },
      {
        title: "The engineering challenge",
        body: "If implementation speeds up while planning, testing, review and integration stay manual, the bottleneck moves. The need is a system that manages state, evidence and transitions, not only an Agent that writes code.",
      },
      {
        title: "The initial assumptions",
        body: "At first I thought mainly about Agents: who discovers, who plans, who writes, who reviews. Later the important questions were different: what state the process is in, what has been proven, what must be true before continuing, and where human attention is actually required.",
      },
      {
        title: "The proposed solution",
        body: "A process from intent to context, to a plan, to human approval, then into an execution zone: build, validate, fix, integrate and review, until a person approves the PR. The principle: Agents reason and execute. Scripts establish facts. Gates control progression.",
      },
      {
        title: "Agent orchestration",
        body: "The Workflow controls the Agent, not the other way around. Stages produce evidence. Gates decide whether the process may continue. Failure can lead to repair, re-planning, a question to a person, or a stop.",
      },
      {
        title: "Human-in-the-loop decision points",
        body: "Two points stayed fundamental: plan approval before expensive or risky execution, and PR approval before the change enters the codebase. Between those points the goal is to decouple the person from continuous execution, not to remove the person.",
      },
      {
        title: "Specification and planning",
        body: "It all starts with a business need, not a prompt. First define what is being built and what success looks like. If the story is incomplete, the right action may be to stop and ask a person, not to let an Agent fill in the requirements.",
      },
      {
        title: "Automated implementation",
        body: "After the plan is approved, Agents carry out defined tasks. Parallel work is possible only when tasks are truly independent, with isolated workspaces. A prompt asking an Agent not to leave a directory is not a substitute for an enforced boundary.",
      },
      {
        title: "Validation and testing",
        body: "A question with an objective answer is checked by a script, a build or a test. Judgment stays where interpretation is required. An Agent reporting that tests passed is not a substitute for independent verification.",
      },
      {
        title: "Code review",
        body: "The desired output is not only code, but evidence a person can review: what was approved, what ran, what failed, what was fixed, and the risk level. Human review stays on the PR.",
      },
      {
        title: "Feedback loops",
        body: "The architecture changed after real use: domain awareness, team knowledge, bug workflows, and verification depth that depends on risk and execution mode. Feedback is part of the architecture.",
      },
      {
        title: "Measurement",
        body: "The relevant measures are delivery outcomes: cycle time, human effort, quality, cost and reliability. This site does not publish internal performance numbers. More code is not a success metric.",
      },
      {
        title: "Organizational adoption challenges",
        body: "Once the technology worked, other questions appeared: how teams change habits, which decisions can be trusted, how the developer's role changes, and how you know the organization improved. Building the system inside the organization is not proof that the whole organization adopted it.",
      },
      {
        title: "Lessons learned",
        body: "AI does not eliminate the SDLC. It makes redesigning the SDLC necessary. More autonomy requires stronger boundaries. An Agent should not decide on its own that the work is done. Building taught me about Agents. Rolling it out taught me more about organizations.",
      },
    ],
    observed: [
      "An end-to-end process was built from a requirement to a PR, with human approval gates.",
      "It became clear that the Agent should not control the Workflow.",
      "It became clear that deterministic verification is stronger than an Agent's claim.",
    ],
    hypotheses: [
      "A controlled process can reduce the need for continuous supervision, if the evidence is sufficient.",
      "Verification depth should change with risk and execution mode.",
    ],
    notClaimed: [
      "This page does not claim organization-wide adoption.",
      "This page does not publish percentage improvement metrics.",
      "This page does not publish confidential architecture details.",
    ],
  } satisfies CaseCopy,
};

export function caseCopy(locale: Locale) {
  return locale === "he" ? caseStudy.he : caseStudy.en;
}
