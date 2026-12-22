import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { RelatedLinks } from "@/components/site/RelatedLinks";
import { isLocale, locales } from "@/lib/i18n";
import { articleBySlug, articleCopy, clusterLabels, knowledgeArticles } from "@/lib/knowledge";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { PERSON_ID } from "@/lib/site";
import { getSite } from "@/lib/site-copy";
import { topicBySlug, topicCopy } from "@/lib/topics";

export function generateStaticParams() {
  return locales.flatMap((locale) => knowledgeArticles.map((article) => ({ locale, slug: article.slug })));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) return {};
  const article = articleBySlug(params.slug);
  if (!article) return {};
  const copy = articleCopy(article, params.locale);
  return pageMeta(params.locale, `/perspectives/${article.slug}`, `${copy.title} | Elad Zoarets`, copy.summary, {
    type: "article",
    publishedTime: article.published,
    modifiedTime: article.modified,
  });
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const article = articleBySlug(params.slug);
  if (!article) notFound();
  const copy = articleCopy(article, locale);
  const talks = getSite(locale).talks.filter((talk) => article.relatedTalks.includes(talk.slug));
  const topics = article.relatedTopics
    .map((slug) => topicBySlug(slug))
    .filter((topic): topic is NonNullable<typeof topic> => Boolean(topic));

  return (
    <main id="content" className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: `/perspectives/${article.slug}`,
          title: copy.title,
          description: copy.summary,
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: locale === "he" ? "נקודות מבט" : "Perspectives", path: "/perspectives" },
            { name: copy.title, path: `/perspectives/${article.slug}` },
          ],
          extra: [
            {
              "@type": "Article",
              headline: copy.title,
              description: copy.summary,
              datePublished: article.published,
              dateModified: article.modified,
              inLanguage: locale,
              author: { "@id": PERSON_ID },
              publisher: { "@id": PERSON_ID },
              mainEntityOfPage: `https://elad-consulting.com/${locale}/perspectives/${article.slug}`,
              ...(article.sourceUrl ? { sameAs: article.sourceUrl } : {}),
            },
          ],
        })}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { href: `/${locale}/perspectives`, label: locale === "he" ? "נקודות מבט" : "Perspectives" },
          { href: `/${locale}/perspectives/${article.slug}`, label: copy.title },
        ]}
      />
      <p className="text-sm text-muted">
        {locale === "he" ? "מאת אלעד זוארץ" : "By Elad Zoarets"} · {article.published}
        {article.modified !== article.published ? ` · ${locale === "he" ? "עודכן" : "Updated"} ${article.modified}` : ""}
      </p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] tracking-tight text-fg">
        <LocaleText locale={locale} text={copy.title} />
      </h1>
      <p className="mt-4 text-xl text-fg">
        <LocaleText locale={locale} text={copy.question} />
      </p>
      <p className="mt-6 text-lg text-muted">
        <LocaleText locale={locale} text={copy.summary} />
      </p>
      <section className="mt-10">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "עיקרי הדברים" : "Main insights"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.insights.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-8 text-sm text-muted">
        {article.clusters.map((cluster) => clusterLabels[locale][cluster]).join(" · ")}
      </p>
      {article.sourceUrl ? (
        <p className="mt-6">
          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-human">
            {locale === "he" ? "לקריאת המאמר המלא במקור" : "Read the full article at the source"}
          </a>
        </p>
      ) : (
        <p className="mt-6 text-muted">
          {locale === "he"
            ? "לא נמצא קישור ציבורי מאומת למאמר המלא."
            : "No confirmed public URL for the full article was found."}
        </p>
      )}
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "הרצאות קשורות" : "Related talks"}
        links={talks.map((talk) => ({ href: `/${locale}/talks/${talk.slug}`, label: talk.title }))}
      />
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "נושאים קשורים" : "Related topics"}
        links={topics.map((topic) => ({ href: `/${locale}/${topic.slug}`, label: topicCopy(topic, locale).h1 }))}
      />
      <p className="mt-10">
        <a href={`/${locale}/about`} className="font-semibold text-human">
          {locale === "he" ? "על המחבר" : "About the author"}
        </a>
      </p>
    </main>
  );
}
