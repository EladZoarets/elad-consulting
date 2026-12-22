import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqSection } from "@/components/site/FaqSection";
import { JsonLd } from "@/components/site/JsonLd";
import { getFaqs } from "@/lib/faqs";
import { isLocale } from "@/lib/i18n";
import { faqNode, pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { contactHref } from "@/lib/site-copy";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const he = params.locale === "he";
  return pageMeta(
    params.locale,
    "/faq",
    he ? "שאלות נפוצות על אלעד זוארץ, הרצאות והטמעת AI" : "FAQ: Elad Zoarets, talks and AI transformation",
    he
      ? "תשובות קצרות על מי הוא אלעד זוארץ, על מה הוא מרצה, מהו Agentic SDLC ואיך מזמינים הרצאה."
      : "Short answers about who Elad Zoarets is, what he speaks about, what an Agentic SDLC is, and how to book a talk.",
  );
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const faqs = getFaqs(locale);
  const title = locale === "he" ? "שאלות נפוצות" : "Frequently asked questions";
  const description =
    locale === "he"
      ? "תשובות קצרות על מי הוא אלעד זוארץ, על מה הוא מרצה, מהו Agentic SDLC ואיך מזמינים הרצאה."
      : "Short answers about who Elad Zoarets is, what he speaks about, what an Agentic SDLC is, and how to book a talk.";

  return (
    <main id="content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: "/faq",
          title,
          description,
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: title, path: "/faq" },
          ],
          extra: [faqNode(faqs)],
        })}
      />
      <Breadcrumbs locale={locale} items={[{ href: `/${locale}/faq`, label: title }]} />
      <h1 className="text-4xl font-medium tracking-tight text-fg">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        {locale === "he"
          ? "תשובות ישירות לשאלות שעולות כשמחפשים מרצה, יועץ או מומחה להטמעת AI."
          : "Direct answers to questions people ask when looking for a speaker, advisor or AI transformation expert."}
      </p>
      <FaqSection locale={locale} title={locale === "he" ? "תשובות" : "Answers"} items={faqs} />
      <p className="mt-10">
        <a href={contactHref(locale)} className="inline-flex min-h-11 items-center bg-human-fill px-5 font-semibold text-on-human">
          {locale === "he" ? "לשיחה קצרה" : "Let's talk"}
        </a>
      </p>
    </main>
  );
}
