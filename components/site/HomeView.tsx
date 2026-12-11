import { LocaleText } from "@/components/MixedText";
import Booking from "@/components/Booking";
import { ArticleLink } from "@/components/site/ArticleLink";
import { LinkedText } from "@/components/site/LinkedText";
import { Portrait } from "@/components/site/portrait";
import { VideoSlot } from "@/components/site/VideoSlot";
import { homeArticles } from "@/lib/articles";
import { stageColors } from "@/lib/site/paths";
import { contactHref, getSite } from "@/lib/site-copy";
import { HERO_TALKING_CAPTIONS, HERO_TALKING_VIDEO, heroVideoSources, TECHNICAL_VIDEO } from "@/lib/videos";
import type { Locale } from "@/lib/i18n";

const wayAccents = ["#3DD6F5", "#A78BFA", "#FF6A3D", "#4F7CFF"];
const topicAccents = ["#3DD6F5", "#4F7CFF", "#B8F03A"];

export function HomeView({ locale }: { locale: Locale }) {
  const copy = getSite(locale);
  const talkingCaptions = HERO_TALKING_VIDEO ? HERO_TALKING_CAPTIONS[locale] : undefined;

  return (
    <main id="content">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
        <p className="font-mono text-sm text-muted">
          <LocaleText locale={locale} text={copy.hero.eyebrow} />
        </p>
        <h1 className="mt-4 max-w-4xl text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-fg">
          <LocaleText locale={locale} text={copy.hero.title} />
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.hero.p1} />
        </p>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.hero.p2} />
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#services" className="inline-flex min-h-11 items-center justify-center bg-human-fill px-5 font-semibold text-on-human">
            {copy.hero.primary}
          </a>
          <a
            href={contactHref(locale)}
            className="inline-flex min-h-11 items-center justify-center border border-line-strong px-5 font-semibold text-fg"
          >
            {copy.hero.secondary}
          </a>
        </div>
        <div className="mt-6 flex h-1 w-full max-w-xs" aria-hidden="true">
          {stageColors.map((color) => (
            <span key={color} className="h-full flex-1" style={{ background: color }} />
          ))}
        </div>
        <div className="mt-8">
          <VideoSlot
            locale={locale}
            sources={heroVideoSources()}
            variant="hero"
            label={copy.video.heroLabel}
            lines={talkingCaptions?.lines}
            endCard={talkingCaptions?.end}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.change.title} />
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.change.intro} />
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {copy.change.points.map((point, index) => (
            <article key={point.lead} className="border-t-4 pt-4" style={{ borderTopColor: topicAccents[index] }}>
              <h3 className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={point.lead} />
              </h3>
              <p className="mt-3 text-lg text-muted">
                <LocaleText locale={locale} text={point.body} />
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-lg text-fg">
          <LocaleText locale={locale} text={copy.change.close} />
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.topics.title} />
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {copy.topics.items.map((item, index) => (
            <article key={item.title} className="border border-line bg-surface p-5" style={{ borderInlineStart: `4px solid ${topicAccents[index]}` }}>
              <h3 className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={item.title} />
              </h3>
              <p className="mt-3 text-lg text-muted">
                <LocaleText locale={locale} text={item.body} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.ways.title} />
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.ways.intro} />
        </p>
        <div className="mt-8 border-t border-line">
          {copy.ways.items.map((item, index) => (
            <article
              key={item.href}
              className="grid gap-4 border-b border-line py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
              style={{ borderInlineStart: `4px solid ${wayAccents[index]}` }}
            >
              <div className="ps-5">
                <h3 className="text-3xl font-medium tracking-tight text-fg">
                  <LocaleText locale={locale} text={item.title} />
                </h3>
                <p className="mt-3 max-w-2xl text-lg text-muted">
                  <LocaleText locale={locale} text={item.body} />
                </p>
              </div>
              <a
                href={`/${locale}${item.href}`}
                className="ms-5 inline-flex min-h-11 items-center font-semibold lg:ms-0"
                style={{ color: wayAccents[index] }}
              >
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
          <LocaleText locale={locale} text={copy.caseStudy.text} />
        </p>
        <a href="#case-video" className="mt-6 inline-flex min-h-11 items-center font-semibold text-human">
          {copy.caseStudy.cta}
        </a>
        <div id="case-video" className="mt-6 scroll-mt-24">
          <VideoSlot locale={locale} sources={TECHNICAL_VIDEO} variant="case" label={copy.video.caseLabel} lines={copy.video.caseLines} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.why.title}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {copy.why.items.map((item) => (
            <article key={item.lead}>
              <h3 className="text-xl font-medium text-fg">
                <LocaleText locale={locale} text={item.lead} />
              </h3>
              <p className="mt-2 text-lg text-muted">
                <LocaleText locale={locale} text={item.body} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.audience.title}</h2>
        <ul className="mt-8 space-y-6">
          {copy.audience.items.map((item) => (
            <li key={item.label} className="border-t border-line pt-5">
              <p className="text-lg text-muted">
                <strong className="font-medium text-fg">
                  <LocaleText locale={locale} text={item.label} />
                </strong>{" "}
                <LinkedText
                  locale={locale}
                  text={item.text}
                  links={item.links.map((link) => ({ phrase: link.phrase, href: `/${locale}${link.href}` }))}
                />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          <LocaleText locale={locale} text={copy.perspectivesHome.title} />
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          <LocaleText locale={locale} text={copy.perspectivesHome.intro} />
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {homeArticles.map((article) => (
            <ArticleLink key={article.title} title={article.title} href={article.href} />
          ))}
        </div>
        <a href={`/${locale}/perspectives`} className="mt-6 inline-flex min-h-11 items-center font-semibold text-human">
          {copy.perspectivesHome.cta}
        </a>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(220px,380px)_minmax(0,1fr)]">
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
