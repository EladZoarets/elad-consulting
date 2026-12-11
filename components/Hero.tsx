import FactoryLine from "@/components/pipeline/FactoryLine";
import { LocaleText } from "@/components/MixedText";
import Button from "@/components/ui/Button";
import EmailButton from "@/components/ui/EmailButton";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Hero({ locale }: { locale: Locale }) {
  const copy = getDict(locale).hero;

  return (
    <section id="top" className="px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-label uppercase tracking-widest text-agent" dir="ltr" lang="en">
          {copy.eyebrow}
        </p>
        <h1 className="font-display text-display mt-4 max-w-4xl text-fg">
          <LocaleText locale={locale} text={copy.title} />
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-fg md:text-xl">
          <LocaleText locale={locale} text={copy.subtitle} />
        </p>
        <div className="mt-8">
          <FactoryLine locale={locale} />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button as="a" href="#offers">
            {copy.bookTalk}
          </Button>
          <Button as="a" href="#booking" variant="secondary">
            {copy.bookCall}
          </Button>
          <EmailButton locale={locale} variant="link" />
        </div>
        <ul className="mt-8 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:gap-6">
          {copy.tags.map((tag) => (
            <li key={tag}>
              <LocaleText locale={locale} text={tag} />
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-prose text-muted">
          <LocaleText locale={locale} text={copy.intro} />
        </p>
      </div>
    </section>
  );
}
