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
        <Row key={item.slug} locale={locale} item={item} fullPage={copy.fullPage} forHeading={copy.forHeading} homeHeading={copy.homeHeading} />
      ))}
    </div>
  );
}

function Row({
  locale,
  item,
  fullPage,
  forHeading,
  homeHeading,
}: {
  locale: Locale;
  item: Offering;
  fullPage: string;
  forHeading: string;
  homeHeading: string;
}) {
  const accent = offeringAccent[item.slug];
  const href = `/${locale}${offeringPath[item.slug]}`;
  return (
    <article
      className="grid gap-6 border-b border-line py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12"
      style={{ borderInlineStart: `3px solid ${accent}` }}
    >
      <div className="ps-4">
        <h3 className="text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">
          <Lines lines={item.lines} />
        </h3>
        <p className="mt-3 text-sm text-muted">
          {item.kind}
          <span aria-hidden="true"> · </span>
          {item.duration}
        </p>
        <p className="mt-4 max-w-xl text-lg text-fg">{item.promise}</p>
        <a href={href} className="mt-5 inline-flex min-h-11 items-center font-semibold" style={{ color: accent }}>
          {fullPage}
        </a>
      </div>
      <div className="space-y-4 ps-4 text-muted">
        <p>
          <strong className="mb-1 block font-medium text-fg">{forHeading}</strong>
          {item.audience}
        </p>
        <p>
          <strong className="mb-1 block font-medium text-fg">{homeHeading}</strong>
          {item.home}
        </p>
      </div>
    </article>
  );
}
