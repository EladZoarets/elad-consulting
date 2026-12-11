import Image, { type StaticImageData } from "next/image";
import outdoor from "@/public/elad-outdoor.jpg";
import stage from "@/public/elad-on-stage.jpg";
import wall from "@/public/elad-portrait-wall.jpg";

const assets = { wall, outdoor, stage } as const;

type Tone = keyof typeof assets;

export function Portrait({
  tone,
  alt,
  sizes,
  priority = false,
  className,
}: {
  tone: Tone;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const image: StaticImageData = assets[tone];
  return (
    <Image
      src={image}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={tone === "stage" ? 90 : 82}
      className={className}
    />
  );
}

/** Stage still, never displayed above its 452px source. */
export function StageStill({ alt, className }: { alt: string; className?: string }) {
  return (
    <Image
      src={stage}
      alt={alt}
      width={stage.width}
      height={stage.height}
      sizes="180px"
      quality={90}
      className={className}
    />
  );
}
