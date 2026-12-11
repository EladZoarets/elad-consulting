"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import EmailButton from "@/components/ui/EmailButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getLab } from "@/lib/lab/catalog";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Navbar({ locale }: { locale: Locale }) {
  const copy = getDict(locale);
  const lab = getLab(locale);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: `/${locale}#catalog`, label: lab.catalogHeading },
    { href: `/${locale}#story`, label: locale === "he" ? "עליי" : "About" },
    { href: `/${locale}#method`, label: locale === "he" ? "איך אני עובד" : "How I work" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href={`/${locale}`} className="font-medium text-fg">
          {lab.name}
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted hover:text-fg">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <span className="lg:hidden">
            <EmailButton locale={locale} variant="icon" />
          </span>
          <a href={`/${locale}#booking`} className="hidden min-h-11 items-center bg-human-fill px-4 text-sm font-semibold text-on-human md:inline-flex">
            {copy.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-line-strong text-fg lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      {open ? (
        <div className="border-t border-line bg-bg lg:hidden">
          <div className="flex flex-col px-4 py-3">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-fg">
                {link.label}
              </a>
            ))}
            <a
              href={`/${locale}#booking`}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center bg-human-fill font-semibold text-on-human"
            >
              {copy.nav.cta}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
