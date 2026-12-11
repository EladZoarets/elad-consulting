import { LocaleText } from "@/components/MixedText";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Proof({ locale }: { locale: Locale }) {
  const copy = getDict(locale).proof;

  return (
    <section id="proof" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-h2 mt-3 text-fg">{copy.title}</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {copy.items.map((item) => (
            <article key={item.place} className="border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold text-fg">
                <LocaleText locale={locale} text={item.place} />
              </h3>
              {item.when && <p className="mt-3 text-sm font-semibold text-human">{item.when}</p>}
              {item.quote && (
                <p dir="ltr" lang="en" className="embed-ltr mt-3 text-muted">
                  “{item.quote}”
                </p>
              )}
              {item.detail && (
                <p className="mt-3 text-muted">
                  <LocaleText locale={locale} text={item.detail} />
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
