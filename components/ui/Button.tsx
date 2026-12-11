import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-human-fill text-on-human",
  secondary: "border border-line-strong bg-surface text-fg",
  ghost: "text-human underline-offset-4 hover:underline",
};

const base =
  "inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-md font-semibold text-center";

type Common = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = Common & {
  as?: "button";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

type AnchorProps = Common & {
  as: "a";
  href: string;
};

export default function Button(props: ButtonProps | AnchorProps) {
  const className = `${base} ${variants[props.variant ?? "primary"]} ${props.className ?? ""}`;
  if (props.as === "a") {
    return (
      <a href={props.href} className={className}>
        {props.children}
      </a>
    );
  }
  return (
    <button type={props.type ?? "button"} className={className} disabled={props.disabled} onClick={props.onClick}>
      {props.children}
    </button>
  );
}
