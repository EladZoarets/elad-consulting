import type { Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site-copy";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const other: Locale = locale === "he" ? "en" : "he";
  const full = other === "he" ? "עברית" : "English";

  return (
    <a
      href={`/${other}`}
      data-locale-switch={other}
      hrefLang={other}
      lang={other}
      aria-label={full}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-line-strong px-2.5 text-xs font-semibold text-fg"
    >
      {site.langSwitch}
    </a>
  );
}
