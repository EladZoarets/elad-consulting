import { Fragment } from "react";
import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";

type PhraseLink = { phrase: string; href: string };

export function LinkedText({
  locale,
  text,
  links = [],
}: {
  locale: Locale;
  text: string;
  links?: PhraseLink[];
}) {
  const ranges = links
    .map((link) => {
      const start = text.indexOf(link.phrase);
      if (start < 0) return null;
      return { start, end: start + link.phrase.length, href: link.href };
    })
    .filter((range): range is { start: number; end: number; href: string } => range !== null)
    .sort((a, b) => a.start - b.start);

  if (ranges.length === 0) return <LocaleText locale={locale} text={text} />;

  const nodes: { key: string; text: string; href?: string }[] = [];
  let cursor = 0;
  ranges.forEach((range, index) => {
    if (range.start < cursor) return;
    if (range.start > cursor) nodes.push({ key: `t-${index}`, text: text.slice(cursor, range.start) });
    nodes.push({ key: `a-${index}`, text: text.slice(range.start, range.end), href: range.href });
    cursor = range.end;
  });
  if (cursor < text.length) nodes.push({ key: "tail", text: text.slice(cursor) });

  return (
    <>
      {nodes.map((node) =>
        node.href ? (
          <a key={node.key} href={node.href} className="text-human underline decoration-human/50 underline-offset-4">
            <LocaleText locale={locale} text={node.text} />
          </a>
        ) : (
          <Fragment key={node.key}>
            <LocaleText locale={locale} text={node.text} />
          </Fragment>
        ),
      )}
    </>
  );
}
