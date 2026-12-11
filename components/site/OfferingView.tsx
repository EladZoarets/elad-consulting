import { LocaleText } from "@/components/MixedText";
import { Lines } from "@/components/site/Lines";
import { Portrait, StageStill } from "@/components/site/portrait";
import { getLab, type Offering } from "@/lib/lab/catalog";
import { offeringAccent } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";

export function OfferingView({ locale, item }: { locale: Locale; item: Offering }) {
  const copy = getLab(locale);
  const accent = offeringAccent[item.slug];
  const bookHref = `/${locale}#booking`;

  return (
    <main id="content" className="pb-24 lg:pb-16">
      <article className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
        <div>
          <p className="text-sm" style={{ color: accent }}>
            {item.kind}
            <span aria-hidden="true"> · </span>
            {item.duration}
          </p>
          <h1 className="mt-3 max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.08] tracking-tight text-fg">
            <Lines lines={item.lines} />
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            <LocaleText locale={locale} text={item.promise} />
          </p>
          <div className="relative mt-8 h-72 max-w-xl overflow-hidden sm:h-96">
            <Portrait
              tone="wall"
              alt={copy.portraitAlt}
              sizes="(min-width: 1024px) 560px, 92vw"
              priority
              className="object-cover object-[center_18%]"
            />
          </div>
          <blockquote className="mt-8 max-w-xl text-2xl font-medium leading-snug text-fg">
            <LocaleText locale={locale} text={item.pull} />
          </blockquote>
          <section className="mt-10 max-w-2xl">
            <h2 className="flex items-center gap-3 text-2xl font-medium text-fg">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden="true" />
              {copy.forHeading}
            </h2>
            <p className="mt-3 text-lg text-muted">
              <LocaleText locale={locale} text={item.audience} />
            </p>
          </section>
          <section className="mt-8 max-w-2xl">
            <h2 className="flex items-center gap-3 text-2xl font-medium text-fg">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden="true" />
              {copy.homeHeading}
            </h2>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-lg text-muted">
              {item.takeaways.map((point) => (
                <li key={point}>
                  <LocaleText locale={locale} text={point} />
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-8 max-w-2xl">
            <h2 className="flex items-center gap-3 text-2xl font-medium text-fg">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: accent }} aria-hidden="true" />
              {copy.structureHeading}
            </h2>
            <ol className="mt-3 space-y-3">
              {item.structure.map((step) => (
                <li key={step.label}>
                  <span className="block font-medium text-fg">
                    <LocaleText locale={locale} text={step.label} />
                  </span>
                  <span className="text-muted">
                    <LocaleText locale={locale} text={step.detail} />
                  </span>
                </li>
              ))}
            </ol>
          </section>
          <figure className="mt-10 flex items-end gap-3">
            <StageStill alt={copy.stageAlt} className="h-auto w-[168px] max-w-full" />
            <figcaption className="text-sm text-muted">{copy.onStage}</figcaption>
          </figure>
          <p className="mt-8">
            <a href={`/${locale}#catalog`} className="text-muted underline-offset-4 hover:text-fg hover:underline">
              {copy.back}
            </a>
          </p>
        </div>
        <aside className="hidden border-t-4 ps-5 lg:sticky lg:top-24 lg:block" style={{ borderTopColor: accent }}>
          <p className="text-xl font-medium leading-snug text-fg">
            <Lines lines={item.lines} />
          </p>
          <p className="mt-4 text-sm text-muted">
            <LocaleText locale={locale} text={item.audience} />
          </p>
          <p className="mt-2 text-sm text-muted">{item.duration}</p>
          <p className="mt-4 text-sm text-fg">
            <LocaleText locale={locale} text={item.home} />
          </p>
          <a href={bookHref} className="mt-6 inline-flex min-h-11 items-center bg-human-fill px-4 font-semibold text-on-human">
            {copy.bookTalk}
          </a>
        </aside>
      </article>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 bg-bg p-3 lg:hidden" style={{ borderTopColor: accent }}>
        <a href={bookHref} className="flex min-h-11 items-center justify-center bg-human-fill font-semibold text-on-human">
          {copy.bookTalk}
        </a>
      </div>
    </main>
  );
}
