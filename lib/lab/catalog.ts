import type { Locale } from "@/lib/i18n";

export const featuredSlug = "nobody-needed";

export type Step = { label: string; detail: string };

export type Offering = {
  slug: string;
  detail: boolean;
  kind: string;
  duration: string;
  lines: string[];
  promise: string;
  pull: string;
  audience: string;
  home: string;
  takeaways: string[];
  structure: Step[];
};

export type TraceStep = { id: string; title: string; evidence: string };

export type LabCopy = {
  locale: Locale;
  name: string;
  book: string;
  bookTalk: string;
  otherLocale: Locale;
  otherLanguage: string;
  catalogHeading: string;
  close: string;
  back: string;
  portraitAlt: string;
  outdoorAlt: string;
  stageAlt: string;
  onStage: string;
  aboutTitle: string;
  about: string[];
  forHeading: string;
  homeHeading: string;
  structureHeading: string;
  metaTitle: Record<"a" | "b" | "c", string>;
  metaDescription: string;
  detailTitle: string;
  surname: string;
  roleLine: string;
  fullPage: string;
  openLabel: string;
  closeLabel: string;
  deckA: string;
  evidenceClaim: string;
  evidenceStop: string;
  evidenceApprove: string;
  evidenceStopped: string;
  evidenceApproved: string;
  evidenceItems: Step[];
  traceHeadline: string[];
  traceDeck: string;
  trace: {
    subject: string;
    run: string;
    running: string;
    approve: string;
    again: string;
    waiting: string;
    ready: string;
    needsApproval: string;
    approved: string;
    opened: string;
    captionIdle: string;
    captionGate: string;
    captionDone: string;
    intro: string;
    hint: string;
    steps: TraceStep[];
  };
  offerings: Offering[];
};

const heOfferings: Offering[] = [
  {
    slug: featuredSlug,
    detail: true,
    kind: "הרצאה",
    duration: "כ־50 דקות, ועוד שאלות",
    lines: ["בניתי מוצר AI", "שאף אחד לא היה צריך"],
    promise: "חמש טעויות שעשיתי כשבניתי כלים, ואיך עברתי לעבודה של אורקסטרייטור אנושי.",
    pull: "בניתי מוצר מצוין. הוא לא שיפר כלום.",
    audience: "אנשי פיתוח ומוצר, ומנהלים שמחליטים איפה מתחילים.",
    home: "רשימת טעויות שאפשר לדלג עליהן, וסדר עבודה שמתחיל ממדד ולא מכלי.",
    takeaways: [
      "בניתי את מה שחשבתי שחסר, לא את מה שכאב לצוותים.",
      "אלוף בלי מנהל לא מחזיק כשמגיע שבוע לחוץ.",
      "כלי שיושב ליד העבודה לא משנה אותה.",
      "ההצלחה של הכלי אינה ההצלחה של הצוות.",
      "מדד שאי אפשר להסביר במשפט אחד אינו מדד.",
    ],
    structure: [
      { label: "פתיחה", detail: "המוצר עבד. הצוותים לא זזו." },
      { label: "חמש הטעויות", detail: "בנייה מהראש, אימוץ בלי מנהל, כלי לצד העבודה, מדידת הכלי, ומדד עמום." },
      { label: "המפנה", detail: "הטכנולוגיה הייתה החלק הקל. החלק האנושי היה העבודה." },
      { label: "היום", detail: "מדד, שיחה עם הצוות, בנייה קטנה משותפת, ויישור עם ההנהלה." },
    ],
  },
  {
    slug: "engineer-the-workflow",
    detail: false,
    kind: "הרצאה",
    duration: "כ־45 דקות, ועוד שאלות",
    lines: ["תהנדסו את ה-Workflow,", "לא רק את הפרומפט"],
    promise: "Workflow הוא מערכת שפותרת בעיה חוזרת, כל פעם באותה דרך. עצם השימוש בבינה מלאכותית כבר אינו יתרון.",
    pull: "היתרון הוא לא עוד סוכן. היתרון הוא אותה תוצאה, שוב.",
    audience: "אנשי פיתוח ומוצר שכבר עובדים עם סוכנים ורוצים שזה יחזור על עצמו.",
    home: "תבנית להגדרת עבודה, והבחנה בין הצהרה שהסתיים לבין ראיה.",
    takeaways: [
      "שימוש בבינה מלאכותית כבר אינו יתרון בפני עצמו.",
      "Workflow כותב מראש את השלבים, את ההחלטות ואת התוצרים.",
      "מתחילים במשימה חוזרת אחת. מבנה נוסף רק כשיש בעיה קונקרטית.",
      "יותר סוכנים לא אומר תוצאה טובה יותר, מהירה יותר, או זולה יותר.",
    ],
    structure: [
      { label: "הפער", detail: "כתיבה מהירה יותר אינה אספקה אמינה יותר." },
      { label: "הגדרה", detail: "שלבים, החלטות אם להמשיך או לעצור, ותוצרים שאפשר לבדוק." },
      { label: "התבנית", detail: "מטרה, הקשר, היקף, מגבלות, קבלה, וראיה." },
      { label: "עצירה", detail: "איפה הסוכן חייב להעביר לאדם, לפני שנכתב קוד." },
    ],
  },
  {
    slug: "human-orchestrator",
    detail: false,
    kind: "הרצאה",
    duration: "כ־45 דקות, ועוד שאלות",
    lines: ["The Human Orchestrator"],
    promise: "ממפקח שבודק כל פעולה לאורקסטרייטור אנושי: מי שמגדיר את התנאים ודורש ראיה.",
    pull: "מפקח בודק כל שורה. אורקסטרייטור אנושי כותב את הכללים לפני שהעבודה מתחילה.",
    audience: "מנהלי צוותים ומובילים טכניים.",
    home: "שלושה תפקידים שאפשר להתחיל בהם השבוע: להגדיר, לתכנן, לאמת.",
    takeaways: [
      "אישור של כל שורה נהיה צוואר בקבוק, או אישור בלי קריאה.",
      "אורקסטרייטור אנושי אחראי על התוצאה. מפקח אחראי על הכלי.",
      "שלושה פעלים: להגדיר את העבודה, לתכנן את הביצוע, לאמת את התוצאה.",
      "אורקסטרציה כוללת גם אנשים ומנהלים, לא רק Agents.",
    ],
    structure: [
      { label: "הבעיה", detail: "אדם בתוך הלולאה, אם פירושו לאשר כל צעד, לא מחזיק." },
      { label: "ההבדל", detail: "תגובה מול תכנון. אמון במילה סיימתי מול דרישת ראיה." },
      { label: "התפקידים", detail: "הגדרה, תכנון הביצוע, ואימות." },
      { label: "תרגיל", detail: "הסוכן אומר שסיים. שואלים איזו ראיה חסרה." },
    ],
  },
  {
    slug: "build-a-real-agent",
    detail: false,
    kind: "סדנה",
    duration: "ארבע שעות, עד 16 משתתפים",
    lines: ["בונים סוכן אמיתי"],
    promise: "סוכן, בהתחלה, הוא שירות עם לולאה. זיכרון ומערכות גדולות מגיעים אחר כך, אם בכלל.",
    pull: "מזל טוב. הקריאה הראשונה היא כבר רוב מה שאנשים חושבים שהוא סוכן.",
    audience: "מפתחים ומובילים טכניים שמגיעים עם מחשב נייד.",
    home: "סוכן שעובד אצלם, הגדרת עבודה למשימה אמיתית מהצוות, וצ'קליסט ראיה.",
    takeaways: [
      "שירות, חיבור למודל, שניים או שלושה כלים, ולולאה עם תנאי עצירה.",
      "הגדרת עבודה כתובה לפני שמוסיפים יכולות.",
      "סיימתי היא הצהרה. ראיה היא בדיקה, הפרש, ופלט אמיתי.",
      "רשימה קצרה של מה לא בונים ביום הראשון.",
    ],
    structure: [
      { label: "פתיחה", detail: "מה סוכן באמת, בלי שכבות מיותרות." },
      { label: "קריאה ראשונה", detail: "שירות קטן שמחזיר תשובה על מטרה והקשר." },
      { label: "כלים", detail: "לולאה, ותנאי עצירה: צעדים, זמן, וכשל חוזר." },
      { label: "שער", detail: "הגדרת עבודה, ובדיקה שהשינוי נשאר בתוך ההיקף." },
      { label: "ראיה", detail: "הסוכן מחזיר ראיה, לא משפט סיום." },
    ],
  },
  {
    slug: "team-enablement",
    detail: false,
    kind: "תוכנית",
    duration: "ארבעה שבועות, או שמונה",
    lines: ["הטמעה לצוות,", "ארבעה שבועות או שמונה"],
    promise: "צוות אחד עובר משימוש נקודתי לתהליך שעובד על המשימות שלו, עם מדד שסוכם מראש.",
    pull: "עדיף תהליך קטן שרץ כל שבוע על פני מצגת של פלטפורמה.",
    audience: "צוות פיתוח, ומנהל שמוכן להחזיק את השינוי.",
    home: "Workflow עובד בתוך המאגר של הצוות, מדדי ייחוס, ו-PR אמיתי.",
    takeaways: [
      "אבחון ומדדי ייחוס לפני שורת קוד.",
      "ה-Spec וה-Plan חיים בתוך המאגר.",
      "אישור אנושי לפני שה-Agents מתחילים לממש.",
      "בגרסה הארוכה: מדידה מול נקודת הייחוס, ומפת דרכים להרחבה.",
    ],
    structure: [
      { label: "שבוע הפתיחה", detail: "אבחון התהליך הקיים ובחירת מדד." },
      { label: "Spec ו-Plan", detail: "תבניות, והמשימה הראשונה שנכתבת כהגדרת עבודה." },
      { label: "Human Approval", detail: "אדם קורא את ה-Plan ומאשר לפני שנכתב קוד." },
      { label: "שבוע רביעי", detail: "מימוש, בדיקות, Code Review, ו-PR על משימה אמיתית." },
      { label: "שמונה שבועות", detail: "חיבור לכלי הארגון, מדידה, הרחבה, והצגה להנהלה." },
    ],
  },
];

const enOfferings: Offering[] = [
  {
    slug: featuredSlug,
    detail: true,
    kind: "Talk",
    duration: "About 50 minutes, plus questions",
    lines: ["I built an AI product", "nobody needed"],
    promise: "Five mistakes on the way from building tools to orchestrating the work, and what I do instead.",
    pull: "I built an excellent product. It improved nothing.",
    audience: "Engineering and product people, and the managers who decide where to start.",
    home: "A list of mistakes you can skip, and a sequence that starts from a measure, not a tool.",
    takeaways: [
      "I built what I thought was missing, not what hurt the teams.",
      "A champion without a manager disappears in a hard week.",
      "A tool that sits beside the work does not change it.",
      "The tool's success is not the team's success.",
      "A measure you cannot explain in one sentence is not a measure.",
    ],
    structure: [
      { label: "Opening", detail: "The product worked. The teams did not move." },
      { label: "Five mistakes", detail: "Building from my own head, adoption without a manager, a tool beside the work, measuring the tool, and a fuzzy measure." },
      { label: "The turn", detail: "The technology was the easy part. The human part was the job." },
      { label: "Today", detail: "A measure, time with the team, a small thing built together, and alignment with leadership." },
    ],
  },
  {
    slug: "engineer-the-workflow",
    detail: false,
    kind: "Talk",
    duration: "About 45 minutes, plus questions",
    lines: ["Engineer the workflow,", "not just the prompt"],
    promise: "A workflow is a working system that solves a recurring problem the same way every time. Simply using AI is no longer an advantage.",
    pull: "The advantage is not another agent. The advantage is the same result, again.",
    audience: "Engineering and product people who already work with agents and want the result to repeat.",
    home: "A work-definition template, and the difference between a claim of done and evidence.",
    takeaways: [
      "Using AI is no longer an advantage by itself.",
      "A workflow writes the steps, the decisions, and the outputs in advance.",
      "Start with one recurring task. Add structure only for a concrete problem.",
      "More agents does not mean a better, faster, or cheaper result.",
    ],
    structure: [
      { label: "The gap", detail: "Faster writing is not more reliable delivery." },
      { label: "The definition", detail: "Steps, decisions to continue or stop, and outputs you can check." },
      { label: "The template", detail: "Goal, context, scope, constraints, acceptance, and evidence." },
      { label: "The stop", detail: "Where an agent must hand the work to a person, before code is written." },
    ],
  },
  {
    slug: "human-orchestrator",
    detail: false,
    kind: "Talk",
    duration: "About 45 minutes, plus questions",
    lines: ["The Human Orchestrator"],
    promise: "From a supervisor who checks every action to an orchestrator who sets the conditions and demands evidence.",
    pull: "A supervisor checks every line. An orchestrator writes the rules before the work starts.",
    audience: "Engineering managers and tech leads.",
    home: "Three roles you can start this week: define, design, verify.",
    takeaways: [
      "Approving every line becomes a bottleneck, or approval without reading.",
      "An orchestrator owns the outcome. A supervisor owns the tool.",
      "Three verbs: define the work, design the execution, verify the outcome.",
      "Orchestration includes people and managers, not only agents.",
    ],
    structure: [
      { label: "The problem", detail: "A human in the loop, if it means approving every step, does not hold." },
      { label: "The difference", detail: "Reacting versus planning. Trusting the word done versus requiring evidence." },
      { label: "The roles", detail: "Definition, the design of execution, and verification." },
      { label: "Exercise", detail: "The agent says it is done. Ask which evidence is missing." },
    ],
  },
  {
    slug: "build-a-real-agent",
    detail: false,
    kind: "Workshop",
    duration: "Four hours, up to 16 people",
    lines: ["Build a real agent"],
    promise: "At the start, an agent is a service with a loop. Memory and large systems come later, if they come at all.",
    pull: "The first working call is already most of what people think an agent is.",
    audience: "Developers and technical leads who bring a laptop.",
    home: "An agent that runs for them, a work definition for a real team task, and an evidence checklist.",
    takeaways: [
      "A service, a call to a model, two or three tools, and a loop with a stop condition.",
      "A written work definition before any extra capability.",
      "Done is a claim. Evidence is a test, a diff, and real output.",
      "A short list of what not to build on the first day.",
    ],
    structure: [
      { label: "Opening", detail: "What an agent actually is, without the extra layers." },
      { label: "First call", detail: "A small service that answers from a goal and context." },
      { label: "Tools", detail: "A loop, and stop conditions: steps, time, and a repeated failure." },
      { label: "A gate", detail: "A work definition, and a check that the change stays inside the scope." },
      { label: "Evidence", detail: "The agent returns evidence, not a closing sentence." },
    ],
  },
  {
    slug: "team-enablement",
    detail: false,
    kind: "Program",
    duration: "Four weeks, or eight",
    lines: ["Team enablement,", "four weeks or eight"],
    promise: "One team moves from occasional use to a process that runs on its own tasks, against a measure agreed up front.",
    pull: "A small process that runs every week beats a platform shown on a slide.",
    audience: "One engineering team, and a manager willing to hold the change.",
    home: "A working workflow inside the team's repository, a baseline, and a real PR.",
    takeaways: [
      "A diagnosis and a baseline before a line of code.",
      "The spec and the plan live in the repository.",
      "A human gate before agents implement.",
      "In the longer form: measurement against the baseline, and a path to widen it.",
    ],
    structure: [
      { label: "Opening week", detail: "Diagnose the current process and choose a measure." },
      { label: "Spec and plan", detail: "Templates, and the first task written as a work definition." },
      { label: "The gate", detail: "A person approves the plan before implementation." },
      { label: "Week four", detail: "Implementation, tests, review, and a merge request on a real task." },
      { label: "Eight weeks", detail: "Connect the organization's tools, measure, widen, and present to leadership." },
    ],
  },
];

const he: LabCopy = {
  locale: "he",
  name: "אלעד זוארץ",
  book: "לקבוע שיחה",
  bookTalk: "לקבוע שיחה",
  otherLocale: "en",
  otherLanguage: "English",
  catalogHeading: "מה אפשר להזמין",
  close: "בינה מלאכותית לא משנה ארגונים. אורקסטרציה אנושית כן.",
  back: "כל מה שאפשר להזמין",
  portraitAlt: "אלעד זוארץ, דיוקן על רקע קיר בהיר",
  outdoorAlt: "אלעד זוארץ בחוץ, יושב ומחייך",
  stageAlt: "אלעד זוארץ מרצה ומראה בידיים",
  onStage: "על הבמה",
  aboutTitle: "אני אלעד זוארץ.",
  about: [
    "אני מוביל הנדסת סוכנים בארגון פיתוח של כ־300 מפתחים. בניתי מסלול שמלווה משימה מ-Spec ו-Plan, דרך אישור אנושי, למימוש, לבדיקות ול-Code Review, ועד PR. המאגר הוא מקור האמת.",
    "לפני כן ניהלתי קבוצה של כ־12 אנשים והקמתי גילדה פנימית. היום אני מלמד ארגונים אורקסטרציה: אנשים, תהליכים ו-Agents, סביב תוצאה אחת שאפשר למדוד.",
  ],
  forHeading: "למי זה",
  homeHeading: "מה לוקחים הביתה",
  structureHeading: "המהלך",
  metaTitle: {
    a: "בניתי מוצר AI שאף אחד לא היה צריך · אלעד זוארץ",
    b: "אלעד זוארץ",
    c: "התוכנית לא רצה בלי אישור אנושי · אלעד זוארץ",
  },
  metaDescription: "הרצאות, סדנה של ארבע שעות, ותוכנית הטמעה לצוות. אלעד זוארץ על התפקיד האנושי בעבודת סוכנים.",
  detailTitle: "בניתי מוצר AI שאף אחד לא היה צריך · אלעד זוארץ",
  surname: "זוארץ",
  roleLine: "אורקסטרייטור אנושי: אנשים, תהליכים ו-Agents, לתוצאה שאפשר למדוד.",
  fullPage: "לפרטים",
  openLabel: "פתיחת הפרטים",
  closeLabel: "סגירת הפרטים",
  deckA:
    "אני אלעד זוארץ. בארגון פיתוח של כ-300 מפתחים בניתי תהליך פיתוח מבוסס AI מקצה לקצה. גיליתי שהאתגר הגדול אינו הטכנולוגיה, אלא השינוי הארגוני הנדרש כדי להפוך אותה לחלק משגרת העבודה.\n\nמתוך הניסיון הזה בניתי סדרת הרצאות, סדנה מעשית ותוכנית הטמעה שמטרתן להפוך את הפוטנציאל של AI לערך ארגוני אמיתי.",
  evidenceClaim: "הוספתי בדיקת כפילות. כל הבדיקות עברו. הבעיה נפתרה.",
  evidenceStop: "הייתי עוצר",
  evidenceApprove: "הייתי מאשר",
  evidenceStopped: "נכון לעצור. המילה סיימתי אינה ראיה.",
  evidenceApproved: "גם אני אישרתי משפט כזה. אחר כך מדדתי את הכלי, לא את הצוות.",
  evidenceItems: [
    { label: "שחזור", detail: "בדיקה שנכשלת לפני התיקון ועוברת אחריו." },
    { label: "מרוץ", detail: "שתי בקשות שמגיעות יחד, לא רק מקרה יחיד." },
    { label: "מקור", detail: "פלט בדיקות אמיתי, וההפרש בקוד." },
    { label: "דרך חזרה", detail: "מה עושים אם זה נשבר אחרי שהעלינו." },
  ],
  traceHeadline: ["התוכנית לא רצה", "בלי אישור אנושי."],
  traceDeck: "Workflow אחד, מ-Spec עד PR. אדם מאשר את ה-Plan לפני שנכתב קוד.",
  trace: {
    subject: "",
    run: "הריצו את התהליך",
    running: "רץ",
    approve: "אשרו את ה-Plan",
    again: "מההתחלה",
    waiting: "",
    ready: "",
    needsApproval: "",
    approved: "",
    opened: "",
    intro: "ככה עובד תהליך פיתוח עם Agents. לחצו כדי לראות.",
    hint: "זה הצעד האנושי. בלי אישור, ה-Agents לא מתחילים.",
    captionIdle: "אלעד זוארץ",
    captionGate: "אלעד זוארץ",
    captionDone: "אלעד זוארץ",
    steps: [
      { id: "spec", title: "Spec", evidence: "מה בונים, ומה נחשב להצלחה." },
      { id: "plan", title: "Plan", evidence: "איך מבצעים, ואיפה עוצרים לפני קוד." },
      { id: "gate", title: "Human Approval", evidence: "אדם קורא את ה-Plan ומאשר לפני שנכתב קוד." },
      { id: "agents", title: "Agents", evidence: "מימוש, בדיקות, ו-Code Review." },
      { id: "pr", title: "PR", evidence: "נפתח רק אחרי שיש ראיה." },
    ],
  },
  offerings: heOfferings,
};

const en: LabCopy = {
  locale: "en",
  name: "Elad Zoarets",
  book: "Book a conversation",
  bookTalk: "Book a conversation",
  otherLocale: "he",
  otherLanguage: "עברית",
  catalogHeading: "What you can book",
  close: "AI does not change organizations. People who orchestrate it do.",
  back: "Everything you can book",
  portraitAlt: "Elad Zoarets, portrait against a light wall",
  outdoorAlt: "Elad Zoarets outdoors, seated and smiling",
  stageAlt: "Elad Zoarets speaking, hands mid-gesture",
  onStage: "On stage",
  aboutTitle: "I'm Elad Zoarets.",
  about: [
    "I lead agentic engineering in an R&D organization of about 300 developers. I built a path that takes a task through a spec and a plan, a human approval, implementation, tests and review, and a merge request. The repository is the source of truth.",
    "Before that I led a group of about 12 and started an internal guild. I now teach organizations to orchestrate people, processes, and agents around one result they can measure.",
  ],
  forHeading: "Who it's for",
  homeHeading: "What you take home",
  structureHeading: "The shape",
  metaTitle: {
    a: "I built an AI product nobody needed · Elad Zoarets",
    b: "Elad Zoarets",
    c: "The plan does not run without a human approval · Elad Zoarets",
  },
  metaDescription: "Talks, a four-hour workshop, and a team enablement program. Elad Zoarets on the human role in agent work.",
  detailTitle: "I built an AI product nobody needed · Elad Zoarets",
  surname: "Zoarets",
  roleLine: "Orchestrating people, processes, and agents toward a result you can measure.",
  fullPage: "Details",
  openLabel: "Show details",
  closeLabel: "Hide details",
  deckA:
    "I'm Elad Zoarets. In an R&D organization of about 300 developers, I built an end-to-end AI-based development process. I found that the biggest challenge isn't the technology, but the organizational change needed to make it part of everyday work.\n\nFrom that experience I built a series of talks, a hands-on workshop, and an adoption program designed to turn AI's potential into real organizational value.",
  evidenceClaim: "I added a duplicate check. All tests passed. The problem is solved.",
  evidenceStop: "I would stop",
  evidenceApprove: "I would approve",
  evidenceStopped: "Right to stop. The word done is not evidence.",
  evidenceApproved: "I approved a sentence like this once. Then I measured the tool, not the team.",
  evidenceItems: [
    { label: "Reproduction", detail: "A test that fails before the fix and passes after it." },
    { label: "A race", detail: "Two requests arriving together, not only a single case." },
    { label: "Provenance", detail: "Real test output, and the diff." },
    { label: "A way back", detail: "What you do if it breaks after release." },
  ],
  traceHeadline: ["The plan does not run", "without a human approval."],
  traceDeck: "One path, from a spec to a merge request. The person is the gate.",
  trace: {
    subject: "",
    run: "Run the workflow",
    running: "Running",
    approve: "Approve the plan",
    again: "Replay",
    waiting: "",
    ready: "",
    needsApproval: "",
    approved: "",
    opened: "",
    intro: "This is how a development workflow runs with agents. Press to watch.",
    hint: "This is the human step. Agents do not start without it.",
    captionIdle: "Elad Zoarets",
    captionGate: "Elad Zoarets",
    captionDone: "Elad Zoarets",
    steps: [
      { id: "spec", title: "Spec", evidence: "What you are building, and what counts as success." },
      { id: "plan", title: "Plan", evidence: "How the work proceeds, and where it stops before code." },
      { id: "gate", title: "Human Approval", evidence: "A person reads the plan and approves it before any code is written." },
      { id: "agents", title: "Agents", evidence: "Implementation, tests, and code review." },
      { id: "pr", title: "PR", evidence: "It opens only once there is evidence." },
    ],
  },
  offerings: enOfferings,
};

export function getLab(locale: Locale): LabCopy {
  return locale === "he" ? he : en;
}

export function offeringBySlug(locale: Locale, slug: string): Offering | undefined {
  return getLab(locale).offerings.find((item) => item.slug === slug && item.detail);
}
