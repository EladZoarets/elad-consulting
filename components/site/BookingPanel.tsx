"use client";

import { track } from "@vercel/analytics";
import { LocaleText } from "@/components/MixedText";
import { MailtoLink } from "@/components/site/TrackedLink";
import type { Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site-copy";

const email = "eladzoarets@gmail.com";

export function BookingPanel({
  locale,
  href,
  label,
  accent,
}: {
  locale: Locale;
  href: string;
  label: string;
  accent: string;
}) {
  const line = getSite(locale).panelEmail;
  const before = line.split(email)[0];
  const after = line.split(email)[1] ?? "";
  const service = href.includes("service=") ? href.split("service=")[1] : "";

  const emailLine = (
    <p className="text-sm text-muted">
      <LocaleText locale={locale} text={before} />
      <MailtoLink email={email} location="panel" locale={locale} className="text-fg underline-offset-4 hover:underline" />
      <LocaleText locale={locale} text={after} />
    </p>
  );
  const trackContact = () => track("cta_contact_click", service ? { location: "service", service } : { location: "service" });

  return (
    <>
      <aside className="hidden border-t-4 ps-5 lg:sticky lg:top-24 lg:block" style={{ borderTopColor: accent }}>
        <a href={href} onClick={trackContact} className="inline-flex min-h-11 items-center bg-human-fill px-4 font-semibold text-on-human">
          {label}
        </a>
        <div className="mt-4">{emailLine}</div>
      </aside>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 bg-bg p-3 lg:hidden" style={{ borderTopColor: accent }}>
        <a href={href} onClick={trackContact} className="flex min-h-11 items-center justify-center bg-human-fill px-4 text-center font-semibold text-on-human">
          {label}
        </a>
        <div className="mt-2 text-center">{emailLine}</div>
      </div>
    </>
  );
}
