"use client";

import { useState } from "react";
import { getLab } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";

export function Evidence({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const [choice, setChoice] = useState<"stop" | "approve" | null>(null);
  const response = choice === "stop" ? copy.evidenceStopped : choice === "approve" ? copy.evidenceApproved : null;

  return (
    <form className="a-evidence" onSubmit={(event) => event.preventDefault()}>
      <p className="a-claim" id="evidence-claim">
        {copy.evidenceClaim}
      </p>
      <div className="a-choices" role="group" aria-labelledby="evidence-claim">
        <button type="button" aria-pressed={choice === "stop"} onClick={() => setChoice("stop")}>
          {copy.evidenceStop}
        </button>
        <button type="button" aria-pressed={choice === "approve"} onClick={() => setChoice("approve")}>
          {copy.evidenceApprove}
        </button>
      </div>
      {response ? (
        <div className="a-verdict" aria-live="polite">
          <p>{response}</p>
          <dl>
            {copy.evidenceItems.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </form>
  );
}
