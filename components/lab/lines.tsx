import MixedText from "@/components/MixedText";

export function Lines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={line} className="lab-line">
          <MixedText text={line} />
        </span>
      ))}
    </span>
  );
}
