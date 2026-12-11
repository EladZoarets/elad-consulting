import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { LinkedText } from "@/components/site/LinkedText";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

const accents = ["#3DD6F5", "#A78BFA", "#FF6A3D", "#B8F03A"];

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).talksPage;
  return pageMeta(params.locale, "/talks", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const copy = getSite(locale);
  const page = copy.talksPage;

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-medium tracking-tight text-fg">{page.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        <LocaleText locale={locale} text={page.intro} />
      </p>
      <div className="mt-10 border-t border-line">
        {copy.talks.map((talk, index) => (
          <article
            key={talk.slug}
            className="border-b border-line py-8"
            style={{ borderInlineStart: `4px solid ${accents[index]}` }}
          >
            <div className="ps-5">
              <h2 className="text-3xl font-medium tracking-tight text-fg">
                <LocaleText locale={locale} text={talk.title} />
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-muted">
                <LocaleText locale={locale} text={talk.subtitle} />
              </p>
              <a
                href={`/${locale}/talks/${talk.slug}`}
                className="mt-5 inline-flex min-h-11 items-center font-semibold"
                style={{ color: accents[index] }}
              >
                {page.details}
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-lg text-muted">
        <LinkedText
          locale={locale}
          text={page.bottom}
          links={[{ phrase: page.bottomLink.phrase, href: `/${locale}${page.bottomLink.href}` }]}
        />
      </p>
    </main>
  );
}
