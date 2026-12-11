import { pipelineCopy, steps, type StepKey } from "@/lib/pipeline";
import type { Locale } from "@/lib/i18n";

export default function MiniLine({
  locale,
  emphasize,
  bottleneck = false,
  caption = true,
}: {
  locale: Locale;
  emphasize?: StepKey[];
  bottleneck?: boolean;
  caption?: boolean;
}) {
  const copy = pipelineCopy[locale];
  return (
    <div>
      {bottleneck ? <p className="mb-3 text-sm font-semibold text-human">{copy.bottleneck}</p> : null}
      <ol aria-label={copy.listLabel} className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {steps.map((step) => {
          const on = !emphasize || emphasize.includes(step.key);
          const human = step.actor === "human";
          const text = step[locale];
          return (
            <li
              key={step.key}
              className={`node min-h-11 border px-2 py-2 ${
                on
                  ? human
                    ? "border-human bg-surface"
                    : "border-agent bg-surface"
                  : "border-line bg-surface text-muted"
              } ${bottleneck && step.key === "gate" ? "border-2" : ""}`}
            >
              <p className={`text-sm font-semibold ${on ? "text-fg" : "text-muted"}`}>{text.label}</p>
              <p className="font-mono text-label text-muted" dir="ltr" lang="en">
                {step.mono}
              </p>
              <p className={`text-xs ${human ? "text-human" : "text-agent"}`}>
                {human ? copy.human : copy.agent}
              </p>
            </li>
          );
        })}
      </ol>
      {caption ? <p className="mt-2 font-mono text-label text-muted">{copy.exampleNote}</p> : null}
    </div>
  );
}
