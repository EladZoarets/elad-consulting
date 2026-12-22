import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { OG_IMAGE, SITE_URL, localePath } from "@/lib/site";

export function pageMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  options?: { type?: "website" | "article"; publishedTime?: string; modifiedTime?: string; index?: boolean },
): Metadata {
  const canonicalPath = localePath(locale, path);
  const url = `${SITE_URL}${canonicalPath}`;
  const hePath = localePath("he", path);
  const enPath = localePath("en", path);
  const index = options?.index !== false;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    authors: [{ name: "Elad Zoarets", url: SITE_URL }],
    creator: "Elad Zoarets",
    alternates: {
      canonical: canonicalPath,
      languages: {
        he: hePath,
        en: enPath,
        "x-default": hePath,
      },
    },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: options?.type ?? "website",
      url,
      locale: locale === "he" ? "he_IL" : "en_US",
      alternateLocale: [locale === "he" ? "en_US" : "he_IL"],
      siteName: "Elad Zoarets",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
      ...(options?.publishedTime ? { publishedTime: options.publishedTime } : {}),
      ...(options?.modifiedTime ? { modifiedTime: options.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export function verificationMetadata(): Metadata {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    },
  };
}
