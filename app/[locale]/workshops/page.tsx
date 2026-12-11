import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { BulletList, Prose, SectionBlock } from "@/components/site/Blocks";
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
      <h2 className="mt-10 flex items-center gap-3 text-3xl font-medium tracking-tight text-fg">
        <span className="h-2.5 w-2.5 shrink-0" style={{ background: accent }} aria-hidden="true" />
        <LocaleText locale={locale} text={page.name} />
      </h2>
      <SectionBlock accent={accent} index={1} title={labels.whyWorth}>
        <Prose locale={locale} text={page.why} />
      </SectionBlock>
      <SectionBlock accent={accent} index={2} title={labels.for} panel>
        <Prose locale={locale} text={page.audience} />
      </SectionBlock>
      <SectionBlock accent={accent} index={3} title={labels.participants}>
        <BulletList locale={locale} items={page.gets} />
      </SectionBlock>
      <SectionBlock accent={accent} index={4} title={labels.format} panel>
        <Prose locale={locale} text={page.format} />
      </SectionBlock>
    </ServiceFrame>
  );
}
