import { Briefcase, Code2, Layers, Users } from "lucide-react";
import { LocaleText } from "@/components/MixedText";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

const icons = [Briefcase, Users, Code2, Layers];

export default function Audience({ locale }: { locale: Locale }) {
  const copy = getDict(locale).audience;

  return (
    <section id="audience" className="scroll-mt-24 bg-surface-2/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-h2 mt-3 text-fg">{copy.title}</h2>
          <p className="mt-4 max-w-prose text-lg text-muted">
            <LocaleText locale={locale} text={copy.lede} />
          </p>
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {copy.roles.map((role, index) => {
            const Icon = icons[index] ?? Users;
            return (
              <li key={role} className="flex min-h-11 items-center gap-3 border border-line bg-surface px-4 py-4">
                <Icon size={18} strokeWidth={1.5} className="shrink-0 text-agent" aria-hidden="true" />
                <span className="font-semibold text-fg">
                  <LocaleText locale={locale} text={role} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
