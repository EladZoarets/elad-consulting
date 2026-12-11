import { LocaleText } from "@/components/MixedText";
import MiniLine from "@/components/pipeline/MiniLine";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Problem({ locale }: { locale: Locale }) {
  const copy = getDict(locale).problem;

  return (
    <section id="problem" className="scroll-mt-24 bg-surface-2/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}
            dir={locale === "en" ? "ltr" : undefined}
          >
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-h2 mt-3 text-fg">
            <LocaleText locale={locale} text={copy.titleLead} />
            <br />
            <LocaleText locale={locale} text={copy.titleRest} />
          </h2>
          <p className="mt-6 max-w-prose text-lg text-muted">
            <LocaleText locale={locale} text={copy.body} />
          </p>
          <blockquote className="mt-8 max-w-prose border-s-2 border-human ps-5 font-display text-h3 text-fg">
            <LocaleText locale={locale} text={copy.close} />
          </blockquote>
        </div>
        <MiniLine locale={locale} emphasize={["gate", "review"]} bottleneck />
      </div>
    </section>
  );
}
