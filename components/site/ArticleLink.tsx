import MixedText from "@/components/MixedText";
import { hasHebrew } from "@/lib/bidi";

export function ArticleLink({ title, href }: { title: string; href?: string }) {
  const hebrew = hasHebrew(title);
  const body = hebrew ? <MixedText text={title} /> : title;
  const className = "block border border-line bg-surface p-5 text-lg font-medium text-fg";
  const dir = hebrew ? "rtl" : "ltr";
  const lang = hebrew ? "he" : "en";

  if (!href) {
    return (
      <p className={className} dir={dir} lang={lang}>
        {body}
      </p>
    );
  }

  return (
    <a href={href} className={`${className} hover:border-line-strong`} dir={dir} lang={lang} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}
