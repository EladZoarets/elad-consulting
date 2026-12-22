"use client";

import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site-copy";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const other: Locale = locale === "he" ? "en" : "he";
  const full = other === "he" ? "עברית" : "English";
  const pathname = usePathname() || `/${locale}`;
  const searchParams = useSearchParams();
  const rest = pathname.replace(/^\/(he|en)/, "") || "";
  const search = searchParams?.toString();
  const href = `/${other}${rest}${search ? `?${search}` : ""}`;

  return (
    <a
      href={href}
      data-locale-switch={other}
      hrefLang={other}
      lang={other}
      aria-label={`${site.langSwitch} ${full}`}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-md border border-line-strong px-2.5 text-xs font-semibold text-fg"
    >
      {site.langSwitch}
    </a>
  );
}
