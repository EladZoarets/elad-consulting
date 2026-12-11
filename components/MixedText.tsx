import { Fragment } from "react";
import type { Locale } from "@/lib/i18n";

// A Latin word, including internal marks such as Next.js, R&D, and AI/ML.
// A trailing period or comma stays outside: inside an LTR isolate it jumps to
// the right edge and reads as ".Agents". The hyphen in "ו-Code" stays outside
// for the same reason. Words separated only by spaces stay one phrase
// ("Code Review", "Human Approval") so an RTL line cannot swap them.
const LATIN_WORD = "[A-Za-z0-9@]+(?:['’&/+.\\-][A-Za-z0-9@]+)*";
const LATIN_RUN = new RegExp(`(${LATIN_WORD}(?: ${LATIN_WORD})*)`, "g");

export default function MixedText({ text }: { text: string }) {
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
