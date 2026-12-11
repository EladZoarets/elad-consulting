import { notFound } from "next/navigation";
import { AccentHeading, BulletList, Prose } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

const accent = "#4F7CFF";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).programs;
  return pageMeta(params.locale, "/programs", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).programs;
  const labels = getSite(locale).labels;

  return (
    <ServiceFrame locale={locale} title={page.title} subtitle={page.subtitle} accent={accent} cta={page.cta} service="program">
      <Prose locale={locale} text={page.intro} />
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.for}</AccentHeading>
        <Prose locale={locale} text={page.audience} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.orgGets}</AccentHeading>
        <BulletList locale={locale} items={page.gets} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.format}</AccentHeading>
        <Prose locale={locale} text={page.format} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.need}</AccentHeading>
        <Prose locale={locale} text={page.need} />
      </section>
    </ServiceFrame>
  );
}
