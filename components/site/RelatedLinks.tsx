import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";

export function RelatedLinks({
  locale,
  title,
  links,
}: {
  locale: Locale;
  title: string;
  links: { href: string; label: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-medium text-fg">{title}</h2>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="inline-flex min-h-11 items-center font-semibold text-human">
              <LocaleText locale={locale} text={link.label} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
