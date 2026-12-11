import FactoryControls from "@/components/pipeline/FactoryControls";
import { pipelineCopy, steps } from "@/lib/pipeline";
import type { Locale } from "@/lib/i18n";

export default function FactoryLine({ locale }: { locale: Locale }) {
  const copy = pipelineCopy[locale];

  return (
    <div id="factory-line" data-run="0" data-phase="hold" data-approved="1">
      <p className="mb-3 font-mono text-label text-muted">{copy.exampleNote}</p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-5 hidden h-px bg-line md:block" aria-hidden="true" />
        <span className="ticket" aria-hidden="true" />
        <ol aria-label={copy.listLabel} className="relative flex flex-col gap-3 md:grid md:grid-cols-8 md:gap-2">
          {steps.map((step, index) => {
            const text = step[locale];
            const human = step.actor === "human";
            return (
              <li key={step.key} data-step={step.key} data-actor={step.actor} data-i={index} className="min-w-0">
                <div className="node flex w-full flex-col items-center gap-1 px-1 py-2 text-center">
                  <span className="icon-box relative flex h-11 w-11 items-center justify-center border">
                    {step.key === "gate" ? <span className="gate-pulse" aria-hidden="true" /> : null}
                    <Mark name={step.key} />
                    {step.key === "agents" ? (
                      <span className="pips absolute -bottom-1 gap-0.5" aria-hidden="true">
                        <i className="agent-pip" />
                        <i className="agent-pip" />
                        <i className="agent-pip" />
                      </span>
                    ) : null}
                  </span>
                  <span className="text-sm font-semibold text-fg">{text.label}</span>
                  <span className="font-mono text-label tabular-nums text-muted" dir="ltr" lang="en">
                    {step.mono}
                  </span>
                  <span className={`text-xs ${human ? "text-human" : "text-agent"}`}>{human ? copy.human : copy.agent}</span>
                  <span className="marks font-mono text-[0.7rem] text-muted" dir="ltr" lang="en">
                    {step.artifact}
                    {step.key === "gate" ? " ✓" : ""}
                    {step.key === "tests" ? " ✓✓✓" : ""}
                    {step.key === "review" ? " ✓✓" : ""}
                  </span>
                </div>
                <p className="step-desc mt-2 text-sm text-muted">{text.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
      <p className="pr-ready mt-3 font-mono text-label text-human" dir="ltr" lang="en">
        {copy.prReady}
      </p>
      <FactoryControls
        approve={copy.approve}
        approveHelp={copy.approveHelp}
        autoApproved={copy.autoApproved}
        nextLabel={copy.next}
        liveApproved={copy.liveApproved}
        liveNext={copy.liveNext}
        labels={steps.map((step) => step[locale].label)}
      />
    </div>
  );
}

function Mark({ name }: { name: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      {name === "ticket" && <rect x="5" y="3" width="14" height="18" rx="1" {...p} />}
      {name === "spec" && <path d="M7 3h8l4 4v14H7zM15 3v4h4" {...p} />}
      {name === "plan" && <path d="M8 7h10M8 12h10M8 17h10M5 7h.01M5 12h.01M5 17h.01" {...p} />}
      {name === "gate" && (
        <>
          <circle cx="12" cy="8" r="3" {...p} />
          <path d="M6 19c1.5-3 3.4-4 6-4s4.5 1 6 4" {...p} />
        </>
      )}
      {name === "agents" && <path d="M4 9h6v6H4zM14 5h6v6h-6zM14 14h6v6h-6z" {...p} />}
      {name === "tests" && <path d="M9 4h6M10 4v6l-3 8h10l-3-8V4" {...p} />}
      {name === "review" && <path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6zM12 12h.01" {...p} />}
      {name === "pr" && <path d="M7 7v10M7 7h.01M7 17h.01M17 9h.01M17 9v3a4 4 0 0 1-4 4H7" {...p} />}
    </svg>
  );
}
