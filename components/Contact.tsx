import { ArrowRight, Linkedin, Mail } from "lucide-react";
import EmailButton from "@/components/ui/EmailButton";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

function iconFor(href: string) {
  if (href.includes("linkedin.com")) return Linkedin;
  return Mail;
}

export default function Contact({ locale }: { locale: Locale }) {
  const copy = getDict(locale).contact;

  return (
    <section id="contact" className="scroll-mt-24 bg-surface-2/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-4xl">
        <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
          {copy.eyebrow}
        </p>
        <h2 className="font-display text-h2 mt-3 text-fg">{copy.title}</h2>
        <div className="mt-6">
          <EmailButton locale={locale} variant="link" />
        </div>
        <div className="mt-8 grid gap-4 text-start sm:grid-cols-2">
          {copy.links.map((link) => {
            const Icon = iconFor(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.aria}
                className="flex min-h-11 flex-col gap-2 border border-line bg-surface p-6"
              >
                <Icon size={22} strokeWidth={1.5} className="text-human" aria-hidden="true" />
                <span className="font-semibold text-fg">{link.label}</span>
                <span dir="ltr" className="text-sm text-muted">
                  {link.handle}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-human">
                  {copy.open}
                  <ArrowRight size={13} strokeWidth={1.5} className="rtl:rotate-180" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
