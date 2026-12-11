import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

export function labMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  const he = `/he${path}`;
  const en = `/en${path}`;
  const canonical = `/${locale}${path}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: {
      canonical,
      languages: { he, en },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: locale === "he" ? "he_IL" : "en_US",
      images: [{ url: "/elad-portrait-wall.jpg", width: 1200, height: 1600, alt: title }],
    },
  };
}
