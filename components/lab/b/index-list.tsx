"use client";

import { useState } from "react";
import { getLab } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";
import { Lines } from "@/components/lab/lines";

export function IndexList({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const [open, setOpen] = useState<string | null>(copy.offerings[0]?.slug ?? null);

  return (
    <ol className="b-index">
      {copy.offerings.map((item, index) => {
        const id = `offer-${item.slug}`;
        const expanded = open === item.slug;
        const number = String(index + 1).padStart(2, "0");
        return (
          <li key={item.slug} className={expanded ? "is-open" : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={id}
                onClick={() => setOpen(expanded ? null : item.slug)}
              >
                <span className="b-num" dir="ltr">
                  {number}
                </span>
                <span className="b-title">
                  <Lines lines={item.lines} />
                </span>
                <span className="b-meta">
                  {item.kind}
                  <span aria-hidden="true"> · </span>
                  {item.duration}
                </span>
                <span className="b-plus" aria-hidden="true" />
                <span className="sr-only">{expanded ? copy.closeLabel : copy.openLabel}</span>
              </button>
            </h3>
            <div id={id} className="b-panel" inert={expanded ? undefined : true} aria-hidden={!expanded}>
              <div className="b-panel-inner">
                <p className="b-pull">{item.pull}</p>
                <p>
                  <strong>{copy.forHeading}</strong>
                  {item.audience}
                </p>
                <p>
                  <strong>{copy.homeHeading}</strong>
                  {item.home}
                </p>
                <ol className="b-steps">
                  {item.structure.map((step) => (
                    <li key={step.label}>
                      <span>{step.label}</span>
                      {step.detail}
                    </li>
                  ))}
                </ol>
                {item.detail ? (
                  <a className="b-more" href={`/${locale}/lab/b/talks/${item.slug}`}>
                    {copy.fullPage}
                  </a>
                ) : null}
                <span className="b-touch-mark" aria-hidden="true" />
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
