import { notFound } from "next/navigation";
import { LocaleText } from "@/components/MixedText";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { TrackedLink } from "@/components/site/TrackedLink";
import { Portrait } from "@/components/site/portrait";
import { isLocale } from "@/lib/i18n";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { PERSON } from "@/lib/site";
import { contactHref, getSite } from "@/lib/site-copy";

export function generateMetadata({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return {};
  const page = getSite(params.locale).about;
  return pageMeta(params.locale, "/about", page.metaTitle, page.metaDescription);
}

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const copy = getSite(locale);
  const page = copy.about;

  return (
    <main id="content" className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(220px,360px)_minmax(0,1fr)]">
      <JsonLd
        data={pageGraph({
          locale,
          path: "/about",
          title: page.metaTitle,
          description: page.metaDescription,
          type: "AboutPage",
          crumbs: [
            { name: locale === "he" ? "בית" : "Home", path: "" },
            { name: locale === "he" ? "אודות" : "About", path: "/about" },
          ],
          extra: [
            {
              "@type": "ProfilePage",
              mainEntity: { "@id": "https://elad-consulting.com/#person" },
            },
          ],
        })}
      />
      <div className="relative h-80 overflow-hidden sm:h-[28rem]">
        <Portrait tone="wall" alt={copy.photoAlt} sizes="(min-width: 1024px) 360px, 92vw" priority className="object-cover object-[center_18%]" />
      </div>
      <div>
        <Breadcrumbs locale={locale} items={[{ href: `/${locale}/about`, label: locale === "he" ? "אודות" : "About" }]} />
        <h1 className="max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] font-medium leading-[1.12] tracking-tight text-fg">
          <LocaleText locale={locale} text={page.title} />
        </h1>
        {page.bio.map((paragraph) => (
          <p key={paragraph} className="mt-4 max-w-2xl text-lg text-fg">
            <LocaleText locale={locale} text={paragraph} />
          </p>
        ))}
        {page.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-4 max-w-2xl text-lg text-muted">
            <LocaleText locale={locale} text={paragraph} />
          </p>
        ))}
        {page.sections.map((section) => (
          <section key={section.title} className="mt-8 max-w-2xl">
            <h2 className="text-2xl font-medium text-fg">
              <LocaleText locale={locale} text={section.title} />
            </h2>
            <p className="mt-3 text-lg text-muted">
              <LocaleText locale={locale} text={section.body} />
            </p>
          </section>
        ))}
        <section className="mt-8 max-w-2xl">
          <h2 className="text-2xl font-medium text-fg">{locale === "he" ? "יצירת קשר" : "Contact"}</h2>
          <p className="mt-3 text-lg text-muted">
            {locale === "he" ? "אפשר לכתוב אל " : "You can write to "}
            <a href={`mailto:${PERSON.email}`} className="text-fg underline-offset-4 hover:underline">
              {PERSON.email}
            </a>
            {locale === "he" ? " או למלא את הטופס." : " or use the contact form."}
          </p>
        </section>
        <TrackedLink
          href={contactHref(locale)}
          event="cta_contact_click"
          props={{ location: "about" }}
          className="mt-8 inline-flex min-h-11 items-center bg-human-fill px-5 font-semibold text-on-human"
        >
          {page.cta}
        </TrackedLink>
      </div>
    </main>
  );
}
