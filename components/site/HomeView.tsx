import { LocaleText } from "@/components/MixedText";
import { LinkedText } from "@/components/site/LinkedText";
import Booking from "@/components/Booking";
import { CaseWatch } from "@/components/site/CaseWatch";
import { TrackedLink } from "@/components/site/TrackedLink";
import { Portrait } from "@/components/site/portrait";
import { VideoSlot } from "@/components/site/VideoSlot";
import { stageColors } from "@/lib/site/paths";
import { contactHref, getSite } from "@/lib/site-copy";
import { TECHNICAL_VIDEO } from "@/lib/videos";
import { JsonLd } from "@/components/site/JsonLd";
import { FaqSection } from "@/components/site/FaqSection";
import { getFaqs } from "@/lib/faqs";
import { pageGraph, faqNode } from "@/lib/schema";
import type { Locale } from "@/lib/i18n";

const restAccents = ["#A78BFA", "#FF6A3D", "#4F7CFF"];

export function HomeView({ locale }: { locale: Locale }) {
  const copy = getSite(locale);

  return (
    <main id="content">
      <JsonLd
        data={pageGraph({
          locale,
          path: "",
          title: copy.meta.title,
          description: copy.meta.description,
          extra: [faqNode(getFaqs(locale).slice(0, 4))],
        })}
      />
      <section className="mx-auto max-w-6xl px-4 pb-2 pt-12 sm:px-6 sm:pt-20">
        <p className="font-mono text-sm text-muted">
          <LocaleText locale={locale} text={copy.hero.eyebrow} />
        </p>
        <p className="mt-3 max-w-3xl text-lg text-fg">
          <LocaleText locale={locale} text={copy.hero.identity} />
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-fg">
          <LocaleText locale={locale} text={copy.hero.title} />
        </h1>
        <p className="mt-5 max-w-2xl text-xl text-fg">
          <LocaleText locale={locale} text={copy.hero.subtitle} />
        </p>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.hero.p1} />
        </p>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.hero.p2} />
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <TrackedLink
            href={`/${locale}/talks`}
            event="cta_talks_click"
            props={{ location: "hero", locale }}
            className="inline-flex min-h-11 items-center justify-center bg-human-fill px-5 text-lg font-semibold text-on-human"
          >
            {copy.hero.primary}
          </TrackedLink>
          <TrackedLink
            href={contactHref(locale)}
            event="cta_contact_click"
            props={{ location: "hero" }}
            className="inline-flex min-h-11 items-center justify-center border border-line-strong px-5 font-semibold text-fg"
          >
            {copy.hero.secondary}
          </TrackedLink>
        </div>
        <div className="mt-10 flex h-1 w-full max-w-xs" aria-hidden="true">
          {stageColors.map((color) => (
            <span key={color} className="h-full flex-1" style={{ background: color }} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.challenges.title} />
        </h2>
        <ul className="mt-8 max-w-3xl space-y-4">
          {copy.challenges.items.map((item) => (
            <li key={item} className="border-t border-line pt-4 text-lg text-fg">
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-2xl font-medium text-fg">
          <LocaleText locale={locale} text={copy.challenges.close} />
        </p>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.ways.title}</h2>
        <article className="mt-8 border border-line bg-surface p-6 sm:p-10" style={{ borderInlineStart: "6px solid #3DD6F5" }}>
          <h3 className="text-4xl font-medium tracking-tight text-fg sm:text-5xl">
            <LocaleText locale={locale} text={copy.ways.talks.title} />
          </h3>
          <p className="mt-4 text-2xl text-fg">
            <LocaleText locale={locale} text={copy.ways.talks.question} />
          </p>
          <p className="mt-4 max-w-3xl text-lg text-muted">
            <LocaleText locale={locale} text={copy.ways.talks.body} />
          </p>
          <p className="mt-3 max-w-3xl text-lg text-muted">
            <LocaleText locale={locale} text={copy.ways.talks.fit} />
          </p>
          <TrackedLink
            href={`/${locale}${copy.ways.talks.href}`}
            event="cta_talks_click"
            props={{ location: "services", locale }}
            className="mt-6 inline-flex min-h-11 items-center bg-human-fill px-5 font-semibold text-on-human"
          >
            {copy.ways.talks.cta}
          </TrackedLink>
        </article>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {copy.ways.rest.map((item, index) => (
            <article key={item.href} className="border border-line p-5" style={{ borderTop: `4px solid ${restAccents[index]}` }}>
              <h3 className="text-2xl font-medium text-fg">
                <LocaleText locale={locale} text={item.title} />
              </h3>
              <p className="mt-3 text-lg text-fg">
                <LocaleText locale={locale} text={item.question} />
              </p>
              <p className="mt-3 text-muted">
                <LocaleText locale={locale} text={item.body} />
              </p>
              {item.extra ? (
                <p className="mt-3 text-muted">
                  <LocaleText locale={locale} text={item.extra} />
                </p>
              ) : null}
              <a href={`/${locale}${item.href}`} className="mt-5 inline-flex min-h-11 items-center font-semibold" style={{ color: restAccents[index] }}>
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="case" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.caseStudy.title} />
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.caseStudy.p1} />
        </p>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.caseStudy.p2} />
        </p>
        <p className="mt-6 max-w-2xl text-lg text-fg">
          <LocaleText locale={locale} text={copy.caseStudy.lead} />
        </p>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 ps-5 text-lg text-muted">
          {copy.caseStudy.questions.map((item) => (
            <li key={item}>
              <LocaleText locale={locale} text={item} />
            </li>
          ))}
        </ul>
        <blockquote className="mx-auto mt-12 max-w-3xl text-center text-2xl font-medium leading-snug text-fg sm:text-3xl">
          <LocaleText locale={locale} text={copy.caseStudy.quote} />
        </blockquote>
        <CaseWatch label={copy.caseStudy.videoCta} />
        <div id="case-video" className="mt-6 scroll-mt-24">
          <VideoSlot locale={locale} sources={TECHNICAL_VIDEO} variant="case" label={copy.caseStudy.videoDesc} watch />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.topics.title}</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {copy.topics.items.map((item, index) => {
            const href = [`/${locale}/ai-transformation`, `/${locale}/agentic-engineering`, `/${locale}/future-of-work`][index];
            return (
            <article key={item.title} className="border border-line bg-surface p-5" style={{ borderInlineStart: `4px solid ${["#3DD6F5", "#4F7CFF", "#B8F03A"][index]}` }}>
              <h3 className="text-xl font-medium text-fg">
                <a href={href} className="hover:underline">
                  <LocaleText locale={locale} text={item.title} />
                </a>
              </h3>
              <p className="mt-3 text-lg text-muted">
                <LocaleText locale={locale} text={item.body} />
              </p>
            </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.views.title}</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {copy.views.items.map((item) => (
            <article key={item.title}>
              <h3 className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={item.title} />
              </h3>
              <p className="mt-3 text-lg text-muted">
                <LocaleText locale={locale} text={item.body} />
              </p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {item.links.map((link) => (
                  <a
                    key={link.phrase}
                    href={link.href.startsWith("http") ? link.href : `/${locale}${link.href}`}
                    className="inline-flex min-h-11 items-center font-semibold text-human"
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <LocaleText locale={locale} text={link.phrase} />
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.audience.title}</h2>
        <ul className="mt-8 space-y-5">
          {copy.audience.items.map((item) => (
            <li key={item.label} className="border-t border-line pt-4 text-lg text-muted">
              <strong className="font-medium text-fg">
                <LocaleText locale={locale} text={item.label} />
              </strong>{" "}
              <LinkedText
                locale={locale}
                text={item.text}
                links={item.links.map((link) => ({ phrase: link.phrase, href: `/${locale}${link.href}` }))}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.articlesHome.title}</h2>
        <p className="mt-4 text-lg text-muted">{copy.articlesHome.intro}</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {copy.articlesHome.cards.map((card) => (
            <a
              key={card.question}
              href={card.href?.startsWith("http") ? card.href : `/${locale}${card.href ?? "/perspectives"}`}
              {...(card.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="block border border-line bg-surface p-5"
            >
              <p className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={card.question} />
              </p>
              <p className="mt-3 text-muted" dir={/[\u0590-\u05FF]/.test(card.title) ? "rtl" : undefined} lang={/[\u0590-\u05FF]/.test(card.title) ? "he" : undefined}>
                <LocaleText locale={locale} text={card.title} />
              </p>
            </a>
          ))}
        </div>
        <a href={`/${locale}/perspectives`} className="mt-6 inline-flex min-h-11 items-center font-semibold text-human">
          {copy.articlesHome.cta}
        </a>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <FaqSection
          locale={locale}
          title={locale === "he" ? "שאלות נפוצות" : "Frequently asked questions"}
          items={getFaqs(locale).slice(0, 4)}
        />
        <a href={`/${locale}/faq`} className="mt-6 inline-flex min-h-11 items-center font-semibold text-human">
          {locale === "he" ? "לכל השאלות" : "All questions"}
        </a>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(220px,380px)_minmax(0,1fr)]">
        <div className="relative h-80 overflow-hidden sm:h-96">
          <Portrait tone="outdoor" alt={copy.photoAlt} sizes="(min-width: 1024px) 380px, 92vw" className="object-cover object-[center_30%]" />
        </div>
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.aboutHome.title}</h2>
          <p className="mt-4 text-lg text-muted">
            <LocaleText locale={locale} text={copy.aboutHome.text} />
          </p>
          <a href={`/${locale}/about`} className="mt-6 inline-flex min-h-11 items-center font-semibold text-human">
            {copy.aboutHome.cta}
          </a>
        </div>
      </section>

      <Booking locale={locale} heading="h2" />
    </main>
  );
}
