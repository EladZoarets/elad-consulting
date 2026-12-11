import { LocaleText } from "@/components/MixedText";
import MiniLine from "@/components/pipeline/MiniLine";
import SectionHeader from "@/components/ui/SectionHeader";
import { pipelineCopy, steps } from "@/lib/pipeline";
import { getHome } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

export default function CaseStudy({ locale }: { locale: Locale }) {
  const copy = getHome(locale);
  const note = pipelineCopy[locale].exampleNote;

  return (
    <section id="practice" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow={copy.caseEyebrow}
          title={copy.caseTitle}
          lede={<LocaleText locale={locale} text={copy.caseBody} />}
          locale={locale}
        />
        <div className="mt-8">
          <MiniLine locale={locale} />
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {steps.map((step) => (
            <li key={step.key} className="border border-line bg-surface px-3 py-2 font-mono text-label text-muted" dir="ltr" lang="en">
              {step.artifact}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-label text-muted">{note}</p>
      </div>
    </section>
  );
}
