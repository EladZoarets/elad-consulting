import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialHome } from "@/components/lab/a/views";
import { labMeta } from "@/lib/lab/meta";
import { getLab } from "@/lib/lab/catalog";
import { isLocale } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : "he";
  const copy = getLab(locale);
  return labMeta(locale, "/lab/a", copy.metaTitle.a, copy.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <EditorialHome locale={params.locale} />;
}
