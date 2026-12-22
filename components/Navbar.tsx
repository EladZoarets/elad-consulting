"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { track } from "@vercel/analytics";
import { Suspense } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { contactHref, getSite } from "@/lib/site-copy";
import type { Locale } from "@/lib/i18n";

export default function Navbar({ locale }: { locale: Locale }) {
  const copy = getSite(locale);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = copy.nav.map((link) => ({ href: `/${locale}${link.href}`, label: link.label }));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href={`/${locale}`} className="shrink-0 font-medium text-fg">
          {copy.name}
        </a>
        <div className="hidden items-center gap-4 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-nav
              className="whitespace-nowrap text-sm text-muted hover:text-fg"
              onClick={() => {
                if (link.href.endsWith("/talks")) track("cta_talks_click", { location: "nav", locale });
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Suspense fallback={<span className="inline-flex h-11 min-w-11" />}>
            <LanguageSwitcher locale={locale} />
          </Suspense>
          <a
            href={contactHref(locale)}
            onClick={() => track("cta_contact_click", { location: "nav" })}
            className="inline-flex min-h-11 items-center whitespace-nowrap bg-human-fill px-3 text-sm font-semibold text-on-human sm:px-4"
          >
            {copy.navCta}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-fg lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? copy.closeMenu : copy.openMenu}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-line bg-bg lg:hidden">
          <div className="flex flex-col px-4 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-nav
                onClick={() => {
                  setOpen(false);
                  if (link.href.endsWith("/talks")) track("cta_talks_click", { location: "nav", locale });
                }}
                className="flex min-h-11 items-center text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactHref(locale)}
              onClick={() => {
                setOpen(false);
                track("cta_contact_click", { location: "nav" });
              }}
              className="mt-2 inline-flex min-h-11 items-center justify-center bg-human-fill font-semibold text-on-human"
            >
              {copy.navCta}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
