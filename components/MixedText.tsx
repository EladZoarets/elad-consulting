import { Fragment } from "react";
import type { Locale } from "@/lib/i18n";

// A Latin word, including internal marks such as Next.js, R&D, AI/ML, and 0:00.
// A trailing period or comma stays outside: inside an LTR isolate it jumps to
// the right edge and reads as ".Agents". The hyphen in "ו-Code" stays outside
// for the same reason. Words separated by spaces, or by a comma and a space,
// stay one phrase ("Code Review", "AI Transformation, Agentic Engineering")
// so an RTL line cannot swap them or park the comma on the wrong side.
const LATIN_WORD = "[A-Za-z0-9@]+(?:['’&/+.\\-:][A-Za-z0-9@]+)*";
const LATIN_RUN = new RegExp(`(${LATIN_WORD}(?:(?:, | )${LATIN_WORD})*)`, "g");

export default function MixedText({ text }: { text: string }) {
  if (!/[\u0590-\u05FF]/.test(text)) {
    return <bdi dir="ltr">{text}</bdi>;
  }
  const parts = text.split(LATIN_RUN);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (index % 2 === 1) {
          return (
            <bdi key={index} dir="ltr">
              {part}
            </bdi>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

export function LocaleText({ locale, text }: { locale: Locale; text: string }) {
  if (locale !== "he") return <>{text}</>;
  return <MixedText text={text} />;
}
