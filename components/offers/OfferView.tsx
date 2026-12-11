import Button from "@/components/ui/Button";
import EmailButton from "@/components/ui/EmailButton";
import SectionHeader from "@/components/ui/SectionHeader";
import MiniLine from "@/components/pipeline/MiniLine";
import { LocaleText } from "@/components/MixedText";
import { getDict } from "@/lib/content";
import type { Offer } from "@/lib/offers";
import type { Locale } from "@/lib/i18n";

export default function OfferView({ locale, offer }: { locale: Locale; offer: Offer }) {
  const dict = getDict(locale);
  const subject = dict.offerMail[offer.emailSubjectKey];
  const availability = dict.booking.availability;
  const faqEntities = offer.faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.availability ? availability : item.a,
    },
  }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: offer.title,
        description: offer.description,
        serviceType: offer.title,
        provider: { "@type": "Person", name: "Elad Zoarets", url: "https://elad-consulting.com" },
        availableLanguage: ["Hebrew", "English"],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqEntities,
      },
    ],
  };

  return (
    <main id="content" className="px-4 pb-20 pt-24 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <SectionHeader eyebrow={offer.meta} title={offer.title} locale={locale} />
          <p className="mt-5 max-w-prose text-lg text-fg">
            <LocaleText locale={locale} text={offer.summary} />
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <EmailButton locale={locale} subject={subject} />
            <Button as="a" href={`/${locale}#booking`} variant="secondary">
              {offer.book}
            </Button>
          </div>
        </header>

        <div className="mt-10">
          <MiniLine locale={locale} emphasize={offer.emphasize} />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-h3 text-fg">{offer.whoTitle}</h2>
            <ul className="mt-4 space-y-3">
              {offer.who.map((item) => (
                <li key={item} className="text-muted">
                  <LocaleText locale={locale} text={item} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-h3 text-fg">{offer.takeTitle}</h2>
            <ul className="mt-4 space-y-3">
              {offer.takeaways.map((item) => (
                <li key={item} className="border-s-2 border-human ps-4 text-muted">
                  <LocaleText locale={locale} text={item} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-14">
          <h2 className="font-display text-h3 text-fg">{offer.agendaTitle}</h2>
          <ol className="mt-6 space-y-4">
            {offer.agenda.map((item, index) => (
              <li key={item.label} className="grid grid-cols-[2.75rem_1fr] gap-3">
                <span className="font-mono text-label text-agent">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-fg">
                    <LocaleText locale={locale} text={item.label} />
                  </h3>
                  <p className="mt-1 max-w-prose text-muted">
                    <LocaleText locale={locale} text={item.body} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          <section>
            <h2 className="font-display text-h3 text-fg">{offer.prereqTitle}</h2>
            <ul className="mt-4 space-y-2 text-muted">
              {offer.prereqs.map((item) => (
                <li key={item}>
                  <LocaleText locale={locale} text={item} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-h3 text-fg">{offer.variationTitle}</h2>
            <ul className="mt-4 space-y-3">
              {offer.variations.map((item) => (
                <li key={item.label}>
                  <p className="font-semibold text-fg">{item.label}</p>
                  <p className="text-sm text-muted">
                    <LocaleText locale={locale} text={item.body} />
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-h3 text-fg">{offer.deliverTitle}</h2>
            <ul className="mt-4 space-y-2 text-muted">
              {offer.deliverables.map((item) => (
                <li key={item}>
                  <LocaleText locale={locale} text={item} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-h3 text-fg">{offer.faqTitle}</h2>
          <div className="mt-4 border-t border-line">
            {offer.faqs.map((item) => (
              <details key={item.q} className="border-b border-line">
                <summary className="flex min-h-11 cursor-pointer items-center py-3 font-semibold text-fg">
                  {item.q}
                </summary>
                <p className="max-w-prose pb-4 text-muted">{item.availability ? availability : item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 border border-line bg-surface p-6 md:p-8">
          <h2 className="font-display text-h3 text-fg">{offer.ctaTitle}</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <EmailButton locale={locale} subject={subject} />
            <Button as="a" href={`/${locale}#booking`} variant="secondary">
              {offer.book}
            </Button>
          </div>
        </section>
      </article>
    </main>
  );
}
