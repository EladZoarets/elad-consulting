import { notFound } from "next/navigation";
import { HomeView } from "@/components/site/HomeView";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const meta = getSite(params.locale).meta;
  return pageMeta(params.locale, "", meta.title, meta.description);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <HomeView locale={params.locale} />;
}
