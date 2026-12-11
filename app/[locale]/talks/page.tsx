import { notFound } from "next/navigation";
import { CatalogRows } from "@/components/site/CatalogRows";
import { getLab } from "@/lib/lab/catalog";
import { talkSlugs } from "@/lib/site/paths";
import { pageMeta } from "@/lib/seo";
import { isLocale } from "@/lib/i18n";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const title = params.locale === "he" ? "הרצאות · אלעד זוארץ" : "Talks · Elad Zoarets";
  const description = getLab(params.locale).metaDescription;
  return pageMeta(params.locale, "/talks", title, description);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const copy = getLab(params.locale);
  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-4xl font-medium tracking-tight text-fg">{params.locale === "he" ? "הרצאות" : "Talks"}</h1>
      <CatalogRows locale={params.locale} slugs={talkSlugs} />
      <p className="mt-8 text-muted">{copy.close}</p>
    </main>
  );
}
