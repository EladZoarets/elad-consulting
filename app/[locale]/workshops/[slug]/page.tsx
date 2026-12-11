import { notFound } from "next/navigation";
import { OfferingView } from "@/components/site/OfferingView";
import { getLab } from "@/lib/lab/catalog";
import { offeringPath, workshopSlugs } from "@/lib/site/paths";
import { pageMeta } from "@/lib/seo";
import { isLocale, locales } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) => workshopSlugs.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) return {};
  const item = getLab(params.locale).offerings.find((offer) => offer.slug === params.slug);
  if (!item) return {};
  return pageMeta(params.locale, offeringPath[params.slug], item.lines.join(" "), item.promise);
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale) || !workshopSlugs.includes(params.slug)) notFound();
  const item = getLab(params.locale).offerings.find((offer) => offer.slug === params.slug);
  if (!item) notFound();
  return <OfferingView locale={params.locale} item={item} />;
}
