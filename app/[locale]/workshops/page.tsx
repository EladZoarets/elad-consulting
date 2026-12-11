import { notFound } from "next/navigation";
import { CatalogRows } from "@/components/site/CatalogRows";
import { getLab } from "@/lib/lab/catalog";
import { workshopSlugs } from "@/lib/site/paths";
import { pageMeta } from "@/lib/seo";
import { isLocale } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const title = params.locale === "he" ? "סדנה · אלעד זוארץ" : "Workshop · Elad Zoarets";
  return pageMeta(params.locale, "/workshops", title, getLab(params.locale).metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-4xl font-medium tracking-tight text-fg">{params.locale === "he" ? "סדנה" : "Workshop"}</h1>
      <CatalogRows locale={params.locale} slugs={workshopSlugs} />
    </main>
  );
}
