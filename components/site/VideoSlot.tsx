import { LocaleText } from "@/components/MixedText";
import { stageColors } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";

export function VideoSlot({
  locale,
  src,
  label,
  lines,
  endCard,
}: {
  locale: Locale;
  src: string;
  label: string;
  lines: string[];
  endCard?: string;
}) {
  return (
    <figure className="overflow-hidden border border-line bg-surface" aria-label={label}>
      <div className="flex h-1" aria-hidden="true">
        {stageColors.map((color) => (
          <span key={color} className="h-full flex-1" style={{ background: color }} />
        ))}
      </div>
      {src ? (
        <video className="aspect-video w-full bg-bg" controls playsInline preload="metadata" src={src} />
      ) : (
        <div className="flex items-center gap-3 px-5 pt-5 text-muted sm:px-8">
          <span
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-human text-human"
            aria-hidden="true"
          >
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
              <path d="M1 1.2v13.6L13 8 1 1.2Z" />
            </svg>
          </span>
        </div>
      )}
      <ol className="space-y-3 px-5 py-5 text-base leading-relaxed text-fg sm:px-8">
        {lines.map((line) => (
          <li key={line}>
            <LocaleText locale={locale} text={line} />
          </li>
        ))}
      </ol>
      {endCard ? (
        <p className="border-t border-line px-5 py-4 text-base font-medium text-fg sm:px-8">
          <LocaleText locale={locale} text={endCard} />
        </p>
      ) : null}
    </figure>
  );
}
