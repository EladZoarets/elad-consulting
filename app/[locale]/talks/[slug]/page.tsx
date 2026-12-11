import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { AccentHeading, BulletList, Prose } from "@/components/site/Blocks";
import { ServiceFrame } from "@/components/site/ServiceFrame";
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
    <ServiceFrame
      locale={locale}
      title={talk.title}
      subtitle={talk.subtitle}
      accent={accent}
      cta={getSite(locale).talkCta}
      service="talk"
    >
      <section className="mt-10 max-w-2xl">
        <AccentHeading accent={accent}>{labels.why}</AccentHeading>
        <Prose locale={locale} text={talk.why} />
      </section>
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.for}</AccentHeading>
        <Prose locale={locale} text={talk.audience} />
      </section>
      {talk.outline ? (
        <section className="mt-8 max-w-2xl">
          <AccentHeading accent={accent}>{labels.outline}</AccentHeading>
          <ol className="mt-3 list-decimal space-y-2 ps-5 text-lg text-muted">
            {talk.outline.map((step) => (
              <li key={step}>
                <LocaleText locale={locale} text={step} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <section className="mt-8 max-w-2xl">
        <AccentHeading accent={accent}>{labels.take}</AccentHeading>
        <BulletList locale={locale} items={talk.take} />
      </section>
      {talk.format ? (
        <section className="mt-8 max-w-2xl">
          <AccentHeading accent={accent}>{labels.format}</AccentHeading>
          <Prose locale={locale} text={talk.format} />
        </section>
      ) : null}
    </ServiceFrame>
  );
}
