import type { Locale } from "@/lib/i18n";

export const stepKeys = ["ticket", "spec", "plan", "gate", "agents", "tests", "review", "pr"] as const;

export type StepKey = (typeof stepKeys)[number];
export type Actor = "human" | "agent";

export type PipelineStep = {
  key: StepKey;
  actor: Actor;
  mono: string;
  artifact: string;
  he: { label: string; description: string };
  en: { label: string; description: string };
};

export const steps: PipelineStep[] = [
  {
    key: "ticket",
    actor: "agent",
    mono: "TICKET",
    artifact: "TICKET-184",
    he: {
      label: "טיקט",
      description: "כרטיס עבודה נכנס לקו. המזהה הוא דוגמה, לא מערכת חיה.",
    },
    en: {
      label: "Ticket",
      description: "A work item enters the line. The id is an example, not a live system.",
    },
  },
  {
    key: "spec",
    actor: "agent",
    mono: "SPEC",
    artifact: "spec.md",
    he: {
      label: "אפיון",
      description: "סוכן כותב הגדרת עבודה ל-repo. שם הקובץ הוא דוגמה.",
    },
    en: {
      label: "Spec",
      description: "An agent writes the work definition into the repo. The filename is an example.",
    },
  },
  {
    key: "plan",
    actor: "agent",
    mono: "PLAN",
    artifact: "plan.md",
    he: {
      label: "תכנון",
      description: "תוכנית ביצוע נכתבת לפני שמישהו משנה קוד. שם הקובץ הוא דוגמה.",
    },
    en: {
      label: "Plan",
      description: "An execution plan is written before code changes. The filename is an example.",
    },
  },
  {
    key: "gate",
    actor: "human",
    mono: "GATE",
    artifact: "approval",
    he: {
      label: "אישור אנושי",
      description: "בלי אישור אנושי, שום דבר לא ממשיך. זה הרעיון.",
    },
    en: {
      label: "Human approval",
      description: "Without a human approval, nothing continues. That's the point.",
    },
  },
  {
    key: "agents",
    actor: "agent",
    mono: "AGENTS",
    artifact: "agents",
    he: {
      label: "סוכנים",
      description: "אחרי האישור העבודה מתפצלת לסוכנים שמבצעים.",
    },
    en: {
      label: "Agents",
      description: "After approval, the work splits across agents that carry it out.",
    },
  },
  {
    key: "tests",
    actor: "agent",
    mono: "TESTS",
    artifact: "tests",
    he: {
      label: "בדיקות",
      description: "הראיה היא בדיקות שרצות, לא הודעת Done.",
    },
    en: {
      label: "Tests",
      description: "The evidence is tests that run, not a Done message.",
    },
  },
  {
    key: "review",
    actor: "human",
    mono: "REVIEW",
    artifact: "review.md",
    he: {
      label: "ביקורת ×2",
      description: "ביקורת פנימית ואז ביקורת חיצונית. שם הקובץ הוא דוגמה.",
    },
    en: {
      label: "Review ×2",
      description: "An internal review, then an external review. The filename is an example.",
    },
  },
  {
    key: "pr",
    actor: "agent",
    mono: "PR",
    artifact: "PR #128",
    he: {
      label: "בקשת מיזוג",
      description: "מוכן למיזוג אנושי. המספר הוא דוגמה.",
    },
    en: {
      label: "Pull request",
      description: "Ready for a human merge. The number is an example.",
    },
  },
];

export const pipelineCopy = {
  he: {
    exampleNote: "שמות הקבצים והמספרים הם דוגמה",
    approve: "אשרו כדי להמשיך",
    approveHelp: "בלי אישור אנושי, שום דבר לא ממשיך. זה הרעיון.",
    autoApproved: "אושר אוטומטית בדוגמה",
    next: "הצעד הבא",
    human: "אדם",
    agent: "סוכן",
    liveApproved: "האישור האנושי התקבל. הקו ממשיך.",
    liveNext: "השלב המודגש:",
    prReady: "PR #128 · ready for human merge",
    listLabel: "קו ייצור, שמונה שלבים",
    bottleneck: "צוואר הבקבוק עבר לאישור ולבדיקה",
  },
  en: {
    exampleNote: "Filenames and numbers are examples",
    approve: "Approve to continue",
    approveHelp: "Without a human approval, nothing continues. That's the point.",
    autoApproved: "Approved automatically in this example",
    next: "Next step",
    human: "Human",
    agent: "Agent",
    liveApproved: "Human approval received. The line continues.",
    liveNext: "Highlighted step:",
    prReady: "PR #128 · ready for human merge",
    listLabel: "Production line, eight steps",
    bottleneck: "The bottleneck moved to approval and review",
  },
} as const;

export function stepText(step: PipelineStep, locale: Locale) {
  return step[locale];
}
