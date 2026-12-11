import { LocaleText } from "@/components/MixedText";
import SectionHeader from "@/components/ui/SectionHeader";
import { getDict } from "@/lib/content";
import { getHome } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

export default function Vision({ locale }: { locale: Locale }) {
  const copy = getHome(locale);
  const roles = getDict(locale).speaking.talks.find((talk) => talk.key === "orchestrator")?.roles ?? [];

  return (
    <section id="vision" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow={copy.visionEyebrow} title={copy.visionTitle} lede={copy.visionLede} locale={locale} />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.stages.map((stage, index) => (
            <li key={stage.title} className="border border-line bg-surface p-5">
              <p className="font-mono text-label text-agent" dir="ltr" lang="en">
                0{index + 1}
              </p>
              <h3 className="font-display text-h3 mt-2 text-fg" dir="ltr" lang="en">
                {stage.title}
              </h3>
              <p className="mt-2 text-muted">
                <LocaleText locale={locale} text={stage.body} />
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <h3 className="font-display text-h3 text-fg">
            <LocaleText locale={locale} text={copy.rolesTitle} />
          </h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {roles.map((role) => (
              <li key={role.term} className="border border-line-strong bg-surface-2 px-4 py-3">
                <p className="font-semibold text-fg" dir="ltr" lang="en">
                  {role.term}
                </p>
                {role.detail ? <p className="mt-1 text-sm text-muted">{role.detail}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
