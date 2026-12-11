import MixedText from "@/components/MixedText";

export function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="block">
          <MixedText text={line} />
        </span>
      ))}
    </>
  );
}
