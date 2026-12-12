import { Newspaper, UserRound } from "lucide-react";
import { MailtoLink, TrackedLink } from "@/components/site/TrackedLink";
import { LocaleText } from "@/components/MixedText";
import { profileHref, writingHref } from "@/lib/articles";
import { getSite } from "@/lib/site-copy";
import type { Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const copy = getSite(locale).footer;
  const email = copy.email;

  return (
    <footer className="border-t border-line px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-muted">
        <p className="text-base text-fg">
          <LocaleText locale={locale} text={copy.tagline} />
        </p>
        <nav className="flex flex-wrap gap-x-4 gap-y-2">
          {copy.links.map((link) =>
            link.href === "/talks" ? (
              <TrackedLink
                key={link.href}
                href={`/${locale}${link.href}`}
                event="cta_talks_click"
                props={{ location: "footer", locale }}
                className="inline-flex min-h-11 items-center text-fg hover:underline"
              >
                {link.label}
              </TrackedLink>
            ) : (
              <a key={link.href} href={`/${locale}${link.href}`} className="inline-flex min-h-11 items-center text-fg hover:underline">
                {link.label}
              </a>
            ),
          )}
        </nav>
        <MailtoLink email={email} location="footer" locale={locale} className="inline-flex min-h-11 w-fit items-center text-fg hover:underline" />
        <div className="flex items-center gap-3">
          <a
            href={profileHref}
            aria-label={copy.profileLabel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-fg"
          >
            <UserRound size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
          <a
            href={writingHref}
            aria-label={copy.articlesLabel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-fg"
          >
            <Newspaper size={18} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
        <p>{copy.rights}</p>
      </div>
    </footer>
  );
}
