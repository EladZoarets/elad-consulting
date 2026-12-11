import { notFound } from "next/navigation";
import { AccentHeading, BulletList, Prose } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

const accent = "#FF6A3D";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).advisory;
  return pageMeta(params.locale, "/advisory", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).advisory;
  const labels = getSite(locale).labels;

  return (
    <ServiceFrame locale={locale} title={page.title} subtitle={page.subtitle} accent={accent} cta={page.cta} service="advisory">
      <Prose locale={locale} text={page.intro} />
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.possible}</AccentHeading>
        <BulletList locale={locale} items={page.topics} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.youGet}</AccentHeading>
        <Prose locale={locale} text={page.youGet} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.format}</AccentHeading>
        <Prose locale={locale} text={page.format} />
      </section>
    </ServiceFrame>
  );
}
