import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { writingHref } from "@/lib/articles";
import { isLocale } from "@/lib/i18n";
import { articleCopy, clusterLabels, knowledgeArticles, unpublishedNotes } from "@/lib/knowledge";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site-copy";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).perspectives;
  return pageMeta(params.locale, "/perspectives", page.metaTitle, page.metaDescription);
}

export default function Page({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams?: { q?: string; cluster?: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const page = getSite(locale).perspectives;
  const query = (searchParams?.q ?? "").trim().toLowerCase();
  const cluster = searchParams?.cluster ?? "";
  const articles = knowledgeArticles.filter((article) => {
    const copy = articleCopy(article, locale);
    const matchesQuery =
      !query ||
      copy.title.toLowerCase().includes(query) ||
      copy.question.toLowerCase().includes(query) ||
      copy.summary.toLowerCase().includes(query);
    const matchesCluster = !cluster || article.clusters.includes(cluster as (typeof article.clusters)[number]);
    return matchesQuery && matchesCluster;
  });

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: "/perspectives",
          title: page.metaTitle,
          description: page.metaDescription,
          type: "CollectionPage",
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: page.title, path: "/perspectives" },
          ],
          extra: [
            {
              "@type": "ItemList",
              itemListElement: knowledgeArticles.map((article, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `https://elad-consulting.com/${locale}/perspectives/${article.slug}`,
                name: articleCopy(article, locale).title,
              })),
            },
          ],
        })}
      />
      <Breadcrumbs locale={locale} items={[{ href: `/${locale}/perspectives`, label: page.title }]} />
      <h1 className="text-4xl font-medium tracking-tight text-fg">{page.title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        {locale === "he"
          ? "מאמרים שכתבתי על AI Transformation, Agentic Engineering ועתיד העבודה. כל עמוד באתר מסכם את המאמר ומקשר למקור."
          : "Articles I wrote on AI Transformation, Agentic Engineering and the future of work. Each page on this site summarizes the article and links to the source."}
      </p>
      <form className="mt-8 flex flex-col gap-3 sm:flex-row" method="get">
        <label className="sr-only" htmlFor="q">
          {locale === "he" ? "חיפוש" : "Search"}
        </label>
        <input
          id="q"
          name="q"
          defaultValue={searchParams?.q ?? ""}
          placeholder={locale === "he" ? "חיפוש במאמרים" : "Search articles"}
          className="min-h-11 flex-1 border border-line-strong bg-surface-2 px-4 text-fg"
        />
        <label className="sr-only" htmlFor="cluster">
          {locale === "he" ? "נושא" : "Topic"}
        </label>
        <select
          id="cluster"
          name="cluster"
          defaultValue={cluster}
          className="min-h-11 border border-line-strong bg-surface-2 px-4 text-fg"
        >
          <option value="">{locale === "he" ? "כל הנושאים" : "All topics"}</option>
          {Object.entries(clusterLabels[locale]).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button type="submit" className="inline-flex min-h-11 items-center justify-center bg-human-fill px-5 font-semibold text-on-human">
          {locale === "he" ? "סינון" : "Filter"}
        </button>
      </form>
      <ul className="mt-10 space-y-4">
        {articles.map((article) => {
          const copy = articleCopy(article, locale);
          return (
            <li key={article.slug}>
              <a href={`/${locale}/perspectives/${article.slug}`} className="block border border-line bg-surface p-5">
                <p className="text-xl font-medium text-fg">
                  <LocaleText locale={locale} text={copy.question} />
                </p>
                <p className="mt-2 text-muted">
                  <LocaleText locale={locale} text={copy.title} />
                </p>
                <p className="mt-3 text-sm text-muted">
                  {article.published}
                  {article.clusters.map((item) => ` · ${clusterLabels[locale][item]}`).join("")}
                </p>
              </a>
            </li>
          );
        })}
      </ul>
      {articles.length === 0 ? (
        <p className="mt-8 text-lg text-muted">{locale === "he" ? "לא נמצאו מאמרים לסינון הזה." : "No articles match this filter."}</p>
      ) : null}
      <section className="mt-12">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "כתיבה נוספת" : "More writing"}</h2>
        <ul className="mt-4 space-y-2">
          {unpublishedNotes.map((note) => (
            <li key={note.href}>
              <a href={note.href} target="_blank" rel="noopener noreferrer" className="text-human underline decoration-human/50 underline-offset-4">
                {locale === "he" ? note.titleHe : note.titleEn}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <a href={writingHref} className="mt-8 inline-flex min-h-11 items-center font-semibold text-human" target="_blank" rel="noopener noreferrer">
        {page.cta}
      </a>
    </main>
  );
}
