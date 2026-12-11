import type { ReactNode } from "react";
import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";

export function SectionBlock({
  accent,
  index,
  title,
  panel = false,
  children,
}: {
  accent: string;
  index: number;
  title: ReactNode;
  panel?: boolean;
  children: ReactNode;
}) {
  const number = String(index).padStart(2, "0");
  return (
    <section
      className={`mt-8 max-w-2xl ${panel ? "border border-line bg-surface p-5 sm:p-6" : ""}`}
      style={panel ? { borderInlineStart: `4px solid ${accent}` } : undefined}
    >
      <h2 className="flex items-baseline gap-3 text-2xl font-medium text-fg">
        <span className="font-mono text-sm tabular-nums" style={{ color: accent }} aria-hidden="true">
          {number}
        </span>
        <span className="h-px min-w-8 flex-1 max-w-16 self-center" style={{ background: accent }} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Prose({ locale, text }: { locale: Locale; text: string }) {
  return (
    <p className="mt-3 text-lg text-muted">
      <LocaleText locale={locale} text={text} />
    </p>
  );
}

export function BulletList({ locale, items }: { locale: Locale; items: string[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 ps-5 text-lg text-muted">
      {items.map((item) => (
        <li key={item}>
          <LocaleText locale={locale} text={item} />
        </li>
      ))}
    </ul>
  );
}
