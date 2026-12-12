import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { writingHref } from "@/lib/articles";
import { isLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).perspectives;
  return pageMeta(params.locale, "/perspectives", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).perspectives;

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-medium tracking-tight text-fg">{page.title}</h1>
      <ul className="mt-10 space-y-4">
        {page.articles.map((article) => {
          const hebrewTitle = /[\u0590-\u05FF]/.test(article.title);
          const title = (
            <p className="mt-2 text-muted" dir={hebrewTitle ? "rtl" : "ltr"} lang={hebrewTitle ? "he" : "en"}>
              <LocaleText locale={locale} text={article.title} />
            </p>
          );
          const body = (
            <>
              <p className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={article.question} />
              </p>
              {title}
            </>
          );
          return (
            <li key={article.question}>
              {article.href ? (
                <a href={article.href} target="_blank" rel="noopener noreferrer" className="block border border-line bg-surface p-5">
                  {body}
                </a>
              ) : (
                <div className="border border-line bg-surface p-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <a
        href={writingHref}
        className="mt-8 inline-flex min-h-11 items-center font-semibold text-human"
        target="_blank"
        rel="noopener noreferrer"
      >
        {page.cta}
      </a>
    </main>
  );
}
