import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/** Same href the speaking CTA builds: mailto from contact.links plus a subject. */
export function buildMailto(locale: Locale, subject?: string): string | null {
  const dict = getDict(locale);
  const email = dict.contact.links.find((link) => link.href.startsWith("mailto:"));
  if (!email) return null;
  const chosen = subject ?? dict.speaking.emailSubject;
  return `${email.href}?subject=${encodeURIComponent(chosen)}`;
}
