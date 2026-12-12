"use client";

export function CaseWatch({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="mt-8 inline-flex min-h-11 items-center font-semibold text-human"
      onClick={() => {
        document.getElementById("case-video")?.scrollIntoView({ behavior: "smooth", block: "center" });
        window.dispatchEvent(new Event("play-case-video"));
      }}
    >
      {label}
    </button>
  );
}
