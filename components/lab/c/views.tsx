import MixedText from "@/components/MixedText";
import { Factory } from "@/components/lab/c/factory";
import { Lines } from "@/components/lab/lines";
import { Portrait, StageStill } from "@/components/lab/portrait";
import { getLab, offeringBySlug, type Offering } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";

function Mast({ locale, path }: { locale: Locale; path: string }) {
  const copy = getLab(locale);
  return (
    <header className="c-mast">
      <a href={`/${locale}/lab/c`}>{copy.name}</a>
      <nav>
        <a href={`/${locale}/lab/c#catalog`}>{copy.catalogHeading}</a>
        <a href={`/${copy.otherLocale}${path}`} hrefLang={copy.otherLocale}>
          {copy.otherLanguage}
        </a>
        <a className="c-book" href={`/${locale}#booking`}>
          {copy.book}
        </a>
      </nav>
    </header>
  );
}

function Offer({ item, locale }: { item: Offering; locale: Locale }) {
  const copy = getLab(locale);
  return (
    <article className="c-offer">
      <div>
        <h3>
          <Lines lines={item.lines} />
        </h3>
        <p className="c-byline">
          {item.kind}
          <span aria-hidden="true"> · </span>
          {item.duration}
        </p>
        <p>{item.promise}</p>
        {item.detail ? (
          <a className="c-more" href={`/${locale}/lab/c/talks/${item.slug}`}>
            {copy.fullPage}
          </a>
        ) : null}
      </div>
      <div className="c-spec">
        <p>
          <strong>{copy.forHeading}</strong>
          {item.audience}
        </p>
        <p>
          <strong>{copy.homeHeading}</strong>
          {item.home}
        </p>
        <ol>
          {item.structure.map((step) => (
            <li key={step.label}>
              <span>{step.label}</span>
              {step.detail}
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function CinematicHome({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  return (
    <>
      <Mast locale={locale} path="/lab/c" />
      <section className="c-hero">
        <h1>
          <Lines lines={copy.traceHeadline} />
        </h1>
        <p className="c-deck">{copy.traceDeck}</p>
        <Factory locale={locale} />
      </section>
      <section id="catalog" className="c-catalog">
        <h2>{copy.catalogHeading}</h2>
        {copy.offerings.map((item) => (
          <Offer key={item.slug} item={item} locale={locale} />
        ))}
      </section>
      <section className="c-bio">
        <div className="c-bio-photo">
          <Portrait
            tone="outdoor"
            alt={copy.outdoorAlt}
            sizes="(min-width: 900px) 380px, 86vw"
            className="lab-cover lab-cover-outdoor"
          />
        </div>
        <div>
          <h2>{copy.aboutTitle}</h2>
          {copy.about.map((paragraph) => (
            <p key={paragraph}>
              <MixedText text={paragraph} />
            </p>
          ))}
        </div>
        <figure className="c-stage">
          <StageStill alt={copy.stageAlt} className="stage-still" />
          <figcaption>{copy.onStage}</figcaption>
        </figure>
      </section>
      <footer className="c-close">
        <p>{copy.close}</p>
        <a className="c-book" href={`/${locale}#booking`}>
          {copy.book}
        </a>
      </footer>
    </>
  );
}

export function CinematicDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const copy = getLab(locale);
  const item = offeringBySlug(locale, slug);
  if (!item) return null;
  return (
    <>
      <Mast locale={locale} path={`/lab/c/talks/${slug}`} />
      <article className="c-detail">
        <div className="c-article">
          <p className="c-byline">
            {item.kind}
            <span aria-hidden="true"> · </span>
            {item.duration}
          </p>
          <h1>
            <Lines lines={item.lines} />
          </h1>
          <p className="c-deck">{item.promise}</p>
          <div className="c-detail-photo">
            <Portrait
              tone="wall"
              alt={copy.portraitAlt}
              sizes="(min-width: 900px) 640px, 92vw"
              priority
              className="lab-cover lab-cover-wall"
            />
          </div>
          <blockquote>
            <MixedText text={item.pull} />
          </blockquote>
          <section>
            <h2>{copy.forHeading}</h2>
            <p>{item.audience}</p>
          </section>
          <section>
            <h2>{copy.homeHeading}</h2>
            <ul>
              {item.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{copy.structureHeading}</h2>
            <ol>
              {item.structure.map((step) => (
                <li key={step.label}>
                  <span>{step.label}</span>
                  {step.detail}
                </li>
              ))}
            </ol>
          </section>
          <figure className="c-stage">
            <StageStill alt={copy.stageAlt} className="stage-still" />
            <figcaption>{copy.onStage}</figcaption>
          </figure>
          <p>
            <a href={`/${locale}/lab/c#catalog`}>{copy.back}</a>
          </p>
        </div>
        <aside className="c-book-panel">
          <p className="c-panel-title">
            <Lines lines={item.lines} />
          </p>
          <p>
            <strong>{copy.forHeading}</strong>
            {item.audience}
          </p>
          <p>
            <strong>{item.kind}</strong>
            {item.duration}
          </p>
          <p>{item.home}</p>
          <a className="c-book" href={`/${locale}#booking`}>
            {copy.bookTalk}
          </a>
        </aside>
      </article>
    </>
  );
}
