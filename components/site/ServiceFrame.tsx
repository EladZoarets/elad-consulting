import type { ReactNode } from "react";
import { LocaleText } from "@/components/MixedText";
import { BookingPanel } from "@/components/site/BookingPanel";
import type { Locale } from "@/lib/i18n";
import type { ServiceId } from "@/lib/site-copy";
import { contactHref } from "@/lib/site-copy";
import { stageColors } from "@/lib/site/paths";

export function ServiceFrame({
  locale,
  title,
  subtitle,
  accent,
  cta,
  service,
  children,
}: {
  locale: Locale;
  title: string;
  subtitle?: string;
  accent: string;
  cta: string;
  service: ServiceId;
  children: ReactNode;
}) {
  return (
    <main id="content" className="pb-36 lg:pb-16">
      <article className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div>
          <div className="flex h-1 w-full max-w-xs" aria-hidden="true">
            {stageColors.map((color) => (
              <span key={color} className="h-full flex-1" style={{ background: color }} />
            ))}
          </div>
          <div className="mt-4 h-1 w-16" style={{ background: accent }} aria-hidden="true" />
          <h1 className="mt-4 max-w-4xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.08] tracking-tight text-fg">
            <LocaleText locale={locale} text={title} />
          </h1>
          {subtitle ? (
            <p className="mt-4 max-w-2xl text-xl text-fg">
              <LocaleText locale={locale} text={subtitle} />
            </p>
          ) : null}
          {children}
        </div>
        <BookingPanel locale={locale} href={contactHref(locale, service)} label={cta} accent={accent} />
      </article>
    </main>
  );
}
