import MixedText from "@/components/MixedText";
import { Evidence } from "@/components/lab/a/evidence";
import { Lines } from "@/components/lab/lines";
import { Portrait, StageStill } from "@/components/lab/portrait";
import { getLab, offeringBySlug, type LabCopy, type Offering } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";

function Mast({ locale, path }: { locale: Locale; path: string }) {
  const copy = getLab(locale);
  return (
    <header className="a-mast">
      <a href={`/${locale}/lab/a`}>{copy.name}</a>
      <nav>
        <a href={`/${locale}/lab/a#catalog`}>{copy.catalogHeading}</a>
        <a href={`/${copy.otherLocale}${path}`} hrefLang={copy.otherLocale}>
          {copy.otherLanguage}
        </a>
        <a className="a-book" href={`/${locale}#booking`}>
          {copy.book}
        </a>
      </nav>
    </header>
  );
}

function Story({ item, index, locale, copy }: { item: Offering; index: number; locale: Locale; copy: LabCopy }) {
  const folio = String(index + 1).padStart(2, "0");
  const quoteLed = index === 1;
  return (
    <article className={quoteLed ? "a-story is-quote" : "a-story"}>
      <p className="a-folio" dir="ltr">
        {folio}
      </p>
      {quoteLed ? (
        <blockquote>
          <MixedText text={item.pull} />
        </blockquote>
      ) : null}
      <h3>
        <Lines lines={item.lines} />
      </h3>
      <p className="a-byline">
        {item.kind}
        <span aria-hidden="true"> · </span>
        {item.duration}
      </p>
      {quoteLed ? null : (
        <blockquote>
          <MixedText text={item.pull} />
        </blockquote>
      )}
      <div className="a-facts">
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
      {index === 0 ? (
        <figure className="a-stage">
          <StageStill alt={copy.stageAlt} className="stage-still" />
          <figcaption>{copy.onStage}</figcaption>
        </figure>
      ) : null}
      {item.detail ? (
        <a className="a-more" href={`/${locale}/lab/a/talks/${item.slug}`}>
          {copy.fullPage}
        </a>
      ) : null}
    </article>
  );
}

export function EditorialHome({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const lead = copy.offerings[0];
  return (
    <>
      <Mast locale={locale} path="/lab/a" />
      <section className="a-hero">
        <div className="a-copy">
          <h1>
            <Lines lines={lead.lines} />
          </h1>
          <p className="a-deck">{copy.deckA}</p>
          <Evidence locale={locale} />
        </div>
        <div className="a-photo">
          <Portrait
            tone="wall"
            alt={copy.portraitAlt}
            sizes="(min-width: 900px) 520px, 92vw"
            priority
            className="lab-cover lab-cover-wall"
          />
        </div>
      </section>
      <section className="a-bio">
        <div className="a-bio-photo">
          <Portrait
            tone="outdoor"
            alt={copy.outdoorAlt}
            sizes="(min-width: 900px) 460px, 92vw"
            className="lab-cover lab-cover-outdoor"
          />
        </div>
        <div>
          <h2>{copy.aboutTitle}</h2>
          {copy.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section id="catalog" className="a-catalog">
        <h2>{copy.catalogHeading}</h2>
        {copy.offerings.map((item, index) => (
          <Story key={item.slug} item={item} index={index} locale={locale} copy={copy} />
        ))}
      </section>
      <footer className="a-close">
        <p>{copy.close}</p>
        <a className="a-book" href={`/${locale}#booking`}>
          {copy.book}
        </a>
      </footer>
    </>
  );
}

export function EditorialDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const copy = getLab(locale);
  const item = offeringBySlug(locale, slug);
  if (!item) return null;
  return (
    <>
      <Mast locale={locale} path={`/lab/a/talks/${slug}`} />
      <article className="a-detail">
        <p className="a-byline">
          {item.kind}
          <span aria-hidden="true"> · </span>
          {item.duration}
        </p>
        <h1>
          <Lines lines={item.lines} />
        </h1>
        <p className="a-deck">{item.promise}</p>
        <div className="a-detail-grid">
          <div className="a-detail-photo">
            <Portrait
              tone="wall"
              alt={copy.portraitAlt}
              sizes="(min-width: 900px) 420px, 92vw"
              priority
              className="lab-cover lab-cover-wall"
            />
          </div>
          <blockquote>
            <MixedText text={item.pull} />
          </blockquote>
        </div>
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
          <ol className="a-detail-steps">
            {item.structure.map((step) => (
              <li key={step.label}>
                <span>{step.label}</span>
                {step.detail}
              </li>
            ))}
          </ol>
        </section>
        <figure className="a-stage">
          <StageStill alt={copy.stageAlt} className="stage-still" />
          <figcaption>{copy.onStage}</figcaption>
        </figure>
        <p className="a-end">
          <a href={`/${locale}/lab/a#catalog`}>{copy.back}</a>
          <a className="a-book" href={`/${locale}#booking`}>
            {copy.bookTalk}
          </a>
        </p>
      </article>
    </>
  );
}
