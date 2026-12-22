import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";
import type { FaqItem } from "@/lib/faqs";

export function FaqSection({
  locale,
  title,
  items,
}: {
  locale: Locale;
  title: string;
  items: FaqItem[];
}) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-medium tracking-tight text-fg">{title}</h2>
      <dl className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.question} className="border-t border-line pt-4">
            <dt className="text-xl font-medium text-fg">
              <LocaleText locale={locale} text={item.question} />
            </dt>
            <dd className="mt-2 text-lg text-muted">
              <LocaleText locale={locale} text={item.answer} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
