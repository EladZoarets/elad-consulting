import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqSection } from "@/components/site/FaqSection";
import { JsonLd } from "@/components/site/JsonLd";
import { PageView } from "@/components/site/PageView";
import { RelatedLinks } from "@/components/site/RelatedLinks";
import { articlesForTopic, articleCopy } from "@/lib/knowledge";
import { pageGraph, faqNode } from "@/lib/schema";
import { contactHref, getSite } from "@/lib/site-copy";
import { topicCopy, topicBySlug, type TopicPage } from "@/lib/topics";
import type { Locale } from "@/lib/i18n";

export function TopicView({ locale, topic }: { locale: Locale; topic: TopicPage }) {
  const copy = topicCopy(topic, locale);
  const site = getSite(locale);
  const talks = site.talks.filter((talk) => topic.relatedTalks.includes(talk.slug));
  const articles = articlesForTopic(topic.slug);
  const relatedTopics = topic.relatedTopics
    .map((slug) => topicBySlug(slug))
    .filter((item): item is TopicPage => Boolean(item));
  const faqTitle = locale === "he" ? "שאלות נפוצות" : "Frequently asked questions";
  const homeLabel = locale === "he" ? copy.h1 : copy.h1;

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: `/${topic.slug}`,
          title: copy.metaTitle,
          description: copy.metaDescription,
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: copy.h1, path: `/${topic.slug}` },
          ],
          extra: [
            {
              "@type": "Service",
              name: copy.h1,
              description: copy.answer,
              provider: { "@id": "https://elad-consulting.com/#person" },
              areaServed: "IL",
            },
            faqNode(copy.faqs),
          ],
        })}
      />
      <PageView event="topic_view" props={{ slug: topic.slug, locale }} />
      <Breadcrumbs locale={locale} items={[{ href: `/${locale}/${topic.slug}`, label: homeLabel }]} />
      <p className="font-mono text-sm text-muted">
        {locale === "he" ? "אלעד זוארץ" : "Elad Zoarets"}
      </p>
      <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-[1.12] tracking-tight text-fg">
        <LocaleText locale={locale} text={copy.h1} />
      </h1>
      <p className="mt-5 max-w-3xl text-xl text-fg">
        <LocaleText locale={locale} text={copy.answer} />
      </p>
      {copy.sections.map((section) => (
        <section key={section.title} className="mt-10 max-w-3xl">
          <h2 className="text-2xl font-medium text-fg">
            <LocaleText locale={locale} text={section.title} />
          </h2>
          <p className="mt-3 text-lg text-muted">
            <LocaleText locale={locale} text={section.body} />
          </p>
        </section>
      ))}
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "אתגרים ארגוניים" : "Organizational challenges"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.challenges.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "הניסיון שלי" : "My relevant experience"}</h2>
        <p className="mt-3 text-lg text-muted">
          <LocaleText locale={locale} text={copy.experience} />
        </p>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "איך אני עובד" : "How I work"}</h2>
        <ol className="mt-4 list-decimal space-y-2 ps-5 text-lg text-muted">
          {copy.method.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "למי זה מיועד" : "Who this is for"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.audience.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "מה לוקחים מכאן" : "What you can take away"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.outcomes.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "הרצאות קשורות" : "Related talks"}
        links={talks.map((talk) => ({ href: `/${locale}/talks/${talk.slug}`, label: talk.title }))}
      />
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "מאמרים קשורים" : "Related articles"}
        links={articles.map((article) => ({
          href: `/${locale}/perspectives/${article.slug}`,
          label: articleCopy(article, locale).title,
        }))}
      />
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "נושאים משלימים" : "Related topics"}
        links={relatedTopics.map((item) => ({
          href: `/${locale}/${item.slug}`,
          label: topicCopy(item, locale).h1,
        }))}
      />
      <FaqSection locale={locale} title={faqTitle} items={copy.faqs} />
      <p className="mt-12">
        <a
          href={contactHref(locale, topic.service)}
          className="inline-flex min-h-11 items-center bg-human-fill px-5 font-semibold text-on-human"
        >
          {locale === "he" ? "לשיחה קצרה" : "Let's talk"}
        </a>
      </p>
    </main>
  );
}
