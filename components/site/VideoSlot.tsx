import { LocaleText } from "@/components/MixedText";
import { Film } from "@/components/site/Film";
import { stageColors } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";
import type { VideoSources } from "@/lib/videos";

export function VideoSlot({
  locale,
  sources,
  variant,
  label,
  lines,
  endCard,
  watch = false,
}: {
  locale: Locale;
  sources: VideoSources;
  variant: "hero" | "case";
  label: string;
  lines?: readonly string[];
  endCard?: string;
  watch?: boolean;
}) {
  return (
    <figure className="overflow-hidden border border-line bg-surface">
      <div className="flex h-1" aria-hidden="true">
        {stageColors.map((color) => (
          <span key={color} className="h-full flex-1" style={{ background: color }} />
        ))}
      </div>
      <Film sources={sources} variant={variant} locale={locale} label={label} watch={watch} />
      {lines && lines.length > 0 ? (
        <ol className="space-y-3 px-5 py-5 text-base leading-relaxed text-fg sm:px-8">
          {lines.map((line) => (
            <li key={line}>
              <LocaleText locale={locale} text={line} />
            </li>
          ))}
        </ol>
      ) : null}
      {endCard ? (
        <p className="border-t border-line px-5 py-4 text-base font-medium text-fg sm:px-8">
          <LocaleText locale={locale} text={endCard} />
        </p>
      ) : null}
    </figure>
  );
}
