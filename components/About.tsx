import Image from "next/image";
import { LocaleText } from "@/components/MixedText";
import { getDict } from "@/lib/content";
import { getHome } from "@/lib/home";
import type { Locale } from "@/lib/i18n";

export default function About({ locale }: { locale: Locale }) {
  const copy = getDict(locale).about;
  const home = getHome(locale);

  return (
    <section id="about" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md border border-human">
          <Image
            src="/elad-photo.jpg"
            alt={copy.photoAlt}
            fill
            className="object-cover grayscale-[0.45]"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
        </div>
        <div>
          <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-h2 mt-3 text-fg">{copy.title}</h2>
          <div className="mt-6 max-w-prose space-y-4 text-lg text-muted">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <LocaleText locale={locale} text={paragraph} />
              </p>
            ))}
          </div>
          <p className="mt-8 font-mono text-label text-muted">{home.creditLabel}</p>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2">
            {home.credit.map((item) => (
              <li key={item.term} className="border border-line bg-surface px-3 py-3">
                <p className="font-semibold text-fg" dir="ltr" lang="en">
                  {item.term}
                </p>
                <p className="mt-1 text-sm text-muted">
                  <LocaleText locale={locale} text={item.detail} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
