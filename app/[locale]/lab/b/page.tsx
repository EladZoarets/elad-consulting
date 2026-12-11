import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SwissHome } from "@/components/lab/b/views";
import { getLab } from "@/lib/lab/catalog";
import { labMeta } from "@/lib/lab/meta";
import { isLocale } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : "he";
  const copy = getLab(locale);
  return labMeta(locale, "/lab/b", copy.metaTitle.b, copy.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <SwissHome locale={params.locale} />;
}
