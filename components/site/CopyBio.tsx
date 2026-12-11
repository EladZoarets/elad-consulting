"use client";

import { useState } from "react";
import { LocaleText } from "@/components/MixedText";
import type { Locale } from "@/lib/i18n";

export function CopyBio({
  locale,
  label,
  text,
  copyLabel,
}: {
  locale: Locale;
  label: string;
  text: string;
  copyLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-lg font-medium text-fg">
          <LocaleText locale={locale} text={label} />
        </h2>
        <button
          type="button"
          className="inline-flex min-h-11 items-center border border-line-strong px-4 text-sm font-semibold text-fg"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copyLabel}
        </button>
      </div>
      <p className="mt-3 text-lg text-muted" aria-live="polite">
        <LocaleText locale={locale} text={text} />
      </p>
      <span className="sr-only" aria-live="polite">
        {copied ? copyLabel : ""}
      </span>
    </div>
  );
}
