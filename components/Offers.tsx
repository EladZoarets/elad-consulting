import { LocaleText } from "@/components/MixedText";
import MiniLine from "@/components/pipeline/MiniLine";
import EmailButton from "@/components/ui/EmailButton";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import { getDict } from "@/lib/content";
import { getHome } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

export default function Offers({ locale }: { locale: Locale }) {
  const copy = getHome(locale);
  const audience = getDict(locale).audience;

  return (
    <section id="offers" className="scroll-mt-24 bg-surface-2/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={copy.offersEyebrow}
          title={copy.offersTitle}
          lede={
            <>
              <LocaleText locale={locale} text={copy.path} />
              <span className="mt-3 block">
                <LocaleText locale={locale} text={copy.offersLede} />
              </span>
            </>
          }
          locale={locale}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {copy.cards.map((card) => (
            <article key={card.href} className="flex flex-col border border-line bg-surface p-5">
              <h3 className="font-display text-h3 text-fg">
                <LocaleText locale={locale} text={card.title} />
              </h3>
              <p className="mt-2 font-mono text-label text-agent">{card.meta}</p>
              <p className="mt-3 flex-1 text-muted">
                <LocaleText locale={locale} text={card.body} />
              </p>
              <div className="mt-4">
                <MiniLine locale={locale} emphasize={card.emphasize} caption={false} />
              </div>
              <a
                href={`/${locale}/${card.href}`}
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-human"
              >
                {locale === "he" ? "לפרטים" : "Details"}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 max-w-3xl">
          <h3 className="font-display text-h3 text-fg">{audience.title}</h3>
          <p className="mt-3 text-muted">
            <LocaleText locale={locale} text={audience.lede} />
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {audience.roles.map((role) => (
              <li key={role} className="border border-line-strong px-3 py-2 text-sm text-fg">
                <LocaleText locale={locale} text={role} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <EmailButton locale={locale} />
          <Button as="a" href="#booking" variant="secondary">
            {getDict(locale).nav.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
