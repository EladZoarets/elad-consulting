import { notFound } from "next/navigation";
import { BulletList, Prose, SectionBlock } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";
import { PageView } from "@/components/site/PageView";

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
    <>
    <PageView event="consulting_view" props={{ page: "advisory", locale }} />
    <ServiceFrame locale={locale} title={page.title} subtitle={page.subtitle} accent={accent} cta={page.cta} service="advisory">
      <Prose locale={locale} text={page.intro} />
      <SectionBlock accent={accent} index={1} title={labels.possible}>
        <BulletList locale={locale} items={page.topics} />
      </SectionBlock>
      <SectionBlock accent={accent} index={2} title={labels.youGet} panel>
        <Prose locale={locale} text={page.youGet} />
      </SectionBlock>
      <SectionBlock accent={accent} index={3} title={labels.format} panel>
        <Prose locale={locale} text={page.format} />
      </SectionBlock>
    </ServiceFrame>
    </>
  );
}
