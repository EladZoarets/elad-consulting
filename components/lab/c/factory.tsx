"use client";

import { useEffect, useState } from "react";
import { getLab } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "@/components/lab/portrait";

type Phase = "idle" | "to-gate" | "gate" | "to-done" | "done";

const TIMES = ["00:14", "00:31", "00:48", "01:06", "01:18"];

export function Factory({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const trace = copy.trace;
  const [progress, setProgress] = useState(-1);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (phase !== "to-gate" && phase !== "to-done") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = phase === "to-gate" ? 1 : 4;
    if (reduce) {
      setProgress(target);
      setPhase(phase === "to-gate" ? "gate" : "done");
      return;
    }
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
  }, [phase]);

  const running = phase === "to-gate" || phase === "to-done";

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

  const caption = phase === "done" ? trace.captionDone : phase === "gate" || phase === "to-done" ? trace.captionGate : trace.captionIdle;

  const buttonLabel = phase === "gate" ? trace.approve : phase === "done" ? trace.again : running ? trace.running : trace.run;

  function onAction() {
    if (running) return;
    if (phase === "gate") {
      setPhase("to-done");
      return;
    }
    setProgress(-1);
    setPhase("to-gate");
  }

  return (
    <div className="c-system">
      <figure className="c-photo">
        <Portrait
          tone="wall"
          alt={copy.portraitAlt}
          sizes="(min-width: 900px) 420px, 92vw"
          priority
          className="lab-cover lab-cover-wall"
        />
        <figcaption>{caption}</figcaption>
      </figure>
      <div className="c-log">
        <p className="c-subject">
          <span dir="ltr">{progress >= 0 ? TIMES[Math.min(progress, TIMES.length - 1)] : "00:00"}</span>
          {trace.subject}
        </p>
        <ol aria-live="polite">
          {trace.steps.map((step, index) => {
            const state = label(index);
            const hot = (phase === "gate" && index === 2) || (running && index === progress + 1);
            return (
              <li key={step.id} data-hot={hot ? "true" : "false"} data-done={index <= progress ? "true" : "false"}>
                <span className="c-step">{step.title}</span>
                <span className="c-evidence">{step.evidence}</span>
                <span className="c-state" dir="ltr">
                  {state}
                </span>
              </li>
            );
          })}
        </ol>
        <button type="button" onClick={onAction} disabled={running} aria-busy={running}>
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
