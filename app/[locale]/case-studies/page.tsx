import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { caseCopy } from "@/lib/case-study";
import { isLocale } from "@/lib/i18n";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const he = params.locale === "he";
  return pageMeta(
    params.locale,
    "/case-studies",
    he ? "מקרי בוחן: בניית Agentic SDLC" : "Case studies: building an Agentic SDLC",
    he
      ? "מקרי בוחן מתוך ניסיון מעשי. בלי לקוחות מומצאים ובלי מדדים שלא פורסמו."
      : "Case studies from hands-on experience. No invented customers and no unpublished metrics.",
  );
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const copy = caseCopy(locale);
  const title = locale === "he" ? "מקרי בוחן" : "Case studies";

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: "/case-studies",
          title,
          description: copy.metaDescription,
          type: "CollectionPage",
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: title, path: "/case-studies" },
          ],
        })}
      />
      <Breadcrumbs locale={locale} items={[{ href: `/${locale}/case-studies`, label: title }]} />
      <h1 className="text-4xl font-medium tracking-tight text-fg">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        {locale === "he"
          ? "תיעוד של עבודה מעשית. מה שנצפה, מה שעדיין השערה, ומה שלא נטען."
          : "A record of hands-on work. What was observed, what is still a hypothesis, and what is not claimed."}
      </p>
      <a href={`/${locale}/case-studies/agentic-sdlc`} className="mt-8 block border border-line bg-surface p-6">
        <h2 className="text-2xl font-medium text-fg">
          <LocaleText locale={locale} text={copy.h1} />
        </h2>
        <p className="mt-3 text-lg text-muted">
          <LocaleText locale={locale} text={copy.answer} />
        </p>
      </a>
    </main>
  );
}
