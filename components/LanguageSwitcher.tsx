import type { Locale } from "@/lib/i18n";
import { getDict } from "@/lib/content";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const copy = getDict(locale).language;

  const item = (code: Locale, short: string, full: string) => {
    const active = locale === code;
    return (
      <a
        href={`/${code}`}
        data-locale-switch={code}
        hrefLang={code}
        lang={code}
        aria-current={active ? "page" : undefined}
        aria-label={full}
        className={`inline-flex h-full items-center rounded-sm px-2.5 text-xs font-semibold ${
          active ? "bg-human-fill text-on-human" : "text-muted"
        }`}
      >
        {short}
      </a>
    );
  };

  return (
    <div
      role="group"
      aria-label={copy.label}
      className="flex h-11 items-center rounded-md border border-line-strong p-0.5"
    >
      {item("he", copy.heShort, copy.he)}
      {item("en", copy.enShort, copy.en)}
    </div>
  );
}
