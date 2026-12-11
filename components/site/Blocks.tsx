import type { ReactNode } from "react";
import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";

export function AccentHeading({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-2xl font-medium text-fg">
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden="true" />
      {children}
    </h2>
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
