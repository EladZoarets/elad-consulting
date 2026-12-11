import { getDict } from "@/lib/content";
import { getLab } from "@/lib/lab/catalog";
import type { Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const copy = getDict(locale).footer;
  const name = getLab(locale).name;
  return (
    <footer className="border-t border-line px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="text-fg">{name}</p>
        <p>{copy.rights}</p>
      </div>
    </footer>
  );
}
