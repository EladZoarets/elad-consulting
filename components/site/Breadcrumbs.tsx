import type { Locale } from "@/lib/i18n";

export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: { href: string; label: string }[];
}) {
  const home = locale === "he" ? "בית" : "Home";
  return (
    <nav aria-label={locale === "he" ? "פירורי לחם" : "Breadcrumb"} className="mb-6 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <a href={`/${locale}`} className="hover:text-fg">
            {home}
          </a>
        </li>
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <a href={item.href} className="hover:text-fg">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
