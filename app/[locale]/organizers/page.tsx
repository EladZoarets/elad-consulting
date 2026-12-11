import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { CopyBio } from "@/components/site/CopyBio";
import { ServiceFrame } from "@/components/site/ServiceFrame";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

const accent = "#3DD6F5";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).organizers;
  return pageMeta(params.locale, "/organizers", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).organizers;
  const talks = getSite(locale).talks;

  return (
    <ServiceFrame locale={locale} title={page.title} accent={accent} cta={page.cta} service="talk">
      <p className="mt-4 max-w-2xl text-lg text-muted">
        <LocaleText locale={locale} text={page.intro} />
      </p>
      <div className="mt-8 space-y-4">
        <CopyBio locale={locale} label={page.shortLabel} text={page.shortBio} copyLabel={page.copy} />
        <CopyBio locale={locale} label={page.longLabel} text={page.longBio} copyLabel={page.copy} />
      </div>
      <section className="mt-10 max-w-2xl">
        <h2 className="text-2xl font-medium text-fg">{page.topicsLabel}</h2>
        <ul className="mt-3 space-y-2 text-lg">
          {talks.map((talk) => (
            <li key={talk.slug}>
              <a href={`/${locale}/talks/${talk.slug}`} className="text-human underline decoration-human/50 underline-offset-4">
                <LocaleText locale={locale} text={talk.title} />
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-8 max-w-2xl">
        <h2 className="text-2xl font-medium text-fg">{page.formatsLabel}</h2>
        <p className="mt-3 text-lg text-muted">
          <LocaleText locale={locale} text={page.formats} />
        </p>
      </section>
    </ServiceFrame>
  );
}
