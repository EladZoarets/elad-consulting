import { notFound } from "next/navigation";
import { HomeView } from "@/components/site/HomeView";
import { isLocale } from "@/lib/i18n";

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return <HomeView locale={params.locale} />;
}
