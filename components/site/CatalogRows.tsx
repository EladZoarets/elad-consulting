import { LocaleText } from "@/components/MixedText";
import { Lines } from "@/components/site/Lines";
import { getLab, type Offering } from "@/lib/lab/catalog";
import { offeringAccent, offeringPath } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";

export function CatalogRows({ locale, slugs }: { locale: Locale; slugs?: string[] }) {
  const copy = getLab(locale);
  const items = slugs ? copy.offerings.filter((item) => slugs.includes(item.slug)) : copy.offerings;
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <Row
          key={item.slug}
          locale={locale}
          item={item}
          index={copy.offerings.findIndex((offer) => offer.slug === item.slug)}
          fullPage={copy.fullPage}
          forHeading={copy.forHeading}
          homeHeading={copy.homeHeading}
        />
      ))}
    </div>
  );
}

function Row({
  locale,
  item,
  index,
  fullPage,
  forHeading,
  homeHeading,
}: {
  locale: Locale;
  item: Offering;
  index: number;
  fullPage: string;
  forHeading: string;
  homeHeading: string;
}) {
  const accent = offeringAccent[item.slug];
  const href = `/${locale}${offeringPath[item.slug]}`;
  const number = String(index + 1).padStart(2, "0");
  return (
    <article
      className="grid gap-6 border-b border-line py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12"
      style={{ borderInlineStart: `4px solid ${accent}` }}
    >
      <div className="ps-5">
        <p className="font-mono text-sm font-medium" style={{ color: accent }}>
          <span className="me-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: accent }} aria-hidden="true" />
          <bdi dir="ltr">{number}</bdi>
        </p>
        <h3 className="mt-2 text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">
          <Lines lines={item.lines} />
        </h3>
        <p className="mt-3 text-sm text-muted">
          {item.kind}
          <span aria-hidden="true"> · </span>
          {item.duration}
        </p>
        <p className="mt-4 max-w-xl text-lg text-fg">
          <LocaleText locale={locale} text={item.promise} />
        </p>
        <a href={href} className="mt-5 inline-flex min-h-11 items-center font-semibold" style={{ color: accent }}>
          {fullPage}
        </a>
      </div>
      <div className="space-y-4 ps-4 text-muted">
        <p>
          <strong className="mb-1 block font-medium text-fg">{forHeading}</strong>
          <LocaleText locale={locale} text={item.audience} />
        </p>
        <p>
          <strong className="mb-1 block font-medium text-fg">{homeHeading}</strong>
          <LocaleText locale={locale} text={item.home} />
        </p>
      </div>
    </article>
  );
}
