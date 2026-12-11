"use client";

import { useEffect, useState } from "react";
import { Portrait } from "@/components/site/portrait";
import { getLab } from "@/lib/lab/catalog";
import { stageColors, stageRest } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";

type Phase = "idle" | "to-gate" | "gate" | "to-done" | "done";

const TIMES = ["00:14", "00:31", "00:48", "01:06", "01:18"];

export function Trace({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const trace = copy.trace;
  const [progress, setProgress] = useState(-1);
  const [phase, setPhase] = useState<Phase>("idle");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);
    if (reduce) {
      setProgress(4);
      setPhase("done");
    }
  }, []);

  useEffect(() => {
    if (reduced) return;
    if (phase !== "to-gate" && phase !== "to-done") return;
    const target = phase === "to-gate" ? 1 : 4;
    let current = phase === "to-gate" ? -1 : 1;
    const id = window.setInterval(() => {
      current += 1;
      setProgress(current);
      if (current >= target) {
        window.clearInterval(id);
        setPhase(phase === "to-gate" ? "gate" : "done");
      }
    }, 700);
    return () => window.clearInterval(id);
  }, [phase, reduced]);

  const running = phase === "to-gate" || phase === "to-done";
  const lit = (index: number) => index <= progress;

  function label(index: number): string {
    if (index <= progress) {
      if (index === 2) return trace.approved;
      if (index === 4) return trace.opened;
      return trace.ready;
    }
    if (phase === "gate" && index === 2) return trace.needsApproval;
    if (running && index === progress + 1) return trace.running;
    return trace.waiting;
  }

  const caption =
    phase === "done" ? trace.captionDone : phase === "gate" || phase === "to-done" ? trace.captionGate : trace.captionIdle;
  const buttonLabel = phase === "gate" ? trace.approve : phase === "done" ? trace.again : running ? trace.running : trace.run;

  function onAction() {
    if (reduced || running) return;
    if (phase === "gate") {
      setPhase("to-done");
      return;
    }
    setProgress(-1);
    setPhase("to-gate");
  }

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(240px,380px)_minmax(0,1fr)] lg:gap-8">
      <figure className="relative h-72 overflow-hidden sm:h-96 lg:h-[440px]">
        <Portrait
          tone="wall"
          alt={copy.portraitAlt}
          sizes="(min-width: 1024px) 380px, 92vw"
          priority
          className="object-cover object-[center_18%]"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-bg/90 px-3 py-2 text-sm text-fg">{caption}</figcaption>
      </figure>
      <div>
        <p className="mb-1 flex items-baseline justify-between gap-4 font-mono text-xs text-muted">
          <span dir="ltr">{progress >= 0 ? TIMES[Math.min(progress, TIMES.length - 1)] : "00:00"}</span>
          <span>{trace.subject}</span>
        </p>
        <ol aria-live="polite" className="border-t border-line">
          {trace.steps.map((step, index) => {
            const color = stageColors[index];
            const on = lit(index) || (phase === "gate" && index === 2);
            const ink = on ? color : stageRest[index];
            return (
              <li key={step.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 border-b border-line py-3">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background: ink,
                    boxShadow: on ? `0 0 10px ${color}` : undefined,
                  }}
                  aria-hidden="true"
                />
                <span>
                  <span
                    className="block font-medium"
                    style={{ color: ink, textShadow: on ? `0 0 12px ${color}` : undefined }}
                  >
                    {step.title}
                  </span>
                  <span className="block text-sm text-muted">{step.evidence}</span>
                </span>
                <span className="font-mono text-xs" style={{ color: ink }}>
                  {label(index)}
                </span>
              </li>
            );
          })}
        </ol>
        {reduced ? null : (
          <button
            type="button"
            onClick={onAction}
            disabled={running}
            aria-busy={running}
            className="mt-4 inline-flex min-h-11 items-center bg-human-fill px-4 font-semibold text-on-human disabled:opacity-50"
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </div>
  );
}
