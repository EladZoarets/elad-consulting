import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { BulletList, Prose, SectionBlock } from "@/components/site/Blocks";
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
      <SectionBlock accent={accent} index={1} title={labels.how}>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-lg text-muted">
          {page.how.map((step) => (
            <li key={step}>
              <LocaleText locale={locale} text={step} />
            </li>
          ))}
        </ol>
      </SectionBlock>
      <SectionBlock accent={accent} index={2} title={labels.for} panel>
        <Prose locale={locale} text={page.audience} />
      </SectionBlock>
      <SectionBlock accent={accent} index={3} title={labels.orgGets}>
        <BulletList locale={locale} items={page.gets} />
      </SectionBlock>
      <SectionBlock accent={accent} index={4} title={labels.format} panel>
        <Prose locale={locale} text={page.format} />
      </SectionBlock>
      <SectionBlock accent={accent} index={5} title={labels.need} panel>
        <Prose locale={locale} text={page.need} />
      </SectionBlock>
    </ServiceFrame>
  );
}
