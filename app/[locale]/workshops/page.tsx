import { notFound } from "next/navigation";
import OfferView from "@/components/offers/OfferView";
import { getOffer } from "@/lib/offers";
import { pageMeta } from "@/lib/seo";
import { isLocale } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const offer = getOffer(params.locale, "workshops");
  return pageMeta(params.locale, "/workshops", offer.title, offer.description);
}

export default function WorkshopsPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <OfferView locale={params.locale} offer={getOffer(params.locale, "workshops")} />;
}
