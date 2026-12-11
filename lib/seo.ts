import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";

const site = "https://elad-consulting.com";

export function pageMeta(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = `${site}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        he: `/he${path}`,
        en: `/en${path}`,
        "x-default": `/he${path}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      locale: locale === "he" ? "he_IL" : "en_US",
      alternateLocale: [locale === "he" ? "en_US" : "he_IL"],
      siteName: "Elad Zoarets",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}
