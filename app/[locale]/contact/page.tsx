import { notFound } from "next/navigation";
import Booking from "@/components/Booking";
import { JsonLd } from "@/components/site/JsonLd";
import { isLocale } from "@/lib/i18n";
import { pageGraph } from "@/lib/schema";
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
  const page = getSite(params.locale).contact;
  return (
    <>
      <JsonLd
        data={pageGraph({
          locale: params.locale,
          path: "/contact",
          title: page.metaTitle,
          description: page.metaDescription,
          type: "ContactPage",
        })}
      />
      <Booking locale={params.locale} heading="h1" service={parseService(raw)} />
    </>
  );
}
