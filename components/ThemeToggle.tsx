"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function ThemeToggle({ locale, className = "" }: { locale: Locale; className?: string }) {
  const copy = getDict(locale).nav;
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.classList.toggle("light", !next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? copy.themeLight : copy.themeDark}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong text-fg ${className}`}
    >
      {isDark ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
    </button>
  );
}
