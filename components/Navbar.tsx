"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import EmailButton from "@/components/ui/EmailButton";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Navbar({ locale }: { locale: Locale }) {
  const copy = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const hrefFor = (href: string) => (href.startsWith("#") ? `/${locale}${href}` : `/${locale}${href}`);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b ${
        scrolled ? "border-line bg-bg" : "border-transparent bg-bg"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <a href={`/${locale}#top`} dir="ltr" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-human-fill font-mono text-sm font-medium text-on-human">
            EZ
          </span>
          <span className="hidden font-display text-lg text-fg sm:inline">Elad Zoarets</span>
        </a>

        <div className="hidden items-center gap-5 lg:flex">
          {copy.nav.links.map((link) => {
            const href = hrefFor(link.href);
            return (
              <a
                key={link.href}
                href={href}
                data-nav={href}
                className="text-sm text-muted"
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle locale={locale} />
          <span className="lg:hidden">
            <EmailButton locale={locale} variant="icon" />
          </span>
          <a
            href={`/${locale}#booking`}
            className="hidden min-h-11 items-center rounded-md bg-human-fill px-4 text-sm font-semibold text-on-human md:inline-flex"
          >
            {copy.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-fg lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-line bg-bg lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {copy.nav.links.map((link) => (
              <a
                key={link.href}
                href={hrefFor(link.href)}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center text-base text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`/${locale}#booking`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-md bg-human-fill font-semibold text-on-human"
            >
              {copy.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
