import type { Locale } from "@/lib/i18n";
import type { StepKey } from "@/lib/pipeline";

export type OfferSlug = "talks" | "workshops" | "programs";

export type OfferFaq = {
  q: string;
  a: string;
  availability?: boolean;
};

export type Offer = {
  slug: OfferSlug;
  title: string;
  description: string;
  meta: string;
  summary: string;
  emphasize: StepKey[];
  emailSubjectKey: OfferSlug;
  whoTitle: string;
  who: string[];
  takeTitle: string;
  takeaways: string[];
  agendaTitle: string;
  agenda: { label: string; body: string }[];
  prereqTitle: string;
  prereqs: string[];
  variationTitle: string;
  variations: { label: string; body: string }[];
  deliverTitle: string;
  deliverables: string[];
  faqTitle: string;
  faqs: OfferFaq[];
  ctaTitle: string;
  book: string;
};

const offers: Record<Locale, Record<OfferSlug, Offer>> = {
  he: {
    talks: {
      slug: "talks",
      title: "הרצאות וקיינוטים",
      description:
        "הרצאות של 60–90 דקות על Agentic Engineering: הסיפור, הגדרת העבודה, וה-Human Orchestrator. בלי מחיר באתר.",
      meta: "60–90 דקות",
      summary:
        "שלוש הרצאות. כל אחת עובדת כהרצאה או כסדנה. הן מתאימות להנהלה, למפתחים, לכנס, או אצלכם בארגון.",
      emphasize: ["ticket", "spec", "plan", "gate"],
      emailSubjectKey: "talks",
      whoTitle: "למי זה",
      who: [
        "מנהלי הנדסה ומוצר, ראשי צוותים, הנהלה.",
        "מפתחים, ראשי צוותים, מנהלי מוצר.",
        "כל מי שמנהל אנשים שעובדים עם סוכנים.",
      ],
      takeTitle: "מה לוקחים",
      takeaways: [
        "מוצר AI יכול לעבוד ועדיין לא לשפר את מהירות הצוות, וחמש טעויות שגרמו לזה.",
        "מפרומפט להגדרת עבודה: Goal, Context, Scope, Constraints, Acceptance, Validation.",
        "שלושת התפקידים: Define the work, Design the execution, Verify the outcome.",
        "התרגיל: הסוכן אומר Done. איזו ראיה צריך כדי להאמין לו?",
      ],
      agendaTitle: "מבנה",
      agenda: [
        {
          label: "הסיפור",
          body: "בניתי מוצר AI מצוין, והוא לא שיפר כלום. חמש הטעויות, נקודת המפנה, ואיך זה נעשה היום.",
        },
        {
          label: "ה-workflow",
          body: "Engineer the workflow, not just the prompt. לולאת Observe, Reason, Act, Verify, ולמה מתחילים בקטן.",
        },
        {
          label: "האורקסטרייטור",
          body: "The Human Orchestrator. ממפקח לאורקסטרייטור אנושי, ושער האישור האנושי בקו הייצור.",
        },
      ],
      prereqTitle: "דרישות מקדימות",
      prereqs: ["אין דרישות מקדימות מעבר לקהל ולחלל. אפשר להזמין הרצאה אחת, או לשלב יותר מאחת."],
      variationTitle: "וריאציות",
      variations: [
        { label: "הנהלה", body: "הדגש על מחויבות, מדדים, וההחלטה איפה ה-AI יושב בתוך הפיתוח." },
        { label: "מפתחים", body: "הדגש על הגדרת עבודה, ראיות, והלולאה." },
        { label: "כנס", body: "קיינוט של 60–90 דקות מתוך אחת ההרצאות, או שילוב קצר." },
        { label: "אצלכם", body: "אותו תוכן, מול הקהל של הארגון." },
      ],
      deliverTitle: "תוצרים",
      deliverables: [
        "שפה משותפת: איפה הכלי יושב היום, ומה התפקיד של האדם בקו.",
        "אין בדף הזה מדד שיפור. אם יופיע מספר, הוא יבוא רק ממקור שאפשר לאמת.",
      ],
      faqTitle: "שאלות נפוצות",
      faqs: [
        { q: "אפשר להזמין רק הרצאה אחת?", a: "כן. כל הרצאה עומדת בפני עצמה, ואפשר גם לשלב." },
        { q: "בעברית או באנגלית?", a: "שתיהן." },
        { q: "יש מחיר באתר?", a: "לא. ההצעה נבנית אחרי שיחת היכרות." },
        {
          q: "איך מזמינים?",
          a: "במייל, עם נושא שמתאר הרצאה, או בטופס שיחת ההיכרות בעמוד הבית.",
        },
        {
          q: "האם זו הרצאה על כלי מסוים?",
          a: "לא. על תהליך, שער אישור אנושי, וראיות. לא על עוד מוצר AI.",
        },
        { q: "מה עם הזמינות?", a: "", availability: true },
      ],
      ctaTitle: "מתאים לקהל שלכם?",
      book: "לקביעת שיחת היכרות",
    },
    workshops: {
      slug: "workshops",
      title: "סדנת Agentic SDLC",
      description:
        "סדנה מעשית, חצי יום או יום מלא, עד 20 משתתפים. בונים סוכן מהבסיס ועוצרים בשער אישור אנושי.",
      meta: "חצי יום או יום מלא · עד 20 משתתפים",
      summary:
        "המסר פשוט: ברמה הבסיסית, סוכן הוא שירות עם חיבור ל-LLM, ולא יותר מסובך מזה. זיכרון וכל השאר מגיעים אחר כך. בסדנה בונים סוכן שעובד, מהבסיס, ובודקים מה נחשב ראיה.",
      emphasize: ["gate", "agents", "tests"],
      emailSubjectKey: "workshops",
      whoTitle: "למי זה",
      who: ["מפתחים וראשי צוותים טכניים, עם לפטופים."],
      takeTitle: "מה לוקחים",
      takeaways: [
        "סוכן בסיסי הוא שירות עם חיבור ל-LLM.",
        "לפני הביצוע יש spec ו-plan. שמות הקבצים בדף הם דוגמה.",
        "בלי אישור אנושי, שום דבר לא ממשיך.",
        "הסוכן אומר Done: איזו ראיה צריך כדי להאמין לו?",
      ],
      agendaTitle: "מהלך",
      agenda: [
        { label: "צוואר הבקבוק", body: "למה הקצב לא השתנה אחרי שהכלי הגיע: האישור והבדיקה, לא כתיבת הקוד." },
        { label: "הגדרת עבודה", body: "Goal, Context, Scope, Constraints, Acceptance, Validation. ואז תוכנית ביצוע." },
        { label: "שער האישור", body: "הקו נעצר עד שאדם מאשר. זה התרגיל המרכזי." },
        { label: "בנייה", body: "סוכן שעובד, מהבסיס. הפורמט המעשי הקיים הוא כ-4 שעות." },
        { label: "ראיות", body: "בדיקות, לא הודעת Done." },
      ],
      prereqTitle: "דרישות מקדימות וגודל",
      prereqs: ["לפטופ.", "Git ו-GitHub.", "גישה לכלי coding agent.", "עד 20 משתתפים."],
      variationTitle: "וריאציות",
      variations: [
        { label: "חצי יום", body: "כולל את הסדנה המעשית של כ-4 שעות." },
        { label: "יום מלא", body: "אותו מסלול, עם יותר זמן לבנייה ולביקורת של הראיות." },
      ],
      deliverTitle: "תוצרים",
      deliverables: [
        "סוכן בסיסי שנבנה בסדנה.",
        "תבנית להגדרת עבודה, במונחים שכבר בשימוש בהרצאה.",
        "אין כאן הבטחה ל-pipeline בייצור. את זה בונים בתוכנית הליווי, ב-repo שלכם.",
      ],
      faqTitle: "שאלות נפוצות",
      faqs: [
        { q: "כמה משתתפים?", a: "עד 20." },
        { q: "צריך ידע מוקדם?", a: "רקע טכני, לפטופ, Git, וגישה לכלי coding agent." },
        { q: "יש מחיר באתר?", a: "לא. ההצעה נבנית אחרי שיחת היכרות." },
        { q: "בעברית או באנגלית?", a: "שתיהן." },
        { q: "האם יוצאים עם מוצר גמור?", a: "יוצאים עם סוכן בסיסי ועם שפה של ראיות. לא עם מערכת ייצור." },
        { q: "מה עם הזמינות?", a: "", availability: true },
      ],
      ctaTitle: "רוצים סדנה לצוות?",
      book: "לקביעת שיחת היכרות",
    },
    programs: {
      slug: "programs",
      title: "תוכנית ליווי לצוות",
      description:
        "ליווי של 4 או 8 שבועות: pipeline בסיסי ב-repo של הצוות, תבניות spec ו-plan, ומדדי baseline. בלי מחיר באתר.",
      meta: "4 או 8 שבועות",
      summary:
        "הרצאה פותחת את הדלת, סדנה מכשירה את הצוות, ותוכנית בונה pipeline עובד ב-repo שלכם. מתחילים ממדדים ומנקודת בסיס, לא מהכלי.",
      emphasize: ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"],
      emailSubjectKey: "programs",
      whoTitle: "למי זה",
      who: [
        "צוות R&D שכבר מתנסה ב-AI ורוצה תהליך בתוך הפיתוח, לא עוד פיילוט ליד העבודה.",
        "מנהלי הנדסה ודירקטורים, ראשי צוותים, מפתחים, מנהלי מוצר.",
      ],
      takeTitle: "מה לוקחים",
      takeaways: [
        "הצורה של הקו: טיקט, spec, plan, שער אישור אנושי, בדיקות, ביקורת פנימית וחיצונית, PR.",
        "ה-repo הוא מקור האמת.",
        "נקודת בסיס למדידה. אין בדף מספר שיפור, ואין הבטחה לאחוז.",
      ],
      agendaTitle: "מהלך",
      agenda: [
        { label: "נקודת בסיס", body: "מה מודדים היום, לפני שמוסיפים סוכנים. בלי יעד מספרי שנקבע מראש." },
        { label: "workflow אחד", body: "הגדרת עבודה ותוכנית ביצוע לכאב אחד, עם הצוות." },
        { label: "השער והסוכנים", body: "אישור אנושי לפני ביצוע, ואז סוכנים בתוך התהליך." },
        { label: "ביקורת ו-PR", body: "בדיקות, ביקורת, ובקשת מיזוג ב-repo של הצוות." },
      ],
      prereqTitle: "דרישות מקדימות",
      prereqs: ["NDA והסכם גישה ל-repo, לפני שנכנסים לקוד.", "Git ו-GitHub, וגישה לכלי coding agent."],
      variationTitle: "וריאציות",
      variations: [
        { label: "4 שבועות", body: "צוות אחד, workflow אחד, קו בסיסי עם שער אישור." },
        { label: "8 שבועות", body: "אותו מסלול, עם יותר מקום להטמעה בצוות ולסבב ביקורת נוסף." },
      ],
      deliverTitle: "תוצרים",
      deliverables: [
        "pipeline בסיסי ב-repo שלכם.",
        "תבניות spec ו-plan.",
        "מדדי baseline. לא אחוז שיפור, כי אין מספר כזה שאפשר לפרסם.",
      ],
      faqTitle: "שאלות נפוצות",
      faqs: [
        { q: "מה ההבדל בין 4 ל-8 שבועות?", a: "היקף הזמן להטמעה ולביקורת. את האורך קובעים בשיחה, לא בדף." },
        { q: "צריך גישה ל-repo?", a: "כן. לפני כן NDA והסכם גישה." },
        { q: "יש מחיר באתר?", a: "לא. ההצעה נבנית אחרי שיחת היכרות." },
        { q: "האם מובטח שיפור באחוזים?", a: "לא. אין באתר מדדי שיפור." },
        { q: "בעברית או באנגלית?", a: "שתיהן." },
        { q: "מה עם הזמינות?", a: "", availability: true },
      ],
      ctaTitle: "רוצים את הקו אצלכם?",
      book: "לקביעת שיחת היכרות",
    },
  },
  en: {
    talks: {
      slug: "talks",
      title: "Talks and keynotes",
      description:
        "60–90 minute talks on agentic engineering: the story, the work definition, and the Human Orchestrator. No prices on the site.",
      meta: "60–90 minutes",
      summary:
        "Three talks. Each works as a lecture or a workshop, for leadership, developers, a conference, or in-house.",
      emphasize: ["ticket", "spec", "plan", "gate"],
      emailSubjectKey: "talks",
      whoTitle: "Who it's for",
      who: [
        "Engineering and product managers, team leads, leadership.",
        "Developers, team leads, product managers.",
        "Anyone who manages people working with agents.",
      ],
      takeTitle: "What you leave with",
      takeaways: [
        "An AI product can work and still not make the team faster, and five mistakes that caused that.",
        "From a prompt to a work definition: Goal, Context, Scope, Constraints, Acceptance, Validation.",
        "Three roles: Define the work, Design the execution, Verify the outcome.",
        "The exercise: the agent says Done. What evidence would make you believe it?",
      ],
      agendaTitle: "Shape",
      agenda: [
        {
          label: "The story",
          body: "I built a great AI product, and it didn't improve anything. Five mistakes, the turning point, and how the work is done now.",
        },
        {
          label: "The workflow",
          body: "Engineer the workflow, not just the prompt. The Observe, Reason, Act, Verify loop, and why you start small.",
        },
        {
          label: "The orchestrator",
          body: "The Human Orchestrator. From supervisor to orchestrator, and the human approval gate on the line.",
        },
      ],
      prereqTitle: "Prerequisites",
      prereqs: ["No prerequisites beyond the audience and the room. Book one talk, or combine more than one."],
      variationTitle: "Variations",
      variations: [
        { label: "Leadership", body: "Emphasis on commitment, metrics, and where AI sits inside development." },
        { label: "Developers", body: "Emphasis on the work definition, evidence, and the loop." },
        { label: "Conference", body: "A 60–90 minute keynote from one talk, or a short combination." },
        { label: "In-house", body: "The same material, for your organization's audience." },
      ],
      deliverTitle: "Outcomes",
      deliverables: [
        "A shared language for where the tool sits today, and what the human does on the line.",
        "This page does not state an improvement metric. A number would appear only if it can be verified.",
      ],
      faqTitle: "Common questions",
      faqs: [
        { q: "Can we book just one talk?", a: "Yes. Each talk stands alone, and they can also be combined." },
        { q: "Hebrew or English?", a: "Both." },
        { q: "Are prices listed?", a: "No. The proposal follows an intro call." },
        { q: "How do we book?", a: "By email, with a subject about a talk, or with the intro-call form on the homepage." },
        { q: "Is this a talk about a specific tool?", a: "No. It is about a process, a human approval gate, and evidence." },
        { q: "What about availability?", a: "", availability: true },
      ],
      ctaTitle: "Right for your audience?",
      book: "Schedule an intro call",
    },
    workshops: {
      slug: "workshops",
      title: "Agentic SDLC workshop",
      description:
        "A hands-on workshop, half day or full day, up to 20 people. Build an agent from the ground up and stop at a human approval gate.",
      meta: "Half day or full day · up to 20 people",
      summary:
        "At the basic level, an agent is a service with an LLM connection, and it isn't more complicated than that. Memory and everything else come later. In the workshop you build a working agent from the ground up, and you decide what counts as evidence.",
      emphasize: ["gate", "agents", "tests"],
      emailSubjectKey: "workshops",
      whoTitle: "Who it's for",
      who: ["Developers and technical team leads, with laptops."],
      takeTitle: "What you leave with",
      takeaways: [
        "A basic agent is a service with an LLM connection.",
        "Before execution there is a spec and a plan. Filenames on this site are examples.",
        "Without a human approval, nothing continues.",
        "The agent says Done: what evidence do you need before you believe it?",
      ],
      agendaTitle: "Shape",
      agenda: [
        { label: "The bottleneck", body: "Why the pace did not change after the tool arrived: approval and verification, not typing code." },
        { label: "Work definition", body: "Goal, Context, Scope, Constraints, Acceptance, Validation. Then an execution plan." },
        { label: "The gate", body: "The line stops until a person approves. That is the central exercise." },
        { label: "Build", body: "A working agent, from the ground up. The existing hands-on format is about 4 hours." },
        { label: "Evidence", body: "Tests, not a Done message." },
      ],
      prereqTitle: "Prerequisites and size",
      prereqs: ["A laptop.", "Git and GitHub.", "Access to a coding agent.", "Up to 20 participants."],
      variationTitle: "Variations",
      variations: [
        { label: "Half day", body: "Includes the hands-on workshop of about 4 hours." },
        { label: "Full day", body: "The same path, with more time to build and to review the evidence." },
      ],
      deliverTitle: "Outcomes",
      deliverables: [
        "A basic agent built in the room.",
        "A work-definition template, in the terms already used in the talk.",
        "Not a production pipeline. That is what the team program builds, in your repo.",
      ],
      faqTitle: "Common questions",
      faqs: [
        { q: "How many people?", a: "Up to 20." },
        { q: "What do people need beforehand?", a: "A technical background, a laptop, Git, and access to a coding agent." },
        { q: "Are prices listed?", a: "No. The proposal follows an intro call." },
        { q: "Hebrew or English?", a: "Both." },
        { q: "Do we leave with a finished product?", a: "You leave with a basic agent and a language for evidence. Not a production system." },
        { q: "What about availability?", a: "", availability: true },
      ],
      ctaTitle: "Want a workshop for the team?",
      book: "Schedule an intro call",
    },
    programs: {
      slug: "programs",
      title: "Team program",
      description:
        "A 4 or 8 week program: a basic pipeline in the team's repo, spec and plan templates, and baseline metrics. No prices on the site.",
      meta: "4 or 8 weeks",
      summary:
        "A talk opens the door, a workshop trains the team, and a program builds a working pipeline in your repo. Start from metrics and a baseline, not from the tool.",
      emphasize: ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"],
      emailSubjectKey: "programs",
      whoTitle: "Who it's for",
      who: [
        "An R&D team already trying AI, and ready for a process inside development instead of another pilot beside it.",
        "Engineering managers and directors, team leads, developers, product managers.",
      ],
      takeTitle: "What you leave with",
      takeaways: [
        "The shape of the line: ticket, spec, plan, human approval, tests, internal and external review, PR.",
        "The repo is the source of truth.",
        "A baseline for measurement. This page states no improvement percentage, and promises none.",
      ],
      agendaTitle: "Shape",
      agenda: [
        { label: "Baseline", body: "What you measure today, before adding agents. No numeric target set in advance." },
        { label: "One workflow", body: "A work definition and an execution plan for one pain, with the team." },
        { label: "The gate and the agents", body: "Human approval before execution, then agents inside the process." },
        { label: "Review and PR", body: "Tests, review, and a pull request in the team's repo." },
      ],
      prereqTitle: "Prerequisites",
      prereqs: ["An NDA and a repo-access agreement before any code is opened.", "Git and GitHub, and access to a coding agent."],
      variationTitle: "Variations",
      variations: [
        { label: "4 weeks", body: "One team, one workflow, a basic line with an approval gate." },
        { label: "8 weeks", body: "The same path, with more room for the team to adopt it and for another review pass." },
      ],
      deliverTitle: "Outcomes",
      deliverables: [
        "A basic pipeline in your repo.",
        "Spec and plan templates.",
        "Baseline metrics. Not an improvement percentage. There is no such number to publish.",
      ],
      faqTitle: "Common questions",
      faqs: [
        { q: "What is the difference between 4 and 8 weeks?", a: "How much time there is for adoption and review. The length is chosen in the call, not on the page." },
        { q: "Do you need repo access?", a: "Yes. An NDA and an access agreement come first." },
        { q: "Are prices listed?", a: "No. The proposal follows an intro call." },
        { q: "Is a percentage improvement guaranteed?", a: "No. The site does not publish improvement metrics." },
        { q: "Hebrew or English?", a: "Both." },
        { q: "What about availability?", a: "", availability: true },
      ],
      ctaTitle: "Want this line in your repo?",
      book: "Schedule an intro call",
    },
  },
};

export function getOffer(locale: Locale, slug: OfferSlug): Offer {
  return offers[locale][slug];
}
