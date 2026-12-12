import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { BulletList, Prose, SectionBlock } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { TalkView } from "@/components/site/TalkView";
import { isLocale, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite, talkBySlug } from "@/lib/site-copy";

const accents: Record<string, string> = {
  "the-real-challenge": "#3DD6F5",
  "engineer-the-workflow": "#A78BFA",
  "human-orchestrator": "#FF6A3D",
  "future-of-work": "#B8F03A",
};

export function generateStaticParams() {
  const slugs = getSite("he").talks.map((talk) => talk.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) return {};
  const talk = talkBySlug(params.locale, params.slug);
  if (!talk) return {};
  return pageMeta(params.locale, `/talks/${talk.slug}`, talk.metaTitle, talk.metaDescription);
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const talk = talkBySlug(locale, params.slug);
  if (!talk) notFound();
  const labels = getSite(locale).labels;
  const accent = accents[talk.slug] ?? "#3DD6F5";

  return (
    <>
    <TalkView slug={talk.slug} locale={locale} />
    <ServiceFrame
      locale={locale}
      title={talk.title}
      subtitle={talk.subtitle}
      accent={accent}
      cta={getSite(locale).talkCta}
      service="talk"
    >
      <SectionBlock accent={accent} index={1} title={labels.why}>
        <Prose locale={locale} text={talk.why} />
      </SectionBlock>
      <SectionBlock accent={accent} index={2} title={labels.for} panel>
        <Prose locale={locale} text={talk.audience} />
      </SectionBlock>
      {talk.outline ? (
        <SectionBlock accent={accent} index={3} title={labels.outline}>
          <ol className="mt-3 list-decimal space-y-2 ps-5 text-lg text-muted">
            {talk.outline.map((step) => (
              <li key={step}>
                <LocaleText locale={locale} text={step} />
              </li>
            ))}
          </ol>
        </SectionBlock>
      ) : null}
      <SectionBlock accent={accent} index={talk.outline ? 4 : 3} title={labels.take}>
        <BulletList locale={locale} items={talk.take} />
      </SectionBlock>
      {talk.format ? (
        <SectionBlock accent={accent} index={talk.outline ? 5 : 4} title={labels.format} panel>
          <Prose locale={locale} text={talk.format} />
        </SectionBlock>
      ) : null}
    </ServiceFrame>
    </>
  );
}
