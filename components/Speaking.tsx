import { ArrowRight, Compass, GitBranch, Laptop, Lightbulb } from "lucide-react";
import { LocaleText } from "@/components/MixedText";
import Button from "@/components/ui/Button";
import EmailButton from "@/components/ui/EmailButton";
import type { Bullet, Talk } from "@/lib/content";
import { getDict } from "@/lib/content";
import { getHome } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

const icons = {
  story: Lightbulb,
  workflow: GitBranch,
  orchestrator: Compass,
};

function BulletList({ bullets, locale }: { bullets: Bullet[]; locale: Locale }) {
  return (
    <ul className="space-y-3">
      {bullets.map((bullet, index) => (
        <li key={index} className="flex items-start gap-2.5 text-fg">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-agent" />
          <span>
            {bullet.type === "text" && <LocaleText locale={locale} text={bullet.text} />}
            {bullet.type === "terms" && (
              <span className="block">
                <span>
                  <LocaleText locale={locale} text={bullet.lead} />
                </span>
                <span dir="ltr" lang="en" className="mt-1 block font-medium text-fg">
                  {bullet.terms}
                </span>
              </span>
            )}
            {bullet.type === "loop" && (
              <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                {bullet.before ? (
                  <span>
                    <LocaleText locale={locale} text={bullet.before} />
                  </span>
                ) : null}
                <span dir="ltr" lang="en" className="inline-flex flex-wrap items-center gap-1.5">
                  {bullet.steps.map((step, stepIndex) => (
                    <span key={step} className="inline-flex items-center gap-1.5">
                      {stepIndex > 0 && <ArrowRight size={14} strokeWidth={1.5} className="shrink-0 text-agent" />}
                      <span className="font-semibold text-fg">{step}</span>
                    </span>
                  ))}
                </span>
                {bullet.after ? <span>{bullet.after}</span> : null}
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function AudienceLine({ label, text, locale }: { label: string; text: string; locale: Locale }) {
  return (
    <p className="text-sm text-muted">
      <span className="font-semibold text-human">{label}: </span>
      <LocaleText locale={locale} text={text} />
    </p>
  );
}

function TalkCard({ talk, featured = false, locale }: { talk: Talk; featured?: boolean; locale: Locale }) {
  const Icon = icons[talk.key as keyof typeof icons] ?? Lightbulb;

  return (
    <article className={`flex flex-col border border-line bg-surface p-6 md:p-8 ${featured ? "md:p-10" : ""}`}>
      <div className="mb-4 flex items-center gap-3">
        <Icon size={20} strokeWidth={1.5} className="shrink-0 text-agent" aria-hidden="true" />
        <span className="text-sm font-semibold text-human">{talk.kicker}</span>
      </div>
      <h3
        className={`mb-4 font-display text-h3 text-fg ${talk.englishTitle ? "embed-ltr" : ""}`}
        dir={talk.englishTitle ? "ltr" : undefined}
        lang={talk.englishTitle ? "en" : undefined}
      >
        {talk.englishTitle ? talk.title : <LocaleText locale={locale} text={talk.title} />}
      </h3>
      <p className="mb-6 text-muted">
        <LocaleText locale={locale} text={talk.lede} />
      </p>

      {talk.mistakes && (
        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          <div>
            <h4 className="mb-3 font-semibold text-fg">{talk.mistakesTitle}</h4>
            <ol className="space-y-3">
              {talk.mistakes.map((mistake, index) => (
                <li key={mistake} className="flex items-start gap-3 text-fg">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-human font-mono text-xs text-human">
                    {index + 1}
                  </span>
                  <span>
                    <LocaleText locale={locale} text={mistake} />
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <div className="border border-line p-5">
              <h4 className="mb-2 font-semibold text-human">{talk.turningLabel}</h4>
              <p className="text-fg">{talk.turning && <LocaleText locale={locale} text={talk.turning} />}</p>
            </div>
            <div className="border border-line p-5">
              <h4 className="mb-2 font-semibold text-fg">{talk.todayLabel}</h4>
              <p className="text-muted">{talk.today && <LocaleText locale={locale} text={talk.today} />}</p>
            </div>
          </div>
        </div>
      )}

      {talk.bullets && (
        <div className="mb-6">
          <BulletList bullets={talk.bullets} locale={locale} />
        </div>
      )}

      {talk.roles && (
        <ul className="mb-6 space-y-3">
          {talk.roles.map((role) => (
            <li key={role.term} className="border border-line-strong px-4 py-3">
              <div dir="ltr" lang="en" className="embed-ltr font-semibold text-fg">
                {role.term}
              </div>
              {role.detail && <div className="mt-0.5 text-sm text-muted">{role.detail}</div>}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-2">
        <AudienceLine label={talk.audienceLabel} text={talk.audience} locale={locale} />
      </div>
    </article>
  );
}

export default function Speaking({ locale }: { locale: Locale }) {
  const copy = getDict(locale).speaking;
  const home = getHome(locale);
  const [featured, ...rest] = copy.talks;

  return (
    <section id="speaking" className="scroll-mt-24 bg-surface-2/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex max-w-3xl flex-col gap-4">
          <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-h2 text-fg">{copy.title}</h2>
          <a href={`/${locale}/talks`} className="inline-flex min-h-11 items-center font-semibold text-human">
            {home.speakingMore}
          </a>
        </div>

        <div className="space-y-6">
          {featured && <TalkCard talk={featured} featured locale={locale} />}
          <div className="grid gap-6 lg:grid-cols-2">
            {rest.map((talk) => (
              <TalkCard key={talk.key} talk={talk} locale={locale} />
            ))}
          </div>

          <article className="border border-human bg-surface p-6 md:p-10">
            <div className="mb-4 flex items-center gap-3">
              <Laptop size={20} strokeWidth={1.5} className="text-agent" aria-hidden="true" />
              <span className="text-sm font-semibold text-human">{copy.workshop.kicker}</span>
            </div>
            <h3 className="font-display text-h3 text-fg">
              <LocaleText locale={locale} text={copy.workshop.title} />
            </h3>
            <p className="mt-4 max-w-3xl text-lg text-muted">
              <LocaleText locale={locale} text={copy.workshop.lede} />
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-8">
              <AudienceLine label={copy.workshop.audienceLabel} text={copy.workshop.audience} locale={locale} />
              <AudienceLine label={copy.workshop.durationLabel} text={copy.workshop.duration} locale={locale} />
            </div>
            <a href={`/${locale}/workshops`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-human">
              {home.workshopMore}
            </a>
          </article>

          <div className="flex flex-col justify-between gap-6 border border-line bg-surface p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-h3 text-fg">{copy.ctaTitle}</h3>
              <div className="mt-3 space-y-1.5 text-muted">
                {copy.ctaLines.map((line) => (
                  <p key={line}>
                    <LocaleText locale={locale} text={line} />
                  </p>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <EmailButton locale={locale} variant="primary" />
              <Button as="a" href="#booking" variant="secondary">
                {copy.ctaButton}
                <ArrowRight size={16} strokeWidth={1.5} className="rtl:rotate-180" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
