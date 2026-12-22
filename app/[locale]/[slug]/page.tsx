import { notFound } from "next/navigation";
import { TopicView } from "@/components/site/TopicView";
import { isLocale, locales } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { isTopicSlug, topicBySlug, topicCopy, topicSlugs } from "@/lib/topics";

export function generateStaticParams() {
  return locales.flatMap((locale) => topicSlugs.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale) || !isTopicSlug(params.slug)) return {};
  const topic = topicBySlug(params.slug);
  if (!topic) return {};
  const copy = topicCopy(topic, params.locale);
  return pageMeta(params.locale, `/${topic.slug}`, copy.metaTitle, copy.metaDescription);
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale) || !isTopicSlug(params.slug)) notFound();
  const topic = topicBySlug(params.slug);
  if (!topic) notFound();
  return <TopicView locale={params.locale} topic={topic} />;
}
