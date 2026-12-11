import { notFound } from "next/navigation";
import Booking from "@/components/Booking";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite, parseService } from "@/lib/site-copy";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).contact;
  return pageMeta(params.locale, "/contact", page.metaTitle, page.metaDescription);
}

export default function Page({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams?: { service?: string | string[] };
}) {
  if (!isLocale(params.locale)) notFound();
  const raw = Array.isArray(searchParams?.service) ? searchParams?.service[0] : searchParams?.service;
  return <Booking locale={params.locale} heading="h1" service={parseService(raw)} />;
}
