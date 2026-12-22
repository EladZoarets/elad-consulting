import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { RelatedLinks } from "@/components/site/RelatedLinks";
import { caseCopy, caseStudySlug } from "@/lib/case-study";
import { isLocale, locales } from "@/lib/i18n";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { contactHref } from "@/lib/site-copy";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale, slug: caseStudySlug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale) || params.slug !== caseStudySlug) return {};
  const copy = caseCopy(params.locale);
  return pageMeta(params.locale, `/case-studies/${caseStudySlug}`, copy.metaTitle, copy.metaDescription);
}

export default function Page({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale) || params.slug !== caseStudySlug) notFound();
  const locale = params.locale;
  const copy = caseCopy(locale);

  return (
    <main id="content" className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd
        data={pageGraph({
          locale,
          path: `/case-studies/${caseStudySlug}`,
          title: copy.metaTitle,
          description: copy.metaDescription,
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: locale === "he" ? "מקרי בוחן" : "Case studies", path: "/case-studies" },
            { name: copy.h1, path: `/case-studies/${caseStudySlug}` },
          ],
        })}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { href: `/${locale}/case-studies`, label: locale === "he" ? "מקרי בוחן" : "Case studies" },
          { href: `/${locale}/case-studies/${caseStudySlug}`, label: copy.h1 },
        ]}
      />
      <p className="text-sm text-muted">{locale === "he" ? "אלעד זוארץ" : "Elad Zoarets"}</p>
      <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] tracking-tight text-fg">
        <LocaleText locale={locale} text={copy.h1} />
      </h1>
      <p className="mt-5 text-xl text-fg">
        <LocaleText locale={locale} text={copy.answer} />
      </p>
      {copy.sections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-2xl font-medium text-fg">
            <LocaleText locale={locale} text={section.title} />
          </h2>
          <p className="mt-3 text-lg text-muted">
            <LocaleText locale={locale} text={section.body} />
          </p>
        </section>
      ))}
      <section className="mt-10">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "מה נצפה" : "What was observed"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.observed.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "השערות" : "Hypotheses"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.hypotheses.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "מה לא נטען כאן" : "What is not claimed here"}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.notClaimed.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
      </section>
      <RelatedLinks
        locale={locale}
        title={locale === "he" ? "המשך קריאה" : "Continue reading"}
        links={[
          { href: `/${locale}/agentic-sdlc`, label: locale === "he" ? "על Agentic SDLC" : "About Agentic SDLC" },
          { href: `/${locale}/perspectives/building-an-agentic-sdlc`, label: "Building an Agentic SDLC" },
          { href: `/${locale}/talks/human-orchestrator`, label: "The Human Orchestrator" },
          { href: `/${locale}/programs`, label: locale === "he" ? "תוכניות הטמעה" : "Adoption programs" },
        ]}
      />
      <p className="mt-10">
        <a href={contactHref(locale, "program")} className="inline-flex min-h-11 items-center bg-human-fill px-5 font-semibold text-on-human">
          {locale === "he" ? "לשיחה על הטמעה" : "Talk about adoption"}
        </a>
      </p>
    </main>
  );
}
