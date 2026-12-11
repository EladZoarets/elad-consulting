import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { ArticleLink } from "@/components/site/ArticleLink";
import { articles, writingHref } from "@/lib/articles";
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
      <p className="mt-4 max-w-3xl text-lg text-muted">
        <LocaleText locale={locale} text={page.intro} />
      </p>
      <ul className="mt-10 space-y-4">
        {articles.map((article) => (
          <li key={article.title}>
            <ArticleLink title={article.title} href={article.href} />
          </li>
        ))}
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
