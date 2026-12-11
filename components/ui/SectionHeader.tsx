import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

const LATIN = /^[\u0000-\u007F]+$/;

export default function SectionHeader({
  eyebrow,
  title,
  lede,
  locale,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  locale: Locale;
}) {
  const latin = LATIN.test(eyebrow);
  return (
    <header className="max-w-3xl">
      <p
        className={`font-mono text-label text-agent ${latin && locale === "en" ? "uppercase tracking-widest" : ""}`}
        dir={latin ? "ltr" : undefined}
        lang={latin ? "en" : undefined}
      >
        {eyebrow}
      </p>
      <h2 className="font-display text-h2 text-fg mt-3">{title}</h2>
      {lede ? <div className="mt-4 max-w-prose text-lg text-muted">{lede}</div> : null}
    </header>
  );
}
