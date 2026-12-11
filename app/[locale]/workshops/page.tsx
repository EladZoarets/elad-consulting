import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { AccentHeading, BulletList, Prose } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

const accent = "#A78BFA";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).workshops;
  return pageMeta(params.locale, "/workshops", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).workshops;
  const labels = getSite(locale).labels;

  return (
    <ServiceFrame locale={locale} title={page.title} accent={accent} cta={page.cta} service="workshop">
      <p className="mt-4 max-w-2xl text-lg text-muted">
        <LocaleText locale={locale} text={page.intro} />
      </p>
      <h2 className="mt-10 text-3xl font-medium tracking-tight text-fg">
        <LocaleText locale={locale} text={page.name} />
      </h2>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.whyWorth}</AccentHeading>
        <Prose locale={locale} text={page.why} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.for}</AccentHeading>
        <Prose locale={locale} text={page.audience} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.participants}</AccentHeading>
        <BulletList locale={locale} items={page.gets} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.format}</AccentHeading>
        <Prose locale={locale} text={page.format} />
      </section>
    </ServiceFrame>
  );
}
