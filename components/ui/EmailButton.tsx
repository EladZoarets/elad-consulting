import { Mail } from "lucide-react";
import { getDict } from "@/lib/content";
import { buildMailto } from "@/lib/mailto";
import type { Locale } from "@/lib/i18n";

type Variant = "primary" | "link" | "icon";

export default function EmailButton({
  locale,
  variant = "primary",
  subject,
}: {
  locale: Locale;
  variant?: Variant;
  subject?: string;
}) {
  const href = buildMailto(locale, subject);
  if (!href) return null;
  const label = getDict(locale).speaking.emailButton;

  if (variant === "icon") {
    return (
      <a
        href={href}
        aria-label={label}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line-strong text-fg"
      >
        <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>
    );
  }

  if (variant === "link") {
    return (
      <a href={href} className="inline-flex min-h-11 items-center gap-2 font-semibold text-human">
        <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-human-fill px-5 font-semibold text-on-human"
    >
      <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
      {label}
    </a>
  );
}
