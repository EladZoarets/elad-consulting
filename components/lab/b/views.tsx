import { CursorMark } from "@/components/lab/b/cursor";
import { IndexList } from "@/components/lab/b/index-list";
import { Lines } from "@/components/lab/lines";
import { Portrait, StageStill } from "@/components/lab/portrait";
import { getLab, offeringBySlug } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";

function Mast({ locale, path }: { locale: Locale; path: string }) {
  const copy = getLab(locale);
  return (
    <header className="b-mast">
      <a href={`/${locale}/lab/b`}>{copy.name}</a>
      <nav>
        <a href={`/${locale}/lab/b#catalog`}>{copy.catalogHeading}</a>
        <a href={`/${copy.otherLocale}${path}`} hrefLang={copy.otherLocale}>
          {copy.otherLanguage}
        </a>
        <a href={`/${locale}#booking`}>{copy.book}</a>
      </nav>
    </header>
  );
}

export function SwissHome({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  return (
    <>
      <CursorMark />
      <Mast locale={locale} path="/lab/b" />
      <section className="b-hero">
        <p className="b-name b-name-ink" aria-hidden="true">
          {copy.surname}
        </p>
        <div className="b-photo">
          <Portrait
            tone="wall"
            alt={copy.portraitAlt}
            sizes="(min-width: 900px) 440px, 86vw"
            priority
            className="lab-cover lab-cover-wall"
          />
        </div>
        <p className="b-name b-name-bone" aria-hidden="true">
          {copy.surname}
        </p>
        <h1 className="sr-only">{copy.name}</h1>
        <p className="b-role">{copy.roleLine}</p>
      </section>
      <section id="catalog" className="b-catalog">
        <h2>{copy.catalogHeading}</h2>
        <IndexList locale={locale} />
      </section>
      <section className="b-bio">
        <div className="b-bio-photo">
          <Portrait
            tone="outdoor"
            alt={copy.outdoorAlt}
            sizes="(min-width: 900px) 360px, 80vw"
            className="lab-cover lab-cover-outdoor"
          />
        </div>
        <div>
          <h2>{copy.aboutTitle}</h2>
          {copy.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <figure className="b-stage">
          <StageStill alt={copy.stageAlt} className="stage-still" />
          <figcaption>{copy.onStage}</figcaption>
        </figure>
      </section>
      <footer className="b-close">
        <p>{copy.close}</p>
        <a href={`/${locale}#booking`}>{copy.book}</a>
      </footer>
    </>
  );
}

export function SwissDetail({ locale, slug }: { locale: Locale; slug: string }) {
  const copy = getLab(locale);
  const item = offeringBySlug(locale, slug);
  if (!item) return null;
  return (
    <>
      <CursorMark />
      <Mast locale={locale} path={`/lab/b/talks/${slug}`} />
      <article className="b-detail">
        <p className="b-folio" dir="ltr">
          01
        </p>
        <div className="b-detail-photo">
          <Portrait
            tone="wall"
            alt={copy.portraitAlt}
            sizes="(min-width: 900px) 320px, 70vw"
            priority
            className="lab-cover lab-cover-wall"
          />
        </div>
        <h1>
          <Lines lines={item.lines} />
        </h1>
        <p className="b-byline">
          {item.kind}
          <span aria-hidden="true"> · </span>
          {item.duration}
        </p>
        <p className="b-lead">{item.promise}</p>
        <dl>
          <div>
            <dt>{copy.forHeading}</dt>
            <dd>{item.audience}</dd>
          </div>
          <div>
            <dt>{copy.homeHeading}</dt>
            <dd>
              <ul>
                {item.takeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt>{copy.structureHeading}</dt>
            <dd>
              <ol>
                {item.structure.map((step) => (
                  <li key={step.label}>
                    <span>{step.label}</span>
                    {step.detail}
                  </li>
                ))}
              </ol>
            </dd>
          </div>
        </dl>
        <figure className="b-stage">
          <StageStill alt={copy.stageAlt} className="stage-still" />
          <figcaption>{copy.onStage}</figcaption>
        </figure>
        <p className="b-end">
          <a href={`/${locale}/lab/b#catalog`}>{copy.back}</a>
          <a href={`/${locale}#booking`}>{copy.bookTalk}</a>
        </p>
      </article>
    </>
  );
}
