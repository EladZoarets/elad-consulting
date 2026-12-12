import { Fragment, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

// A Latin word, including internal marks such as Next.js, R&D, AI/ML, and 0:00.
// A period after a single Latin token stays outside, so "ה-AI." keeps the
// Hebrew sentence period. A period after a multi-word English phrase is part
// of that phrase. The hyphen in "ו-Code" stays outside. Words separated by
// spaces, or by a comma and a space,
// stay one phrase ("Code Review", "AI Transformation, Agentic Engineering")
// so an RTL line cannot swap them or park the comma on the wrong side.
const LATIN_WORD = "[A-Za-z0-9@]+(?:['’&/+.\\-:][A-Za-z0-9@]+)*";
const LATIN_RUN = new RegExp(`(${LATIN_WORD}(?:(?:, | )${LATIN_WORD})*)`, "g");

export default function MixedText({ text }: { text: string }) {
  if (!/[\u0590-\u05FF]/.test(text)) {
    return <bdi dir="ltr">{text}</bdi>;
  }
  const parts = text.split(LATIN_RUN);
  for (let i = 1; i < parts.length; i += 2) {
    const latin = parts[i];
    const next = parts[i + 1] ?? "";
    if (!/[ ,]/.test(latin)) continue;
    const mark = /^([.!?]+)(\s*)$/.exec(next);
    if (!mark) continue;
    parts[i] = latin + mark[1];
    parts[i + 1] = "";
  }
  const nodes: ReactNode[] = [];
  parts.forEach((part, index) => {
    if (!part) return;
    if (index % 2 === 1) {
      nodes.push(
        <bdi key={`l-${index}`} dir="ltr">
          {part}
        </bdi>,
      );
      return;
    }
    // A space that stays in the Hebrew run is drawn with no gap before the
    // following Latin isolate ("המאמרBuilding"). Give that space its own box.
    const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(part);
    const lead = match?.[1] ?? "";
    const mid = match?.[2] ?? part;
    const trail = match?.[3] ?? "";
    const space = { whiteSpace: "pre" } as const;
    if (lead) nodes.push(<span key={`a-${index}`} style={space}>{lead}</span>);
    if (mid) nodes.push(<Fragment key={`h-${index}`}>{mid}</Fragment>);
    if (trail) nodes.push(<span key={`z-${index}`} style={space}>{trail}</span>);
  });
  return <>{nodes}</>;
}

export function LocaleText({ locale, text }: { locale: Locale; text: string }) {
  if (locale !== "he") return <>{text}</>;
  return <MixedText text={text} />;
}
