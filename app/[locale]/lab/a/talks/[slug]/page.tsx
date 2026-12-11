import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialDetail } from "@/components/lab/a/views";
import { featuredSlug, getLab } from "@/lib/lab/catalog";
import { labMeta } from "@/lib/lab/meta";
import { isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ slug: featuredSlug }];
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }): Metadata {
  const locale = isLocale(params.locale) ? params.locale : "he";
  const copy = getLab(locale);
  return labMeta(locale, `/lab/a/talks/${params.slug}`, copy.detailTitle, copy.metaDescription);
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  if (params.slug !== featuredSlug) notFound();
  return <EditorialDetail locale={params.locale} slug={params.slug} />;
}
